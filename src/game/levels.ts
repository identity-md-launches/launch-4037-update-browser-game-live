// The levels, laid out by hand. Each plan shows the board as the player finds it,
// in the letters read by rules.ts; the comment beside it shows it solved, with a
// dot for every tile the answer does not use.
//
// The moves above each plan solve it in the fewest turns. A letter is the column
// from the left, a number the row from the far edge, and x2 or x3 means turn it
// that many times. Any order will do.
import { readLayout, type Feed, type Layout } from './rules';

export interface Level {
  readonly name: string;
  /** What is new here, said as the level opens. */
  readonly hint: string;
  /** The fewest turns that light the board. */
  readonly par: number;
  readonly layout: Layout;
}

const level = (name: string, hint: string, par: number, feed: Feed, rows: readonly string[], fixings: readonly string[] = []): Level => ({ name, hint, par, layout: readLayout(rows, feed, fixings) });

/** The board behind the title: a small one that is already lit. */
export const SHOWCASE: Layout = readLayout([
  'F-dW',
  'lLNJ',
  'Ld-W',
  '7N|F',
], { x: 0, y: 1, side: 3 });

export const LEVELS: readonly Level[] = [
  // Two ways to the first bulb. The short one, along the near edge, comes at it from below and has nowhere to go after it.
  // Moves (9): a1 b1 c1x2 a2 a3 c3 c4x2
  level('First light', 'The spark has to reach both bulbs at once.', 9, { x: 0, y: 2, side: 3 }, [
    'L|LF', // F-7.
    '-7I-', // |.I.
    '7|-L', // J.|.
    'F-7W', // ..LW
  ]),
  // The first splitters. Coming up from the near edge lights two bulbs and can never turn out to the third.
  // Moves (14): a1x2 b1 c1x3 d1 a2 c2 a3 d3 c4 c5 d5
  level('Two ways out', 'New piece: a splitter sends the spark down two wires.', 14, { x: 0, y: 2, side: 3 }, [
    'J|l|W', // F-d-W
    '-F-L.', // |.|..
    '7|r|W', // J.r-W
    '|L-7.', // ..|..
    'F-J|W', // ..L-W
  ]),
  // The first switch. Three corners move as one, and only one of their four positions serves all three wires.
  // Moves (17): b2x2 b1 c1x2 d1 a2 c2 a3 d3 a4 b4 e4x3 c5 e5
  level('All together', 'New piece: a switch. Turn it, and every tile with its mark turns too.', 17, { x: 0, y: 2, side: 3 }, [
    'J|u|WL', // F-d-W.
    '-A-7J|', // |A|...
    'd77|W-', // l.L-W.
    'J|LL7W', // L-7.FW
    '|7J-7|', // ..L-J.
  ], [
    'a.....',
    '......',
    '..a...',
    '..a...',
    '......',
  ]),
  // Two switches that share two tiles, so setting one unsettles the other.
  // Moves (21): b2 c3x2 a1x3 b1 a2 d2 a3 a4x3 b4 d4x2 c5 e5x3 d6
  level('Shared work', 'Two switches now. A tile with both marks answers to both.', 21, { x: 0, y: 3, side: 3 }, [
    '7|JrdF', // F-7...
    '-AJ|uW', // |AL-dW
    '-LBSN7', // |.BSN.
    'r|lFrL', // u-dJ..
    'L--77W', // ..|.FW
    'uFJ|F|', // ..L-J.
  ], [
    '..c...',
    '..a.b.',
    '......',
    '..c...',
    '......',
    '..a.b.',
  ]),
  // The first diodes. The near way lights the middle bulb and runs into the back of a diode, so go the far way round and come through it.
  // The splitter at b2 lets the spark set off by either side of the board: four routes light it, and two of them take the fewest turns.
  // Moves (23): c1 d1x2 f1 a2 b2 c2x2 e2 f2x2 a3 c3x2 f3x2 c4 f4 c5x2 e5 f5 g5
  level('One way street', 'New piece: a diode. The spark only passes the way its arrow points.', 23, { x: 0, y: 2, side: 3 }, [
    'FdL<d|W', // ..F>d-W
    'LrFuJL|', // FdJ.L7.
    '7uJH<rL', // J.FH<l.
    'Lr-7|-F', // ..|..|.
    '|L7>FJF', // ..L>7L7
    '7|dLN|N', // ....N.N
  ], [
    '.......',
    '.......',
    '....#..',
    '.......',
    '...#...',
    '.......',
  ]),
  // Diodes on a switch: the only setting that points both the right way has to serve three corners as well.
  // Moves (30): c2x3 d5x2 d1 e1 a2x2 b2 d2 a3 b3x3 e3 f3x2 a4x2 a5 b5 e6x3 g6 c7x2 d7 e7
  level('Turning point', 'A switch can turn a diode as well.', 30, { x: 0, y: 3, side: 3 }, [
    'rL|L|JF', // ...F-7.
    'JFA-rN|', // F7A|.N.
    '-Fvd|LL', // |L>u-7.
    'r-rLJI|', // l....I.
    'J|FBS7W', // L-7BSLW
    '|J<ud>F', // ..v.r>7
    'Fr7|7rN', // ..L-J.N
  ], [
    '.....a.',
    '.......',
    '..ab...',
    '.......',
    '..c..b.',
    '..a..#.',
    '.......',
  ]),
  // The first caged bulbs. Every splitter on the way stands beside one, so each has only one safe way to lie.
  // Moves (39): b1x2 c1 a2x2 b2 c2 d2x2 f2x3 g2 a3 d3 e3x3 f3 a4x2 e4 a5 c5 f5x2 g5 a6x3 b6 c6x2 d6 e6 f6 g6x3
  level('Let it sleep', 'New piece: a caged bulb. It has to stay dark, and it takes a spark from any side.', 39, { x: 0, y: 3, side: 3 }, [
    'rJ|WFu-7', // .F-W....
    'Jl|Lx7|W', // Fu-7xF-W
    '-x7Jl7ur', // |x.LdJ.. and the cage at g4 has loose wire all round it
    'rLSr-rx7', // l.S.|.x.
    '-d-uNJFr', // |.|.NF7.
    'F|d||7FW', // L-u--JLW
    'FJxd7|FJ', // ..x.....
  ]),
  // Everything at once: two switches, two bolted diodes, four cages, and one splitter that both switches turn.
  // Only one setting of the two switches can light it, so the hint gives it away: the diode at c1 right, the splitters at b3 and c7 up.
  // From there the splitters at e1, f7 and g7 each leave a choice of way: sixteen routes light it within six turns of the fewest.
  // Moves (45): d5x2 g3x3 b1x3 d1 e1 b2 f2x2 g2 a3 c3 d3x3 a4 d4x2 a5x2 f5x3 a6 e6 f6x3 a7x3 b7 d7x3 f7 g7x2 d8 g8x2
  level('Spark circuit', 'Turn the switches first, until the marked diode points right and the middle wire of both marked splitters points up.', 45, { x: 0, y: 4, side: 3 }, [
    'r7<|rFud', // .F>-d...
    '--LxNJ|W', // .|.xNF-W
    'Lr|l>FBl', // Fu-d>JB.
    '-xr7FddJ', // |x.L7...
    'ruuAI7W-', // l..AIFW.
    '-uSrJLxd', // |.S.LJx.
    'F|lJuuuL', // L-u7.rd.
    'rlxJ>L7W', // ..xL>JLW
  ], [
    '..a.....',
    '........',
    '.b..#a..',
    '....c...',
    '........',
    '........',
    '..c.....',
    '....#b..',
  ]),
];
