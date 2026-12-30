// The rules of a board, with nothing about how it looks: which sides each piece
// joins, how the spark spreads from the battery, what counts as solved, and the
// list of moves that undo walks back.

/** Sides of a tile, clockwise from the far edge: 0 north, 1 east, 2 south, 3 west. */
export type Side = 0 | 1 | 2 | 3;

/**
 * straight and bend are plain wire, splitter joins three sides. A bulb ends a wire;
 * a lamp is a bulb the spark passes through. A diode is a straight wire the spark
 * crosses one way only. A dark bulb takes the spark from any side and must never get
 * it. A switch carries no wire: turning it turns every tile linked to it.
 */
export type Kind = 'straight' | 'bend' | 'splitter' | 'bulb' | 'lamp' | 'diode' | 'dark' | 'switch';

/** The two switches a board can have, as bits: a tile linked to both holds the sum. */
export const ROUND = 1;
export const SQUARE = 2;

export interface Piece {
  readonly kind: Kind;
  /** Quarter turns clockwise at the start of the level, 0 to 3. */
  readonly turn: number;
  /** Screwed to the board: the player cannot turn it by hand. */
  readonly bolted: boolean;
  /** On a tile, the switches that turn it. On a switch, the one it is. */
  readonly links: number;
}

/** Where the battery's lead meets the board: a cell, and the side of it the spark comes in by. */
export interface Feed { readonly x: number; readonly y: number; readonly side: Side }

export interface Layout {
  readonly width: number;
  readonly height: number;
  /** Row by row from the far left. null is a gap in the board. */
  readonly pieces: ReadonlyArray<Piece | null>;
  readonly feed: Feed;
}

export interface Flow {
  /** Steps from the battery to each cell, or -1 where the spark does not reach. */
  readonly depth: readonly number[];
  /** The cell the spark came from, or -1 for the first cell and for dark ones. */
  readonly from: readonly number[];
  /** The side the spark came in by. Means nothing for a dark cell. */
  readonly entry: readonly Side[];
  readonly lit: number;
  readonly bulbs: number;
  /** Bulbs that must stay dark, and how many of them the spark has reached. */
  readonly dark: number;
  readonly spoiled: number;
  /** Diodes a live wire runs into from the wrong end. */
  readonly blocked: readonly number[];
}

export const SIDES: readonly Side[] = [0, 1, 2, 3];
export const STEP_X: readonly number[] = [0, 1, 0, -1];
export const STEP_Y: readonly number[] = [-1, 0, 1, 0];

/** The sides the spark can enter each piece by, before it is turned. */
const WAYS_IN: Record<Kind, readonly number[]> = {
  straight: [0, 2],
  bend: [0, 1],
  splitter: [3, 0, 1],
  bulb: [0],
  lamp: [0, 2],
  diode: [2],
  dark: [0, 1, 2, 3],
  switch: [],
};

/** The sides it can leave by. The same as the way in, but for the pieces that hold or steer it. */
const WAYS_OUT: Record<Kind, readonly number[]> = {
  straight: [0, 2],
  bend: [0, 1],
  splitter: [3, 0, 1],
  bulb: [],
  lamp: [0, 2],
  diode: [0],
  dark: [],
  switch: [],
};

/** How each piece is written in a level plan, as it lies on the board. */
const GLYPHS = new Map<string, readonly [Kind, number]>([
  ['|', ['straight', 0]], ['-', ['straight', 1]],
  ['L', ['bend', 0]], ['F', ['bend', 1]], ['7', ['bend', 2]], ['J', ['bend', 3]],
  // A splitter is named for the side its middle leg points to: up, right, down, left.
  ['u', ['splitter', 0]], ['r', ['splitter', 1]], ['d', ['splitter', 2]], ['l', ['splitter', 3]],
  // A bulb is named for the side its wire comes in by.
  ['N', ['bulb', 0]], ['E', ['bulb', 1]], ['S', ['bulb', 2]], ['W', ['bulb', 3]],
  ['I', ['lamp', 0]], ['H', ['lamp', 1]],
  // A diode points the way it lets the spark go.
  ['^', ['diode', 0]], ['>', ['diode', 1]], ['v', ['diode', 2]], ['<', ['diode', 3]],
  ['x', ['dark', 0]],
  ['A', ['switch', 0]], ['B', ['switch', 0]],
]);

/**
 * rows is the board. fixings, if given, is the same grid saying what holds each tile: a dot for one
 * that turns by hand, # for one bolted down, a for one turned by switch A, b by switch B, c by both.
 */
export function readLayout(rows: readonly string[], feed: Feed, fixings: readonly string[] = []): Layout {
  const pieces: Array<Piece | null> = [];
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x += 1) {
      const found = GLYPHS.get(row[x]);
      if (!found) { pieces.push(null); continue; }
      const [kind, turn] = found;
      const held = y < fixings.length ? fixings[y][x] : '.';
      const links = row[x] === 'A' || held === 'a' ? ROUND : row[x] === 'B' || held === 'b' ? SQUARE : held === 'c' ? ROUND + SQUARE : 0;
      pieces.push({ kind, turn, links, bolted: held !== '.' || isBulb(kind) || kind === 'dark' });
    }
  });
  return { width: rows[0].length, height: rows.length, pieces, feed };
}

/** A bulb the player has to light. */
export function isBulb(kind: Kind): boolean {
  return kind === 'bulb' || kind === 'lamp';
}

/** Whether the spark can enter a piece turned that many quarters by that side. */
export function takes(kind: Kind, turn: number, side: Side): boolean {
  return WAYS_IN[kind].some((way) => (way + turn) % 4 === side);
}

/** Whether the spark leaves a piece turned that many quarters by that side. */
export function gives(kind: Kind, turn: number, side: Side): boolean {
  return WAYS_OUT[kind].some((way) => (way + turn) % 4 === side);
}

export function opposite(side: Side): Side {
  return side === 0 ? 2 : side === 1 ? 3 : side === 2 ? 0 : 1;
}

/** The cell next to this one on that side, or -1 off the board. */
export function neighbour(layout: Layout, cell: number, side: Side): number {
  const x = (cell % layout.width) + STEP_X[side];
  const y = Math.floor(cell / layout.width) + STEP_Y[side];
  return x < 0 || y < 0 || x >= layout.width || y >= layout.height ? -1 : y * layout.width + x;
}

/** Run the spark from the battery through every wire it can reach. */
export function spread(layout: Layout, turns: readonly number[]): Flow {
  const size = layout.pieces.length;
  const depth: number[] = new Array<number>(size).fill(-1);
  const from: number[] = new Array<number>(size).fill(-1);
  const entry: Side[] = new Array<Side>(size).fill(0);
  const queue: number[] = [];
  const blocked: number[] = [];
  const arrive = (cell: number, side: Side, previous: number): void => {
    const piece = cell < 0 ? null : layout.pieces[cell];
    if (!piece || depth[cell] >= 0) return;
    if (!takes(piece.kind, turns[cell], side)) {
      if (gives(piece.kind, turns[cell], side)) blocked.push(cell);
      return;
    }
    depth[cell] = previous < 0 ? 0 : depth[previous] + 1;
    from[cell] = previous;
    entry[cell] = side;
    queue.push(cell);
  };
  arrive(layout.feed.y * layout.width + layout.feed.x, layout.feed.side, -1);
  for (let next = 0; next < queue.length; next += 1) {
    const cell = queue[next];
    const piece = layout.pieces[cell];
    if (!piece) continue;
    for (const side of SIDES) if (gives(piece.kind, turns[cell], side)) arrive(neighbour(layout, cell, side), opposite(side), cell);
  }
  let lit = 0;
  let bulbs = 0;
  let dark = 0;
  let spoiled = 0;
  layout.pieces.forEach((piece, cell) => {
    if (!piece) return;
    const reached = depth[cell] >= 0 ? 1 : 0;
    if (isBulb(piece.kind)) { bulbs += 1; lit += reached; }
    if (piece.kind === 'dark') { dark += 1; spoiled += reached; }
  });
  return { depth, from, entry, lit, bulbs, dark, spoiled, blocked };
}

/** What undo needs to take a move back. */
type Move = { readonly turned: number } | { readonly before: readonly number[]; readonly count: number };

/** One level being played: how every tile lies now, and how it got there. */
export class Circuit {
  readonly layout: Layout;
  /** Quarter turns clockwise of each cell, 0 to 3. */
  readonly turns: number[];
  flow: Flow;
  /** Turns made since the level began. One that was undone no longer counts. */
  count = 0;
  private history: Move[] = [];

  constructor(layout: Layout) {
    this.layout = layout;
    this.turns = layout.pieces.map((piece) => piece?.turn ?? 0);
    this.flow = spread(layout, this.turns);
  }

  get solved(): boolean {
    return this.flow.lit === this.flow.bulbs && this.flow.spoiled === 0;
  }

  /** Turn a tile a quarter clockwise, and with a switch all its tiles. False if there is nothing there that turns. */
  turn(cell: number): boolean {
    const piece = this.layout.pieces[cell];
    if (!piece || piece.bolted) return false;
    this.rotate(cell, 1);
    this.count += 1;
    this.history.push({ turned: cell });
    this.flow = spread(this.layout, this.turns);
    return true;
  }

  private rotate(cell: number, quarters: number): void {
    const { pieces } = this.layout;
    const pressed = pieces[cell];
    const wired = pressed && pressed.kind === 'switch' ? pressed.links : 0;
    pieces.forEach((piece, other) => {
      if (other === cell || (piece && piece.kind !== 'switch' && (piece.links & wired) !== 0)) this.turns[other] = (this.turns[other] + quarters) % 4;
    });
  }

  /** Take back the last move. False if there is none. */
  undo(): boolean {
    const move = this.history.pop();
    if (!move) return false;
    if ('turned' in move) {
      this.rotate(move.turned, 3);
      this.count -= 1;
    } else {
      move.before.forEach((turn, cell) => { this.turns[cell] = turn; });
      this.count = move.count;
    }
    this.flow = spread(this.layout, this.turns);
    return true;
  }

  /** Put every tile back as the level began. It is a move too, so a slip can be undone. */
  restart(): boolean {
    if (this.count === 0) return false;
    this.history.push({ before: this.turns.slice(), count: this.count });
    this.layout.pieces.forEach((piece, cell) => { this.turns[cell] = piece?.turn ?? 0; });
    this.count = 0;
    this.flow = spread(this.layout, this.turns);
    return true;
  }
}
