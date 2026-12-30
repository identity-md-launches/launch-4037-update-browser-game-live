(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var lv={exports:{}},yc={},uv={exports:{}},st={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rl=Symbol.for("react.element"),Ly=Symbol.for("react.portal"),Iy=Symbol.for("react.fragment"),Ny=Symbol.for("react.strict_mode"),Dy=Symbol.for("react.profiler"),Uy=Symbol.for("react.provider"),Fy=Symbol.for("react.context"),Oy=Symbol.for("react.forward_ref"),ky=Symbol.for("react.suspense"),zy=Symbol.for("react.memo"),By=Symbol.for("react.lazy"),Sm=Symbol.iterator;function Hy(n){return n===null||typeof n!="object"?null:(n=Sm&&n[Sm]||n["@@iterator"],typeof n=="function"?n:null)}var cv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},fv=Object.assign,hv={};function Ao(n,e,t){this.props=n,this.context=e,this.refs=hv,this.updater=t||cv}Ao.prototype.isReactComponent={};Ao.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Ao.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function dv(){}dv.prototype=Ao.prototype;function Xd(n,e,t){this.props=n,this.context=e,this.refs=hv,this.updater=t||cv}var Yd=Xd.prototype=new dv;Yd.constructor=Xd;fv(Yd,Ao.prototype);Yd.isPureReactComponent=!0;var Mm=Array.isArray,pv=Object.prototype.hasOwnProperty,qd={current:null},mv={key:!0,ref:!0,__self:!0,__source:!0};function gv(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)pv.call(e,i)&&!mv.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:rl,type:n,key:s,ref:o,props:r,_owner:qd.current}}function Gy(n,e){return{$$typeof:rl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function $d(n){return typeof n=="object"&&n!==null&&n.$$typeof===rl}function Vy(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var wm=/\/+/g;function Vc(n,e){return typeof n=="object"&&n!==null&&n.key!=null?Vy(""+n.key):e.toString(36)}function pu(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case rl:case Ly:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Vc(o,0):i,Mm(r)?(t="",n!=null&&(t=n.replace(wm,"$&/")+"/"),pu(r,e,t,"",function(u){return u})):r!=null&&($d(r)&&(r=Gy(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(wm,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Mm(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Vc(s,a);o+=pu(s,e,t,l,r)}else if(l=Hy(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Vc(s,a++),o+=pu(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function ml(n,e,t){if(n==null)return n;var i=[],r=0;return pu(n,i,"","",function(s){return e.call(t,s,r++)}),i}function Wy(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var In={current:null},mu={transition:null},Xy={ReactCurrentDispatcher:In,ReactCurrentBatchConfig:mu,ReactCurrentOwner:qd};function vv(){throw Error("act(...) is not supported in production builds of React.")}st.Children={map:ml,forEach:function(n,e,t){ml(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return ml(n,function(){e++}),e},toArray:function(n){return ml(n,function(e){return e})||[]},only:function(n){if(!$d(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};st.Component=Ao;st.Fragment=Iy;st.Profiler=Dy;st.PureComponent=Xd;st.StrictMode=Ny;st.Suspense=ky;st.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Xy;st.act=vv;st.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=fv({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=qd.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)pv.call(e,l)&&!mv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:rl,type:n.type,key:r,ref:s,props:i,_owner:o}};st.createContext=function(n){return n={$$typeof:Fy,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:Uy,_context:n},n.Consumer=n};st.createElement=gv;st.createFactory=function(n){var e=gv.bind(null,n);return e.type=n,e};st.createRef=function(){return{current:null}};st.forwardRef=function(n){return{$$typeof:Oy,render:n}};st.isValidElement=$d;st.lazy=function(n){return{$$typeof:By,_payload:{_status:-1,_result:n},_init:Wy}};st.memo=function(n,e){return{$$typeof:zy,type:n,compare:e===void 0?null:e}};st.startTransition=function(n){var e=mu.transition;mu.transition={};try{n()}finally{mu.transition=e}};st.unstable_act=vv;st.useCallback=function(n,e){return In.current.useCallback(n,e)};st.useContext=function(n){return In.current.useContext(n)};st.useDebugValue=function(){};st.useDeferredValue=function(n){return In.current.useDeferredValue(n)};st.useEffect=function(n,e){return In.current.useEffect(n,e)};st.useId=function(){return In.current.useId()};st.useImperativeHandle=function(n,e,t){return In.current.useImperativeHandle(n,e,t)};st.useInsertionEffect=function(n,e){return In.current.useInsertionEffect(n,e)};st.useLayoutEffect=function(n,e){return In.current.useLayoutEffect(n,e)};st.useMemo=function(n,e){return In.current.useMemo(n,e)};st.useReducer=function(n,e,t){return In.current.useReducer(n,e,t)};st.useRef=function(n){return In.current.useRef(n)};st.useState=function(n){return In.current.useState(n)};st.useSyncExternalStore=function(n,e,t){return In.current.useSyncExternalStore(n,e,t)};st.useTransition=function(){return In.current.useTransition()};st.version="18.3.1";uv.exports=st;var ua=uv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yy=ua,qy=Symbol.for("react.element"),$y=Symbol.for("react.fragment"),Ky=Object.prototype.hasOwnProperty,Jy=Yy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Zy={key:!0,ref:!0,__self:!0,__source:!0};function _v(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)Ky.call(e,i)&&!Zy.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:qy,type:n,key:s,ref:o,props:r,_owner:Jy.current}}yc.Fragment=$y;yc.jsx=_v;yc.jsxs=_v;lv.exports=yc;var xv=lv.exports;const gu={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},Qy="arcade-sdk",jy="arcade-host",yv=2,Qf=/^[a-z][a-z0-9-]{1,23}$/,Sv=4096;let vu={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:gu,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Em=!1,jf=new Set,eh="",th=null,ca=!1,nh=null,ea=!1,_u="",ta=null;function ns(n){window.parent!==window&&window.parent.postMessage({ns:Qy,v:yv,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==jy||e.v!==yv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(jf=new Set(e.owned.filter(t=>typeof t=="string"&&Qf.test(t))),typeof e.saved=="string"&&e.saved.length<=Sv&&(eh=e.saved),ea=e.store===!0,_u=typeof e.coin=="string"&&Qf.test(e.coin)?e.coin:"",ta==null||ta(),ta=null):e.type==="continue"&&ca&&th?(ca=!1,th()):e.type==="pause"&&nh&&nh())});function eS(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);ta=()=>{window.clearTimeout(t),e()},ns({type:"hello"})})}const pn={ready(){Em||(Em=!0,ns({type:"ready"}))},gameplayStart(){ca=!1,ns({type:"gameplayStart"})},gameOver(n,e){ca=!e,ns({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){vu=n},owns(n){return jf.has(n)},setOwnedForPreview(n){jf=new Set(n.filter(e=>Qf.test(e)))},onContinue(n){th=n},onPause(n){nh=n},hasStore(){return ea},hasContinue(){return ea&&_u!==""},openStore(){ea&&ns({type:"store"})},offerContinue(){ea&&_u&&ca&&ns({type:"store",item:_u})},loadSaved(){return eh},save(n){n.length>Sv||(eh=n,ns({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...vu,stats:{...vu.stats},camera:[...vu.camera]}),writable:!1,configurable:!1});var Mv={exports:{}},jn={},wv={exports:{}},Ev={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(G,H){var O=G.length;G.push(H);e:for(;0<O;){var X=O-1>>>1,fe=G[X];if(0<r(fe,H))G[X]=H,G[O]=fe,O=X;else break e}}function t(G){return G.length===0?null:G[0]}function i(G){if(G.length===0)return null;var H=G[0],O=G.pop();if(O!==H){G[0]=O;e:for(var X=0,fe=G.length,Pe=fe>>>1;X<Pe;){var K=2*(X+1)-1,me=G[K],se=K+1,ue=G[se];if(0>r(me,O))se<fe&&0>r(ue,me)?(G[X]=ue,G[se]=O,X=se):(G[X]=me,G[K]=O,X=K);else if(se<fe&&0>r(ue,O))G[X]=ue,G[se]=O,X=se;else break e}}return H}function r(G,H){var O=G.sortIndex-H.sortIndex;return O!==0?O:G.id-H.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,f=null,d=3,p=!1,g=!1,_=!1,m=typeof setTimeout=="function"?setTimeout:null,h=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(G){for(var H=t(u);H!==null;){if(H.callback===null)i(u);else if(H.startTime<=G)i(u),H.sortIndex=H.expirationTime,e(l,H);else break;H=t(u)}}function S(G){if(_=!1,y(G),!g)if(t(l)!==null)g=!0,B(T);else{var H=t(u);H!==null&&k(S,H.startTime-G)}}function T(G,H){g=!1,_&&(_=!1,h(M),M=-1),p=!0;var O=d;try{for(y(H),f=t(l);f!==null&&(!(f.expirationTime>H)||G&&!R());){var X=f.callback;if(typeof X=="function"){f.callback=null,d=f.priorityLevel;var fe=X(f.expirationTime<=H);H=n.unstable_now(),typeof fe=="function"?f.callback=fe:f===t(l)&&i(l),y(H)}else i(l);f=t(l)}if(f!==null)var Pe=!0;else{var K=t(u);K!==null&&k(S,K.startTime-H),Pe=!1}return Pe}finally{f=null,d=O,p=!1}}var E=!1,x=null,M=-1,N=5,P=-1;function R(){return!(n.unstable_now()-P<N)}function I(){if(x!==null){var G=n.unstable_now();P=G;var H=!0;try{H=x(!0,G)}finally{H?C():(E=!1,x=null)}}else E=!1}var C;if(typeof v=="function")C=function(){v(I)};else if(typeof MessageChannel<"u"){var b=new MessageChannel,D=b.port2;b.port1.onmessage=I,C=function(){D.postMessage(null)}}else C=function(){m(I,0)};function B(G){x=G,E||(E=!0,C())}function k(G,H){M=m(function(){G(n.unstable_now())},H)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(G){G.callback=null},n.unstable_continueExecution=function(){g||p||(g=!0,B(T))},n.unstable_forceFrameRate=function(G){0>G||125<G?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<G?Math.floor(1e3/G):5},n.unstable_getCurrentPriorityLevel=function(){return d},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(G){switch(d){case 1:case 2:case 3:var H=3;break;default:H=d}var O=d;d=H;try{return G()}finally{d=O}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(G,H){switch(G){case 1:case 2:case 3:case 4:case 5:break;default:G=3}var O=d;d=G;try{return H()}finally{d=O}},n.unstable_scheduleCallback=function(G,H,O){var X=n.unstable_now();switch(typeof O=="object"&&O!==null?(O=O.delay,O=typeof O=="number"&&0<O?X+O:X):O=X,G){case 1:var fe=-1;break;case 2:fe=250;break;case 5:fe=1073741823;break;case 4:fe=1e4;break;default:fe=5e3}return fe=O+fe,G={id:c++,callback:H,priorityLevel:G,startTime:O,expirationTime:fe,sortIndex:-1},O>X?(G.sortIndex=O,e(u,G),t(l)===null&&G===t(u)&&(_?(h(M),M=-1):_=!0,k(S,O-X))):(G.sortIndex=fe,e(l,G),g||p||(g=!0,B(T))),G},n.unstable_shouldYield=R,n.unstable_wrapCallback=function(G){var H=d;return function(){var O=d;d=H;try{return G.apply(this,arguments)}finally{d=O}}}})(Ev);wv.exports=Ev;var tS=wv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nS=ua,Qn=tS;function xe(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Tv=new Set,Aa={};function Ss(n,e){uo(n,e),uo(n+"Capture",e)}function uo(n,e){for(Aa[n]=e,n=0;n<e.length;n++)Tv.add(e[n])}var or=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ih=Object.prototype.hasOwnProperty,iS=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Tm={},Am={};function rS(n){return ih.call(Am,n)?!0:ih.call(Tm,n)?!1:iS.test(n)?Am[n]=!0:(Tm[n]=!0,!1)}function sS(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function oS(n,e,t,i){if(e===null||typeof e>"u"||sS(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Nn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var cn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){cn[n]=new Nn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];cn[e]=new Nn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){cn[n]=new Nn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){cn[n]=new Nn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){cn[n]=new Nn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){cn[n]=new Nn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){cn[n]=new Nn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){cn[n]=new Nn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){cn[n]=new Nn(n,5,!1,n.toLowerCase(),null,!1,!1)});var Kd=/[\-:]([a-z])/g;function Jd(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(Kd,Jd);cn[e]=new Nn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(Kd,Jd);cn[e]=new Nn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(Kd,Jd);cn[e]=new Nn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){cn[n]=new Nn(n,1,!1,n.toLowerCase(),null,!1,!1)});cn.xlinkHref=new Nn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){cn[n]=new Nn(n,1,!1,n.toLowerCase(),null,!0,!0)});function Zd(n,e,t,i){var r=cn.hasOwnProperty(e)?cn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(oS(e,t,r,i)&&(t=null),i||r===null?rS(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var fr=nS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,gl=Symbol.for("react.element"),Vs=Symbol.for("react.portal"),Ws=Symbol.for("react.fragment"),Qd=Symbol.for("react.strict_mode"),rh=Symbol.for("react.profiler"),Av=Symbol.for("react.provider"),bv=Symbol.for("react.context"),jd=Symbol.for("react.forward_ref"),sh=Symbol.for("react.suspense"),oh=Symbol.for("react.suspense_list"),ep=Symbol.for("react.memo"),Tr=Symbol.for("react.lazy"),Rv=Symbol.for("react.offscreen"),bm=Symbol.iterator;function Do(n){return n===null||typeof n!="object"?null:(n=bm&&n[bm]||n["@@iterator"],typeof n=="function"?n:null)}var Ft=Object.assign,Wc;function na(n){if(Wc===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Wc=e&&e[1]||""}return`
`+Wc+n}var Xc=!1;function Yc(n,e){if(!n||Xc)return"";Xc=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{Xc=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?na(n):""}function aS(n){switch(n.tag){case 5:return na(n.type);case 16:return na("Lazy");case 13:return na("Suspense");case 19:return na("SuspenseList");case 0:case 2:case 15:return n=Yc(n.type,!1),n;case 11:return n=Yc(n.type.render,!1),n;case 1:return n=Yc(n.type,!0),n;default:return""}}function ah(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Ws:return"Fragment";case Vs:return"Portal";case rh:return"Profiler";case Qd:return"StrictMode";case sh:return"Suspense";case oh:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case bv:return(n.displayName||"Context")+".Consumer";case Av:return(n._context.displayName||"Context")+".Provider";case jd:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ep:return e=n.displayName||null,e!==null?e:ah(n.type)||"Memo";case Tr:e=n._payload,n=n._init;try{return ah(n(e))}catch{}}return null}function lS(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ah(e);case 8:return e===Qd?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Vr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Cv(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function uS(n){var e=Cv(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function vl(n){n._valueTracker||(n._valueTracker=uS(n))}function Pv(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=Cv(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function ku(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function lh(n,e){var t=e.checked;return Ft({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function Rm(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=Vr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Lv(n,e){e=e.checked,e!=null&&Zd(n,"checked",e,!1)}function uh(n,e){Lv(n,e);var t=Vr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?ch(n,e.type,t):e.hasOwnProperty("defaultValue")&&ch(n,e.type,Vr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function Cm(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function ch(n,e,t){(e!=="number"||ku(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var ia=Array.isArray;function no(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+Vr(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function fh(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(xe(91));return Ft({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Pm(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(xe(92));if(ia(t)){if(1<t.length)throw Error(xe(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:Vr(t)}}function Iv(n,e){var t=Vr(e.value),i=Vr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function Lm(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Nv(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function hh(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Nv(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var _l,Dv=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(_l=_l||document.createElement("div"),_l.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=_l.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function ba(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var fa={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},cS=["Webkit","ms","Moz","O"];Object.keys(fa).forEach(function(n){cS.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),fa[e]=fa[n]})});function Uv(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||fa.hasOwnProperty(n)&&fa[n]?(""+e).trim():e+"px"}function Fv(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=Uv(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var fS=Ft({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function dh(n,e){if(e){if(fS[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(xe(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(xe(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(xe(61))}if(e.style!=null&&typeof e.style!="object")throw Error(xe(62))}}function ph(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var mh=null;function tp(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var gh=null,io=null,ro=null;function Im(n){if(n=al(n)){if(typeof gh!="function")throw Error(xe(280));var e=n.stateNode;e&&(e=Tc(e),gh(n.stateNode,n.type,e))}}function Ov(n){io?ro?ro.push(n):ro=[n]:io=n}function kv(){if(io){var n=io,e=ro;if(ro=io=null,Im(n),e)for(n=0;n<e.length;n++)Im(e[n])}}function zv(n,e){return n(e)}function Bv(){}var qc=!1;function Hv(n,e,t){if(qc)return n(e,t);qc=!0;try{return zv(n,e,t)}finally{qc=!1,(io!==null||ro!==null)&&(Bv(),kv())}}function Ra(n,e){var t=n.stateNode;if(t===null)return null;var i=Tc(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(xe(231,e,typeof t));return t}var vh=!1;if(or)try{var Uo={};Object.defineProperty(Uo,"passive",{get:function(){vh=!0}}),window.addEventListener("test",Uo,Uo),window.removeEventListener("test",Uo,Uo)}catch{vh=!1}function hS(n,e,t,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(c){this.onError(c)}}var ha=!1,zu=null,Bu=!1,_h=null,dS={onError:function(n){ha=!0,zu=n}};function pS(n,e,t,i,r,s,o,a,l){ha=!1,zu=null,hS.apply(dS,arguments)}function mS(n,e,t,i,r,s,o,a,l){if(pS.apply(this,arguments),ha){if(ha){var u=zu;ha=!1,zu=null}else throw Error(xe(198));Bu||(Bu=!0,_h=u)}}function Ms(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function Gv(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function Nm(n){if(Ms(n)!==n)throw Error(xe(188))}function gS(n){var e=n.alternate;if(!e){if(e=Ms(n),e===null)throw Error(xe(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return Nm(r),n;if(s===i)return Nm(r),e;s=s.sibling}throw Error(xe(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(xe(189))}}if(t.alternate!==i)throw Error(xe(190))}if(t.tag!==3)throw Error(xe(188));return t.stateNode.current===t?n:e}function Vv(n){return n=gS(n),n!==null?Wv(n):null}function Wv(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=Wv(n);if(e!==null)return e;n=n.sibling}return null}var Xv=Qn.unstable_scheduleCallback,Dm=Qn.unstable_cancelCallback,vS=Qn.unstable_shouldYield,_S=Qn.unstable_requestPaint,Bt=Qn.unstable_now,xS=Qn.unstable_getCurrentPriorityLevel,np=Qn.unstable_ImmediatePriority,Yv=Qn.unstable_UserBlockingPriority,Hu=Qn.unstable_NormalPriority,yS=Qn.unstable_LowPriority,qv=Qn.unstable_IdlePriority,Sc=null,ki=null;function SS(n){if(ki&&typeof ki.onCommitFiberRoot=="function")try{ki.onCommitFiberRoot(Sc,n,void 0,(n.current.flags&128)===128)}catch{}}var Ti=Math.clz32?Math.clz32:ES,MS=Math.log,wS=Math.LN2;function ES(n){return n>>>=0,n===0?32:31-(MS(n)/wS|0)|0}var xl=64,yl=4194304;function ra(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Gu(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=ra(a):(s&=o,s!==0&&(i=ra(s)))}else o=t&~r,o!==0?i=ra(o):s!==0&&(i=ra(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Ti(e),r=1<<t,i|=n[t],e&=~r;return i}function TS(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function AS(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Ti(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=TS(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function xh(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function $v(){var n=xl;return xl<<=1,!(xl&4194240)&&(xl=64),n}function $c(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function sl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Ti(e),n[e]=t}function bS(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Ti(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function ip(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Ti(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var xt=0;function Kv(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var Jv,rp,Zv,Qv,jv,yh=!1,Sl=[],Ur=null,Fr=null,Or=null,Ca=new Map,Pa=new Map,Rr=[],RS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Um(n,e){switch(n){case"focusin":case"focusout":Ur=null;break;case"dragenter":case"dragleave":Fr=null;break;case"mouseover":case"mouseout":Or=null;break;case"pointerover":case"pointerout":Ca.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Pa.delete(e.pointerId)}}function Fo(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=al(e),e!==null&&rp(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function CS(n,e,t,i,r){switch(e){case"focusin":return Ur=Fo(Ur,n,e,t,i,r),!0;case"dragenter":return Fr=Fo(Fr,n,e,t,i,r),!0;case"mouseover":return Or=Fo(Or,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Ca.set(s,Fo(Ca.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Pa.set(s,Fo(Pa.get(s)||null,n,e,t,i,r)),!0}return!1}function e_(n){var e=ss(n.target);if(e!==null){var t=Ms(e);if(t!==null){if(e=t.tag,e===13){if(e=Gv(t),e!==null){n.blockedOn=e,jv(n.priority,function(){Zv(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function xu(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Sh(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);mh=i,t.target.dispatchEvent(i),mh=null}else return e=al(t),e!==null&&rp(e),n.blockedOn=t,!1;e.shift()}return!0}function Fm(n,e,t){xu(n)&&t.delete(e)}function PS(){yh=!1,Ur!==null&&xu(Ur)&&(Ur=null),Fr!==null&&xu(Fr)&&(Fr=null),Or!==null&&xu(Or)&&(Or=null),Ca.forEach(Fm),Pa.forEach(Fm)}function Oo(n,e){n.blockedOn===e&&(n.blockedOn=null,yh||(yh=!0,Qn.unstable_scheduleCallback(Qn.unstable_NormalPriority,PS)))}function La(n){function e(r){return Oo(r,n)}if(0<Sl.length){Oo(Sl[0],n);for(var t=1;t<Sl.length;t++){var i=Sl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Ur!==null&&Oo(Ur,n),Fr!==null&&Oo(Fr,n),Or!==null&&Oo(Or,n),Ca.forEach(e),Pa.forEach(e),t=0;t<Rr.length;t++)i=Rr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Rr.length&&(t=Rr[0],t.blockedOn===null);)e_(t),t.blockedOn===null&&Rr.shift()}var so=fr.ReactCurrentBatchConfig,Vu=!0;function LS(n,e,t,i){var r=xt,s=so.transition;so.transition=null;try{xt=1,sp(n,e,t,i)}finally{xt=r,so.transition=s}}function IS(n,e,t,i){var r=xt,s=so.transition;so.transition=null;try{xt=4,sp(n,e,t,i)}finally{xt=r,so.transition=s}}function sp(n,e,t,i){if(Vu){var r=Sh(n,e,t,i);if(r===null)sf(n,e,i,Wu,t),Um(n,i);else if(CS(r,n,e,t,i))i.stopPropagation();else if(Um(n,i),e&4&&-1<RS.indexOf(n)){for(;r!==null;){var s=al(r);if(s!==null&&Jv(s),s=Sh(n,e,t,i),s===null&&sf(n,e,i,Wu,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else sf(n,e,i,null,t)}}var Wu=null;function Sh(n,e,t,i){if(Wu=null,n=tp(i),n=ss(n),n!==null)if(e=Ms(n),e===null)n=null;else if(t=e.tag,t===13){if(n=Gv(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Wu=n,null}function t_(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(xS()){case np:return 1;case Yv:return 4;case Hu:case yS:return 16;case qv:return 536870912;default:return 16}default:return 16}}var Lr=null,op=null,yu=null;function n_(){if(yu)return yu;var n,e=op,t=e.length,i,r="value"in Lr?Lr.value:Lr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return yu=r.slice(n,1<i?1-i:void 0)}function Su(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Ml(){return!0}function Om(){return!1}function ei(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Ml:Om,this.isPropagationStopped=Om,this}return Ft(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Ml)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Ml)},persist:function(){},isPersistent:Ml}),e}var bo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ap=ei(bo),ol=Ft({},bo,{view:0,detail:0}),NS=ei(ol),Kc,Jc,ko,Mc=Ft({},ol,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:lp,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==ko&&(ko&&n.type==="mousemove"?(Kc=n.screenX-ko.screenX,Jc=n.screenY-ko.screenY):Jc=Kc=0,ko=n),Kc)},movementY:function(n){return"movementY"in n?n.movementY:Jc}}),km=ei(Mc),DS=Ft({},Mc,{dataTransfer:0}),US=ei(DS),FS=Ft({},ol,{relatedTarget:0}),Zc=ei(FS),OS=Ft({},bo,{animationName:0,elapsedTime:0,pseudoElement:0}),kS=ei(OS),zS=Ft({},bo,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),BS=ei(zS),HS=Ft({},bo,{data:0}),zm=ei(HS),GS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},VS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},WS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function XS(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=WS[n])?!!e[n]:!1}function lp(){return XS}var YS=Ft({},ol,{key:function(n){if(n.key){var e=GS[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Su(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?VS[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:lp,charCode:function(n){return n.type==="keypress"?Su(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Su(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),qS=ei(YS),$S=Ft({},Mc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Bm=ei($S),KS=Ft({},ol,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:lp}),JS=ei(KS),ZS=Ft({},bo,{propertyName:0,elapsedTime:0,pseudoElement:0}),QS=ei(ZS),jS=Ft({},Mc,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),eM=ei(jS),tM=[9,13,27,32],up=or&&"CompositionEvent"in window,da=null;or&&"documentMode"in document&&(da=document.documentMode);var nM=or&&"TextEvent"in window&&!da,i_=or&&(!up||da&&8<da&&11>=da),Hm=" ",Gm=!1;function r_(n,e){switch(n){case"keyup":return tM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function s_(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Xs=!1;function iM(n,e){switch(n){case"compositionend":return s_(e);case"keypress":return e.which!==32?null:(Gm=!0,Hm);case"textInput":return n=e.data,n===Hm&&Gm?null:n;default:return null}}function rM(n,e){if(Xs)return n==="compositionend"||!up&&r_(n,e)?(n=n_(),yu=op=Lr=null,Xs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return i_&&e.locale!=="ko"?null:e.data;default:return null}}var sM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Vm(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!sM[n.type]:e==="textarea"}function o_(n,e,t,i){Ov(i),e=Xu(e,"onChange"),0<e.length&&(t=new ap("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var pa=null,Ia=null;function oM(n){v_(n,0)}function wc(n){var e=$s(n);if(Pv(e))return n}function aM(n,e){if(n==="change")return e}var a_=!1;if(or){var Qc;if(or){var jc="oninput"in document;if(!jc){var Wm=document.createElement("div");Wm.setAttribute("oninput","return;"),jc=typeof Wm.oninput=="function"}Qc=jc}else Qc=!1;a_=Qc&&(!document.documentMode||9<document.documentMode)}function Xm(){pa&&(pa.detachEvent("onpropertychange",l_),Ia=pa=null)}function l_(n){if(n.propertyName==="value"&&wc(Ia)){var e=[];o_(e,Ia,n,tp(n)),Hv(oM,e)}}function lM(n,e,t){n==="focusin"?(Xm(),pa=e,Ia=t,pa.attachEvent("onpropertychange",l_)):n==="focusout"&&Xm()}function uM(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return wc(Ia)}function cM(n,e){if(n==="click")return wc(e)}function fM(n,e){if(n==="input"||n==="change")return wc(e)}function hM(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var bi=typeof Object.is=="function"?Object.is:hM;function Na(n,e){if(bi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!ih.call(e,r)||!bi(n[r],e[r]))return!1}return!0}function Ym(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function qm(n,e){var t=Ym(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Ym(t)}}function u_(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?u_(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function c_(){for(var n=window,e=ku();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=ku(n.document)}return e}function cp(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function dM(n){var e=c_(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&u_(t.ownerDocument.documentElement,t)){if(i!==null&&cp(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=qm(t,s);var o=qm(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var pM=or&&"documentMode"in document&&11>=document.documentMode,Ys=null,Mh=null,ma=null,wh=!1;function $m(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;wh||Ys==null||Ys!==ku(i)||(i=Ys,"selectionStart"in i&&cp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),ma&&Na(ma,i)||(ma=i,i=Xu(Mh,"onSelect"),0<i.length&&(e=new ap("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Ys)))}function wl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var qs={animationend:wl("Animation","AnimationEnd"),animationiteration:wl("Animation","AnimationIteration"),animationstart:wl("Animation","AnimationStart"),transitionend:wl("Transition","TransitionEnd")},ef={},f_={};or&&(f_=document.createElement("div").style,"AnimationEvent"in window||(delete qs.animationend.animation,delete qs.animationiteration.animation,delete qs.animationstart.animation),"TransitionEvent"in window||delete qs.transitionend.transition);function Ec(n){if(ef[n])return ef[n];if(!qs[n])return n;var e=qs[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in f_)return ef[n]=e[t];return n}var h_=Ec("animationend"),d_=Ec("animationiteration"),p_=Ec("animationstart"),m_=Ec("transitionend"),g_=new Map,Km="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function qr(n,e){g_.set(n,e),Ss(e,[n])}for(var tf=0;tf<Km.length;tf++){var nf=Km[tf],mM=nf.toLowerCase(),gM=nf[0].toUpperCase()+nf.slice(1);qr(mM,"on"+gM)}qr(h_,"onAnimationEnd");qr(d_,"onAnimationIteration");qr(p_,"onAnimationStart");qr("dblclick","onDoubleClick");qr("focusin","onFocus");qr("focusout","onBlur");qr(m_,"onTransitionEnd");uo("onMouseEnter",["mouseout","mouseover"]);uo("onMouseLeave",["mouseout","mouseover"]);uo("onPointerEnter",["pointerout","pointerover"]);uo("onPointerLeave",["pointerout","pointerover"]);Ss("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ss("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ss("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ss("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ss("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ss("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var sa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),vM=new Set("cancel close invalid load scroll toggle".split(" ").concat(sa));function Jm(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,mS(i,e,void 0,n),n.currentTarget=null}function v_(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;Jm(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;Jm(r,a,u),s=l}}}if(Bu)throw n=_h,Bu=!1,_h=null,n}function Et(n,e){var t=e[Rh];t===void 0&&(t=e[Rh]=new Set);var i=n+"__bubble";t.has(i)||(__(e,n,2,!1),t.add(i))}function rf(n,e,t){var i=0;e&&(i|=4),__(t,n,i,e)}var El="_reactListening"+Math.random().toString(36).slice(2);function Da(n){if(!n[El]){n[El]=!0,Tv.forEach(function(t){t!=="selectionchange"&&(vM.has(t)||rf(t,!1,n),rf(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[El]||(e[El]=!0,rf("selectionchange",!1,e))}}function __(n,e,t,i){switch(t_(e)){case 1:var r=LS;break;case 4:r=IS;break;default:r=sp}t=r.bind(null,e,t,n),r=void 0,!vh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function sf(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=ss(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Hv(function(){var u=s,c=tp(t),f=[];e:{var d=g_.get(n);if(d!==void 0){var p=ap,g=n;switch(n){case"keypress":if(Su(t)===0)break e;case"keydown":case"keyup":p=qS;break;case"focusin":g="focus",p=Zc;break;case"focusout":g="blur",p=Zc;break;case"beforeblur":case"afterblur":p=Zc;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=km;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=US;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=JS;break;case h_:case d_:case p_:p=kS;break;case m_:p=QS;break;case"scroll":p=NS;break;case"wheel":p=eM;break;case"copy":case"cut":case"paste":p=BS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Bm}var _=(e&4)!==0,m=!_&&n==="scroll",h=_?d!==null?d+"Capture":null:d;_=[];for(var v=u,y;v!==null;){y=v;var S=y.stateNode;if(y.tag===5&&S!==null&&(y=S,h!==null&&(S=Ra(v,h),S!=null&&_.push(Ua(v,S,y)))),m)break;v=v.return}0<_.length&&(d=new p(d,g,null,t,c),f.push({event:d,listeners:_}))}}if(!(e&7)){e:{if(d=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",d&&t!==mh&&(g=t.relatedTarget||t.fromElement)&&(ss(g)||g[ar]))break e;if((p||d)&&(d=c.window===c?c:(d=c.ownerDocument)?d.defaultView||d.parentWindow:window,p?(g=t.relatedTarget||t.toElement,p=u,g=g?ss(g):null,g!==null&&(m=Ms(g),g!==m||g.tag!==5&&g.tag!==6)&&(g=null)):(p=null,g=u),p!==g)){if(_=km,S="onMouseLeave",h="onMouseEnter",v="mouse",(n==="pointerout"||n==="pointerover")&&(_=Bm,S="onPointerLeave",h="onPointerEnter",v="pointer"),m=p==null?d:$s(p),y=g==null?d:$s(g),d=new _(S,v+"leave",p,t,c),d.target=m,d.relatedTarget=y,S=null,ss(c)===u&&(_=new _(h,v+"enter",g,t,c),_.target=y,_.relatedTarget=m,S=_),m=S,p&&g)t:{for(_=p,h=g,v=0,y=_;y;y=As(y))v++;for(y=0,S=h;S;S=As(S))y++;for(;0<v-y;)_=As(_),v--;for(;0<y-v;)h=As(h),y--;for(;v--;){if(_===h||h!==null&&_===h.alternate)break t;_=As(_),h=As(h)}_=null}else _=null;p!==null&&Zm(f,d,p,_,!1),g!==null&&m!==null&&Zm(f,m,g,_,!0)}}e:{if(d=u?$s(u):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var T=aM;else if(Vm(d))if(a_)T=fM;else{T=uM;var E=lM}else(p=d.nodeName)&&p.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(T=cM);if(T&&(T=T(n,u))){o_(f,T,t,c);break e}E&&E(n,d,u),n==="focusout"&&(E=d._wrapperState)&&E.controlled&&d.type==="number"&&ch(d,"number",d.value)}switch(E=u?$s(u):window,n){case"focusin":(Vm(E)||E.contentEditable==="true")&&(Ys=E,Mh=u,ma=null);break;case"focusout":ma=Mh=Ys=null;break;case"mousedown":wh=!0;break;case"contextmenu":case"mouseup":case"dragend":wh=!1,$m(f,t,c);break;case"selectionchange":if(pM)break;case"keydown":case"keyup":$m(f,t,c)}var x;if(up)e:{switch(n){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else Xs?r_(n,t)&&(M="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(M="onCompositionStart");M&&(i_&&t.locale!=="ko"&&(Xs||M!=="onCompositionStart"?M==="onCompositionEnd"&&Xs&&(x=n_()):(Lr=c,op="value"in Lr?Lr.value:Lr.textContent,Xs=!0)),E=Xu(u,M),0<E.length&&(M=new zm(M,n,null,t,c),f.push({event:M,listeners:E}),x?M.data=x:(x=s_(t),x!==null&&(M.data=x)))),(x=nM?iM(n,t):rM(n,t))&&(u=Xu(u,"onBeforeInput"),0<u.length&&(c=new zm("onBeforeInput","beforeinput",null,t,c),f.push({event:c,listeners:u}),c.data=x))}v_(f,e)})}function Ua(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Xu(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Ra(n,t),s!=null&&i.unshift(Ua(n,s,r)),s=Ra(n,e),s!=null&&i.push(Ua(n,s,r))),n=n.return}return i}function As(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Zm(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=Ra(t,s),l!=null&&o.unshift(Ua(t,l,a))):r||(l=Ra(t,s),l!=null&&o.push(Ua(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var _M=/\r\n?/g,xM=/\u0000|\uFFFD/g;function Qm(n){return(typeof n=="string"?n:""+n).replace(_M,`
`).replace(xM,"")}function Tl(n,e,t){if(e=Qm(e),Qm(n)!==e&&t)throw Error(xe(425))}function Yu(){}var Eh=null,Th=null;function Ah(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var bh=typeof setTimeout=="function"?setTimeout:void 0,yM=typeof clearTimeout=="function"?clearTimeout:void 0,jm=typeof Promise=="function"?Promise:void 0,SM=typeof queueMicrotask=="function"?queueMicrotask:typeof jm<"u"?function(n){return jm.resolve(null).then(n).catch(MM)}:bh;function MM(n){setTimeout(function(){throw n})}function of(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),La(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);La(e)}function kr(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function e0(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Ro=Math.random().toString(36).slice(2),Ui="__reactFiber$"+Ro,Fa="__reactProps$"+Ro,ar="__reactContainer$"+Ro,Rh="__reactEvents$"+Ro,wM="__reactListeners$"+Ro,EM="__reactHandles$"+Ro;function ss(n){var e=n[Ui];if(e)return e;for(var t=n.parentNode;t;){if(e=t[ar]||t[Ui]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=e0(n);n!==null;){if(t=n[Ui])return t;n=e0(n)}return e}n=t,t=n.parentNode}return null}function al(n){return n=n[Ui]||n[ar],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function $s(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(xe(33))}function Tc(n){return n[Fa]||null}var Ch=[],Ks=-1;function $r(n){return{current:n}}function Tt(n){0>Ks||(n.current=Ch[Ks],Ch[Ks]=null,Ks--)}function wt(n,e){Ks++,Ch[Ks]=n.current,n.current=e}var Wr={},Mn=$r(Wr),Bn=$r(!1),fs=Wr;function co(n,e){var t=n.type.contextTypes;if(!t)return Wr;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Hn(n){return n=n.childContextTypes,n!=null}function qu(){Tt(Bn),Tt(Mn)}function t0(n,e,t){if(Mn.current!==Wr)throw Error(xe(168));wt(Mn,e),wt(Bn,t)}function x_(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(xe(108,lS(n)||"Unknown",r));return Ft({},t,i)}function $u(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Wr,fs=Mn.current,wt(Mn,n),wt(Bn,Bn.current),!0}function n0(n,e,t){var i=n.stateNode;if(!i)throw Error(xe(169));t?(n=x_(n,e,fs),i.__reactInternalMemoizedMergedChildContext=n,Tt(Bn),Tt(Mn),wt(Mn,n)):Tt(Bn),wt(Bn,t)}var ji=null,Ac=!1,af=!1;function y_(n){ji===null?ji=[n]:ji.push(n)}function TM(n){Ac=!0,y_(n)}function Kr(){if(!af&&ji!==null){af=!0;var n=0,e=xt;try{var t=ji;for(xt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}ji=null,Ac=!1}catch(r){throw ji!==null&&(ji=ji.slice(n+1)),Xv(np,Kr),r}finally{xt=e,af=!1}}return null}var Js=[],Zs=0,Ku=null,Ju=0,si=[],oi=0,hs=null,er=1,tr="";function is(n,e){Js[Zs++]=Ju,Js[Zs++]=Ku,Ku=n,Ju=e}function S_(n,e,t){si[oi++]=er,si[oi++]=tr,si[oi++]=hs,hs=n;var i=er;n=tr;var r=32-Ti(i)-1;i&=~(1<<r),t+=1;var s=32-Ti(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,er=1<<32-Ti(e)+r|t<<r|i,tr=s+n}else er=1<<s|t<<r|i,tr=n}function fp(n){n.return!==null&&(is(n,1),S_(n,1,0))}function hp(n){for(;n===Ku;)Ku=Js[--Zs],Js[Zs]=null,Ju=Js[--Zs],Js[Zs]=null;for(;n===hs;)hs=si[--oi],si[oi]=null,tr=si[--oi],si[oi]=null,er=si[--oi],si[oi]=null}var Zn=null,Jn=null,Ct=!1,Mi=null;function M_(n,e){var t=li(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function i0(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,Zn=n,Jn=kr(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,Zn=n,Jn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=hs!==null?{id:er,overflow:tr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=li(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,Zn=n,Jn=null,!0):!1;default:return!1}}function Ph(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Lh(n){if(Ct){var e=Jn;if(e){var t=e;if(!i0(n,e)){if(Ph(n))throw Error(xe(418));e=kr(t.nextSibling);var i=Zn;e&&i0(n,e)?M_(i,t):(n.flags=n.flags&-4097|2,Ct=!1,Zn=n)}}else{if(Ph(n))throw Error(xe(418));n.flags=n.flags&-4097|2,Ct=!1,Zn=n}}}function r0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Zn=n}function Al(n){if(n!==Zn)return!1;if(!Ct)return r0(n),Ct=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Ah(n.type,n.memoizedProps)),e&&(e=Jn)){if(Ph(n))throw w_(),Error(xe(418));for(;e;)M_(n,e),e=kr(e.nextSibling)}if(r0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(xe(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){Jn=kr(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}Jn=null}}else Jn=Zn?kr(n.stateNode.nextSibling):null;return!0}function w_(){for(var n=Jn;n;)n=kr(n.nextSibling)}function fo(){Jn=Zn=null,Ct=!1}function dp(n){Mi===null?Mi=[n]:Mi.push(n)}var AM=fr.ReactCurrentBatchConfig;function zo(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(xe(309));var i=t.stateNode}if(!i)throw Error(xe(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(xe(284));if(!t._owner)throw Error(xe(290,n))}return n}function bl(n,e){throw n=Object.prototype.toString.call(e),Error(xe(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function s0(n){var e=n._init;return e(n._payload)}function E_(n){function e(h,v){if(n){var y=h.deletions;y===null?(h.deletions=[v],h.flags|=16):y.push(v)}}function t(h,v){if(!n)return null;for(;v!==null;)e(h,v),v=v.sibling;return null}function i(h,v){for(h=new Map;v!==null;)v.key!==null?h.set(v.key,v):h.set(v.index,v),v=v.sibling;return h}function r(h,v){return h=Gr(h,v),h.index=0,h.sibling=null,h}function s(h,v,y){return h.index=y,n?(y=h.alternate,y!==null?(y=y.index,y<v?(h.flags|=2,v):y):(h.flags|=2,v)):(h.flags|=1048576,v)}function o(h){return n&&h.alternate===null&&(h.flags|=2),h}function a(h,v,y,S){return v===null||v.tag!==6?(v=pf(y,h.mode,S),v.return=h,v):(v=r(v,y),v.return=h,v)}function l(h,v,y,S){var T=y.type;return T===Ws?c(h,v,y.props.children,S,y.key):v!==null&&(v.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Tr&&s0(T)===v.type)?(S=r(v,y.props),S.ref=zo(h,v,y),S.return=h,S):(S=Ru(y.type,y.key,y.props,null,h.mode,S),S.ref=zo(h,v,y),S.return=h,S)}function u(h,v,y,S){return v===null||v.tag!==4||v.stateNode.containerInfo!==y.containerInfo||v.stateNode.implementation!==y.implementation?(v=mf(y,h.mode,S),v.return=h,v):(v=r(v,y.children||[]),v.return=h,v)}function c(h,v,y,S,T){return v===null||v.tag!==7?(v=us(y,h.mode,S,T),v.return=h,v):(v=r(v,y),v.return=h,v)}function f(h,v,y){if(typeof v=="string"&&v!==""||typeof v=="number")return v=pf(""+v,h.mode,y),v.return=h,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case gl:return y=Ru(v.type,v.key,v.props,null,h.mode,y),y.ref=zo(h,null,v),y.return=h,y;case Vs:return v=mf(v,h.mode,y),v.return=h,v;case Tr:var S=v._init;return f(h,S(v._payload),y)}if(ia(v)||Do(v))return v=us(v,h.mode,y,null),v.return=h,v;bl(h,v)}return null}function d(h,v,y,S){var T=v!==null?v.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return T!==null?null:a(h,v,""+y,S);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case gl:return y.key===T?l(h,v,y,S):null;case Vs:return y.key===T?u(h,v,y,S):null;case Tr:return T=y._init,d(h,v,T(y._payload),S)}if(ia(y)||Do(y))return T!==null?null:c(h,v,y,S,null);bl(h,y)}return null}function p(h,v,y,S,T){if(typeof S=="string"&&S!==""||typeof S=="number")return h=h.get(y)||null,a(v,h,""+S,T);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case gl:return h=h.get(S.key===null?y:S.key)||null,l(v,h,S,T);case Vs:return h=h.get(S.key===null?y:S.key)||null,u(v,h,S,T);case Tr:var E=S._init;return p(h,v,y,E(S._payload),T)}if(ia(S)||Do(S))return h=h.get(y)||null,c(v,h,S,T,null);bl(v,S)}return null}function g(h,v,y,S){for(var T=null,E=null,x=v,M=v=0,N=null;x!==null&&M<y.length;M++){x.index>M?(N=x,x=null):N=x.sibling;var P=d(h,x,y[M],S);if(P===null){x===null&&(x=N);break}n&&x&&P.alternate===null&&e(h,x),v=s(P,v,M),E===null?T=P:E.sibling=P,E=P,x=N}if(M===y.length)return t(h,x),Ct&&is(h,M),T;if(x===null){for(;M<y.length;M++)x=f(h,y[M],S),x!==null&&(v=s(x,v,M),E===null?T=x:E.sibling=x,E=x);return Ct&&is(h,M),T}for(x=i(h,x);M<y.length;M++)N=p(x,h,M,y[M],S),N!==null&&(n&&N.alternate!==null&&x.delete(N.key===null?M:N.key),v=s(N,v,M),E===null?T=N:E.sibling=N,E=N);return n&&x.forEach(function(R){return e(h,R)}),Ct&&is(h,M),T}function _(h,v,y,S){var T=Do(y);if(typeof T!="function")throw Error(xe(150));if(y=T.call(y),y==null)throw Error(xe(151));for(var E=T=null,x=v,M=v=0,N=null,P=y.next();x!==null&&!P.done;M++,P=y.next()){x.index>M?(N=x,x=null):N=x.sibling;var R=d(h,x,P.value,S);if(R===null){x===null&&(x=N);break}n&&x&&R.alternate===null&&e(h,x),v=s(R,v,M),E===null?T=R:E.sibling=R,E=R,x=N}if(P.done)return t(h,x),Ct&&is(h,M),T;if(x===null){for(;!P.done;M++,P=y.next())P=f(h,P.value,S),P!==null&&(v=s(P,v,M),E===null?T=P:E.sibling=P,E=P);return Ct&&is(h,M),T}for(x=i(h,x);!P.done;M++,P=y.next())P=p(x,h,M,P.value,S),P!==null&&(n&&P.alternate!==null&&x.delete(P.key===null?M:P.key),v=s(P,v,M),E===null?T=P:E.sibling=P,E=P);return n&&x.forEach(function(I){return e(h,I)}),Ct&&is(h,M),T}function m(h,v,y,S){if(typeof y=="object"&&y!==null&&y.type===Ws&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case gl:e:{for(var T=y.key,E=v;E!==null;){if(E.key===T){if(T=y.type,T===Ws){if(E.tag===7){t(h,E.sibling),v=r(E,y.props.children),v.return=h,h=v;break e}}else if(E.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Tr&&s0(T)===E.type){t(h,E.sibling),v=r(E,y.props),v.ref=zo(h,E,y),v.return=h,h=v;break e}t(h,E);break}else e(h,E);E=E.sibling}y.type===Ws?(v=us(y.props.children,h.mode,S,y.key),v.return=h,h=v):(S=Ru(y.type,y.key,y.props,null,h.mode,S),S.ref=zo(h,v,y),S.return=h,h=S)}return o(h);case Vs:e:{for(E=y.key;v!==null;){if(v.key===E)if(v.tag===4&&v.stateNode.containerInfo===y.containerInfo&&v.stateNode.implementation===y.implementation){t(h,v.sibling),v=r(v,y.children||[]),v.return=h,h=v;break e}else{t(h,v);break}else e(h,v);v=v.sibling}v=mf(y,h.mode,S),v.return=h,h=v}return o(h);case Tr:return E=y._init,m(h,v,E(y._payload),S)}if(ia(y))return g(h,v,y,S);if(Do(y))return _(h,v,y,S);bl(h,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,v!==null&&v.tag===6?(t(h,v.sibling),v=r(v,y),v.return=h,h=v):(t(h,v),v=pf(y,h.mode,S),v.return=h,h=v),o(h)):t(h,v)}return m}var ho=E_(!0),T_=E_(!1),Zu=$r(null),Qu=null,Qs=null,pp=null;function mp(){pp=Qs=Qu=null}function gp(n){var e=Zu.current;Tt(Zu),n._currentValue=e}function Ih(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function oo(n,e){Qu=n,pp=Qs=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(kn=!0),n.firstContext=null)}function ci(n){var e=n._currentValue;if(pp!==n)if(n={context:n,memoizedValue:e,next:null},Qs===null){if(Qu===null)throw Error(xe(308));Qs=n,Qu.dependencies={lanes:0,firstContext:n}}else Qs=Qs.next=n;return e}var os=null;function vp(n){os===null?os=[n]:os.push(n)}function A_(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,vp(e)):(t.next=r.next,r.next=t),e.interleaved=t,lr(n,i)}function lr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Ar=!1;function _p(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function b_(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function ir(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function zr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,dt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,lr(n,t)}return r=i.interleaved,r===null?(e.next=e,vp(i)):(e.next=r.next,r.next=e),i.interleaved=e,lr(n,t)}function Mu(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,ip(n,t)}}function o0(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function ju(n,e,t,i){var r=n.updateQueue;Ar=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=n.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var f=r.baseState;o=0,c=u=l=null,a=s;do{var d=a.lane,p=a.eventTime;if((i&d)===d){c!==null&&(c=c.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var g=n,_=a;switch(d=e,p=t,_.tag){case 1:if(g=_.payload,typeof g=="function"){f=g.call(p,f,d);break e}f=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=_.payload,d=typeof g=="function"?g.call(p,f,d):g,d==null)break e;f=Ft({},f,d);break e;case 2:Ar=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,d=r.effects,d===null?r.effects=[a]:d.push(a))}else p={eventTime:p,lane:d,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=p,l=f):c=c.next=p,o|=d;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;d=a,a=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(c===null&&(l=f),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);ps|=o,n.lanes=o,n.memoizedState=f}}function a0(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(xe(191,r));r.call(i)}}}var ll={},zi=$r(ll),Oa=$r(ll),ka=$r(ll);function as(n){if(n===ll)throw Error(xe(174));return n}function xp(n,e){switch(wt(ka,e),wt(Oa,n),wt(zi,ll),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:hh(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=hh(e,n)}Tt(zi),wt(zi,e)}function po(){Tt(zi),Tt(Oa),Tt(ka)}function R_(n){as(ka.current);var e=as(zi.current),t=hh(e,n.type);e!==t&&(wt(Oa,n),wt(zi,t))}function yp(n){Oa.current===n&&(Tt(zi),Tt(Oa))}var Nt=$r(0);function ec(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var lf=[];function Sp(){for(var n=0;n<lf.length;n++)lf[n]._workInProgressVersionPrimary=null;lf.length=0}var wu=fr.ReactCurrentDispatcher,uf=fr.ReactCurrentBatchConfig,ds=0,Ut=null,qt=null,en=null,tc=!1,ga=!1,za=0,bM=0;function mn(){throw Error(xe(321))}function Mp(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!bi(n[t],e[t]))return!1;return!0}function wp(n,e,t,i,r,s){if(ds=s,Ut=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,wu.current=n===null||n.memoizedState===null?LM:IM,n=t(i,r),ga){s=0;do{if(ga=!1,za=0,25<=s)throw Error(xe(301));s+=1,en=qt=null,e.updateQueue=null,wu.current=NM,n=t(i,r)}while(ga)}if(wu.current=nc,e=qt!==null&&qt.next!==null,ds=0,en=qt=Ut=null,tc=!1,e)throw Error(xe(300));return n}function Ep(){var n=za!==0;return za=0,n}function Ni(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return en===null?Ut.memoizedState=en=n:en=en.next=n,en}function fi(){if(qt===null){var n=Ut.alternate;n=n!==null?n.memoizedState:null}else n=qt.next;var e=en===null?Ut.memoizedState:en.next;if(e!==null)en=e,qt=n;else{if(n===null)throw Error(xe(310));qt=n,n={memoizedState:qt.memoizedState,baseState:qt.baseState,baseQueue:qt.baseQueue,queue:qt.queue,next:null},en===null?Ut.memoizedState=en=n:en=en.next=n}return en}function Ba(n,e){return typeof e=="function"?e(n):e}function cf(n){var e=fi(),t=e.queue;if(t===null)throw Error(xe(311));t.lastRenderedReducer=n;var i=qt,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((ds&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var f={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=f,o=i):l=l.next=f,Ut.lanes|=c,ps|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,bi(i,e.memoizedState)||(kn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Ut.lanes|=s,ps|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function ff(n){var e=fi(),t=e.queue;if(t===null)throw Error(xe(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);bi(s,e.memoizedState)||(kn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function C_(){}function P_(n,e){var t=Ut,i=fi(),r=e(),s=!bi(i.memoizedState,r);if(s&&(i.memoizedState=r,kn=!0),i=i.queue,Tp(N_.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||en!==null&&en.memoizedState.tag&1){if(t.flags|=2048,Ha(9,I_.bind(null,t,i,r,e),void 0,null),nn===null)throw Error(xe(349));ds&30||L_(t,e,r)}return r}function L_(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Ut.updateQueue,e===null?(e={lastEffect:null,stores:null},Ut.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function I_(n,e,t,i){e.value=t,e.getSnapshot=i,D_(e)&&U_(n)}function N_(n,e,t){return t(function(){D_(e)&&U_(n)})}function D_(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!bi(n,t)}catch{return!0}}function U_(n){var e=lr(n,1);e!==null&&Ai(e,n,1,-1)}function l0(n){var e=Ni();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ba,lastRenderedState:n},e.queue=n,n=n.dispatch=PM.bind(null,Ut,n),[e.memoizedState,n]}function Ha(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Ut.updateQueue,e===null?(e={lastEffect:null,stores:null},Ut.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function F_(){return fi().memoizedState}function Eu(n,e,t,i){var r=Ni();Ut.flags|=n,r.memoizedState=Ha(1|e,t,void 0,i===void 0?null:i)}function bc(n,e,t,i){var r=fi();i=i===void 0?null:i;var s=void 0;if(qt!==null){var o=qt.memoizedState;if(s=o.destroy,i!==null&&Mp(i,o.deps)){r.memoizedState=Ha(e,t,s,i);return}}Ut.flags|=n,r.memoizedState=Ha(1|e,t,s,i)}function u0(n,e){return Eu(8390656,8,n,e)}function Tp(n,e){return bc(2048,8,n,e)}function O_(n,e){return bc(4,2,n,e)}function k_(n,e){return bc(4,4,n,e)}function z_(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function B_(n,e,t){return t=t!=null?t.concat([n]):null,bc(4,4,z_.bind(null,e,n),t)}function Ap(){}function H_(n,e){var t=fi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Mp(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function G_(n,e){var t=fi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Mp(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function V_(n,e,t){return ds&21?(bi(t,e)||(t=$v(),Ut.lanes|=t,ps|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,kn=!0),n.memoizedState=t)}function RM(n,e){var t=xt;xt=t!==0&&4>t?t:4,n(!0);var i=uf.transition;uf.transition={};try{n(!1),e()}finally{xt=t,uf.transition=i}}function W_(){return fi().memoizedState}function CM(n,e,t){var i=Hr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},X_(n))Y_(e,t);else if(t=A_(n,e,t,i),t!==null){var r=Rn();Ai(t,n,i,r),q_(t,e,i)}}function PM(n,e,t){var i=Hr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(X_(n))Y_(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,bi(a,o)){var l=e.interleaved;l===null?(r.next=r,vp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=A_(n,e,r,i),t!==null&&(r=Rn(),Ai(t,n,i,r),q_(t,e,i))}}function X_(n){var e=n.alternate;return n===Ut||e!==null&&e===Ut}function Y_(n,e){ga=tc=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function q_(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,ip(n,t)}}var nc={readContext:ci,useCallback:mn,useContext:mn,useEffect:mn,useImperativeHandle:mn,useInsertionEffect:mn,useLayoutEffect:mn,useMemo:mn,useReducer:mn,useRef:mn,useState:mn,useDebugValue:mn,useDeferredValue:mn,useTransition:mn,useMutableSource:mn,useSyncExternalStore:mn,useId:mn,unstable_isNewReconciler:!1},LM={readContext:ci,useCallback:function(n,e){return Ni().memoizedState=[n,e===void 0?null:e],n},useContext:ci,useEffect:u0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Eu(4194308,4,z_.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Eu(4194308,4,n,e)},useInsertionEffect:function(n,e){return Eu(4,2,n,e)},useMemo:function(n,e){var t=Ni();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Ni();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=CM.bind(null,Ut,n),[i.memoizedState,n]},useRef:function(n){var e=Ni();return n={current:n},e.memoizedState=n},useState:l0,useDebugValue:Ap,useDeferredValue:function(n){return Ni().memoizedState=n},useTransition:function(){var n=l0(!1),e=n[0];return n=RM.bind(null,n[1]),Ni().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Ut,r=Ni();if(Ct){if(t===void 0)throw Error(xe(407));t=t()}else{if(t=e(),nn===null)throw Error(xe(349));ds&30||L_(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,u0(N_.bind(null,i,s,n),[n]),i.flags|=2048,Ha(9,I_.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Ni(),e=nn.identifierPrefix;if(Ct){var t=tr,i=er;t=(i&~(1<<32-Ti(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=za++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=bM++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},IM={readContext:ci,useCallback:H_,useContext:ci,useEffect:Tp,useImperativeHandle:B_,useInsertionEffect:O_,useLayoutEffect:k_,useMemo:G_,useReducer:cf,useRef:F_,useState:function(){return cf(Ba)},useDebugValue:Ap,useDeferredValue:function(n){var e=fi();return V_(e,qt.memoizedState,n)},useTransition:function(){var n=cf(Ba)[0],e=fi().memoizedState;return[n,e]},useMutableSource:C_,useSyncExternalStore:P_,useId:W_,unstable_isNewReconciler:!1},NM={readContext:ci,useCallback:H_,useContext:ci,useEffect:Tp,useImperativeHandle:B_,useInsertionEffect:O_,useLayoutEffect:k_,useMemo:G_,useReducer:ff,useRef:F_,useState:function(){return ff(Ba)},useDebugValue:Ap,useDeferredValue:function(n){var e=fi();return qt===null?e.memoizedState=n:V_(e,qt.memoizedState,n)},useTransition:function(){var n=ff(Ba)[0],e=fi().memoizedState;return[n,e]},useMutableSource:C_,useSyncExternalStore:P_,useId:W_,unstable_isNewReconciler:!1};function yi(n,e){if(n&&n.defaultProps){e=Ft({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Nh(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Ft({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Rc={isMounted:function(n){return(n=n._reactInternals)?Ms(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Rn(),r=Hr(n),s=ir(i,r);s.payload=e,t!=null&&(s.callback=t),e=zr(n,s,r),e!==null&&(Ai(e,n,r,i),Mu(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Rn(),r=Hr(n),s=ir(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=zr(n,s,r),e!==null&&(Ai(e,n,r,i),Mu(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Rn(),i=Hr(n),r=ir(t,i);r.tag=2,e!=null&&(r.callback=e),e=zr(n,r,i),e!==null&&(Ai(e,n,i,t),Mu(e,n,i))}};function c0(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Na(t,i)||!Na(r,s):!0}function $_(n,e,t){var i=!1,r=Wr,s=e.contextType;return typeof s=="object"&&s!==null?s=ci(s):(r=Hn(e)?fs:Mn.current,i=e.contextTypes,s=(i=i!=null)?co(n,r):Wr),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Rc,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function f0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Rc.enqueueReplaceState(e,e.state,null)}function Dh(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},_p(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=ci(s):(s=Hn(e)?fs:Mn.current,r.context=co(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Nh(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Rc.enqueueReplaceState(r,r.state,null),ju(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function mo(n,e){try{var t="",i=e;do t+=aS(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function hf(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Uh(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var DM=typeof WeakMap=="function"?WeakMap:Map;function K_(n,e,t){t=ir(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){rc||(rc=!0,Xh=i),Uh(n,e)},t}function J_(n,e,t){t=ir(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Uh(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Uh(n,e),typeof i!="function"&&(Br===null?Br=new Set([this]):Br.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function h0(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new DM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=$M.bind(null,n,e,t),e.then(n,n))}function d0(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function p0(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=ir(-1,1),e.tag=2,zr(t,e,1))),t.lanes|=1),n)}var UM=fr.ReactCurrentOwner,kn=!1;function bn(n,e,t,i){e.child=n===null?T_(e,null,t,i):ho(e,n.child,t,i)}function m0(n,e,t,i,r){t=t.render;var s=e.ref;return oo(e,r),i=wp(n,e,t,i,s,r),t=Ep(),n!==null&&!kn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,ur(n,e,r)):(Ct&&t&&fp(e),e.flags|=1,bn(n,e,i,r),e.child)}function g0(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!Dp(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,Z_(n,e,s,i,r)):(n=Ru(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:Na,t(o,i)&&n.ref===e.ref)return ur(n,e,r)}return e.flags|=1,n=Gr(s,i),n.ref=e.ref,n.return=e,e.child=n}function Z_(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Na(s,i)&&n.ref===e.ref)if(kn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(kn=!0);else return e.lanes=n.lanes,ur(n,e,r)}return Fh(n,e,t,i,r)}function Q_(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},wt(eo,qn),qn|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,wt(eo,qn),qn|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,wt(eo,qn),qn|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,wt(eo,qn),qn|=i;return bn(n,e,r,t),e.child}function j_(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Fh(n,e,t,i,r){var s=Hn(t)?fs:Mn.current;return s=co(e,s),oo(e,r),t=wp(n,e,t,i,s,r),i=Ep(),n!==null&&!kn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,ur(n,e,r)):(Ct&&i&&fp(e),e.flags|=1,bn(n,e,t,r),e.child)}function v0(n,e,t,i,r){if(Hn(t)){var s=!0;$u(e)}else s=!1;if(oo(e,r),e.stateNode===null)Tu(n,e),$_(e,t,i),Dh(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=t.contextType;typeof u=="object"&&u!==null?u=ci(u):(u=Hn(t)?fs:Mn.current,u=co(e,u));var c=t.getDerivedStateFromProps,f=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&f0(e,o,i,u),Ar=!1;var d=e.memoizedState;o.state=d,ju(e,i,o,r),l=e.memoizedState,a!==i||d!==l||Bn.current||Ar?(typeof c=="function"&&(Nh(e,t,c,i),l=e.memoizedState),(a=Ar||c0(e,t,a,i,d,l,u))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,b_(n,e),a=e.memoizedProps,u=e.type===e.elementType?a:yi(e.type,a),o.props=u,f=e.pendingProps,d=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=ci(l):(l=Hn(t)?fs:Mn.current,l=co(e,l));var p=t.getDerivedStateFromProps;(c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||d!==l)&&f0(e,o,i,l),Ar=!1,d=e.memoizedState,o.state=d,ju(e,i,o,r);var g=e.memoizedState;a!==f||d!==g||Bn.current||Ar?(typeof p=="function"&&(Nh(e,t,p,i),g=e.memoizedState),(u=Ar||c0(e,t,u,i,d,g,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,g,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,g,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),o.props=i,o.state=g,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),i=!1)}return Oh(n,e,t,i,s,r)}function Oh(n,e,t,i,r,s){j_(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&n0(e,t,!1),ur(n,e,s);i=e.stateNode,UM.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=ho(e,n.child,null,s),e.child=ho(e,null,a,s)):bn(n,e,a,s),e.memoizedState=i.state,r&&n0(e,t,!0),e.child}function ex(n){var e=n.stateNode;e.pendingContext?t0(n,e.pendingContext,e.pendingContext!==e.context):e.context&&t0(n,e.context,!1),xp(n,e.containerInfo)}function _0(n,e,t,i,r){return fo(),dp(r),e.flags|=256,bn(n,e,t,i),e.child}var kh={dehydrated:null,treeContext:null,retryLane:0};function zh(n){return{baseLanes:n,cachePool:null,transitions:null}}function tx(n,e,t){var i=e.pendingProps,r=Nt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),wt(Nt,r&1),n===null)return Lh(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Lc(o,i,0,null),n=us(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=zh(t),e.memoizedState=kh,n):bp(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return FM(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Gr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Gr(a,s):(s=us(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?zh(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=kh,i}return s=n.child,n=s.sibling,i=Gr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function bp(n,e){return e=Lc({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Rl(n,e,t,i){return i!==null&&dp(i),ho(e,n.child,null,t),n=bp(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function FM(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=hf(Error(xe(422))),Rl(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Lc({mode:"visible",children:i.children},r,0,null),s=us(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&ho(e,n.child,null,o),e.child.memoizedState=zh(o),e.memoizedState=kh,s);if(!(e.mode&1))return Rl(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(xe(419)),i=hf(s,i,void 0),Rl(n,e,o,i)}if(a=(o&n.childLanes)!==0,kn||a){if(i=nn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,lr(n,r),Ai(i,n,r,-1))}return Np(),i=hf(Error(xe(421))),Rl(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=KM.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,Jn=kr(r.nextSibling),Zn=e,Ct=!0,Mi=null,n!==null&&(si[oi++]=er,si[oi++]=tr,si[oi++]=hs,er=n.id,tr=n.overflow,hs=e),e=bp(e,i.children),e.flags|=4096,e)}function x0(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Ih(n.return,e,t)}function df(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function nx(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(bn(n,e,i.children,t),i=Nt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&x0(n,t,e);else if(n.tag===19)x0(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(wt(Nt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&ec(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),df(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&ec(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}df(e,!0,t,null,s);break;case"together":df(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Tu(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function ur(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),ps|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(xe(153));if(e.child!==null){for(n=e.child,t=Gr(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Gr(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function OM(n,e,t){switch(e.tag){case 3:ex(e),fo();break;case 5:R_(e);break;case 1:Hn(e.type)&&$u(e);break;case 4:xp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;wt(Zu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(wt(Nt,Nt.current&1),e.flags|=128,null):t&e.child.childLanes?tx(n,e,t):(wt(Nt,Nt.current&1),n=ur(n,e,t),n!==null?n.sibling:null);wt(Nt,Nt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return nx(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),wt(Nt,Nt.current),i)break;return null;case 22:case 23:return e.lanes=0,Q_(n,e,t)}return ur(n,e,t)}var ix,Bh,rx,sx;ix=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Bh=function(){};rx=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,as(zi.current);var s=null;switch(t){case"input":r=lh(n,r),i=lh(n,i),s=[];break;case"select":r=Ft({},r,{value:void 0}),i=Ft({},i,{value:void 0}),s=[];break;case"textarea":r=fh(n,r),i=fh(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Yu)}dh(t,i);var o;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Aa.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Aa.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&Et("scroll",n),s||a===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};sx=function(n,e,t,i){t!==i&&(e.flags|=4)};function Bo(n,e){if(!Ct)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function gn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function kM(n,e,t){var i=e.pendingProps;switch(hp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return gn(e),null;case 1:return Hn(e.type)&&qu(),gn(e),null;case 3:return i=e.stateNode,po(),Tt(Bn),Tt(Mn),Sp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Al(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Mi!==null&&($h(Mi),Mi=null))),Bh(n,e),gn(e),null;case 5:yp(e);var r=as(ka.current);if(t=e.type,n!==null&&e.stateNode!=null)rx(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(xe(166));return gn(e),null}if(n=as(zi.current),Al(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Ui]=e,i[Fa]=s,n=(e.mode&1)!==0,t){case"dialog":Et("cancel",i),Et("close",i);break;case"iframe":case"object":case"embed":Et("load",i);break;case"video":case"audio":for(r=0;r<sa.length;r++)Et(sa[r],i);break;case"source":Et("error",i);break;case"img":case"image":case"link":Et("error",i),Et("load",i);break;case"details":Et("toggle",i);break;case"input":Rm(i,s),Et("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Et("invalid",i);break;case"textarea":Pm(i,s),Et("invalid",i)}dh(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Tl(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Tl(i.textContent,a,n),r=["children",""+a]):Aa.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Et("scroll",i)}switch(t){case"input":vl(i),Cm(i,s,!0);break;case"textarea":vl(i),Lm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Yu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Nv(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Ui]=e,n[Fa]=i,ix(n,e,!1,!1),e.stateNode=n;e:{switch(o=ph(t,i),t){case"dialog":Et("cancel",n),Et("close",n),r=i;break;case"iframe":case"object":case"embed":Et("load",n),r=i;break;case"video":case"audio":for(r=0;r<sa.length;r++)Et(sa[r],n);r=i;break;case"source":Et("error",n),r=i;break;case"img":case"image":case"link":Et("error",n),Et("load",n),r=i;break;case"details":Et("toggle",n),r=i;break;case"input":Rm(n,i),r=lh(n,i),Et("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Ft({},i,{value:void 0}),Et("invalid",n);break;case"textarea":Pm(n,i),r=fh(n,i),Et("invalid",n);break;default:r=i}dh(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Fv(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Dv(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&ba(n,l):typeof l=="number"&&ba(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Aa.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Et("scroll",n):l!=null&&Zd(n,s,l,o))}switch(t){case"input":vl(n),Cm(n,i,!1);break;case"textarea":vl(n),Lm(n);break;case"option":i.value!=null&&n.setAttribute("value",""+Vr(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?no(n,!!i.multiple,s,!1):i.defaultValue!=null&&no(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Yu)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return gn(e),null;case 6:if(n&&e.stateNode!=null)sx(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(xe(166));if(t=as(ka.current),as(zi.current),Al(e)){if(i=e.stateNode,t=e.memoizedProps,i[Ui]=e,(s=i.nodeValue!==t)&&(n=Zn,n!==null))switch(n.tag){case 3:Tl(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Tl(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Ui]=e,e.stateNode=i}return gn(e),null;case 13:if(Tt(Nt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Ct&&Jn!==null&&e.mode&1&&!(e.flags&128))w_(),fo(),e.flags|=98560,s=!1;else if(s=Al(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(xe(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(xe(317));s[Ui]=e}else fo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;gn(e),s=!1}else Mi!==null&&($h(Mi),Mi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Nt.current&1?$t===0&&($t=3):Np())),e.updateQueue!==null&&(e.flags|=4),gn(e),null);case 4:return po(),Bh(n,e),n===null&&Da(e.stateNode.containerInfo),gn(e),null;case 10:return gp(e.type._context),gn(e),null;case 17:return Hn(e.type)&&qu(),gn(e),null;case 19:if(Tt(Nt),s=e.memoizedState,s===null)return gn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Bo(s,!1);else{if($t!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=ec(n),o!==null){for(e.flags|=128,Bo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return wt(Nt,Nt.current&1|2),e.child}n=n.sibling}s.tail!==null&&Bt()>go&&(e.flags|=128,i=!0,Bo(s,!1),e.lanes=4194304)}else{if(!i)if(n=ec(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Bo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Ct)return gn(e),null}else 2*Bt()-s.renderingStartTime>go&&t!==1073741824&&(e.flags|=128,i=!0,Bo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Bt(),e.sibling=null,t=Nt.current,wt(Nt,i?t&1|2:t&1),e):(gn(e),null);case 22:case 23:return Ip(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?qn&1073741824&&(gn(e),e.subtreeFlags&6&&(e.flags|=8192)):gn(e),null;case 24:return null;case 25:return null}throw Error(xe(156,e.tag))}function zM(n,e){switch(hp(e),e.tag){case 1:return Hn(e.type)&&qu(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return po(),Tt(Bn),Tt(Mn),Sp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return yp(e),null;case 13:if(Tt(Nt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(xe(340));fo()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Tt(Nt),null;case 4:return po(),null;case 10:return gp(e.type._context),null;case 22:case 23:return Ip(),null;case 24:return null;default:return null}}var Cl=!1,yn=!1,BM=typeof WeakSet=="function"?WeakSet:Set,Oe=null;function js(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){kt(n,e,i)}else t.current=null}function Hh(n,e,t){try{t()}catch(i){kt(n,e,i)}}var y0=!1;function HM(n,e){if(Eh=Vu,n=c_(),cp(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,u=0,c=0,f=n,d=null;t:for(;;){for(var p;f!==t||r!==0&&f.nodeType!==3||(a=o+r),f!==s||i!==0&&f.nodeType!==3||(l=o+i),f.nodeType===3&&(o+=f.nodeValue.length),(p=f.firstChild)!==null;)d=f,f=p;for(;;){if(f===n)break t;if(d===t&&++u===r&&(a=o),d===s&&++c===i&&(l=o),(p=f.nextSibling)!==null)break;f=d,d=f.parentNode}f=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Th={focusedElem:n,selectionRange:t},Vu=!1,Oe=e;Oe!==null;)if(e=Oe,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Oe=n;else for(;Oe!==null;){e=Oe;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var _=g.memoizedProps,m=g.memoizedState,h=e.stateNode,v=h.getSnapshotBeforeUpdate(e.elementType===e.type?_:yi(e.type,_),m);h.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(xe(163))}}catch(S){kt(e,e.return,S)}if(n=e.sibling,n!==null){n.return=e.return,Oe=n;break}Oe=e.return}return g=y0,y0=!1,g}function va(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&Hh(e,t,s)}r=r.next}while(r!==i)}}function Cc(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Gh(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function ox(n){var e=n.alternate;e!==null&&(n.alternate=null,ox(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Ui],delete e[Fa],delete e[Rh],delete e[wM],delete e[EM])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function ax(n){return n.tag===5||n.tag===3||n.tag===4}function S0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||ax(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Vh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Yu));else if(i!==4&&(n=n.child,n!==null))for(Vh(n,e,t),n=n.sibling;n!==null;)Vh(n,e,t),n=n.sibling}function Wh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(Wh(n,e,t),n=n.sibling;n!==null;)Wh(n,e,t),n=n.sibling}var sn=null,Si=!1;function pr(n,e,t){for(t=t.child;t!==null;)lx(n,e,t),t=t.sibling}function lx(n,e,t){if(ki&&typeof ki.onCommitFiberUnmount=="function")try{ki.onCommitFiberUnmount(Sc,t)}catch{}switch(t.tag){case 5:yn||js(t,e);case 6:var i=sn,r=Si;sn=null,pr(n,e,t),sn=i,Si=r,sn!==null&&(Si?(n=sn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):sn.removeChild(t.stateNode));break;case 18:sn!==null&&(Si?(n=sn,t=t.stateNode,n.nodeType===8?of(n.parentNode,t):n.nodeType===1&&of(n,t),La(n)):of(sn,t.stateNode));break;case 4:i=sn,r=Si,sn=t.stateNode.containerInfo,Si=!0,pr(n,e,t),sn=i,Si=r;break;case 0:case 11:case 14:case 15:if(!yn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Hh(t,e,o),r=r.next}while(r!==i)}pr(n,e,t);break;case 1:if(!yn&&(js(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){kt(t,e,a)}pr(n,e,t);break;case 21:pr(n,e,t);break;case 22:t.mode&1?(yn=(i=yn)||t.memoizedState!==null,pr(n,e,t),yn=i):pr(n,e,t);break;default:pr(n,e,t)}}function M0(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new BM),e.forEach(function(i){var r=JM.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function gi(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:sn=a.stateNode,Si=!1;break e;case 3:sn=a.stateNode.containerInfo,Si=!0;break e;case 4:sn=a.stateNode.containerInfo,Si=!0;break e}a=a.return}if(sn===null)throw Error(xe(160));lx(s,o,r),sn=null,Si=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){kt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)ux(e,n),e=e.sibling}function ux(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(gi(e,n),Pi(n),i&4){try{va(3,n,n.return),Cc(3,n)}catch(_){kt(n,n.return,_)}try{va(5,n,n.return)}catch(_){kt(n,n.return,_)}}break;case 1:gi(e,n),Pi(n),i&512&&t!==null&&js(t,t.return);break;case 5:if(gi(e,n),Pi(n),i&512&&t!==null&&js(t,t.return),n.flags&32){var r=n.stateNode;try{ba(r,"")}catch(_){kt(n,n.return,_)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Lv(r,s),ph(a,o);var u=ph(a,s);for(o=0;o<l.length;o+=2){var c=l[o],f=l[o+1];c==="style"?Fv(r,f):c==="dangerouslySetInnerHTML"?Dv(r,f):c==="children"?ba(r,f):Zd(r,c,f,u)}switch(a){case"input":uh(r,s);break;case"textarea":Iv(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?no(r,!!s.multiple,p,!1):d!==!!s.multiple&&(s.defaultValue!=null?no(r,!!s.multiple,s.defaultValue,!0):no(r,!!s.multiple,s.multiple?[]:"",!1))}r[Fa]=s}catch(_){kt(n,n.return,_)}}break;case 6:if(gi(e,n),Pi(n),i&4){if(n.stateNode===null)throw Error(xe(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(_){kt(n,n.return,_)}}break;case 3:if(gi(e,n),Pi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{La(e.containerInfo)}catch(_){kt(n,n.return,_)}break;case 4:gi(e,n),Pi(n);break;case 13:gi(e,n),Pi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Pp=Bt())),i&4&&M0(n);break;case 22:if(c=t!==null&&t.memoizedState!==null,n.mode&1?(yn=(u=yn)||c,gi(e,n),yn=u):gi(e,n),Pi(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!c&&n.mode&1)for(Oe=n,c=n.child;c!==null;){for(f=Oe=c;Oe!==null;){switch(d=Oe,p=d.child,d.tag){case 0:case 11:case 14:case 15:va(4,d,d.return);break;case 1:js(d,d.return);var g=d.stateNode;if(typeof g.componentWillUnmount=="function"){i=d,t=d.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(_){kt(i,t,_)}}break;case 5:js(d,d.return);break;case 22:if(d.memoizedState!==null){E0(f);continue}}p!==null?(p.return=d,Oe=p):E0(f)}c=c.sibling}e:for(c=null,f=n;;){if(f.tag===5){if(c===null){c=f;try{r=f.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=f.stateNode,l=f.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Uv("display",o))}catch(_){kt(n,n.return,_)}}}else if(f.tag===6){if(c===null)try{f.stateNode.nodeValue=u?"":f.memoizedProps}catch(_){kt(n,n.return,_)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===n)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===n)break e;for(;f.sibling===null;){if(f.return===null||f.return===n)break e;c===f&&(c=null),f=f.return}c===f&&(c=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:gi(e,n),Pi(n),i&4&&M0(n);break;case 21:break;default:gi(e,n),Pi(n)}}function Pi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(ax(t)){var i=t;break e}t=t.return}throw Error(xe(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(ba(r,""),i.flags&=-33);var s=S0(n);Wh(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=S0(n);Vh(n,a,o);break;default:throw Error(xe(161))}}catch(l){kt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function GM(n,e,t){Oe=n,cx(n)}function cx(n,e,t){for(var i=(n.mode&1)!==0;Oe!==null;){var r=Oe,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Cl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||yn;a=Cl;var u=yn;if(Cl=o,(yn=l)&&!u)for(Oe=r;Oe!==null;)o=Oe,l=o.child,o.tag===22&&o.memoizedState!==null?T0(r):l!==null?(l.return=o,Oe=l):T0(r);for(;s!==null;)Oe=s,cx(s),s=s.sibling;Oe=r,Cl=a,yn=u}w0(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Oe=s):w0(n)}}function w0(n){for(;Oe!==null;){var e=Oe;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:yn||Cc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!yn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:yi(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&a0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}a0(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var f=c.dehydrated;f!==null&&La(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(xe(163))}yn||e.flags&512&&Gh(e)}catch(d){kt(e,e.return,d)}}if(e===n){Oe=null;break}if(t=e.sibling,t!==null){t.return=e.return,Oe=t;break}Oe=e.return}}function E0(n){for(;Oe!==null;){var e=Oe;if(e===n){Oe=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Oe=t;break}Oe=e.return}}function T0(n){for(;Oe!==null;){var e=Oe;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Cc(4,e)}catch(l){kt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){kt(e,r,l)}}var s=e.return;try{Gh(e)}catch(l){kt(e,s,l)}break;case 5:var o=e.return;try{Gh(e)}catch(l){kt(e,o,l)}}}catch(l){kt(e,e.return,l)}if(e===n){Oe=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Oe=a;break}Oe=e.return}}var VM=Math.ceil,ic=fr.ReactCurrentDispatcher,Rp=fr.ReactCurrentOwner,ui=fr.ReactCurrentBatchConfig,dt=0,nn=null,Xt=null,ln=0,qn=0,eo=$r(0),$t=0,Ga=null,ps=0,Pc=0,Cp=0,_a=null,Fn=null,Pp=0,go=1/0,Qi=null,rc=!1,Xh=null,Br=null,Pl=!1,Ir=null,sc=0,xa=0,Yh=null,Au=-1,bu=0;function Rn(){return dt&6?Bt():Au!==-1?Au:Au=Bt()}function Hr(n){return n.mode&1?dt&2&&ln!==0?ln&-ln:AM.transition!==null?(bu===0&&(bu=$v()),bu):(n=xt,n!==0||(n=window.event,n=n===void 0?16:t_(n.type)),n):1}function Ai(n,e,t,i){if(50<xa)throw xa=0,Yh=null,Error(xe(185));sl(n,t,i),(!(dt&2)||n!==nn)&&(n===nn&&(!(dt&2)&&(Pc|=t),$t===4&&Cr(n,ln)),Gn(n,i),t===1&&dt===0&&!(e.mode&1)&&(go=Bt()+500,Ac&&Kr()))}function Gn(n,e){var t=n.callbackNode;AS(n,e);var i=Gu(n,n===nn?ln:0);if(i===0)t!==null&&Dm(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&Dm(t),e===1)n.tag===0?TM(A0.bind(null,n)):y_(A0.bind(null,n)),SM(function(){!(dt&6)&&Kr()}),t=null;else{switch(Kv(i)){case 1:t=np;break;case 4:t=Yv;break;case 16:t=Hu;break;case 536870912:t=qv;break;default:t=Hu}t=_x(t,fx.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function fx(n,e){if(Au=-1,bu=0,dt&6)throw Error(xe(327));var t=n.callbackNode;if(ao()&&n.callbackNode!==t)return null;var i=Gu(n,n===nn?ln:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=oc(n,i);else{e=i;var r=dt;dt|=2;var s=dx();(nn!==n||ln!==e)&&(Qi=null,go=Bt()+500,ls(n,e));do try{YM();break}catch(a){hx(n,a)}while(!0);mp(),ic.current=s,dt=r,Xt!==null?e=0:(nn=null,ln=0,e=$t)}if(e!==0){if(e===2&&(r=xh(n),r!==0&&(i=r,e=qh(n,r))),e===1)throw t=Ga,ls(n,0),Cr(n,i),Gn(n,Bt()),t;if(e===6)Cr(n,i);else{if(r=n.current.alternate,!(i&30)&&!WM(r)&&(e=oc(n,i),e===2&&(s=xh(n),s!==0&&(i=s,e=qh(n,s))),e===1))throw t=Ga,ls(n,0),Cr(n,i),Gn(n,Bt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(xe(345));case 2:rs(n,Fn,Qi);break;case 3:if(Cr(n,i),(i&130023424)===i&&(e=Pp+500-Bt(),10<e)){if(Gu(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Rn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=bh(rs.bind(null,n,Fn,Qi),e);break}rs(n,Fn,Qi);break;case 4:if(Cr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Ti(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Bt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*VM(i/1960))-i,10<i){n.timeoutHandle=bh(rs.bind(null,n,Fn,Qi),i);break}rs(n,Fn,Qi);break;case 5:rs(n,Fn,Qi);break;default:throw Error(xe(329))}}}return Gn(n,Bt()),n.callbackNode===t?fx.bind(null,n):null}function qh(n,e){var t=_a;return n.current.memoizedState.isDehydrated&&(ls(n,e).flags|=256),n=oc(n,e),n!==2&&(e=Fn,Fn=t,e!==null&&$h(e)),n}function $h(n){Fn===null?Fn=n:Fn.push.apply(Fn,n)}function WM(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!bi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Cr(n,e){for(e&=~Cp,e&=~Pc,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Ti(e),i=1<<t;n[t]=-1,e&=~i}}function A0(n){if(dt&6)throw Error(xe(327));ao();var e=Gu(n,0);if(!(e&1))return Gn(n,Bt()),null;var t=oc(n,e);if(n.tag!==0&&t===2){var i=xh(n);i!==0&&(e=i,t=qh(n,i))}if(t===1)throw t=Ga,ls(n,0),Cr(n,e),Gn(n,Bt()),t;if(t===6)throw Error(xe(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,rs(n,Fn,Qi),Gn(n,Bt()),null}function Lp(n,e){var t=dt;dt|=1;try{return n(e)}finally{dt=t,dt===0&&(go=Bt()+500,Ac&&Kr())}}function ms(n){Ir!==null&&Ir.tag===0&&!(dt&6)&&ao();var e=dt;dt|=1;var t=ui.transition,i=xt;try{if(ui.transition=null,xt=1,n)return n()}finally{xt=i,ui.transition=t,dt=e,!(dt&6)&&Kr()}}function Ip(){qn=eo.current,Tt(eo)}function ls(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,yM(t)),Xt!==null)for(t=Xt.return;t!==null;){var i=t;switch(hp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&qu();break;case 3:po(),Tt(Bn),Tt(Mn),Sp();break;case 5:yp(i);break;case 4:po();break;case 13:Tt(Nt);break;case 19:Tt(Nt);break;case 10:gp(i.type._context);break;case 22:case 23:Ip()}t=t.return}if(nn=n,Xt=n=Gr(n.current,null),ln=qn=e,$t=0,Ga=null,Cp=Pc=ps=0,Fn=_a=null,os!==null){for(e=0;e<os.length;e++)if(t=os[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}os=null}return n}function hx(n,e){do{var t=Xt;try{if(mp(),wu.current=nc,tc){for(var i=Ut.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}tc=!1}if(ds=0,en=qt=Ut=null,ga=!1,za=0,Rp.current=null,t===null||t.return===null){$t=1,Ga=e,Xt=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=ln,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,f=c.tag;if(!(c.mode&1)&&(f===0||f===11||f===15)){var d=c.alternate;d?(c.updateQueue=d.updateQueue,c.memoizedState=d.memoizedState,c.lanes=d.lanes):(c.updateQueue=null,c.memoizedState=null)}var p=d0(o);if(p!==null){p.flags&=-257,p0(p,o,a,s,e),p.mode&1&&h0(s,u,e),e=p,l=u;var g=e.updateQueue;if(g===null){var _=new Set;_.add(l),e.updateQueue=_}else g.add(l);break e}else{if(!(e&1)){h0(s,u,e),Np();break e}l=Error(xe(426))}}else if(Ct&&a.mode&1){var m=d0(o);if(m!==null){!(m.flags&65536)&&(m.flags|=256),p0(m,o,a,s,e),dp(mo(l,a));break e}}s=l=mo(l,a),$t!==4&&($t=2),_a===null?_a=[s]:_a.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var h=K_(s,l,e);o0(s,h);break e;case 1:a=l;var v=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof v.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(Br===null||!Br.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=J_(s,a,e);o0(s,S);break e}}s=s.return}while(s!==null)}mx(t)}catch(T){e=T,Xt===t&&t!==null&&(Xt=t=t.return);continue}break}while(!0)}function dx(){var n=ic.current;return ic.current=nc,n===null?nc:n}function Np(){($t===0||$t===3||$t===2)&&($t=4),nn===null||!(ps&268435455)&&!(Pc&268435455)||Cr(nn,ln)}function oc(n,e){var t=dt;dt|=2;var i=dx();(nn!==n||ln!==e)&&(Qi=null,ls(n,e));do try{XM();break}catch(r){hx(n,r)}while(!0);if(mp(),dt=t,ic.current=i,Xt!==null)throw Error(xe(261));return nn=null,ln=0,$t}function XM(){for(;Xt!==null;)px(Xt)}function YM(){for(;Xt!==null&&!vS();)px(Xt)}function px(n){var e=vx(n.alternate,n,qn);n.memoizedProps=n.pendingProps,e===null?mx(n):Xt=e,Rp.current=null}function mx(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=zM(t,e),t!==null){t.flags&=32767,Xt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{$t=6,Xt=null;return}}else if(t=kM(t,e,qn),t!==null){Xt=t;return}if(e=e.sibling,e!==null){Xt=e;return}Xt=e=n}while(e!==null);$t===0&&($t=5)}function rs(n,e,t){var i=xt,r=ui.transition;try{ui.transition=null,xt=1,qM(n,e,t,i)}finally{ui.transition=r,xt=i}return null}function qM(n,e,t,i){do ao();while(Ir!==null);if(dt&6)throw Error(xe(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(xe(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(bS(n,s),n===nn&&(Xt=nn=null,ln=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Pl||(Pl=!0,_x(Hu,function(){return ao(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=ui.transition,ui.transition=null;var o=xt;xt=1;var a=dt;dt|=4,Rp.current=null,HM(n,t),ux(t,n),dM(Th),Vu=!!Eh,Th=Eh=null,n.current=t,GM(t),_S(),dt=a,xt=o,ui.transition=s}else n.current=t;if(Pl&&(Pl=!1,Ir=n,sc=r),s=n.pendingLanes,s===0&&(Br=null),SS(t.stateNode),Gn(n,Bt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(rc)throw rc=!1,n=Xh,Xh=null,n;return sc&1&&n.tag!==0&&ao(),s=n.pendingLanes,s&1?n===Yh?xa++:(xa=0,Yh=n):xa=0,Kr(),null}function ao(){if(Ir!==null){var n=Kv(sc),e=ui.transition,t=xt;try{if(ui.transition=null,xt=16>n?16:n,Ir===null)var i=!1;else{if(n=Ir,Ir=null,sc=0,dt&6)throw Error(xe(331));var r=dt;for(dt|=4,Oe=n.current;Oe!==null;){var s=Oe,o=s.child;if(Oe.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(Oe=u;Oe!==null;){var c=Oe;switch(c.tag){case 0:case 11:case 15:va(8,c,s)}var f=c.child;if(f!==null)f.return=c,Oe=f;else for(;Oe!==null;){c=Oe;var d=c.sibling,p=c.return;if(ox(c),c===u){Oe=null;break}if(d!==null){d.return=p,Oe=d;break}Oe=p}}}var g=s.alternate;if(g!==null){var _=g.child;if(_!==null){g.child=null;do{var m=_.sibling;_.sibling=null,_=m}while(_!==null)}}Oe=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Oe=o;else e:for(;Oe!==null;){if(s=Oe,s.flags&2048)switch(s.tag){case 0:case 11:case 15:va(9,s,s.return)}var h=s.sibling;if(h!==null){h.return=s.return,Oe=h;break e}Oe=s.return}}var v=n.current;for(Oe=v;Oe!==null;){o=Oe;var y=o.child;if(o.subtreeFlags&2064&&y!==null)y.return=o,Oe=y;else e:for(o=v;Oe!==null;){if(a=Oe,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Cc(9,a)}}catch(T){kt(a,a.return,T)}if(a===o){Oe=null;break e}var S=a.sibling;if(S!==null){S.return=a.return,Oe=S;break e}Oe=a.return}}if(dt=r,Kr(),ki&&typeof ki.onPostCommitFiberRoot=="function")try{ki.onPostCommitFiberRoot(Sc,n)}catch{}i=!0}return i}finally{xt=t,ui.transition=e}}return!1}function b0(n,e,t){e=mo(t,e),e=K_(n,e,1),n=zr(n,e,1),e=Rn(),n!==null&&(sl(n,1,e),Gn(n,e))}function kt(n,e,t){if(n.tag===3)b0(n,n,t);else for(;e!==null;){if(e.tag===3){b0(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Br===null||!Br.has(i))){n=mo(t,n),n=J_(e,n,1),e=zr(e,n,1),n=Rn(),e!==null&&(sl(e,1,n),Gn(e,n));break}}e=e.return}}function $M(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Rn(),n.pingedLanes|=n.suspendedLanes&t,nn===n&&(ln&t)===t&&($t===4||$t===3&&(ln&130023424)===ln&&500>Bt()-Pp?ls(n,0):Cp|=t),Gn(n,e)}function gx(n,e){e===0&&(n.mode&1?(e=yl,yl<<=1,!(yl&130023424)&&(yl=4194304)):e=1);var t=Rn();n=lr(n,e),n!==null&&(sl(n,e,t),Gn(n,t))}function KM(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),gx(n,t)}function JM(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(xe(314))}i!==null&&i.delete(e),gx(n,t)}var vx;vx=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Bn.current)kn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return kn=!1,OM(n,e,t);kn=!!(n.flags&131072)}else kn=!1,Ct&&e.flags&1048576&&S_(e,Ju,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Tu(n,e),n=e.pendingProps;var r=co(e,Mn.current);oo(e,t),r=wp(null,e,i,n,r,t);var s=Ep();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Hn(i)?(s=!0,$u(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,_p(e),r.updater=Rc,e.stateNode=r,r._reactInternals=e,Dh(e,i,n,t),e=Oh(null,e,i,!0,s,t)):(e.tag=0,Ct&&s&&fp(e),bn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Tu(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=QM(i),n=yi(i,n),r){case 0:e=Fh(null,e,i,n,t);break e;case 1:e=v0(null,e,i,n,t);break e;case 11:e=m0(null,e,i,n,t);break e;case 14:e=g0(null,e,i,yi(i.type,n),t);break e}throw Error(xe(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:yi(i,r),Fh(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:yi(i,r),v0(n,e,i,r,t);case 3:e:{if(ex(e),n===null)throw Error(xe(387));i=e.pendingProps,s=e.memoizedState,r=s.element,b_(n,e),ju(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=mo(Error(xe(423)),e),e=_0(n,e,i,t,r);break e}else if(i!==r){r=mo(Error(xe(424)),e),e=_0(n,e,i,t,r);break e}else for(Jn=kr(e.stateNode.containerInfo.firstChild),Zn=e,Ct=!0,Mi=null,t=T_(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(fo(),i===r){e=ur(n,e,t);break e}bn(n,e,i,t)}e=e.child}return e;case 5:return R_(e),n===null&&Lh(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,Ah(i,r)?o=null:s!==null&&Ah(i,s)&&(e.flags|=32),j_(n,e),bn(n,e,o,t),e.child;case 6:return n===null&&Lh(e),null;case 13:return tx(n,e,t);case 4:return xp(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=ho(e,null,i,t):bn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:yi(i,r),m0(n,e,i,r,t);case 7:return bn(n,e,e.pendingProps,t),e.child;case 8:return bn(n,e,e.pendingProps.children,t),e.child;case 12:return bn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,wt(Zu,i._currentValue),i._currentValue=o,s!==null)if(bi(s.value,o)){if(s.children===r.children&&!Bn.current){e=ur(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=ir(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Ih(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(xe(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),Ih(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}bn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,oo(e,t),r=ci(r),i=i(r),e.flags|=1,bn(n,e,i,t),e.child;case 14:return i=e.type,r=yi(i,e.pendingProps),r=yi(i.type,r),g0(n,e,i,r,t);case 15:return Z_(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:yi(i,r),Tu(n,e),e.tag=1,Hn(i)?(n=!0,$u(e)):n=!1,oo(e,t),$_(e,i,r),Dh(e,i,r,t),Oh(null,e,i,!0,n,t);case 19:return nx(n,e,t);case 22:return Q_(n,e,t)}throw Error(xe(156,e.tag))};function _x(n,e){return Xv(n,e)}function ZM(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function li(n,e,t,i){return new ZM(n,e,t,i)}function Dp(n){return n=n.prototype,!(!n||!n.isReactComponent)}function QM(n){if(typeof n=="function")return Dp(n)?1:0;if(n!=null){if(n=n.$$typeof,n===jd)return 11;if(n===ep)return 14}return 2}function Gr(n,e){var t=n.alternate;return t===null?(t=li(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Ru(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")Dp(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case Ws:return us(t.children,r,s,e);case Qd:o=8,r|=8;break;case rh:return n=li(12,t,e,r|2),n.elementType=rh,n.lanes=s,n;case sh:return n=li(13,t,e,r),n.elementType=sh,n.lanes=s,n;case oh:return n=li(19,t,e,r),n.elementType=oh,n.lanes=s,n;case Rv:return Lc(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Av:o=10;break e;case bv:o=9;break e;case jd:o=11;break e;case ep:o=14;break e;case Tr:o=16,i=null;break e}throw Error(xe(130,n==null?n:typeof n,""))}return e=li(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function us(n,e,t,i){return n=li(7,n,i,e),n.lanes=t,n}function Lc(n,e,t,i){return n=li(22,n,i,e),n.elementType=Rv,n.lanes=t,n.stateNode={isHidden:!1},n}function pf(n,e,t){return n=li(6,n,null,e),n.lanes=t,n}function mf(n,e,t){return e=li(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function jM(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=$c(0),this.expirationTimes=$c(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=$c(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Up(n,e,t,i,r,s,o,a,l){return n=new jM(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=li(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},_p(s),n}function e1(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Vs,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function xx(n){if(!n)return Wr;n=n._reactInternals;e:{if(Ms(n)!==n||n.tag!==1)throw Error(xe(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Hn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(xe(171))}if(n.tag===1){var t=n.type;if(Hn(t))return x_(n,t,e)}return e}function yx(n,e,t,i,r,s,o,a,l){return n=Up(t,i,!0,n,r,s,o,a,l),n.context=xx(null),t=n.current,i=Rn(),r=Hr(t),s=ir(i,r),s.callback=e??null,zr(t,s,r),n.current.lanes=r,sl(n,r,i),Gn(n,i),n}function Ic(n,e,t,i){var r=e.current,s=Rn(),o=Hr(r);return t=xx(t),e.context===null?e.context=t:e.pendingContext=t,e=ir(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=zr(r,e,o),n!==null&&(Ai(n,r,o,s),Mu(n,r,o)),o}function ac(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function R0(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Fp(n,e){R0(n,e),(n=n.alternate)&&R0(n,e)}function t1(){return null}var Sx=typeof reportError=="function"?reportError:function(n){console.error(n)};function Op(n){this._internalRoot=n}Nc.prototype.render=Op.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(xe(409));Ic(n,e,null,null)};Nc.prototype.unmount=Op.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;ms(function(){Ic(null,n,null,null)}),e[ar]=null}};function Nc(n){this._internalRoot=n}Nc.prototype.unstable_scheduleHydration=function(n){if(n){var e=Qv();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Rr.length&&e!==0&&e<Rr[t].priority;t++);Rr.splice(t,0,n),t===0&&e_(n)}};function kp(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Dc(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function C0(){}function n1(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=ac(o);s.call(u)}}var o=yx(e,i,n,0,null,!1,!1,"",C0);return n._reactRootContainer=o,n[ar]=o.current,Da(n.nodeType===8?n.parentNode:n),ms(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=ac(l);a.call(u)}}var l=Up(n,0,!1,null,null,!1,!1,"",C0);return n._reactRootContainer=l,n[ar]=l.current,Da(n.nodeType===8?n.parentNode:n),ms(function(){Ic(e,l,t,i)}),l}function Uc(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=ac(o);a.call(l)}}Ic(e,o,n,r)}else o=n1(t,e,n,r,i);return ac(o)}Jv=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=ra(e.pendingLanes);t!==0&&(ip(e,t|1),Gn(e,Bt()),!(dt&6)&&(go=Bt()+500,Kr()))}break;case 13:ms(function(){var i=lr(n,1);if(i!==null){var r=Rn();Ai(i,n,1,r)}}),Fp(n,1)}};rp=function(n){if(n.tag===13){var e=lr(n,134217728);if(e!==null){var t=Rn();Ai(e,n,134217728,t)}Fp(n,134217728)}};Zv=function(n){if(n.tag===13){var e=Hr(n),t=lr(n,e);if(t!==null){var i=Rn();Ai(t,n,e,i)}Fp(n,e)}};Qv=function(){return xt};jv=function(n,e){var t=xt;try{return xt=n,e()}finally{xt=t}};gh=function(n,e,t){switch(e){case"input":if(uh(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=Tc(i);if(!r)throw Error(xe(90));Pv(i),uh(i,r)}}}break;case"textarea":Iv(n,t);break;case"select":e=t.value,e!=null&&no(n,!!t.multiple,e,!1)}};zv=Lp;Bv=ms;var i1={usingClientEntryPoint:!1,Events:[al,$s,Tc,Ov,kv,Lp]},Ho={findFiberByHostInstance:ss,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},r1={bundleType:Ho.bundleType,version:Ho.version,rendererPackageName:Ho.rendererPackageName,rendererConfig:Ho.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:fr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Vv(n),n===null?null:n.stateNode},findFiberByHostInstance:Ho.findFiberByHostInstance||t1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ll=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ll.isDisabled&&Ll.supportsFiber)try{Sc=Ll.inject(r1),ki=Ll}catch{}}jn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=i1;jn.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!kp(e))throw Error(xe(200));return e1(n,e,null,t)};jn.createRoot=function(n,e){if(!kp(n))throw Error(xe(299));var t=!1,i="",r=Sx;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Up(n,1,!1,null,null,t,!1,i,r),n[ar]=e.current,Da(n.nodeType===8?n.parentNode:n),new Op(e)};jn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(xe(188)):(n=Object.keys(n).join(","),Error(xe(268,n)));return n=Vv(e),n=n===null?null:n.stateNode,n};jn.flushSync=function(n){return ms(n)};jn.hydrate=function(n,e,t){if(!Dc(e))throw Error(xe(200));return Uc(null,n,e,!0,t)};jn.hydrateRoot=function(n,e,t){if(!kp(n))throw Error(xe(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=Sx;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=yx(e,null,n,1,t??null,r,!1,s,o),n[ar]=e.current,Da(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Nc(e)};jn.render=function(n,e,t){if(!Dc(e))throw Error(xe(200));return Uc(null,n,e,!1,t)};jn.unmountComponentAtNode=function(n){if(!Dc(n))throw Error(xe(40));return n._reactRootContainer?(ms(function(){Uc(null,null,n,!1,function(){n._reactRootContainer=null,n[ar]=null})}),!0):!1};jn.unstable_batchedUpdates=Lp;jn.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!Dc(t))throw Error(xe(200));if(n==null||n._reactInternals===void 0)throw Error(xe(38));return Uc(n,e,t,!1,i)};jn.version="18.3.1-next-f1338f8080-20240426";function Mx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Mx)}catch(n){console.error(n)}}Mx(),Mv.exports=jn;var s1=Mv.exports,wx,P0=s1;wx=P0.createRoot,P0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const zp="187",o1=0,L0=1,a1=2,Cu=1,Ex=2,oa=3,gs=0,Cn=1,ai=2,cs=0,ya=1,cr=2,I0=3,N0=4,l1=5,Hs=100,u1=101,c1=102,f1=103,h1=104,d1=200,p1=201,m1=202,g1=203,Tx=204,Ax=205,v1=206,_1=207,x1=208,y1=209,S1=210,M1=211,w1=212,E1=213,T1=214,Kh=0,Jh=1,Zh=2,Va=3,Qh=4,jh=5,ed=6,td=7,Fc=0,A1=1,b1=2,rr=0,Bp=1,Hp=2,Gp=3,Oc=4,Vp=5,Wp=6,Xp=7,bx=300,vo=301,Wa=302,gf=303,vf=304,Xa=1e3,nr=1001,nd=1002,on=1003,R1=1004,Il=1005,zn=1006,_f=1007,Nr=1008,$n=1009,Rx=1010,Cx=1011,Ya=1012,Yp=1013,Hi=1014,Fi=1015,Pn=1016,qp=1017,$p=1018,_o=1020,Px=35902,Lx=35899,Ix=1021,Nx=1022,Oi=1023,Xr=1026,Dr=1027,Dx=1028,Kp=1029,vs=1030,Jp=1031,Zp=1033,Pu=33776,Lu=33777,Iu=33778,Nu=33779,id=35840,rd=35841,sd=35842,od=35843,ad=36196,ld=37492,ud=37496,cd=37488,fd=37489,lc=37490,hd=37491,dd=37808,pd=37809,md=37810,gd=37811,vd=37812,_d=37813,xd=37814,yd=37815,Sd=37816,Md=37817,wd=37818,Ed=37819,Td=37820,Ad=37821,bd=36492,Rd=36494,Cd=36495,Pd=36283,Ld=36284,uc=36285,Id=36286,C1=3200,xo=0,P1=1,Pr="",Un="srgb",cc="srgb-linear",fc="linear",vt="srgb",xf=7680,L1=519,I1=512,N1=513,D1=514,Ux=515,U1=516,F1=517,Fx=518,Ox=519,O1=35044,Sa=35048,D0="300 es",Ei=2e3,qa=2001;function k1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function hc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function z1(){const n=hc("canvas");return n.style.display="block",n}const U0={};function F0(...n){const e="THREE."+n.shift();console.log(e,...n)}function kx(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ze(...n){n=kx(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function mt(...n){n=kx(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Du(...n){const e=n.join(" ");e in U0||(U0[e]=!0,Ze(...n))}function B1(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const H1={[Kh]:Kh,[Zh]:ed,[Qh]:Qh,[Va]:jh,[Jh]:Jh,[ed]:Zh,[td]:td,[jh]:Va};class ws{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let O0=1234567;const Ma=Math.PI/180,yo=180/Math.PI;function Es(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function Qp(n,e){return(n%e+e)%e}function G1(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function V1(n,e,t){return n!==e?(t-n)/(e-n):0}function wa(n,e,t){return(1-t)*n+t*e}function W1(n,e,t,i){return wa(n,e,1-Math.exp(-t*i))}function X1(n,e=1){return e-Math.abs(Qp(n,e*2)-e)}function Y1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function q1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function $1(n,e){return n+Math.floor(Math.random()*(e-n+1))}function K1(n,e){return n+Math.random()*(e-n)}function J1(n){return n*(.5-Math.random())}function Z1(n){n!==void 0&&(O0=n);let e=O0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Q1(n){return n*Ma}function j1(n){return n*yo}function ew(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function tw(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function zx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function nw(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),u=s((e+i)/2),c=o((e+i)/2),f=s((e-i)/2),d=o((e-i)/2),p=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*c,l*f,l*d,a*u);break;case"YZY":n.set(l*d,a*c,l*f,a*u);break;case"ZXZ":n.set(l*f,l*d,a*c,a*u);break;case"XZX":n.set(a*c,l*g,l*p,a*u);break;case"YXY":n.set(l*p,a*c,l*g,a*u);break;case"ZYZ":n.set(l*g,l*p,a*c,a*u);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function jp(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bx(n,e){if(e.constructor===Float32Array)return n;const t=jp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Hx(n,e){if(e.constructor===Float32Array)return n;const t=jp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const k0={DEG2RAD:Ma,RAD2DEG:yo,generateUUID:Es,clamp:rt,euclideanModulo:Qp,mapLinear:G1,inverseLerp:V1,lerp:wa,damp:W1,pingpong:X1,smoothstep:Y1,smootherstep:q1,randInt:$1,randFloat:K1,randFloatSpread:J1,seededRandom:Z1,degToRad:Q1,radToDeg:j1,isPowerOfTwo:ew,ceilPowerOfTwo:tw,floorPowerOfTwo:zx,setQuaternionFromProperEuler:nw,normalize:Hx,denormalize:Bx},fm=class fm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fm.prototype.isVector2=!0;let ge=fm;class Co{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],f=i[r+3],d=s[o+0],p=s[o+1],g=s[o+2],_=s[o+3];if(f!==_||l!==d||u!==p||c!==g){let m=l*d+u*p+c*g+f*_;m<0&&(d=-d,p=-p,g=-g,_=-_,m=-m);let h=1-a;if(m<.9995){const v=Math.acos(m),y=Math.sin(v);h=Math.sin(h*v)/y,a=Math.sin(a*v)/y,l=l*h+d*a,u=u*h+p*a,c=c*h+g*a,f=f*h+_*a}else{l=l*h+d*a,u=u*h+p*a,c=c*h+g*a,f=f*h+_*a;const v=1/Math.sqrt(l*l+u*u+c*c+f*f);l*=v,u*=v,c*=v,f*=v}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],f=s[o],d=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+c*f+l*p-u*d,e[t+1]=l*g+c*d+u*f-a*p,e[t+2]=u*g+c*p+a*d-l*f,e[t+3]=c*g-a*f-l*d-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),f=a(s/2),d=l(i/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*c*f+u*p*g,this._y=u*p*f-d*c*g,this._z=u*c*g+d*p*f,this._w=u*c*f-d*p*g;break;case"YXZ":this._x=d*c*f+u*p*g,this._y=u*p*f-d*c*g,this._z=u*c*g-d*p*f,this._w=u*c*f+d*p*g;break;case"ZXY":this._x=d*c*f-u*p*g,this._y=u*p*f+d*c*g,this._z=u*c*g+d*p*f,this._w=u*c*f-d*p*g;break;case"ZYX":this._x=d*c*f-u*p*g,this._y=u*p*f+d*c*g,this._z=u*c*g-d*p*f,this._w=u*c*f+d*p*g;break;case"YZX":this._x=d*c*f+u*p*g,this._y=u*p*f+d*c*g,this._z=u*c*g-d*p*f,this._w=u*c*f-d*p*g;break;case"XZY":this._x=d*c*f-u*p*g,this._y=u*p*f-d*c*g,this._z=u*c*g+d*p*f,this._w=u*c*f+d*p*g;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],c=t[6],f=t[10],d=i+a+f;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(o-r)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(c-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+u)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(s-u)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const hm=class hm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(z0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(z0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*u+o*f-a*c,this.y=i+l*c+a*u-s*f,this.z=r+l*f+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return yf.copy(this).projectOnVector(e),this.sub(yf)}reflect(e){return this.sub(yf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hm.prototype.isVector3=!0;let U=hm;const yf=new U,z0=new Co,dm=class dm{constructor(e,t,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u)}set(e,t,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],f=i[7],d=i[2],p=i[5],g=i[8],_=r[0],m=r[3],h=r[6],v=r[1],y=r[4],S=r[7],T=r[2],E=r[5],x=r[8];return s[0]=o*_+a*v+l*T,s[3]=o*m+a*y+l*E,s[6]=o*h+a*S+l*x,s[1]=u*_+c*v+f*T,s[4]=u*m+c*y+f*E,s[7]=u*h+c*S+f*x,s[2]=d*_+p*v+g*T,s[5]=d*m+p*y+g*E,s[8]=d*h+p*S+g*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],f=c*o-a*u,d=a*l-c*s,p=u*s-o*l,g=t*f+i*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=f*_,e[1]=(r*u-c*i)*_,e[2]=(a*i-r*o)*_,e[3]=d*_,e[4]=(c*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=p*_,e[7]=(i*l-u*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return Du("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sf.makeScale(e,t)),this}rotate(e){return Du("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sf.makeRotation(-e)),this}translate(e,t){return Du("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};dm.prototype.isMatrix3=!0;let Qe=dm;const Sf=new Qe,B0=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),H0=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function iw(){const n={enabled:!0,workingColorSpace:cc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===vt&&(r.r=sr(r.r),r.g=sr(r.g),r.b=sr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(r.r=lo(r.r),r.g=lo(r.g),r.b=lo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Pr?fc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[cc]:{primaries:e,whitePoint:i,transfer:fc,toXYZ:B0,fromXYZ:H0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:B0,fromXYZ:H0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),n}const lt=iw();function sr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function lo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let bs;class rw{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{bs===void 0&&(bs=hc("canvas")),bs.width=e.width,bs.height=e.height;const r=bs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=bs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=hc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=sr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(sr(t[i]/255)*255):t[i]=sr(t[i]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let sw=0;class em{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sw++}),this.uuid=Es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Mf(r[o].image)):s.push(Mf(r[o]))}else s=Mf(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Mf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?rw.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}let ow=0;const wf=new U;class Sn extends ws{constructor(e=Sn.DEFAULT_IMAGE,t=Sn.DEFAULT_MAPPING,i=nr,r=nr,s=zn,o=Nr,a=Oi,l=$n,u=Sn.DEFAULT_ANISOTROPY,c=Pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ow++}),this.uuid=Es(),this.name="",this.source=new em(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wf).x}get height(){return this.source.getSize(wf).y}get depth(){return this.source.getSize(wf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xa:e.x=e.x-Math.floor(e.x);break;case nr:e.x=e.x<0?0:1;break;case nd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xa:e.y=e.y-Math.floor(e.y);break;case nr:e.y=e.y<0?0:1;break;case nd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=bx;Sn.DEFAULT_ANISOTROPY=1;const pm=class pm{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],f=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],h=l[10];if(Math.abs(c-d)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(u+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(u+1)/2,S=(p+1)/2,T=(h+1)/2,E=(c+d)/4,x=(f+_)/4,M=(g+m)/4;return y>S&&y>T?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=E/i,s=x/i):S>T?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=E/r,s=M/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=x/s,r=M/s),this.set(i,r,s,t),this}let v=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(d-c)*(d-c));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-_)/v,this.z=(d-c)/v,this.w=Math.acos((u+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pm.prototype.isVector4=!0;let Pt=pm;class aw extends ws{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Sn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new em(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends aw{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Gx extends Sn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class lw extends Sn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const xc=class xc{constructor(e,t,i,r,s,o,a,l,u,c,f,d,p,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u,c,f,d,p,g,_,m)}set(e,t,i,r,s,o,a,l,u,c,f,d,p,g,_,m){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=u,h[6]=c,h[10]=f,h[14]=d,h[3]=p,h[7]=g,h[11]=_,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xc().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Rs.setFromMatrixColumn(e,0).length(),s=1/Rs.setFromMatrixColumn(e,1).length(),o=1/Rs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=o*c,p=o*f,g=a*c,_=a*f;t[0]=l*c,t[4]=-l*f,t[8]=u,t[1]=p+g*u,t[5]=d-_*u,t[9]=-a*l,t[2]=_-d*u,t[6]=g+p*u,t[10]=o*l}else if(e.order==="YXZ"){const d=l*c,p=l*f,g=u*c,_=u*f;t[0]=d+_*a,t[4]=g*a-p,t[8]=o*u,t[1]=o*f,t[5]=o*c,t[9]=-a,t[2]=p*a-g,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*c,p=l*f,g=u*c,_=u*f;t[0]=d-_*a,t[4]=-o*f,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*c,t[9]=_-d*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*c,p=o*f,g=a*c,_=a*f;t[0]=l*c,t[4]=g*u-p,t[8]=d*u+_,t[1]=l*f,t[5]=_*u+d,t[9]=p*u-g,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,p=o*u,g=a*l,_=a*u;t[0]=l*c,t[4]=_-d*f,t[8]=g*f+p,t[1]=f,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=p*f+g,t[10]=d-_*f}else if(e.order==="XZY"){const d=o*l,p=o*u,g=a*l,_=a*u;t[0]=l*c,t[4]=-f,t[8]=u*c,t[1]=d*f+_,t[5]=o*c,t[9]=p*f-g,t[2]=g*f-p,t[6]=a*c,t[10]=_*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(uw,e,cw)}lookAt(e,t,i){const r=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),mr.crossVectors(i,Xn),mr.lengthSq()===0&&(Math.abs(i.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),mr.crossVectors(i,Xn)),mr.normalize(),Nl.crossVectors(Xn,mr),r[0]=mr.x,r[4]=Nl.x,r[8]=Xn.x,r[1]=mr.y,r[5]=Nl.y,r[9]=Xn.y,r[2]=mr.z,r[6]=Nl.z,r[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],f=i[5],d=i[9],p=i[13],g=i[2],_=i[6],m=i[10],h=i[14],v=i[3],y=i[7],S=i[11],T=i[15],E=r[0],x=r[4],M=r[8],N=r[12],P=r[1],R=r[5],I=r[9],C=r[13],b=r[2],D=r[6],B=r[10],k=r[14],G=r[3],H=r[7],O=r[11],X=r[15];return s[0]=o*E+a*P+l*b+u*G,s[4]=o*x+a*R+l*D+u*H,s[8]=o*M+a*I+l*B+u*O,s[12]=o*N+a*C+l*k+u*X,s[1]=c*E+f*P+d*b+p*G,s[5]=c*x+f*R+d*D+p*H,s[9]=c*M+f*I+d*B+p*O,s[13]=c*N+f*C+d*k+p*X,s[2]=g*E+_*P+m*b+h*G,s[6]=g*x+_*R+m*D+h*H,s[10]=g*M+_*I+m*B+h*O,s[14]=g*N+_*C+m*k+h*X,s[3]=v*E+y*P+S*b+T*G,s[7]=v*x+y*R+S*D+T*H,s[11]=v*M+y*I+S*B+T*O,s[15]=v*N+y*C+S*k+T*X,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],f=e[6],d=e[10],p=e[14],g=e[3],_=e[7],m=e[11],h=e[15],v=l*p-u*d,y=a*p-u*f,S=a*d-l*f,T=o*p-u*c,E=o*d-l*c,x=o*f-a*c;return t*(_*v-m*y+h*S)-i*(g*v-m*T+h*E)+r*(g*y-_*T+h*x)-s*(g*S-_*E+m*x)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],f=e[9],d=e[10],p=e[11],g=e[12],_=e[13],m=e[14],h=e[15],v=t*a-i*o,y=t*l-r*o,S=t*u-s*o,T=i*l-r*a,E=i*u-s*a,x=r*u-s*l,M=c*_-f*g,N=c*m-d*g,P=c*h-p*g,R=f*m-d*_,I=f*h-p*_,C=d*h-p*m,b=v*C-y*I+S*R+T*P-E*N+x*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/b;return e[0]=(a*C-l*I+u*R)*D,e[1]=(r*I-i*C-s*R)*D,e[2]=(_*x-m*E+h*T)*D,e[3]=(d*E-f*x-p*T)*D,e[4]=(l*P-o*C-u*N)*D,e[5]=(t*C-r*P+s*N)*D,e[6]=(m*S-g*x-h*y)*D,e[7]=(c*x-d*S+p*y)*D,e[8]=(o*I-a*P+u*M)*D,e[9]=(i*P-t*I-s*M)*D,e[10]=(g*E-_*S+h*v)*D,e[11]=(f*S-c*E-p*v)*D,e[12]=(a*N-o*R-l*M)*D,e[13]=(t*R-i*N+r*M)*D,e[14]=(_*y-g*T-m*v)*D,e[15]=(c*T-f*y+d*v)*D,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,c=o+o,f=a+a,d=s*u,p=s*c,g=s*f,_=o*c,m=o*f,h=a*f,v=l*u,y=l*c,S=l*f,T=i.x,E=i.y,x=i.z;return r[0]=(1-(_+h))*T,r[1]=(p+S)*T,r[2]=(g-y)*T,r[3]=0,r[4]=(p-S)*E,r[5]=(1-(d+h))*E,r[6]=(m+v)*E,r[7]=0,r[8]=(g+y)*x,r[9]=(m-v)*x,r[10]=(1-(d+_))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Rs.set(r[0],r[1],r[2]).length();const a=Rs.set(r[4],r[5],r[6]).length(),l=Rs.set(r[8],r[9],r[10]).length();s<0&&(o=-o),vi.copy(this);const u=1/o,c=1/a,f=1/l;return vi.elements[0]*=u,vi.elements[1]*=u,vi.elements[2]*=u,vi.elements[4]*=c,vi.elements[5]*=c,vi.elements[6]*=c,vi.elements[8]*=f,vi.elements[9]*=f,vi.elements[10]*=f,t.setFromRotationMatrix(vi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Ei,l=!1){const u=this.elements,c=2*s/(t-e),f=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r);let g,_;if(l)g=s/(o-s),_=o*s/(o-s);else if(a===Ei)g=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===qa)g=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=f,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Ei,l=!1){const u=this.elements,c=2/(t-e),f=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r);let g,_;if(l)g=1/(o-s),_=o/(o-s);else if(a===Ei)g=-2/(o-s),_=-(o+s)/(o-s);else if(a===qa)g=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=f,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=g,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};xc.prototype.isMatrix4=!0;let At=xc;const Rs=new U,vi=new At,uw=new U(0,0,0),cw=new U(1,1,1),mr=new U,Nl=new U,Xn=new U,G0=new At,V0=new Co;class Gi{constructor(e=0,t=0,i=0,r=Gi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],f=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-rt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return G0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(G0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return V0.setFromEuler(this),this.setFromQuaternion(V0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gi.DEFAULT_ORDER="XYZ";class Vx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let fw=0;const W0=new U,Cs=new Co,qi=new At,Dl=new U,Go=new U,hw=new U,dw=new Co,X0=new U(1,0,0),Y0=new U(0,1,0),q0=new U(0,0,1),$0={type:"added"},pw={type:"removed"},Ps={type:"childadded",child:null},Ef={type:"childremoved",child:null};class Yt extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fw++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Yt.DEFAULT_UP.clone();const e=new U,t=new Gi,i=new Co,r=new U(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new At},normalMatrix:{value:new Qe}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=Yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.premultiply(Cs),this}rotateX(e){return this.rotateOnAxis(X0,e)}rotateY(e){return this.rotateOnAxis(Y0,e)}rotateZ(e){return this.rotateOnAxis(q0,e)}translateOnAxis(e,t){return W0.copy(e).applyQuaternion(this.quaternion),this.position.add(W0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(X0,e)}translateY(e){return this.translateOnAxis(Y0,e)}translateZ(e){return this.translateOnAxis(q0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Dl.copy(e):Dl.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Go,Dl,this.up):qi.lookAt(Dl,Go,this.up),this.quaternion.setFromRotationMatrix(qi),r&&(qi.extractRotation(r.matrixWorld),Cs.setFromRotationMatrix(qi),this.quaternion.premultiply(Cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($0),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pw),Ef.child=e,this.dispatchEvent(Ef),Ef.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($0),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,e,hw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,dw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const f=l[u];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),f=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Yt.DEFAULT_UP=new U(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class zt extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const mw={type:"move"};class Tf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),h=this._getHandJoint(u,_);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const c=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],d=c.position.distanceTo(f.position),p=.02,g=.005;u.inputState.pinching&&d>p+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=p-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mw)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new zt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Wx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gr={h:0,s:0,l:0},Ul={h:0,s:0,l:0};function Af(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class qe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=lt.workingColorSpace){if(e=Qp(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Af(o,s,e+1/3),this.g=Af(o,s,e),this.b=Af(o,s,e-1/3)}return lt.colorSpaceToWorking(this,r),this}setStyle(e,t=Un){function i(s){s!==void 0&&parseFloat(s)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Un){const i=Wx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=lo(e.r),this.g=lo(e.g),this.b=lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Un){return lt.workingToColorSpace(_n.copy(this),e),Math.round(rt(_n.r*255,0,255))*65536+Math.round(rt(_n.g*255,0,255))*256+Math.round(rt(_n.b*255,0,255))}getHexString(e=Un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(_n.copy(this),t);const i=_n.r,r=_n.g,s=_n.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const f=o-a;switch(u=c<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Un){lt.workingToColorSpace(_n.copy(this),e);const t=_n.r,i=_n.g,r=_n.b;return e!==Un?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(gr),this.setHSL(gr.h+e,gr.s+t,gr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gr),e.getHSL(Ul);const i=wa(gr.h,Ul.h,t),r=wa(gr.s,Ul.s,t),s=wa(gr.l,Ul.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _n=new qe;qe.NAMES=Wx;class tm{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=i}clone(){return new tm(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class nm extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const _i=new U,$i=new U,bf=new U,Ki=new U,Ls=new U,Is=new U,K0=new U,Rf=new U,Cf=new U,Pf=new U,Lf=new Pt,If=new Pt,Nf=new Pt;class wi{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),_i.subVectors(e,t),r.cross(_i);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){_i.subVectors(r,t),$i.subVectors(i,t),bf.subVectors(e,t);const o=_i.dot(_i),a=_i.dot($i),l=_i.dot(bf),u=$i.dot($i),c=$i.dot(bf),f=o*u-a*a;if(f===0)return s.set(0,0,0),null;const d=1/f,p=(u*l-a*c)*d,g=(o*c-a*l)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ki.x),l.addScaledVector(o,Ki.y),l.addScaledVector(a,Ki.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Lf.setScalar(0),If.setScalar(0),Nf.setScalar(0),Lf.fromBufferAttribute(e,t),If.fromBufferAttribute(e,i),Nf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Lf,s.x),o.addScaledVector(If,s.y),o.addScaledVector(Nf,s.z),o}static isFrontFacing(e,t,i,r){return _i.subVectors(i,t),$i.subVectors(e,t),_i.cross($i).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),_i.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return wi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return wi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return wi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return wi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return wi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Ls.subVectors(r,i),Is.subVectors(s,i),Rf.subVectors(e,i);const l=Ls.dot(Rf),u=Is.dot(Rf);if(l<=0&&u<=0)return t.copy(i);Cf.subVectors(e,r);const c=Ls.dot(Cf),f=Is.dot(Cf);if(c>=0&&f<=c)return t.copy(r);const d=l*f-c*u;if(d<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),t.copy(i).addScaledVector(Ls,o);Pf.subVectors(e,s);const p=Ls.dot(Pf),g=Is.dot(Pf);if(g>=0&&p<=g)return t.copy(s);const _=p*u-l*g;if(_<=0&&u>=0&&g<=0)return a=u/(u-g),t.copy(i).addScaledVector(Is,a);const m=c*g-p*f;if(m<=0&&f-c>=0&&p-g>=0)return K0.subVectors(s,r),a=(f-c)/(f-c+(p-g)),t.copy(r).addScaledVector(K0,a);const h=1/(m+_+d);return o=_*h,a=d*h,t.copy(i).addScaledVector(Ls,o).addScaledVector(Is,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Po{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,xi):xi.fromBufferAttribute(s,o),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fl.copy(i.boundingBox)),Fl.applyMatrix4(e.matrixWorld),this.union(Fl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vo),Ol.subVectors(this.max,Vo),Ns.subVectors(e.a,Vo),Ds.subVectors(e.b,Vo),Us.subVectors(e.c,Vo),vr.subVectors(Ds,Ns),_r.subVectors(Us,Ds),Qr.subVectors(Ns,Us);let t=[0,-vr.z,vr.y,0,-_r.z,_r.y,0,-Qr.z,Qr.y,vr.z,0,-vr.x,_r.z,0,-_r.x,Qr.z,0,-Qr.x,-vr.y,vr.x,0,-_r.y,_r.x,0,-Qr.y,Qr.x,0];return!Df(t,Ns,Ds,Us,Ol)||(t=[1,0,0,0,1,0,0,0,1],!Df(t,Ns,Ds,Us,Ol))?!1:(kl.crossVectors(vr,_r),t=[kl.x,kl.y,kl.z],Df(t,Ns,Ds,Us,Ol))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ji=[new U,new U,new U,new U,new U,new U,new U,new U],xi=new U,Fl=new Po,Ns=new U,Ds=new U,Us=new U,vr=new U,_r=new U,Qr=new U,Vo=new U,Ol=new U,kl=new U,jr=new U;function Df(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){jr.fromArray(n,s);const a=r.x*Math.abs(jr.x)+r.y*Math.abs(jr.y)+r.z*Math.abs(jr.z),l=e.dot(jr),u=t.dot(jr),c=i.dot(jr);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const Wt=new U,zl=new ge;let gw=0;class tn extends ws{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gw++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=O1,this.updateRanges=[],this.gpuType=Fi,this.version=0,this._normalizationScale=e!==void 0?jp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zl.fromBufferAttribute(this,t),zl.applyMatrix3(e),this.setXY(t,zl.x,zl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Bx(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hx(e,this.array)}}class Xx extends tn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Yx extends tn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ft extends tn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const vw=new Po,Wo=new U,Uf=new U;class kc{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):vw.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wo.subVectors(e,this.center);const t=Wo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Wo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wo.copy(e.center).add(Uf)),this.expandByPoint(Wo.copy(e.center).sub(Uf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let _w=0;const ni=new At,Ff=new Yt,Fs=new U,Yn=new Po,Xo=new Po,Qt=new U;class Ot extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_w++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(k1(e)?Yx:Xx)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Qe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,i){return ni.makeTranslation(e,t,i),this.applyMatrix4(ni),this}scale(e,t,i){return ni.makeScale(e,t,i),this.applyMatrix4(ni),this}lookAt(e){return Ff.lookAt(e),Ff.updateMatrix(),this.applyMatrix4(Ff.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Po);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Yn.setFromBufferAttribute(s),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Xo.setFromBufferAttribute(a),this.morphTargetsRelative?(Qt.addVectors(Yn.min,Xo.min),Yn.expandByPoint(Qt),Qt.addVectors(Yn.max,Xo.max),Yn.expandByPoint(Qt)):(Yn.expandByPoint(Xo.min),Yn.expandByPoint(Xo.max))}Yn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Qt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Qt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)Qt.fromBufferAttribute(a,u),l&&(Fs.fromBufferAttribute(e,u),Qt.add(Fs)),r=Math.max(r,i.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new tn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let N=0;N<i.count;N++)a[N]=new U,l[N]=new U;const c=new U,f=new U,d=new U,p=new ge,g=new ge,_=new ge,m=new U,h=new U;function v(N,P,R){u[N]=u[P]=u[R]=1,c.fromBufferAttribute(i,N),f.fromBufferAttribute(i,P),d.fromBufferAttribute(i,R),p.fromBufferAttribute(s,N),g.fromBufferAttribute(s,P),_.fromBufferAttribute(s,R),f.sub(c),d.sub(c),g.sub(p),_.sub(p);const I=1/(g.x*_.y-_.x*g.y);isFinite(I)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(I),h.copy(d).multiplyScalar(g.x).addScaledVector(f,-_.x).multiplyScalar(I),a[N].add(m),a[P].add(m),a[R].add(m),l[N].add(h),l[P].add(h),l[R].add(h))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let N=0,P=y.length;N<P;++N){const R=y[N],I=R.start,C=R.count;for(let b=I,D=I+C;b<D;b+=3)v(e.getX(b+0),e.getX(b+1),e.getX(b+2))}const S=new U,T=new U,E=new U,x=new U;function M(N){E.fromBufferAttribute(r,N),x.copy(E);const P=a[N];S.copy(P),S.sub(E.multiplyScalar(E.dot(P))).normalize(),T.crossVectors(x,P);const I=T.dot(l[N])<0?-1:1;o.setXYZW(N,S.x,S.y,S.z,I)}for(let N=0,P=i.count;N<P;++N)u[N]&&M(N);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new U,s=new U,o=new U,a=new U,l=new U,u=new U,c=new U,f=new U;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),c.subVectors(o,s),f.subVectors(r,s),c.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),u.fromBufferAttribute(i,m),a.add(c),l.add(c),u.add(c),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,u.x,u.y,u.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),c.subVectors(o,s),f.subVectors(r,s),c.cross(f),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,f=a.normalized,d=new u.constructor(l.length*c);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*c;for(let h=0;h<c;h++)d[g++]=u[p++]}return new tn(d,c,f)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ot,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,f=u.length;c<f;c++){const d=u[c],p=e(d,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let f=0,d=u.length;f<d;f++){const p=u[f];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],f=s[u];for(let d=0,p=f.length;d<p;d++)c.push(f[d].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const f=o[u];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Of=new U,xw=new U,yw=new Qe;class br{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Of.subVectors(i,t).cross(xw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Of),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||yw.getNormalMatrix(e),r=this.coplanarPoint(Of).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Sw=0;class hr extends ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sw++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=ya,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tx,this.blendDst=Ax,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Va,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=L1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xf,this.stencilZFail=xf,this.stencilZPass=xf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new br().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ge().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Zi=new U,kf=new U,Bl=new U,Hl=new U;class qx{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){kf.copy(e).add(t).multiplyScalar(.5),Bl.copy(t).sub(e).normalize(),Hl.copy(this.origin).sub(kf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Bl),a=Hl.dot(this.direction),l=-Hl.dot(Bl),u=Hl.lengthSq(),c=Math.abs(1-o*o);let f,d,p,g;if(c>0)if(f=o*l-a,d=o*a-l,g=s*c,f>=0)if(d>=-g)if(d<=g){const _=1/c;f*=_,d*=_,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+u}else d=s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+u;else d=-s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+u;else d<=-g?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+u):d<=g?(f=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+u):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+u);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(kf).addScaledVector(Bl,d),p}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);const i=Zi.dot(this.direction),r=Zi.dot(Zi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,r=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,r=(e.min.x-d.x)*u),c>=0?(s=(e.min.y-d.y)*c,o=(e.max.y-d.y)*c):(s=(e.max.y-d.y)*c,o=(e.min.y-d.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,f=e.x-o.x,d=e.y-o.y,p=e.z-o.z,g=t.x-o.x,_=t.y-o.y,m=t.z-o.z,h=i.x-o.x,v=i.y-o.y,y=i.z-o.z,S=Math.abs(l),T=Math.abs(u),E=Math.abs(c);let x,M,N,P,R,I,C,b,D,B,k,G;if(S>=T&&S>=E?(N=l,I=f,D=g,G=h,l>=0?(x=u,M=c,P=d,R=p,C=_,b=m,B=v,k=y):(x=c,M=u,P=p,R=d,C=m,b=_,B=y,k=v)):T>=E?(N=u,I=d,D=_,G=v,u>=0?(x=c,M=l,P=p,R=f,C=m,b=g,B=y,k=h):(x=l,M=c,P=f,R=p,C=g,b=m,B=h,k=y)):(N=c,I=p,D=m,G=y,c>=0?(x=l,M=u,P=f,R=d,C=g,b=_,B=h,k=v):(x=u,M=l,P=d,R=f,C=_,b=g,B=v,k=h)),N===0)return null;const H=x/N,O=M/N,X=1/N,fe=P-H*I,Pe=R-O*I,K=C-H*D,me=b-O*D,se=B-H*G,ue=k-O*G,ce=se*me-ue*K,ve=fe*ue-Pe*se,ke=K*Pe-me*fe;if(r){if(ce<0||ve<0||ke<0)return null}else if((ce<0||ve<0||ke<0)&&(ce>0||ve>0||ke>0))return null;const Le=ce+ve+ke;if(Le===0)return null;const Ve=X*(ce*I+ve*D+ke*G);return(Le>0?Ve<0:Ve>0)?null:this.at(Ve/Le,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Vi extends hr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const J0=new At,es=new qx,Gl=new kc,Z0=new U,Vl=new U,Wl=new U,Xl=new U,zf=new U,Yl=new U,Q0=new U,ql=new U;class it extends Yt{constructor(e=new Ot,t=new Vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Yl.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],f=s[l];c!==0&&(zf.fromBufferAttribute(f,e),o?Yl.addScaledVector(zf,c):Yl.addScaledVector(zf.sub(t),c))}t.add(Yl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Gl.copy(i.boundingSphere),Gl.applyMatrix4(s),es.copy(e.ray).recast(e.near),!(Gl.containsPoint(es.origin)===!1&&(es.intersectSphere(Gl,Z0)===null||es.origin.distanceToSquared(Z0)>(e.far-e.near)**2))&&(J0.copy(s).invert(),es.copy(e.ray).applyMatrix4(J0),!(i.boundingBox!==null&&es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,f=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],h=o[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let S=v,T=y;S<T;S+=3){const E=a.getX(S),x=a.getX(S+1),M=a.getX(S+2);r=$l(this,h,e,i,u,c,f,E,x,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,h=_;m<h;m+=3){const v=a.getX(m),y=a.getX(m+1),S=a.getX(m+2);r=$l(this,o,e,i,u,c,f,v,y,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],h=o[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=v,T=y;S<T;S+=3){const E=S,x=S+1,M=S+2;r=$l(this,h,e,i,u,c,f,E,x,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,h=_;m<h;m+=3){const v=m,y=m+1,S=m+2;r=$l(this,o,e,i,u,c,f,v,y,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Mw(n,e,t,i,r,s,o,a){let l;if(e.side===Cn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===gs,a),l===null)return null;ql.copy(a),ql.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(ql);return u<t.near||u>t.far?null:{distance:u,point:ql.clone(),object:n}}function $l(n,e,t,i,r,s,o,a,l,u){n.getVertexPosition(a,Vl),n.getVertexPosition(l,Wl),n.getVertexPosition(u,Xl);const c=Mw(n,e,t,i,Vl,Wl,Xl,Q0);if(c){const f=new U;wi.getBarycoord(Q0,Vl,Wl,Xl,f),r&&(c.uv=wi.getInterpolatedAttribute(r,a,l,u,f,new ge)),s&&(c.uv1=wi.getInterpolatedAttribute(s,a,l,u,f,new ge)),o&&(c.normal=wi.getInterpolatedAttribute(o,a,l,u,f,new U),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a,b:l,c:u,normal:new U,materialIndex:0};wi.getNormal(Vl,Wl,Xl,d.normal),c.face=d,c.barycoord=f}return c}class ww extends Sn{constructor(e=null,t=1,i=1,r,s,o,a,l,u=on,c=on,f,d){super(null,o,a,l,u,c,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ts=new kc,Ew=new ge(.5,.5),Kl=new U;class $a{constructor(e=new br,t=new br,i=new br,r=new br,s=new br,o=new br){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ei,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],f=s[5],d=s[6],p=s[7],g=s[8],_=s[9],m=s[10],h=s[11],v=s[12],y=s[13],S=s[14],T=s[15];if(r[0].setComponents(u-o,p-c,h-g,T-v).normalize(),r[1].setComponents(u+o,p+c,h+g,T+v).normalize(),r[2].setComponents(u+a,p+f,h+_,T+y).normalize(),r[3].setComponents(u-a,p-f,h-_,T-y).normalize(),i)r[4].setComponents(l,d,m,S).normalize(),r[5].setComponents(u-l,p-d,h-m,T-S).normalize();else if(r[4].setComponents(u-l,p-d,h-m,T-S).normalize(),t===Ei)r[5].setComponents(u+l,p+d,h+m,T+S).normalize();else if(t===qa)r[5].setComponents(l,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);const t=Ew.distanceTo(e.center);return ts.radius=.7071067811865476+t,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Kl.x=r.normal.x>0?e.max.x:e.min.x,Kl.y=r.normal.y>0?e.max.y:e.min.y,Kl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Kl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const j0=new At;class im{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];j0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new $a),i[r].setFromProjectionMatrix(j0,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new $a),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new im().copy(this)}}class Tw extends hr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const eg=new At,Nd=new qx,Jl=new kc,Zl=new U;class Dd extends Yt{constructor(e=new Ot,t=new Tw){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jl.copy(i.boundingSphere),Jl.applyMatrix4(r),Jl.radius+=s,e.ray.intersectsSphere(Jl)===!1)return;eg.copy(r).invert(),Nd.copy(e.ray).applyMatrix4(eg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,f=i.attributes.position;if(u!==null){const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,_=p;g<_;g++){const m=u.getX(g);Zl.fromBufferAttribute(f,m),tg(Zl,m,l,r,e,t,this)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=d,_=p;g<_;g++)Zl.fromBufferAttribute(f,g),tg(Zl,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function tg(n,e,t,i,r,s,o){const a=Nd.distanceSqToPoint(n);if(a<t){const l=new U;Nd.closestPointToPoint(n,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class $x extends Sn{constructor(e=[],t=vo,i,r,s,o,a,l,u,c){super(e,t,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Kx extends Sn{constructor(e,t,i,r,s,o,a,l,u){super(e,t,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class So extends Sn{constructor(e,t,i=Hi,r,s,o,a=on,l=on,u,c=Xr,f=1){if(c!==Xr&&c!==Dr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:f};super(d,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new em(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Jx extends So{constructor(e,t=Hi,i=vo,r,s,o=on,a=on,l,u=Xr){const c={width:e,height:e,depth:1},f=[c,c,c,c,c,c];super(e,e,t,i,r,s,o,a,l,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Zx extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class un extends Ot{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],f=[];let d=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(f,2));function g(_,m,h,v,y,S,T,E,x,M,N){const P=S/x,R=T/M,I=S/2,C=T/2,b=E/2,D=x+1,B=M+1;let k=0,G=0;const H=new U;for(let O=0;O<B;O++){const X=O*R-C;for(let fe=0;fe<D;fe++){const Pe=fe*P-I;H[_]=Pe*v,H[m]=X*y,H[h]=b,u.push(H.x,H.y,H.z),H[_]=0,H[m]=0,H[h]=E>0?1:-1,c.push(H.x,H.y,H.z),f.push(fe/x),f.push(1-O/M),k+=1}}for(let O=0;O<M;O++)for(let X=0;X<x;X++){const fe=d+X+D*O,Pe=d+X+D*(O+1),K=d+(X+1)+D*(O+1),me=d+(X+1)+D*O;l.push(fe,Pe,me),l.push(Pe,K,me),G+=6}a.addGroup(p,G,N),p+=G,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new un(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ul extends Ot{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],u=[],c=t/2,f=Math.PI/2*e,d=t,p=2*f+d,g=i*2+s,_=r+1,m=new U,h=new U;for(let v=0;v<=g;v++){let y=0,S=0,T=0,E=0;if(v<=i){const N=v/i,P=N*Math.PI/2;S=-c-e*Math.cos(P),T=e*Math.sin(P),E=-e*Math.cos(P),y=N*f}else if(v<=i+s){const N=(v-i)/s;S=-c+N*t,T=e,E=0,y=f+N*d}else{const N=(v-i-s)/i,P=N*Math.PI/2;S=c+e*Math.sin(P),T=e*Math.cos(P),E=e*Math.sin(P),y=f+d+N*f}const x=Math.max(0,Math.min(1,y/p));let M=0;v===0?M=.5/r:v===g&&(M=-.5/r);for(let N=0;N<=r;N++){const P=N/r,R=P*Math.PI*2,I=Math.sin(R),C=Math.cos(R);h.x=-T*C,h.y=S,h.z=T*I,a.push(h.x,h.y,h.z),m.set(-T*C,E,T*I),m.normalize(),l.push(m.x,m.y,m.z),u.push(P+M,x)}if(v>0){const N=(v-1)*_;for(let P=0;P<r;P++){const R=N+P,I=N+P+1,C=v*_+P,b=v*_+P+1;o.push(R,I,C),o.push(I,b,C)}}}this.setIndex(o),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ul(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ka extends Ot{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],u=new U,c=new ge;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){const p=i+f/t*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[d]/e+1)/2,c.y=(o[d+1]/e+1)/2,l.push(c.x,c.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(a,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ka(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class It extends Ot{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],f=[],d=[],p=[];let g=0;const _=[],m=i/2;let h=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new ft(f,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(p,2));function v(){const S=new U,T=new U;let E=0;const x=(t-e)/i;for(let M=0;M<=s;M++){const N=[],P=M/s,R=P*(t-e)+e;for(let I=0;I<=r;I++){const C=I/r,b=C*l+a,D=Math.sin(b),B=Math.cos(b);T.x=R*D,T.y=-P*i+m,T.z=R*B,f.push(T.x,T.y,T.z),S.set(D,x,B).normalize(),d.push(S.x,S.y,S.z),p.push(C,1-P),N.push(g++)}_.push(N)}for(let M=0;M<r;M++)for(let N=0;N<s;N++){const P=_[N][M],R=_[N+1][M],I=_[N+1][M+1],C=_[N][M+1];(e>0||N!==0)&&(c.push(P,R,C),E+=3),(t>0||N!==s-1)&&(c.push(R,I,C),E+=3)}u.addGroup(h,E,0),h+=E}function y(S){const T=g,E=new ge,x=new U;let M=0;const N=S===!0?e:t,P=S===!0?1:-1;for(let I=1;I<=r;I++)f.push(0,m*P,0),d.push(0,P,0),p.push(.5,.5),g++;const R=g;for(let I=0;I<=r;I++){const b=I/r*l+a,D=Math.cos(b),B=Math.sin(b);x.x=N*B,x.y=m*P,x.z=N*D,f.push(x.x,x.y,x.z),d.push(0,P,0),E.x=D*.5+.5,E.y=B*.5*P+.5,p.push(E.x,E.y),g++}for(let I=0;I<r;I++){const C=T+I,b=R+I;S===!0?c.push(b,b+1,C):c.push(b+1,b,C),M+=3}u.addGroup(h,M,S===!0?1:2),h+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new It(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const c=i[r],d=i[r+1]-c,p=(o-c)/d;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new ge:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new U,r=[],s=[],o=[],a=new U,l=new At;for(let p=0;p<=e;p++){const g=p/e;r[p]=this.getTangentAt(g,new U)}s[0]=new U,o[0]=new U;let u=Number.MAX_VALUE;const c=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);c<=u&&(u=c,i.set(1,0,0)),f<=u&&(u=f,i.set(0,1,0)),d<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(rt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(rt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class rm extends Wi{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ge){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=u-this.aY;l=d*c-p*f+this.aX,u=d*f+p*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Aw extends rm{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function sm(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,c,f){let d=(o-s)/u-(a-s)/(u+c)+(a-o)/c,p=(a-o)/c-(l-o)/(c+f)+(l-a)/f;d*=c,p*=c,r(o,a,d,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const ng=new U,ig=new U,Bf=new sm,Hf=new sm,Gf=new sm;class dc extends Wi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new U){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,c;this.closed||a>0?u=r[(a-1)%s]:(ig.subVectors(r[0],r[1]).add(r[0]),u=ig);const f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?c=r[(a+2)%s]:(ng.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=ng),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(u.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(c),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Bf.initNonuniformCatmullRom(u.x,f.x,d.x,c.x,g,_,m),Hf.initNonuniformCatmullRom(u.y,f.y,d.y,c.y,g,_,m),Gf.initNonuniformCatmullRom(u.z,f.z,d.z,c.z,g,_,m)}else this.curveType==="catmullrom"&&(Bf.initCatmullRom(u.x,f.x,d.x,c.x,this.tension),Hf.initCatmullRom(u.y,f.y,d.y,c.y,this.tension),Gf.initCatmullRom(u.z,f.z,d.z,c.z,this.tension));return i.set(Bf.calc(l),Hf.calc(l),Gf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function rg(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function bw(n,e){const t=1-n;return t*t*e}function Rw(n,e){return 2*(1-n)*n*e}function Cw(n,e){return n*n*e}function Ea(n,e,t,i){return bw(n,e)+Rw(n,t)+Cw(n,i)}function Pw(n,e){const t=1-n;return t*t*t*e}function Lw(n,e){const t=1-n;return 3*t*t*n*e}function Iw(n,e){return 3*(1-n)*n*n*e}function Nw(n,e){return n*n*n*e}function Ta(n,e,t,i,r){return Pw(n,e)+Lw(n,t)+Iw(n,i)+Nw(n,r)}class Qx extends Wi{constructor(e=new ge,t=new ge,i=new ge,r=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ge){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ta(e,r.x,s.x,o.x,a.x),Ta(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Dw extends Wi{constructor(e=new U,t=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new U){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ta(e,r.x,s.x,o.x,a.x),Ta(e,r.y,s.y,o.y,a.y),Ta(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class jx extends Wi{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Uw extends Wi{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ey extends Wi{constructor(e=new ge,t=new ge,i=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ge){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ea(e,r.x,s.x,o.x),Ea(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ty extends Wi{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ea(e,r.x,s.x,o.x),Ea(e,r.y,s.y,o.y),Ea(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ny extends Wi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],c=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(rg(a,l.x,u.x,c.x,f.x),rg(a,l.y,u.y,c.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new ge().fromArray(r))}return this}}var pc=Object.freeze({__proto__:null,ArcCurve:Aw,CatmullRomCurve3:dc,CubicBezierCurve:Qx,CubicBezierCurve3:Dw,EllipseCurve:rm,LineCurve:jx,LineCurve3:Uw,QuadraticBezierCurve:ey,QuadraticBezierCurve3:ty,SplineCurve:ny});class Fw extends Wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pc[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){const c=l[u];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new pc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class Ud extends Fw{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new jx(this.currentPoint.clone(),new ge(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new ey(this.currentPoint.clone(),new ge(e,t),new ge(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new Qx(this.currentPoint.clone(),new ge(e,t),new ge(i,r),new ge(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new ny(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const u=new rm(e,t,i,r,s,o,a,l);if(this.curves.length>0){const f=u.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class zc extends Ud{constructor(e){super(e),this.uuid=Es(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new Ud().fromJSON(r))}return this}}function Ow(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=iy(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(i&&(s=Gw(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let c=a,f=l;for(let d=t;d<r;d+=t){const p=n[d],g=n[d+1];p<a&&(a=p),g<l&&(l=g),p>c&&(c=p),g>f&&(f=g)}u=Math.max(c-a,f-l),u=u!==0?32767/u:0}return Ja(s,o,t,a,l,u,0),o}function iy(n,e,t,i,r){let s;if(r===jw(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=sg(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=sg(o/i|0,n[o],n[o+1],s);return s&&Mo(s,s.next)&&(Qa(s),s=s.next),s}function _s(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Mo(t,t.next)||Dt(t.prev,t,t.next)===0)){if(Qa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ja(n,e,t,i,r,s,o){if(!n)return;!o&&s&&qw(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,u=n.next;if(s?zw(n,i,r,s):kw(n)){e.push(l.i,n.i,u.i),Qa(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=Bw(_s(n),e),Ja(n,e,t,i,r,s,2)):o===2&&Hw(n,e,t,i,r,s):Ja(_s(n),e,t,i,r,s,1);break}}}function kw(n){const e=n.prev,t=n,i=n.next;if(Dt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,u=i.y,c=Math.min(r,s,o),f=Math.min(a,l,u),d=Math.max(r,s,o),p=Math.max(a,l,u);let g=i.next;for(;g!==e;){if(g.x>=c&&g.x<=d&&g.y>=f&&g.y<=p&&aa(r,a,s,l,o,u,g.x,g.y)&&Dt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function zw(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Dt(r,s,o)>=0)return!1;const a=r.x,l=s.x,u=o.x,c=r.y,f=s.y,d=o.y,p=Math.min(a,l,u),g=Math.min(c,f,d),_=Math.max(a,l,u),m=Math.max(c,f,d),h=Fd(p,g,e,t,i),v=Fd(_,m,e,t,i);let y=n.prevZ,S=n.nextZ;for(;y&&y.z>=h&&S&&S.z<=v;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&aa(a,c,l,f,u,d,y.x,y.y)&&Dt(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=p&&S.x<=_&&S.y>=g&&S.y<=m&&S!==r&&S!==o&&aa(a,c,l,f,u,d,S.x,S.y)&&Dt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=h;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&aa(a,c,l,f,u,d,y.x,y.y)&&Dt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=v;){if(S.x>=p&&S.x<=_&&S.y>=g&&S.y<=m&&S!==r&&S!==o&&aa(a,c,l,f,u,d,S.x,S.y)&&Dt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Bw(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Mo(i,r)&&sy(i,t,t.next,r)&&Za(i,r)&&Za(r,i)&&(e.push(i.i,t.i,r.i),Qa(t),Qa(t.next),t=n=r),t=t.next}while(t!==n);return _s(t)}function Hw(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Jw(o,a)){let l=oy(o,a);o=_s(o,o.next),l=_s(l,l.next),Ja(o,e,t,i,r,s,0),Ja(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Gw(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,u=iy(n,a,l,i,!1);u===u.next&&(u.steiner=!0),r.push(Kw(u))}r.sort(Vw);for(let s=0;s<r.length;s++)t=Ww(r[s],t);return t}function Vw(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function Ww(n,e){const t=Xw(n,e);if(!t)return e;const i=oy(t,n);return _s(i,i.next),_s(t,t.next)}function Xw(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Mo(n,t))return t;do{if(Mo(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,u=o.y;let c=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&ry(r<u?i:s,r,l,u,r<u?s:i,r,t.x,t.y)){const f=Math.abs(r-t.y)/(i-t.x);Za(t,n)&&(f<c||f===c&&(t.x>o.x||t.x===o.x&&Yw(o,t)))&&(o=t,c=f)}t=t.next}while(t!==a);return o}function Yw(n,e){return Dt(n.prev,n,e.prev)<0&&Dt(e.next,n,n.next)<0}function qw(n,e,t,i){let r=n;do r.z===0&&(r.z=Fd(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,$w(r)}function $w(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Fd(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Kw(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ry(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function aa(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&ry(n,e,t,i,r,s,o,a)}function Jw(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Zw(n,e)&&(Za(n,e)&&Za(e,n)&&Qw(n,e)&&(Dt(n.prev,n,e.prev)||Dt(n,e.prev,e))||Mo(n,e)&&Dt(n.prev,n,n.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Mo(n,e){return n.x===e.x&&n.y===e.y}function sy(n,e,t,i){const r=jl(Dt(n,e,t)),s=jl(Dt(n,e,i)),o=jl(Dt(t,i,n)),a=jl(Dt(t,i,e));return!!(r!==s&&o!==a||r===0&&Ql(n,t,e)||s===0&&Ql(n,i,e)||o===0&&Ql(t,n,i)||a===0&&Ql(t,e,i))}function Ql(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function jl(n){return n>0?1:n<0?-1:0}function Zw(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&sy(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Za(n,e){return Dt(n.prev,n,n.next)<0?Dt(n,e,n.next)>=0&&Dt(n,n.prev,e)>=0:Dt(n,e,n.prev)<0||Dt(n,n.next,e)<0}function Qw(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function oy(n,e){const t=Od(n.i,n.x,n.y),i=Od(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function sg(n,e,t,i){const r=Od(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Qa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Od(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jw(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class eE{static triangulate(e,t,i=2){return Ow(e,t,i)}}class to{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return to.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];og(e),ag(i,e);let o=e.length;t.forEach(og);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,ag(i,t[l]);const a=eE.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function og(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function ag(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class cl extends Ot{constructor(e=new zc([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];o(u)}this.setAttribute("position",new ft(r,3)),this.setAttribute("uv",new ft(s,2)),this.computeVertexNormals();function o(a){const l=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const h=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:tE;let y,S=!1,T,E,x,M;if(h){y=h.getSpacedPoints(c),S=!0,d=!1;const oe=h.isCatmullRomCurve3?h.closed:!1;T=h.computeFrenetFrames(c,oe),E=new U,x=new U,M=new U}d||(m=0,p=0,g=0,_=0);const N=a.extractPoints(u);let P=N.shape;const R=N.holes;if(!to.isClockWise(P)){P=P.reverse();for(let oe=0,Q=R.length;oe<Q;oe++){const ne=R[oe];to.isClockWise(ne)&&(R[oe]=ne.reverse())}}function C(oe){const ne=10000000000000001e-36;let te=oe[0];for(let de=1;de<=oe.length;de++){const Ue=de%oe.length,Ce=oe[Ue],Ye=Ce.x-te.x,Ke=Ce.y-te.y,et=Ye*Ye+Ke*Ke,V=Math.max(Math.abs(Ce.x),Math.abs(Ce.y),Math.abs(te.x),Math.abs(te.y)),ct=ne*V*V;if(et<=ct){oe.splice(Ue,1),de--;continue}te=Ce}}C(P),R.forEach(C);const b=R.length,D=P;for(let oe=0;oe<b;oe++){const Q=R[oe];P=P.concat(Q)}function B(oe,Q,ne){return Q||mt("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(Q,ne)}const k=P.length;function G(oe,Q,ne){let te,de,Ue;const Ce=oe.x-Q.x,Ye=oe.y-Q.y,Ke=ne.x-oe.x,et=ne.y-oe.y,V=Ce*Ce+Ye*Ye,ct=Ce*et-Ye*Ke;if(Math.abs(ct)>Number.EPSILON){const $e=Math.sqrt(V),pt=Math.sqrt(Ke*Ke+et*et),Ae=Q.x-Ye/$e,_t=Q.y+Ce/$e,Fe=ne.x-et/pt,Je=ne.y+Ke/pt,L=((Fe-Ae)*et-(Je-_t)*Ke)/(Ce*et-Ye*Ke);te=Ae+Ce*L-oe.x,de=_t+Ye*L-oe.y;const w=te*te+de*de;if(w<=2)return new ge(te,de);Ue=Math.sqrt(w/2)}else{let $e=!1;Ce>Number.EPSILON?Ke>Number.EPSILON&&($e=!0):Ce<-Number.EPSILON?Ke<-Number.EPSILON&&($e=!0):Math.sign(Ye)===Math.sign(et)&&($e=!0),$e?(te=-Ye,de=Ce,Ue=Math.sqrt(V)):(te=Ce,de=Ye,Ue=Math.sqrt(V/2))}return new ge(te/Ue,de/Ue)}const H=[];for(let oe=0,Q=D.length,ne=Q-1,te=oe+1;oe<Q;oe++,ne++,te++)ne===Q&&(ne=0),te===Q&&(te=0),H[oe]=G(D[oe],D[ne],D[te]);const O=[];let X,fe=H.concat();for(let oe=0,Q=b;oe<Q;oe++){const ne=R[oe];X=[];for(let te=0,de=ne.length,Ue=de-1,Ce=te+1;te<de;te++,Ue++,Ce++)Ue===de&&(Ue=0),Ce===de&&(Ce=0),X[te]=G(ne[te],ne[Ue],ne[Ce]);O.push(X),fe=fe.concat(X)}let Pe;if(m===0)Pe=to.triangulateShape(D,R);else{const oe=[],Q=[];for(let ne=0;ne<m;ne++){const te=ne/m,de=p*Math.cos(te*Math.PI/2),Ue=g*Math.sin(te*Math.PI/2)+_;for(let Ce=0,Ye=D.length;Ce<Ye;Ce++){const Ke=B(D[Ce],H[Ce],Ue);ve(Ke.x,Ke.y,-de),te===0&&oe.push(Ke)}for(let Ce=0,Ye=b;Ce<Ye;Ce++){const Ke=R[Ce];X=O[Ce];const et=[];for(let V=0,ct=Ke.length;V<ct;V++){const $e=B(Ke[V],X[V],Ue);ve($e.x,$e.y,-de),te===0&&et.push($e)}te===0&&Q.push(et)}}Pe=to.triangulateShape(oe,Q)}const K=Pe.length,me=g+_;for(let oe=0;oe<k;oe++){const Q=d?B(P[oe],fe[oe],me):P[oe];S?(x.copy(T.normals[0]).multiplyScalar(Q.x),E.copy(T.binormals[0]).multiplyScalar(Q.y),M.copy(y[0]).add(x).add(E),ve(M.x,M.y,M.z)):ve(Q.x,Q.y,0)}for(let oe=1;oe<=c;oe++)for(let Q=0;Q<k;Q++){const ne=d?B(P[Q],fe[Q],me):P[Q];S?(x.copy(T.normals[oe]).multiplyScalar(ne.x),E.copy(T.binormals[oe]).multiplyScalar(ne.y),M.copy(y[oe]).add(x).add(E),ve(M.x,M.y,M.z)):ve(ne.x,ne.y,f/c*oe)}for(let oe=m-1;oe>=0;oe--){const Q=oe/m,ne=p*Math.cos(Q*Math.PI/2),te=g*Math.sin(Q*Math.PI/2)+_;for(let de=0,Ue=D.length;de<Ue;de++){const Ce=B(D[de],H[de],te);ve(Ce.x,Ce.y,f+ne)}for(let de=0,Ue=R.length;de<Ue;de++){const Ce=R[de];X=O[de];for(let Ye=0,Ke=Ce.length;Ye<Ke;Ye++){const et=B(Ce[Ye],X[Ye],te);S?ve(et.x,et.y+y[c-1].y,y[c-1].x+ne):ve(et.x,et.y,f+ne)}}}se(),ue();function se(){const oe=r.length/3;if(d){let Q=0,ne=k*Q;for(let te=0;te<K;te++){const de=Pe[te];ke(de[2]+ne,de[1]+ne,de[0]+ne)}Q=c+m*2,ne=k*Q;for(let te=0;te<K;te++){const de=Pe[te];ke(de[0]+ne,de[1]+ne,de[2]+ne)}}else{for(let Q=0;Q<K;Q++){const ne=Pe[Q];ke(ne[2],ne[1],ne[0])}for(let Q=0;Q<K;Q++){const ne=Pe[Q];ke(ne[0]+k*c,ne[1]+k*c,ne[2]+k*c)}}i.addGroup(oe,r.length/3-oe,0)}function ue(){const oe=r.length/3;let Q=0;ce(D,Q),Q+=D.length;for(let ne=0,te=R.length;ne<te;ne++){const de=R[ne];ce(de,Q),Q+=de.length}i.addGroup(oe,r.length/3-oe,1)}function ce(oe,Q){let ne=oe.length;for(;--ne>=0;){const te=ne;let de=ne-1;de<0&&(de=oe.length-1);for(let Ue=0,Ce=c+m*2;Ue<Ce;Ue++){const Ye=k*Ue,Ke=k*(Ue+1),et=Q+te+Ye,V=Q+de+Ye,ct=Q+de+Ke,$e=Q+te+Ke;Le(et,V,ct,$e)}}}function ve(oe,Q,ne){l.push(oe),l.push(Q),l.push(ne)}function ke(oe,Q,ne){Ve(oe),Ve(Q),Ve(ne);const te=r.length/3,de=v.generateTopUV(i,r,te-3,te-2,te-1);We(de[0]),We(de[1]),We(de[2])}function Le(oe,Q,ne,te){Ve(oe),Ve(Q),Ve(te),Ve(Q),Ve(ne),Ve(te);const de=r.length/3,Ue=v.generateSideWallUV(i,r,de-6,de-3,de-2,de-1);We(Ue[0]),We(Ue[1]),We(Ue[3]),We(Ue[1]),We(Ue[2]),We(Ue[3])}function Ve(oe){r.push(l[oe*3+0]),r.push(l[oe*3+1]),r.push(l[oe*3+2])}function We(oe){s.push(oe.x),s.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return nE(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new pc[r.type]().fromJSON(r)),new cl(i,e.options)}}const tE={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],u=e[r*3],c=e[r*3+1];return[new ge(s,o),new ge(a,l),new ge(u,c)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],u=e[i*3],c=e[i*3+1],f=e[i*3+2],d=e[r*3],p=e[r*3+1],g=e[r*3+2],_=e[s*3],m=e[s*3+1],h=e[s*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new ge(o,1-l),new ge(u,1-f),new ge(d,1-g),new ge(_,1-h)]:[new ge(a,1-l),new ge(c,1-f),new ge(p,1-g),new ge(m,1-h)]}};function nE(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class wo extends Ot{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=rt(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],u=[],c=1/t,f=new U,d=new ge,p=new U,g=new U,_=new U;let m=0,h=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,h=e[v+1].y-e[v].y,p.x=h*1,p.y=-m,p.z=h*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=e[v+1].x-e[v].x,h=e[v+1].y-e[v].y,p.x=h*1,p.y=-m,p.z=h*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let v=0;v<=t;v++){const y=i+v*c*r,S=Math.sin(y),T=Math.cos(y);for(let E=0;E<=e.length-1;E++){f.x=e[E].x*S,f.y=e[E].y,f.z=e[E].x*T,o.push(f.x,f.y,f.z),d.x=v/t,d.y=E/(e.length-1),a.push(d.x,d.y);const x=l[3*E+0]*S,M=l[3*E+1],N=l[3*E+0]*T;u.push(x,M,N)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){const S=y+v*e.length,T=S,E=S+e.length,x=S+e.length+1,M=S+1;s.push(T,E,M),s.push(x,M,E)}this.setIndex(s),this.setAttribute("position",new ft(o,3)),this.setAttribute("uv",new ft(a,2)),this.setAttribute("normal",new ft(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wo(e.points,e.segments,e.phiStart,e.phiLength)}}class hi extends Ot{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,f=e/a,d=t/l,p=[],g=[],_=[],m=[];for(let h=0;h<c;h++){const v=h*d-o;for(let y=0;y<u;y++){const S=y*f-s;g.push(S,-v,0),_.push(0,0,1),m.push(y/a),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let v=0;v<a;v++){const y=v+u*h,S=v+u*(h+1),T=v+1+u*(h+1),E=v+1+u*h;p.push(y,S,E),p.push(S,T,E)}this.setIndex(p),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Bc extends Ot{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],f=new U,d=new U,p=[],g=[],_=[],m=[];for(let h=0;h<=i;h++){const v=[],y=h/i,S=o+y*a,T=e*Math.cos(S),E=Math.sqrt(e*e-T*T);let x=0;h===0&&o===0?x=.5/t:h===i&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){const N=M/t,P=r+N*s;f.x=-E*Math.cos(P),f.y=T,f.z=E*Math.sin(P),g.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),m.push(N+x,1-y),v.push(u++)}c.push(v)}for(let h=0;h<i;h++)for(let v=0;v<t;v++){const y=c[h][v+1],S=c[h][v],T=c[h+1][v],E=c[h+1][v+1];(h!==0||o>0)&&p.push(y,S,E),(h!==i-1||l<Math.PI)&&p.push(S,T,E)}this.setIndex(p),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class xn extends Ot{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],f=[],d=new U,p=new U,g=new U;for(let _=0;_<=i;_++){const m=o+_/i*a;for(let h=0;h<=r;h++){const v=h/r*s;p.x=(e+t*Math.cos(m))*Math.cos(v),p.y=(e+t*Math.cos(m))*Math.sin(v),p.z=t*Math.sin(m),u.push(p.x,p.y,p.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),g.subVectors(p,d).normalize(),c.push(g.x,g.y,g.z),f.push(h/r),f.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=r;m++){const h=(r+1)*_+m-1,v=(r+1)*(_-1)+m-1,y=(r+1)*(_-1)+m,S=(r+1)*_+m;l.push(h,v,S),l.push(v,y,S)}this.setIndex(l),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class ja extends Ot{constructor(e=new ty(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new U,l=new U,u=new ge;let c=new U;const f=[],d=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ft(f,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(p,2));function _(){for(let y=0;y<t;y++)m(y);m(s===!1?t:0),v(),h()}function m(y){c=e.getPointAt(y/t,c);const S=o.normals[y],T=o.binormals[y];for(let E=0;E<=r;E++){const x=E/r*Math.PI*2,M=Math.sin(x),N=-Math.cos(x);l.x=N*S.x+M*T.x,l.y=N*S.y+M*T.y,l.z=N*S.z+M*T.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,f.push(a.x,a.y,a.z)}}function h(){for(let y=1;y<=t;y++)for(let S=1;S<=r;S++){const T=(r+1)*(y-1)+(S-1),E=(r+1)*y+(S-1),x=(r+1)*y+S,M=(r+1)*(y-1)+S;g.push(T,E,M),g.push(E,x,M)}}function v(){for(let y=0;y<=t;y++)for(let S=0;S<=r;S++)u.x=y/t,u.y=S/r,p.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ja(new pc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Eo(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(lg(r))r.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(lg(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function An(n){const e={};for(let t=0;t<n.length;t++){const i=Eo(n[t]);for(const r in i)e[r]=i[r]}return e}function lg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function iE(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ay(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const el={clone:Eo,merge:An};var rE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class an extends hr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rE,this.fragmentShader=sE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Eo(e.uniforms),this.uniformsGroups=iE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new qe().setHex(r.value);break;case"v2":this.uniforms[i].value=new ge().fromArray(r.value);break;case"v3":this.uniforms[i].value=new U().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Pt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Qe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new At().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ly extends an{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ut extends hr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xo,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class oE extends hr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new qe(16777215),this.specular=new qe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xo,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Fc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ug extends hr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new qe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xo,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class aE extends hr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xo,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Fc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class lE extends hr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=C1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class uE extends hr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class fl extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class uy extends fl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Vf=new At,cg=new U,fg=new U;class om{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $a,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;cg.setFromMatrixPosition(e.matrixWorld),t.position.copy(cg),fg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Vf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Vf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===qa||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(Vf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const eu=new U,tu=new Co,Li=new U;class cy extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(eu,tu,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eu,tu,Li.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(eu,tu,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eu,tu,Li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const xr=new U,hg=new ge,dg=new ge;class On extends cy{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=yo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ma*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yo*2*Math.atan(Math.tan(Ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xr.x,xr.y).multiplyScalar(-e/xr.z),xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xr.x,xr.y).multiplyScalar(-e/xr.z)}getViewSize(e,t){return this.getViewBounds(e,hg,dg),t.subVectors(dg,hg)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ma*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class cE extends om{constructor(){super(new On(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=yo*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class fy extends fl{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new cE}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class fE extends om{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0}}class hE extends fl{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new fE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class am extends cy{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class dE extends om{constructor(){super(new am(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class pg extends fl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new dE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Os=-90,ks=1;class kd extends Yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new On(Os,ks,e,t);r.layers=this.layers,this.add(r);const s=new On(Os,ks,e,t);s.layers=this.layers,this.add(s);const o=new On(Os,ks,e,t);o.layers=this.layers,this.add(o);const a=new On(Os,ks,e,t);a.layers=this.layers,this.add(a);const l=new On(Os,ks,e,t);l.layers=this.layers,this.add(l);const u=new On(Os,ks,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(f,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class pE extends On{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class mE{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=gE.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function gE(){this._document.hidden===!1&&this.reset()}function mg(n,e,t,i){const r=vE(i);switch(t){case Ix:return n*e;case Dx:return n*e/r.components*r.byteLength;case Kp:return n*e/r.components*r.byteLength;case vs:return n*e*2/r.components*r.byteLength;case Jp:return n*e*2/r.components*r.byteLength;case Nx:return n*e*3/r.components*r.byteLength;case Oi:return n*e*4/r.components*r.byteLength;case Zp:return n*e*4/r.components*r.byteLength;case Pu:case Lu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Iu:case Nu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rd:case od:return Math.max(n,16)*Math.max(e,8)/4;case id:case sd:return Math.max(n,8)*Math.max(e,8)/2;case ad:case ld:case cd:case fd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ud:case lc:case hd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case md:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case gd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case vd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case _d:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case xd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case yd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Sd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Md:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case wd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ed:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Td:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ad:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case bd:case Rd:case Cd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Pd:case Ld:return Math.ceil(n/4)*Math.ceil(e/4)*8;case uc:case Id:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vE(n){switch(n){case $n:case Rx:return{byteLength:1,components:1};case Ya:case Cx:case Pn:return{byteLength:2,components:1};case qp:case $p:return{byteLength:2,components:4};case Hi:case Yp:case Fi:return{byteLength:4,components:1};case Px:case Lx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zp}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function hy(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function _E(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,f=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,c),a.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,u){const c=l.array,f=l.updateRanges;if(n.bindBuffer(u,a),f.length===0)n.bufferSubData(u,0,c);else{f.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<f.length;p++){const g=f[d],_=f[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,f[d]=_)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){const _=f[p];n.bufferSubData(u,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var xE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yE=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,SE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ME=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,EE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,TE=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,AE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bE=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,RE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,CE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,PE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,LE=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,IE=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,NE=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,DE=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,UE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,FE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,OE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,BE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,HE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,GE=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,VE=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,WE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,XE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,YE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$E="gl_FragColor = linearToOutputTexel( gl_FragColor );",KE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,JE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ZE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,QE=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,jE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,tT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,iT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sT=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,oT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,aT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lT=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uT=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,cT=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,fT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hT=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pT=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mT=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,gT=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,vT=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,_T=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,xT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yT=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ST=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,MT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ET=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,TT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,AT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,RT=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,CT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,PT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,LT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,IT=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,NT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DT=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,UT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,FT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,OT=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,kT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,BT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,HT=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,GT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,VT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,WT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,XT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,YT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qT=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,$T=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,KT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,JT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ZT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,QT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,t2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,n2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,i2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,r2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s2=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,o2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a2=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,l2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f2=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,h2=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,d2=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,p2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,m2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,g2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,v2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x2=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S2=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,T2=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,A2=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,b2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,R2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P2=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,L2=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,I2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,N2=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,D2=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,U2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F2=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,O2=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,k2=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,z2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,B2=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,H2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G2=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,V2=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W2=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,X2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Y2=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,q2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$2=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,K2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,J2=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Z2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,nt={alphahash_fragment:xE,alphahash_pars_fragment:yE,alphamap_fragment:SE,alphamap_pars_fragment:ME,alphatest_fragment:wE,alphatest_pars_fragment:EE,aomap_fragment:TE,aomap_pars_fragment:AE,batching_pars_vertex:bE,batching_vertex:RE,begin_vertex:CE,beginnormal_vertex:PE,bsdfs:LE,iridescence_fragment:IE,bumpmap_pars_fragment:NE,clipping_planes_fragment:DE,clipping_planes_pars_fragment:UE,clipping_planes_pars_vertex:FE,clipping_planes_vertex:OE,color_fragment:kE,color_pars_fragment:zE,color_pars_vertex:BE,color_vertex:HE,common:GE,defaultnormal_vertex:VE,displacementmap_pars_vertex:WE,displacementmap_vertex:XE,emissivemap_fragment:YE,emissivemap_pars_fragment:qE,colorspace_fragment:$E,colorspace_pars_fragment:KE,envmap_fragment:JE,envmap_common_pars_fragment:ZE,envmap_pars_fragment:QE,envmap_pars_vertex:jE,envmap_physical_pars_fragment:cT,envmap_vertex:eT,fog_vertex:tT,fog_pars_vertex:nT,fog_fragment:iT,fog_pars_fragment:rT,gradientmap_pars_fragment:sT,lightmap_pars_fragment:oT,lights_lambert_fragment:aT,lights_lambert_pars_fragment:lT,lights_pars_begin:uT,lights_toon_fragment:fT,lights_toon_pars_fragment:hT,lights_phong_fragment:dT,lights_phong_pars_fragment:pT,lights_physical_fragment:mT,lights_physical_pars_fragment:gT,lights_fragment_begin:vT,lights_fragment_maps:_T,lights_fragment_end:xT,lightprobes_pars_fragment:yT,logdepthbuf_fragment:ST,logdepthbuf_pars_fragment:MT,logdepthbuf_pars_vertex:wT,logdepthbuf_vertex:ET,map_fragment:TT,map_pars_fragment:AT,map_particle_fragment:bT,map_particle_pars_fragment:RT,metalnessmap_fragment:CT,metalnessmap_pars_fragment:PT,morphinstance_vertex:LT,morphcolor_vertex:IT,morphnormal_vertex:NT,morphtarget_pars_vertex:DT,morphtarget_vertex:UT,normal_fragment_begin:FT,normal_fragment_maps:OT,normal_pars_fragment:kT,normal_pars_vertex:zT,normal_vertex:BT,normalmap_pars_fragment:HT,clearcoat_normal_fragment_begin:GT,clearcoat_normal_fragment_maps:VT,clearcoat_pars_fragment:WT,iridescence_pars_fragment:XT,opaque_fragment:YT,packing:qT,premultiplied_alpha_fragment:$T,project_vertex:KT,dithering_fragment:JT,dithering_pars_fragment:ZT,roughnessmap_fragment:QT,roughnessmap_pars_fragment:jT,shadowmap_pars_fragment:e2,shadowmap_pars_vertex:t2,shadowmap_vertex:n2,shadowmask_pars_fragment:i2,skinbase_vertex:r2,skinning_pars_vertex:s2,skinning_vertex:o2,skinnormal_vertex:a2,specularmap_fragment:l2,specularmap_pars_fragment:u2,tonemapping_fragment:c2,tonemapping_pars_fragment:f2,transmission_fragment:h2,transmission_pars_fragment:d2,uv_pars_fragment:p2,uv_pars_vertex:m2,uv_vertex:g2,worldpos_vertex:v2,background_vert:_2,background_frag:x2,backgroundCube_vert:y2,backgroundCube_frag:S2,cube_vert:M2,cube_frag:w2,depth_vert:E2,depth_frag:T2,distance_vert:A2,distance_frag:b2,equirect_vert:R2,equirect_frag:C2,linedashed_vert:P2,linedashed_frag:L2,meshbasic_vert:I2,meshbasic_frag:N2,meshlambert_vert:D2,meshlambert_frag:U2,meshmatcap_vert:F2,meshmatcap_frag:O2,meshnormal_vert:k2,meshnormal_frag:z2,meshphong_vert:B2,meshphong_frag:H2,meshphysical_vert:G2,meshphysical_frag:V2,meshtoon_vert:W2,meshtoon_frag:X2,points_vert:Y2,points_frag:q2,shadow_vert:$2,shadow_frag:K2,sprite_vert:J2,sprite_frag:Z2},Ne={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Di={basic:{uniforms:An([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:An([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:An([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:An([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:An([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new qe(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:An([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:An([Ne.points,Ne.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:An([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:An([Ne.common,Ne.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:An([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:An([Ne.sprite,Ne.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:An([Ne.common,Ne.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:An([Ne.lights,Ne.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Di.physical={uniforms:An([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const nu={r:0,b:0,g:0},Q2=new At,dy=new Qe;dy.set(-1,0,0,0,1,0,0,0,1);function j2(n,e,t,i,r,s){const o=new qe(0);let a=r===!0?0:1,l,u,c=null,f=0,d=null;function p(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){const S=v.backgroundBlurriness>0;y=e.get(y,S)}return y}function g(v){let y=!1;const S=p(v);S===null?m(o,a):S&&S.isColor&&(m(S,1),y=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(v,y){const S=p(y);S&&S.isCubeTexture?(u===void 0&&(u=new it(new un(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Eo(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=S,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Q2.makeRotationFromEuler(y.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(dy),u.material.toneMapped=lt.getTransfer(S.colorSpace)!==vt,(c!==S||f!==S.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,c=S,f=S.version,d=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new it(new hi(2,2),new an({name:"BackgroundMaterial",uniforms:Eo(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=lt.getTransfer(S.colorSpace)!==vt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(c!==S||f!==S.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,c=S,f=S.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,y){v.getRGB(nu,ay(n)),t.buffers.color.setClear(nu.r,nu.g,nu.b,y,s)}function h(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),a=y,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:g,addToRenderList:_,dispose:h}}function eA(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(R,I,C,b,D){let B=!1;const k=f(R,b,C,I);s!==k&&(s=k,u(s.object)),B=p(R,b,C,D),B&&g(R,b,C,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,S(R,I,C,b),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return n.createVertexArray()}function u(R){return n.bindVertexArray(R)}function c(R){return n.deleteVertexArray(R)}function f(R,I,C,b){const D=b.wireframe===!0;let B=i[I.id];B===void 0&&(B={},i[I.id]=B);const k=R.isInstancedMesh===!0?R.id:0;let G=B[k];G===void 0&&(G={},B[k]=G);let H=G[C.id];H===void 0&&(H={},G[C.id]=H);let O=H[D];return O===void 0&&(O=d(l()),H[D]=O),O}function d(R){const I=[],C=[],b=[];for(let D=0;D<t;D++)I[D]=0,C[D]=0,b[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:C,attributeDivisors:b,object:R,attributes:{},index:null}}function p(R,I,C,b){const D=s.attributes,B=I.attributes;let k=0;const G=C.getAttributes();for(const H in G)if(G[H].location>=0){const X=D[H];let fe=B[H];if(fe===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&(fe=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&(fe=R.instanceColor)),X===void 0||X.attribute!==fe||fe&&X.data!==fe.data)return!0;k++}return s.attributesNum!==k||s.index!==b}function g(R,I,C,b){const D={},B=I.attributes;let k=0;const G=C.getAttributes();for(const H in G)if(G[H].location>=0){let X=B[H];X===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&(X=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&(X=R.instanceColor));const fe={};fe.attribute=X,X&&X.data&&(fe.data=X.data),D[H]=fe,k++}s.attributes=D,s.attributesNum=k,s.index=b}function _(){const R=s.newAttributes;for(let I=0,C=R.length;I<C;I++)R[I]=0}function m(R){h(R,0)}function h(R,I){const C=s.newAttributes,b=s.enabledAttributes,D=s.attributeDivisors;C[R]=1,b[R]===0&&(n.enableVertexAttribArray(R),b[R]=1),D[R]!==I&&(n.vertexAttribDivisor(R,I),D[R]=I)}function v(){const R=s.newAttributes,I=s.enabledAttributes;for(let C=0,b=I.length;C<b;C++)I[C]!==R[C]&&(n.disableVertexAttribArray(C),I[C]=0)}function y(R,I,C,b,D,B,k){k===!0?n.vertexAttribIPointer(R,I,C,D,B):n.vertexAttribPointer(R,I,C,b,D,B)}function S(R,I,C,b){_();const D=b.attributes,B=C.getAttributes(),k=I.defaultAttributeValues;for(const G in B){const H=B[G];if(H.location>=0){let O=D[G];if(O===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(O=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(O=R.instanceColor)),O!==void 0){const X=O.normalized,fe=O.itemSize,Pe=e.get(O);if(Pe===void 0)continue;const K=Pe.buffer,me=Pe.type,se=Pe.bytesPerElement,ue=me===n.INT||me===n.UNSIGNED_INT||O.gpuType===Yp;if(O.isInterleavedBufferAttribute){const ce=O.data,ve=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,ke=O.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let Le=0;Le<H.locationSize;Le++)h(H.location+Le,ce.meshPerAttribute);R.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Le=0;Le<H.locationSize;Le++)m(H.location+Le);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Le=0;Le<H.locationSize;Le++)y(H.location+Le,fe/H.locationSize,me,X,ve*se,(ke+fe/H.locationSize*Le)*se,ue)}else{if(O.isInstancedBufferAttribute){for(let ce=0;ce<H.locationSize;ce++)h(H.location+ce,O.meshPerAttribute);R.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ce=0;ce<H.locationSize;ce++)m(H.location+ce);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ce=0;ce<H.locationSize;ce++)y(H.location+ce,fe/H.locationSize,me,X,fe*se,fe/H.locationSize*ce*se,ue)}}else if(k!==void 0){const X=k[G];if(X!==void 0)switch(X.length){case 2:n.vertexAttrib2fv(H.location,X);break;case 3:n.vertexAttrib3fv(H.location,X);break;case 4:n.vertexAttrib4fv(H.location,X);break;default:n.vertexAttrib1fv(H.location,X)}}}}v()}function T(){N();for(const R in i){const I=i[R];for(const C in I){const b=I[C];for(const D in b){const B=b[D];for(const k in B)c(B[k].object),delete B[k];delete b[D]}}delete i[R]}}function E(R){if(i[R.id]===void 0)return;const I=i[R.id];for(const C in I){const b=I[C];for(const D in b){const B=b[D];for(const k in B)c(B[k].object),delete B[k];delete b[D]}}delete i[R.id]}function x(R){for(const I in i){const C=i[I];for(const b in C){const D=C[b];if(D[R.id]===void 0)continue;const B=D[R.id];for(const k in B)c(B[k].object),delete B[k];delete D[R.id]}}}function M(R){for(const I in i){const C=i[I],b=R.isInstancedMesh===!0?R.id:0,D=C[b];if(D!==void 0){for(const B in D){const k=D[B];for(const G in k)c(k[G].object),delete k[G];delete D[B]}delete C[b],Object.keys(C).length===0&&delete i[I]}}}function N(){P(),o=!0,s!==r&&(s=r,u(s.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:N,resetDefaultState:P,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function tA(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let d=0;for(let p=0;p<c;p++)d+=u[p];t.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function nA(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==Oi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const M=x===Pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==$n&&x!==Fi&&!M&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(Ze("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:S,maxSamples:T,samples:E}}function iA(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new br,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const p=f.length!==0||d||i!==0||r;return r=d,i=f.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=c(f,d,0)},this.setState=function(f,d,p){const g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,h=n.get(f);if(!r||g===null||g.length===0||s&&!m)s?c(null):u();else{const v=s?0:i,y=v*4;let S=h.clippingState||null;l.value=S,S=c(g,d,y,p);for(let T=0;T!==y;++T)S[T]=t[T];h.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(f,d,p,g){const _=f!==null?f.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const h=p+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<h)&&(m=new Float32Array(h));for(let y=0,S=p;y!==_;++y,S+=4)o.copy(f[y]).applyMatrix4(v,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}class lm extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new $x(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new un(5,5,5),s=new an({name:"CubemapFromEquirect",uniforms:Eo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:cs});s.uniforms.tEquirect.value=t;const o=new it(r,s),a=t.minFilter;return t.minFilter===Nr&&(t.minFilter=zn),new kd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const gg=256,rA=3,sA=20,py=256,my=16,oA=3,aA=new U,lA=new qe;class tl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new kd(1,10,null),this._boxMesh=new it(new un(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=aA}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(lA));const m=new kd(i,r,c);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=g,e.background=_,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_g(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gg,zx(e))}_fromTexture(e,t){e.mapping===vo||e.mapping===Wa?this._setSize(e.image.length===0?gg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=vg(e,!1,!1),i=Math.log2(e)-rA;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=vg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===vo||e.mapping===Wa?(this._cubemapMaterial===null&&(this._cubemapMaterial=xg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_g()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=uA(),this._integrationMaterial=cA());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/my);for(let o=0;o<=i;o++){const a=tl.lodToRoughness(o,i);if(o>i-oA)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(py*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fA());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function vg(n,e,t){return new lm(n,{minFilter:Nr,generateMipmaps:e,type:Pn,colorSpace:cc,depthBuffer:t})}function hl(n,e,t){return new an({name:n,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:Cn,blending:cs,depthTest:!1,depthWrite:!1})}function uA(){return hl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${py}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function cA(){return hl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:my}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function fA(){return hl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sA}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function _g(){return hl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function xg(){return hl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function hA(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,p=!1){return d==null?null:p?o(d):s(d)}function s(d){if(d&&d.isTexture){const p=d.mapping;if(p===gf||p===vf)if(e.has(d)){const g=e.get(d).texture;return a(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const _=new lm(g.height);return _.fromEquirectangularTexture(n,d),e.set(d,_),d.addEventListener("dispose",u),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,g=p===gf||p===vf,_=p===vo||p===Wa;if(g||_){let m=t.get(d);const h=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==h)return i===null&&(i=new tl(n)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{const v=d.image;return g&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new tl(n)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",c),m.texture):null}}}return d}function a(d,p){return p===gf?d.mapping=vo:p===vf&&(d.mapping=Wa),d}function l(d){let p=0;const g=6;for(let _=0;_<g;_++)d[_]!==void 0&&p++;return p===g}function u(d){const p=d.target;p.removeEventListener("dispose",u);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function c(d){const p=d.target;p.removeEventListener("dispose",c);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function dA(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Du("WebGLRenderer: "+i+" extension not supported."),r}}}function pA(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);const _=s.get(g);_&&(e.remove(_),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function u(g,_){return r[_.id]!==void 0||(_.addEventListener("dispose",a),r[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function c(g){const _=g.attributes;for(const m in _)e.update(_[m],n.ARRAY_BUFFER)}function f(g){const _=g.index,m=g.attributes.position;let h=0;if(m===void 0)return;const v=_!==null?_.array.length:m.array.length/3-1,y=m.count>=65535?Yx:Xx,S=new y(Math.ceil(v/3)*6,1),T=S.array;if(_!==null){const x=_.array;h=_.version;for(let M=0,N=0;M<v;M+=3){const P=x[M+0],R=x[M+1],I=x[M+2];T[N++]=P,T[N++]=R,T[N++]=R,T[N++]=I,T[N++]=I,T[N++]=P}}else{h=m.version;for(let x=0,M=0;x<v;x+=3){const N=x+0,P=x+1,R=x+2;T[M++]=N,T[M++]=P,T[M++]=P,T[M++]=R,T[M++]=R,T[M++]=N}}S.version=h;const E=s.get(g);E&&e.remove(E),s.set(g,S)}function d(g){const _=s.get(g);if(_){const m=g.index;m!==null&&_.version<m.version&&f(g)}else f(g);return s.get(g)}function p(){for(const g in r){const _=r[g].deref();_!==void 0&&l(_)}}return{get:u,update:c,getWireframeAttribute:d,dispose:p}}function mA(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,s,f*o),t.update(d,i,1)}function u(f,d,p){p!==0&&(n.drawElementsInstanced(i,d,s,f*o,p),t.update(d,i,p))}function c(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,p);let _=0;for(let m=0;m<p;m++)_+=d[m];t.update(_,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function gA(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:mt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function vA(n,e,t){const i=new WeakMap,r=new Pt;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=c!==void 0?c.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let P=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",P)};var p=P;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let S=0;g===!0&&(S=1),_===!0&&(S=2),m===!0&&(S=3);let T=a.attributes.position.count*S,E=1;T>e.maxTextureSize&&(E=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const x=new Float32Array(T*E*4*f),M=new Gx(x,T,E,f);M.type=Fi,M.needsUpdate=!0;const N=S*4;for(let R=0;R<f;R++){const I=h[R],C=v[R],b=y[R],D=T*E*4*R;for(let B=0;B<I.count;B++){const k=B*N;g===!0&&(r.fromBufferAttribute(I,B),x[D+k+0]=r.x,x[D+k+1]=r.y,x[D+k+2]=r.z,x[D+k+3]=0),_===!0&&(r.fromBufferAttribute(C,B),x[D+k+4]=r.x,x[D+k+5]=r.y,x[D+k+6]=r.z,x[D+k+7]=0),m===!0&&(r.fromBufferAttribute(b,B),x[D+k+8]=r.x,x[D+k+9]=r.y,x[D+k+10]=r.z,x[D+k+11]=b.itemSize===4?r.w:1)}}d={count:f,texture:M,size:new ge(T,E)},i.set(a,d),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<u.length;m++)g+=u[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function _A(n,e,t,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,f=u.geometry,d=e.get(u,f);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return d}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}const xA={[Bp]:"LINEAR_TONE_MAPPING",[Hp]:"REINHARD_TONE_MAPPING",[Gp]:"CINEON_TONE_MAPPING",[Oc]:"ACES_FILMIC_TONE_MAPPING",[Wp]:"AGX_TONE_MAPPING",[Xp]:"NEUTRAL_TONE_MAPPING",[Vp]:"CUSTOM_TONE_MAPPING"};function yA(n,e,t,i,r,s){const o=new Ln(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new Ot;c.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ft([0,2,0,0,2,0],2));const f=new ly({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new it(c,f),p=new am(-1,1,1,-1,0,1);let g=null,_=null,m=!1,h,v=null,y=[],S=!1;this.setSize=function(T,E){o.setSize(T,E),a!==null&&a.setSize(T,E),l!==null&&l.setSize(T,E);for(let x=0;x<y.length;x++){const M=y[x];M.setSize&&M.setSize(T,E)}},this.setEffects=function(T){y=T,S=y.length>0&&y[0].isRenderPass===!0;const E=o.width,x=o.height;y.length>0&&a===null&&(a=new Ln(E,x,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),l=new Ln(E,x,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));const M=r===!0&&y.some(N=>N.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&u===null&&(u=new So(E,x),s===!0&&(u.format=Dr,u.type=_o)),o.dispose(),o.depthTexture=M?u:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let N=0;N<y.length;N++){const P=y[N];P.setSize&&P.setSize(E,x),M&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(u)}},this.begin=function(T,E){if(m||T.toneMapping===rr&&y.length===0)return!1;if(v=E,E!==null){const x=E.width,M=E.height;(o.width!==x||o.height!==M)&&this.setSize(x,M)}return S===!1&&T.setRenderTarget(o),h=T.toneMapping,T.toneMapping=rr,!0},this.hasRenderPass=function(){return S},this.end=function(T,E){T.toneMapping=h,m=!0;let x=o,M=a;for(let N=0;N<y.length;N++){const P=y[N];P.enabled!==!1&&(P.render(T,M,x,E),P.needsSwap!==!1&&(x=M,M=M===a?l:a))}if(g!==T.outputColorSpace||_!==T.toneMapping){g=T.outputColorSpace,_=T.toneMapping,f.defines={},lt.getTransfer(g)===vt&&(f.defines.SRGB_TRANSFER="");const N=xA[_];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(v),T.render(d,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),f.dispose()}}const gy=new Sn,vy=new So(1,1),_y=new Jx(1),xy=new Gx,yy=new lw,Sy=new $x,yg=[],Sg=[],Mg=new Float32Array(16),wg=new Float32Array(9),Eg=new Float32Array(4);function Lo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=yg[r];if(s===void 0&&(s=new Float32Array(r),yg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Hc(n,e){let t=Sg[e];t===void 0&&(t=new Int32Array(e),Sg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function SA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function MA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2fv(this.addr,e),Jt(t,e)}}function wA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;n.uniform3fv(this.addr,e),Jt(t,e)}}function EA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4fv(this.addr,e),Jt(t,e)}}function TA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,i))return;Eg.set(i),n.uniformMatrix2fv(this.addr,!1,Eg),Jt(t,i)}}function AA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,i))return;wg.set(i),n.uniformMatrix3fv(this.addr,!1,wg),Jt(t,i)}}function bA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,i))return;Mg.set(i),n.uniformMatrix4fv(this.addr,!1,Mg),Jt(t,i)}}function RA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function CA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2iv(this.addr,e),Jt(t,e)}}function PA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3iv(this.addr,e),Jt(t,e)}}function LA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4iv(this.addr,e),Jt(t,e)}}function IA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function NA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2uiv(this.addr,e),Jt(t,e)}}function DA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3uiv(this.addr,e),Jt(t,e)}}function UA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4uiv(this.addr,e),Jt(t,e)}}function Gc(n){return n.version===0&&(n.compareFunction=Ox,n.needsUpdate=!0),n}function FA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Gc(vy):s=gy,t.setTexture2D(e||s,r)}function OA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||yy,r)}function kA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Gc(_y):s=Sy,t.setTextureCube(e||s,r)}function zA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||xy,r)}function BA(n){switch(n){case 5126:return SA;case 35664:return MA;case 35665:return wA;case 35666:return EA;case 35674:return TA;case 35675:return AA;case 35676:return bA;case 5124:case 35670:return RA;case 35667:case 35671:return CA;case 35668:case 35672:return PA;case 35669:case 35673:return LA;case 5125:return IA;case 36294:return NA;case 36295:return DA;case 36296:return UA;case 35678:case 36198:case 36298:case 36306:case 35682:return FA;case 35679:case 36299:case 36307:return OA;case 35680:case 36300:case 36308:case 36293:return kA;case 36289:case 36303:case 36311:case 36292:return zA}}function HA(n,e){n.uniform1fv(this.addr,e)}function GA(n,e){const t=Lo(e,this.size,2);n.uniform2fv(this.addr,t)}function VA(n,e){const t=Lo(e,this.size,3);n.uniform3fv(this.addr,t)}function WA(n,e){const t=Lo(e,this.size,4);n.uniform4fv(this.addr,t)}function XA(n,e){const t=Lo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function YA(n,e){const t=Lo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function qA(n,e){const t=Lo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function $A(n,e){n.uniform1iv(this.addr,e)}function KA(n,e){n.uniform2iv(this.addr,e)}function JA(n,e){n.uniform3iv(this.addr,e)}function ZA(n,e){n.uniform4iv(this.addr,e)}function QA(n,e){n.uniform1uiv(this.addr,e)}function jA(n,e){n.uniform2uiv(this.addr,e)}function eb(n,e){n.uniform3uiv(this.addr,e)}function tb(n,e){n.uniform4uiv(this.addr,e)}function nb(n,e,t){const i=this.cache,r=e.length,s=Hc(t,r);Kt(i,s)||(n.uniform1iv(this.addr,s),Jt(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Gc(vy):o=gy;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function ib(n,e,t){const i=this.cache,r=e.length,s=Hc(t,r);Kt(i,s)||(n.uniform1iv(this.addr,s),Jt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||yy,s[o])}function rb(n,e,t){const i=this.cache,r=e.length,s=Hc(t,r);Kt(i,s)||(n.uniform1iv(this.addr,s),Jt(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Gc(_y):o=Sy;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function sb(n,e,t){const i=this.cache,r=e.length,s=Hc(t,r);Kt(i,s)||(n.uniform1iv(this.addr,s),Jt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||xy,s[o])}function ob(n){switch(n){case 5126:return HA;case 35664:return GA;case 35665:return VA;case 35666:return WA;case 35674:return XA;case 35675:return YA;case 35676:return qA;case 5124:case 35670:return $A;case 35667:case 35671:return KA;case 35668:case 35672:return JA;case 35669:case 35673:return ZA;case 5125:return QA;case 36294:return jA;case 36295:return eb;case 36296:return tb;case 35678:case 36198:case 36298:case 36306:case 35682:return nb;case 35679:case 36299:case 36307:return ib;case 35680:case 36300:case 36308:case 36293:return rb;case 36289:case 36303:case 36311:case 36292:return sb}}class ab{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=BA(t.type)}}class lb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ob(t.type)}}class ub{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Wf=/(\w+)(\])?(\[|\.)?/g;function Tg(n,e){n.seq.push(e),n.map[e.id]=e}function cb(n,e,t){const i=n.name,r=i.length;for(Wf.lastIndex=0;;){const s=Wf.exec(i),o=Wf.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){Tg(t,u===void 0?new ab(a,n,e):new lb(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new ub(a),Tg(t,f)),t=f}}}class Uu{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);cb(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Ag(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const fb=37297;let hb=0;function db(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const bg=new Qe;function pb(n){lt._getMatrix(bg,lt.workingColorSpace,n);const e=`mat3( ${bg.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case fc:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Rg(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+db(n.getShaderSource(e),a)}else return s}function mb(n,e){const t=pb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const gb={[Bp]:"Linear",[Hp]:"Reinhard",[Gp]:"Cineon",[Oc]:"ACESFilmic",[Wp]:"AgX",[Xp]:"Neutral",[Vp]:"Custom"};function vb(n,e){const t=gb[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const iu=new U;function _b(){lt.getLuminanceCoefficients(iu);const n=iu.x.toFixed(4),e=iu.y.toFixed(4),t=iu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function yb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Sb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function la(n){return n!==""}function Cg(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Pg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Mb=/^[ \t]*#include +<([\w\d./]+)>/gm;function zd(n){return n.replace(Mb,wb)}function wb(n,e){const t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return zd(t)}const Eb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lg(n){return n.replace(Eb,Tb)}function Tb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ig(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Ab={[Cu]:"SHADOWMAP_TYPE_PCF",[oa]:"SHADOWMAP_TYPE_VSM"};function bb(n){return Ab[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Rb={[Wa]:"ENVMAP_MODE_REFRACTION"};function Cb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Rb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Pb={[Fc]:"ENVMAP_BLENDING_MULTIPLY",[A1]:"ENVMAP_BLENDING_MIX",[b1]:"ENVMAP_BLENDING_ADD"};function Lb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Pb[n.combine]||"ENVMAP_BLENDING_NONE"}function Ib(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=bb(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Cb(t),f=Lb(t),d=xb(t),p=yb(s),g=r.createProgram();let _,m,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(la).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(la).join(`
`),m.length>0&&(m+=`
`)):(_=[Ig(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),m=[Ig(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rr?"#define TONE_MAPPING":"",t.toneMapping!==rr?nt.tonemapping_pars_fragment:"",t.toneMapping!==rr?vb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,mb("linearToOutputTexel",t.outputColorSpace),_b(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(la).join(`
`)),o=zd(o),o=Cg(o,t),o=Pg(o,t),a=zd(a),a=Cg(a,t),a=Pg(a,t),o=Lg(o),a=Lg(a),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===D0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===D0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=h+_+o,y=h+m+a,S=Ag(r,r.VERTEX_SHADER,v),T=Ag(r,r.FRAGMENT_SHADER,y);r.attachShader(g,S),r.attachShader(g,T),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function E(P){if(n.debug.checkShaderErrors){const R=r.getProgramInfoLog(g)||"",I=r.getShaderInfoLog(S)||"",C=r.getShaderInfoLog(T)||"",b=R.trim(),D=I.trim(),B=C.trim();let k=!0,G=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,S,T);else{const H=Rg(r,S,"vertex"),O=Rg(r,T,"fragment");mt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+b+`
`+H+`
`+O)}else b!==""?Ze("WebGLProgram: Program Info Log:",b):(D===""||B==="")&&(G=!1);G&&(P.diagnostics={runnable:k,programLog:b,vertexShader:{log:D,prefix:_},fragmentShader:{log:B,prefix:m}})}r.deleteShader(S),r.deleteShader(T),x=new Uu(r,g),M=Sb(r,g)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(g,fb)),N},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=T,this}let Nb=0;class Db{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Ub(e),t.set(e,i)),i}}class Ub{constructor(e){this.id=Nb++,this.code=e,this.usedTimes=0}}function Fb(n){return n===vs||n===lc||n===uc}function Ob(n,e,t,i,r,s){const o=new Vx,a=new Db,l=new Set,u=[],c=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,M,N,P,R,I){const C=P.fog,b=R.geometry,D=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=e.get(x.envMap||D,B),G=d[x.type];let H=i.precision;x.precision!==null&&(H=i.getMaxPrecision(x.precision),H!==x.precision&&Ze("WebGLProgram.getParameters:",x.precision,"not supported, using",H,"instead."));const O=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,X=O!==void 0?O.length:0;let fe=0;b.morphAttributes.position!==void 0&&(fe=1),b.morphAttributes.normal!==void 0&&(fe=2),b.morphAttributes.color!==void 0&&(fe=3);let Pe,K,me,se;if(G){const Se=Di[G];Pe=Se.vertexShader,K=Se.fragmentShader}else{Pe=x.vertexShader,K=x.fragmentShader;const Se=a.getVertexShaderStage(x),tt=a.getFragmentShaderStage(x);a.update(x,Se,tt),me=Se.id,se=tt.id}const ue=n.getRenderTarget(),ce=n.state.buffers.depth.getReversed(),ve=R.isInstancedMesh===!0,ke=R.isBatchedMesh===!0,Le=!!x.map,Ve=!!x.matcap,We=!!k,oe=We&&k.isPMREMTexture===!0,Q=!!x.aoMap,ne=!!x.lightMap,te=!!x.bumpMap&&x.wireframe===!1,de=!!x.normalMap,Ue=!!x.displacementMap,Ce=!!x.emissiveMap,Ye=!!x.metalnessMap,Ke=!!x.roughnessMap,et=x.anisotropy>0,V=x.clearcoat>0,ct=x.diffuseRoughness>0,$e=x.dispersion>0,pt=x.retroreflectivity>0,Ae=x.iridescence>0,_t=x.sheen>0,Fe=x.transmission>0,Je=et&&!!x.anisotropyMap,L=V&&!!x.clearcoatMap,w=V&&!!x.clearcoatNormalMap,q=V&&!!x.clearcoatRoughnessMap,pe=ct&&!!x.diffuseRoughnessMap,le=Ae&&!!x.iridescenceMap,we=Ae&&!!x.iridescenceThicknessMap,Ee=_t&&!!x.sheenColorMap,ie=_t&&!!x.sheenRoughnessMap,ae=!!x.specularMap,ye=!!x.specularColorMap,F=!!x.specularIntensityMap,re=Fe&&!!x.transmissionMap,ee=Fe&&!!x.thicknessMap,Te=!!x.gradientMap,Me=!!x.alphaMap,z=x.alphaTest>0,Z=!!x.alphaHash,he=!!x.extensions;let Y=rr;x.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(Y=n.toneMapping);const _e=oe?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ze={shaderID:G,shaderType:x.type,shaderName:x.name,vertexShader:Pe,fragmentShader:K,defines:x.defines,customVertexShaderID:me,customFragmentShaderID:se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:H,batching:ke,batchingColor:ke&&R._colorsTexture!==null,instancing:ve,instancingColor:ve&&R.instanceColor!==null,instancingMorph:ve&&R.morphTexture!==null,outputColorSpace:ue===null?n.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Le,matcap:Ve,envMap:We,envMapMode:We&&k.mapping,envMapPMREM:oe,envMapMaxLod:oe?_e.length-1:null,envMapSize:oe?_e[0].width:null,aoMap:Q,lightMap:ne,bumpMap:te,normalMap:de,displacementMap:Ue,emissiveMap:Ce,normalMapObjectSpace:de&&x.normalMapType===P1,normalMapTangentSpace:de&&x.normalMapType===xo,packedNormalMap:de&&x.normalMapType===xo&&Fb(x.normalMap.format),metalnessMap:Ye,roughnessMap:Ke,anisotropy:et,anisotropyMap:Je,clearcoat:V,clearcoatMap:L,clearcoatNormalMap:w,clearcoatRoughnessMap:q,diffuseRoughness:ct,diffuseRoughnessMap:pe,dispersion:$e,retroreflection:pt,iridescence:Ae,iridescenceMap:le,iridescenceThicknessMap:we,sheen:_t,sheenColorMap:Ee,sheenRoughnessMap:ie,specularMap:ae,specularColorMap:ye,specularIntensityMap:F,transmission:Fe,transmissionMap:re,thicknessMap:ee,gradientMap:Te,opaque:x.transparent===!1&&x.blending===ya&&x.alphaToCoverage===!1,alphaMap:Me,alphaTest:z,alphaHash:Z,combine:x.combine,mapUv:Le&&p(x.map.channel),aoMapUv:Q&&p(x.aoMap.channel),lightMapUv:ne&&p(x.lightMap.channel),bumpMapUv:te&&p(x.bumpMap.channel),normalMapUv:de&&p(x.normalMap.channel),displacementMapUv:Ue&&p(x.displacementMap.channel),emissiveMapUv:Ce&&p(x.emissiveMap.channel),metalnessMapUv:Ye&&p(x.metalnessMap.channel),roughnessMapUv:Ke&&p(x.roughnessMap.channel),anisotropyMapUv:Je&&p(x.anisotropyMap.channel),clearcoatMapUv:L&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:le&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:ie&&p(x.sheenRoughnessMap.channel),specularMapUv:ae&&p(x.specularMap.channel),specularColorMapUv:ye&&p(x.specularColorMap.channel),specularIntensityMapUv:F&&p(x.specularIntensityMap.channel),transmissionMapUv:re&&p(x.transmissionMap.channel),thicknessMapUv:ee&&p(x.thicknessMap.channel),alphaMapUv:Me&&p(x.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(de||et),vertexNormals:!!b.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!b.attributes.uv&&(Le||Me),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||b.attributes.normal===void 0&&de===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ce,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:b.attributes.position!==void 0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:fe,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:I.filter(Se=>Se.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:Y,decodeVideoTexture:Le&&x.map.isVideoTexture===!0&&lt.getTransfer(x.map.colorSpace)===vt,decodeVideoTextureEmissive:Ce&&x.emissiveMap.isVideoTexture===!0&&lt.getTransfer(x.emissiveMap.colorSpace)===vt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ai,flipSided:x.side===Cn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:he&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&x.extensions.multiDraw===!0||ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function _(x){const M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(const N in x.defines)M.push(N),M.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(m(M,x),h(M,x),M.push(n.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function h(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){const M=d[x.type];let N;if(M){const P=Di[M];N=el.clone(P.uniforms)}else N=x.uniforms;return N}function y(x,M){let N=c.get(M);return N!==void 0?++N.usedTimes:(N=new Ib(n,M,x,r),u.push(N),c.set(M,N)),N}function S(x){if(--x.usedTimes===0){const M=u.indexOf(x);u[M]=u[u.length-1],u.pop(),c.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:y,releaseProgram:S,releaseShaderCache:T,programs:u,dispose:E}}function kb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function zb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Ng(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Dg(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,g,_,m,h){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:p,material:g,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:h},n[e]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=g,v.materialVariant=o(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=m,v.group=h),e++,v}function l(d,p,g,_,m,h,v){v.reversedDepth===!0&&(m=-m);const y=a(d,p,g,_,m,h);g.transmission>0?i.push(y):g.transparent===!0?r.push(y):t.push(y)}function u(d,p,g,_,m,h){const v=a(d,p,g,_,m,h);g.transmission>0?i.unshift(v):g.transparent===!0?r.unshift(v):t.unshift(v)}function c(d,p){t.length>1&&t.sort(d||zb),i.length>1&&i.sort(p||Ng),r.length>1&&r.sort(p||Ng)}function f(){for(let d=e,p=n.length;d<p;d++){const g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:f,sort:c}}function Bb(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Dg,n.set(i,[o])):r>=s.length?(o=new Dg,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Hb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new qe};break;case"SpotLight":t={position:new U,direction:new U,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function Gb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Vb=0;function Wb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Xb(n){const e=new Hb,t=Gb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new U);const r=new U,s=new At,o=new At;function a(u){let c=0,f=0,d=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let p=0,g=0,_=0,m=0,h=0,v=0,y=0,S=0,T=0,E=0,x=0,M=0,N=0,P=0;u.sort(Wb);for(let I=0,C=u.length;I<C;I++){const b=u[I],D=b.color,B=b.intensity,k=b.distance;let G=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===vs?G=b.shadow.map.texture:G=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)c+=D.r*B,f+=D.g*B,d+=D.b*B;else if(b.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(b.sh.coefficients[H],B);P++}else if(b.isSunLight){const H=e.get(b);if(H.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const O=b.shadow,X=t.get(b);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),i.sunShadow[g]=X,i.sunShadowMap[g]=G;const fe=O.getViewportCount();for(let Pe=0;Pe<fe;Pe++)i.sunShadowMatrix[_+Pe]=O.getMatrix(Pe),i.sunShadowCascade[_+Pe]=O._cascadeData[Pe];_+=fe,g++}i.sun[p]=H,p++}else if(b.isDirectionalLight){const H=e.get(b);if(H.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const O=b.shadow,X=t.get(b);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,i.directionalShadow[m]=X,i.directionalShadowMap[m]=G,i.directionalShadowMatrix[m]=b.shadow.matrix,T++}i.directional[m]=H,m++}else if(b.isSpotLight){const H=e.get(b);H.position.setFromMatrixPosition(b.matrixWorld),H.color.copy(D).multiplyScalar(B),H.distance=k,H.coneCos=Math.cos(b.angle),H.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),H.decay=b.decay,i.spot[v]=H;const O=b.shadow;if(b.map&&(i.spotLightMap[M]=b.map,M++,O.updateMatrices(b),b.castShadow&&N++),i.spotLightMatrix[v]=O.matrix,b.castShadow){const X=t.get(b);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,i.spotShadow[v]=X,i.spotShadowMap[v]=G,x++}v++}else if(b.isRectAreaLight){const H=e.get(b);H.color.copy(D).multiplyScalar(B),H.halfWidth.set(b.width*.5,0,0),H.halfHeight.set(0,b.height*.5,0),i.rectArea[y]=H,y++}else if(b.isPointLight){const H=e.get(b);if(H.color.copy(b.color).multiplyScalar(b.intensity),H.distance=b.distance,H.decay=b.decay,b.castShadow){const O=b.shadow,X=t.get(b);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,X.shadowCameraNear=O.camera.near,X.shadowCameraFar=O.camera.far,i.pointShadow[h]=X,i.pointShadowMap[h]=G,i.pointShadowMatrix[h]=b.shadow.matrix,E++}i.point[h]=H,h++}else if(b.isHemisphereLight){const H=e.get(b);H.skyColor.copy(b.color).multiplyScalar(B),H.groundColor.copy(b.groundColor).multiplyScalar(B),i.hemi[S]=H,S++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ne.LTC_FLOAT_1,i.rectAreaLTC2=Ne.LTC_FLOAT_2):(i.rectAreaLTC1=Ne.LTC_HALF_1,i.rectAreaLTC2=Ne.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=f,i.ambient[2]=d;const R=i.hash;(R.sunLength!==p||R.directionalLength!==m||R.pointLength!==h||R.spotLength!==v||R.rectAreaLength!==y||R.hemiLength!==S||R.numSunShadows!==g||R.numDirectionalShadows!==T||R.numPointShadows!==E||R.numSpotShadows!==x||R.numSpotMaps!==M||R.numLightProbes!==P)&&(i.sun.length=p,i.directional.length=m,i.spot.length=v,i.rectArea.length=y,i.point.length=h,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+M-N,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=P,R.sunLength=p,R.directionalLength=m,R.pointLength=h,R.spotLength=v,R.rectAreaLength=y,R.hemiLength=S,R.numSunShadows=g,R.numDirectionalShadows=T,R.numPointShadows=E,R.numSpotShadows=x,R.numSpotMaps=M,R.numLightProbes=P,i.version=Vb++)}function l(u,c){let f=0,d=0,p=0,g=0,_=0,m=0;const h=c.matrixWorldInverse;for(let v=0,y=u.length;v<y;v++){const S=u[v];if(S.isSunLight){const T=i.sun[f];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(h),f++}else if(S.isDirectionalLight){const T=i.directional[d];T.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(h),d++}else if(S.isSpotLight){const T=i.spot[g];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(h),T.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(h),g++}else if(S.isRectAreaLight){const T=i.rectArea[_];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(h),o.identity(),s.copy(S.matrixWorld),s.premultiply(h),o.extractRotation(s),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){const T=i.point[p];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(h),p++}else if(S.isHemisphereLight){const T=i.hemi[m];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(h),m++}}}return{setup:a,setupView:l,state:i}}function Ug(n){const e=new Xb(n),t=[],i=[],r=[];function s(f){c.camera=f,t.length=0,i.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):t.push(f)}function a(f){i.push(f)}function l(){e.setup(t),r.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function u(f){e.setupView(t,f)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function Yb(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Ug(n),e.set(r,[a])):s>=o.length?(a=new Ug(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const qb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$b=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Kb=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Jb=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Fg=new At,Yo=new U,Xf=new U;function Zb(n,e,t){let i=new $a;const r=new ge,s=new ge,o=new Pt,a=new lE,l=new uE,u={},c=t.maxTextureSize,f={[gs]:Cn,[Cn]:gs,[ai]:ai},d=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:qb,fragmentShader:$b}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ot;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new it(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cu;let h=this.type;this.render=function(E,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Ex&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cu);const N=n.getRenderTarget(),P=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),I=n.state;I.setBlending(cs),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const C=h!==this.type;C&&x.traverse(function(b){b.material&&(Array.isArray(b.material)?b.material.forEach(D=>D.needsUpdate=!0):b.material.needsUpdate=!0)});for(let b=0,D=E.length;b<D;b++){const B=E[b],k=B.shadow;if(k===void 0){Ze("WebGLShadowMap:",B,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const G=k.getFrameExtents();r.multiply(G),s.copy(k.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/G.x),r.x=s.x*G.x,k.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/G.y),r.y=s.y*G.y,k.mapSize.y=s.y));const H=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=H,k.map===null||C===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===oa){if(B.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Ln(r.x,r.y,{format:vs,type:Pn,minFilter:zn,magFilter:zn,generateMipmaps:!1}),k.map.texture.name=B.name+".shadowMap",k.map.depthTexture=new So(r.x,r.y,Fi),k.map.depthTexture.name=B.name+".shadowMapDepth",k.map.depthTexture.format=Xr,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=on,k.map.depthTexture.magFilter=on}else B.isPointLight?(k.map=new lm(r.x),k.map.depthTexture=new Jx(r.x,Hi)):(k.map=new Ln(r.x,r.y),k.map.depthTexture=new So(r.x,r.y,Hi)),k.map.depthTexture.name=B.name+".shadowMap",k.map.depthTexture.format=Xr,this.type===Cu?(k.map.depthTexture.compareFunction=H?Fx:Ux,k.map.depthTexture.minFilter=zn,k.map.depthTexture.magFilter=zn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=on,k.map.depthTexture.magFilter=on);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);const O=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();B.isPointLight!==!0&&k.updateMatrices(B,M);const X=k.camera.layers.mask&4294967294?k.camera.layers:M.layers;for(let fe=0;fe<O;fe++){const Pe=k.getCamera(fe);if(B.isPointLight){const K=k.camera,me=k.matrix,se=B.distance||K.far;se!==K.far&&(K.far=se,K.updateProjectionMatrix()),Yo.setFromMatrixPosition(B.matrixWorld),K.position.copy(Yo),Xf.copy(K.position),Xf.add(Kb[fe]),K.up.copy(Jb[fe]),K.lookAt(Xf),K.updateMatrixWorld(),me.makeTranslation(-Yo.x,-Yo.y,-Yo.z),Fg.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Fg,K.coordinateSystem,K.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,fe),n.clear();else{fe===0&&(n.setRenderTarget(k.map),n.clear());const K=k.getViewport(fe);o.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),I.viewport(o)}i=k.getFrustum(fe),S(x,M,Pe,B,X,this.type)}k.isPointLightShadow!==!0&&this.type===oa&&v(k,M),k.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(N,P,R)};function v(E,x){const M=e.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Ln(r.x,r.y,{format:vs,type:Pn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(x,null,M,d,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(x,null,M,p,_,null)}function y(E,x,M,N){let P=null;const R=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)P=R;else if(P=M.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const I=P.uuid,C=x.uuid;let b=u[I];b===void 0&&(b={},u[I]=b);let D=b[C];D===void 0&&(D=P.clone(),b[C]=D,x.addEventListener("dispose",T)),P=D}if(P.visible=x.visible,P.wireframe=x.wireframe,N===oa?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:f[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,M.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const I=n.properties.get(P);I.light=M}return P}function S(E,x,M,N,P,R){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&R===oa)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);const b=e.update(E),D=E.material;if(Array.isArray(D)){const B=b.groups;for(let k=0,G=B.length;k<G;k++){const H=B[k],O=D[H.materialIndex];if(O&&O.visible){const X=y(E,O,N,R);E.onBeforeShadow(n,E,x,M,b,X,H),n.renderBufferDirect(M,null,b,X,E,H),E.onAfterShadow(n,E,x,M,b,X,H)}}}else if(D.visible){const B=y(E,D,N,R);E.onBeforeShadow(n,E,x,M,b,B,null),n.renderBufferDirect(M,null,b,B,E,null),E.onAfterShadow(n,E,x,M,b,B,null)}}const C=E.children;for(let b=0,D=C.length;b<D;b++)S(C[b],x,M,N,P,R)}function T(E){E.target.removeEventListener("dispose",T);for(const M in u){const N=u[M],P=E.target.uuid;P in N&&(N[P].dispose(),delete N[P])}}}function Qb(n,e){function t(){let F=!1;const re=new Pt;let ee=null;const Te=new Pt(0,0,0,0);return{setMask:function(Me){ee!==Me&&!F&&(n.colorMask(Me,Me,Me,Me),ee=Me)},setLocked:function(Me){F=Me},setClear:function(Me,z,Z,he,Y){Y===!0&&(Me*=he,z*=he,Z*=he),re.set(Me,z,Z,he),Te.equals(re)===!1&&(n.clearColor(Me,z,Z,he),Te.copy(re))},reset:function(){F=!1,ee=null,Te.set(-1,0,0,0)}}}function i(){let F=!1,re=!1,ee=null,Te=null,Me=null;return{setReversed:function(z){if(re!==z){const Z=e.get("EXT_clip_control");z?Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.ZERO_TO_ONE_EXT):Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.NEGATIVE_ONE_TO_ONE_EXT),re=z;const he=Me;Me=null,this.setClear(he)}},getReversed:function(){return re},setTest:function(z){z?ce(n.DEPTH_TEST):ve(n.DEPTH_TEST)},setMask:function(z){ee!==z&&!F&&(n.depthMask(z),ee=z)},setFunc:function(z){if(re&&(z=H1[z]),Te!==z){switch(z){case Kh:n.depthFunc(n.NEVER);break;case Jh:n.depthFunc(n.ALWAYS);break;case Zh:n.depthFunc(n.LESS);break;case Va:n.depthFunc(n.LEQUAL);break;case Qh:n.depthFunc(n.EQUAL);break;case jh:n.depthFunc(n.GEQUAL);break;case ed:n.depthFunc(n.GREATER);break;case td:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Te=z}},setLocked:function(z){F=z},setClear:function(z){Me!==z&&(Me=z,re&&(z=1-z),n.clearDepth(z))},reset:function(){F=!1,ee=null,Te=null,Me=null,re=!1}}}function r(){let F=!1,re=null,ee=null,Te=null,Me=null,z=null,Z=null,he=null,Y=null;return{setTest:function(_e){F||(_e?ce(n.STENCIL_TEST):ve(n.STENCIL_TEST))},setMask:function(_e){re!==_e&&!F&&(n.stencilMask(_e),re=_e)},setFunc:function(_e,ze,Se){(ee!==_e||Te!==ze||Me!==Se)&&(n.stencilFunc(_e,ze,Se),ee=_e,Te=ze,Me=Se)},setOp:function(_e,ze,Se){(z!==_e||Z!==ze||he!==Se)&&(n.stencilOp(_e,ze,Se),z=_e,Z=ze,he=Se)},setLocked:function(_e){F=_e},setClear:function(_e){Y!==_e&&(n.clearStencil(_e),Y=_e)},reset:function(){F=!1,re=null,ee=null,Te=null,Me=null,z=null,Z=null,he=null,Y=null}}}const s=new t,o=new i,a=new r;let l={};const u=new WeakMap;let c={},f={},d={},p=new WeakMap,g=[],_=null,m=!1,h=null,v=null,y=null,S=null,T=null,E=null,x=null,M=new qe(0,0,0),N=0,P=!1,R=null,I=null,C=null,b=null,D=null;const B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,G=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=G>=1):H.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=G>=2);let O=null,X={};const fe=n.getParameter(n.SCISSOR_BOX),Pe=n.getParameter(n.VIEWPORT),K=new Pt().fromArray(fe),me=new Pt().fromArray(Pe);function se(F,re,ee,Te){const Me=new Uint8Array(4),z=n.createTexture();n.bindTexture(F,z),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Z=0;Z<ee;Z++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,Te,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(re+Z,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return z}const ue={};ue[n.TEXTURE_2D]=se(n.TEXTURE_2D,n.TEXTURE_2D,1),ue[n.TEXTURE_CUBE_MAP]=se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[n.TEXTURE_2D_ARRAY]=se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ue[n.TEXTURE_3D]=se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(n.DEPTH_TEST),o.setFunc(Va),te(!1),de(L0),ce(n.CULL_FACE),Q(cs);function ce(F){c[F]!==!0&&(n.enable(F),c[F]=!0)}function ve(F){c[F]!==!1&&(n.disable(F),c[F]=!1)}function ke(F,re){return d[F]!==re?(n.bindFramebuffer(F,re),d[F]=re,F===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=re),F===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=re),!0):!1}function Le(F,re){let ee=g,Te=!1;if(F){ee=p.get(re),ee===void 0&&(ee=[],p.set(re,ee));const Me=F.textures;if(ee.length!==Me.length||ee[0]!==n.COLOR_ATTACHMENT0){for(let z=0,Z=Me.length;z<Z;z++)ee[z]=n.COLOR_ATTACHMENT0+z;ee.length=Me.length,Te=!0}}else ee[0]!==n.BACK&&(ee[0]=n.BACK,Te=!0);Te&&n.drawBuffers(ee)}function Ve(F){return _!==F?(n.useProgram(F),_=F,!0):!1}const We={[Hs]:n.FUNC_ADD,[u1]:n.FUNC_SUBTRACT,[c1]:n.FUNC_REVERSE_SUBTRACT};We[f1]=n.MIN,We[h1]=n.MAX;const oe={[d1]:n.ZERO,[p1]:n.ONE,[m1]:n.SRC_COLOR,[Tx]:n.SRC_ALPHA,[S1]:n.SRC_ALPHA_SATURATE,[x1]:n.DST_COLOR,[v1]:n.DST_ALPHA,[g1]:n.ONE_MINUS_SRC_COLOR,[Ax]:n.ONE_MINUS_SRC_ALPHA,[y1]:n.ONE_MINUS_DST_COLOR,[_1]:n.ONE_MINUS_DST_ALPHA,[M1]:n.CONSTANT_COLOR,[w1]:n.ONE_MINUS_CONSTANT_COLOR,[E1]:n.CONSTANT_ALPHA,[T1]:n.ONE_MINUS_CONSTANT_ALPHA};function Q(F,re,ee,Te,Me,z,Z,he,Y,_e){if(F===cs){m===!0&&(ve(n.BLEND),m=!1);return}if(m===!1&&(ce(n.BLEND),m=!0),F!==l1){if(F!==h||_e!==P){if((v!==Hs||T!==Hs)&&(n.blendEquation(n.FUNC_ADD),v=Hs,T=Hs),_e)switch(F){case ya:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cr:n.blendFunc(n.ONE,n.ONE);break;case I0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case N0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:mt("WebGLState: Invalid blending: ",F);break}else switch(F){case ya:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case I0:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case N0:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",F);break}y=null,S=null,E=null,x=null,M.set(0,0,0),N=0,h=F,P=_e}return}Me=Me||re,z=z||ee,Z=Z||Te,(re!==v||Me!==T)&&(n.blendEquationSeparate(We[re],We[Me]),v=re,T=Me),(ee!==y||Te!==S||z!==E||Z!==x)&&(n.blendFuncSeparate(oe[ee],oe[Te],oe[z],oe[Z]),y=ee,S=Te,E=z,x=Z),(he.equals(M)===!1||Y!==N)&&(n.blendColor(he.r,he.g,he.b,Y),M.copy(he),N=Y),h=F,P=!1}function ne(F,re){F.side===ai?ve(n.CULL_FACE):ce(n.CULL_FACE);let ee=F.side===Cn;re&&(ee=!ee),te(ee),F.blending===ya&&F.transparent===!1?Q(cs):Q(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);const Te=F.stencilWrite;a.setTest(Te),Te&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ce(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ce(n.SAMPLE_ALPHA_TO_COVERAGE):ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function te(F){R!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),R=F)}function de(F){F!==o1?(ce(n.CULL_FACE),F!==I&&(F===L0?n.cullFace(n.BACK):F===a1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ve(n.CULL_FACE),I=F}function Ue(F){F!==C&&(k&&n.lineWidth(F),C=F)}function Ce(F,re,ee){F?(ce(n.POLYGON_OFFSET_FILL),(b!==re||D!==ee)&&(b=re,D=ee,o.getReversed()&&(re=-re,ee=-ee),n.polygonOffset(re,ee))):ve(n.POLYGON_OFFSET_FILL)}function Ye(F){F?ce(n.SCISSOR_TEST):ve(n.SCISSOR_TEST)}function Ke(F){F===void 0&&(F=n.TEXTURE0+B-1),O!==F&&(n.activeTexture(F),O=F)}function et(F,re,ee){ee===void 0&&(O===null?ee=n.TEXTURE0+B-1:ee=O);let Te=X[ee];Te===void 0&&(Te={type:void 0,texture:void 0},X[ee]=Te),(Te.type!==F||Te.texture!==re)&&(O!==ee&&(n.activeTexture(ee),O=ee),n.bindTexture(F,re||ue[F]),Te.type=F,Te.texture=re)}function V(){const F=X[O];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ct(){try{n.compressedTexImage2D(...arguments)}catch(F){mt("WebGLState:",F)}}function $e(){try{n.compressedTexImage3D(...arguments)}catch(F){mt("WebGLState:",F)}}function pt(){try{n.texSubImage2D(...arguments)}catch(F){mt("WebGLState:",F)}}function Ae(){try{n.texSubImage3D(...arguments)}catch(F){mt("WebGLState:",F)}}function _t(){try{n.compressedTexSubImage2D(...arguments)}catch(F){mt("WebGLState:",F)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(F){mt("WebGLState:",F)}}function Je(){try{n.texStorage2D(...arguments)}catch(F){mt("WebGLState:",F)}}function L(){try{n.texStorage3D(...arguments)}catch(F){mt("WebGLState:",F)}}function w(){try{n.texImage2D(...arguments)}catch(F){mt("WebGLState:",F)}}function q(){try{n.texImage3D(...arguments)}catch(F){mt("WebGLState:",F)}}function pe(F){return f[F]!==void 0?f[F]:n.getParameter(F)}function le(F,re){f[F]!==re&&(n.pixelStorei(F,re),f[F]=re)}function we(F){K.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),K.copy(F))}function Ee(F){me.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),me.copy(F))}function ie(F,re){let ee=u.get(re);ee===void 0&&(ee=new WeakMap,u.set(re,ee));let Te=ee.get(F);Te===void 0&&(Te=n.getUniformBlockIndex(re,F.name),n.uniformBlockBinding(re,Te,Te),ee.set(F,Te))}function ae(F,re,ee){const Me=u.get(re).get(F);l[Me]!==ee&&(n.bindBufferBase(n.UNIFORM_BUFFER,Me,ee),l[Me]=ee)}function ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},f={},O=null,X={},d={},l={},p=new WeakMap,g=[],_=null,m=!1,h=null,v=null,y=null,S=null,T=null,E=null,x=null,M=new qe(0,0,0),N=0,P=!1,R=null,I=null,C=null,b=null,D=null,K.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ce,disable:ve,bindFramebuffer:ke,drawBuffers:Le,useProgram:Ve,setBlending:Q,setMaterial:ne,setFlipSided:te,setCullFace:de,setLineWidth:Ue,setPolygonOffset:Ce,setScissorTest:Ye,activeTexture:Ke,bindTexture:et,unbindTexture:V,compressedTexImage2D:ct,compressedTexImage3D:$e,texImage2D:w,texImage3D:q,pixelStorei:le,getParameter:pe,updateUBOMapping:ie,uniformBlockBinding:ae,texStorage2D:Je,texStorage3D:L,texSubImage2D:pt,texSubImage3D:Ae,compressedTexSubImage2D:_t,compressedTexSubImage3D:Fe,scissor:we,viewport:Ee,reset:ye}}function jb(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ge,c=new WeakMap,f=new Set;let d;const p=new WeakMap,g=new Set,_=new FinalizationRegistry(L=>g.delete(L));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(L,w){return m?new OffscreenCanvas(L,w):hc("canvas")}function v(L,w,q){let pe=1;const le=Je(L);if((le.width>q||le.height>q)&&(pe=q/Math.max(le.width,le.height)),pe<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const we=Math.floor(pe*le.width),Ee=Math.floor(pe*le.height);d===void 0&&(d=h(we,Ee));const ie=w?h(we,Ee):d;return ie.width=we,ie.height=Ee,ie.getContext("2d").drawImage(L,0,0,we,Ee),Ze("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+we+"x"+Ee+")."),ie}else return"data"in L&&Ze("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),L;return L}function y(L){return L.generateMipmaps}function S(L){n.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(L,w,q,pe,le,we=!1){if(L!==null){if(n[L]!==void 0)return n[L];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ee;pe&&(Ee=e.get("EXT_texture_norm16"),Ee||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=w;if(w===n.RED&&(q===n.FLOAT&&(ie=n.R32F),q===n.HALF_FLOAT&&(ie=n.R16F),q===n.UNSIGNED_BYTE&&(ie=n.R8),q===n.UNSIGNED_SHORT&&Ee&&(ie=Ee.R16_EXT),q===n.SHORT&&Ee&&(ie=Ee.R16_SNORM_EXT)),w===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(ie=n.R8UI),q===n.UNSIGNED_SHORT&&(ie=n.R16UI),q===n.UNSIGNED_INT&&(ie=n.R32UI),q===n.BYTE&&(ie=n.R8I),q===n.SHORT&&(ie=n.R16I),q===n.INT&&(ie=n.R32I)),w===n.RG&&(q===n.FLOAT&&(ie=n.RG32F),q===n.HALF_FLOAT&&(ie=n.RG16F),q===n.UNSIGNED_BYTE&&(ie=n.RG8),q===n.UNSIGNED_SHORT&&Ee&&(ie=Ee.RG16_EXT),q===n.SHORT&&Ee&&(ie=Ee.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(ie=n.RG8UI),q===n.UNSIGNED_SHORT&&(ie=n.RG16UI),q===n.UNSIGNED_INT&&(ie=n.RG32UI),q===n.BYTE&&(ie=n.RG8I),q===n.SHORT&&(ie=n.RG16I),q===n.INT&&(ie=n.RG32I)),w===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),q===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),q===n.UNSIGNED_INT&&(ie=n.RGB32UI),q===n.BYTE&&(ie=n.RGB8I),q===n.SHORT&&(ie=n.RGB16I),q===n.INT&&(ie=n.RGB32I)),w===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),q===n.UNSIGNED_INT&&(ie=n.RGBA32UI),q===n.BYTE&&(ie=n.RGBA8I),q===n.SHORT&&(ie=n.RGBA16I),q===n.INT&&(ie=n.RGBA32I)),w===n.RGB&&(q===n.UNSIGNED_SHORT&&Ee&&(ie=Ee.RGB16_EXT),q===n.SHORT&&Ee&&(ie=Ee.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),w===n.RGBA){const ae=we?fc:lt.getTransfer(le);q===n.FLOAT&&(ie=n.RGBA32F),q===n.HALF_FLOAT&&(ie=n.RGBA16F),q===n.UNSIGNED_BYTE&&(ie=ae===vt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&Ee&&(ie=Ee.RGBA16_EXT),q===n.SHORT&&Ee&&(ie=Ee.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function x(L,w){let q;return L?w===null||w===Hi||w===_o?q=n.DEPTH24_STENCIL8:w===Fi?q=n.DEPTH32F_STENCIL8:w===Ya&&(q=n.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Hi||w===_o?q=n.DEPTH_COMPONENT24:w===Fi?q=n.DEPTH_COMPONENT32F:w===Ya&&(q=n.DEPTH_COMPONENT16),q}function M(L,w){return y(L)===!0||L.isFramebufferTexture&&L.minFilter!==on&&L.minFilter!==zn?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function N(L){const w=new WeakRef(L);i.get(L).__ref=w,g.add(w),_.register(L,w,w)}function P(L){const w=i.get(L).__ref;w!==void 0&&(g.delete(w),_.unregister(w))}function R(L){C(L.target)}function I(L){b(L.target)}function C(L){L.removeEventListener("dispose",R),P(L),B(L),L.isVideoTexture&&c.delete(L),L.isHTMLTexture&&f.delete(L)}function b(L){L.removeEventListener("dispose",I),P(L),G(L)}function D(){for(const L of g){const w=L.deref();w!==void 0&&(w.isRenderTarget===!0?b(w):C(w))}g.clear(),f.clear()}function B(L){const w=i.get(L);if(w.__webglInit===void 0)return;const q=L.source,pe=p.get(q);if(pe){const le=pe[w.__cacheKey];le.usedTimes--,le.usedTimes===0&&k(L),Object.keys(pe).length===0&&p.delete(q)}i.remove(L)}function k(L){const w=i.get(L);n.deleteTexture(w.__webglTexture);const q=L.source,pe=p.get(q);delete pe[w.__cacheKey],o.memory.textures--}function G(L){const w=i.get(L);w.__depthDisposeCallback&&w.__depthDisposeCallback();const q=L.depthTexture;if(q&&q.renderTarget===L&&C(q),L.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(w.__webglFramebuffer[le]))for(let we=0;we<w.__webglFramebuffer[le].length;we++)n.deleteFramebuffer(w.__webglFramebuffer[le][we]);else n.deleteFramebuffer(w.__webglFramebuffer[le]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[le])}else{if(Array.isArray(w.__webglFramebuffer))for(let le=0;le<w.__webglFramebuffer.length;le++)n.deleteFramebuffer(w.__webglFramebuffer[le]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let le=0;le<w.__webglColorRenderbuffer.length;le++)w.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[le]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const pe=L.textures;for(let le=0,we=pe.length;le<we;le++){const Ee=i.get(pe[le]);Ee.__webglTexture&&(n.deleteTexture(Ee.__webglTexture),o.memory.textures--),i.remove(pe[le])}i.remove(L)}let H=0;function O(){H=0}function X(){return H}function fe(L){H=L}function Pe(){const L=H;return L>=r.maxTextures&&Ze("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),H+=1,L}function K(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.mipmapsAutoUpdate),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function me(L,w){const q=i.get(L);if(L.isVideoTexture&&_t(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){const pe=L.image;if(pe===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{ne(q,L,w);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+w)}function se(L,w){const q=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){ne(q,L,w);return}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+w)}function ue(L,w){const q=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){ne(q,L,w);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+w)}function ce(L,w){const q=i.get(L);if(L.version>0&&q.__version!==L.version){te(q,L,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+w)}const ve={[Xa]:n.REPEAT,[nr]:n.CLAMP_TO_EDGE,[nd]:n.MIRRORED_REPEAT},ke={[on]:n.NEAREST,[R1]:n.NEAREST_MIPMAP_NEAREST,[Il]:n.NEAREST_MIPMAP_LINEAR,[zn]:n.LINEAR,[_f]:n.LINEAR_MIPMAP_NEAREST,[Nr]:n.LINEAR_MIPMAP_LINEAR},Le={[I1]:n.NEVER,[Ox]:n.ALWAYS,[N1]:n.LESS,[Ux]:n.LEQUAL,[D1]:n.EQUAL,[Fx]:n.GEQUAL,[U1]:n.GREATER,[F1]:n.NOTEQUAL};function Ve(L,w){if(w.type===Fi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===zn||w.magFilter===_f||w.magFilter===Il||w.magFilter===Nr||w.minFilter===zn||w.minFilter===_f||w.minFilter===Il||w.minFilter===Nr)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,ve[w.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,ve[w.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,ve[w.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,ke[w.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,ke[w.minFilter]),w.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Le[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===on||w.minFilter!==Il&&w.minFilter!==Nr||w.type===Fi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function We(L,w){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",R),N(w));const pe=w.source;let le=p.get(pe);le===void 0&&(le={},p.set(pe,le));const we=K(w);if(we!==L.__cacheKey){le[we]===void 0&&(le[we]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),le[we].usedTimes++;const Ee=le[L.__cacheKey];Ee!==void 0&&(le[L.__cacheKey].usedTimes--,Ee.usedTimes===0&&k(w)),L.__cacheKey=we,L.__webglTexture=le[we].texture}return q}function oe(L,w,q){return Math.floor(Math.floor(L/q)/w)}function Q(L,w,q,pe){const we=L.updateRanges;if(we.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,q,pe,w.data);else{we.sort((F,re)=>F.start-re.start);let Ee=0;for(let F=1;F<we.length;F++){const re=we[Ee],ee=we[F],Te=re.start+re.count,Me=oe(ee.start,w.width,4),z=oe(re.start,w.width,4);ee.start<=Te+1&&Me===z&&oe(ee.start+ee.count-1,w.width,4)===Me?re.count=Math.max(re.count,ee.start+ee.count-re.start):(++Ee,we[Ee]=ee)}we.length=Ee+1;const ie=t.getParameter(n.UNPACK_ROW_LENGTH),ae=t.getParameter(n.UNPACK_SKIP_PIXELS),ye=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let F=0,re=we.length;F<re;F++){const ee=we[F],Te=Math.floor(ee.start/4),Me=Math.ceil(ee.count/4),z=Te%w.width,Z=Math.floor(Te/w.width),he=Me,Y=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,z),t.pixelStorei(n.UNPACK_SKIP_ROWS,Z),t.texSubImage2D(n.TEXTURE_2D,0,z,Z,he,Y,q,pe,w.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ie),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,ye)}}function ne(L,w,q){let pe=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(pe=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(pe=n.TEXTURE_3D);const le=We(L,w),we=w.source;t.bindTexture(pe,L.__webglTexture,n.TEXTURE0+q);const Ee=i.get(we);if(we.version!==Ee.__version||le===!0){if(t.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const Y=lt.getPrimaries(lt.workingColorSpace),_e=w.colorSpace===Pr?null:lt.getPrimaries(w.colorSpace),ze=w.colorSpace===Pr||Y===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let ae=v(w.image,!1,r.maxTextureSize);ae=Fe(w,ae);const ye=s.convert(w.format,w.colorSpace),F=s.convert(w.type);let re=E(w.internalFormat,ye,F,w.normalized,w.colorSpace,w.isVideoTexture);Ve(pe,w);let ee;const Te=w.mipmaps,Me=w.isVideoTexture!==!0,z=Ee.__version===void 0||le===!0,Z=we.dataReady,he=M(w,ae);if(w.isDepthTexture)re=x(w.format===Dr,w.type),z&&(Me?t.texStorage2D(n.TEXTURE_2D,1,re,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,re,ae.width,ae.height,0,ye,F,null));else if(w.isDataTexture)if(Te.length>0){Me&&z&&t.texStorage2D(n.TEXTURE_2D,he,re,Te[0].width,Te[0].height);for(let Y=0,_e=Te.length;Y<_e;Y++)ee=Te[Y],Me?Z&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,ee.width,ee.height,ye,F,ee.data):t.texImage2D(n.TEXTURE_2D,Y,re,ee.width,ee.height,0,ye,F,ee.data);w.generateMipmaps=!1}else Me?(z&&t.texStorage2D(n.TEXTURE_2D,he,re,ae.width,ae.height),Z&&Q(w,ae,ye,F)):t.texImage2D(n.TEXTURE_2D,0,re,ae.width,ae.height,0,ye,F,ae.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Me&&z&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,re,Te[0].width,Te[0].height,ae.depth);for(let Y=0,_e=Te.length;Y<_e;Y++)if(ee=Te[Y],w.format!==Oi)if(ye!==null)if(Me){if(Z)if(w.layerUpdates.size>0){const ze=mg(ee.width,ee.height,w.format,w.type);for(const Se of w.layerUpdates){const tt=ee.data.subarray(Se*ze/ee.data.BYTES_PER_ELEMENT,(Se+1)*ze/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,Se,ee.width,ee.height,1,ye,tt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,ee.width,ee.height,ae.depth,ye,ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,re,ee.width,ee.height,ae.depth,0,ee.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?Z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,ee.width,ee.height,ae.depth,ye,F,ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Y,re,ee.width,ee.height,ae.depth,0,ye,F,ee.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Me&&z&&t.texStorage2D(n.TEXTURE_2D,he,re,Te[0].width,Te[0].height);for(let Y=0,_e=Te.length;Y<_e;Y++)ee=Te[Y],w.format!==Oi?ye!==null?Me?Z&&t.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,ee.width,ee.height,ye,ee.data):t.compressedTexImage2D(n.TEXTURE_2D,Y,re,ee.width,ee.height,0,ee.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?Z&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,ee.width,ee.height,ye,F,ee.data):t.texImage2D(n.TEXTURE_2D,Y,re,ee.width,ee.height,0,ye,F,ee.data)}else if(w.isDataArrayTexture)if(Me){if(z&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,re,ae.width,ae.height,ae.depth),Z)if(w.layerUpdates.size>0){const Y=mg(ae.width,ae.height,w.format,w.type);for(const _e of w.layerUpdates){const ze=ae.data.subarray(_e*Y/ae.data.BYTES_PER_ELEMENT,(_e+1)*Y/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_e,ae.width,ae.height,1,ye,F,ze)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ye,F,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,re,ae.width,ae.height,ae.depth,0,ye,F,ae.data);else if(w.isData3DTexture)Me?(z&&t.texStorage3D(n.TEXTURE_3D,he,re,ae.width,ae.height,ae.depth),Z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ye,F,ae.data)):t.texImage3D(n.TEXTURE_3D,0,re,ae.width,ae.height,ae.depth,0,ye,F,ae.data);else if(w.isFramebufferTexture){if(z)if(Me)t.texStorage2D(n.TEXTURE_2D,he,re,ae.width,ae.height);else{let Y=ae.width,_e=ae.height;for(let ze=0;ze<he;ze++)t.texImage2D(n.TEXTURE_2D,ze,re,Y,_e,0,ye,F,null),Y>>=1,_e>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){const Y=n.canvas;if(Y.hasAttribute("layoutsubtree")||Y.setAttribute("layoutsubtree","true"),ae.parentNode!==Y){Y.appendChild(ae),f.add(w),Y.onpaint=_e=>{const ze=_e.changedElements;for(const Se of f)ze.includes(Se.image)&&(Se.needsUpdate=!0)},Y.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ae);else{const ze=n.RGBA,Se=n.RGBA,tt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ze,Se,tt,ae)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Te.length>0){if(Me&&z){const Y=Je(Te[0]);t.texStorage2D(n.TEXTURE_2D,he,re,Y.width,Y.height)}for(let Y=0,_e=Te.length;Y<_e;Y++)ee=Te[Y],Me?Z&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,ye,F,ee):t.texImage2D(n.TEXTURE_2D,Y,re,ye,F,ee);w.generateMipmaps=!1}else if(Me){if(z){const Y=Je(ae);t.texStorage2D(n.TEXTURE_2D,he,re,Y.width,Y.height)}Z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,F,ae)}else t.texImage2D(n.TEXTURE_2D,0,re,ye,F,ae);y(w)&&w.mipmapsAutoUpdate===!0&&S(pe),Ee.__version=we.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function te(L,w,q){if(w.image.length!==6)return;const pe=We(L,w),le=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+q);const we=i.get(le);if(le.version!==we.__version||pe===!0){t.activeTexture(n.TEXTURE0+q);const Ee=lt.getPrimaries(lt.workingColorSpace),ie=w.colorSpace===Pr?null:lt.getPrimaries(w.colorSpace),ae=w.colorSpace===Pr||Ee===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);const ye=w.isCompressedTexture||w.image[0].isCompressedTexture,F=w.image[0]&&w.image[0].isDataTexture,re=[];for(let Se=0;Se<6;Se++)!ye&&!F?re[Se]=v(w.image[Se],!0,r.maxCubemapSize):re[Se]=F?w.image[Se].image:w.image[Se],re[Se]=Fe(w,re[Se]);const ee=re[0],Te=s.convert(w.format,w.colorSpace),Me=s.convert(w.type);let z=E(w.internalFormat,Te,Me,w.normalized,w.colorSpace);const Z=w.isVideoTexture!==!0,he=we.__version===void 0||pe===!0,Y=le.dataReady;let _e=M(w,ee);Ve(n.TEXTURE_CUBE_MAP,w);let ze;if(w.isDepthTexture){if(z=x(w.format===Dr,w.type),he)if(Z)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,z,ee.width,ee.height);else for(let Se=0;Se<6;Se++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,z,ee.width,ee.height,0,Te,Me,null)}else if(ye){Z&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,z,ee.width,ee.height);for(let Se=0;Se<6;Se++){ze=re[Se].mipmaps;for(let tt=0;tt<ze.length;tt++){const St=ze[tt];w.format!==Oi?Te!==null?Z?Y&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,tt,0,0,St.width,St.height,Te,St.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,tt,z,St.width,St.height,0,St.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,tt,0,0,St.width,St.height,Te,Me,St.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,tt,z,St.width,St.height,0,Te,Me,St.data)}}}else{if(ze=w.mipmaps,Z&&he){ze.length>0&&_e++;const Se=Je(re[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,z,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(F){Z?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,re[Se].width,re[Se].height,Te,Me,re[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,z,re[Se].width,re[Se].height,0,Te,Me,re[Se].data);for(let tt=0;tt<ze.length;tt++){const bt=ze[tt].image[Se].image;Z?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,tt+1,0,0,bt.width,bt.height,Te,Me,bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,tt+1,z,bt.width,bt.height,0,Te,Me,bt.data)}}else{Z?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,Te,Me,re[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,z,Te,Me,re[Se]);for(let tt=0;tt<ze.length;tt++){const St=ze[tt];Z?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,tt+1,0,0,Te,Me,St.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,tt+1,z,Te,Me,St.image[Se])}}}y(w)&&w.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),we.__version=le.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function de(L,w,q,pe,le,we){const Ee=s.convert(q.format,q.colorSpace),ie=s.convert(q.type),ae=E(q.internalFormat,Ee,ie,q.normalized,q.colorSpace),ye=i.get(w),F=i.get(q);if(F.__renderTarget=w,!ye.__hasExternalTextures){const re=Math.max(1,w.width>>we),ee=Math.max(1,w.height>>we);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,we,ae,re,ee,w.depth,0,Ee,ie,null):t.texImage2D(le,we,ae,re,ee,0,Ee,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),Ae(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,le,F.__webglTexture,0,pt(w)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pe,le,F.__webglTexture,we),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ue(L,w,q){if(n.bindRenderbuffer(n.RENDERBUFFER,L),w.depthBuffer){const pe=w.depthTexture,le=pe&&pe.isDepthTexture?pe.type:null,we=x(w.stencilBuffer,le),Ee=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ae(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt(w),we,w.width,w.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt(w),we,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,we,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ee,n.RENDERBUFFER,L)}else{const pe=w.textures;for(let le=0;le<pe.length;le++){const we=pe[le],Ee=s.convert(we.format,we.colorSpace),ie=s.convert(we.type),ae=E(we.internalFormat,Ee,ie,we.normalized,we.colorSpace);Ae(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt(w),ae,w.width,w.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt(w),ae,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ae,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(L,w,q){const pe=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const le=i.get(w.depthTexture);le.__renderTarget=w;const we=pe?w.depthTexture.image[0]:w.depthTexture.image;(!le.__webglTexture||we.width!==w.width||we.height!==w.height)&&(we.width=w.width,we.height=w.height,w.depthTexture.needsUpdate=!0),pe?ce(w.depthTexture,0):me(w.depthTexture,0);const Ee=le.__webglTexture,ie=pt(w),ae=pe?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,ye=w.depthTexture.format===Dr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Xr)Ae(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,ae,Ee,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,ye,ae,Ee,0);else if(w.depthTexture.format===Dr)Ae(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,ae,Ee,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,ye,ae,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(L){const w=i.get(L),q=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){const pe=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),pe){const le=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,pe.removeEventListener("dispose",le)};pe.addEventListener("dispose",le),w.__depthDisposeCallback=le}w.__boundDepthTexture=pe}if(L.depthTexture&&!w.__autoAllocateDepthBuffer)if(q)for(let pe=0;pe<6;pe++)Ce(w.__webglFramebuffer[pe],L,pe);else L.texture.mipmaps.length>0?Ce(w.__webglFramebuffer[0],L,0):Ce(w.__webglFramebuffer,L,0);else if(q){w.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[pe]),w.__webglDepthbuffer[pe]===void 0)w.__webglDepthbuffer[pe]=n.createRenderbuffer(),Ue(w.__webglDepthbuffer[pe],L,!1);else{const le=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=w.__webglDepthbuffer[pe];n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,we)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Ue(w.__webglDepthbuffer,L,!1);else{const le=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,we)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ke(L,w,q){const pe=i.get(L);w!==void 0&&de(pe.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Ye(L)}function et(L){const w=L.texture,q=i.get(L),pe=i.get(w);L.addEventListener("dispose",I),N(L);const le=L.textures,we=L.isWebGLCubeRenderTarget===!0,Ee=le.length>1;if(Ee||(pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture()),pe.__version=w.version,o.memory.textures++),we){q.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(w.mipmaps.length>0){q.__webglFramebuffer[ie]=[];for(let ae=0;ae<w.mipmaps.length;ae++)q.__webglFramebuffer[ie][ae]=n.createFramebuffer()}else q.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(w.mipmaps.length>0){q.__webglFramebuffer=[];for(let ie=0;ie<w.mipmaps.length;ie++)q.__webglFramebuffer[ie]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Ee)for(let ie=0,ae=le.length;ie<ae;ie++){const ye=i.get(le[ie]);ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&Ae(L)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ie=0;ie<le.length;ie++){const ae=le[ie];q.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[ie]);const ye=s.convert(ae.format,ae.colorSpace),F=s.convert(ae.type),re=E(ae.internalFormat,ye,F,ae.normalized,ae.colorSpace,L.isXRRenderTarget===!0),ee=pt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,re,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,q.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Ue(q.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(we){t.bindTexture(n.TEXTURE_CUBE_MAP,pe.__webglTexture),Ve(n.TEXTURE_CUBE_MAP,w);for(let ie=0;ie<6;ie++)if(w.mipmaps.length>0)for(let ae=0;ae<w.mipmaps.length;ae++)de(q.__webglFramebuffer[ie][ae],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ae);else de(q.__webglFramebuffer[ie],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);y(w)?S(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let ie=0,ae=le.length;ie<ae;ie++){const ye=le[ie],F=i.get(ye);let re=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(re=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,F.__webglTexture),Ve(re,ye),de(q.__webglFramebuffer,L,ye,n.COLOR_ATTACHMENT0+ie,re,0),y(ye)&&S(re)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ie=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,pe.__webglTexture),Ve(ie,w),w.mipmaps.length>0)for(let ae=0;ae<w.mipmaps.length;ae++)de(q.__webglFramebuffer[ae],L,w,n.COLOR_ATTACHMENT0,ie,ae);else de(q.__webglFramebuffer,L,w,n.COLOR_ATTACHMENT0,ie,0);y(w)?S(ie):w.mipmaps.length>0&&n.texParameteri(ie,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Ye(L)}function V(L){const w=L.textures;for(let q=0,pe=w.length;q<pe;q++){const le=w[q];if(y(le)&&le.mipmapsAutoUpdate===!0){const we=T(L),Ee=i.get(le).__webglTexture;t.bindTexture(we,Ee),S(we),t.unbindTexture()}}}const ct=[];function $e(L){if(L.samples>0){if(Ae(L)===!1){const w=L.textures,q=L.width,pe=L.height;let le=n.COLOR_BUFFER_BIT;const we=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=i.get(L),ie=w.length>1;if(ie)for(let ye=0;ye<w.length;ye++)t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let ye=0;ye<w.length;ye++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[ye]);const F=i.get(w[ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,F,0)}n.blitFramebuffer(0,0,q,pe,0,0,q,pe,le,n.NEAREST),l===!0&&(ct.length=0,ct.push(n.COLOR_ATTACHMENT0+ye),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&ct.push(we),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ct))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let ye=0;ye<w.length;ye++){t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[ye]);const F=i.get(w[ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,F,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){const w=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function pt(L){return Math.min(r.maxSamples,L.samples)}function Ae(L){const w=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function _t(L){const w=o.render.frame;c.get(L)!==w&&(c.set(L,w),L.update())}function Fe(L,w){const q=L.colorSpace,pe=L.format,le=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==cc&&q!==Pr&&(lt.getTransfer(q)===vt?(pe!==Oi||le!==$n)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",q)),w}function Je(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=Pe,this.resetTextureUnits=O,this.getTextureUnits=X,this.setTextureUnits=fe,this.setTexture2D=me,this.setTexture2DArray=se,this.setTexture3D=ue,this.setTextureCube=ce,this.rebindTextures=Ke,this.setupRenderTarget=et,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=de,this.useMultisampledRTT=Ae,this.dispose=D}function eR(n,e){function t(i,r=Pr){let s;const o=lt.getTransfer(r);if(i===$n)return n.UNSIGNED_BYTE;if(i===qp)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$p)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Px)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Lx)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Rx)return n.BYTE;if(i===Cx)return n.SHORT;if(i===Ya)return n.UNSIGNED_SHORT;if(i===Yp)return n.INT;if(i===Hi)return n.UNSIGNED_INT;if(i===Fi)return n.FLOAT;if(i===Pn)return n.HALF_FLOAT;if(i===Ix)return n.ALPHA;if(i===Nx)return n.RGB;if(i===Oi)return n.RGBA;if(i===Xr)return n.DEPTH_COMPONENT;if(i===Dr)return n.DEPTH_STENCIL;if(i===Dx)return n.RED;if(i===Kp)return n.RED_INTEGER;if(i===vs)return n.RG;if(i===Jp)return n.RG_INTEGER;if(i===Zp)return n.RGBA_INTEGER;if(i===Pu||i===Lu||i===Iu||i===Nu)if(o===vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Pu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Lu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Iu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Nu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Pu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Lu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Iu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Nu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===id||i===rd||i===sd||i===od)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===id)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===od)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ad||i===ld||i===ud||i===cd||i===fd||i===lc||i===hd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ad||i===ld)return o===vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ud)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===cd)return s.COMPRESSED_R11_EAC;if(i===fd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===lc)return s.COMPRESSED_RG11_EAC;if(i===hd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===dd||i===pd||i===md||i===gd||i===vd||i===_d||i===xd||i===yd||i===Sd||i===Md||i===wd||i===Ed||i===Td||i===Ad)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===dd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===md)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_d)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Md)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wd)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ed)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Td)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ad)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bd||i===Rd||i===Cd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===bd)return o===vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pd||i===Ld||i===uc||i===Id)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Pd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ld)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Id)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_o?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const tR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nR=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class iR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Zx(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new an({vertexShader:tR,fragmentShader:nR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new hi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class rR extends ws{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,f=null,d=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",m=new iR,h={},v=t.getContextAttributes();let y=null,S=null;const T=[],E=[],x=new ge;let M=null,N=null;const P=new On;P.viewport=new Pt;const R=new On;R.viewport=new Pt;const I=[P,R],C=new pE;let b=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let me=T[K];return me===void 0&&(me=new Tf,T[K]=me),me.getTargetRaySpace()},this.getControllerGrip=function(K){let me=T[K];return me===void 0&&(me=new Tf,T[K]=me),me.getGripSpace()},this.getHand=function(K){let me=T[K];return me===void 0&&(me=new Tf,T[K]=me),me.getHandSpace()};function B(K){const me=E.indexOf(K.inputSource);if(me===-1)return;const se=T[me];se!==void 0&&(se.update(K.inputSource,K.frame,u||o),se.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",G);for(let K=0;K<T.length;K++){const me=E[K];me!==null&&(E[K]=null,T[K].disconnect(me))}b=null,D=null,m.reset();for(const K in h)delete h[K];if(e.setRenderTarget(y),p=null,d=null,f=null,r=null,S=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),N!==null){const K=N.camera;K.fov=N.fov,K.zoom=N.zoom,K.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(K){u=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",k),r.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,ue=null,ce=null;v.depth&&(ce=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=v.stencil?Dr:Xr,ue=v.stencil?_o:Hi);const ve={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(ve),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Ln(d.textureWidth,d.textureHeight,{format:Oi,type:$n,depthTexture:new So(d.textureWidth,d.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Ln(p.framebufferWidth,p.framebufferHeight,{format:Oi,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),Pe.setContext(r),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(K){for(let me=0;me<K.removed.length;me++){const se=K.removed[me],ue=E.indexOf(se);ue>=0&&(E[ue]=null,T[ue].disconnect(se))}for(let me=0;me<K.added.length;me++){const se=K.added[me];let ue=E.indexOf(se);if(ue===-1){for(let ve=0;ve<T.length;ve++)if(ve>=E.length){E.push(se),ue=ve;break}else if(E[ve]===null){E[ve]=se,ue=ve;break}if(ue===-1)break}const ce=T[ue];ce&&ce.connect(se)}}function H(K,me){me===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(me.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let me=K.near,se=K.far;m.texture!==null&&(m.depthNear>0&&(me=m.depthNear),m.depthFar>0&&(se=m.depthFar)),C.near=R.near=P.near=me,C.far=R.far=P.far=se,(b!==C.near||D!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),b=C.near,D=C.far),C.layers.mask=K.layers.mask|6,P.layers.mask=C.layers.mask&-5,R.layers.mask=C.layers.mask&-3;const ue=K.parent,ce=C.cameras;H(C,ue);for(let ve=0;ve<ce.length;ve++)H(ce[ve],ue);C.projectionMatrix.copy(P.projectionMatrix),C.projectionMatrixInverse.copy(P.projectionMatrixInverse),N===null&&K.isPerspectiveCamera&&(N={camera:K,fov:K.fov,zoom:K.zoom}),O(K,C,ue)};function O(K,me,se){se===null?K.matrix.copy(me.matrixWorld):(K.matrix.copy(se.matrixWorld),K.matrix.invert(),K.matrix.multiply(me.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(me.projectionMatrix),K.projectionMatrixInverse.copy(me.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=yo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(K){return h[K]};let X=null;function fe(K,me){if(c=me.getViewerPose(u||o),g=me,c!==null){const se=c.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let ue=!1;se.length!==C.cameras.length&&(C.cameras.length=0,ue=!0);for(let Le=0;Le<se.length;Le++){const Ve=se[Le];let We=null;if(p!==null)We=p.getViewport(Ve);else{const Q=f.getViewSubImage(d,Ve);We=Q.viewport,Le===0&&(e.setRenderTargetTextures(S,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(S))}let oe=I[Le];oe===void 0&&(oe=new On,oe.layers.enable(Le),oe.viewport=new Pt,I[Le]=oe),oe.matrix.fromArray(Ve.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Ve.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(We.x,We.y,We.width,We.height),Le===0&&(C.matrix.copy(oe.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ue===!0&&C.cameras.push(oe)}const ce=r.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){f=i.getBinding();const Le=f.getDepthInformation(se[0]);Le&&Le.isValid&&Le.texture&&m.init(Le,r.renderState)}if(ce&&ce.includes("camera-access")&&_){e.state.unbindTexture(),f=i.getBinding();for(let Le=0;Le<se.length;Le++){const Ve=se[Le].camera;if(Ve){let We=h[Ve];We||(We=new Zx,h[Ve]=We);const oe=f.getCameraImage(Ve);We.sourceTexture=oe}}}}for(let se=0;se<T.length;se++){const ue=E[se],ce=T[se];ue!==null&&ce!==void 0&&ce.update(ue,me,u||o)}X&&X(K,me),me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:me}),g=null}const Pe=new hy;Pe.setAnimationLoop(fe),this.setAnimationLoop=function(K){X=K},this.dispose=function(){}}}const sR=new At,My=new Qe;My.set(-1,0,0,0,1,0,0,0,1);function oR(n,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,ay(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,v,y,S){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?s(m,h):h.isMeshLambertMaterial?(s(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(s(m,h),f(m,h)):h.isMeshPhongMaterial?(s(m,h),c(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(s(m,h),d(m,h),h.isMeshPhysicalMaterial&&p(m,h,S)):h.isMeshMatcapMaterial?(s(m,h),g(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),_(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?l(m,h,v,y):h.isSpriteMaterial?u(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Cn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Cn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const v=e.get(h),y=v.envMap,S=v.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(sR.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(My),m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,v,y){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*v,m.scale.value=y*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function f(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function d(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,v){m.ior.value=h.ior,h.diffuseRoughness>0&&(m.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Cn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.retroreflectivity>0&&(m.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function _(m,h){const v=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function aR(n,e,t,i){let r={},s={};function o(v,y){const S=y.program;i.uniformBlockBinding(v,S,r[v.id])}function a(v,y){let S=r[v.id];S===void 0&&(g(v),S=l(v),r[v.id]=S,v.addEventListener("dispose",m));const T=y.program;i.updateUBOMapping(v,T);const E=e.render.frame;s[v.id]!==E&&(u(v),s[v.id]=E)}function l(v){const y=n.createBuffer(),S=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,T),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function u(v){const y=r[v.id],S=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,x=S.length;E<x;E++){const M=S[E];if(Array.isArray(M))for(let N=0,P=M.length;N<P;N++)c(M[N],E,N,T);else c(M,E,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(v,y,S,T){if(d(v,y,S,T)===!0){const E=v.__offset,x=v.value;if(Array.isArray(x)){let M=0;for(let N=0;N<x.length;N++){const P=x[N],R=_(P,!0);f(P,v.__data,M),M+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,v.__data)}}function f(v,y,S){typeof v=="number"||typeof v=="boolean"?y[S]=v:v.isMatrix3?(y[S]=v.elements[0],y[S+1]=v.elements[1],y[S+2]=v.elements[2],y[S+3]=0,y[S+4]=v.elements[3],y[S+5]=v.elements[4],y[S+6]=v.elements[5],y[S+7]=0,y[S+8]=v.elements[6],y[S+9]=v.elements[7],y[S+10]=v.elements[8],y[S+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-S),S):v.toArray(y,S)}function d(v,y,S,T){const E=v.value,x=y+"_"+S;if(Array.isArray(E)){T[x]===void 0&&(T[x]=[]);const M=T[x];let N=!1;for(let P=0;P<E.length;P++)p(E[P],M,P)===!0&&(N=!0);return N}return p(E,T,x)}function p(v,y,S){if(y[S]===void 0)return typeof v=="number"||typeof v=="boolean"?y[S]=v:ArrayBuffer.isView(v)?y[S]=v.slice():y[S]=v.clone(),!0;{const T=y[S];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return y[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function g(v){const y=v.uniforms;let S=0;const T=16;for(let x=0,M=y.length;x<M;x++){const N=Array.isArray(y[x])?y[x]:[y[x]];for(let P=0,R=N.length;P<R;P++){const I=N[P],C=Array.isArray(I.value)?I.value:[I.value],b=Array.isArray(y[x])||Array.isArray(I.value);let D=S;for(let k=0,G=C.length;k<G;k++){const H=C[k],O=_(H,b),X=S%T,fe=X%O.boundary,Pe=X+fe;S+=fe,Pe!==0&&T-Pe<O.storage&&(S+=T-Pe),k===0&&(D=S),S+=O.storage}const B=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new B((S-D)/Float32Array.BYTES_PER_ELEMENT),I.__offset=D}}const E=S%T;return E>0&&(S+=T-E),v.__size=S,v.__cache={},this}function _(v,y){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(v){const y=v.target;y.removeEventListener("dispose",m),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function h(){for(const v in r)n.deleteBuffer(r[v]);r={},s={}}return{bind:o,update:a,dispose:h}}const lR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ii=null;function uR(){return Ii===null&&(Ii=new ww(lR,16,16,vs,Pn),Ii.name="DFG_LUT",Ii.minFilter=zn,Ii.magFilter=zn,Ii.wrapS=nr,Ii.wrapT=nr,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}class cR{constructor(e={}){const{canvas:t=z1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=$n}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const _=p,m=new Set([Zp,Jp,Kp]),h=new Set([$n,Hi,Ya,_o,qp,$p]),v=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let T=null,E=null;const x=[],M=[];let N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let R=!1,I=null,C=null,b=null,D=null;this._outputColorSpace=Un;let B=0,k=0,G=null,H=-1,O=null;const X=new Pt,fe=new Pt;let Pe=null;const K=new qe(0);let me=0,se=t.width,ue=t.height,ce=1,ve=null,ke=null;const Le=new Pt(0,0,se,ue),Ve=new Pt(0,0,se,ue);let We=!1;const oe=new $a,Q=new im;let ne=!1,te=!1;const de=new At,Ue=new U,Ce=new Pt,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ke=!1;function et(){return G===null?ce:1}let V=i;function ct(A,W){return t.getContext(A,W)}let $e,pt,Ae,_t,Fe,Je,L,w,q,pe,le,we,Ee,ie,ae,ye,F,re,ee,Te,Me,z,Z;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${zp}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",Se,!1),V===null){const W="webgl2";if(V=ct(W,A),V===null)throw ct(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}he()}catch(A){throw t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),mt("WebGLRenderer: "+A.message),A}function he(){$e=new dA(V),$e.init(),Me=new eR(V,$e),pt=new nA(V,$e,e,Me),Ae=new Qb(V,$e),pt.reversedDepthBuffer&&d&&Ae.buffers.depth.setReversed(!0),C=V.createFramebuffer(),b=V.createFramebuffer(),D=V.createFramebuffer(),_t=new gA(V),Fe=new kb,Je=new jb(V,$e,Ae,Fe,pt,Me,_t),L=new hA(P),w=new _E(V),z=new eA(V,w),q=new pA(V,w,_t,z),pe=new _A(V,q,w,z,_t),re=new vA(V,pt,Je),ae=new iA(Fe),le=new Ob(P,L,$e,pt,z,ae),we=new oR(P,Fe),Ee=new Bb,ie=new Yb($e),F=new j2(P,L,Ae,pe,g,l),ye=new Zb(P,pe,pt),Z=new aR(V,_t,pt,Ae),ee=new tA(V,$e,_t),Te=new mA(V,$e,_t),_t.programs=le.programs,P.capabilities=pt,P.extensions=$e,P.properties=Fe,P.renderLists=Ee,P.shadowMap=ye,P.state=Ae,P.info=_t}_!==$n&&(N=new yA(_,t.width,t.height,a,r,s));const Y=new rR(P,V);this.xr=Y,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const A=$e.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=$e.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(A){A!==void 0&&(ce=A,this.setSize(se,ue,!1))},this.getSize=function(A){return A.set(se,ue)},this.setSize=function(A,W,j=!0){if(Y.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}se=A,ue=W,t.width=Math.floor(A*ce),t.height=Math.floor(W*ce),j===!0&&(t.style.width=A+"px",t.style.height=W+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(se*ce,ue*ce).floor()},this.setDrawingBufferSize=function(A,W,j){se=A,ue=W,ce=j,t.width=Math.floor(A*j),t.height=Math.floor(W*j),this.setViewport(0,0,A,W)},this.setEffects=function(A){if(_===$n){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let W=0;W<A.length;W++)if(A[W].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(X)},this.getViewport=function(A){return A.copy(Le)},this.setViewport=function(A,W,j,$){A.isVector4?Le.set(A.x,A.y,A.z,A.w):Le.set(A,W,j,$),Ae.viewport(X.copy(Le).multiplyScalar(et()).round())},this.getScissor=function(A){return A.copy(Ve)},this.setScissor=function(A,W,j,$){A.isVector4?Ve.set(A.x,A.y,A.z,A.w):Ve.set(A,W,j,$),Ae.scissor(fe.copy(Ve).multiplyScalar(et()).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(A){Ae.setScissorTest(We=A)},this.setOpaqueSort=function(A){ve=A},this.setTransparentSort=function(A){ke=A},this.getClearColor=function(A){return A.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,j=!0){let $=0;if(A){let J=!1;if(G!==null){const Re=G.texture.format;J=m.has(Re)}if(J){const Re=G.texture.type,Be=h.has(Re),be=F.getClearColor(),De=F.getClearAlpha(),Xe=be.r,je=be.g,ot=be.b;Be?(v[0]=Xe,v[1]=je,v[2]=ot,v[3]=De,V.clearBufferuiv(V.COLOR,0,v)):(y[0]=Xe,y[1]=je,y[2]=ot,y[3]=De,V.clearBufferiv(V.COLOR,0,y))}else $|=V.COLOR_BUFFER_BIT}W&&($|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&($|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&V.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),I=A},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),F.dispose(),Ee.dispose(),ie.dispose(),Je.dispose(),Fe.dispose(),L.dispose(),pe.dispose(),q.dispose(),z.dispose(),Z.dispose(),le.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Xi),Y.removeEventListener("sessionend",Ci),Gt.stop()};function _e(A){A.preventDefault(),F0("WebGLRenderer: Context Lost."),R=!0}function ze(){F0("WebGLRenderer: Context Restored."),R=!1;const A=_t.autoReset,W=ye.enabled,j=ye.autoUpdate,$=ye.needsUpdate,J=ye.type;he(),_t.autoReset=A,ye.enabled=W,ye.autoUpdate=j,ye.needsUpdate=$,ye.type=J}function Se(A){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function tt(A){const W=A.target;W.removeEventListener("dispose",tt),St(W)}function St(A){bt(A),Fe.remove(A)}function bt(A){const W=Fe.get(A).programs;W!==void 0&&(W.forEach(function(j){le.releaseProgram(j)}),A.isShaderMaterial&&le.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,j,$,J,Re){W===null&&(W=Ye);const Be=J.isMesh&&J.matrixWorld.determinantAffine()<0,be=Ry(A,W,j,$,J);Ae.setMaterial($,Be);let De=j.index,Xe=1;if($.wireframe===!0){if(De=q.getWireframeAttribute(j),De===void 0)return;Xe=2}const je=j.drawRange,ot=j.attributes.position;let He=je.start*Xe,at=(je.start+je.count)*Xe;Re!==null&&(He=Math.max(He,Re.start*Xe),at=Math.min(at,(Re.start+Re.count)*Xe)),De!==null?(He=Math.max(He,0),at=Math.min(at,De.count)):ot!=null&&(He=Math.max(He,0),at=Math.min(at,ot.count));const Vt=at-He;if(Vt<0||Vt===1/0)return;z.setup(J,$,be,j,De);let Mt,yt=ee;if(De!==null&&(Mt=w.get(De),yt=Te,yt.setIndex(Mt)),J.isMesh)$.wireframe===!0?(Ae.setLineWidth($.wireframeLinewidth*et()),yt.setMode(V.LINES)):yt.setMode(V.TRIANGLES);else if(J.isLine){let hn=$.linewidth;hn===void 0&&(hn=1),Ae.setLineWidth(hn*et()),J.isLineSegments?yt.setMode(V.LINES):J.isLineLoop?yt.setMode(V.LINE_LOOP):yt.setMode(V.LINE_STRIP)}else J.isPoints?yt.setMode(V.POINTS):J.isSprite&&yt.setMode(V.TRIANGLES);if(J.isBatchedMesh)if($e.get("WEBGL_multi_draw"))yt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const hn=J._multiDrawStarts,Ge=J._multiDrawCounts,En=J._multiDrawCount,gt=De?w.get(De).bytesPerElement:1,Jr=Fe.get($).currentProgram.getUniforms();for(let dn=0;dn<En;dn++)Jr.setValue(V,"_gl_DrawID",dn),yt.render(hn[dn]/gt,Ge[dn])}else if(J.isInstancedMesh)yt.renderInstances(He,Vt,J.count);else if(j.isInstancedBufferGeometry){const hn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ge=Math.min(j.instanceCount,hn);yt.renderInstances(He,Vt,Ge)}else yt.render(He,Vt)};function Ht(A,W,j,$){I!==null&&A.isNodeMaterial&&I.setObject($,A),ne===!0&&ae.setState(A,j,!1),A.transparent===!0&&A.side===ai&&A.forceSinglePass===!1?(A.side=Cn,A.needsUpdate=!0,No(A,W,$),A.side=gs,A.needsUpdate=!0,No(A,W,$),A.side=ai):No(A,W,$)}this.compile=function(A,W,j=null){j===null&&(j=A),I!==null&&I.renderStart(A,W,j),E=ie.get(j),E.init(W),M.push(E),j.traverseVisible(function(J){J.isLight&&J.layers.test(W.layers)&&(E.pushLight(J),J.castShadow&&E.pushShadow(J))}),A!==j&&A.traverseVisible(function(J){J.isLight&&J.layers.test(W.layers)&&(E.pushLight(J),J.castShadow&&E.pushShadow(J))}),E.setupLights(),I!==null&&I.updateLights(E.state.lightsArray),te=this.localClippingEnabled,ne=ae.init(this.clippingPlanes,te),ne===!0&&ae.setGlobalState(this.clippingPlanes,W),I!==null&&ye.render(E.state.shadowsArray,j,W);const $=new Set;return A.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Re=J.material;if(Re)if(Array.isArray(Re))for(let Be=0;Be<Re.length;Be++){const be=Re[Be];Ht(be,j,W,J),$.add(be)}else Ht(Re,j,W,J),$.add(Re)}),E=M.pop(),I!==null&&I.renderEnd(),$},this.compileAsync=function(A,W,j=null){const $=this.compile(A,W,j);return new Promise(J=>{function Re(){if($.forEach(function(Be){const De=Fe.get(Be).currentProgram;(De===void 0||De.isReady())&&$.delete(Be)}),$.size===0){J(A);return}setTimeout(Re,10)}$e.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let wn=null;function Vn(A){wn&&wn(A)}function Xi(){Gt.stop()}function Ci(){Gt.start()}const Gt=new hy;Gt.setAnimationLoop(Vn),typeof self<"u"&&Gt.setContext(self),this.setAnimationLoop=function(A){wn=A,Y.setAnimationLoop(A),A===null?Gt.stop():Gt.start()},Y.addEventListener("sessionstart",Xi),Y.addEventListener("sessionend",Ci),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;I!==null&&I.renderStart(A,W);const j=Y.enabled===!0&&Y.isPresenting===!0,$=N!==null&&(G===null||j)&&N.begin(P,G);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(W),W=Y.getCamera()),A.isScene===!0&&A.onBeforeRender(P,A,W,G),E=ie.get(A,M.length),E.init(W),E.state.textureUnits=Je.getTextureUnits(),M.push(E),de.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Q.setFromArrayCamera(W):oe.setFromProjectionMatrix(de,Ei,W.reversedDepth),te=this.localClippingEnabled,ne=ae.init(this.clippingPlanes,te),T=Ee.get(A,x.length),T.init(),x.push(T),this.info.render.frame++,Y.enabled===!0&&Y.isPresenting===!0){const Be=P.xr.getDepthSensingMesh();Be!==null&&Wn(Be,W,-1/0,P.sortObjects)}Wn(A,W,0,P.sortObjects),T.finish(),I!==null&&I.updateLights(E.state.lightsArray),P.sortObjects===!0&&T.sort(ve,ke),Ke=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Ke&&F.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),ne===!0&&ae.beginShadows();const J=E.state.shadowsArray;if(ye.render(J,A,W),ne===!0&&ae.endShadows(),($&&N.hasRenderPass())===!1){const Be=T.opaque,be=T.transmissive;if(E.setupLights(),W.isArrayCamera){const De=W.cameras;if(be.length>0)for(let Xe=0,je=De.length;Xe<je;Xe++){const ot=De[Xe];ti(Be,be,A,ot)}Ke&&F.render(A);for(let Xe=0,je=De.length;Xe<je;Xe++){const ot=De[Xe];di(T,A,ot,ot.viewport)}}else be.length>0&&ti(Be,be,A,W),Ke&&F.render(A),di(T,A,W)}G!==null&&k===0&&(Je.updateMultisampleRenderTarget(G),Je.updateRenderTargetMipmap(G)),$&&N.end(P),A.isScene===!0&&A.onAfterRender(P,A,W),z.resetDefaultState(),H=-1,O=null,M.pop(),M.length>0?(E=M[M.length-1],Je.setTextureUnits(E.state.textureUnits),ne===!0&&ae.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,I!==null&&I.renderEnd()};function Wn(A,W,j,$){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){const Be=W.isArrayCamera?Q:oe;if(!A.frustumCulled||A.intersectsFrustum(Be)){$&&Ce.setFromMatrixPosition(A.matrixWorld).applyMatrix4(de);const be=pe.update(A),De=A.material;De.visible&&T.push(A,be,De,j,Ce.z,null,W)}}else if(A.isMesh||A.isLine||A.isPoints){const Be=W.isArrayCamera?Q:oe;if(!A.frustumCulled||A.intersectsFrustum(Be)){const be=pe.update(A),De=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ce.copy(A.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Ce.copy(be.boundingSphere.center)),Ce.applyMatrix4(A.matrixWorld).applyMatrix4(de)),Array.isArray(De)){const Xe=be.groups;for(let je=0,ot=Xe.length;je<ot;je++){const He=Xe[je],at=De[He.materialIndex];at&&at.visible&&T.push(A,be,at,j,Ce.z,He,W)}}else De.visible&&T.push(A,be,De,j,Ce.z,null,W)}}}const Re=A.children;for(let Be=0,be=Re.length;Be<be;Be++)Wn(Re[Be],W,j,$)}function di(A,W,j,$){const{opaque:J,transmissive:Re,transparent:Be}=A;E.setupLightsView(j),ne===!0&&ae.setGlobalState(P.clippingPlanes,j),$&&Ae.viewport(X.copy($)),J.length>0&&pi(J,W,j),Re.length>0&&pi(Re,W,j),Be.length>0&&pi(Be,W,j),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function ti(A,W,j,$){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[$.id]===void 0){const He=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[$.id]=new Ln(1,1,{generateMipmaps:!0,type:He?Pn:$n,minFilter:Nr,samples:Math.max(4,pt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}const Re=E.state.transmissionRenderTarget[$.id],Be=$.viewport||X;Re.setSize(Be.z*P.transmissionResolutionScale,Be.w*P.transmissionResolutionScale);const be=P.getRenderTarget(),De=P.getActiveCubeFace(),Xe=P.getActiveMipmapLevel();P.setRenderTarget(Re),P.getClearColor(K),me=P.getClearAlpha(),me<1&&P.setClearColor(16777215,.5),P.clear(),Ke&&F.render(j);const je=P.toneMapping;P.toneMapping=rr;const ot=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),E.setupLightsView($),ne===!0&&ae.setGlobalState(P.clippingPlanes,$),pi(A,j,$),Je.updateMultisampleRenderTarget(Re),Je.updateRenderTargetMipmap(Re),$e.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let at=0,Vt=W.length;at<Vt;at++){const Mt=W[at],{object:yt,geometry:hn,material:Ge,group:En}=Mt;if(Ge.side===ai&&yt.layers.test($.layers)){const gt=Ge.side;Ge.side=Cn,Ge.needsUpdate=!0,mm(yt,j,$,hn,Ge,En),Ge.side=gt,Ge.needsUpdate=!0,He=!0}}He===!0&&(Je.updateMultisampleRenderTarget(Re),Je.updateRenderTargetMipmap(Re))}P.setRenderTarget(be,De,Xe),P.setClearColor(K,me),ot!==void 0&&($.viewport=ot),P.toneMapping=je}function pi(A,W,j){const $=W.isScene===!0?W.overrideMaterial:null;for(let J=0,Re=A.length;J<Re;J++){const Be=A[J],{object:be,geometry:De,group:Xe}=Be;let je=Be.material;je.allowOverride===!0&&$!==null&&(je=$),be.layers.test(j.layers)&&mm(be,W,j,De,je,Xe)}}function mm(A,W,j,$,J,Re){I!==null&&J.isNodeMaterial&&I.setObject(A,J),A.onBeforeRender(P,W,j,$,J,Re),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),J.onBeforeRender(P,W,j,$,A,Re),J.transparent===!0&&J.side===ai&&J.forceSinglePass===!1?(J.side=Cn,J.needsUpdate=!0,P.renderBufferDirect(j,W,$,J,A,Re),J.side=gs,J.needsUpdate=!0,P.renderBufferDirect(j,W,$,J,A,Re),J.side=ai):P.renderBufferDirect(j,W,$,J,A,Re),A.onAfterRender(P,W,j,$,J,Re)}function gm(A){let W=0;for(const j of A)j.texture!==null&&W++;return W}function No(A,W,j){W.isScene!==!0&&(W=Ye);const $=Fe.get(A),J=E.state.lights,Re=E.state.shadowsArray,Be=J.state.version,be=le.getParameters(A,J.state,Re,W,j,E.state.lightProbeGridArray),De=le.getProgramCacheKey(be);let Xe=$.programs;$.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?W.environment:null,$.fog=W.fog;const je=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;$.envMap=L.get(A.envMap||$.environment,je),$.envMapRotation=$.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,Xe===void 0&&(A.addEventListener("dispose",tt),Xe=new Map,$.programs=Xe,$.programVariants=new Map);let ot=Xe.get(De);if(ot!==void 0){if($.currentProgram===ot&&$.lightsStateVersion===Be)return _m(A,be),ot}else be.uniforms=le.getUniforms(A),I!==null&&A.isNodeMaterial&&I.build(A,j,be),A.onBeforeCompile(be,P),ot=le.acquireProgram(be,De),Xe.set(De,ot),$.uniforms=be.uniforms;const He=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(He.clippingPlanes=ae.uniform),_m(A,be),$.needsLights=Py(A),$.lightsStateVersion=Be,$.needsLights&&(He.ambientLightColor.value=J.state.ambient,He.lightProbe.value=J.state.probe,He.sunLights.value=J.state.sun,He.sunLightShadows.value=J.state.sunShadow,He.directionalLights.value=J.state.directional,He.directionalLightShadows.value=J.state.directionalShadow,He.spotLights.value=J.state.spot,He.spotLightShadows.value=J.state.spotShadow,He.rectAreaLights.value=J.state.rectArea,He.ltc_1.value=J.state.rectAreaLTC1,He.ltc_2.value=J.state.rectAreaLTC2,He.pointLights.value=J.state.point,He.pointLightShadows.value=J.state.pointShadow,He.hemisphereLights.value=J.state.hemi,He.sunShadowMatrix.value=J.state.sunShadowMatrix,He.sunShadowCascade.value=J.state.sunShadowCascade,He.directionalShadowMatrix.value=J.state.directionalShadowMatrix,He.spotLightMatrix.value=J.state.spotLightMatrix,He.spotLightMap.value=J.state.spotLightMap,He.pointShadowMatrix.value=J.state.pointShadowMatrix),$.numLightProbeGrids=gm(E.state.lightProbeGridArray),$.currentProgram=ot,$.uniformsList=null,ot}function by(A,W,j,$,J){const Re=Fe.get(A),Be=Re.currentProgram.id+","+$+","+J;let be=Re.programVariants.get(Be);return be===void 0?(be=No(A,W,j),Re.programVariants.set(Be,be)):(Re.currentProgram=be,Re.uniformsList=null,Re.outputColorSpace=$,Re.toneMapping=J),be}function vm(A){if(A.uniformsList===null){const W=A.currentProgram.getUniforms();A.uniformsList=Uu.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function _m(A,W){const j=Fe.get(A);j.outputColorSpace=W.outputColorSpace,j.batching=W.batching,j.batchingColor=W.batchingColor,j.instancing=W.instancing,j.instancingColor=W.instancingColor,j.instancingMorph=W.instancingMorph,j.skinning=W.skinning,j.morphTargets=W.morphTargets,j.morphNormals=W.morphNormals,j.morphColors=W.morphColors,j.morphTargetsCount=W.morphTargetsCount,j.numClippingPlanes=W.numClippingPlanes,j.numIntersection=W.numClipIntersection,j.vertexAlphas=W.vertexAlphas,j.vertexTangents=W.vertexTangents,j.toneMapping=W.toneMapping}function Ry(A,W,j,$,J){W.isScene!==!0&&(W=Ye),Je.resetTextureUnits();const Re=W.fog,Be=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?W.environment:null,be=G===null?P.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:lt.workingColorSpace,De=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Xe=L.get($.envMap||Be,De),je=$.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ot=!!j.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),He=!!j.morphAttributes.position,at=!!j.morphAttributes.normal,Vt=!!j.morphAttributes.color;let Mt=rr;$.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Mt=P.toneMapping);const yt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,hn=yt!==void 0?yt.length:0,Ge=Fe.get($),En=E.state.lights;if(ne===!0&&(te===!0||A!==O)){const Lt=A===O&&$.id===H;ae.setState($,A,Lt)}let gt=!1,Jr=!1;$.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==En.state.version||J.isBatchedMesh&&Ge.batching===!1||!J.isBatchedMesh&&Ge.batching===!0||J.isBatchedMesh&&Ge.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ge.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ge.instancing===!1||!J.isInstancedMesh&&Ge.instancing===!0||J.isSkinnedMesh&&Ge.skinning===!1||!J.isSkinnedMesh&&Ge.skinning===!0||J.isInstancedMesh&&Ge.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ge.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ge.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ge.instancingMorph===!1&&J.morphTexture!==null||Ge.envMap!==Xe||$.fog===!0&&Ge.fog!==Re||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==ae.numPlanes||Ge.numIntersection!==ae.numIntersection)||Ge.vertexAlphas!==je||Ge.vertexTangents!==ot||Ge.morphTargets!==He||Ge.morphNormals!==at||Ge.morphColors!==Vt||Ge.morphTargetsCount!==hn||Ge.numLightProbeGrids!==gm(E.state.lightProbeGridArray)?gt=!0:(Ge.outputColorSpace!==be||Ge.toneMapping!==Mt)&&(Jr=!0):(gt=!0,Ge.__version=$.version);let dn=Ge.currentProgram;(gt===!0||Jr===!0)&&(dn=Jr===!0?by($,W,J,be,Mt):No($,W,J),I&&$.isNodeMaterial&&I.onUpdateProgram($,dn,Ge));let pl=!1,dr=!1,Zr=!1;const ht=dn.getUniforms(),rn=Ge.uniforms;if(Ae.useProgram(dn.program)&&(pl=!0,dr=!0,Zr=!0),$.id!==H&&(H=$.id,dr=!0),pl||O!==A){Ae.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ht.setValue(V,"projectionMatrix",A.projectionMatrix),ht.setValue(V,"viewMatrix",A.matrixWorldInverse);const Zt=ht.map.cameraPosition;Zt!==void 0&&Zt.setValue(V,Ue.setFromMatrixPosition(A.matrixWorld)),pt.logarithmicDepthBuffer&&ht.setValue(V,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ht.setValue(V,"isOrthographic",A.isOrthographicCamera===!0),O!==A&&(O=A,dr=!0,Zr=!0)}if(Ge.needsLights&&(En.state.sunShadowMap.length>0&&ht.setValue(V,"sunShadowMap",En.state.sunShadowMap,Je),En.state.directionalShadowMap.length>0&&ht.setValue(V,"directionalShadowMap",En.state.directionalShadowMap,Je),En.state.spotShadowMap.length>0&&ht.setValue(V,"spotShadowMap",En.state.spotShadowMap,Je),En.state.pointShadowMap.length>0&&ht.setValue(V,"pointShadowMap",En.state.pointShadowMap,Je)),J.isSkinnedMesh){ht.setOptional(V,J,"bindMatrix"),ht.setOptional(V,J,"bindMatrixInverse");const Lt=J.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),ht.setValue(V,"boneTexture",Lt.boneTexture,Je))}J.isBatchedMesh&&(ht.setOptional(V,J,"batchingTexture"),ht.setValue(V,"batchingTexture",J._matricesTexture,Je),ht.setOptional(V,J,"batchingIdTexture"),ht.setValue(V,"batchingIdTexture",J._indirectTexture,Je),ht.setOptional(V,J,"batchingColorTexture"),J._colorsTexture!==null&&ht.setValue(V,"batchingColorTexture",J._colorsTexture,Je));const mi=j.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&re.update(J,j,dn),(dr||Ge.receiveShadow!==J.receiveShadow)&&(Ge.receiveShadow=J.receiveShadow,ht.setValue(V,"receiveShadow",J.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&W.environment!==null&&(rn.envMapIntensity.value=W.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=uR()),dr){if(ht.setValue(V,"toneMappingExposure",P.toneMappingExposure),Ge.needsLights&&Cy(rn,Zr),Re&&$.fog===!0&&we.refreshFogUniforms(rn,Re),we.refreshMaterialUniforms(rn,$,ce,ue,E.state.transmissionRenderTarget[A.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){const Lt=S;let Zt=0;for(const Yi of E.state.lightProbeGridArray)Yi.texture!==null&&(Lt.textures[Zt]=Yi.texture,Lt.min[Zt]=Yi.boundingBox.min,Lt.max[Zt]=Yi.boundingBox.max,Lt.resolution[Zt]=Yi.resolution,Zt++);for(const Yi in Lt)Lt[Yi].length=Zt;rn.probesSH.value=Lt.textures,rn.probesMin.value=Lt.min,rn.probesMax.value=Lt.max,rn.probesResolution.value=Lt.resolution}Uu.upload(V,vm(Ge),rn,Je)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Uu.upload(V,vm(Ge),rn,Je),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ht.setValue(V,"center",J.center),ht.setValue(V,"modelViewMatrix",J.modelViewMatrix),ht.setValue(V,"normalMatrix",J.normalMatrix),ht.setValue(V,"modelMatrix",J.matrixWorld),$.uniformsGroups!==void 0){const Lt=$.uniformsGroups;for(let Zt=0,Yi=Lt.length;Zt<Yi;Zt++){const ym=Lt[Zt];Z.update(ym,dn),Z.bind(ym,dn)}}return dn}function Cy(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.sunLights.needsUpdate=W,A.sunLightShadows.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function Py(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(A,W,j){const $=Fe.get(A);$.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Fe.get(A.texture).__webglTexture=W,Fe.get(A.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:j,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,W){const j=Fe.get(A);j.__webglFramebuffer=W,j.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,j=0){G=A,B=W,k=j;let $=null,J=!1,Re=!1;if(A){const be=Fe.get(A);if(be.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(V.FRAMEBUFFER,be.__webglFramebuffer),X.copy(A.viewport),fe.copy(A.scissor),Pe=A.scissorTest,Ae.viewport(X),Ae.scissor(fe),Ae.setScissorTest(Pe),H=-1;return}else if(be.__webglFramebuffer===void 0)Je.setupRenderTarget(A);else if(be.__hasExternalTextures)Je.rebindTextures(A,Fe.get(A.texture).__webglTexture,Fe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const je=A.depthTexture;if(be.__boundDepthTexture!==je){if(je!==null&&Fe.has(je)&&(A.width!==je.image.width||A.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(A)}}const De=A.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Re=!0);const Xe=Fe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Xe[W])?$=Xe[W][j]:$=Xe[W],J=!0):A.samples>0&&Je.useMultisampledRTT(A)===!1?$=Fe.get(A).__webglMultisampledFramebuffer:Array.isArray(Xe)?$=Xe[j]:$=Xe,X.copy(A.viewport),fe.copy(A.scissor),Pe=A.scissorTest}else X.copy(Le).multiplyScalar(ce).floor(),fe.copy(Ve).multiplyScalar(ce).floor(),Pe=We;if(j!==0&&($=C),Ae.bindFramebuffer(V.FRAMEBUFFER,$)&&Ae.drawBuffers(A,$),Ae.viewport(X),Ae.scissor(fe),Ae.setScissorTest(Pe),J){const be=Fe.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+W,be.__webglTexture,j)}else if(Re){const be=W;for(let De=0;De<A.textures.length;De++){const Xe=Fe.get(A.textures[De]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+De,Xe.__webglTexture,j,be)}}else if(A!==null&&j!==0){const be=Fe.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,be.__webglTexture,j)}H=-1};function xm(A){const W=Fe.get(A);return(W.__readFormat!==A.format||W.__readType!==A.type)&&(W.__readFormat=A.format,W.__readType=A.type,W.__formatReadable=pt.textureFormatReadable(A.format),W.__typeReadable=pt.textureTypeReadable(A.type)),W}this.readRenderTargetPixels=function(A,W,j,$,J,Re,Be,be=0){if(!(A&&A.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Be!==void 0&&(De=De[Be],Array.isArray(De)&&(De=De[0])),De){Ae.bindFramebuffer(V.FRAMEBUFFER,De);try{const Xe=A.textures[be],je=Xe.format,ot=Xe.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+be);const He=xm(Xe);if(He.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-$&&j>=0&&j<=A.height-J&&V.readPixels(W,j,$,J,Me.convert(je),Me.convert(ot),Re)}finally{const Xe=G!==null?Fe.get(G).__webglFramebuffer:null;Ae.bindFramebuffer(V.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(A,W,j,$,J,Re,Be,be=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Be!==void 0&&(De=De[Be],Array.isArray(De)&&(De=De[0])),De)if(W>=0&&W<=A.width-$&&j>=0&&j<=A.height-J){Ae.bindFramebuffer(V.FRAMEBUFFER,De);const Xe=A.textures[be],je=Xe.format,ot=Xe.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+be);const He=xm(Xe);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const at=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,at),V.bufferData(V.PIXEL_PACK_BUFFER,Re.byteLength,V.STREAM_READ),V.readPixels(W,j,$,J,Me.convert(je),Me.convert(ot),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);const Vt=G!==null?Fe.get(G).__webglFramebuffer:null;Ae.bindFramebuffer(V.FRAMEBUFFER,Vt);const Mt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await B1(V,Mt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,at),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Re),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(at),V.deleteSync(Mt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,W=null,j=0){const $=Math.pow(2,-j),J=Math.floor(A.image.width*$),Re=Math.floor(A.image.height*$),Be=W!==null?W.x:0,be=W!==null?W.y:0;Je.setTexture2D(A,0),V.copyTexSubImage2D(V.TEXTURE_2D,j,0,0,Be,be,J,Re),Ae.unbindTexture()},this.copyTextureToTexture=function(A,W,j=null,$=null,J=0,Re=0){let Be,be,De,Xe,je,ot,He,at,Vt;const Mt=A.isCompressedTexture?A.mipmaps[Re]:A.image;if(j!==null)Be=j.max.x-j.min.x,be=j.max.y-j.min.y,De=j.isBox3?j.max.z-j.min.z:1,Xe=j.min.x,je=j.min.y,ot=j.isBox3?j.min.z:0;else{const ht=Math.pow(2,-J);Be=Math.floor(Mt.width*ht),be=Math.floor(Mt.height*ht),A.isDataArrayTexture?De=Mt.depth:A.isData3DTexture?De=Math.floor(Mt.depth*ht):De=1,Xe=0,je=0,ot=0}$!==null?(He=$.x,at=$.y,Vt=$.z):(He=0,at=0,Vt=0);const yt=Me.convert(W.format),hn=Me.convert(W.type);let Ge;W.isData3DTexture?(Je.setTexture3D(W,0),Ge=V.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Je.setTexture2DArray(W,0),Ge=V.TEXTURE_2D_ARRAY):(Je.setTexture2D(W,0),Ge=V.TEXTURE_2D),Ae.activeTexture(V.TEXTURE0),Ae.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,W.flipY),Ae.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Ae.pixelStorei(V.UNPACK_ALIGNMENT,W.unpackAlignment);const En=Ae.getParameter(V.UNPACK_ROW_LENGTH),gt=Ae.getParameter(V.UNPACK_IMAGE_HEIGHT),Jr=Ae.getParameter(V.UNPACK_SKIP_PIXELS),dn=Ae.getParameter(V.UNPACK_SKIP_ROWS),pl=Ae.getParameter(V.UNPACK_SKIP_IMAGES);Ae.pixelStorei(V.UNPACK_ROW_LENGTH,Mt.width),Ae.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Mt.height),Ae.pixelStorei(V.UNPACK_SKIP_PIXELS,Xe),Ae.pixelStorei(V.UNPACK_SKIP_ROWS,je),Ae.pixelStorei(V.UNPACK_SKIP_IMAGES,ot);const dr=A.isDataArrayTexture||A.isData3DTexture,Zr=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){const ht=Fe.get(A),rn=Fe.get(W),mi=Fe.get(ht.__renderTarget),Lt=Fe.get(rn.__renderTarget);Ae.bindFramebuffer(V.READ_FRAMEBUFFER,mi.__webglFramebuffer),Ae.bindFramebuffer(V.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Zt=0;Zt<De;Zt++)dr&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Fe.get(A).__webglTexture,J,ot+Zt),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Fe.get(W).__webglTexture,Re,Vt+Zt)),V.blitFramebuffer(Xe,je,Xe+Be,je+be,He,at,He+Be,at+be,V.DEPTH_BUFFER_BIT,V.NEAREST);Ae.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(J!==0||A.isRenderTargetTexture||Fe.has(A)){const ht=Fe.get(A),rn=Fe.get(W);Ae.bindFramebuffer(V.READ_FRAMEBUFFER,b),Ae.bindFramebuffer(V.DRAW_FRAMEBUFFER,D);for(let mi=0;mi<De;mi++)dr?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ht.__webglTexture,J,ot+mi):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ht.__webglTexture,J),Zr?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,rn.__webglTexture,Re,Vt+mi):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,rn.__webglTexture,Re),J!==0?V.blitFramebuffer(Xe,je,Xe+Be,je+be,He,at,He+Be,at+be,V.COLOR_BUFFER_BIT,V.NEAREST):Zr?V.copyTexSubImage3D(Ge,Re,He,at,Vt+mi,Xe,je,Be,be):V.copyTexSubImage2D(Ge,Re,He,at,Xe,je,Be,be);Ae.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Zr?A.isDataTexture||A.isData3DTexture?V.texSubImage3D(Ge,Re,He,at,Vt,Be,be,De,yt,hn,Mt.data):W.isCompressedArrayTexture?V.compressedTexSubImage3D(Ge,Re,He,at,Vt,Be,be,De,yt,Mt.data):V.texSubImage3D(Ge,Re,He,at,Vt,Be,be,De,yt,hn,Mt):A.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Re,He,at,Be,be,yt,hn,Mt.data):A.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Re,He,at,Mt.width,Mt.height,yt,Mt.data):V.texSubImage2D(V.TEXTURE_2D,Re,He,at,Be,be,yt,hn,Mt);Ae.pixelStorei(V.UNPACK_ROW_LENGTH,En),Ae.pixelStorei(V.UNPACK_IMAGE_HEIGHT,gt),Ae.pixelStorei(V.UNPACK_SKIP_PIXELS,Jr),Ae.pixelStorei(V.UNPACK_SKIP_ROWS,dn),Ae.pixelStorei(V.UNPACK_SKIP_IMAGES,pl),Re===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&V.generateMipmap(Ge),Ae.unbindTexture()},this.initRenderTarget=function(A){Fe.get(A).__webglFramebuffer===void 0&&Je.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Je.setTextureCube(A,0):A.isData3DTexture?Je.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Je.setTexture2DArray(A,0):Je.setTexture2D(A,0),Ae.unbindTexture()},this.resetState=function(){B=0,k=0,G=null,Ae.reset(),z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}}function Ts(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Bi(n,e,t,i,r){const s=new Float32Array(n*n),o=Ts(r);let a=.5,l=0;for(let u=0;u<i;u+=1){const c=e<<u,f=t<<u,d=new Float32Array(c*f);for(let p=0;p<d.length;p+=1)d[p]=o();for(let p=0;p<n;p+=1){const g=p/n*f,_=Math.floor(g)%f,m=(_+1)%f;let h=g-Math.floor(g);h=h*h*(3-2*h);for(let v=0;v<n;v+=1){const y=v/n*c,S=Math.floor(y)%c,T=(S+1)%c;let E=y-Math.floor(y);E=E*E*(3-2*E);const x=d[_*c+S],M=d[_*c+T],N=d[m*c+S],P=d[m*c+T];s[p*n+v]+=a*(x+(M-x)*E+(N-x)*h+(x-M-N+P)*E*h)}}l+=a,a*=.5}for(let u=0;u<s.length;u+=1)s[u]/=l;return s}function fn(n,e){const t=new Kx(n);return t.wrapS=Xa,t.wrapT=Xa,e&&(t.colorSpace=Un),t.anisotropy=8,t}function Ri(n){return n.getContext("2d")}function xs(n,e){const t=Ri(n),i=t.createImageData(n.width,n.height);for(let r=0;r<n.width*n.height;r+=1){const[s,o,a]=e(r);i.data[r*4]=s,i.data[r*4+1]=o,i.data[r*4+2]=a,i.data[r*4+3]=255}return t.putImageData(i,0,0),t}function Yr(n,e,t,i){const s=Bi(256,t,t,3,e),o=n.canvas2d(256,256);return xs(o,a=>{const l=128+(s[a]-.5)*255*i;return[l,l,l]}),fn(o,!1)}function fR(n){const i=Bi(1024,3,64,4,7),r=Bi(1024,2,9,3,19),s=Bi(1024,4,4,4,29),o=Ts(3),a=Array.from({length:6},()=>.8+o()*.3),l=Array.from({length:6},()=>Math.floor(o()*1024)),u=_=>{const m=Math.floor(_/1024),h=Math.min(5,Math.floor(m/1024*6)),v=m*1024+(_+l[h])%1024,y=Math.pow(Math.sin((r[v]*11+m/1024*26)*Math.PI)*.5+.5,1.6);return(.58+i[v]*.42+y*.2)*a[h]*(.88+s[_]*.24)},c=n.canvas2d(1024,1024),f=n.canvas2d(1024,1024),d=xs(c,_=>{const m=u(_);return[Math.min(255,134*m),Math.min(255,93*m),Math.min(255,60*m)]}),p=xs(f,_=>{const m=110+u(_)*80;return[m,m,m]});for(let _=0;_<5200;_+=1){const m=o()*1024,h=o()*1024,v=8+o()*46,y=.05+o()*.17;for(const S of m+v>1024?[0,-1024]:[0])d.fillStyle=`rgba(34, 17, 7, ${y.toFixed(3)})`,d.fillRect(m+S,h,v,1),p.fillStyle=`rgba(0, 0, 0, ${(y*1.5).toFixed(3)})`,p.fillRect(m+S,h,v,1.4)}const g=(_,m,h,v,y,S)=>{for(const T of[-1024,0,1024]){if(_+T+h<0||_+T-h>1024)continue;d.save(),d.translate(_+T,m),d.scale(1,S);const E=d.createRadialGradient(0,0,1,0,0,h);E.addColorStop(0,`rgba(${v}, ${y})`),E.addColorStop(.45,`rgba(${v}, ${y*.6})`),E.addColorStop(1,`rgba(${v}, 0)`),d.fillStyle=E,d.fillRect(-h,-h,h*2,h*2),d.restore()}};for(let _=0;_<6;_+=1){const m=_/6*1024,h=m+1024/6/2;g(o()*1024,h+(o()-.5)*60,14+o()*14,"30, 14, 6",.7,.55),g(o()*1024,h+(o()-.5)*80,7+o()*6,"14, 8, 5",.85,1),d.fillStyle="rgba(18, 9, 4, 0.9)",d.fillRect(0,m-2,1024,4),d.fillStyle="rgba(226, 170, 112, 0.16)",d.fillRect(0,m+2,1024,2),p.fillStyle="#000",p.fillRect(0,m-3,1024,6)}return d.strokeStyle="rgba(40, 20, 8, 0.22)",d.lineWidth=4,d.beginPath(),d.arc(690,610,31,.3,5.6),d.stroke(),{map:fn(c,!0),bump:fn(f,!1)}}function hR(n){const t=Bi(512,6,6,4,41),i=n.canvas2d(512,512),r=n.canvas2d(512,512),s=xs(i,l=>{const u=.75+t[l]*.5;return[18*u,58*u,48*u]}),o=Ri(r);o.fillStyle="#777",o.fillRect(0,0,512,512);const a=Ts(23);s.strokeStyle="rgba(66, 128, 100, 0.55)",o.strokeStyle="#aaa",s.lineWidth=5,o.lineWidth=5;for(let l=0;l<26;l+=1){let u=Math.floor(a()*16)*32+16,c=Math.floor(a()*16)*32+16;for(const f of[s,o])f.beginPath(),f.moveTo(u,c);for(let f=0;f<3;f+=1){const d=(1+Math.floor(a()*3))*32,p=Math.floor(a()*4);u+=p===0?d:p===1?-d:p===2?d/2:0,c+=p===2?d/2:p===3?d:0;for(const g of[s,o])g.lineTo(u,c)}for(const f of[s,o])f.stroke();s.fillStyle="#b98f4c",s.beginPath(),s.arc(u,c,7,0,Math.PI*2),s.fill()}return{map:fn(i,!0),bump:fn(r,!1)}}function Og(n,e){const i=Bi(256,5,5,5,e?61:53),r=n.canvas2d(256,256),s=n.canvas2d(256,256),o=e?[44,47,54]:[70,98,120],a=xs(r,u=>{const c=.8+i[u]*.4;return[o[0]*c,o[1]*c,o[2]*c]}),l=xs(s,u=>{const c=150+(i[u]-.5)*60;return[c,c,c]});if(a.strokeStyle=e?"rgba(140, 146, 158, 0.5)":"rgba(190, 210, 220, 0.6)",a.lineWidth=5,a.strokeRect(13,13,230,230),l.strokeStyle="#444",l.lineWidth=6,l.strokeRect(13,13,230,230),e)for(const[u,c]of[[36,36],[220,36],[36,220],[220,220]])a.fillStyle="#a9adb6",a.beginPath(),a.arc(u,c,14,0,Math.PI*2),a.fill(),a.strokeStyle="#33363d",a.lineWidth=5,a.beginPath(),a.moveTo(u-9,c-9),a.lineTo(u+9,c+9),a.stroke(),l.fillStyle="#eee",l.beginPath(),l.arc(u,c,14,0,Math.PI*2),l.fill();return{map:fn(r,!0),bump:fn(s,!1)}}function dR(n){const e=n.canvas2d(1024,256),t=Bi(256,8,8,3,71),i=Ri(e);i.fillStyle="#23262e",i.fillRect(0,0,1024,256),i.fillStyle="#c4622d",i.fillRect(0,0,1024,74),i.fillStyle="#e8dfca",i.fillRect(0,74,1024,7);for(let r=0;r<4;r+=1){const s=r*256+128;i.fillStyle="#e8dfca",i.beginPath();for(const[o,a]of[[12,94],[-24,178],[-2,178],[-12,244],[24,152],[2,152]])i.lineTo(s+o,a);i.closePath(),i.fill(),i.fillRect(s+88,33,34,9),i.fillRect(s+100,20,10,34)}for(let r=0;r<256;r+=4)for(let s=0;s<1024;s+=4){const o=t[r*256+s%256];o>.62&&(i.fillStyle=`rgba(255, 250, 235, ${((o-.62)*.7).toFixed(3)})`,i.fillRect(s,r,4,4))}return fn(e,!0)}function kg(n){const e=n.canvas2d(128,128),t=Ri(e),i=t.createRadialGradient(64,64,0,64,64,64);return i.addColorStop(0,"rgba(255, 255, 255, 1)"),i.addColorStop(.35,"rgba(255, 255, 255, 0.4)"),i.addColorStop(1,"rgba(255, 255, 255, 0)"),t.fillStyle=i,t.fillRect(0,0,128,128),fn(e,!0)}function pR(n,e){const i=n.canvas2d(128,128),r=Ri(i),s=r.createImageData(128,128);for(let o=0;o<128;o+=1)for(let a=0;a<128;a+=1){const l=Math.abs((a+.5)/128-.5)*2,u=Math.abs((o+.5)/128-.5)*2,c=e?Math.hypot(l,u):Math.pow(Math.pow(l,7)+Math.pow(u,7),1/7),f=Math.min(1,Math.max(0,(1-c)/(e?.6:.24)));s.data[(o*128+a)*4+3]=255*f*f*(3-2*f)}return r.putImageData(s,0,0),fn(i,!0)}function mR(n){const e=n.canvas2d(256,256),t=Ri(e),i=t.createRadialGradient(128,128,84,128,128,126);return i.addColorStop(0,"rgba(255, 255, 255, 0)"),i.addColorStop(.6,"rgba(255, 255, 255, 0.22)"),i.addColorStop(.9,"rgba(255, 255, 255, 1)"),i.addColorStop(1,"rgba(255, 255, 255, 0)"),t.fillStyle=i,t.fillRect(0,0,256,256),fn(e,!0)}function gR(n){const e=n.canvas2d(512,256),t=Bi(256,6,6,4,211),i=Ri(e);i.fillStyle="#d8ccb4",i.fillRect(0,0,512,256),i.fillStyle="#2f6277",i.fillRect(0,86,512,58),i.fillStyle="#5b3a22",i.fillRect(0,26,512,7);const r=Ts(17);for(let s=0;s<500;s+=1)i.fillStyle=`rgba(74, 48, 28, ${(.15+r()*.5).toFixed(2)})`,i.fillRect(r()*512,r()*256,1+r()*2,1+r()*2);for(let s=0;s<256;s+=4)for(let o=0;o<512;o+=4)i.fillStyle=`rgba(30, 20, 10, ${(t[s*256+o%256]*.22).toFixed(3)})`,i.fillRect(o,s,4,4);return fn(e,!0)}function vR(n){const e=n.canvas2d(256,256),t=Bi(256,4,4,4,223),i=xs(e,r=>{const s=.8+t[r]*.4;return[70*s,37*s,20*s]});i.lineCap="round";for(let r=0;r<60;r+=1){const s=r*.17,o=6+r*1.35;i.fillStyle=`rgba(214, 170, 124, ${(.42-r*.006).toFixed(3)})`,i.beginPath(),i.arc(128+Math.cos(s)*o,128+Math.sin(s)*o,8-r*.09,0,Math.PI*2),i.fill()}return fn(e,!0)}function _R(n){const i=n.canvas2d(512,640),r=n.canvas2d(512,640),s=Ri(i),o=Ri(r),a=Ts(83);s.fillStyle="#d8ceb4",s.fillRect(0,0,512,640),o.fillStyle="#888",o.fillRect(0,0,512,640);for(let l=0;l<2600;l+=1){const u=a();s.fillStyle=u<.5?"rgba(120, 96, 60, 0.07)":"rgba(255, 250, 235, 0.1)",s.fillRect(a()*512,a()*640,2+a()*7,1+a()*2),o.fillStyle=u<.5?"rgba(0, 0, 0, 0.12)":"rgba(255, 255, 255, 0.12)",o.fillRect(a()*512,a()*640,2+a()*6,1+a()*2)}s.strokeStyle="rgba(66, 112, 132, 0.32)",s.lineWidth=1;for(let l=32;l<512;l+=32)s.beginPath(),s.moveTo(l,0),s.lineTo(l,640),s.stroke();for(let l=32;l<640;l+=32)s.beginPath(),s.moveTo(0,l),s.lineTo(512,l),s.stroke();for(const l of[0,1.6]){s.strokeStyle=l===0?"rgba(44, 40, 46, 0.8)":"rgba(44, 40, 46, 0.4)",s.lineWidth=3;const u=f=>{s.beginPath(),f.forEach(([d,p],g)=>{g===0?s.moveTo(d+l,p-l):s.lineTo(d+l,p-l)}),s.stroke()},c=(f,d)=>{s.beginPath(),s.arc(f+l,d-l,26,0,Math.PI*2),s.stroke(),u([[f-18,d-18],[f+18,d+18]]),u([[f-18,d+18],[f+18,d-18]])};u([[64,300],[64,128],[224,128]]),c(250,128),u([[276,128],[416,128],[416,254]]),c(416,280),u([[416,306],[416,480],[262,480]]),u([[262,456],[262,504]]),u([[262,480],[222,454],[222,506],[262,480]]),u([[222,480],[64,480],[64,340]]),u([[36,300],[92,300]]),u([[50,320],[78,320]]),u([[36,340],[92,340]]),u([[224,280],[330,280]]),u([[312,268],[332,280],[312,292]])}return{map:fn(i,!0),bump:fn(r,!1)}}function xR(n){const e=n.canvas2d(512,308),t=Ri(e);t.fillStyle="#e6dcc4",t.fillRect(0,0,512,308);const i=Bi(256,5,5,4,229);for(let a=0;a<308;a+=4)for(let l=0;l<512;l+=4)t.fillStyle=`rgba(110, 78, 40, ${(i[a%256*256+l%256]*.24).toFixed(3)})`,t.fillRect(l,a,4,4);const r=256,s=274,o=.78;t.lineWidth=16,t.strokeStyle="#d99a17",t.beginPath(),t.arc(r,s,196,-Math.PI/2+o*.62,-Math.PI/2+o),t.stroke(),t.strokeStyle="#2a2622",t.lineWidth=4,t.beginPath(),t.arc(r,s,184,-Math.PI/2-o,-Math.PI/2+o),t.stroke();for(let a=0;a<=20;a+=1){const l=-Math.PI/2-o+a/20*o*2,u=a%5===0;t.lineWidth=u?6:3,t.beginPath(),t.moveTo(r+Math.cos(l)*184,s+Math.sin(l)*184),t.lineTo(r+Math.cos(l)*(u?222:206),s+Math.sin(l)*(u?222:206)),t.stroke()}t.fillStyle="#2a2622",t.beginPath();for(const[a,l]of[[8,-34],[-16,6],[-2,6],[-8,36],[16,-6],[2,-6]])t.lineTo(r+a,186+l);return t.closePath(),t.fill(),fn(e,!0)}function yR(n){const e=n.canvas2d(128,128),t=Ri(e);return t.beginPath(),t.moveTo(4,66),t.quadraticCurveTo(44,-6,122,12),t.quadraticCurveTo(128,62,82,76),t.quadraticCurveTo(98,118,58,124),t.quadraticCurveTo(20,116,4,66),t.closePath(),t.fillStyle="#b9a07c",t.fill(),t.save(),t.clip(),t.lineWidth=7,["#7c6244","#d9c6a2","#8a6d4c","#cdb78f"].forEach((i,r)=>{t.strokeStyle=i,t.beginPath(),t.arc(4,66,34+r*23,-1.4,1.4),t.stroke()}),t.restore(),t.fillStyle="#3a2a1c",t.beginPath(),t.arc(86,42,9,0,Math.PI*2),t.fill(),t.fillStyle="#efe2c2",t.beginPath(),t.arc(86,42,4,0,Math.PI*2),t.fill(),fn(e,!0)}const ru=190,Yf=26,Gs=3,SR=`
attribute vec4 aSeed;
uniform float uTime;
uniform float uScale;
varying float vGlow;
void main() {
  vec3 p = position;
  p.x += sin(uTime * (0.07 + aSeed.x * 0.09) + aSeed.y * 6.28) * 1.3;
  p.z += cos(uTime * (0.06 + aSeed.y * 0.08) + aSeed.z * 6.28) * 1.1;
  p.y = mod(p.y - uTime * (0.03 + aSeed.z * 0.05), 5.0) + 0.3;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  // Brightest in the lamp's pool, and a slow glint as each one turns over.
  float pool = smoothstep(9.0, 2.0, length(p.xz + vec2(p.y * 0.4, -p.y * 0.33)));
  float ends = smoothstep(0.3, 1.0, p.y) * smoothstep(5.3, 4.2, p.y);
  vGlow = pool * ends * (0.35 + 0.65 * pow(0.5 + 0.5 * sin(uTime * (0.5 + aSeed.w) + aSeed.x * 40.0), 3.0));
  gl_PointSize = (0.022 + aSeed.w * 0.03) * uScale / max(0.1, -mv.z);
  gl_Position = projectionMatrix * mv;
}`,MR=`
varying float vGlow;
void main() {
  float a = smoothstep(1.0, 0.1, length(gl_PointCoord - 0.5) * 2.0);
  gl_FragColor = vec4(vec3(1.0, 0.8, 0.55) * a * vGlow * 0.5, 1.0);
  #include <colorspace_fragment>
}`,wR=`
attribute vec3 aSeed;
attribute float aSource;
uniform float uTime;
uniform float uScale;
uniform vec4 uFrom[${Gs}];
varying float vFade;
varying float vSpin;
varying float vKind;
void main() {
  vec4 from = aSource < 0.5 ? uFrom[0] : (aSource < 1.5 ? uFrom[1] : uFrom[2]);
  float wisp = aSource < 0.5 ? 1.0 : (aSource < 1.5 ? 0.45 : 0.9);
  float life = fract(uTime * (0.16 + aSeed.x * 0.06) + aSeed.y);
  vec3 p = from.xyz;
  p.y += life * (1.5 + aSeed.z * 0.5);
  float curl = life * life;
  p.x += sin(life * 5.0 + uTime * 0.5 + aSeed.z * 2.0) * curl * 0.4 + (aSeed.z - 0.5) * 0.3 * wisp;
  p.z += cos(life * 4.0 + uTime * 0.4 + aSeed.x * 2.0) * curl * 0.3 + (aSeed.x - 0.5) * 0.3 * wisp;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vFade = from.w * smoothstep(0.0, 0.18, life) * pow(1.0 - life, 1.5);
  vSpin = aSeed.y * 6.28 + uTime * (aSeed.x - 0.5);
  vKind = aSource;
  gl_PointSize = (0.22 + life * 0.75) * (0.6 + wisp * 0.6) * uScale / max(0.1, -mv.z);
  gl_Position = projectionMatrix * mv;
}`,ER=`
varying float vFade;
varying float vSpin;
varying float vKind;
void main() {
  vec2 q = gl_PointCoord - 0.5;
  q = mat2(cos(vSpin), -sin(vSpin), sin(vSpin), cos(vSpin)) * q;
  float d = length(q) * 2.0;
  float lump = 0.75 + 0.25 * sin(q.x * 13.0) * cos(q.y * 11.0);
  float a = smoothstep(1.0, 0.0, d) * lump * vFade;
  vec3 colour = vKind > 1.5 ? vec3(0.2, 0.13, 0.13) : vec3(0.62, 0.55, 0.5);
  gl_FragColor = vec4(colour, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;class TR{constructor(e){this.group=new zt,this.dustGeometry=new Ot,this.dustUniforms={uTime:{value:0},uScale:{value:600}},this.from=Array.from({length:Gs},()=>new Pt(0,0,0,0)),this.moth=new zt,this.wings=[],this.spot=new U(3,2,-2),this.aim=new U,this.pace=new U,this.perch=new U(3,.8,-1),this.clock=0,this.beat=0,this.startled=0,this.kit=e;const t=(c,f)=>new tn(Float32Array.from({length:c*f},()=>Math.random()),f),i=new Float32Array(ru*3);for(let c=0;c<ru;c+=1)i.set([(Math.random()*2-1)*8,Math.random()*5,(Math.random()*2-1)*6.5],c*3);this.dustGeometry.setAttribute("position",new tn(i,3)),this.dustGeometry.setAttribute("aSeed",t(ru,4));const r=new Dd(this.dustGeometry,new an({uniforms:this.dustUniforms,vertexShader:SR,fragmentShader:MR,blending:cr,transparent:!0,depthWrite:!1}));r.frustumCulled=!1,r.renderOrder=6,this.vapourUniforms={uTime:{value:0},uScale:{value:600},uFrom:{value:this.from}};const s=new Ot;s.setAttribute("position",new tn(new Float32Array(Yf*Gs*3),3)),s.setAttribute("aSeed",t(Yf*Gs,3)),s.setAttribute("aSource",new tn(Float32Array.from({length:Yf*Gs},(c,f)=>f%Gs),1));const o=new Dd(s,new an({uniforms:this.vapourUniforms,vertexShader:wR,fragmentShader:ER,transparent:!0,depthWrite:!1}));o.frustumCulled=!1,o.renderOrder=4;const a=Yr(e,241,40,.8),l=new it(new ul(.03,.11,4,10).rotateX(Math.PI/2),new ut({color:9073492,bumpMap:a,bumpScale:.5,roughness:.95}));l.castShadow=!0;const u=new ut({map:yR(e),bumpMap:a,bumpScale:.2,roughness:.9,side:ai,alphaTest:.5});for(const c of[-1,1]){const f=new it(new hi(.22,.24).translate(.11,0,0).rotateX(-Math.PI/2).scale(c,1,1),u);f.castShadow=!0,this.wings.push(f)}this.moth.add(l,...this.wings),this.group.add(r,o,this.moth)}place(e,t){this.from[0].set(e.x,e.y,e.z,.3),this.from[1].set(t.x,t.y,t.z,.34),this.perch.set(e.x+.36,e.y+.1,e.z+.28)}startle(){this.startled=1}update(e,t,i,r,s){s||(this.clock+=e);const o=i/(2*Math.tan(r*Math.PI/360));this.dustUniforms.uTime.value=this.clock,this.dustUniforms.uScale.value=o,this.vapourUniforms.uTime.value=this.clock,this.vapourUniforms.uScale.value=o,this.dustGeometry.setDrawRange(0,this.kit.quality==="low"?60:this.kit.quality==="medium"?120:ru);const a=t.find(u=>u.red),l=this.from[2];a&&l.set(a.x,1,a.z,l.w),l.w+=((a?.55:0)-l.w)*(1-Math.exp(-e*3)),this.fly(e,t,s)}fly(e,t,i){this.startled=Math.max(0,this.startled-e*.4);let r=null;for(const u of t)!u.red&&u.glow>.5&&(!r||u.x+u.z*.3>r.x+r.z*.3)&&(r=u);if(i){this.moth.position.copy(this.perch),this.moth.rotation.set(0,.7,0),this.wings[0].rotation.z=-.25,this.wings[1].rotation.z=.25;return}const s=this.clock;if(r){const u=.62+Math.sin(s*.7)*.2+this.startled*1.1;this.aim.set(r.x+Math.cos(s*2.3)*u+Math.sin(s*5.1)*.14,1.35+Math.sin(s*3.1)*.22+this.startled*.7,r.z+Math.sin(s*2.3)*u*.8+Math.cos(s*4.3)*.14)}else this.aim.copy(this.perch),this.aim.y+=this.startled*1.4;const o=this.spot.distanceTo(this.aim),a=!r&&o<.05&&this.startled===0;if(!a&&(this.pace.lerp(this.aim.clone().sub(this.spot).multiplyScalar(r?3.4:2.2).clampLength(0,3.6),1-Math.exp(-e*5)),this.spot.addScaledVector(this.pace,e),this.pace.x*this.pace.x+this.pace.z*this.pace.z>.02)){const u=Math.atan2(this.pace.x,this.pace.z),c=Math.atan2(Math.sin(u-this.moth.rotation.y),Math.cos(u-this.moth.rotation.y));this.moth.rotation.y+=c*(1-Math.exp(-e*7))}this.moth.position.copy(this.spot),this.beat+=e*(a?1.6:52);const l=a?.35+Math.sin(this.beat)*.2:Math.sin(this.beat)*1.05;a||(this.moth.position.y+=Math.sin(this.beat)*.02),this.wings[0].rotation.z=-l,this.wings[1].rotation.z=l}}const qo=new U;function ii(n,e,t,i,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;qo.copy(e),qo[i]=0,qo.normalize();const u=.5*o/(o+a),c=1-qo.angleTo(n)/l;return Math.sign(qo[t])===1?c*u:a/(o+a)+u+u*(1-c)}class Kn extends un{constructor(e=1,t=1,i=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new U,u=new U,c=new U(e,t,i).divideScalar(2).subScalar(s),f=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,g=f.length/6,_=new U,m=.5/o;for(let h=0,v=0;h<f.length;h+=3,v+=2)switch(l.fromArray(f,h),u.copy(l),u.x-=Math.sign(u.x)*m,u.y-=Math.sign(u.y)*m,u.z-=Math.sign(u.z)*m,u.normalize(),f[h+0]=c.x*Math.sign(l.x)+u.x*s,f[h+1]=c.y*Math.sign(l.y)+u.y*s,f[h+2]=c.z*Math.sign(l.z)+u.z*s,d[h+0]=u.x,d[h+1]=u.y,d[h+2]=u.z,Math.floor(h/g)){case 0:_.set(1,0,0),p[v+0]=ii(_,u,"z","y",s,i),p[v+1]=1-ii(_,u,"y","z",s,t);break;case 1:_.set(-1,0,0),p[v+0]=1-ii(_,u,"z","y",s,i),p[v+1]=1-ii(_,u,"y","z",s,t);break;case 2:_.set(0,1,0),p[v+0]=1-ii(_,u,"x","z",s,e),p[v+1]=ii(_,u,"z","x",s,i);break;case 3:_.set(0,-1,0),p[v+0]=1-ii(_,u,"x","z",s,e),p[v+1]=1-ii(_,u,"z","x",s,i);break;case 4:_.set(0,0,1),p[v+0]=1-ii(_,u,"x","y",s,e),p[v+1]=1-ii(_,u,"y","x",s,t);break;case 5:_.set(0,0,-1),p[v+0]=ii(_,u,"x","y",s,e),p[v+1]=1-ii(_,u,"y","x",s,t);break}}static fromJSON(e){return new Kn(e.width,e.height,e.depth,e.segments,e.radius)}}function wy(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Ot;l.morphTargetsRelative=a;let u=0;for(let c=0;c<n.length;++c){const f=n[c];let d=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in f.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(f.attributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in f.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(f.morphAttributes[g]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,g,c),u+=g}}if(t){let c=0;const f=[];for(let d=0;d<n.length;++d){const p=n[d].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+c);c+=n[d].attributes.position.count}l.setIndex(f)}for(const c in s){const f=zg(s[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,f)}for(const c in o){const f=o[c][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<f;++d){const p=[];for(let _=0;_<o[c].length;++_)p.push(o[c][_][d]);const g=zg(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}}return l}function zg(n){let e,t,i,r=-1,s=0;for(let u=0;u<n.length;++u){const c=n[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}const o=new e(s),a=new tn(o,t,i);let l=0;for(let u=0;u<n.length;++u){const c=n[u];if(c.isInterleavedBufferAttribute){const f=l/t;for(let d=0,p=c.count;d<p;d++)for(let g=0;g<t;g++){const _=c.getComponent(d,g);a.setComponent(d+f,g,_)}}else o.set(c.array,l);l+=c.count*t}return r!==void 0&&(a.gpuType=r),a}const mc=1,Bd=2,Ey=[0,1,2,3],gc=[0,1,0,-1],vc=[-1,0,1,0],AR={straight:[0,2],bend:[0,1],splitter:[3,0,1],bulb:[0],lamp:[0,2],diode:[2],dark:[0,1,2,3],switch:[]},bR={straight:[0,2],bend:[0,1],splitter:[3,0,1],bulb:[],lamp:[0,2],diode:[0],dark:[],switch:[]},RR=new Map([["|",["straight",0]],["-",["straight",1]],["L",["bend",0]],["F",["bend",1]],["7",["bend",2]],["J",["bend",3]],["u",["splitter",0]],["r",["splitter",1]],["d",["splitter",2]],["l",["splitter",3]],["N",["bulb",0]],["E",["bulb",1]],["S",["bulb",2]],["W",["bulb",3]],["I",["lamp",0]],["H",["lamp",1]],["^",["diode",0]],[">",["diode",1]],["v",["diode",2]],["<",["diode",3]],["x",["dark",0]],["A",["switch",0]],["B",["switch",0]]]);function Ty(n,e,t=[]){const i=[];return n.forEach((r,s)=>{for(let o=0;o<r.length;o+=1){const a=RR.get(r[o]);if(!a){i.push(null);continue}const[l,u]=a,c=s<t.length?t[s][o]:".",f=r[o]==="A"||c==="a"?mc:r[o]==="B"||c==="b"?Bd:c==="c"?mc+Bd:0;i.push({kind:l,turn:u,links:f,bolted:c!=="."||_c(l)||l==="dark"})}}),{width:n[0].length,height:n.length,pieces:i,feed:e}}function _c(n){return n==="bulb"||n==="lamp"}function CR(n,e,t){return AR[n].some(i=>(i+e)%4===t)}function Hd(n,e,t){return bR[n].some(i=>(i+e)%4===t)}function Ay(n){return n===0?2:n===1?3:n===2?0:1}function PR(n,e,t){const i=e%n.width+gc[t],r=Math.floor(e/n.width)+vc[t];return i<0||r<0||i>=n.width||r>=n.height?-1:r*n.width+i}function su(n,e){const t=n.pieces.length,i=new Array(t).fill(-1),r=new Array(t).fill(-1),s=new Array(t).fill(0),o=[],a=[],l=(p,g,_)=>{const m=p<0?null:n.pieces[p];if(!(!m||i[p]>=0)){if(!CR(m.kind,e[p],g)){Hd(m.kind,e[p],g)&&a.push(p);return}i[p]=_<0?0:i[_]+1,r[p]=_,s[p]=g,o.push(p)}};l(n.feed.y*n.width+n.feed.x,n.feed.side,-1);for(let p=0;p<o.length;p+=1){const g=o[p],_=n.pieces[g];if(_)for(const m of Ey)Hd(_.kind,e[g],m)&&l(PR(n,g,m),Ay(m),g)}let u=0,c=0,f=0,d=0;return n.pieces.forEach((p,g)=>{if(!p)return;const _=i[g]>=0?1:0;_c(p.kind)&&(c+=1,u+=_),p.kind==="dark"&&(f+=1,d+=_)}),{depth:i,from:r,entry:s,lit:u,bulbs:c,dark:f,spoiled:d,blocked:a}}class Bg{constructor(e){this.count=0,this.history=[],this.layout=e,this.turns=e.pieces.map(t=>(t==null?void 0:t.turn)??0),this.flow=su(e,this.turns)}get solved(){return this.flow.lit===this.flow.bulbs&&this.flow.spoiled===0}turn(e){const t=this.layout.pieces[e];return!t||t.bolted?!1:(this.rotate(e,1),this.count+=1,this.history.push({turned:e}),this.flow=su(this.layout,this.turns),!0)}rotate(e,t){const{pieces:i}=this.layout,r=i[e],s=r&&r.kind==="switch"?r.links:0;i.forEach((o,a)=>{(a===e||o&&o.kind!=="switch"&&o.links&s)&&(this.turns[a]=(this.turns[a]+t)%4)})}undo(){const e=this.history.pop();return e?("turned"in e?(this.rotate(e.turned,3),this.count-=1):(e.before.forEach((t,i)=>{this.turns[i]=t}),this.count=e.count),this.flow=su(this.layout,this.turns),!0):!1}restart(){return this.count===0?!1:(this.history.push({before:this.turns.slice(),count:this.count}),this.layout.pieces.forEach((e,t)=>{this.turns[t]=(e==null?void 0:e.turn)??0}),this.count=0,this.flow=su(this.layout,this.turns),!0)}}const nl=.2,Rt=.38,ys=.4,il=.93,Gd=.062,Hg=[["round",mc],["square",Bd]];function Dn(n){const e=il/2;return[new It(Gd,Gd,e,12).rotateX(Math.PI/2).translate(0,0,-e/2).rotateY(-n*Math.PI/2),Vd(n)]}function Vd(n){return new un(.2,.09,.09).translate(0,0,-.43500000000000005).rotateY(-n*Math.PI/2)}function yr(n){return dl(n,ys)}function dl(n,e){const t=wy(n.map(i=>i.index?i.toNonIndexed():i));return t.translate(0,e,0),t}function LR(){return new xn(.5,Gd,12,18,Math.PI/2).rotateX(Math.PI/2).rotateY(-Math.PI/2).translate(.5,0,-.5).scale(il,1,il)}function ou(n,e){return dl(e.map(t=>{const i=t===0||t===3?-.34:.34,r=t<2?-.34:.34;return(n==="round"?new It(.095,.105,.08,20):new un(.175,.08,.175)).translate(i,0,r)}),Rt+.03)}function IR(){const n=new zc([[-.19,-.17],[.19,-.17],[0,.13]].map(([t,i])=>new ge(t,i))),e=new cl(n,{depth:.03,bevelEnabled:!1}).rotateX(-Math.PI/2);return dl([e,new un(.38,.03,.075).translate(0,.015,-.17)],ys+.1)}function NR(){const n=()=>new xn(.33,.021,8,24,Math.PI).scale(1,1.72,1);return dl([n().rotateY(Math.PI/4),n().rotateY(-Math.PI/4),new xn(.31,.021,8,32).rotateX(Math.PI/2).translate(0,.27,0),new xn(.33,.026,8,32).rotateX(Math.PI/2)],Rt+.06)}function DR(){const n=(e,t)=>new It(.045,.05,.03,14).translate(e,.375,t);return dl([new Kn(.56,.3,.2,2,.02).translate(.2,.205,0),new Kn(.2,.3,.56,2,.02).translate(0,.205,.2),n(.37,0),n(0,.37),n(0,0)],0)}function UR(n){const e=Og(n,!1),t=Og(n,!0),i=hR(n);i.map.repeat.set(.25,.25),i.bump.repeat.set(.25,.25);const r=Yr(n,83,24,.7),s=new It(.17,.2,.12,24);return{wire:{straight:yr([...Dn(0),...Dn(2)]),bend:yr([LR(),Vd(0),Vd(1)]),splitter:yr([...Dn(3),...Dn(0),...Dn(1),s]),bulb:yr(Dn(0)),lamp:yr([...Dn(0),...Dn(2)]),diode:yr([...Dn(0),...Dn(2)]),dark:yr([...Dn(0),...Dn(1),...Dn(2),...Dn(3)]),switch:yr([new It(.36,.38,.03,32).translate(0,-.01,0)])},tile:new Kn(il,Rt-nl+.04,il,3,.045).translate(0,(Rt+nl-.04)/2,0),studs:{round:{whole:ou("round",[0,1,2,3]),half:ou("round",[0,2])},square:{whole:ou("square",[0,1,2,3]),half:ou("square",[1,3])}},dial:{round:new It(.29,.33,.2,40).translate(0,Rt+.13,0),square:new Kn(.54,.2,.54,3,.04).translate(0,Rt+.13,0)},pointer:new Kn(.1,.12,.42,2,.03).translate(0,Rt+.27,-.05),mark:{round:new ut({color:14697599,bumpMap:r,bumpScale:.3,roughness:.45,emissive:16727942,emissiveIntensity:.12}),square:new ut({color:8834122,bumpMap:r,bumpScale:.3,roughness:.45,emissive:8847162,emissiveIntensity:.08})},block:new Kn(.5,.2,.5,3,.05).translate(0,ys,0),arrow:IR(),strap:DR(),cage:NR(),socket:new It(.19,.23,.2,28).translate(0,Rt+.1,0),glass:new wo([[.001,.5],[.12,.485],[.22,.42],[.265,.31],[.25,.19],[.19,.09],[.15,0]].map(([o,a])=>new ge(o,a)),32).translate(0,Rt+.17,0),filament:new xn(.085,.02,8,24).rotateX(Math.PI/2).translate(0,Rt+.44,0),halo:new hi(3,3).rotateX(-Math.PI/2),loose:new ut({map:e.map,bumpMap:e.bump,bumpScale:1.2,roughness:.62,metalness:.05}),bolted:new ut({map:t.map,bumpMap:t.bump,bumpScale:1.6,roughness:.5,metalness:.45}),brass:new ut({color:13214810,bumpMap:r,bumpScale:.25,roughness:.36,metalness:.9}),board:new ut({map:i.map,bumpMap:i.bump,bumpScale:1,roughness:.55,metalness:.1}),rail:new ut({color:3354671,bumpMap:r,bumpScale:.8,roughness:.42,metalness:.35}),copper:new ut({color:12745288,bumpMap:r,bumpScale:.4,roughness:.38,metalness:.75,emissive:16751116,emissiveIntensity:0}),bulb:new ut({color:14674154,bumpMap:r,bumpScale:.1,roughness:.08,metalness:0,transparent:!0,opacity:.42,emissive:16762173,emissiveIntensity:0}),haloLight:new Vi({map:kg(n),color:16759098,transparent:!0,opacity:0,blending:cr,depthWrite:!1,fog:!1}),smoked:new ut({color:4865891,bumpMap:r,bumpScale:.1,roughness:.12,metalness:0,transparent:!0,opacity:.72,emissive:16720912,emissiveIntensity:0}),redLight:new Vi({map:kg(n),color:16723992,transparent:!0,opacity:0,blending:cr,depthWrite:!1,fog:!1}),paint:new ut({color:15853778,bumpMap:r,bumpScale:.3,roughness:.55,emissive:16722450,emissiveIntensity:0}),bakelite:new ut({color:1907228,bumpMap:r,bumpScale:.5,roughness:.4,metalness:.1}),steel:new ut({color:12830928,bumpMap:r,bumpScale:.4,roughness:.3,metalness:.85})}}function FR(n,e,t,i){const r=Yr(n,149,30,.7),s=Yr(n,151,60,.6),o=(se,ue)=>new ut({color:se,bumpMap:r,bumpScale:.5,roughness:ue}),a=(se,ue)=>{const ce=new zt,ve=new Map;for(const[ke,Le]of se){const Ve=ke.index?ke.toNonIndexed():ke,We=ve.get(Le);We?We.push(Ve):ve.set(Le,[Ve])}return ve.forEach((ke,Le)=>{const Ve=new it(ke.length===1?ke[0]:wy(ke),Le);Ve.castShadow=!0,Ve.receiveShadow=!0,ce.add(Ve)}),ue&&ce.add(ue),ce},l=(se,ue)=>new wo(se.map(([ce,ve])=>new ge(ce,ve)),ue),u=(se,ue,ce)=>new ja(new dc(se.map(([ve,ke,Le])=>new U(ve,ke,Le))),ue,ce,8),c=o(11109720,.86),f=[[l([[.16,0],[.7,0],[.715,.035],[.7,.07],[.16,.07]],40),c],[l([[.16,.66],[.7,.66],[.715,.695],[.7,.73],[.16,.73]],40),c],[new It(.17,.17,.72,24,1,!0).translate(0,.36,0),c],[new Ka(.165,24).rotateX(-Math.PI/2).translate(0,.02,0),o(1709330,.9)],[u([[.5,.3,.12],[.72,.24,.3],[.95,.06,.2],[1.2,.05,-.15],[1.1,.05,-.5],[1.32,.05,-.66]],40,.035),e.copper]];for(let se=0;se<9;se+=1)f.push([new xn(.52+se%2*.02,.036,8,40).rotateX(Math.PI/2).translate(0,.1+se*.065,0),e.copper]);const d=a(f,i(2,2,!0)),p=l([[.001,0],[.13,.01],[.17,.1],[.15,.3],[.17,.75],[.14,.92],[.09,1],[.001,1]],8),g=a([[p.rotateZ(Math.PI/2).translate(0,.17,0),o(2060171,.34)],[new xn(.155,.03,8,24).rotateY(Math.PI/2).translate(-.3,.17,0),o(1582636,.8)],[new xn(.165,.03,8,24).rotateY(Math.PI/2).translate(-.62,.17,0),o(1582636,.8)],[new It(.045,.045,1.3,16).rotateZ(Math.PI/2).translate(.64,.17,0),t],[new un(.2,.03,.11).translate(1.36,.17,0),t]],i(2.7,.62,!0)),_=new ut({map:gR(n),bumpMap:s,bumpScale:.12,roughness:.24,metalness:0}),m=a([[l([[.001,.02],[.36,.02],[.42,.07],[.46,.3],[.47,.8],[.455,.84],[.43,.82],[.42,.62]],44),_],[new xn(.22,.06,12,24,Math.PI*1.1).rotateZ(-Math.PI*.55).translate(.47,.44,0),_],[new Ka(.43,40).rotateX(-Math.PI/2).translate(0,.7,0),new ut({map:vR(n),bumpMap:s,bumpScale:.06,roughness:.16})]],i(1.5,1.5,!0)),h=new ut({color:9136722,bumpMap:s,bumpScale:.3,roughness:.42,metalness:.6,emissive:16734740,emissiveIntensity:1.1}),v=o(2902627,.5),y=.34,S=se=>se.rotateZ(-Math.PI/2+y).translate(0,.5,0),T=[];for(let se=0;se<=96;se+=1){const ue=se/96*Math.PI*2*7,ce=.15+se/96*.1;T.push([Math.cos(ue)*ce,.86-se/96*.78,Math.sin(ue)*ce])}const E=a([[new Kn(.86,.12,.62,3,.05).translate(.42,.06,0),o(2303531,.55)],[new It(.03,.03,.62,10).translate(.52,.4,0),t],[new Kn(.34,.1,.4,3,.04).translate(.16,.15,0),o(13216058,.95)],[S(new ja(new dc(T.map(([se,ue,ce])=>new U(se,ue,ce))),190,.017,6)),t],[S(new It(.055,.06,.72,16).translate(0,.36,0)),t],[S(l([[.001,1.02],[.018,1],[.045,.84],[.048,.7],[.001,.7]],16)),h],[S(l([[.001,.02],[.13,.02],[.15,-.04],[.105,-.12],[.1,-.6],[.13,-.95],[.1,-1.06],[.001,-1.08]],24)),v],[S(new xn(.112,.022,8,24).rotateX(Math.PI/2).translate(0,-.2,0)),o(14186026,.5)],[u([[-.98,.15,0],[-1.3,.05,.05],[-1.9,.045,.5],[-2.8,.045,.1],[-4.2,.045,.8],[-7,.045,-.4],[-12,.045,.6]],90,.045),o(1776415,.75)]],i(2.5,.95,!0)),x=_R(n),M=l([[.001,0],[.05,0],[.05,1.5],[.012,1.68],[.001,1.7]],6).rotateZ(Math.PI/2).rotateY(.6),N=Array.from({length:12},(se,ue)=>[new xn(.07,.014,6,16).rotateY(.2).translate(-1.05+ue*.19,.07,-1.42),t]),P=a([[new Kn(2.34,.05,2.9,2,.02).translate(0,.03,0),o(8204074,.7)],[new un(2.2,.05,2.76).translate(0,.075,0),o(14274488,.95)],[new hi(2.2,2.76).rotateX(-Math.PI/2).translate(0,.102,0),new ut({map:x.map,bumpMap:x.bump,bumpScale:.35,roughness:.94})],[M.translate(.95,.155,.35),o(14852636,.45)],...N],i(2.9,3.4,!1)),R=new ut({map:xR(n),bumpMap:s,bumpScale:.05,roughness:.6,emissive:16767392,emissiveIntensity:.12}),I=.34,C=a([[new Kn(1.5,.5,1.24,4,.09).translate(0,.27,0),o(3752511,.5)],[new Kn(1.36,.14,.9,3,.05).rotateX(I).translate(0,.52,-.1),e.bakelite],[new hi(1.2,.72).rotateX(-Math.PI/2).rotateX(I).translate(0,.596,-.073),R],[new It(.09,.1,.09,24).translate(-.4,.55,.47),e.brass],[new It(.09,.1,.09,24).translate(.4,.55,.47),e.brass],[new It(.13,.15,.1,6).translate(0,.55,.47),e.bakelite],[u([[-.4,.58,.5],[-.46,.5,.75],[-.62,.06,.95],[-1.05,.05,1.05],[-1.3,.05,.8]],32,.032),o(10234656,.55)],[u([[.4,.58,.5],[.44,.5,.75],[.5,.06,1],[.9,.05,1.2],[1.3,.05,1]],32,.032),o(1776415,.55)]],i(2.1,1.8,!1)),b=new zt;b.position.set(0,.52,.21),b.rotation.x=I;const D=new it(new un(.022,.016,.6).translate(0,.14,-.28),o(11740698,.5));D.castShadow=!0,b.add(D),C.add(b);const B=[{name:"iron",group:E,reach:1.5},{name:"mug",group:m,reach:.95},{name:"book",group:P,reach:1.95},{name:"meter",group:C,reach:1.35},{name:"spool",group:d,reach:1.25},{name:"driver",group:g,reach:1.5}],k=[],G=o(13810059,.6),H=o(8010514,.6),O=o(1118481,.6),X=o(12597547,.6);for(let se=0;se<9;se+=1)se%4<2?k.push(a([[new It(.1,.07,.06,18).rotateZ(Math.PI/2).translate(-.16,.1,0),t],[new It(.035,.03,.32,10).rotateZ(Math.PI/2).translate(.02,.09,0),t],...[0,1,2,3].map(ue=>[new xn(.036,.009,6,12).rotateY(Math.PI/2+.2).translate(-.02+ue*.05,.09,0),t])],i(.62,.32,!0))):k.push(a([[new ul(.08,.26,6,16).rotateZ(Math.PI/2).translate(0,.085,0),G],[new It(.014,.014,.9,6).rotateZ(Math.PI/2).translate(0,.085,0),t],...[H,O,X].map((ue,ce)=>[new It(.083,.083,.035,18).rotateZ(Math.PI/2).translate(-.09+ce*.08,.085,0),ue])],i(.8,.34,!0)));const fe=new U,Pe=new U;let K=0,me=0;return{groups:[...B.map(se=>se.group),...k],steam:fe,smoke:Pe,arrange(se,ue,ce){const ve=se.width/2,ke=se.height/2,Le={mug:[ve+1.75,-ke+.35,-.5],meter:[ve+1.95,Math.max(-ke+2.15,-.3),-.22],spool:[ve+1.7,Math.max(-ke+4.1,ke-.7),.5],driver:[ve*.35,ke+1.75,.12],iron:[-ve-2.3,Math.min(-ke-.55,ue.z-2.9),.5],book:[-ve-2.9,Math.max(ke+.5,ue.z+2.5),.3]},Ve={mug:[ve-.8,-ke-1.5,-.4],iron:[-ve+.6,-ke-1.7,.3],spool:[.6,-ke-3.6,.9],meter:[ve-1.1,ke+1.45,-.12],book:[-ve+.3,ke+2.35,.2],driver:[-ve+.1,-ke-3.6,.2]},We=[[ue.x,ue.z,1.1]];for(const{name:Q,group:ne,reach:te}of B){const[de,Ue,Ce]=ce?Ve[Q]:Le[Q];ne.position.set(de,0,Ue),ne.rotation.y=Ce,ne.updateMatrixWorld(),We.push([de,Ue,te])}fe.set(0,.78,0).applyMatrix4(m.matrixWorld),Pe.set(Math.cos(y)*1,.5+Math.sin(y)*1,0).applyMatrix4(E.matrixWorld);const oe=Ts(se.width*31+se.height+(ce?7:0));for(const Q of k){let ne=0,te=0;for(let de=0;de<60;de+=1){ne=(oe()*2-1)*(ve+(ce?1.2:4.6)),te=(oe()*2-1)*(ke+(ce?4.6:1.7));const Ue=Math.abs(ne)<ve+.75&&Math.abs(te)<ke+.75,Ce=!ce&&ne>ve-1.5&&te>ke+.2;if(!Ue&&!Ce&&We.every(([Ye,Ke,et])=>Math.hypot(Ye-ne,Ke-te)>et+.35))break}Q.position.set(ne,0,te),Q.rotation.y=oe()*Math.PI*2,We.push([ne,te,.3])}},update(se,ue,ce,ve){const ke=Math.max(1,Math.ceil(se/.012));for(let Le=0;Le<ke;Le+=1)me+=((ce-K)*90-me*9)*(se/ke),K+=me*(se/ke);b.rotation.y=.78-Math.max(-.05,Math.min(1.06,K))*1.56+(ve?0:Math.sin(ue*23)*.008*ce),h.emissiveIntensity=1.1+(ve?0:Math.sin(ue*1.7)*.25)}}}const Sr=256,OR=54,Gg=1150,kR=1/15;class zR{constructor(e){this.drops=[],this.since=0,this.flash=-1,this.kit=e;const t=e.canvas2d(Sr,Sr);this.pen=t.getContext("2d"),this.texture=new Kx(t),this.texture.colorSpace=Un,this.light=new fy(7647487,Gg,60,.42,.25,2),this.light.position.set(13,13,-13),this.light.target.position.set(.6,0,-.4),this.light.map=this.texture;for(let i=0;i<OR;i+=1)this.drops.push({x:Math.random(),y:Math.random(),speed:0,size:2+Math.random()*3.4,hold:Math.random()*3});this.draw()}flicker(){this.flash=0}update(e,t){let i=1;if(this.flash>=0){this.flash+=e;const r=this.flash;i+=(Math.exp(-r*7)*1.5+(r>.22?Math.exp(-(r-.22)*4)*1.1:0))*Math.min(1,r*14),r>1.6&&(this.flash=-1)}if(this.light.intensity=Gg*(t?1:i),!(t||this.kit.quality==="low")&&(this.since+=e,!(this.since<kR))){for(const r of this.drops)r.hold-=this.since,!(r.hold>0)&&(r.speed=Math.min(.5,r.speed+this.since*(.2+r.size*.12)),r.y+=r.speed*this.since,r.x+=(Math.random()-.5)*.004,Math.random()<this.since*1.4&&(r.speed=0,r.hold=Math.random()*2.2),r.y>1.05&&(r.y=-.05,r.x=Math.random(),r.speed=0,r.size=2+Math.random()*3.4));this.since=0,this.draw()}}draw(){const e=this.pen;e.globalCompositeOperation="source-over",e.fillStyle="#000",e.fillRect(0,0,Sr,Sr);const t=48,i=42,r=14;for(let s=0;s<4;s+=1)for(let o=0;o<3;o+=1){const a=Sr/2+(o-1.5)*(t+r)+r/2,l=Sr/2+(s-2)*(i+r)+r/2;for(let u=0;u<5;u+=1){const c=40+u*38;e.fillStyle=`rgb(${c}, ${c}, ${c})`,e.fillRect(a+u,l+u,t-u*2,i-u*2)}}e.globalCompositeOperation="multiply";for(const s of this.drops){const o=s.x*Sr,a=s.y*Sr;e.fillStyle="rgba(60, 70, 90, 0.35)",e.fillRect(o-s.size*.35,a-34,s.size*.7,34),e.fillStyle="rgba(40, 46, 60, 0.75)",e.beginPath(),e.arc(o,a,s.size,0,Math.PI*2),e.fill()}this.texture.needsUpdate=!0}}const Vg=.86,zs=.62,Wg=1.12,Xg={low:2,medium:4,high:6},Bs=112,Yg=854800,qg=540;function BR(){const n=new nm,e=(t,i,r,s,o,a,l,u)=>{const c=new it(new hi(s,o),new Vi({color:new qe(t,i,r),side:ai}));c.position.set(a,l,u),c.lookAt(0,0,0),n.add(c)};n.add(new it(new un(20,14,20),new Vi({color:new qe(.16,.12,.1),side:Cn}))),e(.34,.2,.11,19,19,0,-6.8,.01),e(16,11,6,3.4,3.4,-3,6,2);for(const[t,i]of[[-1.3,3.4],[1.3,3.4],[-1.3,.8],[1.3,.8]])e(1.6,2.6,4.2,2.2,2.2,6+t,i+1,-8);return e(1.1,.8,.5,1.2,7,-9,1,-3),e(.7,.6,.55,7,1,2,3,9.4),n}function HR(n,e,t){e.background=new qe(Yg);const i=new tm(Yg,20,60);e.fog=i;const r=new tl(n.renderer);e.environment=r.fromScene(BR(),.03).texture,e.environmentIntensity=.5,r.dispose();const s=fR(n);s.map.repeat.set(Bs/12,Bs/12),s.bump.repeat.set(Bs/12,Bs/12);const o=new it(new hi(Bs,Bs).rotateX(-Math.PI/2),new ut({map:s.map,bumpMap:s.bump,bumpScale:2.6,roughness:.66}));o.receiveShadow=!0,e.add(o);const a=new uy(10466536,3810324,.3);e.add(a);const l=new fy(16768170,qg,60,.5,.95,2);l.position.set(-6,15,5),l.target.position.set(0,0,0),l.castShadow=!0,l.shadow.camera.near=6,l.shadow.camera.far=32,l.shadow.bias=-6e-4,l.shadow.normalBias=.02,l.shadow.radius=2.6,e.add(l,l.target);const u=new zR(n);e.add(u.light,u.light.target);const c=Array.from({length:Xg.high},()=>{const C=new hE(16758858,0,5.5,1.7);return C.position.y=1.1,e.add(C),C}),f=[!1,!0].map(C=>new Vi({map:pR(n,C),color:656643,transparent:!0,opacity:.5,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),d=new hi(1,1).rotateX(-Math.PI/2),p=(C,b,D)=>{const B=new it(d,f[D?1:0]);return B.scale.set(C,1,b),B.position.y=.008,B},g=p(1,1,!1);e.add(g);let _=null;const m=()=>{var b;if(n.quality===_)return;_=n.quality;const C=_==="high"?2048:1024;l.shadow.mapSize.x!==C&&(l.shadow.mapSize.setScalar(C),(b=l.shadow.map)==null||b.dispose(),l.shadow.map=null),c.forEach((D,B)=>{D.visible=B<Xg[n.quality]});for(const D of f)D.opacity=_==="low"?.8:.5};m();const h=(C,b)=>(C.castShadow=!0,C.receiveShadow=!0,b.add(C),C),v=new zt;e.add(v);const y=Yr(n,131,18,.6),S=new ut({map:dR(n),bumpMap:y,bumpScale:.3,roughness:.36,metalness:.25}),T=new ut({color:12172998,bumpMap:y,bumpScale:.6,roughness:.3,metalness:.9});h(new it(new It(zs,zs,.7,48,1,!0),S),v).position.y=.41;for(const C of[.05,.77])h(new it(new It(zs+.012,zs+.012,.06,48),T),v).position.y=C;h(new it(new It(.5,.52,.07,48),t.brass),v).position.y=Vg-.035,v.add(p(1.75,1.75,!0));const E=t.copper.clone(),x=new ut({color:10234656,bumpMap:y,bumpScale:.3,roughness:.5}),M=h(new it(new Ot,x),e),N=h(new it(new un(.34,.13,.26),E),e),P=FR(n,t,T,p);e.add(...P.groups);const R=new U;let I=0;return{stand:R,plug:N.position,steam:P.steam,smoke:P.smoke,arrange(C,b){const{x:D,y:B,side:k}=C.feed,G=gc[k],H=vc[k],O=D-(C.width-1)/2+G*.5,X=B-(C.height-1)/2+H*.5;R.set(O+G*Wg,Vg,X+H*Wg),v.position.set(R.x,0,R.z),v.rotation.y=.5,N.position.set(O+G*.13,ys-.02,X+H*.13),N.rotation.y=-k*Math.PI/2+Math.PI/2;const fe=new U(R.x-G*(zs-.04),.76,R.z-H*(zs-.04)+.1),Pe=new dc([fe,new U(fe.x-G*.14,.82,fe.z+.06),new U(O+G*.3,.56,X+H*.3+.05),new U(O+G*.12,ys,X+H*.12)]);M.geometry.dispose(),M.geometry=new ja(Pe,24,.055,10),l.angle=.34+Math.max(C.width,C.height)*.022,g.scale.set(C.width+1.5,1,C.height+1.5),P.arrange(C,R,b)},shine(C){c.forEach((b,D)=>{const B=D<C.length?C[D]:null;b.intensity=B?B.glow*(3.6+I*4):0,B&&(b.color.setHex(B.red?16726556:16758858),b.position.set(B.x,nl+.95,B.z))})},surge(){I=1},flicker(){u.flicker()},haze(C){i.near=C+1.5,i.far=C+30},update(C,b,D,B){m(),I=Math.max(0,I-C*.9),l.intensity=qg*(1-D*.16),E.emissiveIntensity=1.15+I*.8+(B?0:Math.sin(b*19)*.05),u.update(C,B),P.update(C,b,D,B)}}}const GR=.055,VR=16,WR=7,XR=6.5,$g=[3,.5,.2],YR=new qe(15853778),qR=new qe(14166042);class $R{constructor(e,t,i,r,s,o){this.group=new zt,this.made=[],this.pulses=[],this.pointed=0,this.age=0,this.leaving=0,this.layout=e,this.sparks=s,this.events=o,this.flow=i;const{width:a,height:l}=e,u=(_,m)=>{const h=new it(_,m);return h.castShadow=!0,h.receiveShadow=!0,h},c=new it(this.keep(new un(a+.12,nl,l+.12)),r.board);c.position.y=nl/2;const f=c.geometry.attributes.uv;for(let _=0;_<f.count;_+=1)f.setXY(_,f.getX(_)*a,f.getY(_)*l);this.add(c);for(const _ of[-1,1]){const m=new it(this.keep(new un(a+.44,.34,.16)),r.rail);m.position.set(0,.17,_*(l/2+.14));const h=new it(this.keep(new un(.16,.34,l+.12)),r.rail);h.position.set(_*(a/2+.14),.17,0),this.add(m),this.add(h)}for(let _=0;_<4;_+=1){const m=u(r.strap,r.brass);m.position.set((_===0||_===3?-1:1)*(a/2+.14),0,(_<2?-1:1)*(l/2+.14)),m.rotation.y=-_*Math.PI/2,this.group.add(m)}const d=new Map;this.marks=Hg.map(([_,m])=>{const h=this.keep(r.mark[_].clone());return d.set(_,h),{bit:m,material:h,rest:h.emissiveIntensity,flash:0,near:0}}),this.tiles=e.pieces.map((_,m)=>{if(!_)return null;const h=new zt,v=this.xOf(m),y=this.zOf(m),S=_.kind==="dark",T=_c(_.kind)||S,E=this.keep(r.copper.clone()),x=new it(r.tile,_.bolted?r.bolted:r.loose);x.castShadow=!0,x.receiveShadow=!0;const M=new it(r.wire[_.kind],E);M.castShadow=!0,M.receiveShadow=!0,h.add(x,M);let N=null,P=null;if(T){const I=new it(r.socket,r.brass);I.castShadow=!0,N=this.keep((S?r.smoked:r.bulb).clone());const C=new it(r.glass,N);C.castShadow=!0,C.renderOrder=2,P=this.keep((S?r.redLight:r.haloLight).clone());const b=new it(r.halo,P);b.position.y=Rt+.03,b.renderOrder=1,h.add(I,new it(r.filament,E),C,b),S&&h.add(u(r.cage,r.steel))}let R=null;_.kind==="diode"&&(R=this.keep(r.paint.clone()),h.add(u(r.block,r.bakelite),u(r.arrow,R)));for(const[I,C]of Hg){const b=d.get(I);!b||!(_.links&C)||(_.kind==="switch"?h.add(u(r.dial[I],b),u(r.pointer,r.bakelite)):h.add(u(_.links===C?r.studs[I].whole:r.studs[I].half,b)))}return h.position.set(v,0,y),h.rotation.y=-t[m]*Math.PI/2,this.group.add(h),{kind:_.kind,x:v,z:y,group:h,wire:E,glass:N,halo:P,arrow:R,links:_.links,blocked:!1,contact:0,jolt:0,angle:t[m],wanted:t[m],live:!1,wait:0,glow:0,shake:0,swell:0,drop:.25+(v+y+(a+l)/2)*.045,hopIn:-1,hop:0,landed:!1}});const p=this.keep(new Bc(.085,12,8)),g=this.keep(new Vi({color:new qe(5,4,2.2),fog:!1}));for(let _=0;_<WR;_+=1){const m=new it(p,g);m.visible=!1,this.group.add(m),this.pulses.push({mesh:m,path:[],last:-1,at:0,rest:.4+_*.35})}this.show(t,i)}keep(e){return this.made.push(e),e}add(e){e.castShadow=!0,e.receiveShadow=!0,this.group.add(e)}get laid(){return this.age>.6+(this.layout.width+this.layout.height)*.045}xOf(e){return e%this.layout.width-(this.layout.width-1)/2}zOf(e){return Math.floor(e/this.layout.width)-(this.layout.height-1)/2}show(e,t){this.flow=t;let i=1/0,r=null;this.tiles.forEach((s,o)=>{s&&t.depth[o]>=0&&!s.live&&(i=Math.min(i,t.depth[o]))});for(let s=0;s<this.tiles.length;s+=1){const o=this.tiles[s];if(!o)continue;let a=((e[s]-o.wanted)%4+4)%4;a===3&&(a=-1),o.wanted+=a,a!==0&&(o.contact=1);const l=t.depth[s]>=0;l&&!o.live&&(o.wait=.13+(t.depth[s]-i)*GR),o.live=l;const u=t.blocked.includes(s);u&&!o.blocked&&(o.jolt=1,r=o),o.blocked=u}r&&this.events.blocked(r.x,r.z);for(const s of this.pulses)s.path=[],s.rest=.45+Math.random()*.9}refuse(e){const t=this.tiles[e];t&&(t.shake=1,this.flash(t.links))}flash(e){for(const t of this.marks)t.bit&e&&(t.flash=1)}point(e){var t;this.pointed=((t=this.tiles[e])==null?void 0:t.links)??0}linked(e){const t=[];for(const i of this.tiles)i&&i.kind!=="switch"&&i.links&e&&t.push({x:i.x,z:i.z});return t}rejoice(){this.tiles.forEach((e,t)=>{e&&this.flow.depth[t]>=0&&(e.hopIn=this.flow.depth[t]*.05)})}leave(){this.leaving===0&&(this.leaving=.001)}burning(){const e=[];for(const t of this.tiles)t&&t.halo&&t.glow>.01&&e.push({x:t.x,z:t.z,glow:t.glow,red:t.kind==="dark"});return e}update(e,t,i){this.age+=e,this.leaving>0&&(this.leaving+=e);for(const r of this.marks)r.flash=Math.max(0,r.flash-e*2.4),r.near+=((this.pointed&r.bit?1:0)-r.near)*(1-Math.exp(-e*14)),r.material.emissiveIntensity=r.rest+r.near*(.55+(i?0:Math.sin(t*5)*.12))+r.flash*1.1;for(const r of this.tiles){if(!r)continue;r.angle+=(r.wanted-r.angle)*(1-Math.exp(-e*VR));const s=Math.min(1,Math.abs(r.wanted-r.angle)*2.2);if(r.shake=Math.max(0,r.shake-e*4),r.swell=Math.max(0,r.swell-e*2.2),r.contact=Math.max(0,r.contact-e*4.5),r.jolt=Math.max(0,r.jolt-e*1.6),r.arrow){if(r.blocked&&!i&&Math.random()<e*2.2){const f=r.angle*Math.PI/2;this.sparks.burst(r.x+Math.sin(f)*.42,ys+.05,r.z-Math.cos(f)*.42,4,1.5,.35,.09,$g)}r.arrow.color.lerpColors(YR,qR,r.blocked?1:0),r.arrow.emissiveIntensity=r.blocked?.35+r.jolt*(i?.5:1.2+Math.sin(t*40)*.5):0}r.group.rotation.y=-r.angle*Math.PI/2+Math.sin(r.shake*18)*r.shake*.09;const o=i?1:Math.min(1,Math.max(0,(this.age-r.drop)/.35)),a=o<.72?Math.pow(o/.72,2):1-Math.sin((o-.72)/.28*Math.PI)*.05;!r.landed&&o>=.72&&(r.landed=!0,this.events.landed(r.x)),r.hopIn>=0&&(r.hopIn-=e,r.hopIn<0&&(r.hop=1)),r.hop=Math.max(0,r.hop-e*3.2);const l=this.leaving>0?Math.min(1,Math.max(0,(this.leaving-r.drop*.6+.12)/.22)):0;r.group.position.y=(i?0:(1-a)*1.6)+s*.13+(i?0:Math.sin(r.hop*Math.PI)*.22)+(i?0:l*.8),r.group.scale.setScalar(Math.max(.001,(.6+a*.4)*(o>0?1:0)*(1-l)*(1-s*.06))),r.live&&r.wait>0&&this.laid&&(r.wait-=e,r.wait<=0&&r.halo&&(r.swell=1,r.kind==="dark"?(r.shake=1,this.sparks.burst(r.x,Rt+.5,r.z,i?4:16,2.4,.5,.11,$g),this.events.spoiled(r.x,r.z)):(this.sparks.burst(r.x,Rt+.4,r.z,i?6:22,3.2,.6,.13),this.events.lit(this.tiles.filter(f=>f&&_c(f.kind)&&f.live&&f.wait<=0).length,r.x,r.z))));const u=r.live&&r.wait<=0?1:0;r.glow+=(u-r.glow)*(1-Math.exp(-e*(u?18:11)));const c=1+Math.sin(t*21+r.x*3+r.z*5)*(i?0:.06);r.wire.emissiveIntensity=r.glow*(1.25+r.hop*1.2)*c+r.contact*(1-r.glow)*.5,r.glass&&r.halo&&(r.glass.emissiveIntensity=r.glow*(1.7+r.swell*1.6),r.glass.opacity=(r.kind==="dark"?.72:.42)+r.glow*(r.kind==="dark"?.2:.5),r.halo.opacity=r.glow*(.22+r.swell*.35))}this.run(e,i)}run(e,t){for(const i of this.pulses){if(i.path.length===0){i.mesh.visible=!1,i.rest-=e,i.rest<=0&&this.send(i);continue}if(i.at+=e*XR,i.at>=i.path.length){const{x:r,y:s,z:o}=i.mesh.position;i.last!==-1&&!t&&(this.sparks.burst(r,s+.03,o,4,1.7,.4,.09),this.events.spat(r)),i.path=[],i.rest=.3+Math.random()*.8;continue}this.placePulse(i)}}send(e){const{depth:t,from:i}=this.flow,r=t.map((u,c)=>c).filter(u=>t[u]>=0&&!i.includes(u));if(r.length===0||this.leaving>0||this.tiles.some(u=>u&&u.live&&u.wait>0)){e.rest=.3;return}let s=r[Math.floor(Math.random()*r.length)];const o=this.tiles[s],a=o?Ey.filter(u=>u!==this.flow.entry[s]&&Hd(o.kind,o.wanted&3,u)):[];e.last=a.length>0?a[Math.floor(Math.random()*a.length)]:-1;const l=[];for(;s>=0;)l.unshift(s),s=i[s];e.path=l,e.at=0,this.placePulse(e)}placePulse(e){const t=Math.floor(e.at),i=e.path[t],r=this.tiles[i];if(!r)return;const s=e.at-t,o=this.flow.entry[i],a=t===e.path.length-1?e.last:Ay(this.flow.entry[e.path[t+1]]),l=(1-s)*(1-s)*.5,u=s*s*.5;e.mesh.visible=!0,e.mesh.position.set(r.x+gc[o]*l+(a<0?0:gc[a]*u),ys+.02,r.z+vc[o]*l+(a<0?0:vc[a]*u))}dispose(){this.group.removeFromParent();for(const e of this.made)e.dispose()}}const KR=.3,JR=.13,ZR=.5,Mr=.62,QR=.17,jR=.3;class e3{constructor(){this.x=0,this.y=0,this.leanX=0,this.leanY=0,this.width=1,this.height=1,this.stepX=0,this.stepY=0,this.repeatIn=0,this.still=0,this.free=!1,this.pending=!1}place(e,t,i,r){this.x=e,this.y=t,this.width=i,this.height=r,this.leanX=0,this.leanY=0,this.stepX=0,this.stepY=0}update(e,t){const i=this.x,r=this.y,s=Math.abs(t.move.x),o=Math.abs(t.move.y);let a=0,l=0;if(Math.max(s,o)>ZR&&(s>o?a=Math.sign(t.move.x):l=-Math.sign(t.move.y)),a===0&&l===0)this.repeatIn=0;else{this.repeatIn-=e;const f=a!==this.stepX||l!==this.stepY;(f||this.repeatIn<=0)&&(this.shift(a,l),this.leanX=0,this.leanY=0,this.repeatIn=f?KR:JR)}this.stepX=a,this.stepY=l;const{x:u,y:c}=t.look;if(u!==0||c!==0){const f=t.device==="touch"?jR:QR;for(this.leanX+=u/f,this.leanY-=c/f,this.still=0;this.leanX>Mr&&this.x<this.width-1;)this.x+=1,this.leanX-=1;for(;this.leanX<-Mr&&this.x>0;)this.x-=1,this.leanX+=1;for(;this.leanY>Mr&&this.y<this.height-1;)this.y+=1,this.leanY-=1;for(;this.leanY<-Mr&&this.y>0;)this.y-=1,this.leanY+=1;this.leanX=Math.max(-Mr,Math.min(Mr,this.leanX)),this.leanY=Math.max(-Mr,Math.min(Mr,this.leanY))}else if(this.still+=e,this.still>.4){const f=Math.exp(-e*6);this.leanX*=f,this.leanY*=f}return this.x!==i||this.y!==r}presses(e){const t=e.look.x!==0||e.look.y!==0,i=e.held("primary");t&&!i&&!e.held("secondary")&&(this.free=!0);let r=e.pressed("jump");return e.pressed("primary")?this.free||e.device!=="keyboard"?r=!0:this.pending=!0:this.pending&&(t?this.pending=!1:i||(this.pending=!1,r=!0)),r&&(this.leanX=0,this.leanY=0),{turn:r,undo:e.pressed("secondary"),restart:e.pressed("use")}}shift(e,t){this.x=Math.max(0,Math.min(this.width-1,this.x+e)),this.y=Math.max(0,Math.min(this.height-1,this.y+t))}}const $o=22,ri=12,t3=12,n3=26,au=[3.4,2.1,.55],i3=[3.2,.7,1.7],r3=[1.5,3,.7],s3=[3.4,.55,.25],o3=`
attribute vec4 aColor;
attribute float aSide;
varying vec4 vColor;
varying float vSide;
void main() {
  vColor = aColor;
  vSide = aSide;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,a3=`
varying vec4 vColor;
varying float vSide;
void main() {
  float d = 1.0 - abs(vSide);
  float core = smoothstep(0.55, 1.0, d);
  gl_FragColor = vec4((vColor.rgb * d * d + vec3(2.0) * core) * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;class l3{constructor(e){this.group=new zt,this.bolts=[],this.waves=[],this.geometry=new Ot,this.position=new tn(new Float32Array($o*ri*6),3).setUsage(Sa),this.colour=new tn(new Float32Array($o*ri*8),4).setUsage(Sa),this.along=new U,this.across=new U,this.up=new U,this.joint=new U;const t=new Float32Array($o*ri*2),i=[];for(let a=0;a<$o;a+=1)for(let l=0;l<ri;l+=1){const u=(a*ri+l)*2;t[u]=-1,t[u+1]=1,l<ri-1&&i.push(u,u+1,u+2,u+1,u+3,u+2)}this.geometry.setAttribute("position",this.position),this.geometry.setAttribute("aColor",this.colour),this.geometry.setAttribute("aSide",new tn(t,1)),this.geometry.setIndex(i),this.geometry.setDrawRange(0,0);const r=new it(this.geometry,new an({vertexShader:o3,fragmentShader:a3,blending:cr,transparent:!0,depthWrite:!1,side:ai}));r.frustumCulled=!1,r.renderOrder=7,this.group.add(r);const s=mR(e),o=new hi(2,2).rotateX(-Math.PI/2);for(let a=0;a<t3;a+=1){const l=new Vi({map:s,transparent:!0,opacity:0,blending:cr,depthWrite:!1,fog:!1}),u=new it(o,l);u.visible=!1,u.renderOrder=3,this.group.add(u),this.waves.push({mesh:u,material:l,wait:0,age:0,full:0,reach:1})}}clear(){this.bolts.length=0,this.geometry.setDrawRange(0,0);for(const e of this.waves)e.full=0,e.mesh.visible=!1}bolt(e,t,i,r,s,o=0,a=0){this.bolts.length>=$o||this.bolts.push({from:e.clone(),to:t.clone(),tint:i,wait:a,life:r,full:r,width:s,bow:o,shape:[],reshape:0})}wave(e,t,i,r,s,o,a=0){const l=this.waves.find(u=>u.full===0);l&&(l.mesh.position.set(e,t,i),l.material.color.setRGB(r[0]*.28,r[1]*.28,r[2]*.28),l.wait=a,l.age=0,l.full=o,l.reach=s)}update(e,t){for(const r of this.waves){if(r.full===0)continue;if(r.wait>0){r.wait-=e;continue}r.age+=e;const s=r.age/r.full;if(s>=1){r.full=0,r.mesh.visible=!1;continue}r.mesh.visible=!0,r.mesh.scale.setScalar(.2+(1-Math.pow(1-s,2.4))*r.reach),r.material.opacity=(1-s)*(1-s)}let i=0;t.getWorldDirection(this.up).negate();for(let r=this.bolts.length-1;r>=0;r-=1){const s=this.bolts[r];if(s.wait>0){s.wait-=e;continue}if(s.life-=e,s.life<=0){this.bolts.splice(r,1);continue}s.reshape-=e,s.reshape<=0&&(s.reshape=1/n3,s.shape=Array.from({length:ri*2},()=>Math.random()*2-1)),this.along.subVectors(s.to,s.from);const o=this.along.length();this.across.crossVectors(this.along,this.up).normalize();const a=Math.min(.17,.05+o*.05),l=Math.min(1,s.life/s.full*1.8);for(let u=0;u<ri;u+=1){const c=u/(ri-1),f=Math.sin(c*Math.PI),d=(s.shape[u]+s.shape[Math.max(0,u-1)])*a*Math.min(1,f*1.6);this.joint.copy(s.from).addScaledVector(this.along,c).addScaledVector(this.across,d),this.joint.y+=f*s.bow+s.shape[ri+u]*a*.4*f;const p=s.width*(.55+f*.45)*(.6+l*.4),g=(i*ri+u)*2;this.position.setXYZ(g,this.joint.x-this.across.x*p,this.joint.y-this.across.y*p,this.joint.z-this.across.z*p),this.position.setXYZ(g+1,this.joint.x+this.across.x*p,this.joint.y+this.across.y*p,this.joint.z+this.across.z*p),this.colour.setXYZW(g,s.tint[0],s.tint[1],s.tint[2],l),this.colour.setXYZW(g+1,s.tint[0],s.tint[1],s.tint[2],l)}i+=1}this.geometry.setDrawRange(0,i*(ri-1)*6),i!==0&&(this.position.needsUpdate=!0,this.colour.needsUpdate=!0)}}const u3=5,c3=80;class f3{constructor(){this.camera=new On(32,16/9,.5,160),this.points=[],this.distance=14,this.shiftX=0,this.shiftY=0,this.snap=!0,this.lean=0}get away(){return this.distance}nudge(){this.lean=1}hold(e,t){this.points=e,this.snap=t}update(e,t,i){const{width:r,height:s,shape:o}=t,a=o==="wide"?22:8;let{left:l,top:u,right:c,bottom:f}=t.free;i&&(o==="upright"?f=u+(f-u)*.24:l+=(c-l)*.54);const d=Math.max(60,c-l-a*2),p=Math.max(60,f-u-a*2),g=k0.degToRad(o==="upright"?62:56),_=Math.sin(g),m=Math.cos(g),h=s/2/Math.tan(k0.degToRad(this.camera.fov)/2);let v=0,y=0,S=0,T=0;const E=C=>{v=1/0,y=-1/0,S=1/0,T=-1/0;for(const b of this.points){const D=Math.max(.1,C-b.y*_-b.z*m),B=b.x/D*h,k=(b.y*m-b.z*_)/D*h;v=Math.min(v,B),y=Math.max(y,B),S=Math.min(S,k),T=Math.max(T,k)}};let x=u3,M=c3;for(let C=0;C<24;C+=1){const b=(x+M)/2;E(b),y-v>d||T-S>p?x=b:M=b}E(M);const N=r/2+(v+y)/2-(l+c)/2,P=s/2-(S+T)/2-(u+f)/2,R=this.snap?1:1-Math.exp(-e*5);this.snap=!1,this.distance+=(M-this.distance)*R,this.shiftX+=(N-this.shiftX)*R,this.shiftY+=(P-this.shiftY)*R,this.lean=Math.max(0,this.lean-e*.7);const I=this.distance*(1-Math.sin(this.lean*Math.PI)*.035);this.camera.position.set(0,I*_,I*m),this.camera.lookAt(0,0,0),this.camera.setViewOffset(r,s,this.shiftX,this.shiftY,r,s)}}const wr=(n,e,t,i,r,s=[])=>({name:n,hint:e,par:t,layout:Ty(r,i,s)}),qf=Ty(["F-dW","lLNJ","Ld-W","7N|F"],{x:0,y:1,side:3}),jt=[wr("First light","The spark has to reach both bulbs at once.",9,{x:0,y:2,side:3},["L|LF","-7I-","7|-L","F-7W"]),wr("Two ways out","New piece: a splitter sends the spark down two wires.",14,{x:0,y:2,side:3},["J|l|W","-F-L.","7|r|W","|L-7.","F-J|W"]),wr("All together","New piece: a switch. Turn it, and every tile with its mark turns too.",17,{x:0,y:2,side:3},["J|u|WL","-A-7J|","d77|W-","J|LL7W","|7J-7|"],["a.....","......","..a...","..a...","......"]),wr("Shared work","Two switches now. A tile with both marks answers to both.",21,{x:0,y:3,side:3},["7|JrdF","-AJ|uW","-LBSN7","r|lFrL","L--77W","uFJ|F|"],["..c...","..a.b.","......","..c...","......","..a.b."]),wr("One way street","New piece: a diode. The spark only passes the way its arrow points.",23,{x:0,y:2,side:3},["FdL<d|W","LrFuJL|","7uJH<rL","Lr-7|-F","|L7>FJF","7|dLN|N"],[".......",".......","....#..",".......","...#...","......."]),wr("Turning point","A switch can turn a diode as well.",30,{x:0,y:3,side:3},["rL|L|JF","JFA-rN|","-Fvd|LL","r-rLJI|","J|FBS7W","|J<ud>F","Fr7|7rN"],[".....a.",".......","..ab...",".......","..c..b.","..a..#.","......."]),wr("Let it sleep","New piece: a caged bulb. It has to stay dark, and it takes a spark from any side.",39,{x:0,y:3,side:3},["rJ|WFu-7","Jl|Lx7|W","-x7Jl7ur","rLSr-rx7","-d-uNJFr","F|d||7FW","FJxd7|FJ"]),wr("Spark circuit","Turn the switches first, until the marked diode points right and the middle wire of both marked splitters points up.",45,{x:0,y:4,side:3},["r7<|rFud","--LxNJ|W","Lr|l>FBl","-xr7FddJ","ruuAI7W-","-uSrJLxd","F|lJuuuL","rlxJ>L7W"],["..a.....","........",".b..#a..","....c...","........","........","..c.....","....#b.."])],h3=.53,d3=.455,Kg=new qe(5426677),p3=new qe(16730666);function Jg(n,e,t){n.moveTo(-e+t,-e),n.lineTo(e-t,-e),n.quadraticCurveTo(e,-e,e,-e+t),n.lineTo(e,e-t),n.quadraticCurveTo(e,e,e-t,e),n.lineTo(-e+t,e),n.quadraticCurveTo(-e,e,-e,e-t),n.lineTo(-e,-e+t),n.quadraticCurveTo(-e,-e,-e+t,-e)}class m3{constructor(e){this.bump=0,this.no=0;const t=new zc;Jg(t,h3,.12);const i=new Ud;Jg(i,d3,.08),t.holes.push(i),this.material=new ut({color:4165288,emissive:Kg,emissiveIntensity:.7,bumpMap:Yr(e,171,12,.3),bumpScale:.1,roughness:.35}),this.mesh=new it(new cl(t,{depth:.05,bevelEnabled:!1}).rotateX(-Math.PI/2),this.material),this.mesh.castShadow=!0}place(e,t){this.mesh.position.set(e,Rt+.03,t)}press(){this.bump=1}refuse(){this.bump=0,this.no=1}update(e,t,i,r,s,o){this.mesh.visible=s;const a=1-Math.exp(-e*26);this.mesh.position.x+=(t-this.mesh.position.x)*a,this.mesh.position.z+=(i-this.mesh.position.z)*a,this.bump=Math.max(0,this.bump-e*6),this.no=Math.max(0,this.no-e*3),this.material.emissive.lerpColors(Kg,p3,Math.min(1,this.no*1.6)),o||(this.mesh.rotation.y=Math.sin(this.no*20)*this.no*.08),this.mesh.scale.setScalar(1+this.bump*.07+(o?0:Math.sin(r*4)*.008)),this.material.emissiveIntensity=.7+this.bump*.9+(o?0:Math.sin(r*4)*.08)}}const Ko="'Rubik', 'Segoe UI', system-ui, sans-serif",Zg=.22,Fu=3;class g3{constructor(e){this.card=null,this.box=null,this.kit=e}level(e,t,i){this.card={over:`Level ${e} of ${t}`,title:i,under:"",marks:-1,age:0,full:2.2}}lit(e,t,i){this.card={over:"",title:e,under:t,marks:i,age:0,full:2}}clear(){this.card=null}update(e,t){const{canvas:i}=this.kit.hud,r=i.getContext("2d");if(!r)return;this.box&&(r.clearRect(this.box[0],this.box[1],this.box[2],this.box[3]),this.box=null);const{card:s}=this;if(!s)return;if(s.age+=e,s.age>=s.full){this.card=null;return}const o=Math.min(1,s.age/Zg,(s.full-s.age)/Zg);this.draw(r,s,this.kit.hud.layout(),o,t)}draw(e,t,i,r,s){const{free:o,shape:a}=i,l=a==="wide"?16:10,u=o.right-o.left-l*2,c=a==="wide"?15:13;let f=a==="wide"?32:a==="upright"?26:22;const d=a==="short"?10:16,p=a==="short"?4:8,g=t.over||t.under,_=t.marks>=0?f*.36:0;e.save(),e.font=`800 ${f}px ${Ko}`;let m=e.measureText(t.title).width;m>u-d*2&&(f=Math.floor(f*(u-d*2)/m),e.font=`800 ${f}px ${Ko}`,m=e.measureText(t.title).width),e.font=`600 ${c}px ${Ko}`,m=Math.max(m,e.measureText(g).width,_*9);const h=Math.min(u,m+d*2+8),v=d*2+c+p+f+(_>0?_*2.6+p:0);if(u<80||v>o.bottom-o.top-l*2){e.restore();return}const y=(o.left+o.right)/2,S=o.top+l+(s?0:(1-r)*-6);this.box=[Math.floor(y-h/2)-2,Math.floor(S)-2,Math.ceil(h)+4,Math.ceil(v)+4],e.globalAlpha=r,e.fillStyle="rgba(20, 13, 9, 0.88)",e.beginPath(),e.roundRect(y-h/2,S,h,v,14),e.fill(),e.textAlign="center",e.textBaseline="alphabetic";let T=S+d;if(_>0){T+=_*1.3;for(let M=0;M<Fu;M+=1)this.bulb(e,y+(M-1)*_*3,T,_,M<t.marks);T+=_*1.3+p}const E=()=>{e.font=`600 ${c}px ${Ko}`,e.fillStyle="#ffcf33",e.fillText(g,y,T+c*.82),T+=c},x=()=>{e.font=`800 ${f}px ${Ko}`,e.fillStyle="#fbf3e4",e.fillText(t.title,y,T+f*.8),T+=f};t.over?(E(),T+=p,x()):(x(),T+=p,E()),e.restore()}bulb(e,t,i,r,s){if(e.lineWidth=Math.max(1.5,r*.18),e.lineCap="round",e.strokeStyle=s?"#ffcf33":"rgba(251, 243, 228, 0.5)",e.fillStyle="#ffcf33",e.beginPath(),e.arc(t,i-r*.2,r*.72,Math.PI*.75,Math.PI*2.25),e.lineTo(t+r*.3,i+r*.75),e.lineTo(t-r*.3,i+r*.75),e.closePath(),s&&e.fill(),e.stroke(),e.beginPath(),e.moveTo(t-r*.24,i+r*1.05),e.lineTo(t+r*.24,i+r*1.05),e.stroke(),!!s)for(let o=0;o<5;o+=1){const a=Math.PI*(1.08+o*.21);e.beginPath(),e.moveTo(t+Math.cos(a)*r*1.02,i-r*.2+Math.sin(a)*r*1.02),e.lineTo(t+Math.cos(a)*r*1.26,i-r*.2+Math.sin(a)*r*1.26),e.stroke()}}}const Ou={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Io{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const v3=new am(-1,1,1,-1,0,1);class _3 extends Ot{constructor(){super(),this.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ft([0,2,0,0,2,0],2))}}const x3=new _3;class um{constructor(e){this._mesh=new it(x3,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,v3)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class y3 extends Io{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof an?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=el.clone(e.uniforms),this.material=new an({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new um(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Qg extends Io{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class S3 extends Io{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class M3{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new ge);this._width=i.width,this._height=i.height,t=new Ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Pn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new y3(Ou),this.copyPass.material.blending=cs,this.timer=new mE}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Qg!==void 0&&(o instanceof Qg?i=!0:o instanceof S3&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ge);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class w3 extends Io{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new qe}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const E3={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new qe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class To extends Io{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new ge(e.x,e.y):new ge(256,256),this.clearColor=new qe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ln(s,o,{type:Pn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const f=new Ln(s,o,{type:Pn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+c,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new Ln(s,o,{type:Pn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}const a=E3;this.highPassUniforms=el.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new an({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new ge(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=el.clone(Ou.uniforms),this.blendMaterial=new an({uniforms:this.copyUniforms,vertexShader:Ou.vertexShader,fragmentShader:Ou.fragmentShader,premultipliedAlpha:!0,blending:cr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new qe,this._oldClearAlpha=1,this._basic=new Vi,this._fsQuad=new um(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new ge(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=To.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=To.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new an({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new ge(.5,.5)},direction:{value:new ge(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new an({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}To.BlurDirectionX=new ge(1,0);To.BlurDirectionY=new ge(0,1);const lu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class T3 extends Io{constructor(){super(),this.isOutputPass=!0,this.uniforms=el.clone(lu.uniforms),this.material=new ly({name:lu.name,uniforms:this.uniforms,vertexShader:lu.vertexShader,fragmentShader:lu.fragmentShader}),this._fsQuad=new um(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},lt.getTransfer(this._outputColorSpace)===vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Bp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Hp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Gp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Oc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Wp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Xp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Vp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}function A3(n,e,t){const i=new ge,r=new ge;let s=null,o=null;return a=>{if(n.quality==="low"){a.render(e,t);return}if(s&&o!==n.quality&&(s.dispose(),s=null,r.set(0,0)),a.getDrawingBufferSize(i),!s){o=n.quality;const l=new Ln(i.x,i.y,{type:Pn,samples:n.quality==="high"?4:0});s=new M3(a,l),s.addPass(new w3(e,t)),s.addPass(new To(new ge(i.x/2,i.y/2),.27,.45,1)),s.addPass(new T3)}r.equals(i)||(r.copy(i),s.setSize(i.x,i.y)),s.render()}}const b3=2.4;function R3(n){const e=Yr(n,101,40,.8),t=Yr(n,103,6,.2),i=new ut({color:16169746,bumpMap:e,bumpScale:.7,roughness:.78}),r=new ut({color:9062940,bumpMap:e,bumpScale:.7,roughness:.82}),s=new ut({color:1512207,bumpMap:e,bumpScale:.4,roughness:.6}),o=new ut({color:920330,bumpMap:t,bumpScale:.05,roughness:.12}),a=new ut({color:16777215,bumpMap:t,bumpScale:.05,roughness:.3,emissive:16777215,emissiveIntensity:.35}),l=new ut({color:14233628,bumpMap:t,bumpScale:.2,roughness:.55,emissive:16734748,emissiveIntensity:0}),u=new ut({color:13124682,bumpMap:t,bumpScale:.2,roughness:.6}),c=new Bc(1,32,24),f=new zt,d=(O,X,fe,Pe,K,me,se=1,ue=se,ce=se)=>{const ve=new it(O,X);return ve.position.set(Pe,K,me),ve.scale.set(se,ue,ce),ve.castShadow=!0,ve.receiveShadow=!0,fe.add(ve),ve},p=new zt;f.add(p);const g=[[.001,0],[.24,.01],[.37,.09],[.42,.24],[.4,.42],[.34,.6],[.28,.74],[.2,.84],[.001,.9]].map(([O,X])=>new ge(O,X));d(new wo(g,32),i,p,0,.02,0,1,1,.92);for(const[O,X]of[[.4,.385],[.57,.34]])d(new xn(X,.045,10,24,Math.PI*.62),r,p,0,O,-.012,1,1,1).rotation.set(Math.PI/2,0,Math.PI+Math.PI*.19);const _=[-1,1].map(O=>{const X=d(c,i,p,O*.21,.06,.3,.12,.075,.2);return X.rotation.y=O*.3,X}),m=[-1,1].map(O=>{const X=new zt;return X.position.set(O*.3,.62,.1),p.add(X),d(new ul(.075,.2,6,14),i,X,0,-.14,0),X}),h=new zt;h.position.set(0,.2,-.36),p.add(h);const v=(O,X)=>{const fe=new zc(O.map(([K,me])=>new ge(K,me))),Pe=new it(new cl(fe,{depth:.05,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2}),X);Pe.castShadow=!0,h.add(Pe)};v([[-.05,0],[.05,0],[.09,.2],[.22,.17],[.27,.34],[.12,.39],[.08,.26],[-.02,.28]],r),v([[.12,.39],[.27,.34],[.3,.42],[.56,.35],[.82,.98],[.4,1.12],[.3,.78],[.16,.82],[.06,.5],[.15,.47]],i),h.rotation.set(-.35,.35,-.7);const y=new zt;y.position.set(0,.96,.02),f.add(y),d(c,i,y,0,.16,0,.46,.385,.4);for(const O of[-1,1])d(c,i,y,O*.2,.02,.1,.24,.2,.26);const x=[-1,1].map(O=>{const X=new zt;return X.position.set(O*.195,.2,.345),y.add(X),d(c,o,X,0,0,0,.08,.09,.045),d(c,a,X,-.022,.036,.036,.03,.032,.018),X});d(c,s,y,0,.105,.41,.026,.016,.016);const M=[-1,1].map(O=>{const X=d(c,l,y,O*.325,.045,.265,.1,.1,.045);return X.rotation.y=O*.85,X});for(const O of[-1,1]){const X=d(new xn(.045,.009,6,14,Math.PI),s,y,O*.045,.06,.39);X.rotation.z=Math.PI}const N=d(c,u,y,0,.02,.35,.085,.001,.05),P=[-1,1].map(O=>{const X=new zt;X.position.set(O*.25,.42,-.03),y.add(X);const fe=Pe=>new wo(Pe.map(([K,me])=>new ge(K,me)),18);return d(fe([[.075,0],[.115,.14],[.12,.28],[.098,.42]]),i,X,0,-.04,0,1,1,.62),d(fe([[.098,.42],[.066,.54],[.028,.65],[.001,.69]]),s,X,0,-.04,0,1,1,.62),X});let R=0,I=1,C=0,b=0,D=0,B=0,k=0,G=2;const H=new U;return{group:f,cheeks:M,watch(O,X){R=O,I=X},notice(){k=1},cheer(){D=b3},calmDown(){D=0},get cheering(){return D>0},update(O,X,fe){D=Math.max(0,D-O);const Pe=D>0;B+=((Pe?1:0)-B)*(1-Math.exp(-O*9)),k=Math.max(0,k-O*3);const K=X*2.5%1,me=fe?0:B*Math.sin(K*Math.PI),se=fe?0:B*Math.max(0,1-K*7)*.12,ue=Math.sin(X*2.1)*.014;p.position.y=me*.3,y.position.y=.96+me*.32-se*.7+ue*1.4,p.scale.set(1+se-ue*.4,1-se+ue,1+se),f.getWorldPosition(H);const ce=Math.atan2(R-H.x,I-H.z+1.2)-f.rotation.y,ve=Pe?Math.sin(X*5)*.16:Math.max(-.75,Math.min(.75,ce*.75));C+=(ve-C)*(1-Math.exp(-O*7)),b+=((Pe?-.42:-.2)-b)*(1-Math.exp(-O*7)),y.rotation.set(b,C,B*Math.sin(X*7.8)*(fe?.04:.1)),m.forEach((Le,Ve)=>{const We=Ve===0?-1:1;Le.rotation.set(-.75*(1-B)-.3*B,0,We*(.35+B*(2.15+(fe?0:Math.sin(X*15.7)*.25))))}),P.forEach((Le,Ve)=>{const We=Ve===0?-1:1;Le.rotation.set(-.12-me*.2,0,-We*(.5-B*.2+Math.sin(X*1.3+Ve)*.04+Math.sin(k*14)*k*.12))}),_.forEach((Le,Ve)=>{Le.rotation.x=-me*.5+(Ve===0?0:.05)}),h.rotation.z=-.7+Math.sin(X*(2+B*9))*(.05+B*.12),G-=O,G<0&&(G=2+Math.random()*3.5);const ke=G<.12?.12:1-B*.45;for(const Le of x)Le.scale.y+=(ke-Le.scale.y)*Math.min(1,O*40);N.scale.y=.001+B*.075,l.emissiveIntensity=.12+B*(.9+Math.sin(X*30)*(fe?0:.3))+k*.5}}}const Jo=[-12,0,4,7],$f=[-15,0,4,9],Zo=[-19,0,5,9],uu=[-17,2,7,11],jg=[-22,2,5,9],C3=[-20,-1,4,7],Kf=[[Jo,$f,Zo,uu],[Jo,Zo,jg,uu],[$f,Zo,Jo,uu],[Jo,C3,Zo,Zo],[jg,uu,Jo,$f]],ev=[0,-2,3,-4,1,5,-3,0],P3=[-5,-3,0,2,4,7,9,12,14,16,19],cu=8,tv=["motif","answer","motif","bridge","motif","answer","rest","rest"];class L3{constructor(e){this.next=0,this.beat=0,this.tonic=0,this.round=Kf[0],this.eighth=.36,this.motif=[],this.answer=[],this.bridge=[],this.band=e,this.level(0)}get home(){return this.tonic}level(e){const t=Ts(977+e*131);this.tonic=ev[e%ev.length],this.round=Kf[e%Kf.length],this.eighth=.37-e%4*.018;const i=(r,s)=>{const o=[];let a=r;for(let l=0;l<cu;l+=1){const u=l===0?.95:l%4===0?.8:l%2===0?s:s*.55;t()>u||(o.push({at:l,degree:a}),a+=Math.floor(t()*5)-2,a<2&&(a=3),a>8&&(a=6))}return o};this.motif=i(4,.6),this.answer=[...this.motif.filter(r=>r.at<4),...i(5,.5).filter(r=>r.at>=4)],this.bridge=i(7,.45),this.beat=0}update(e,t,i,r){for(this.next<e&&(this.next=e+.05);this.next<e+t;)this.write(this.next,i,r),this.next+=this.eighth,this.beat+=1}write(e,t,i){const r=this.beat%cu,s=Math.floor(this.beat/cu),o=this.round[s%this.round.length],a=this.eighth*cu,{band:l,tonic:u}=this;r===0&&(l.chord([o[1]+u,o[2]+u,o[3]+u],e,a*1.12,.03+t*.014),l.bass(o[0]+u,e,a*.8,.1+t*.03)),r===5&&t>.2&&l.bass(o[0]+12+u,e,this.eighth*2,.045);const c=tv[s%tv.length],f=c==="motif"?this.motif:c==="answer"?this.answer:c==="bridge"?this.bridge:[];for(const{at:d,degree:p}of f){if(d!==r)continue;let g=P3[p];r%4===0&&(g=I3(g,o)),l.pluck(g+u+12,e+Math.random()*.012,.06+t*.025,Math.sin(this.beat*1.7)*.35)}t>.3&&r%2===1&&l.pluck(o[1+((r>>1)+s)%3]+u,e,.018+t*.024,-.4),t>.6&&(r===3||r===6)&&l.bell(o[1+(s+r)%3]+u+24,e,.014+t*.01,.45),i>.12&&r%2===0&&l.brush(e,(r%4===2?.05:.022)*Math.min(1,i*2.4))}}function I3(n,e){let t=n,i=99;for(let r=-12;r<=24;r+=12)for(let s=1;s<4;s+=1){const o=Math.abs(e[s]+r-n);o<i&&(i=o,t=e[s]+r)}return t}const N3=196,Er=n=>N3*Math.pow(2,n/12),nv=[0,2,4,7,9,12,14,16,19,21,24];function D3(n){const{ctx:e,out:t}=n.audio,i=e.createDynamicsCompressor();i.threshold.value=-14,i.knee.value=12,i.ratio.value=5,i.attack.value=.004,i.release.value=.18,i.connect(t);const r=(R,I)=>{const C=Math.floor(e.sampleRate*R),b=Math.floor(e.sampleRate*.1),D=e.createBuffer(I,C,e.sampleRate);for(let B=0;B<I;B+=1){const k=D.getChannelData(B);for(let G=0;G<C;G+=1)k[G]=Math.random()*2-1;for(let G=0;G<b;G+=1)k[C-b+G]=k[C-b+G]*(1-G/b)+k[G]*(G/b)}return D},o=e.createBuffer(2,Math.floor(e.sampleRate*1.7),e.sampleRate);for(let R=0;R<2;R+=1){const I=o.getChannelData(R);let C=0;for(let b=0;b<I.length;b+=1){const D=b/I.length;C+=(Math.random()*2-1-C)*(.75-D*.55),I[b]=C*Math.pow(1-D,3.6)}}const a=e.createConvolver();a.buffer=o;const l=e.createGain();l.gain.value=.34,a.connect(l).connect(i);const u=e.createGain();u.gain.value=.9,u.connect(i),u.connect(a);const c=e.createGain();c.connect(u);const f=r(1,1),d=e.createGain();d.gain.value=0,d.connect(i);const p=e.createBiquadFilter();p.type="lowpass",p.frequency.value=320,p.connect(d);for(const[R,I]of[[98,.5],[98.6,.35],[196,.2]]){const C=e.createOscillator();C.type="sawtooth",C.frequency.value=R;const b=e.createGain();b.gain.value=I,C.connect(b).connect(p),C.start()}const g=e.createBufferSource();g.buffer=r(4.3,2),g.loop=!0;const _=e.createBiquadFilter();_.type="lowpass",_.frequency.value=1900,_.Q.value=.3;const m=e.createBiquadFilter();m.type="highpass",m.frequency.value=340;const h=e.createGain();h.gain.value=0,g.connect(_).connect(m).connect(h).connect(i),g.start();const v=(R,I,C)=>{if(I===0){R.connect(C);return}const b=e.createStereoPanner();b.pan.value=Math.max(-1,Math.min(1,I)),R.connect(b).connect(C)},y=(R,I,C,b,D,B=R,k=0,G=u,H=.006)=>{const O=e.createOscillator();O.type=D,O.frequency.setValueAtTime(R,I),B!==R&&O.frequency.exponentialRampToValueAtTime(B,I+C);const X=e.createGain();X.gain.setValueAtTime(1e-4,I),X.gain.exponentialRampToValueAtTime(b,I+H),X.gain.exponentialRampToValueAtTime(1e-4,I+C),O.connect(X),v(X,k,G),O.start(I),O.stop(I+C+.02)},S=(R,I,C,b,D,B=0,k=u)=>{const G=e.createBufferSource();G.buffer=f;const H=e.createBiquadFilter();H.type="bandpass",H.frequency.value=b,H.Q.value=D;const O=e.createGain();O.gain.setValueAtTime(C,R),O.gain.exponentialRampToValueAtTime(1e-4,R+I),G.connect(H).connect(O),v(O,B,k),G.start(R,Math.random()*.5,I+.02)},T=(R,I,C,b,D,B,k)=>{const G=e.createBufferSource();G.buffer=f,G.loop=!0;const H=e.createBiquadFilter();H.type=k,H.Q.value=.8,H.frequency.setValueAtTime(D,R),H.frequency.exponentialRampToValueAtTime(B,R+I+C);const O=e.createGain();O.gain.setValueAtTime(1e-4,R),O.gain.exponentialRampToValueAtTime(b,R+I),O.gain.exponentialRampToValueAtTime(1e-4,R+I+C),G.connect(H).connect(O).connect(u),G.start(R),G.stop(R+I+C+.05)},E=(R,I,C,b=0,D=u)=>{y(Er(R),I,1.1,C,"sine",void 0,b,D),y(Er(R)*3.01,I,.22,C*.3,"sine",void 0,b,D)},x=(R,I,C,b,D)=>{const B=e.createOscillator();B.type="sawtooth",B.frequency.setValueAtTime(C,R),B.frequency.linearRampToValueAtTime(b,R+I);const k=e.createGain();k.gain.setValueAtTime(1e-4,R),k.gain.exponentialRampToValueAtTime(.5,R+.02),k.gain.setValueAtTime(.5,R+I*.6),k.gain.exponentialRampToValueAtTime(1e-4,R+I);for(const G of D){const H=e.createBiquadFilter();H.type="bandpass",H.frequency.value=G,H.Q.value=7,B.connect(H).connect(k)}v(k,-.3,u),B.start(R),B.stop(R+I+.02)},M=new L3({pluck:(R,I,C,b)=>E(R,I,C,b,c),chord:(R,I,C,b)=>{for(const D of R){const B=e.createOscillator();B.type="triangle",B.frequency.value=Er(D),B.detune.value=(Math.random()-.5)*9;const k=e.createGain();k.gain.setValueAtTime(0,I),k.gain.linearRampToValueAtTime(b,I+C*.3),k.gain.linearRampToValueAtTime(b*.7,I+C*.7),k.gain.linearRampToValueAtTime(0,I+C),B.connect(k).connect(c),B.start(I),B.stop(I+C+.02)}},bass:(R,I,C,b)=>y(Er(R),I,C,b,"triangle",void 0,0,c,.02),bell:(R,I,C,b)=>{y(Er(R),I,1.4,C,"sine",void 0,b,c),y(Er(R)*2.76,I,.5,C*.3,"sine",void 0,b,c)},brush:(R,I)=>S(R,.07,I,6200,.8,.2,c)});let N=0,P=0;return{play(R,I=0){const C=e.currentTime,b=I*.6;switch(R){case"step":S(C,.03,.12,2600,2,b);break;case"turn":{const D=.92+Math.random()*.16;S(C,.04,.5,1500*D,1.4,b),S(C+.075,.05,.65,620*D,1.2,b),y(150*D,C+.07,.09,.22,"triangle",90,b);break}case"switch":S(C,.05,.6,900,1.6,b),y(110,C,.16,.3,"triangle",62,b);for(let D=0;D<3;D+=1)S(C+.08+D*.035,.04,.45,1300-D*260,1.6,b);y(330,C+.09,.14,.08,"triangle",440,b),S(C+.03,.26,.22,3600,3,b);break;case"blocked":S(C+.12,.16,.35,2400,5,b),y(233,C+.12,.2,.09,"sawtooth",116,b);break;case"spoiled":y(155,C,.42,.15,"sawtooth",146,b),y(164,C,.42,.15,"sawtooth",155,b),S(C,.2,.3,700,2,b),T(C+.05,.1,.9,.09,5200,2600,"bandpass");break;case"refuse":y(130,C,.1,.22,"square",98,b),S(C,.05,.3,380,1,b);break;case"undo":S(C,.04,.4,700,1.4),S(C+.07,.04,.4,1500,1.4),y(420,C,.13,.1,"triangle",280);break;case"restart":for(let D=0;D<5;D+=1)S(C+D*.045,.05,.4,1700-D*240,1.4);y(520,C,.3,.12,"triangle",170);break;case"deal":S(C,.05,.17+Math.random()*.1,520+Math.random()*500,1.3,b);break;case"sweep":T(C,.28,.4,.16,500,2400,"bandpass");break;case"fizz":for(let D=0;D<3;D+=1)S(C+D*.03+Math.random()*.02,.025,.05+Math.random()*.05,3200+Math.random()*2600,2.5,b);break;case"thunder":T(C+1.2,.5,3.6,.32,170,60,"lowpass"),T(C+2.1,.3,2.4,.2,130,50,"lowpass");break;case"finish":{const D=M.home;[0,7,12,16,19,24,28,31].forEach((B,k)=>E(B+D,C+.1+k*.11,.2,k*.12-.4)),[-12,0,4,7,12].forEach(B=>y(Er(B+D),C+1,3.4,.1,"triangle",void 0,0,u,.05));break}default:{const D=M.home;c.gain.setTargetAtTime(.35,C,.05),c.gain.setTargetAtTime(1,C+1.7,.4),[0,4,7,12,16,19,24].forEach((B,k)=>E(B+12+D,C+k*.075,.2,k*.14-.42)),[-12,0,4,7,12].forEach(B=>y(Er(B+D),C+.55,1.9,.1,"triangle"))}}},ring(R,I){const C=e.currentTime;E(nv[Math.min(nv.length-1,2+R)]+12+M.home,C,.28,I*.6),S(C,.12,.3,5200,3,I*.6)},cheer(){const R=e.currentTime+.12,I=[420,2900],C=[980,1750],b=[460,1350];x(R,.11,640,700,I),x(R+.15,.12,600,640,C),x(R+.4,.11,700,780,I),x(R+.55,.12,660,720,C),x(R+.71,.46,640,900,b)},level(R){M.level(R)},update(R,I,C){if(e.state!=="running")return;const b=e.currentTime;for(N+=R,d.gain.setTargetAtTime(.01+C*.02,b,.12),h.gain.setTargetAtTime(.026+Math.sin(N*.21)*.008+Math.sin(N*.083)*.006,b,.6),P<b&&(P=b);P<b+.1+R;){const D=900+Math.random()*2200,B=.2+Math.random()*.7;S(P,.03,.03+Math.random()*.05,D,6,B),Math.random()<.3&&y(D*.7,P,.05,.012,"sine",D*.45,B),P+=.05+Math.random()*.5}M.update(b,.12+R,I,C)}}}const U3=`
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vColor = aColor;
  gl_PointSize = aSize * uScale / max(0.1, -mv.z);
  gl_Position = projectionMatrix * mv;
}`,F3=`
varying vec4 vColor;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Qo=12,O3=[2.6,1.7,.6];class k3{constructor(e){this.count=0,this.geometry=new Ot,this.uniforms={uScale:{value:600}},this.capacity=e,this.data=new Float32Array(e*Qo),this.position=new tn(new Float32Array(e*3),3).setUsage(Sa),this.colour=new tn(new Float32Array(e*4),4).setUsage(Sa),this.size=new tn(new Float32Array(e),1).setUsage(Sa),this.geometry.setAttribute("position",this.position),this.geometry.setAttribute("aColor",this.colour),this.geometry.setAttribute("aSize",this.size),this.geometry.setDrawRange(0,0),this.points=new Dd(this.geometry,new an({uniforms:this.uniforms,vertexShader:U3,fragmentShader:F3,blending:cr,depthWrite:!1,transparent:!0})),this.points.frustumCulled=!1,this.points.renderOrder=5}burst(e,t,i,r,s,o,a,l=O3){for(let u=0;u<r&&this.count<this.capacity;u+=1){const c=Math.random()*Math.PI*2,f=Math.random(),d=s*(.35+Math.random()*.65),p=Math.sqrt(1-f*f),g=o*(.5+Math.random()*.5);this.data.set([e,t,i,Math.cos(c)*p*d,f*d,Math.sin(c)*p*d,g,g,a*(.6+Math.random()*.8),l[0],l[1],l[2]],this.count*Qo),this.count+=1}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,t,i){const r=this.data;let s=0;for(;s<this.count;){const o=s*Qo;if(r[o+6]-=e,r[o+6]<=0){this.count-=1,r.copyWithin(o,this.count*Qo,(this.count+1)*Qo);continue}const a=Math.max(0,1-1.8*e);r[o+3]*=a,r[o+4]=r[o+4]*a-6*e,r[o+5]*=a,r[o]+=r[o+3]*e,r[o+1]+=r[o+4]*e,r[o+2]+=r[o+5]*e,r[o+1]<.03&&r[o+4]<0&&(r[o+1]=.03,r[o+4]*=-.4);const l=r[o+6]/r[o+7];this.position.setXYZ(s,r[o],r[o+1],r[o+2]);const u=Math.max(0,l-.7)*4;this.colour.setXYZW(s,r[o+9]+u,r[o+10]*(.7+l*.3)+u,r[o+11]*(.55+l*.45)+u,Math.min(1,l*2.2)),this.size.setX(s,r[o+8]*(.5+.5*l)),s+=1}this.geometry.setDrawRange(0,this.count),this.position.needsUpdate=!0,this.colour.needsUpdate=!0,this.size.needsUpdate=!0,this.uniforms.uScale.value=t/(2*Math.tan(i*Math.PI/360))}}const z3=500,B3=500,H3=20,jo=3,G3=1,fu=.45,V3=6,iv=55;function W3(n){const e=new nm;n.renderer.toneMappingExposure=1.08;const t=new f3,i=t.camera,r=UR(n),s=HR(n,e,r),o=new k3(n.quality==="low"?160:400),a=new m3(n),l=R3(n),u=D3(n),c=new e3,f=new l3(n),d=new TR(n),p=new g3(n);e.add(o.points,a.mesh,l.group,f.group,d.group);let g=0,_=new Bg(qf),m=null,h=-1,v=!1,y=0,S=0,T=0,E=0,x=0,M=0,N=!1,P=n.hud.layout().shape==="upright",R=iv*.6,I=0,C=!1,b=!1,D=0;const B=new U,k=new U,G=new U,H=new ge,O=()=>c.y*_.layout.width+c.x,X=Q=>Q.device==="touch"?"Drag to pick a tile, then tap Turn.":Q.device==="gamepad"?"Pick a tile with the stick and press A to turn it.":"Pick a tile with the mouse or arrow keys, then click or press Space to turn it.",fe=()=>{const{lit:Q,bulbs:ne,dark:te,spoiled:de}=_.flow;n.hud.objective(`Level ${g+1} of ${jt.length}: light ${ne} bulbs${te>0?`, keep ${te} dark`:""}`),n.hud.counter("bulbs","Bulbs lit",`${Q} / ${ne}`),n.hud.counter("dark","Kept dark",te>0?`${te-de} / ${te}`:null),n.hud.counter("turns","Turns",String(_.count)),n.hud.counter("score","Score",String(S))},Pe=()=>{for(const Q of["bulbs","dark","turns","score"])n.hud.counter(Q,"",null)},K=Q=>Q/Math.max(1,_.layout.width/2),me=(Q,ne)=>{h=-1,v=!1,b=!1,_=new Bg(Q),m==null||m.dispose(),m=new $R(_.layout,_.turns,_.flow,r,o,{lit:(ct,$e,pt)=>{f.wave($e,Rt+.05,pt,au,1.7,.7),N&&(u.ring(ct,K($e)),d.startle())},spoiled:(ct,$e)=>{f.wave(ct,Rt+.05,$e,s3,1.5,.8),N&&(u.play("spoiled",K(ct)),n.hud.say(_.flow.lit===_.flow.bulbs?"Every bulb is lit, but a caged one is too.":"A caged bulb is lit. Turn the spark away from it.",3.5))},blocked:ct=>{N&&(u.play("blocked",K(ct)),b||n.hud.say("The spark ran into the wrong end of a diode.",3.5),b=!0)},landed:ct=>{!N||I>0||(I=.035,u.play("deal",K(ct)))},spat:ct=>{!N||I>0||(I=.12,u.play("fizz",K(ct)))}}),e.add(m.group),s.arrange(_.layout,P),d.place(s.steam,s.smoke),l.group.position.copy(s.stand),l.group.rotation.y=.42;const{width:te,height:de,feed:Ue}=_.layout;c.place(Ue.x,Ue.y,te,de),a.place(m.xOf(O()),m.zOf(O()));const Ce=te/2+.25,Ye=de/2+.25,{x:Ke,y:et,z:V}=s.stand;t.hold([new U(-Ce,.3,-Ye),new U(Ce,.3,-Ye),new U(-Ce,0,Ye),new U(Ce,0,Ye),new U(Ke-.7,0,V+.6),new U(Ke-.75,et+1.2,V),new U(Ke,et+2.38,V-.25)],ne)},se=(Q,ne)=>{if(Pe(),g=Q,u.level(g),f.clear(),me(jt[g].layout,ne),p.level(g+1,jt.length,jt[g].name),!n.reducedMotion)for(let te=0;te<3;te+=1)f.bolt(k.set(s.stand.x+.32,s.stand.y+.98,s.stand.z+.24),s.plug,au,.24,.05,.1,.3+te*.16)},ue=(Q,ne,te)=>{const de=Q===mc?i3:r3;f.wave(ne,Rt+.06,te,de,1.4,.55);for(const Ue of(m==null?void 0:m.linked(Q))??[])f.wave(Ue.x,Rt+.06,Ue.z,de,.95,.5,.1),!n.reducedMotion&&(f.bolt(k.set(ne,Rt+.3,te),G.set(Ue.x,Rt+.12,Ue.z),de,.3,.045,.45),o.burst(Ue.x,Rt+.12,Ue.z,6,1.6,.35,.09,de))},ce=()=>{m==null||m.show(_.turns,_.flow),fe(),l.notice(),_.solved&&(h=0,y+=1,S+=z3+Math.max(0,B3-Math.max(0,_.count-jt[g].par)*H3),T+=_.count,_.count<=jt[g].par&&(M+=1),fe())},ve=()=>{u.play("refuse",m?K(m.xOf(O())):0),a.refuse(),m==null||m.refuse(O());const Q=_.layout.pieces[O()];Q&&(Q.links>0?n.hud.say(Q.links>2?"Bolted down. Either switch turns this tile.":"Bolted down. The switch with the same mark turns this tile.",3):Q.kind==="diode"?n.hud.say("Bolted down. This diode stays as it is.",3):n.hud.say("Bulbs are bolted down. Bring the wire to them.",3))},ke=()=>{if(a.press(),!_.turn(O())){ve();return}const Q=_.layout.pieces[O()],ne=m?m.xOf(O()):0,te=m?m.zOf(O()):0;Q&&Q.kind==="switch"?(u.play("switch",K(ne)),m==null||m.flash(Q.links),ue(Q.links,ne,te)):u.play("turn",K(ne)),ce()},Le=()=>{N=!1;const Q=jt.reduce((ne,te)=>ne+te.par,0);l.cheer(),u.play("finish"),n.end({won:!0,title:"Every board is lit",reason:T===Q?"Not one turn wasted. Pikachu could not have wired it better.":"Pikachu got the spark to every bulb on the bench.",results:[{label:"Boards lit",value:`${y} of ${jt.length}`},{label:"Turns",value:String(T)},{label:"Fewest possible",value:String(Q)},{label:"Perfect boards",value:`${M} of ${jt.length}`},{label:"Undos",value:String(E)},{label:"Restarts",value:String(x)}]})},Ve=()=>{m&&m.burning().forEach((Q,ne)=>{if(!Q.red&&(f.wave(Q.x,Rt+.05,Q.z,au,2.1,.9,ne*.09),!n.reducedMotion)){o.burst(Q.x,Rt+.6,Q.z,26,4.2,.95,.12);for(let te=0;te<2;te+=1)f.bolt(k.set(s.stand.x+.3,s.stand.y+1.1,s.stand.z+.2),G.set(Q.x,Rt+.6,Q.z),au,.34,.06,.9,ne*.09+te*.32)}})},We=(Q,ne)=>{const te=h;h+=Q,ne&&h>G3&&h<jo-fu&&(h=jo-fu);const de=y===jt.length;if(!v&&h>.55){v=!0,l.cheer(),u.play("solve"),u.cheer(),m==null||m.rejoice(),s.surge(),d.startle(),n.reducedMotion||t.nudge();const{par:Ue}=jt[g],Ce=_.count-Ue,Ye=Ce<=0?Fu:Ce<=V3?Fu-1:1;p.lit(Ye===Fu?"Perfect":Ye>1?"Well wired":"All lit",Ce<=0?`${_.count} turns, the fewest there are`:`${_.count} turns. The fewest is ${Ue}`,Ye),n.hud.say("Every bulb is lit!",2),Ve()}if(!de&&te<jo-fu&&h>=jo-fu&&(m==null||m.leave(),u.play("sweep")),!(h<jo)){if(de){Le();return}l.calmDown(),se(g+1,!1),fe(),n.hud.say(jt[g].hint,8)}},oe=Q=>{D+=Q;const ne=n.reducedMotion,{bulbs:te,depth:de}=_.flow;I=Math.max(0,I-Q);const Ue=n.hud.layout().shape==="upright";if(Ue!==P&&(P=Ue,s.arrange(_.layout,P),d.place(s.steam,s.smoke)),R-=Q,R<0&&(R=iv*(.7+Math.random()*.8),s.flicker(),u.play("thunder")),m==null||m.update(Q,D,ne),m){const Ce=m.xOf(O())+c.leanX*.22,Ye=m.zOf(O())+c.leanY*.22;a.update(Q,Ce,Ye,D,N&&h<0&&m.laid,ne),l.watch(Ce,Ye),m.point(N&&h<0?O():-1);const Ke=m.burning();s.shine(Ke),d.update(Q,Ke,H.y,i.fov,ne)}s.update(Q,D,_.flow.lit/te,ne),f.update(Q,i),p.update(Q,ne),l.update(Q,D,ne),!ne&&Math.random()<Q*(l.cheering?14:.7)&&(l.cheeks[Math.random()<.5?0:1].getWorldPosition(B),o.burst(B.x,B.y,B.z,l.cheering?5:3,1.8,.35,.09)),n.renderer.getDrawingBufferSize(H),o.update(Q,H.y,i.fov),t.update(Q,n.hud.layout(),!N),s.haze(t.away),u.update(Q,_.flow.lit/te,de.filter(Ce=>Ce>=0).length/de.length)};return me(qf,!0),{scene:e,camera:i,render:A3(n,e,i),start(){y=0,S=0,T=0,E=0,x=0,M=0,N=!0,o.clear(),l.calmDown(),se(0,!0),fe(),C=!1},update(Q,ne){C||(C=!0,n.hud.say(`${jt[0].hint} ${X(ne)}`,10));const te=c.update(Q,ne),de=c.presses(ne);h>=0?We(Q,de.turn):(te&&u.play("step"),de.turn?ke():de.undo?_.undo()?(E+=1,u.play("undo"),ce()):(u.play("refuse"),a.refuse()):de.restart&&(_.restart()?(x+=1,u.play("restart"),ce(),g===jt.length-1&&n.hud.say(jt[g].hint,8)):(u.play("refuse"),a.refuse()))),oe(Q)},idle(Q){N&&(N=!1,p.clear(),f.clear(),l.calmDown(),u.level(0),me(qf,!0)),oe(Q)},snapshot(){return{score:S,progress:y/jt.length,health:1,stats:{level:g+1,levels:jt.length,solved:y,moves:_.count,totalMoves:T+(h<0?_.count:0),fewestMoves:jt[g].par,bulbs:_.flow.bulbs,bulbsLit:_.flow.lit,bulbsToKeepDark:_.flow.dark,bulbsSpoiled:_.flow.spoiled,undos:E,restarts:x,perfect:M}}}}}const X3={title:"Spark Circuit",tagline:"A wiring puzzle with Pikachu",briefing:"A rainy night, a warm lamp and eight dark circuit boards. Turn the wire tiles until Pikachu's spark reaches every bulb on a board at once. There is no clock and no way to lose, and every move can be undone.",theme:{accent:"#ffcf33",ink:"#fbf3e4",surface:"#1b120b"},actions:{primary:"Turn",secondary:"Undo",use:"Restart"},setup:W3},Y3=["primary","secondary","jump","dash","use"],rv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],sv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},hu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},q3={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Jf=56,$3=.16;class K3{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,Jf);this.stickVector={x:s/a*(l/Jf),y:-o/a*(l/Jf)};const u=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var d,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const g of t)hu[g]&&a.add(hu[g]);for(const g of this.tapped)hu[g]&&a.add(hu[g]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const g of l){if(!g||!g.connected)continue;const _=T=>Math.abs(g.axes[T]??0)>$3?g.axes[T]:0,m=_(0),h=_(1),v=_(2),y=_(3);let S=m!==0||h!==0||v!==0||y!==0;i+=m,r-=h,s+=v*2.6*e,o-=y*1.8*e;for(const[T,E]of Object.entries(q3))(d=g.buttons[Number(T)])!=null&&d.pressed&&(a.add(E),S=!0);(p=g.buttons[9])!=null&&p.pressed&&(u=!0),S&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const f=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*f,y:o*f*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const J3=[],Zf={items:J3},ov=Zf==null?void 0:Zf.items,cm=(Array.isArray(ov)?ov:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),Z3=new Set(cm.map(n=>n.id)),av=cm.some(n=>n.kind==="coin"),du={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},Q3={low:1,medium:1.5,high:2},j3={low:1e6,medium:16e5,high:16e5},Wd=new Set,Tn=n=>(n&&Wd.size<4e3&&Wd.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...Wd],writable:!1,configurable:!1});function Ie(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function eC(n,e){var Me;await eS();let t={...du},i={},r=0;try{const z=JSON.parse(pn.loadSaved()||"{}");if(z&&typeof z=="object"){const Z=z.settings||{};t={volume:typeof Z.volume=="number"?Math.min(1,Math.max(0,Z.volume)):du.volume,sensitivity:typeof Z.sensitivity=="number"?Math.min(3,Math.max(.2,Z.sensitivity)):du.sensitivity,invertY:Z.invertY===!0,quality:["low","medium","high"].includes(Z.quality)?Z.quality:du.quality,reducedMotion:typeof Z.reducedMotion=="boolean"?Z.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},z.store&&typeof z.store=="object"&&(i=z.store),typeof z.best=="number"&&Number.isFinite(z.best)&&(r=Math.max(0,Math.floor(z.best)))}}catch{}const s=()=>pn.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=Ie("canvas",{id:"toki-view",tabindex:0}),c=Ie("canvas",{id:"toki-hud-canvas"}),f=Ie("div",{class:"toki-objective"}),d=Ie("div",{class:"toki-meters"}),p=Ie("div",{class:"toki-counters"}),g=Ie("div",{class:"toki-say",role:"status"}),_=Ie("div",{class:"toki-crosshair",hidden:!0}),m=Ie("div",{class:"toki-say-room"},[g]),h=Ie("div",{id:"toki-hud"},[f,d,p,m,_]),v=Ie("div",{class:"toki-safe"}),y=Ie("div",{class:"toki-stick",hidden:!0},[Ie("div",{class:"toki-knob"})]),S=Ie("div",{class:"toki-touch-buttons",hidden:!0}),T=Ie("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Ke()}),E=Ie("div",{id:"toki-screen",hidden:!0}),x=Ie("div",{id:"toki-shell"},[u,c,h,y,S,T,E,v]);x.style.setProperty("--accent",n.theme.accent),x.style.setProperty("--ink",n.theme.ink),x.style.setProperty("--surface",n.theme.surface),e.replaceChildren(x),document.title=n.title;const M=new cR({canvas:u,antialias:t.quality!=="low",powerPreference:"high-performance"});M.shadowMap.enabled=t.quality!=="low",M.shadowMap.type=Ex,M.toneMapping=Oc,M.info.autoReset=!1;let N=1,P=0,R=!1;const I=()=>{const z=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),Z=Math.sqrt(j3[t.quality]/z),he=Math.min(window.devicePixelRatio||1,Q3[t.quality],Z)*N;Math.abs(he-M.getPixelRatio())>.01&&M.setPixelRatio(he)};I();const C=new AudioContext,b=C.createGain(),D=C.createAnalyser();D.fftSize=512,b.gain.value=t.volume,b.connect(D),D.connect(C.destination);const B=new Float32Array(D.fftSize);let k=0;const G=new Map,H=new Map;let O=0,X=null,fe=!1;const Pe=[],K=()=>{const z=x.getBoundingClientRect(),Z=e.clientWidth||1,he=e.clientHeight||1,Y=ti=>{const pi=ti.getBoundingClientRect();return pi.width<1||pi.height<1?null:Object.freeze({left:Math.floor(pi.left-z.left),top:Math.floor(pi.top-z.top),right:Math.ceil(pi.right-z.left),bottom:Math.ceil(pi.bottom-z.top)})},_e=window.getComputedStyle(v),ze=ti=>Math.max(0,Math.round(parseFloat(ti)||0)),Se=Object.freeze({top:ze(_e.paddingTop),right:ze(_e.paddingRight),bottom:ze(_e.paddingBottom),left:ze(_e.paddingLeft)}),tt=window.getComputedStyle(x).getPropertyValue("--toki-shape").trim(),St=Y(f),bt=Y(d),Ht=Y(p),wn=Y(m),Vn=Y(S),Xi=Y(T);let Ci=Se.left,Gt=Se.top,Wn=Z-Se.right,di=he-Se.bottom;for(const ti of[St,Xi,Ht,bt,wn])ti&&(ti.top+ti.bottom<he?Gt=Math.max(Gt,ti.bottom):di=Math.min(di,ti.top));return Vn&&Vn.top<di&&Vn.bottom>Gt&&((Vn.left-Ci)*(di-Gt)>=(Wn-Ci)*(Vn.top-Gt)?Wn=Math.min(Wn,Vn.left):di=Vn.top),Wn=Math.max(Ci,Wn),di=Math.max(Gt,di),Object.freeze({width:Z,height:he,shape:tt==="upright"||tt==="short"?tt:"wide",touch:!T.hidden,inset:Se,objective:St,meters:bt,counters:Ht,say:wn,actions:Vn,pause:Xi,free:Object.freeze({left:Ci,top:Gt,right:Wn,bottom:di})})},me={layout(){return X??(X=K())},onLayout(z){typeof z=="function"&&Pe.length<8&&Pe.push(z)},objective(z){f.textContent!==z&&(X=null),f.textContent=Tn(z),f.hidden=!z},meter(z,Z,he){let Y=G.get(z);if(he===null){Y==null||Y.row.remove(),G.delete(z),X=null;return}if(!Y){X=null;const _e=Ie("div",{class:"toki-meter-fill"}),ze=Ie("div",{class:"toki-meter"},[Ie("span",{text:Tn(Z)}),Ie("div",{class:"toki-meter-track"},[_e])]);d.append(ze),Y={row:ze,fill:_e},G.set(z,Y)}Y.fill.style.width=`${Math.round(Math.min(1,Math.max(0,he))*100)}%`},counter(z,Z,he){let Y=H.get(z);if(he===null){Y==null||Y.row.remove(),H.delete(z),X=null;return}if(!Y){X=null;const _e=Ie("strong"),ze=Ie("div",{class:"toki-counter"},[Ie("span",{text:Tn(Z)}),_e]);p.append(ze),Y={row:ze,value:_e},H.set(z,Y)}Y.value.textContent!==he&&((Y.value.textContent||"").length!==he.length&&(X=null),Y.value.textContent=Tn(he))},say(z,Z=4){g.textContent=Tn(z),g.hidden=!z,X=null,window.clearTimeout(O),z&&(O=window.setTimeout(()=>{g.hidden=!0,X=null},Z*1e3))},crosshair(z){_.hidden=!z},canvas:c},se=()=>{var z;me.objective("");for(const Z of[...G.keys()])me.meter(Z,"",null);for(const Z of[...H.keys()])me.counter(Z,"",null);me.say(""),me.crosshair(!1),(z=c.getContext("2d"))==null||z.clearRect(0,0,c.width,c.height)};let ue=a?"preview":"title",ce=!1,ve={title:"",reason:"",results:[],newBest:!1};const ke=(z,Z)=>typeof z=="string"||typeof z=="number"?String(z).replace(/\s+/g," ").trim().slice(0,Z):"",Le={renderer:M,audio:{ctx:C,out:b},hud:me,owns:z=>Z3.has(z)&&pn.owns(z),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(z,Z){const he=document.createElement("canvas");return he.width=Math.max(1,Math.min(4096,Math.floor(z))),he.height=Math.max(1,Math.min(4096,Math.floor(Z))),he},end(z){if(ue!=="playing")return;ue="ended",ce=!!(z!=null&&z.won),We.releaseAll(),ne();const Z=Math.max(0,Math.floor(te.snapshot().score||0)),he=(Array.isArray(z==null?void 0:z.results)?z.results:[]).slice(0,6).map(_e=>({label:ke(_e==null?void 0:_e.label,24),value:ke(_e==null?void 0:_e.value,24)})).filter(_e=>_e.label&&_e.value),Y=Z>r;Y&&(r=Z,s()),ve={title:ke(z==null?void 0:z.title,40),reason:ke(z==null?void 0:z.reason,160),results:he,newBest:Y},pn.gameOver(Z,ce),pe("ended")},store:{get:z=>i[z],set(z,Z){z.length>32||Object.keys(i).length>=16&&!(z in i)||(i[z]=typeof Z=="string"?Z.slice(0,120):Z,s())}}};if(a){const z=(o.get("preview")||"").split(",").filter(Boolean);pn.setOwnedForPreview(z),h.hidden=!0;const Z=new nm;Z.background=new qe(1645345),Z.add(new uy(14673663,2105898,1.1));const he=new pg(16777215,2.4);he.position.set(3,5,4),he.castShadow=!0,Z.add(he);const Y=new pg(10467327,1.2);Y.position.set(-4,2,-3),Z.add(Y);const _e=new it(new Ka(1.6,48),new ut({color:2369070,roughness:.9}));_e.rotation.x=-Math.PI/2,_e.receiveShadow=!0,Z.add(_e);const ze=n.preview?n.preview(Le,z):new zt,Se=new Po().setFromObject(ze),tt=Se.getSize(new U),St=Se.getCenter(new U),bt=1.5/Math.max(tt.x,tt.y,tt.z,.001),Ht=new zt;ze.position.sub(St),Ht.add(ze),Ht.scale.setScalar(bt),Ht.position.y=tt.y*bt/2+.02,Z.add(Ht);const wn=new On(38,1,.1,50);wn.position.set(2.1,1.5,2.6),wn.lookAt(0,.7,0);const Vn=()=>{const Gt=e.clientWidth||1,Wn=e.clientHeight||1;M.setSize(Gt,Wn,!1),wn.aspect=Gt/Wn,wn.updateProjectionMatrix()};new ResizeObserver(Vn).observe(e),Vn();let Xi=0;const Ci=Gt=>{l||(Ht.rotation.y=Gt*6e-4),M.info.reset(),M.render(Z,wn),Xi+=1,pn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Xi,runSeconds:0,fps:0,triangles:M.info.render.triangles,drawCalls:M.info.render.calls,shadows:!0,look:gu,audioPeak:0,camera:[wn.position.x,wn.position.y,wn.position.z],yaw:0,pitch:0,device:"keyboard"}),Xi===3&&pn.ready(),window.requestAnimationFrame(Ci)};window.requestAnimationFrame(Ci);return}const Ve=Y3.filter(z=>typeof n.actions[z]=="string"),We=new K3({surface:u,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{ue==="playing"?Ke():ue==="paused"&&$e==="pause"&&et()},onTouch:()=>{pt=!0,Ae()},onStick:z=>{y.hidden=!z,z&&(y.style.left=`${z.x}px`,y.style.top=`${z.y}px`,y.firstElementChild.style.transform=`translate(${z.dx}px, ${z.dy}px)`)}});for(const z of Ve){const Z=Ie("button",{type:"button",class:`toki-touch toki-touch-${z}`,text:Tn(n.actions[z])}),he=Y=>_e=>{_e.preventDefault(),We.setTouchAction(z,Y)};Z.addEventListener("pointerdown",he(!0));for(const Y of["pointerup","pointercancel","pointerleave"])Z.addEventListener(Y,he(!1));S.append(Z)}let oe=!1;const Q=()=>{var z;if(We.device==="keyboard")try{const Z=u.requestPointerLock();(z=Z==null?void 0:Z.catch)==null||z.call(Z,()=>{})}catch{}},ne=()=>{document.pointerLockElement&&document.exitPointerLock(),oe=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?oe=!0:oe&&ue==="playing"&&(oe=!1,Ke())}),document.addEventListener("visibilitychange",()=>{document.hidden&&ue==="playing"&&Ke()}),u.addEventListener("pointerdown",z=>{window.focus(),ue==="playing"&&z.pointerType==="mouse"&&Q()});const te=n.setup(Le),de={};for(const z of n.options||[])de[z.id]=((Me=z.choices[0])==null?void 0:Me.id)??"";let Ue=0,Ce=0;const Ye=()=>{se(),We.releaseAll(),te.start({...de}),Ue=0,Ce=0,k=0,ue="playing",pe(null),C.resume(),pn.gameplayStart(),Q(),R=!1,P=0},Ke=()=>{ue==="playing"&&(ue="paused",We.releaseAll(),ne(),C.suspend(),pe("pause"))},et=()=>{ue==="paused"&&(ue="playing",pe(null),C.resume(),Q())},V=()=>{se(),ue="title",C.resume(),pe("title")};pn.onPause(()=>Ke()),pn.onContinue(()=>{ue!=="ended"||ce||!av||!te.resume||(We.releaseAll(),te.resume(),ue="playing",pe(null),C.resume())}),window.addEventListener("keydown",z=>{z.code!=="Enter"||z.repeat||$e!=="title"&&$e!=="ended"&&$e!=="pause"||(z.preventDefault(),$e==="pause"?et():Ye())});const ct=z=>{var Z;z&&(window.parent===window||(Z=navigator.userActivation)!=null&&Z.hasBeenActive)&&z.focus({preventScroll:!0})};let $e=null,pt=!1;function Ae(){const z=pt&&$e===null;S.hidden===z&&(X=null,fe=!0),S.hidden=!z,T.hidden=!z}let _t="title";const Fe=(z,Z,he,Y=!1)=>Ie("button",{id:z,type:"button",class:Y?"toki-button toki-primary":"toki-button",text:Z,onclick:he}),Je=(z,Z,he,Y)=>Ie("div",{class:"toki-field"},[Ie("span",{class:"toki-label",text:z}),Ie("div",{class:"toki-segmented",role:"group","aria-label":z},Z.map(_e=>Ie("button",{type:"button",class:"toki-segment","aria-pressed":String(he()===_e.id),text:_e.label,onclick:()=>{Y(_e.id),pe($e)}})))]),L=(z,Z,he,Y,_e,ze)=>{const Se=Ie("input",{type:"range",min:Z,max:he,step:Y,value:_e,"aria-label":z,oninput:()=>{ze(Number(Se.value)),s()}});return Ie("label",{class:"toki-field"},[Ie("span",{class:"toki-label",text:z}),Se])},w=(z,Z,he)=>{const Y=Ie("input",{type:"checkbox","aria-label":z,oninput:()=>{he(Y.checked),s()}});return Y.checked=Z,Ie("label",{class:"toki-field toki-toggle"},[Ie("span",{class:"toki-label",text:z}),Y])},q=()=>cm.length>0&&pn.hasStore()?Fe("toki-store","Store",()=>pn.openStore()):null;function pe(z){if($e=z,Ae(),E.hidden=z===null,E.dataset.screen=z??"",h.hidden=ue!=="playing"&&ue!=="paused",X=null,z===null){E.replaceChildren(),ct(u);return}let Z;if(z==="title")Z=Ie("div",{class:"toki-panel toki-title"},[Ie("h1",{text:Tn(n.title)}),Ie("p",{class:"toki-tagline",text:Tn(n.tagline)}),Ie("p",{class:"toki-briefing",text:Tn(n.briefing)}),...(n.options||[]).map(he=>Je(Tn(he.label),he.choices.map(Y=>({id:Y.id,label:Tn(Y.label)})),()=>de[he.id],Y=>{de[he.id]=Y})),Ie("div",{class:"toki-row"},[Fe("toki-play","Play",Ye,!0),q(),Fe("toki-settings","Settings",()=>{_t="title",pe("settings")}),Fe("toki-controls","Controls",()=>{_t="title",pe("controls")})])]);else if(z==="pause")Z=Ie("div",{class:"toki-panel"},[Ie("h2",{text:"Paused"}),Ie("div",{class:"toki-column"},[Fe("toki-resume","Resume",et,!0),q(),Fe("toki-settings","Settings",()=>{_t="pause",pe("settings")}),Fe("toki-controls","Controls",()=>{_t="pause",pe("controls")}),Fe("toki-restart","Restart",Ye),Fe("toki-title","Quit to title",V)])]);else if(z==="ended"){const he=Math.max(0,Math.floor(te.snapshot().score||0)),Y=_e=>_e.toLocaleString("en-US");Z=Ie("div",{class:`toki-panel toki-ended ${ce?"toki-won":"toki-lost"}`},[Ie("p",{class:"toki-tagline",text:ce?"Run complete":"Run over"}),Ie("h2",{text:Tn(ve.title)||(ce?"You made it":"Not this time")}),ve.reason?Ie("p",{class:"toki-briefing",text:Tn(ve.reason)}):null,Ie("div",{class:"toki-scoreline"},[Ie("div",{class:"toki-score"},[Ie("span",{class:"toki-label",text:"Score"}),Ie("strong",{text:Y(he)})]),Ie("div",{class:"toki-score toki-best"},[Ie("span",{class:"toki-label",text:ve.newBest?"New best":"Best"}),Ie("strong",{text:Y(Math.max(r,he))})])]),ve.results.length?Ie("dl",{class:"toki-results"},ve.results.flatMap(_e=>[Ie("dt",{text:Tn(_e.label)}),Ie("dd",{text:Tn(_e.value)})])):null,Ie("div",{class:"toki-row"},[Fe("toki-again","Play again",Ye,!0),!ce&&av&&te.resume&&pn.hasContinue()?Fe("toki-continue","Continue",()=>pn.offerContinue()):null,q(),Fe("toki-title","Title",V)])])}else if(z==="settings")Z=Ie("div",{class:"toki-panel"},[Ie("h2",{text:"Settings"}),L("Volume",0,1,.05,t.volume,he=>{t.volume=he,b.gain.value=he}),L("Look sensitivity",.2,3,.1,t.sensitivity,he=>{t.sensitivity=he}),w("Invert look up and down",t.invertY,he=>{t.invertY=he}),Je("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,he=>{t.quality=he,M.shadowMap.enabled=he!=="low",N=1,R=!1,P=0,I(),s()}),w("Reduce motion",t.reducedMotion,he=>{t.reducedMotion=he}),Ie("div",{class:"toki-row"},[Fe("toki-back","Back",()=>pe(_t),!0)])]);else{const he=[["Move",rv[0][1],"Left stick"],["Look",rv[1][1],"Right stick"],...Ve.map(Y=>[n.actions[Y],sv[Y].keyboard,sv[Y].controller]),["Pause","Esc or P","Start"]];Z=Ie("div",{class:"toki-panel"},[Ie("h2",{text:"Controls"}),Ie("table",{class:"toki-table"},[Ie("thead",{},[Ie("tr",{},[Ie("th",{text:""}),Ie("th",{text:"Keyboard and mouse"}),Ie("th",{text:"Controller"})])]),Ie("tbody",{},he.map(([Y,_e,ze])=>Ie("tr",{},[Ie("th",{text:Y}),Ie("td",{text:_e}),Ie("td",{text:ze})])))]),Ie("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ie("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ie("div",{class:"toki-row"},[Fe("toki-back","Back",()=>pe(_t),!0)])])}E.replaceChildren(Z),E.scrollTop=0,ct(Z.querySelector(".toki-primary"))}const le=()=>{var he;const z=e.clientWidth||1,Z=e.clientHeight||1;I(),M.setSize(z,Z,!1),te.camera.aspect=z/Z,te.camera.updateProjectionMatrix(),c.width=z,c.height=Z,X=null,fe=!0,(he=te.resize)==null||he.call(te,z,Z)};new ResizeObserver(le).observe(e),le();const we=new U,Ee=new U;let ie=gu;const ae=()=>{const z=te.scene,Z={...gu,environment:z.environment!==null,fog:z.fog!==null,post:typeof te.render=="function"};return z.traverseVisible(he=>{if(he instanceof fl){Z.lights+=1,he.castShadow&&(Z.shadowLights+=1);return}if(!(he instanceof it))return;Z.meshes+=1,he.castShadow&&(Z.casters+=1);const Y=Array.isArray(he.material)?he.material[0]:he.material;Y&&(Y instanceof ut?(Z.lit+=1,(Y.map||Y.bumpMap||Y.normalMap||Y.roughnessMap)&&(Z.textured+=1),(Y.bumpMap||Y.normalMap)&&(Z.relief+=1),(Z.environment||Y.envMap)&&(Z.reflecting+=1)):Y instanceof aE||Y instanceof oE||Y instanceof ug?(Z.lit+=1,(Y.map||Y.bumpMap||Y.normalMap)&&(Z.textured+=1),(Y.bumpMap||Y.normalMap)&&(Z.relief+=1),!(Y instanceof ug)&&Y.envMap&&(Z.reflecting+=1)):Y instanceof Vi?Z.unlit+=1:Z.custom+=1)}),Z},ye=[];let F=performance.now(),re=0,ee=0;const Te=z=>{var St;const Z=(z-F)/1e3;F=z;const he=Math.min(Math.max(Z,0),1/20);if(ee+=1,fe){fe=!1;const bt=me.layout();for(const Ht of Pe)Ht(bt)}ue==="playing"?(We.beginFrame(he),te.update(he,We),Ue+=1,Ce+=he):(ue==="title"||ue==="ended")&&((St=te.idle)==null||St.call(te,he)),M.info.reset(),te.render?te.render(M):M.render(te.scene,te.camera);const Y=Z>.25;ue!=="paused"&&!Y&&(ye.push(Z),ye.length>90&&ye.shift());const _e=ye.reduce((bt,Ht)=>bt+Ht,0)/Math.max(1,ye.length),ze=_e>0?1/_e:0;if(ee%6===0&&C.state==="running"){D.getFloatTimeDomainData(B);let bt=0;for(let Ht=0;Ht<B.length;Ht+=1)bt+=B[Ht]*B[Ht];k=Math.max(k,Math.sqrt(bt/B.length))}if(Y)re=0;else if(ue!=="paused"&&ye.length>=45&&!R){if(P>0)ze<P*1.1&&(R=!0,N=1,I(),ye.length=0),P=0,re=0;else if(re=ze<50?re+Z:0,re>1.5&&N>.5){const bt=N===1;bt&&(P=ze),N=Math.max(.5,N*(bt?.7:.85)),I(),re=0,ye.length=0}}(ee===2||ee%60===0)&&(ie=ae());const Se=te.snapshot();te.camera.getWorldPosition(Ee),te.camera.getWorldDirection(we);const tt={phase:ue,score:Math.max(0,Math.floor(Se.score||0)),progress:Math.min(1,Math.max(0,Se.progress||0)),health:Math.min(1,Math.max(0,Se.health??1)),stats:Se.stats||{},tick:Ue,runSeconds:Ce,fps:ze,triangles:M.info.render.triangles,drawCalls:M.info.render.calls,shadows:M.shadowMap.enabled,look:ie,audioPeak:k,camera:[Ee.x,Ee.y,Ee.z],yaw:Math.atan2(we.x,we.z),pitch:Math.asin(Math.max(-1,Math.min(1,we.y))),device:We.device};pn.report(tt),ee===2&&pn.ready(),window.requestAnimationFrame(Te)};pe("title"),window.requestAnimationFrame(Te)}function tC(){const n=ua.useRef(null),e=ua.useRef(!1);return ua.useEffect(()=>{e.current||!n.current||(e.current=!0,eC(X3,n.current))},[]),xv.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}wx(document.getElementById("root")).render(xv.jsx(tC,{}));
