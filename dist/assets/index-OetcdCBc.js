(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();var hh={exports:{}},ul={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var r_;function XM(){if(r_)return ul;r_=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,f){var d=null;if(f!==void 0&&(d=""+f),l.key!==void 0&&(d=""+l.key),"key"in l){f={};for(var h in l)h!=="key"&&(f[h]=l[h])}else f=l;return l=f.ref,{$$typeof:o,type:s,key:d,ref:l!==void 0?l:null,props:f}}return ul.Fragment=t,ul.jsx=i,ul.jsxs=i,ul}var s_;function kM(){return s_||(s_=1,hh.exports=XM()),hh.exports}var H=kM(),ph={exports:{}},ft={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var o_;function WM(){if(o_)return ft;o_=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),M=Symbol.iterator;function b(w){return w===null||typeof w!="object"?null:(w=M&&w[M]||w["@@iterator"],typeof w=="function"?w:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,y={};function D(w,$,me){this.props=w,this.context=$,this.refs=y,this.updater=me||C}D.prototype.isReactComponent={},D.prototype.setState=function(w,$){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,$,"setState")},D.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function I(){}I.prototype=D.prototype;function U(w,$,me){this.props=w,this.context=$,this.refs=y,this.updater=me||C}var z=U.prototype=new I;z.constructor=U,S(z,D.prototype),z.isPureReactComponent=!0;var O=Array.isArray;function E(){}var N={H:null,A:null,T:null,S:null},Z=Object.prototype.hasOwnProperty;function B(w,$,me){var Ee=me.ref;return{$$typeof:o,type:w,key:$,ref:Ee!==void 0?Ee:null,props:me}}function q(w,$){return B(w.type,$,w.props)}function J(w){return typeof w=="object"&&w!==null&&w.$$typeof===o}function ce(w){var $={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(me){return $[me]})}var G=/\/+/g;function ee(w,$){return typeof w=="object"&&w!==null&&w.key!=null?ce(""+w.key):$.toString(36)}function Y(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then(E,E):(w.status="pending",w.then(function($){w.status==="pending"&&(w.status="fulfilled",w.value=$)},function($){w.status==="pending"&&(w.status="rejected",w.reason=$)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function V(w,$,me,Ee,be){var Pe=typeof w;(Pe==="undefined"||Pe==="boolean")&&(w=null);var tt=!1;if(w===null)tt=!0;else switch(Pe){case"bigint":case"string":case"number":tt=!0;break;case"object":switch(w.$$typeof){case o:case t:tt=!0;break;case _:return tt=w._init,V(tt(w._payload),$,me,Ee,be)}}if(tt)return be=be(w),tt=Ee===""?"."+ee(w,0):Ee,O(be)?(me="",tt!=null&&(me=tt.replace(G,"$&/")+"/"),V(be,$,me,"",function(vt){return vt})):be!=null&&(J(be)&&(be=q(be,me+(be.key==null||w&&w.key===be.key?"":(""+be.key).replace(G,"$&/")+"/")+tt)),$.push(be)),1;tt=0;var Me=Ee===""?".":Ee+":";if(O(w))for(var Ge=0;Ge<w.length;Ge++)Ee=w[Ge],Pe=Me+ee(Ee,Ge),tt+=V(Ee,$,me,Pe,be);else if(Ge=b(w),typeof Ge=="function")for(w=Ge.call(w),Ge=0;!(Ee=w.next()).done;)Ee=Ee.value,Pe=Me+ee(Ee,Ge++),tt+=V(Ee,$,me,Pe,be);else if(Pe==="object"){if(typeof w.then=="function")return V(Y(w),$,me,Ee,be);throw $=String(w),Error("Objects are not valid as a React child (found: "+($==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":$)+"). If you meant to render a collection of children, use an array instead.")}return tt}function ue(w,$,me){if(w==null)return w;var Ee=[],be=0;return V(w,Ee,"","",function(Pe){return $.call(me,Pe,be++)}),Ee}function ne(w){if(w._status===-1){var $=w._result,me=$();me.then(function(Ee){(w._status===0||w._status===-1)&&(w._status=1,w._result=Ee,me.status===void 0&&(me.status="fulfilled",me.value=Ee))},function(Ee){(w._status===0||w._status===-1)&&(w._status=2,w._result=Ee,me.status===void 0&&(me.status="rejected",me.reason=Ee))}),w._status===-1&&(w._status=0,w._result=me)}if(w._status===1)return w._result.default;throw w._result}var de=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var $=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent($))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)};function ye(w){var $=N.T,me={};me.types=$!==null?$.types:null,N.T=me;try{var Ee=w(),be=N.S;be!==null&&be(me,Ee),typeof Ee=="object"&&Ee!==null&&typeof Ee.then=="function"&&Ee.then(E,de)}catch(Pe){de(Pe)}finally{$!==null&&me.types!==null&&($.types=me.types),N.T=$}}function ze(w){var $=N.T;if($!==null){var me=$.types;me===null?$.types=[w]:me.indexOf(w)===-1&&me.push(w)}else ye(ze.bind(null,w))}var et={map:ue,forEach:function(w,$,me){ue(w,function(){$.apply(this,arguments)},me)},count:function(w){var $=0;return ue(w,function(){$++}),$},toArray:function(w){return ue(w,function($){return $})||[]},only:function(w){if(!J(w))throw Error("React.Children.only expected to receive a single React element child.");return w}};return ft.Activity=v,ft.Children=et,ft.Component=D,ft.Fragment=i,ft.Profiler=l,ft.PureComponent=U,ft.StrictMode=s,ft.Suspense=p,ft.ViewTransition=x,ft.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=N,ft.__COMPILER_RUNTIME={__proto__:null,c:function(w){return N.H.useMemoCache(w)}},ft.addTransitionType=ze,ft.cache=function(w){return function(){return w.apply(null,arguments)}},ft.cacheSignal=function(){return null},ft.cloneElement=function(w,$,me){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var Ee=S({},w.props),be=w.key;if($!=null)for(Pe in $.key!==void 0&&(be=""+$.key),$)!Z.call($,Pe)||Pe==="key"||Pe==="__self"||Pe==="__source"||Pe==="ref"&&$.ref===void 0||(Ee[Pe]=$[Pe]);var Pe=arguments.length-2;if(Pe===1)Ee.children=me;else if(1<Pe){for(var tt=Array(Pe),Me=0;Me<Pe;Me++)tt[Me]=arguments[Me+2];Ee.children=tt}return B(w.type,be,Ee)},ft.createContext=function(w){return w={$$typeof:d,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:f,_context:w},w},ft.createElement=function(w,$,me){var Ee,be={},Pe=null;if($!=null)for(Ee in $.key!==void 0&&(Pe=""+$.key),$)Z.call($,Ee)&&Ee!=="key"&&Ee!=="__self"&&Ee!=="__source"&&(be[Ee]=$[Ee]);var tt=arguments.length-2;if(tt===1)be.children=me;else if(1<tt){for(var Me=Array(tt),Ge=0;Ge<tt;Ge++)Me[Ge]=arguments[Ge+2];be.children=Me}if(w&&w.defaultProps)for(Ee in tt=w.defaultProps,tt)be[Ee]===void 0&&(be[Ee]=tt[Ee]);return B(w,Pe,be)},ft.createRef=function(){return{current:null}},ft.forwardRef=function(w){return{$$typeof:h,render:w}},ft.isValidElement=J,ft.lazy=function(w){return{$$typeof:_,_payload:{_status:-1,_result:w},_init:ne}},ft.memo=function(w,$){return{$$typeof:m,type:w,compare:$===void 0?null:$}},ft.startTransition=ye,ft.unstable_useCacheRefresh=function(){return N.H.useCacheRefresh()},ft.use=function(w){return N.H.use(w)},ft.useActionState=function(w,$,me){return N.H.useActionState(w,$,me)},ft.useCallback=function(w,$){return N.H.useCallback(w,$)},ft.useContext=function(w){return N.H.useContext(w)},ft.useDebugValue=function(){},ft.useDeferredValue=function(w,$){return N.H.useDeferredValue(w,$)},ft.useEffect=function(w,$){return N.H.useEffect(w,$)},ft.useEffectEvent=function(w){return N.H.useEffectEvent(w)},ft.useId=function(){return N.H.useId()},ft.useImperativeHandle=function(w,$,me){return N.H.useImperativeHandle(w,$,me)},ft.useInsertionEffect=function(w,$){return N.H.useInsertionEffect(w,$)},ft.useLayoutEffect=function(w,$){return N.H.useLayoutEffect(w,$)},ft.useMemo=function(w,$){return N.H.useMemo(w,$)},ft.useOptimistic=function(w,$){return N.H.useOptimistic(w,$)},ft.useReducer=function(w,$,me){return N.H.useReducer(w,$,me)},ft.useRef=function(w){return N.H.useRef(w)},ft.useState=function(w){return N.H.useState(w)},ft.useSyncExternalStore=function(w,$,me){return N.H.useSyncExternalStore(w,$,me)},ft.useTransition=function(){return N.H.useTransition()},ft.version="19.3.1",ft}var l_;function zp(){return l_||(l_=1,ph.exports=WM()),ph.exports}var ct=zp(),mh={exports:{}},cl={},gh={exports:{}},vh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var u_;function qM(){return u_||(u_=1,(function(o){function t(Y,V){var ue=Y.length;Y.push(V);e:for(;0<ue;){var ne=ue-1>>>1,de=Y[ne];if(0<l(de,V))Y[ne]=V,Y[ue]=de,ue=ne;else break e}}function i(Y){return Y.length===0?null:Y[0]}function s(Y){if(Y.length===0)return null;var V=Y[0],ue=Y.pop();if(ue!==V){Y[0]=ue;e:for(var ne=0,de=Y.length,ye=de>>>1;ne<ye;){var ze=2*(ne+1)-1,et=Y[ze],w=ze+1,$=Y[w];if(0>l(et,ue))w<de&&0>l($,et)?(Y[ne]=$,Y[w]=ue,ne=w):(Y[ne]=et,Y[ze]=ue,ne=ze);else if(w<de&&0>l($,ue))Y[ne]=$,Y[w]=ue,ne=w;else break e}}return V}function l(Y,V){var ue=Y.sortIndex-V.sortIndex;return ue!==0?ue:Y.id-V.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var p=[],m=[],_=1,v=null,x=3,M=!1,b=!1,C=!1,S=!1,y=typeof setTimeout=="function"?setTimeout:null,D=typeof clearTimeout=="function"?clearTimeout:null,I=typeof setImmediate<"u"?setImmediate:null;function U(Y){for(var V=i(m);V!==null;){if(V.callback===null)s(m);else if(V.startTime<=Y)s(m),V.sortIndex=V.expirationTime,t(p,V);else break;V=i(m)}}function z(Y){if(C=!1,U(Y),!b)if(i(p)!==null)b=!0,O||(O=!0,J());else{var V=i(m);V!==null&&ee(z,V.startTime-Y)}}var O=!1,E=-1,N=5,Z=-1;function B(){return S?!0:!(o.unstable_now()-Z<N)}function q(){if(S=!1,O){var Y=o.unstable_now();Z=Y;var V=!0;try{e:{b=!1,C&&(C=!1,D(E),E=-1),M=!0;var ue=x;try{t:{for(U(Y),v=i(p);v!==null&&!(v.expirationTime>Y&&B());){var ne=v.callback;if(typeof ne=="function"){v.callback=null,x=v.priorityLevel;var de=ne(v.expirationTime<=Y);if(Y=o.unstable_now(),typeof de=="function"){v.callback=de,U(Y),V=!0;break t}v===i(p)&&s(p),U(Y)}else s(p);v=i(p)}if(v!==null)V=!0;else{var ye=i(m);ye!==null&&ee(z,ye.startTime-Y),V=!1}}break e}finally{v=null,x=ue,M=!1}V=void 0}}finally{V?J():O=!1}}}var J;if(typeof I=="function")J=function(){I(q)};else if(typeof MessageChannel<"u"){var ce=new MessageChannel,G=ce.port2;ce.port1.onmessage=q,J=function(){G.postMessage(null)}}else J=function(){y(q,0)};function ee(Y,V){E=y(function(){Y(o.unstable_now())},V)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(Y){Y.callback=null},o.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<Y?Math.floor(1e3/Y):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(Y){switch(x){case 1:case 2:case 3:var V=3;break;default:V=x}var ue=x;x=V;try{return Y()}finally{x=ue}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(Y,V){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var ue=x;x=Y;try{return V()}finally{x=ue}},o.unstable_scheduleCallback=function(Y,V,ue){var ne=o.unstable_now();switch(typeof ue=="object"&&ue!==null?(ue=ue.delay,ue=typeof ue=="number"&&0<ue?ne+ue:ne):ue=ne,Y){case 1:var de=-1;break;case 2:de=250;break;case 5:de=1073741823;break;case 4:de=1e4;break;default:de=5e3}return de=ue+de,Y={id:_++,callback:V,priorityLevel:Y,startTime:ue,expirationTime:de,sortIndex:-1},ue>ne?(Y.sortIndex=ue,t(m,Y),i(p)===null&&Y===i(m)&&(C?(D(E),E=-1):C=!0,ee(z,ue-ne))):(Y.sortIndex=de,t(p,Y),b||M||(b=!0,O||(O=!0,J()))),Y},o.unstable_shouldYield=B,o.unstable_wrapCallback=function(Y){var V=x;return function(){var ue=x;x=V;try{return Y.apply(this,arguments)}finally{x=ue}}}})(vh)),vh}var c_;function YM(){return c_||(c_=1,gh.exports=qM()),gh.exports}var _h={exports:{}},zn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var f_;function ZM(){if(f_)return zn;f_=1;var o=zp();function t(_){var v="https://react.dev/errors/"+_;if(1<arguments.length){v+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)v+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+_+"; visit "+v+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(_,v,x){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:M==null?null:M===d?d:""+M,children:_,containerInfo:v,implementation:x}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(_,v){if(_==="font")return"";if(typeof v=="string")return v==="use-credentials"?v:""}return zn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,zn.browser=function(_){return{$$typeof:f,_reason:_}},zn.createPortal=function(_,v){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!v||v.nodeType!==1&&v.nodeType!==9&&v.nodeType!==11)throw Error(t(299));return h(_,v,null,x)},zn.flushSync=function(_){var v=p.T,x=s.p;try{if(p.T=null,s.p=2,_)return _()}finally{p.T=v,s.p=x,s.d.f()}},zn.preconnect=function(_,v){typeof _=="string"&&(v?(v=v.crossOrigin,v=typeof v=="string"?v==="use-credentials"?v:"":void 0):v=null,s.d.C(_,v))},zn.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},zn.preinit=function(_,v){if(typeof _=="string"&&v&&typeof v.as=="string"){var x=v.as,M=m(x,v.crossOrigin),b=typeof v.integrity=="string"?v.integrity:void 0,C=typeof v.fetchPriority=="string"?v.fetchPriority:void 0;x==="style"?s.d.S(_,typeof v.precedence=="string"?v.precedence:void 0,{crossOrigin:M,integrity:b,fetchPriority:C}):x==="script"&&s.d.X(_,{crossOrigin:M,integrity:b,fetchPriority:C,nonce:typeof v.nonce=="string"?v.nonce:void 0})}},zn.preinitModule=function(_,v){if(typeof _=="string")if(typeof v=="object"&&v!==null){if(v.as==null||v.as==="script"){var x=m(v.as,v.crossOrigin);s.d.M(_,{crossOrigin:x,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}}else v==null&&s.d.M(_)},zn.preload=function(_,v){if(typeof _=="string"&&typeof v=="object"&&v!==null&&typeof v.as=="string"){var x=v.as,M=m(x,v.crossOrigin);s.d.L(_,x,{crossOrigin:M,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,type:typeof v.type=="string"?v.type:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0,referrerPolicy:typeof v.referrerPolicy=="string"?v.referrerPolicy:void 0,imageSrcSet:typeof v.imageSrcSet=="string"?v.imageSrcSet:void 0,imageSizes:typeof v.imageSizes=="string"?v.imageSizes:void 0,media:typeof v.media=="string"?v.media:void 0})}},zn.preloadModule=function(_,v){if(typeof _=="string")if(v){var x=m(v.as,v.crossOrigin);s.d.m(_,{as:typeof v.as=="string"&&v.as!=="script"?v.as:void 0,crossOrigin:x,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}else s.d.m(_)},zn.requestFormReset=function(_){s.d.r(_)},zn.unstable_batchedUpdates=function(_,v){return _(v)},zn.useFormState=function(_,v,x){return p.H.useFormState(_,v,x)},zn.useFormStatus=function(){return p.H.useHostTransitionStatus()},zn.version="19.3.1",zn}var d_;function jM(){if(d_)return _h.exports;d_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),_h.exports=ZM(),_h.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var h_;function KM(){if(h_)return cl;h_=1;var o=YM(),t=zp(),i=jM();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function f(e){for(var n=e,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(e=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function d(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function h(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(f(e)!==e)throw Error(s(188))}function m(e){var n=e.alternate;if(!n){if(n=f(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,r=n;;){var u=a.return;if(u===null)break;var c=u.alternate;if(c===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===c.child){for(c=u.child;c;){if(c===a)return p(u),e;if(c===r)return p(u),n;c=c.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=c;else{for(var g=!1,A=u.child;A;){if(A===a){g=!0,a=u,r=c;break}if(A===r){g=!0,r=u,a=c;break}A=A.sibling}if(!g){for(A=c.child;A;){if(A===a){g=!0,a=c,r=u;break}if(A===r){g=!0,r=c,a=u;break}A=A.sibling}if(!g)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function _(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=_(e),n!==null)return n;e=e.sibling}return null}function v(e,n,a,r,u,c){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,r,u,c)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&v(e.child,n,a,r,u,c))return!0;e=e.sibling}return!1}function x(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function M(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function b(e){var n=[null,null],a=x(e);return a===null||C(n,e,a.child,{foundSelf:!1}),n}function C(e,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&C(e,n,a.child,r))return!0;a=a.sibling}return!1}function S(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var y=null,D=null;function I(e,n,a){return e===a?!0:e===n?(y=e,!0):!1}function U(e,n,a){return e===a?(D=e,!1):e===n?(D!==null&&(y=e),!0):!1}function z(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function O(e,n,a){for(var r=0,u=e;u;u=a(u))r++;u=0;for(var c=n;c;c=a(c))u++;for(;0<r-u;)e=a(e),r--;for(;0<u-r;)n=a(n),u--;for(;r--;){if(e===n||n!==null&&e===n.alternate)return e;e=a(e),n=a(n)}return null}var E=Object.assign,N=Symbol.for("react.element"),Z=Symbol.for("react.transitional.element"),B=Symbol.for("react.portal"),q=Symbol.for("react.fragment"),J=Symbol.for("react.strict_mode"),ce=Symbol.for("react.profiler"),G=Symbol.for("react.consumer"),ee=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),ue=Symbol.for("react.suspense_list"),ne=Symbol.for("react.memo"),de=Symbol.for("react.lazy"),ye=Symbol.for("react.activity"),ze=Symbol.for("react.legacy_hidden"),et=Symbol.for("react.memo_cache_sentinel"),w=Symbol.for("react.view_transition"),$=Symbol.for("react.recoverable"),me=Symbol.iterator;function Ee(e){return e===null||typeof e!="object"?null:(e=me&&e[me]||e["@@iterator"],typeof e=="function"?e:null)}var be=Symbol.for("react.client.reference");function Pe(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===be?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case q:return"Fragment";case ce:return"Profiler";case J:return"StrictMode";case V:return"Suspense";case ue:return"SuspenseList";case ye:return"Activity";case w:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case B:return"Portal";case ee:return e.displayName||"Context";case G:return(e._context.displayName||"Context")+".Consumer";case Y:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ne:return n=e.displayName||null,n!==null?n:Pe(e.type)||"Memo";case de:n=e._payload,e=e._init;try{return Pe(e(n))}catch{}}return null}var tt=Array.isArray,Me=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ge=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,vt={pending:!1,data:null,method:null,action:null},dt=[],Qt=-1;function Pt(e){return{current:e}}function Nt(e){0>Qt||(e.current=dt[Qt],dt[Qt]=null,Qt--)}function at(e,n){Qt++,dt[Qt]=e.current,e.current=n}var an=Pt(null),Qe=Pt(null),Je=Pt(null),Jt=Pt(null);function It(e,n){switch(at(Je,n),at(Qe,e),at(an,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?pv(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=pv(n),e=mv(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Nt(an),at(an,e)}function W(){Nt(an),Nt(Qe),Nt(Je)}function on(e){var n=e.memoizedState;n!==null&&(Xs._currentValue=n.memoizedState,at(Jt,e)),n=an.current;var a=mv(n,e.type);n!==a&&(at(Qe,e),at(an,a))}function Et(e){Qe.current===e&&(Nt(an),Nt(Qe)),Jt.current===e&&(Nt(Jt),Xs._currentValue=vt)}var Vt,Fe;function jt(e){if(Vt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Vt=n&&n[1]||"",Fe=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Vt+e+Fe}var nt=!1;function ot(e,n){if(!e||nt)return"";nt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var xe=function(){throw Error()};if(Object.defineProperty(xe.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(xe,[])}catch(He){var j=He}Reflect.construct(e,[],xe)}else{try{xe.call()}catch(He){j=He}xe=!1;try{var se=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),xe=!0,new e}finally{xe&&(se!==void 0?Object.defineProperty(e.prototype,"props",se):delete e.prototype.props)}}}else{try{throw Error()}catch(He){j=He}(xe=e())&&typeof xe.catch=="function"&&xe.catch(function(){})}}catch(He){if(He&&j&&typeof He.stack=="string")return[He.stack,j.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),g=c[0],A=c[1];if(g&&A){var P=g.split(`
`),Q=A.split(`
`);for(u=r=0;r<P.length&&!P[r].includes("DetermineComponentFrameRoot");)r++;for(;u<Q.length&&!Q[u].includes("DetermineComponentFrameRoot");)u++;if(r===P.length||u===Q.length)for(r=P.length-1,u=Q.length-1;1<=r&&0<=u&&P[r]!==Q[u];)u--;for(;1<=r&&0<=u;r--,u--)if(P[r]!==Q[u]){if(r!==1||u!==1)do if(r--,u--,0>u||P[r]!==Q[u]){var le=`
`+P[r].replace(" at new "," at ");return e.displayName&&le.includes("<anonymous>")&&(le=le.replace("<anonymous>",e.displayName)),le}while(1<=r&&0<=u);break}}}finally{nt=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?jt(a):""}function L(e,n){switch(e.tag){case 26:case 27:case 5:return jt(e.type);case 16:return jt("Lazy");case 13:return e.child!==n&&n!==null?jt("Suspense Fallback"):jt("Suspense");case 19:return jt("SuspenseList");case 0:case 15:return ot(e.type,!1);case 11:return ot(e.type.render,!1);case 1:return ot(e.type,!0);case 31:return jt("Activity");case 30:return jt("ViewTransition");default:return""}}function T(e){try{var n="",a=null;do n+=L(e,a),a=e,e=e.return;while(e);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var ie=Object.prototype.hasOwnProperty,Ae=o.unstable_scheduleCallback,Se=o.unstable_cancelCallback,Ne=o.unstable_shouldYield,Oe=o.unstable_requestPaint,he=o.unstable_now,ve=o.unstable_getCurrentPriorityLevel,De=o.unstable_ImmediatePriority,F=o.unstable_UserBlockingPriority,ge=o.unstable_NormalPriority,pe=o.unstable_LowPriority,Ue=o.unstable_IdlePriority,Re=o.log,Le=o.unstable_setDisableYieldValue,Ke=null,it=null;function Te(e){if(typeof Re=="function"&&Le(e),it&&typeof it.setStrictMode=="function")try{it.setStrictMode(Ke,e)}catch{}}var We=Math.clz32?Math.clz32:Ft,pt=Math.log,Ve=Math.LN2;function Ft(e){return e>>>=0,e===0?32:31-(pt(e)/Ve|0)|0}var ln=256,ai=262144,Er=4194304;function Di(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ns(e,n,a){var r=e.pendingLanes;if(r===0)return 0;var u=0,c=e.suspendedLanes,g=e.pingedLanes;e=e.warmLanes;var A=r&134217727;return A!==0?(r=A&~c,r!==0?u=Di(r):(g&=A,g!==0?u=Di(g):a||(a=A&~e,a!==0&&(u=Di(a))))):(A=r&~c,A!==0?u=Di(A):g!==0?u=Di(g):a||(a=r&~e,a!==0&&(u=Di(a)))),u===0?0:n!==0&&n!==u&&(n&c)===0&&(c=u&-u,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:u}function Ia(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function go(e,n){(n&8)!==0&&(n|=n&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=n;0<a;){var r=31-We(a),u=1<<r;n|=e[r],a&=~u}return n}function fa(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function is(){var e=Er;return Er<<=1,(Er&62914560)===0&&(Er=4194304),e}function as(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function za(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function rs(e,n,a,r,u,c){var g=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var A=e.entanglements,P=e.expirationTimes,Q=e.hiddenUpdates;for(a=g&~a;0<a;){var le=31-We(a),xe=1<<le;A[le]=0,P[le]=-1;var j=Q[le];if(j!==null)for(Q[le]=null,le=0;le<j.length;le++){var se=j[le];se!==null&&(se.lane&=-536870913)}a&=~xe}r!==0&&vo(e,r,0),c!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=c&~(g&~n))}function vo(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var r=31-We(n);e.entangledLanes|=n,e.entanglements[r]=e.entanglements[r]|1073741824|a&261930}function _o(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var r=31-We(a),u=1<<r;u&n|e[r]&n&&(e[r]|=n),a&=~u}}function Fa(e,n){var a=n&-n;return a=(a&42)!==0?1:xo(a),(a&(e.suspendedLanes|n))!==0?0:a}function xo(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ss(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function So(){var e=Ge.p;return e!==0?e:(e=window.event,e===void 0?32:Jv(e.type))}function Nl(e,n){var a=Ge.p;try{return Ge.p=e,n()}finally{Ge.p=a}}var Ui=Math.random().toString(36).slice(2),Mn="__reactFiber$"+Ui,Dn="__reactProps$"+Ui,R="__reactContainer$"+Ui,X="__reactEvents$"+Ui,fe="__reactListeners$"+Ui,ae="__reactHandles$"+Ui,re="__reactResources$"+Ui,Ce="__reactMarker$"+Ui,ke="__reactLoad$"+Ui;function we(e){delete e[Mn],delete e[Dn],delete e[fe],delete e[ae]}function Be(e){var n;if(n=e[Mn])return n;for(var a=e.parentNode;a;){if(n=a[R]||a[Mn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=Uv(e);e!==null;){if(a=e[Mn])return a;e=Uv(e)}return n}e=a,a=e.parentNode}return null}function Ye(e){if(e=e[Mn]||e[R]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function rt(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function mt(e){var n=e[re];return n||(n=e[re]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ie(e){e[Ce]=!0}function yt(e){e[ke]=void 0}var un=new Set,kt={};function Dt(e,n){cn(e,n),cn(e+"Capture",n)}function cn(e,n){for(kt[e]=n,e=0;e<n.length;e++)un.add(n[e])}var Ze=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),An={},Lt={};function da(e){return ie.call(Lt,e)?!0:ie.call(An,e)?!1:Ze.test(e)?Lt[e]=!0:(An[e]=!0,!1)}var lt=!1;function br(){var e=lt;return lt=!1,e}function ri(e,n,a){if(da(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,a)}}function gi(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,a)}}function gt(e,n,a,r){if(r===null)e.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,r)}}function Bt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function jn(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function nn(e,n,a){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,c=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(g){a=""+g,c.call(this,g)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(g){a=""+g},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function dn(e){if(!e._valueTracker){var n=jn(e)?"checked":"value";e._valueTracker=nn(e,n,""+e[n])}}function vi(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return e&&(r=jn(e)?e.checked?"true":"false":e.value),e=r,e!==a?(n.setValue(e),!0):!1}var Dl=/[\n"\\]/g;function _i(e){return e.replace(Dl,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Xc(e,n,a,r,u,c,g,A){e.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?e.type=g:e.removeAttribute("type"),n!=null?g==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+Bt(n)):e.value!==""+Bt(n)&&(e.value=""+Bt(n)):g!=="submit"&&g!=="reset"||e.removeAttribute("value"),n!=null?g==="number"&&e.value==n?kc(e,Bt(e.value)):kc(e,Bt(n)):a!=null?kc(e,Bt(a)):r!=null&&e.removeAttribute("value"),u==null&&c!=null&&(e.defaultChecked=!!c),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?e.name=""+Bt(A):e.removeAttribute("name")}function im(e,n,a,r,u,c,g,A){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(e.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){dn(e);return}a=a!=null?""+Bt(a):"",n=n!=null?""+Bt(n):a,A||n===e.value||(e.value=n),e.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=A?e.checked:!!r,e.defaultChecked=!!r,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(e.name=g),dn(e)}function kc(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function os(e,n,a,r){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&r&&(e[a].defaultSelected=!0)}else{for(a=""+Bt(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,r&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function am(e,n,a){if(n!=null&&(n=""+Bt(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+Bt(a):""}function rm(e,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(tt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=Bt(n),e.defaultValue=a,r=e.textContent,r===a&&r!==""&&r!==null&&(e.value=r),dn(e)}function ls(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var fS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function sm(e,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":r?e.setProperty(n,a):typeof a!="number"||a===0||fS.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function om(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="",lt=!0);for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&(sm(e,u,r),lt=!0)}else for(var c in n)n.hasOwnProperty(c)&&sm(e,c,n[c])}function Wc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var dS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),hS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ul(e){return hS.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Wi(){}var qc=null;function Yc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var us=null,cs=null;function lm(e){var n=Ye(e);if(n&&(e=n.stateNode)){var a=e[Dn]||null;e:switch(e=n.stateNode,n.type){case"input":if(Xc(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+_i(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==e&&r.form===e.form){var u=r[Dn]||null;if(!u)throw Error(s(90));Xc(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===e.form&&vi(r)}break e;case"textarea":am(e,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&os(e,!!a.multiple,n,!1)}}}var Zc=!1;function um(e,n,a){if(Zc)return e(n,a);Zc=!0;try{var r=e(n);return r}finally{if(Zc=!1,(us!==null||cs!==null)&&(Uu(),us&&(n=us,e=cs,cs=us=null,lm(n),e)))for(n=0;n<e.length;n++)lm(e[n])}}function yo(e,n){var a=e.stateNode;if(a===null)return null;var r=a[Dn]||null;if(r===null)return null;a=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ha=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),jc=!1;if(ha)try{var Mo={};Object.defineProperty(Mo,"passive",{get:function(){jc=!0}}),window.addEventListener("test",Mo,Mo),window.removeEventListener("test",Mo,Mo)}catch{jc=!1}var Ba=null,Kc=null,Ll=null;function cm(){if(Ll)return Ll;var e,n=Kc,a=n.length,r,u="value"in Ba?Ba.value:Ba.textContent,c=u.length;for(e=0;e<a&&n[e]===u[e];e++);var g=a-e;for(r=1;r<=g&&n[a-r]===u[c-r];r++);return Ll=u.slice(e,1<r?1-r:void 0)}function Ol(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Pl(){return!0}function fm(){return!1}function Vn(e){function n(a,r,u,c,g){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=c,this.target=g,this.currentTarget=null;for(var A in e)e.hasOwnProperty(A)&&(a=e[A],this[A]=a?a(c):c[A]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Pl:fm,this.isPropagationStopped=fm,this}return E(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Pl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Pl)},persist:function(){},isPersistent:Pl}),n}var Ha={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Il=Vn(Ha),Eo=E({},Ha,{view:0,detail:0}),pS=Vn(Eo),Qc,Jc,bo,zl=E({},Eo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ef,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==bo&&(bo&&e.type==="mousemove"?(Qc=e.screenX-bo.screenX,Jc=e.screenY-bo.screenY):Jc=Qc=0,bo=e),Qc)},movementY:function(e){return"movementY"in e?e.movementY:Jc}}),dm=Vn(zl),mS=E({},zl,{dataTransfer:0}),gS=Vn(mS),vS=E({},Eo,{relatedTarget:0}),$c=Vn(vS),_S=E({},Ha,{animationName:0,elapsedTime:0,pseudoElement:0}),xS=Vn(_S),SS=E({},Ha,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),yS=Vn(SS),MS=E({},Ha,{data:0}),hm=Vn(MS),ES={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},bS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},TS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function AS(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=TS[e])?!!n[e]:!1}function ef(){return AS}var RS=E({},Eo,{key:function(e){if(e.key){var n=ES[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Ol(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?bS[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ef,charCode:function(e){return e.type==="keypress"?Ol(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ol(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),CS=Vn(RS),wS=E({},zl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),pm=Vn(wS),NS=E({},Ha,{submitter:0}),DS=Vn(NS),US=E({},Eo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ef}),LS=Vn(US),OS=E({},Ha,{propertyName:0,elapsedTime:0,pseudoElement:0}),PS=Vn(OS),IS=E({},zl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),zS=Vn(IS),FS=E({},Ha,{newState:0,oldState:0,source:0}),BS=Vn(FS),HS=[9,13,27,32],tf=ha&&"CompositionEvent"in window,To=null;ha&&"documentMode"in document&&(To=document.documentMode);var GS=ha&&"TextEvent"in window&&!To,mm=ha&&(!tf||To&&8<To&&11>=To),gm=" ",vm=!1;function _m(e,n){switch(e){case"keyup":return HS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function xm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var fs=!1;function VS(e,n){switch(e){case"compositionend":return xm(n);case"keypress":return n.which!==32?null:(vm=!0,gm);case"textInput":return e=n.data,e===gm&&vm?null:e;default:return null}}function XS(e,n){if(fs)return e==="compositionend"||!tf&&_m(e,n)?(e=cm(),Ll=Kc=Ba=null,fs=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return mm&&n.locale!=="ko"?null:n.data;default:return null}}var kS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Sm(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!kS[e.type]:n==="textarea"}function ym(e,n,a,r){us?cs?cs.push(r):cs=[r]:us=r,n=Fu(n,"onChange"),0<n.length&&(a=new Il("onChange","change",null,a,r),e.push({event:a,listeners:n}))}var Ao=null,Ro=null;function WS(e){lv(e,0)}function Fl(e){var n=rt(e);if(vi(n))return e}function Mm(e,n){if(e==="change")return n}var Em=!1;if(ha){var nf;if(ha){var af="oninput"in document;if(!af){var bm=document.createElement("div");bm.setAttribute("oninput","return;"),af=typeof bm.oninput=="function"}nf=af}else nf=!1;Em=nf&&(!document.documentMode||9<document.documentMode)}function Tm(){Ao&&(Ao.detachEvent("onpropertychange",Am),Ro=Ao=null)}function Am(e){if(e.propertyName==="value"&&Fl(Ro)){var n=[];ym(n,Ro,e,Yc(e)),um(WS,n)}}function qS(e,n,a){e==="focusin"?(Tm(),Ao=n,Ro=a,Ao.attachEvent("onpropertychange",Am)):e==="focusout"&&Tm()}function YS(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Fl(Ro)}function ZS(e,n){if(e==="click")return Fl(n)}function jS(e,n){if(e==="input"||e==="change")return Fl(n)}function KS(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var si=typeof Object.is=="function"?Object.is:KS;function Co(e,n){if(si(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!ie.call(n,u)||!si(e[u],n[u]))return!1}return!0}function rf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Rm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Cm(e,n){var a=Rm(e);e=0;for(var r;a;){if(a.nodeType===3){if(r=e+a.textContent.length,e<=n&&r>=n)return{node:a,offset:n-e};e=r}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Rm(a)}}function wm(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?wm(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Nm(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=rf(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=rf(e.document)}return n}function sf(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var QS=ha&&"documentMode"in document&&11>=document.documentMode,ds=null,of=null,wo=null,lf=!1;function Dm(e,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;lf||ds==null||ds!==rf(r)||(r=ds,"selectionStart"in r&&sf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),wo&&Co(wo,r)||(wo=r,r=Fu(of,"onSelect"),0<r.length&&(n=new Il("onSelect","select",null,n,a),e.push({event:n,listeners:r}),n.target=ds)))}function Tr(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var hs={animationend:Tr("Animation","AnimationEnd"),animationiteration:Tr("Animation","AnimationIteration"),animationstart:Tr("Animation","AnimationStart"),transitionrun:Tr("Transition","TransitionRun"),transitionstart:Tr("Transition","TransitionStart"),transitioncancel:Tr("Transition","TransitionCancel"),transitionend:Tr("Transition","TransitionEnd")},uf={},Um={};ha&&(Um=document.createElement("div").style,"AnimationEvent"in window||(delete hs.animationend.animation,delete hs.animationiteration.animation,delete hs.animationstart.animation),"TransitionEvent"in window||delete hs.transitionend.transition);function Ar(e){if(uf[e])return uf[e];if(!hs[e])return e;var n=hs[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in Um)return uf[e]=n[a];return e}var Lm=Ar("animationend"),Om=Ar("animationiteration"),Pm=Ar("animationstart"),JS=Ar("transitionrun"),$S=Ar("transitionstart"),ey=Ar("transitioncancel"),Im=Ar("transitionend"),zm=new Map,cf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");cf.push("scrollEnd");function Li(e,n){zm.set(e,n),Dt(n,[e])}var ty=0;function pa(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=zi.identifierPrefix;var a=ty++;return e="_"+e+"t_"+a.toString(32)+"_",n.autoName=e}function Fm(e){if(e==null||typeof e=="string")return e;var n=null,a=Ls;if(a!==null)for(var r=0;r<a.length;r++){var u=e[a[r]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??e.default}function ma(e,n){return e=Fm(e),n=Fm(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var Bl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},xi=[],ps=0,ff=0;function Hl(){for(var e=ps,n=ff=ps=0;n<e;){var a=xi[n];xi[n++]=null;var r=xi[n];xi[n++]=null;var u=xi[n];xi[n++]=null;var c=xi[n];if(xi[n++]=null,r!==null&&u!==null){var g=r.pending;g===null?u.next=u:(u.next=g.next,g.next=u),r.pending=u}c!==0&&Bm(a,u,c)}}function Gl(e,n,a,r){xi[ps++]=e,xi[ps++]=n,xi[ps++]=a,xi[ps++]=r,ff|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function df(e,n,a,r){return Gl(e,n,a,r),Vl(e)}function Rr(e,n){return Gl(e,null,null,n),Vl(e)}function Bm(e,n,a){e.lanes|=a;var r=e.alternate;r!==null&&(r.lanes|=a);for(var u=!1,c=e.return;c!==null;)c.childLanes|=a,r=c.alternate,r!==null&&(r.childLanes|=a),c.tag===22&&(e=c.stateNode,e===null||e._visibility&1||(u=!0)),e=c,c=c.return;return e.tag===3?(c=e.stateNode,u&&n!==null&&(u=31-We(a),e=c.hiddenUpdates,r=e[u],r===null?e[u]=[n]:r.push(n),n.lane=a|536870912),c):null}function Vl(e){if(50<Qo)throw Qo=0,Du=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var ms={};function ny(e,n,a,r){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Kn(e,n,a,r){return new ny(e,n,a,r)}function hf(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ga(e,n){var a=e.alternate;return a===null?(a=Kn(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Hm(e,n){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Xl(e,n,a,r,u,c){var g=0;if(r=e,typeof r=="function")hf(r)&&(g=1);else if(typeof r=="string")g=NM(e,a,an.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(r){case ye:return e=Kn(31,a,n,u),e.elementType=ye,e.lanes=c,e;case q:return Cr(a.children,u,c,n);case J:g=8,u|=24;break;case ce:return e=Kn(12,a,n,u|2),e.elementType=ce,e.lanes=c,e;case V:return e=Kn(13,a,n,u),e.elementType=V,e.lanes=c,e;case ue:return e=Kn(19,a,n,u),e.elementType=ue,e.lanes=c,e;case ze:case w:return e=u|32,e=Kn(30,a,n,e),e.elementType=w,e.lanes=c,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ee:g=10;break e;case G:g=9;break e;case Y:g=11;break e;case ne:g=14;break e;case de:g=16,r=null;break e}g=29,a=Error(s(130,e===null?"null":typeof e,"")),r=null}return n=Kn(g,a,n,u),n.elementType=e,n.type=r,n.lanes=c,n}function Cr(e,n,a,r){return e=Kn(7,e,r,n),e.lanes=a,e}function pf(e,n,a){return e=Kn(6,e,null,n),e.lanes=a,e}function Gm(e){var n=Kn(18,null,null,0);return n.stateNode=e,n}function mf(e,n,a){return n=Kn(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Vm=new WeakMap;function Si(e,n){if(typeof e=="object"&&e!==null){var a=Vm.get(e);return a!==void 0?a:(n={value:e,source:n,stack:T(n)},Vm.set(e,n),n)}return{value:e,source:n,stack:T(n)}}var gs=[],vs=0,kl=null,No=0,yi=[],Mi=0,Ga=null,qi=1,Yi="";function va(e,n){gs[vs++]=No,gs[vs++]=kl,kl=e,No=n}function Xm(e,n,a){yi[Mi++]=qi,yi[Mi++]=Yi,yi[Mi++]=Ga,Ga=e;var r=qi;e=Yi;var u=32-We(r)-1;r&=~(1<<u),a+=1;var c=32-We(n)+u;if(30<c){var g=u-u%5;c=(r&(1<<g)-1).toString(32),r>>=g,u-=g,qi=1<<32-We(n)+u|a<<u|r,Yi=c+e}else qi=1<<c|a<<u|r,Yi=e}function Wl(e){e.return!==null&&(va(e,1),Xm(e,1,0))}function gf(e){for(;e===kl;)kl=gs[--vs],gs[vs]=null,No=gs[--vs],gs[vs]=null;for(;e===Ga;)Ga=yi[--Mi],yi[Mi]=null,Yi=yi[--Mi],yi[Mi]=null,qi=yi[--Mi],yi[Mi]=null}function km(e,n){yi[Mi++]=qi,yi[Mi++]=Yi,yi[Mi++]=Ga,qi=n.id,Yi=n.overflow,Ga=e}var Rn=null,en=null,Mt=!1,Va=null,Ei=!1,vf=Error(s(519));function Xa(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Do(Si(n,e)),vf}function Wm(e){var n=e.stateNode,a=e.type,r=e.memoizedProps;switch(n[Mn]=e,n[Dn]=r,a){case"dialog":At("cancel",n),At("close",n);break;case"iframe":case"object":case"embed":At("load",n);break;case"video":case"audio":for(a=0;a<$o.length;a++)At($o[a],n);break;case"source":At("error",n);break;case"img":case"image":case"link":At("error",n),At("load",n);break;case"details":At("toggle",n);break;case"input":At("invalid",n),im(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":At("invalid",n);break;case"textarea":At("invalid",n),rm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||dv(n.textContent,a)?(r.popover!=null&&(At("beforetoggle",n),At("toggle",n)),r.onScroll!=null&&At("scroll",n),r.onScrollEnd!=null&&At("scrollend",n),r.onClick!=null&&(n.onclick=Wi),n=!0):n=!1,n||Xa(e,!0)}function ql(e){for(Rn=e.return;Rn;)switch(Rn.tag){case 5:case 31:case 13:Ei=!1;return;case 27:case 3:Ei=!0;return;default:Rn=Rn.return}}function _s(e){if(e!==Rn)return!1;if(!Mt)return ql(e),Mt=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Yd(e.type,e.memoizedProps)),a=!a),a&&en&&Xa(e),ql(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));en=Dv(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));en=Dv(e)}else n===27?(n=en,rr(e.type)?(e=nh,nh=null,en=e):en=n):en=Rn?Ti(e.stateNode.nextSibling):null;return!0}function wr(){en=Rn=null,Mt=!1}function _f(){var e=Va;return e!==null&&($n===null?$n=e:$n.push.apply($n,e),Va=null),e}function Do(e){Va===null?Va=[e]:Va.push(e)}var xf=Pt(null),Nr=null,_a=null;function ka(e,n,a){at(xf,n._currentValue),n._currentValue=a}function xa(e){e._currentValue=xf.current,Nt(xf)}function Yl(e,n,a){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===a)break;e=e.return}}function Sf(e,n,a,r){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var c=u.dependencies;if(c!==null){var g=u.child;c=c.firstContext;e:for(;c!==null;){var A=c;c=u;for(var P=0;P<n.length;P++)if(A.context===n[P]){c.lanes|=a,A=c.alternate,A!==null&&(A.lanes|=a),Yl(c.return,a,e),r||(g=null);break e}c=A.next}}else if(u.tag===18){if(g=u.return,g===null)throw Error(s(341));g.lanes|=a,c=g.alternate,c!==null&&(c.lanes|=a),Yl(g,a,e),g=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,g=u.alternate,g!==null&&(g.lanes|=a),Yl(u.return,a,e),g=u.child,g=g!==null?g.sibling:null):g=u.child;if(g!==null)g.return=u;else for(g=u;g!==null;){if(g===e){g=null;break}if(u=g.sibling,u!==null){u.return=g.return,g=u;break}g=g.return}u=g}}function Dr(e,n,a,r){e=null;for(var u=n,c=!1;u!==null;){if(!c){if((u.flags&524288)!==0)c=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var g=u.alternate;if(g===null)throw Error(s(387));if(g=g.memoizedProps,g!==null){var A=u.type;si(u.pendingProps.value,g.value)||(e!==null?e.push(A):e=[A])}}else if(u===Jt.current){if(g=u.alternate,g===null)throw Error(s(387));g.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(Xs):e=[Xs])}u=u.return}return e!==null&&Sf(n,e,a,r),n.flags|=262144,e!==null}function Zl(e){for(e=e.firstContext;e!==null;){if(!si(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ur(e){Nr=e,_a=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Un(e){return qm(Nr,e)}function jl(e,n){return Nr===null&&Ur(e),qm(e,n)}function qm(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},_a===null){if(e===null)throw Error(s(308));_a=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else _a=_a.next=n;return a}var iy=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,r){e.push(r)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},ay=o.unstable_scheduleCallback,ry=o.unstable_NormalPriority,vn={$$typeof:ee,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function yf(){return{controller:new iy,data:new Map,refCount:0}}function Uo(e){e.refCount--,e.refCount===0&&ay(ry,function(){e.controller.abort()})}function Ym(e,n){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<n.length;e++){var r=n[e];a.indexOf(r)===-1&&a.push(r)}}}var Lo=null;function sy(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var Oo=null,Mf=0,Lr=0,xs=null;function oy(e,n){if(Oo===null){var a=Oo=[];Mf=0,Lr=Fd(),xs={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Mf++,n.then(Zm,Zm),n}function Zm(){if(--Mf===0&&(Lo=null,Oo!==null)){xs!==null&&(xs.status="fulfilled");var e=Oo;Oo=null,Lr=0,xs=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function ly(e,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var jm=Me.S;Me.S=function(e,n){if(G0=he(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&oy(e,n),Lo!==null)for(var a=zs;a!==null;)Ym(a,Lo),a=a.next;if(a=e.types,a!==null){for(var r=zs;r!==null;)Ym(r,a),r=r.next;if(Lr!==0){r=Lo,r===null&&(r=Lo=[]);for(var u=0;u<a.length;u++){var c=a[u];r.indexOf(c)===-1&&r.push(c)}}}jm!==null&&jm(e,n)};var Or=Pt(null);function Ef(){var e=Or.current;return e!==null?e:$t.pooledCache}function Kl(e,n){n===null?at(Or,Or.current):at(Or,n.pool)}function Km(){var e=Ef();return e===null?null:{parent:vn._currentValue,pool:e}}var Ss=Error(s(460)),bf=Error(s(474)),Ql=Error(s(542)),Jl={then:function(){}};function Qm(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Jm(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(Wi,Wi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,eg(e),e===void 0&&!("reason"in n)?Error(s(600)):e;default:if(typeof n.status=="string")n.then(Wi,Wi);else{if(e=$t,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,eg(e),e}throw Ir=n,Ss}}function Pr(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ir=a,Ss):a}}var Ir=null;function $m(){if(Ir===null)throw Error(s(459));var e=Ir;return Ir=null,e}function eg(e){if(e===Ss||e===Ql)throw Error(s(483))}var ys=null,Po=0;function $l(e){var n=Po;return Po+=1,ys===null&&(ys=[]),Jm(ys,e,n)}function Wa(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function eu(e,n){throw n.$$typeof===N?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function tg(e){function n(K,k){if(e){var te=K.deletions;te===null?(K.deletions=[k],K.flags|=16):te.push(k)}}function a(K,k){if(!e)return null;for(;k!==null;)n(K,k),k=k.sibling;return null}function r(K){for(var k=new Map;K!==null;)K.key===null?k.set(K.index,K):k.set(K.key,K),K=K.sibling;return k}function u(K,k){return K=ga(K,k),K.index=0,K.sibling=null,K}function c(K,k,te){return K.index=te,e?(te=K.alternate,te!==null?(te=te.index,te<k?(K.flags|=2,k):te):(K.flags|=134217730,k)):(K.flags|=1048576,k)}function g(K){return e&&K.alternate===null&&(K.flags|=134217730),K}function A(K,k,te,_e){return k===null||k.tag!==6?(k=pf(te,K.mode,_e),k.return=K,k):(k=u(k,te),k.return=K,k)}function P(K,k,te,_e){var qe=te.type;return qe===q?(K=le(K,k,te.props.children,_e,te.key),Wa(K,te),K):k!==null&&(k.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===de&&Pr(qe)===k.type)?(k=u(k,te.props),Wa(k,te),k.return=K,k):(k=Xl(te.type,te.key,te.props,null,K.mode,_e),Wa(k,te),k.return=K,k)}function Q(K,k,te,_e){return k===null||k.tag!==4||k.stateNode.containerInfo!==te.containerInfo||k.stateNode.implementation!==te.implementation?(k=mf(te,K.mode,_e),k.return=K,k):(k=u(k,te.children||[]),k.return=K,k)}function le(K,k,te,_e,qe){return k===null||k.tag!==7?(k=Cr(te,K.mode,_e,qe),k.return=K,k):(k=u(k,te),k.return=K,k)}function xe(K,k,te){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=pf(""+k,K.mode,te),k.return=K,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case Z:return te=Xl(k.type,k.key,k.props,null,K.mode,te),Wa(te,k),te.return=K,te;case B:return k=mf(k,K.mode,te),k.return=K,k;case de:return k=Pr(k),xe(K,k,te)}if(tt(k)||Ee(k))return k=Cr(k,K.mode,te,null),k.return=K,k;if(typeof k.then=="function")return xe(K,$l(k),te);if(k.$$typeof===ee)return xe(K,jl(K,k),te);eu(K,k)}return null}function j(K,k,te,_e){var qe=k!==null?k.key:null;if(typeof te=="string"&&te!==""||typeof te=="number"||typeof te=="bigint")return qe!==null?null:A(K,k,""+te,_e);if(typeof te=="object"&&te!==null){switch(te.$$typeof){case Z:return te.key===qe?P(K,k,te,_e):null;case B:return te.key===qe?Q(K,k,te,_e):null;case de:return te=Pr(te),j(K,k,te,_e)}if(tt(te)||Ee(te))return qe!==null?null:le(K,k,te,_e,null);if(typeof te.then=="function")return j(K,k,$l(te),_e);if(te.$$typeof===ee)return j(K,k,jl(K,te),_e);eu(K,te)}return null}function se(K,k,te,_e,qe){if(typeof _e=="string"&&_e!==""||typeof _e=="number"||typeof _e=="bigint")return K=K.get(te)||null,A(k,K,""+_e,qe);if(typeof _e=="object"&&_e!==null){switch(_e.$$typeof){case Z:return K=K.get(_e.key===null?te:_e.key)||null,P(k,K,_e,qe);case B:return K=K.get(_e.key===null?te:_e.key)||null,Q(k,K,_e,qe);case de:return _e=Pr(_e),se(K,k,te,_e,qe)}if(tt(_e)||Ee(_e))return K=K.get(te)||null,le(k,K,_e,qe,null);if(typeof _e.then=="function")return se(K,k,te,$l(_e),qe);if(_e.$$typeof===ee)return se(K,k,te,jl(k,_e),qe);eu(k,_e)}return null}function He(K,k,te,_e){for(var qe=null,wt=null,$e=k,st=k=0,Sn=null;$e!==null&&st<te.length;st++){$e.index>st?(Sn=$e,$e=null):Sn=$e.sibling;var Ot=j(K,$e,te[st],_e);if(Ot===null){$e===null&&($e=Sn);break}e&&$e&&Ot.alternate===null&&n(K,$e),k=c(Ot,k,st),wt===null?qe=Ot:wt.sibling=Ot,wt=Ot,$e=Sn}if(st===te.length)return a(K,$e),Mt&&va(K,st),qe;if($e===null){for(;st<te.length;st++)$e=xe(K,te[st],_e),$e!==null&&(k=c($e,k,st),wt===null?qe=$e:wt.sibling=$e,wt=$e);return Mt&&va(K,st),qe}for($e=r($e);st<te.length;st++)Sn=se($e,K,st,te[st],_e),Sn!==null&&(e&&(Ot=Sn.alternate,Ot!==null&&$e.delete(Ot.key===null?st:Ot.key)),k=c(Sn,k,st),wt===null?qe=Sn:wt.sibling=Sn,wt=Sn);return e&&$e.forEach(function(cr){return n(K,cr)}),Mt&&va(K,st),qe}function je(K,k,te,_e){if(te==null)throw Error(s(151));for(var qe=null,wt=null,$e=k,st=k=0,Sn=null,Ot=te.next();$e!==null&&!Ot.done;st++,Ot=te.next()){$e.index>st?(Sn=$e,$e=null):Sn=$e.sibling;var cr=j(K,$e,Ot.value,_e);if(cr===null){$e===null&&($e=Sn);break}e&&$e&&cr.alternate===null&&n(K,$e),k=c(cr,k,st),wt===null?qe=cr:wt.sibling=cr,wt=cr,$e=Sn}if(Ot.done)return a(K,$e),Mt&&va(K,st),qe;if($e===null){for(;!Ot.done;st++,Ot=te.next())Ot=xe(K,Ot.value,_e),Ot!==null&&(k=c(Ot,k,st),wt===null?qe=Ot:wt.sibling=Ot,wt=Ot);return Mt&&va(K,st),qe}for($e=r($e);!Ot.done;st++,Ot=te.next())Ot=se($e,K,st,Ot.value,_e),Ot!==null&&(e&&(Sn=Ot.alternate,Sn!==null&&$e.delete(Sn.key===null?st:Sn.key)),k=c(Ot,k,st),wt===null?qe=Ot:wt.sibling=Ot,wt=Ot);return e&&$e.forEach(function(VM){return n(K,VM)}),Mt&&va(K,st),qe}function xt(K,k,te,_e){if(typeof te=="object"&&te!==null&&te.type===q&&te.key===null&&te.props.ref===void 0&&(te=te.props.children),typeof te=="object"&&te!==null){switch(te.$$typeof){case Z:e:{for(var qe=te.key;k!==null;){if(k.key===qe){if(qe=te.type,qe===q){if(k.tag===7){a(K,k.sibling),_e=u(k,te.props.children),Wa(_e,te),_e.return=K,K=_e;break e}}else if(k.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===de&&Pr(qe)===k.type){a(K,k.sibling),_e=u(k,te.props),Wa(_e,te),_e.return=K,K=_e;break e}a(K,k);break}else n(K,k);k=k.sibling}te.type===q?(_e=Cr(te.props.children,K.mode,_e,te.key),Wa(_e,te),_e.return=K,K=_e):(_e=Xl(te.type,te.key,te.props,null,K.mode,_e),Wa(_e,te),_e.return=K,K=_e)}return g(K);case B:e:{for(qe=te.key;k!==null;){if(k.key===qe)if(k.tag===4&&k.stateNode.containerInfo===te.containerInfo&&k.stateNode.implementation===te.implementation){a(K,k.sibling),_e=u(k,te.children||[]),_e.return=K,K=_e;break e}else{a(K,k);break}else n(K,k);k=k.sibling}_e=mf(te,K.mode,_e),_e.return=K,K=_e}return g(K);case de:return te=Pr(te),xt(K,k,te,_e)}if(tt(te))return He(K,k,te,_e);if(Ee(te)){if(qe=Ee(te),typeof qe!="function")throw Error(s(150));return te=qe.call(te),je(K,k,te,_e)}if(typeof te.then=="function")return xt(K,k,$l(te),_e);if(te.$$typeof===ee)return xt(K,k,jl(K,te),_e);eu(K,te)}return typeof te=="string"&&te!==""||typeof te=="number"||typeof te=="bigint"?(te=""+te,k!==null&&k.tag===6?(a(K,k.sibling),_e=u(k,te),_e.return=K,K=_e):(a(K,k),_e=pf(te,K.mode,_e),_e.return=K,K=_e),g(K)):a(K,k)}return function(K,k,te,_e){try{Po=0;var qe=xt(K,k,te,_e);return ys=null,qe}catch($e){if($e===Ss||$e===Ql)throw $e;var wt=Kn(29,$e,null,K.mode);return wt.lanes=_e,wt.return=K,wt}finally{}}}var zr=tg(!0),ng=tg(!1),qa=!1;function Tf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Af(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ya(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Za(e,n,a){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Ht&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=Vl(e),Bm(e,null,a),n}return Gl(e,r,n,a),Vl(e)}function Io(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,_o(e,a)}}function Rf(e,n){var a=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var g={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?u=c=g:c=c.next=g,a=a.next}while(a!==null);c===null?u=c=n:c=c.next=n}else u=c=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Cf=!1;function zo(){if(Cf){var e=xs;if(e!==null)throw e}}function Fo(e,n,a,r){Cf=!1;var u=e.updateQueue;qa=!1;var c=u.firstBaseUpdate,g=u.lastBaseUpdate,A=u.shared.pending;if(A!==null){u.shared.pending=null;var P=A,Q=P.next;P.next=null,g===null?c=Q:g.next=Q,g=P;var le=e.alternate;le!==null&&(le=le.updateQueue,A=le.lastBaseUpdate,A!==g&&(A===null?le.firstBaseUpdate=Q:A.next=Q,le.lastBaseUpdate=P))}if(c!==null){var xe=u.baseState;g=0,le=Q=P=null,A=c;do{var j=A.lane&-536870913,se=j!==A.lane;if(se?(Ct&j)===j:(r&j)===j){j!==0&&j===Lr&&(Cf=!0),le!==null&&(le=le.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});e:{var He=e,je=A;j=n;var xt=a;switch(je.tag){case 1:if(He=je.payload,typeof He=="function"){xe=He.call(xt,xe,j);break e}xe=He;break e;case 3:He.flags=He.flags&-65537|128;case 0:if(He=je.payload,j=typeof He=="function"?He.call(xt,xe,j):He,j==null)break e;xe=E({},xe,j);break e;case 2:qa=!0}}j=A.callback,j!==null&&(e.flags|=64,se&&(e.flags|=8192),se=u.callbacks,se===null?u.callbacks=[j]:se.push(j))}else se={lane:j,tag:A.tag,payload:A.payload,callback:A.callback,next:null},le===null?(Q=le=se,P=xe):le=le.next=se,g|=j;if(A=A.next,A===null){if(A=u.shared.pending,A===null)break;se=A,A=se.next,se.next=null,u.lastBaseUpdate=se,u.shared.pending=null}}while(!0);le===null&&(P=xe),u.baseState=P,u.firstBaseUpdate=Q,u.lastBaseUpdate=le,c===null&&(u.shared.lanes=0),tr|=g,e.lanes=g,e.memoizedState=xe}}function ig(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function ag(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)ig(a[e],n)}var ja=Pt(null),tu=Pt(0);function rg(e,n){e=ba,at(tu,e),at(ja,n),ba=e|n.baseLanes}function wf(){at(tu,ba),at(ja,ja.current)}function Nf(){ba=tu.current,Nt(ja),Nt(tu)}var Ln=Pt(null),Bn=null;function Ka(e){var n=e.alternate;at(On,On.current&1),at(Ln,e),Bn===null&&(n===null||ja.current!==null||n.memoizedState!==null)&&(Bn=e)}function Df(e){at(On,On.current),at(Ln,e),Bn===null&&(Bn=e)}function sg(e){e.tag===22?(at(On,On.current),at(Ln,e),Bn===null&&(Bn=e)):Qa()}function Qa(){at(On,On.current),at(Ln,Ln.current)}function oi(e){Nt(Ln),Bn===e&&(Bn=null),Nt(On)}var On=Pt(0);function Bo(e,n){at(Ln,Ln.current),at(On,n)}function Uf(e){Nt(On),Nt(Ln),Bn===e&&(Bn=null)}function nu(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||eh(a)||th(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Sa=0,_t=null,Kt=null,_n=null,iu=!1,Ms=!1,Fr=!1,au=0,Ho=0,Es=null,uy=0;function hn(){throw Error(s(321))}function Lf(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!si(e[a],n[a]))return!1;return!0}function Of(e,n,a,r,u,c){return Sa=c,_t=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Me.H=e===null||e.memoizedState===null?Xg:kg,Fr=!1,c=a(r,u),Fr=!1,Ms&&(c=lg(n,a,r,u)),og(e),c}function og(e){Me.H=fu;var n=Kt!==null&&Kt.next!==null;if(Sa=0,_n=Kt=_t=null,iu=!1,Ho=0,Es=null,n)throw Error(s(300));e===null||xn||(e=e.dependencies,e!==null&&Zl(e)&&(xn=!0))}function lg(e,n,a,r){_t=e;var u=0;do{if(Ms&&(Es=null),Ho=0,Ms=!1,25<=u)throw Error(s(301));if(u+=1,_n=Kt=null,e.updateQueue!=null){var c=e.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Me.H=vy,c=n(a,r)}while(Ms);return c}function cy(){var e=Me.H,n=e.useState()[0];return n=typeof n.then=="function"?Go(n):n,e=e.useState()[0],(Kt!==null?Kt.memoizedState:null)!==e&&(_t.flags|=1024),n}function Pf(){var e=au!==0;return au=0,e}function If(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function zf(e){if(iu){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}iu=!1}Sa=0,_n=Kt=_t=null,Ms=!1,Ho=au=0,Es=null}function Xn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return _n===null?_t.memoizedState=_n=e:_n=_n.next=e,_n}function gn(){if(Kt===null){var e=_t.alternate;e=e!==null?e.memoizedState:null}else e=Kt.next;var n=_n===null?_t.memoizedState:_n.next;if(n!==null)_n=n,Kt=e;else{if(e===null)throw _t.alternate===null?Error(s(467)):Error(s(310));Kt=e,e={memoizedState:Kt.memoizedState,baseState:Kt.baseState,baseQueue:Kt.baseQueue,queue:Kt.queue,next:null},_n===null?_t.memoizedState=_n=e:_n=_n.next=e}return _n}function ru(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Go(e){var n=Ho;return Ho+=1,Es===null&&(Es=[]),e=Jm(Es,e,n),n=_t,(_n===null?n.memoizedState:_n.next)===null&&(n=n.alternate,Me.H=n===null||n.memoizedState===null?Xg:kg),e}function su(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Go(e);if(e.$$typeof===$)return;if(e.$$typeof===ee)return Un(e)}throw Error(s(438,String(e)))}function Ff(e){var n=null,a=_t.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=_t.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=ru(),_t.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),r=0;r<e;r++)a[r]=et;return n.index++,a}function ya(e,n){return typeof n=="function"?n(e):n}function ou(e){var n=gn();return Bf(n,Kt,e)}function Bf(e,n,a){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=e.baseQueue,c=r.pending;if(c!==null){if(u!==null){var g=u.next;u.next=c.next,c.next=g}n.baseQueue=u=c,r.pending=null}if(c=e.baseState,u===null)e.memoizedState=c;else{n=u.next;var A=g=null,P=null,Q=n,le=!1;do{var xe=Q.lane&-536870913;if(xe!==Q.lane?(Ct&xe)===xe:(Sa&xe)===xe){var j=Q.revertLane;if(j===0)P!==null&&(P=P.next={lane:0,revertLane:0,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),xe===Lr&&(le=!0);else if((Sa&j)===j){Q=Q.next,j===Lr&&(le=!0);continue}else xe={lane:0,revertLane:Q.revertLane,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},P===null?(A=P=xe,g=c):P=P.next=xe,_t.lanes|=j,tr|=j;xe=Q.action,Fr&&a(c,xe),c=Q.hasEagerState?Q.eagerState:a(c,xe)}else j={lane:xe,revertLane:Q.revertLane,gesture:Q.gesture,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},P===null?(A=P=j,g=c):P=P.next=j,_t.lanes|=xe,tr|=xe;Q=Q.next}while(Q!==null&&Q!==n);if(P===null?g=c:P.next=A,!si(c,e.memoizedState)&&(xn=!0,le&&(a=xs,a!==null)))throw a;e.memoizedState=c,e.baseState=g,e.baseQueue=P,r.lastRenderedState=c}return u===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Hf(e){var n=gn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var r=a.dispatch,u=a.pending,c=n.memoizedState;if(u!==null){a.pending=null;var g=u=u.next;do c=e(c,g.action),g=g.next;while(g!==u);si(c,n.memoizedState)||(xn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,r]}function ug(e,n,a){var r=_t,u=gn(),c=Mt;if(c){if(a===void 0)throw Error(s(407));a=a()}else a=n();var g=!si((Kt||u).memoizedState,a);if(g&&(u.memoizedState=a,xn=!0),u=u.queue,Xf(dg.bind(null,r,u,e),[e]),e=u.getSnapshot!==n||g||_n!==null&&(_n.memoizedState.tag&1)!==0,bs(e?9:8,{destroy:void 0},fg.bind(null,r,u,a,n),null),e){if(r.flags|=2048,$t===null)throw Error(s(349));c||(Sa&127)!==0||cg(r,n,a)}return a}function cg(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=_t.updateQueue,n===null?(n=ru(),_t.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function fg(e,n,a,r){n.value=a,n.getSnapshot=r,hg(n)&&pg(e)}function dg(e,n,a){return a(function(){hg(n)&&pg(e)})}function hg(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!si(e,a)}catch{return!0}}function pg(e){var n=Rr(e,2);n!==null&&ei(n,e,2)}function Gf(e){var n=Xn();if(typeof e=="function"){var a=e;if(e=a(),Fr){Te(!0);try{a()}finally{Te(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:e},n}function mg(e,n,a,r){return e.baseState=a,Bf(e,Kt,typeof r=="function"?r:ya)}function fy(e,n,a,r,u){if(cu(e))throw Error(s(485));if(e=n.action,e!==null){var c={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){c.listeners.push(g)}};Me.T!==null?a(!0):c.isTransition=!1,r(c),a=n.pending,a===null?(c.next=n.pending=c,gg(n,c)):(c.next=a.next,n.pending=a.next=c)}}function gg(e,n){var a=n.action,r=n.payload,u=e.state;if(n.isTransition){var c=Me.T,g={};g.types=c!==null?c.types:null,Me.T=g;try{var A=a(u,r),P=Me.S;P!==null&&P(g,A),vg(e,n,A)}catch(Q){Vf(e,n,Q)}finally{c!==null&&g.types!==null&&(c.types=g.types),Me.T=c}}else try{c=a(u,r),vg(e,n,c)}catch(Q){Vf(e,n,Q)}}function vg(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){_g(e,n,r)},function(r){return Vf(e,n,r)}):_g(e,n,a)}function _g(e,n,a){n.status="fulfilled",n.value=a,xg(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,gg(e,a)))}function Vf(e,n,a){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,xg(n),n=n.next;while(n!==r)}e.action=null}function xg(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function Sg(e,n){return n}function yg(e,n){if(Mt){var a=$t.formState;if(a!==null){e:{var r=_t;if(Mt){if(en){t:{for(var u=en,c=Ei;u.nodeType!==8;){if(!c){u=null;break t}if(u=Ti(u.nextSibling),u===null){u=null;break t}}c=u.data,u=c==="F!"||c==="F"?u:null}if(u){en=Ti(u.nextSibling),r=u.data==="F!";break e}}Xa(r)}r=!1}r&&(n=a[0])}}return a=Xn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sg,lastRenderedState:n},a.queue=r,a=Hg.bind(null,_t,r),r.dispatch=a,r=Gf(!1),c=Zf.bind(null,_t,!1,r.queue),r=Xn(),u={state:n,dispatch:null,action:e,pending:null},r.queue=u,a=fy.bind(null,_t,u,c,a),u.dispatch=a,r.memoizedState=e,[n,a,!1]}function Mg(e){var n=gn();return Eg(n,Kt,e)}function Eg(e,n,a){if(n=Bf(e,n,Sg)[0],e=ou(ya)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Go(n)}catch(g){throw g===Ss?Ql:g}else r=n;n=gn();var u=n.queue,c=u.dispatch;return a!==n.memoizedState&&(_t.flags|=2048,bs(9,{destroy:void 0},dy.bind(null,u,a),null)),[r,c,e]}function dy(e,n){e.action=n}function bg(e){var n=gn(),a=Kt;if(a!==null)return Eg(n,a,e);gn(),n=n.memoizedState,a=gn();var r=a.queue.dispatch;return a.memoizedState=e,[n,r,!1]}function bs(e,n,a,r){return e={tag:e,create:a,deps:r,inst:n,next:null},n=_t.updateQueue,n===null&&(n=ru(),_t.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(r=a.next,a.next=e,e.next=r,n.lastEffect=e),e}function Tg(){return gn().memoizedState}function lu(e,n,a,r){var u=Xn();_t.flags|=e,u.memoizedState=bs(1|n,{destroy:void 0},a,r===void 0?null:r)}function uu(e,n,a,r){var u=gn();r=r===void 0?null:r;var c=u.memoizedState.inst;Kt!==null&&r!==null&&Lf(r,Kt.memoizedState.deps)?u.memoizedState=bs(n,c,a,r):(_t.flags|=e,u.memoizedState=bs(1|n,c,a,r))}function Ag(e,n){lu(8390656,8,e,n)}function Xf(e,n){uu(2048,8,e,n)}function hy(e){_t.flags|=4;var n=_t.updateQueue;if(n===null)n=ru(),_t.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function Rg(e){var n=gn().memoizedState;return hy({ref:n,nextImpl:e}),function(){if((Ht&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Cg(e,n){return uu(4,2,e,n)}function wg(e,n){return uu(4,4,e,n)}function Ng(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Dg(e,n,a){a=a!=null?a.concat([e]):null,uu(4,4,Ng.bind(null,n,e),a)}function kf(){}function Ug(e,n){var a=gn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Lf(n,r[1])?r[0]:(a.memoizedState=[e,n],e)}function Lg(e,n){var a=gn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Lf(n,r[1]))return r[0];if(r=e(),Fr){Te(!0);try{e()}finally{Te(!1)}}return a.memoizedState=[r,n],r}function Wf(e,n,a){return a===void 0||(Sa&1073741824)!==0&&(Ct&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=X0(),_t.lanes|=e,tr|=e,a)}function Og(e,n,a,r){return si(a,n)?a:ja.current!==null?(e=Wf(e,a,r),si(e,n)||(xn=!0),e):(Sa&106)===0||(Sa&1073741824)!==0&&(Ct&261930)===0?(xn=!0,e.memoizedState=a):(e=X0(),_t.lanes|=e,tr|=e,n)}function Pg(e,n,a,r,u){var c=Ge.p;Ge.p=c!==0&&8>c?c:8;var g=Me.T,A={};A.types=g!==null?g.types:null,Me.T=A,Zf(e,!1,n,a);try{var P=u(),Q=Me.S;if(Q!==null&&Q(A,P),P!==null&&typeof P=="object"&&typeof P.then=="function"){var le=ly(P,r);Vo(e,n,le,fi(e))}else Vo(e,n,r,fi(e))}catch(xe){Vo(e,n,{then:function(){},status:"rejected",reason:xe},fi())}finally{Ge.p=c,g!==null&&A.types!==null&&(g.types=A.types),Me.T=g}}function py(){}function qf(e,n,a,r){if(e.tag!==5)throw Error(s(476));var u=Ig(e).queue;Pg(e,u,n,vt,a===null?py:function(){return zg(e),a(r)})}function Ig(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:vt,baseState:vt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:vt},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function zg(e){var n=Ig(e);n.next===null&&(n=e.alternate.memoizedState),Vo(e,n.next.queue,{},fi())}function Yf(){return Un(Xs)}function Fg(){return gn().memoizedState}function Bg(){return gn().memoizedState}function my(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=fi();e=Ya(a);var r=Za(n,e,a);r!==null&&(ei(r,n,a),Io(r,n,a)),n={cache:yf()},e.payload=n;return}n=n.return}}function gy(e,n,a){var r=fi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},cu(e)?Gg(n,a):(a=df(e,n,a,r),a!==null&&(ei(a,e,r),Vg(a,n,r)))}function Hg(e,n,a){var r=fi();Vo(e,n,a,r)}function Vo(e,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(cu(e))Gg(n,u);else{var c=e.alternate;if(e.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var g=n.lastRenderedState,A=c(g,a);if(u.hasEagerState=!0,u.eagerState=A,si(A,g))return Gl(e,n,u,0),$t===null&&Hl(),!1}catch{}finally{}if(a=df(e,n,u,r),a!==null)return ei(a,e,r),Vg(a,n,r),!0}return!1}function Zf(e,n,a,r){if(r={lane:2,revertLane:Fd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},cu(e)){if(n)throw Error(s(479))}else n=df(e,a,r,2),n!==null&&ei(n,e,2)}function cu(e){var n=e.alternate;return e===_t||n!==null&&n===_t}function Gg(e,n){Ms=iu=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function Vg(e,n,a){if((a&4194048)!==0){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,_o(e,a)}}var fu={readContext:Un,use:su,useCallback:hn,useContext:hn,useEffect:hn,useImperativeHandle:hn,useLayoutEffect:hn,useInsertionEffect:hn,useMemo:hn,useReducer:hn,useRef:hn,useState:hn,useDebugValue:hn,useDeferredValue:hn,useTransition:hn,useSyncExternalStore:hn,useId:hn,useHostTransitionStatus:hn,useFormState:hn,useActionState:hn,useOptimistic:hn,useMemoCache:hn,useCacheRefresh:hn,useEffectEvent:hn},Xg={readContext:Un,use:su,useCallback:function(e,n){return Xn().memoizedState=[e,n===void 0?null:n],e},useContext:Un,useEffect:Ag,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,lu(4194308,4,Ng.bind(null,n,e),a)},useLayoutEffect:function(e,n){return lu(4194308,4,e,n)},useInsertionEffect:function(e,n){lu(4,2,e,n)},useMemo:function(e,n){var a=Xn();n=n===void 0?null:n;var r=e();if(Fr){Te(!0);try{e()}finally{Te(!1)}}return a.memoizedState=[r,n],r},useReducer:function(e,n,a){var r=Xn();if(a!==void 0){var u=a(n);if(Fr){Te(!0);try{a(n)}finally{Te(!1)}}}else u=n;return r.memoizedState=r.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},r.queue=e,e=e.dispatch=gy.bind(null,_t,e),[r.memoizedState,e]},useRef:function(e){var n=Xn();return e={current:e},n.memoizedState=e},useState:function(e){e=Gf(e);var n=e.queue,a=Hg.bind(null,_t,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:kf,useDeferredValue:function(e,n){var a=Xn();return Wf(a,e,n)},useTransition:function(){var e=Gf(!1);return e=Pg.bind(null,_t,e.queue,!0,!1),Xn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var r=_t,u=Xn();if(Mt){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),$t===null)throw Error(s(349));(Ct&127)!==0||cg(r,n,a)}u.memoizedState=a;var c={value:a,getSnapshot:n};return u.queue=c,Ag(dg.bind(null,r,c,e),[e]),r.flags|=2048,bs(9,{destroy:void 0},fg.bind(null,r,c,a,n),null),a},useId:function(){var e=Xn(),n=$t.identifierPrefix;if(Mt){var a=Yi,r=qi;a=(r&~(1<<32-We(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=au++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=uy++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Yf,useFormState:yg,useActionState:yg,useOptimistic:function(e){var n=Xn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Zf.bind(null,_t,!0,a),a.dispatch=n,[e,n]},useMemoCache:Ff,useCacheRefresh:function(){return Xn().memoizedState=my.bind(null,_t)},useEffectEvent:function(e){var n=Xn(),a={impl:e};return n.memoizedState=a,function(){if((Ht&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},kg={readContext:Un,use:su,useCallback:Ug,useContext:Un,useEffect:Xf,useImperativeHandle:Dg,useInsertionEffect:Cg,useLayoutEffect:wg,useMemo:Lg,useReducer:ou,useRef:Tg,useState:function(){return ou(ya)},useDebugValue:kf,useDeferredValue:function(e,n){var a=gn();return Og(a,Kt.memoizedState,e,n)},useTransition:function(){var e=ou(ya)[0],n=gn().memoizedState;return[typeof e=="boolean"?e:Go(e),n]},useSyncExternalStore:ug,useId:Fg,useHostTransitionStatus:Yf,useFormState:Mg,useActionState:Mg,useOptimistic:function(e,n){var a=gn();return mg(a,Kt,e,n)},useMemoCache:Ff,useCacheRefresh:Bg,useEffectEvent:Rg},vy={readContext:Un,use:su,useCallback:Ug,useContext:Un,useEffect:Xf,useImperativeHandle:Dg,useInsertionEffect:Cg,useLayoutEffect:wg,useMemo:Lg,useReducer:Hf,useRef:Tg,useState:function(){return Hf(ya)},useDebugValue:kf,useDeferredValue:function(e,n){var a=gn();return Kt===null?Wf(a,e,n):Og(a,Kt.memoizedState,e,n)},useTransition:function(){var e=Hf(ya)[0],n=gn().memoizedState;return[typeof e=="boolean"?e:Go(e),n]},useSyncExternalStore:ug,useId:Fg,useHostTransitionStatus:Yf,useFormState:bg,useActionState:bg,useOptimistic:function(e,n){var a=gn();return Kt!==null?mg(a,Kt,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Ff,useCacheRefresh:Bg,useEffectEvent:Rg};function jf(e,n,a,r){n=e.memoizedState,a=a(r,n),a=a==null?n:E({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Kf={enqueueSetState:function(e,n,a){e=e._reactInternals;var r=fi(),u=Ya(r);u.payload=n,a!=null&&(u.callback=a),n=Za(e,u,r),n!==null&&(ei(n,e,r),Io(n,e,r))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var r=fi(),u=Ya(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Za(e,u,r),n!==null&&(ei(n,e,r),Io(n,e,r))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=fi(),r=Ya(a);r.tag=2,n!=null&&(r.callback=n),n=Za(e,r,a),n!==null&&(ei(n,e,a),Io(n,e,a))}};function Wg(e,n,a,r,u,c,g){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,c,g):n.prototype&&n.prototype.isPureReactComponent?!Co(a,r)||!Co(u,c):!0}function qg(e,n,a,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==e&&Kf.enqueueReplaceState(n,n.state,null)}function Br(e,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(e=e.defaultProps){a===n&&(a=E({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function Yg(e){Bl(e)}function Zg(e){console.error(e)}function jg(e){Bl(e)}function du(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function Kg(e,n,a){try{var r=e.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Qf(e,n,a){return a=Ya(a),a.tag=3,a.payload={element:null},a.callback=function(){du(e,n)},a}function Qg(e){return e=Ya(e),e.tag=3,e}function Jg(e,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var c=r.value;e.payload=function(){return u(c)},e.callback=function(){Kg(n,a,r)}}var g=a.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(e.callback=function(){Kg(n,a,r),typeof u!="function"&&(nr===null?nr=new Set([this]):nr.add(this));var A=r.stack;this.componentDidCatch(r.value,{componentStack:A!==null?A:""})})}function _y(e,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Dr(n,a,u,!0),a=Ln.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Bn===null?Lu():a.alternate===null&&pn===0&&(pn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===Jl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Pd(e,r,u)),!1;case 22:return a.flags|=65536,r===Jl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Pd(e,r,u)),!1}throw Error(s(435,a.tag))}return Pd(e,r,u),Lu(),!1}if(Mt)return n=Ln.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==vf&&(e=Error(s(422),{cause:r}),Do(Si(e,a)))):(r!==vf&&(n=Error(s(423),{cause:r}),Do(Si(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,r=Si(r,a),u=Qf(e.stateNode,r,u),Rf(e,u),pn!==4&&(pn=2)),!1;var c=Error(s(520),{cause:r});if(c=Si(c,a),Ko===null?Ko=[c]:Ko.push(c),pn!==4&&(pn=2),n===null)return!0;r=Si(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=Qf(a.stateNode,r,e),Rf(a,e),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(nr===null||!nr.has(c))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Qg(u),Jg(u,e,a,r),Rf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Jf=Error(s(461)),xn=!1;function En(e,n,a,r){n.child=e===null?ng(n,null,a,r):zr(n,e.child,a,r)}function $g(e,n,a,r,u){a=a.render;var c=n.ref;if("ref"in r){var g={};for(var A in r)A!=="ref"&&(g[A]=r[A])}else g=r;return Ur(n),r=Of(e,n,a,g,c,u),A=Pf(),e!==null&&!xn?(If(e,n,u),Ma(e,n,u)):(Mt&&A&&Wl(n),n.flags|=1,En(e,n,r,u),n.child)}function e0(e,n,a,r,u){if(e===null){var c=a.type;return typeof c=="function"&&!hf(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,t0(e,n,c,r,u)):(e=Xl(a.type,null,r,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(c=e.child,!sd(e,u)){var g=c.memoizedProps;if(a=a.compare,a=a!==null?a:Co,a(g,r)&&e.ref===n.ref)return Ma(e,n,u)}return n.flags|=1,e=ga(c,r),e.ref=n.ref,e.return=n,n.child=e}function t0(e,n,a,r,u){if(e!==null){var c=e.memoizedProps;if(Co(c,r)&&e.ref===n.ref)if(xn=!1,n.pendingProps=r=c,sd(e,u))(e.flags&131072)!==0&&(xn=!0);else return n.lanes=e.lanes,Ma(e,n,u)}return $f(e,n,a,r,u)}function n0(e,n,a,r){var u=r.children,c=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,e!==null){for(r=n.child=e.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~c}else r=0,n.child=null;return i0(e,n,c,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&Kl(n,c!==null?c.cachePool:null),c!==null?rg(n,c):wf(),sg(n);else return r=n.lanes=536870912,i0(e,n,c!==null?c.baseLanes|a:a,a,r)}else c!==null?(Kl(n,c.cachePool),rg(n,c),Qa(),n.memoizedState=null):(e!==null&&Kl(n,null),wf(),Qa());return En(e,n,u,a),n.child}function Xo(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function i0(e,n,a,r,u){var c=Ef();return c=c===null?null:{parent:vn._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},e!==null&&Kl(n,null),wf(),sg(n),e!==null&&Dr(e,n,r,!0),n.childLanes=u,null}function hu(e,n){return n=pu({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function a0(e,n,a){return zr(n,e.child,null,a),e=hu(n,n.pendingProps),e.flags|=2,oi(n),n.memoizedState=null,e}function xy(e,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(Mt){if(r.mode==="hidden")return e=hu(n,r),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Xo(null,e);if(Df(n),(e=en)?(e=Nv(e,Ei),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ga!==null?{id:qi,overflow:Yi}:null,retryLane:536870912,hydrationErrors:null},a=Gm(e),a.return=n,n.child=a,Rn=n,en=null)):e=null,e===null)throw Xa(n);return n.lanes=536870912,null}return hu(n,r)}var c=e.memoizedState;if(c!==null){var g=c.dehydrated;if(Df(n),u)if(n.flags&256)n.flags&=-257,n=a0(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(xn||Dr(e,n,a,!1),u=(a&e.childLanes)!==0,xn||u){if(ja.current===null){if(r=$t,r!==null&&(g=Fa(r,a),g!==0&&g!==c.retryLane))throw c.retryLane=g,Rr(e,g),ei(r,e,g),Jf;Lu()}n=a0(e,n,a)}else e=c.treeContext,en=Ti(g.nextSibling),Rn=n,Mt=!0,Va=null,Ei=!1,e!==null&&km(n,e),n=hu(n,r),n.flags|=134221824;return n}return e=ga(e.child,{mode:r.mode,children:r.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Ts(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function $f(e,n,a,r,u){return Ur(n),a=Of(e,n,a,r,void 0,u),r=Pf(),e!==null&&!xn?(If(e,n,u),Ma(e,n,u)):(Mt&&r&&Wl(n),n.flags|=1,En(e,n,a,u),n.child)}function r0(e,n,a,r,u,c){return Ur(n),n.updateQueue=null,a=lg(n,r,a,u),og(e),r=Pf(),e!==null&&!xn?(If(e,n,c),Ma(e,n,c)):(Mt&&r&&Wl(n),n.flags|=1,En(e,n,a,c),n.child)}function s0(e,n,a,r,u){if(Ur(n),n.stateNode===null){var c=ms,g=a.contextType;typeof g=="object"&&g!==null&&(c=Un(g)),c=new a(r,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Kf,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=r,c.state=n.memoizedState,c.refs={},Tf(n),g=a.contextType,c.context=typeof g=="object"&&g!==null?Un(g):ms,c.state=n.memoizedState,g=a.getDerivedStateFromProps,typeof g=="function"&&(jf(n,a,g,r),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(g=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),g!==c.state&&Kf.enqueueReplaceState(c,c.state,null),Fo(n,r,c,u),zo(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(e===null){c=n.stateNode;var A=n.memoizedProps,P=Br(a,A);c.props=P;var Q=c.context,le=a.contextType;g=ms,typeof le=="object"&&le!==null&&(g=Un(le));var xe=a.getDerivedStateFromProps;le=typeof xe=="function"||typeof c.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,le||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(A||Q!==g)&&qg(n,c,r,g),qa=!1;var j=n.memoizedState;c.state=j,Fo(n,r,c,u),zo(),Q=n.memoizedState,A||j!==Q||qa?(typeof xe=="function"&&(jf(n,a,xe,r),Q=n.memoizedState),(P=qa||Wg(n,a,P,r,j,Q,g))?(le||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=Q),c.props=r,c.state=Q,c.context=g,r=P):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{c=n.stateNode,Af(e,n),g=n.memoizedProps,le=Br(a,g),c.props=le,xe=n.pendingProps,j=c.context,Q=a.contextType,P=ms,typeof Q=="object"&&Q!==null&&(P=Un(Q)),A=a.getDerivedStateFromProps,(Q=typeof A=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(g!==xe||j!==P)&&qg(n,c,r,P),qa=!1,j=n.memoizedState,c.state=j,Fo(n,r,c,u),zo();var se=n.memoizedState;g!==xe||j!==se||qa||e!==null&&e.dependencies!==null&&Zl(e.dependencies)?(typeof A=="function"&&(jf(n,a,A,r),se=n.memoizedState),(le=qa||Wg(n,a,le,r,j,se,P)||e!==null&&e.dependencies!==null&&Zl(e.dependencies))?(Q||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,se,P),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,se,P)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||g===e.memoizedProps&&j===e.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===e.memoizedProps&&j===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=se),c.props=r,c.state=se,c.context=P,r=le):(typeof c.componentDidUpdate!="function"||g===e.memoizedProps&&j===e.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===e.memoizedProps&&j===e.memoizedState||(n.flags|=1024),r=!1)}return c=r,Ts(e,n),r=(n.flags&128)!==0,c||r?(c=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,e!==null&&r?(n.child=zr(n,e.child,null,u),n.child=zr(n,null,a,u)):En(e,n,a,u),n.memoizedState=c.state,e=n.child):e=Ma(e,n,u),e}function o0(e,n,a,r){return wr(),n.flags|=256,En(e,n,a,r),n.child}var ed={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function td(e){return{baseLanes:e,cachePool:Km()}}function nd(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=ci),e}function l0(e,n,a){var r=n.pendingProps,u=!1,c=(n.flags&128)!==0,g;if((g=c)||(g=e!==null&&e.memoizedState===null?!1:(On.current&2)!==0),g&&(u=!0,n.flags&=-129),g=(n.flags&32)!==0,n.flags&=-33,e===null){if(Mt){if(u?Ka(n):Qa(),(e=en)?(e=Nv(e,Ei),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ga!==null?{id:qi,overflow:Yi}:null,retryLane:536870912,hydrationErrors:null},a=Gm(e),a.return=n,n.child=a,Rn=n,en=null)):e=null,e===null)throw Xa(n);return th(e)?n.lanes=32:n.lanes=536870912,null}return c=r.children,r=r.fallback,u?(Qa(),u=n.mode,c=pu({mode:"hidden",children:c},u),r=Cr(r,u,a,null),c.return=n,r.return=n,c.sibling=r,n.child=c,r=n.child,r.memoizedState=td(a),r.childLanes=nd(e,g,a),n.memoizedState=ed,Xo(null,r)):(Ka(n),id(n,c))}var A=e.memoizedState;if(A!==null){var P=A.dehydrated;if(P!==null)return Sy(e,n,c,g,r,P,A,a)}return u?(Qa(),u=r.fallback,c=n.mode,A=e.child,P=A.sibling,r=ga(A,{mode:"hidden",children:r.children}),r.subtreeFlags=A.subtreeFlags&1206910976,P!==null?u=ga(P,u):(u=Cr(u,c,a,null),u.flags|=2),u.return=n,r.return=n,r.sibling=u,n.child=r,Xo(null,r),r=n.child,u=e.child.memoizedState,u===null?u=td(a):(c=u.cachePool,c!==null?(A=vn._currentValue,c=c.parent!==A?{parent:A,pool:A}:c):c=Km(),u={baseLanes:u.baseLanes|a,cachePool:c}),r.memoizedState=u,r.childLanes=nd(e,g,a),n.memoizedState=ed,Xo(e.child,r)):(Ka(n),a=e.child,e=a.sibling,a=ga(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,e!==null&&(g=n.deletions,g===null?(n.deletions=[e],n.flags|=16):g.push(e)),n.child=a,n.memoizedState=null,a)}function id(e,n){return n=pu({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function pu(e,n){return e=Kn(22,e,null,n),e.lanes=0,e}function mu(e,n,a){return zr(n,e.child,null,a),e=id(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Sy(e,n,a,r,u,c,g,A){if(a)return n.flags&256?(Ka(n),n.flags&=-257,mu(e,n,A)):n.memoizedState!==null?(Qa(),n.child=e.child,n.flags|=128,null):(Qa(),c=u.fallback,g=n.mode,u=pu({mode:"visible",children:u.children},g),c=Cr(c,g,A,null),c.flags|=2,u.return=n,c.return=n,u.sibling=c,n.child=u,zr(n,e.child,null,A),u=n.child,u.memoizedState=td(A),u.childLanes=nd(e,r,A),n.memoizedState=ed,Xo(null,u));if(Ka(n),th(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var P=r.dgst;return r=P,r!==""&&(u=Error(s(419)),u.stack="",u.digest=r,Do({value:u,source:null,stack:null})),mu(e,n,A)}if(xn||Dr(e,n,A,!1),r=(A&e.childLanes)!==0,xn||r){if(ja.current!==null)return mu(e,n,A);if(r=$t,r!==null&&(u=Fa(r,A),u!==0&&u!==g.retryLane))throw g.retryLane=u,Rr(e,u),ei(r,e,u),Jf;return eh(c)||Lu(),mu(e,n,A)}return eh(c)?(n.flags|=192,n.child=e.child,null):(e=g.treeContext,en=Ti(c.nextSibling),Rn=n,Mt=!0,Va=null,Ei=!1,e!==null&&km(n,e),n=id(n,u.children),n.flags|=134221824,n)}function u0(e,n,a){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),Yl(e.return,n,a)}function c0(e){for(var n=null;e!==null;){var a=e.alternate;a!==null&&nu(a)===null&&(n=e),e=e.sibling}return n}function gu(e,n,a,r,u,c){var g=e.memoizedState;g===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:c}:(g.isBackwards=n,g.rendering=null,g.renderingStartTime=0,g.last=r,g.tail=a,g.tailMode=u,g.treeForkCount=c)}function ad(e){var n=e.child;for(e.child=null;n!==null;){var a=n.sibling;n.sibling=e.child,e.child=n,n=a}}function rd(e,n,a){var r=n.pendingProps,u=r.revealOrder,c=r.tail;r=r.children;var g=On.current;if(n.flags&128)return Bo(n,g),null;var A=(g&2)!==0;if(A?(g=g&1|2,n.flags|=128):g&=1,Bo(n,g),u==="backwards"&&e!==null?(ad(e),En(e,n,r,a),ad(e)):En(e,n,r,a),r=Mt?No:0,!A&&e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&u0(e,a,n);else if(e.tag===19)u0(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"backwards":a=c0(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,ad(n)),gu(n,!0,u,null,c,r);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&nu(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}gu(n,!0,a,null,c,r);break;case"together":gu(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=c0(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),gu(n,!1,u,a,c,r)}return n.child}function f0(e,n,a){var r=n.pendingProps;return ka(n,n.type,r.value),En(e,n,r.children,a),n.child}function Ma(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),tr|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Dr(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=ga(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=ga(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function sd(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&Zl(e)))}function yy(e,n,a){switch(n.tag){case 3:It(n,n.stateNode.containerInfo),ka(n,vn,e.memoizedState.cache),wr();break;case 27:case 5:on(n);break;case 4:It(n,n.stateNode.containerInfo);break;case 10:ka(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Df(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ka(n),n.flags|=128,null;r=Dr(e,n,a,!1);var u=n.child.childLanes;return r||(a&u)!==0?l0(e,n,a):(Ka(n),e=Ma(e,n,a),e!==null?e.sibling:null)}Ka(n);break;case 19:if(n.flags&128)return rd(e,n,a);if(u=(e.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Dr(e,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return rd(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Bo(n,On.current),r)break;return null;case 22:return n.lanes=0,n0(e,n,a,n.pendingProps);case 24:ka(n,vn,e.memoizedState.cache)}return Ma(e,n,a)}function d0(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)xn=!0;else{if(!sd(e,a)&&(n.flags&128)===0)return xn=!1,yy(e,n,a);xn=(e.flags&131072)!==0}else xn=!1,Mt&&(n.flags&1048576)!==0&&Xm(n,No,n.index);switch(n.lanes=0,n.tag){case 16:e:{var r=n.pendingProps;if(e=Pr(n.elementType),n.type=e,typeof e=="function")hf(e)?(r=Br(e,r),n.tag=1,n=s0(null,n,e,r,a)):(n.tag=0,n=$f(null,n,e,r,a));else{if(e!=null){var u=e.$$typeof;if(u===Y){n.tag=11,n=$g(null,n,e,r,a);break e}else if(u===ne){n.tag=14,n=e0(null,n,e,r,a);break e}else if(u===ee){n.tag=10,n.type=e,n=f0(null,n,a);break e}}throw n=Pe(e)||e,Error(s(306,n,""))}}return n;case 0:return $f(e,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=Br(r,n.pendingProps),s0(e,n,r,u,a);case 3:e:{if(It(n,n.stateNode.containerInfo),e===null)throw Error(s(387));r=n.pendingProps;var c=n.memoizedState;u=c.element,Af(e,n),Fo(n,r,null,a);var g=n.memoizedState;if(r=g.cache,ka(n,vn,r),r!==c.cache&&Sf(n,[vn],a,!0),zo(),r=g.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:g.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=o0(e,n,r,a);break e}else if(r!==u){u=Si(Error(s(424)),n),Do(u),n=o0(e,n,r,a);break e}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(en=Ti(e.firstChild),Rn=n,Mt=!0,Va=null,Ei=!0,a=ng(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(wr(),r===u){n=Ma(e,n,a);break e}En(e,n,r,a)}n=n.child}return n;case 26:return Ts(e,n),e===null?(a=zv(n.type,null,n.pendingProps,null))?n.memoizedState=a:Mt||(n.stateNode=gv(n.type,n.pendingProps,Je.current,n)):n.memoizedState=zv(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return on(n),e===null&&Mt&&(r=n.stateNode=Lv(n.type,n.pendingProps,Je.current),Rn=n,Ei=!0,u=en,rr(n.type)?(nh=u,en=Ti(r.firstChild)):en=u),En(e,n,n.pendingProps.children,a),Ts(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Mt&&((u=r=en)&&(r=mM(r,n.type,n.pendingProps,Ei),r!==null?(n.stateNode=r,Rn=n,en=Ti(r.firstChild),Ei=!1,u=!0):u=!1),u||Xa(n)),on(n),u=n.type,c=n.pendingProps,g=e!==null?e.memoizedProps:null,r=c.children,Yd(u,c)?r=null:g!==null&&Yd(u,g)&&(n.flags|=32),n.memoizedState!==null&&(u=Of(e,n,cy,null,null,a),Xs._currentValue=u),Ts(e,n),En(e,n,r,a),n.child;case 6:return e===null&&Mt&&((e=a=en)&&(a=gM(a,n.pendingProps,Ei),a!==null?(n.stateNode=a,Rn=n,en=null,e=!0):e=!1),e||Xa(n)),null;case 13:return l0(e,n,a);case 4:return It(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=zr(n,null,r,a):En(e,n,r,a),n.child;case 11:return $g(e,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Ts(e,n),En(e,n,r,a),n.child;case 8:return En(e,n,n.pendingProps.children,a),n.child;case 12:return En(e,n,n.pendingProps.children,a),n.child;case 10:return f0(e,n,a);case 9:return u=n.type._context,r=n.pendingProps.children,Ur(n),u=Un(u),r=r(u),n.flags|=1,En(e,n,r,a),n.child;case 14:return e0(e,n,n.type,n.pendingProps,a);case 15:return t0(e,n,n.type,n.pendingProps,a);case 19:return rd(e,n,a);case 31:return xy(e,n,a);case 22:return n0(e,n,a,n.pendingProps);case 24:return Ur(n),r=Un(vn),e===null?(u=Ef(),u===null&&(u=$t,c=yf(),u.pooledCache=c,c.refCount++,c!==null&&(u.pooledCacheLanes|=a),u=c),n.memoizedState={parent:r,cache:u},Tf(n),ka(n,vn,u)):((e.lanes&a)!==0&&(Af(e,n),Fo(n,null,null,a),zo()),u=e.memoizedState,c=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),ka(n,vn,r)):(r=c.cache,ka(n,vn,r),r!==u.cache&&Sf(n,[vn],a,!0))),En(e,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=e===null?18882560:18874368:Mt&&Wl(n),e!==null&&e.memoizedProps.name!==r.name?n.flags|=4194816:Ts(e,n),En(e,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Ea(e){e.flags|=4}function od(e,n,a,r,u){var c;if((c=(e.mode&32)!==0)&&(c=a===null?Gv(n,r):Gv(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),c){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(Y0())e.flags|=8192;else throw Ir=Jl,bf}else e.flags&=-16777217}function h0(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Vv(n))if(Y0())e.flags|=8192;else throw Ir=Jl,bf}function vu(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?is():536870912,e.lanes|=n,Ns|=n)}function ko(e,n){if(!Mt)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null}}function tn(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,r=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&1206910976,r|=u.flags&1206910976,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=r,e.childLanes=a,n}function My(e,n,a){var r=n.pendingProps;switch(gf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return tn(n),null;case 1:return tn(n),null;case 3:return a=n.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),xa(vn),W(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(_s(n)?Ea(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,_f())),tn(n),null;case 26:var u=n.type,c=n.memoizedState;return e===null?(Ea(n),c!==null?(tn(n),h0(n,c)):(tn(n),od(n,u,null,r,a))):c?c!==e.memoizedState?(Ea(n),tn(n),h0(n,c)):(tn(n),n.flags&=-16777217):(e=e.memoizedProps,e!==r&&Ea(n),tn(n),od(n,u,e,r,a)),null;case 27:if(Et(n),a=Je.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Ea(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return tn(n),n.subtreeFlags&=-33554433,null}e=an.current,_s(n)?Wm(n):(e=Lv(u,r,a),n.stateNode=e,Ea(n))}return tn(n),n.subtreeFlags&=-33554433,null;case 5:if(Et(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Ea(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return tn(n),n.subtreeFlags&=-33554433,null}if(c=an.current,_s(n))Wm(n);else{var g=tl(Je.current);switch(c){case 1:c=g.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:c=g.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":c=g.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":c=g.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":c=g.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?g.createElement("select",{is:r.is}):g.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?g.createElement(u,{is:r.is}):g.createElement(u)}}c[Mn]=n,c[Dn]=r;e:for(g=n.child;g!==null;){if(g.tag===5||g.tag===6)c.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===n)break e;for(;g.sibling===null;){if(g.return===null||g.return===n)break e;g=g.return}g.sibling.return=g.return,g=g.sibling}n.stateNode=c;e:switch(In(c,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}r&&Ea(n)}}return tn(n),n.subtreeFlags&=-33554433,od(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==r&&Ea(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(e=Je.current,_s(n)){if(e=n.stateNode,a=n.memoizedProps,r=null,u=Rn,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}e[Mn]=n,e=!!(e.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||dv(e.nodeValue,a)),e||Xa(n,!0)}else e=tl(e).createTextNode(r),e[Mn]=n,n.stateNode=e}return tn(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(r=_s(n),a!==null){if(e===null){if(!r)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[Mn]=n}else wr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;tn(n),e=!1}else a=_f(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(oi(n),n):(oi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return tn(n),null;case 13:if(r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=_s(n),r!==null&&r.dehydrated!==null){if(e===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[Mn]=n}else wr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;tn(n),u=!1}else u=_f(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(oi(n),n):(oi(n),null)}return oi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,e=e!==null&&e.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==u&&(r.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),vu(n,n.updateQueue),tn(n),null);case 4:return W(),e===null&&Vd(n.stateNode.containerInfo),n.flags|=67108864,tn(n),null;case 10:return xa(n.type),tn(n),null;case 19:if(Uf(n),r=n.memoizedState,r===null)return tn(n),null;if(u=(n.flags&128)!==0,c=r.rendering,c===null)if(u)ko(r,!1);else{if(pn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(c=nu(e),c!==null){for(n.flags|=128,ko(r,!1),e=c.updateQueue,n.updateQueue=e,vu(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)Hm(a,e),a=a.sibling;return Bo(n,On.current&1|2),Mt&&va(n,r.treeForkCount),n.child}e=e.sibling}r.tail!==null&&he()>wu&&(n.flags|=128,u=!0,ko(r,!1),n.lanes=4194304)}else{if(!u)if(e=nu(c),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,vu(n,e),ko(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!Mt)return tn(n),null}else 2*he()-r.renderingStartTime>wu&&a!==536870912&&(n.flags|=128,u=!0,ko(r,!1),n.lanes=4194304);r.isBackwards?(c.sibling=n.child,n.child=c):(e=r.last,e!==null?e.sibling=c:n.child=c,r.last=c)}if(r.tail!==null){e=r.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=he(),e.sibling=null,c=On.current,c=u?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||Mt?Bo(n,c):(a=c,at(Ln,n),at(On,a),Bn===null&&(Bn=n)),Mt&&va(n,r.treeForkCount),e}return tn(n),null;case 22:case 23:return oi(n),Nf(),r=n.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(tn(n),n.subtreeFlags&6&&(n.flags|=8192)):tn(n),a=n.updateQueue,a!==null&&vu(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),e!==null&&Nt(Or),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),xa(vn),tn(n),null;case 25:return null;case 30:return n.flags|=33554432,tn(n),null}throw Error(s(156,n.tag))}function Ey(e,n){switch(gf(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return xa(vn),W(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Et(n),null;case 31:if(n.memoizedState!==null){if(oi(n),n.alternate===null)throw Error(s(340));wr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(oi(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));wr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Uf(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return W(),null;case 10:return xa(n.type),null;case 22:case 23:return oi(n),Nf(),e!==null&&Nt(Or),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return xa(vn),null;case 25:return null;default:return null}}function p0(e,n){switch(gf(n),n.tag){case 3:xa(vn),W();break;case 26:case 27:case 5:Et(n);break;case 4:W();break;case 31:n.memoizedState!==null&&oi(n);break;case 13:oi(n);break;case 19:Uf(n);break;case 10:xa(n.type);break;case 22:case 23:oi(n),Nf(),e!==null&&Nt(Or);break;case 24:xa(vn)}}function Wo(e,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&e)===e){r=void 0;var c=a.create,g=a.inst;r=c(),g.destroy=r}a=a.next}while(a!==u)}}catch(A){qt(n,n.return,A)}}function Ja(e,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var c=u.next;r=c;do{if((r.tag&e)===e){var g=r.inst,A=g.destroy;if(A!==void 0){g.destroy=void 0,u=n;var P=a,Q=A;try{Q()}catch(le){qt(u,P,le)}}}r=r.next}while(r!==c)}}catch(le){qt(n,n.return,le)}}function m0(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{ag(n,a)}catch(r){qt(e,e.return,r)}}}function g0(e,n,a){a.props=Br(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(r){qt(e,n,r)}}function Zi(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var u=e.stateNode,c=pa(e.memoizedProps,u);(u.ref===null||u.ref.name!==c)&&(u.ref=Ev(c)),r=u.ref;break;case 7:if(e.stateNode===null){var g=new di(e);v(e.child,!1,hM,g,void 0,void 0),e.stateNode=g}r=e.stateNode;break;default:r=e.stateNode}typeof a=="function"?e.refCleanup=a(r):a.current=r}}catch(A){qt(e,n,A)}}function Pn(e,n){var a=e.ref,r=e.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){qt(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){qt(e,n,u)}else a.current=null}function _u(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var a=0;a<n.length;a++)wv(e.stateNode,n[a])}function v0(e){for(var n=e.return;n!==null&&(ud(n)&&wv(e.stateNode,n.stateNode),!ld(n));)n=n.return}function qo(e){for(var n=e.return;n!==null&&(ud(n)&&pM(e.stateNode,n.stateNode),!ld(n));)n=n.return}function ld(e){return e.tag===5||e.tag===3||e.tag===27}function ud(e){return e&&e.tag===7&&e.stateNode!==null}function cd(e){var n=e.type,a=e.memoizedProps,r=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break e;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){qt(e,e.return,u)}}function fd(e,n,a){try{var r=e.stateNode;jy(r,e.type,a,n),r[Dn]=n}catch(u){qt(e,e.return,u)}}function _0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&rr(e.type)||e.tag===4}function dd(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||_0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&rr(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function hd(e,n,a,r){var u=e.tag;if(u===5||u===6)u=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Wi)),_u(e,r),lt=!0;else if(u!==4&&(u===27&&(_u(e,r),r=null,rr(e.type)&&(a=e.stateNode,n=null)),e=e.child,e!==null))for(hd(e,n,a,r),e=e.sibling;e!==null;)hd(e,n,a,r),e=e.sibling}function xu(e,n,a,r){var u=e.tag;if(u===5||u===6)u=e.stateNode,n?a.insertBefore(u,n):a.appendChild(u),_u(e,r),lt=!0;else if(u!==4&&(u===27&&(_u(e,r),r=null,rr(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(xu(e,n,a,r),e=e.sibling;e!==null;)xu(e,n,a,r),e=e.sibling}function x0(e){var n=e.stateNode,a=e.memoizedProps;try{for(var r=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);In(n,r,a),n[Mn]=e,n[Dn]=a}catch(c){qt(e,e.return,c)}}var Su=!1,li=null;function S0(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Su=!0)}var ji=null;function y0(){var e=ji;return ji=null,e}var Qn=0;function As(e,n,a,r,u){return Qn=0,M0(e.child,n,a,r,u)}function M0(e,n,a,r,u){for(var c=!1;e!==null;){if(e.tag===5){var g=e.stateNode;if(r!==null){var A=Kd(g);r.push(A),A.view&&(c=!0)}else c||Kd(g).view&&(c=!0);Su=!0,yv(g,Qn===0?n:n+"_"+Qn,a),Qn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&u||M0(e.child,n,a,r,u)&&(c=!0));e=e.sibling}return c}function Ki(e,n){for(;e!==null;)e.tag===5?Mv(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||Ki(e.child,n)),e=e.sibling}function yu(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(yu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=ma(n.default,n.share),n!=="none"&&(As(e,a,n,null,!1)||Ki(e.child,!1))}e=e.sibling}}function pd(e,n){if(e.tag===30){var a=e.stateNode,r=e.memoizedProps,u=pa(r,a),c=ma(r.default,a.paired?r.share:r.enter);c!=="none"?As(e,u,c,null,!1)?(yu(e),a.paired||n||Os(e,r.onEnter)):Ki(e.child,!1):yu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)pd(e,n),e=e.sibling;else yu(e)}function md(e){if(li!==null&&li.size!==0){var n=li;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var u=n.get(r);if(u!==void 0){var c=ma(a.default,a.share);if(c!=="none"&&(As(e,r,c,null,!1)?(c=e.stateNode,u.paired=c,c.paired=u,Os(e,a.onShare)):Ki(e.child,!1)),n.delete(r),n.size===0)break}}}md(e)}e=e.sibling}}}function gd(e){if(e.tag===30){var n=e.memoizedProps,a=pa(n,e.stateNode),r=li!==null?li.get(a):void 0,u=ma(n.default,r!==void 0?n.share:n.exit);u!=="none"&&(As(e,a,u,null,!1)?r!==void 0?(u=e.stateNode,r.paired=u,u.paired=r,li.delete(a),Os(e,n.onShare)):Os(e,n.onExit):Ki(e.child,!1)),li!==null&&md(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)gd(e),e=e.sibling;else li!==null&&md(e)}function E0(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=pa(n,e.stateNode);n=ma(n.default,n.update),e.flags&=-5,n!=="none"&&As(e,a,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&E0(e);e=e.sibling}}function vd(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,Ki(e.child,!1))}vd(e)}e=e.sibling}}function Mu(e){if(e.tag===30)e.stateNode.paired=null,Ki(e.child,!1),vd(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Mu(e),e=e.sibling;else vd(e)}function b0(e){for(e=e.child;e!==null;)e.tag===30?Ki(e.child,!1):(e.subtreeFlags&33554432)!==0&&b0(e),e=e.sibling}function _d(e,n,a,r,u,c,g){for(var A=!1;n!==null;){if(n.tag===5){var P=n.stateNode;if(c!==null&&Qn<c.length){var Q=c[Qn],le=Kd(P);(Q.view||le.view)&&(A=!0);var xe;if(xe=(e.flags&4)===0)if(le.clip)xe=!0;else{xe=Q.rect;var j=le.rect;xe=xe.y!==j.y||xe.x!==j.x||xe.height!==j.height||xe.width!==j.width}xe&&(e.flags|=4),le.abs?le=!Q.abs:(Q=Q.rect,le=le.rect,le=Q.height!==le.height||Q.width!==le.width),le&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&yv(P,Qn===0?a:a+"_"+Qn,u),A&&(e.flags&4)!==0||(ji===null&&(ji=[]),ji.push(P,Qn===0?r:r+"_"+Qn,n.memoizedProps)),Qn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&g?e.flags|=n.flags&32:_d(e,n.child,a,r,u,c,g)&&(A=!0));n=n.sibling}return A}function T0(e,n){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,r=e.stateNode,u=pa(a,r),c=ma(a.default,a.update),g;g=e.memoizedState,e.memoizedState=null,r=e;var A=e.child;Qn=0,u=_d(r,A,u,u,c,g,!1),(e.flags&4)!==0&&u&&Os(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&T0(e);e=e.sibling}}var Cn=!1,Xt=!1,Qi=!1,xd=!1,A0=typeof WeakSet=="function"?WeakSet:Set,wn=null,Ji=!1,Yo=!1,Eu=!1,Sd=!1;function by(e,n,a){if(e=e.containerInfo,Wd=ks,e=Nm(e),sf(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var u=r.getSelection&&r.getSelection();if(u&&u.rangeCount!==0){r=u.anchorNode;var c=u.anchorOffset,g=u.focusNode;u=u.focusOffset;try{r.nodeType,g.nodeType}catch{r=null;break e}var A=0,P=-1,Q=-1,le=0,xe=0,j=e,se=null;t:for(;;){for(var He;j!==r||c!==0&&j.nodeType!==3||(P=A+c),j!==g||u!==0&&j.nodeType!==3||(Q=A+u),j.nodeType===3&&(A+=j.nodeValue.length),(He=j.firstChild)!==null;)se=j,j=He;for(;;){if(j===e)break t;if(se===r&&++le===c&&(P=A),se===g&&++xe===u&&(Q=A),(He=j.nextSibling)!==null)break;j=se,se=j.parentNode}j=He}r=P===-1||Q===-1?null:{start:P,end:Q}}else r=null}r=r||{start:0,end:0}}else r=null;for(qd={focusedElem:e,selectionRange:r},ks=!1,a=(a&335544064)===a,wn=n,n=a?9270:1024;wn!==null;){if(e=wn,a&&(r=e.deletions,r!==null))for(c=0;c<r.length;c++)a&&gd(r[c]);if(e.alternate===null&&(e.flags&2)!==0)a&&S0(e),bu(a);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&gd(r),bu(a);continue}else if(r!==null&&r.memoizedState!==null){a&&S0(e),bu(a);continue}}r=e.child,(e.subtreeFlags&n)!==0&&r!==null?(r.return=e,wn=r):(a&&E0(e),bu(a))}}li=null}function bu(e){for(;wn!==null;){var n=wn,a=e,r=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&r!==null){a=void 0,u=r.memoizedProps,r=r.memoizedState;var c=n.stateNode;try{var g=Br(n.type,u);a=c.getSnapshotBeforeUpdate(g,r),c.__reactInternalSnapshotBeforeUpdate=a}catch(A){qt(n,n.return,A)}}break;case 3:if((u&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)$d(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":$d(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=pa(r.memoizedProps,r.stateNode),u=n.memoizedProps,u=ma(u.default,u.update),u!=="none"&&As(r,a,u,r.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,wn=r;break}wn=n.return}}function R0(e,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:$i(e,a),r&4&&Wo(5,a);break;case 1:if($i(e,a),r&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(g){qt(a,a.return,g)}else{var u=Br(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(g){qt(a,a.return,g)}}r&64&&m0(a),r&512&&Zi(a,a.return);break;case 3:if($i(e,a),r&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{ag(e,n)}catch(g){qt(a,a.return,g)}}break;case 27:n===null&&r&4&&x0(a);case 26:case 5:$i(e,a),n===null&&r&4&&cd(a),r&512&&Zi(a,a.return);break;case 12:$i(e,a);break;case 31:$i(e,a),r&4&&D0(e,a);break;case 13:$i(e,a),r&4&&U0(e,a),r&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Iy.bind(null,a),vM(e,a))));break;case 22:if(r=a.memoizedState!==null||Cn,!r){var c=n!==null&&n.memoizedState!==null||Xt;n=Cn,u=Xt,Cn=r,(Xt=c)&&!u?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Ii(e,a,r)):$i(e,a),Cn=n,Xt=u}break;case 30:$i(e,a),r&512&&Zi(a,a.return);break;case 7:r&512&&Zi(a,a.return);default:$i(e,a)}}function yd(e,n){for(e=e.child;e!==null;)C0(e,n),e=e.sibling}function C0(e,n){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var u=e.stateNode,c=e.memoizedProps.style,g=c!=null&&c.hasOwnProperty("display")?c.display:null;u.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(P){qt(e,e.return,P)}Md(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,lt=!0}catch(P){qt(e,e.return,P)}break;case 18:try{var A=e.stateNode;n?Sv(A,!0):Sv(e.stateNode,!1)}catch(P){qt(e,e.return,P)}break;case 22:case 23:e.memoizedState===null&&yd(e,n);break;default:yd(e,n)}}function Md(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,r=n;switch(a.tag){case 4:C0(a,r);break e;case 22:a.memoizedState===null&&Md(a,r);break e;default:Md(a,r)}}e=e.sibling}}function w0(e){var n=e.alternate;n!==null&&(e.alternate=null,w0(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&we(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var rn=null,Jn=!1;function Oi(e,n,a){for(a=a.child;a!==null;)N0(e,n,a),a=a.sibling}function N0(e,n,a){if(it&&typeof it.onCommitFiberUnmount=="function")try{it.onCommitFiberUnmount(Ke,a)}catch{}switch(a.tag){case 26:Xt||Pn(a,n),Oi(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Xt&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Xt||Pn(a,n),qo(a);var r=rn,u=Jn;rr(a.type)&&(rn=a.stateNode,Jn=!1),Oi(e,n,a),Ov(a.stateNode,a.type,a.memoizedProps),rn=r,Jn=u;break;case 5:Xt||Pn(a,n),qo(a);case 6:if(a.tag===6&&qo(a),r=rn,u=Jn,rn=null,Oi(e,n,a),rn=r,Jn=u,rn!==null)if(Jn)try{(rn.nodeType===9?rn.body:rn.nodeName==="HTML"?rn.ownerDocument.body:rn).removeChild(a.stateNode),lt=!0}catch(c){qt(a,n,c)}else try{rn.removeChild(a.stateNode),lt=!0}catch(c){qt(a,n,c)}break;case 18:rn!==null&&(Jn?(e=rn,xv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Ws(e)):xv(rn,a.stateNode));break;case 4:r=rn,u=Jn,rn=a.stateNode.containerInfo,Jn=!0,Oi(e,n,a),rn=r,Jn=u;break;case 0:case 11:case 14:case 15:Ja(2,a,n),Xt||Ja(4,a,n),Oi(e,n,a);break;case 1:Xt||(Pn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&g0(a,n,r)),Oi(e,n,a);break;case 21:Oi(e,n,a);break;case 22:Xt=(r=Xt)||a.memoizedState!==null,Oi(e,n,a),Xt=r;break;case 30:Pn(a,n),Oi(e,n,a);break;case 7:Xt||Pn(a,n),Oi(e,n,a);break;default:Oi(e,n,a)}}function D0(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ws(e)}catch(a){qt(n,n.return,a)}}}function U0(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ws(e)}catch(a){qt(n,n.return,a)}}function Ty(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new A0),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new A0),n;default:throw Error(s(435,e.tag))}}function Tu(e,n){var a=Ty(e);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=zy.bind(null,e,r);r.then(u,u)}})}function kn(e,n,a){var r=n.deletions;if(r!==null)for(var u=0;u<r.length;u++){var c=r[u],g=e,A=n,P=A;e:for(;P!==null;){switch(P.tag){case 27:if(rr(P.type)){rn=P.stateNode,Jn=!1;break e}break;case 5:rn=P.stateNode,Jn=!1;break e;case 3:case 4:rn=P.stateNode.containerInfo,Jn=!0;break e}P=P.return}if(rn===null)throw Error(s(160));N0(g,A,c),rn=null,Jn=!1,g=c.alternate,g!==null&&(g.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)L0(n,e,a),n=n.sibling}var Pi=null;function L0(e,n,a){var r=e.alternate,u=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(u&4&&(r=e.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var g=r[c];g.ref.impl=g.nextImpl}kn(n,e,a),Wn(e),u&4&&(Ja(3,e,e.return),Wo(3,e),Ja(5,e,e.return));break;case 1:kn(n,e,a),Wn(e),u&512&&(Xt||r===null||Pn(r,r.return)),u&64&&Cn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=Pi,kn(n,e,a),Wn(e),u&512&&(Xt||r===null||Pn(r,r.return)),u&4)if(u=r!==null?r.memoizedState:null,a=e.memoizedState,r===null)if(a===null)if(e.stateNode===null)if(Cn)e.stateNode=gv(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,a=e.memoizedProps,u=c.ownerDocument||c;t:switch(n){case"title":r=u.getElementsByTagName("title")[0],(!r||r[Ce]||r[Mn]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=u.createElement(n),u.head.insertBefore(r,u.querySelector("head > title"))),In(r,n,a),r[Mn]=e,Ie(r),n=r;break e;case"link":if(c=Hv("link","href",u).get(n+(a.href||""))){for(g=0;g<c.length;g++)if(r=c[g],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(g,1);break t}}r=u.createElement(n),In(r,n,a),u.head.appendChild(r);break;case"meta":if(c=Hv("meta","content",u).get(n+(a.content||""))){for(g=0;g<c.length;g++)if(r=c[g],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(g,1);break t}}r=u.createElement(n),In(r,n,a),u.head.appendChild(r);break;default:throw Error(s(468,n))}r[Mn]=e,Ie(r),n=r}e.stateNode=n}else Cn||sh(c,e.type,e.stateNode);else e.stateNode=Bv(c,a,e.memoizedProps);else u!==a?(u===null?(n=r.stateNode,n===null||Xt||n.parentNode.removeChild(n)):u.count--,a===null?Cn||sh(c,e.type,e.stateNode):Bv(c,a,e.memoizedProps)):a===null&&e.stateNode!==null&&fd(e,e.memoizedProps,r.memoizedProps);break;case 27:kn(n,e,a),Wn(e),u&512&&(Xt||r===null||Pn(r,r.return)),r!==null&&u&4&&fd(e,e.memoizedProps,r.memoizedProps);break;case 5:if(c=Qi,Qi=!1,kn(n,e,a),Qi=c,Wn(e),u&512&&(Xt||r===null||Pn(r,r.return)),e.flags&32){n=e.stateNode;try{ls(n,""),lt=!0}catch(le){qt(e,e.return,le)}}u&4&&e.stateNode!=null&&(n=e.memoizedProps,fd(e,n,r!==null?r.memoizedProps:n)),u&1024&&(xd=!0);break;case 6:if(kn(n,e,a),Wn(e),u&4){if(e.stateNode===null)throw Error(s(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n,lt=!0}catch(le){qt(e,e.return,le)}}break;case 3:if(lt=!1,Hu=null,c=Pi,Pi=nl(n.containerInfo),kn(n,e,a),Pi=c,Wn(e),u&4&&r!==null&&r.memoizedState.isDehydrated)try{Ws(n.containerInfo)}catch(le){qt(e,e.return,le)}xd&&(xd=!1,O0(e)),lt=!1;break;case 4:u=Qi,Qi=Cn,r=br(),c=Pi,Pi=nl(e.stateNode.containerInfo),kn(n,e,a),Wn(e),Pi=c,lt&&Yo&&(Eu=!0),lt=r,Qi=u;break;case 12:kn(n,e,a),Wn(e);break;case 31:kn(n,e,a),Wn(e),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Tu(e,n)));break;case 13:kn(n,e,a),Wn(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Cu=he()),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Tu(e,n)));break;case 22:c=e.memoizedState!==null,g=r!==null&&r.memoizedState!==null;var A=Cn,P=Xt,Q=Qi;Cn=A||c,Qi=Q||c,Xt=P||g,kn(n,e,a),Xt=P,Qi=Q,Cn=A,Wn(e),u&8192&&(n=e.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||r===null||g||Cn||Xt||(n=g||Xt,a=Cn,r=Xt,Cn=c||Cn,Xt=n,$a(e,2),Cn=a,Xt=r),!c&&Qi||yd(e,c)),u&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Tu(e,a))));break;case 19:kn(n,e,a),Wn(e),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Tu(e,n)));break;case 30:u&512&&(Xt||r===null||Pn(r,r.return)),u=br(),c=Yo,g=(a&335544064)===a,A=e.memoizedProps,Yo=g&&ma(A.default,A.update)!=="none",kn(n,e,a),Wn(e),g&&r!==null&&lt&&(e.flags|=4),Yo=c,lt=u;break;case 21:break;case 7:u&512&&(Xt||r===null||Pn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:kn(n,e,a),Wn(e)}}function Wn(e){var n=e.flags;if(n&2){try{for(var a,r=e.return;r!==null;){if(_0(r)){a=r;break}r=r.return}r=null;for(var u=e.return;u!==null;){if(ud(u)){var c=u.stateNode;r===null?r=[c]:r.push(c)}if(ld(u))break;u=u.return}var g=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var A=a.stateNode,P=dd(e);xu(e,P,A,g);break;case 5:var Q=a.stateNode;a.flags&32&&(ls(Q,""),a.flags&=-33);var le=dd(e);xu(e,le,Q,g);break;case 3:case 4:var xe=a.stateNode.containerInfo,j=dd(e);hd(e,j,xe,g);break;default:throw Error(s(161))}}catch(se){qt(e,e.return,se)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function O0(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;O0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,ks=!0,n.reset(),ks=!1),e=e.sibling}}function Rs(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)P0(n,e),n=n.sibling;else T0(n)}function P0(e,n){var a=e.alternate;if(a===null)pd(e,!1);else switch(e.tag){case 3:if(Sd=Ji=!1,y0(),Rs(n,e),!Ji&&!Eu){if(e=ji,e!==null)for(var r=0;r<e.length;r+=3){a=e[r];var u=e[r+1];Mv(a,e[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Sd=!0}ji=null;break;case 5:Rs(n,e);break;case 4:r=Ji,Ji=!1,Rs(n,e),Ji&&(Eu=!0),Ji=r;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?pd(e,!1):Rs(n,e));break;case 30:r=Ji,u=y0(),Ji=!1,Rs(n,e),Ji&&(e.flags|=4);var c=e.memoizedProps,g=e.stateNode;n=pa(c,g),g=pa(a.memoizedProps,g);var A=ma(c.default,c.update);A==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=e.child,Qn=0,n=_d(e,a,n,g,A,c,!0),Qn!==(c===null?0:c.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(Os(e,e.memoizedProps.onUpdate),ji=u):u!==null&&(u.push.apply(u,ji),ji=u),Ji=(e.flags&32)!==0?!0:r;break;default:Rs(n,e)}}function $i(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)R0(e,n.alternate,n),n=n.sibling}function $a(e,n){for(e=e.child;e!==null;){var a=e,r=n;switch(a.tag){case 0:case 11:case 14:case 15:Ja(4,a,a.return),$a(a,r);break;case 1:Pn(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&g0(a,a.return,u),$a(a,r);break;case 27:(r&2)!==0&&Ov(a.stateNode,a.type,a.memoizedProps);case 5:Pn(a,a.return),a.tag!==5&&a.tag!==27||qo(a),$a(a,r);break;case 6:qo(a);break;case 26:Pn(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Xt||u.parentNode.removeChild(u),$a(a,r);break;case 22:a.memoizedState===null&&$a(a,r);break;case 30:Pn(a,a.return),$a(a,r);break;case 7:Pn(a,a.return);default:$a(a,r)}e=e.sibling}}function Ii(e,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,u=e,c=n,g=c.flags,A=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Ii(u,c,a),Wo(4,c);break;case 1:if(Ii(u,c,a),r=c,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(le){qt(r,r.return,le)}if(r=c,u=r.updateQueue,u!==null){var P=r.stateNode;try{var Q=u.shared.hiddenCallbacks;if(Q!==null)for(u.shared.hiddenCallbacks=null,u=0;u<Q.length;u++)ig(Q[u],P)}catch(le){qt(r,r.return,le)}}A&&g&64&&m0(c),Zi(c,c.return);break;case 27:(a&2)!==0&&x0(c);case 5:c.tag!==5&&c.tag!==27||v0(c),Ii(u,c,a),A&&r===null&&g&4&&cd(c),Zi(c,c.return);break;case 6:v0(c);break;case 26:P=c.stateNode,c.memoizedState!==null||P===null||Cn||sh(nl(P.ownerDocument),c.type,P),Ii(u,c,a),A&&r===null&&g&4&&cd(c),Zi(c,c.return);break;case 12:Ii(u,c,a);break;case 31:Ii(u,c,a),A&&g&4&&D0(u,c);break;case 13:Ii(u,c,a),A&&g&4&&U0(u,c);break;case 22:c.memoizedState===null&&Ii(u,c,a),Zi(c,c.return);break;case 30:Ii(u,c,a),Zi(c,c.return);break;case 7:Zi(c,c.return);default:Ii(u,c,a)}n=n.sibling}}function Ed(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Uo(a))}function bd(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Uo(e))}function bi(e,n,a,r){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)I0(e,n,a,r),n=n.sibling;else u&&b0(n)}function I0(e,n,a,r){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Mu(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:bi(e,n,a,r),c&2048&&Wo(9,n);break;case 1:bi(e,n,a,r);break;case 3:bi(e,n,a,r),u&&Sd&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Uo(c)));break;case 12:if(c&2048){bi(e,n,a,r),c=n.stateNode;try{var g=n.memoizedProps,A=g.id,P=g.onPostCommit;typeof P=="function"&&P(A,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(Q){qt(n,n.return,Q)}}else bi(e,n,a,r);break;case 31:bi(e,n,a,r);break;case 13:bi(e,n,a,r);break;case 23:break;case 22:g=n.stateNode,A=n.alternate,n.memoizedState!==null?(u&&A!==null&&A.memoizedState===null&&Mu(A),g._visibility&2?bi(e,n,a,r):Zo(e,n)):(u&&A!==null&&A.memoizedState!==null&&Mu(n),g._visibility&2?bi(e,n,a,r):(g._visibility|=2,Cs(e,n,a,r,(n.subtreeFlags&10256)!==0||!1))),c&2048&&Ed(A,n);break;case 24:bi(e,n,a,r),c&2048&&bd(n.alternate,n);break;case 30:u&&(c=n.alternate,c!==null&&(Ki(c.child,!0),Ki(n.child,!0))),bi(e,n,a,r);break;default:bi(e,n,a,r)}}function Cs(e,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=e,g=n,A=a,P=r,Q=g.flags;switch(g.tag){case 0:case 11:case 15:Cs(c,g,A,P,u),Wo(8,g);break;case 23:break;case 22:var le=g.stateNode;g.memoizedState!==null?le._visibility&2?Cs(c,g,A,P,u):Zo(c,g):(le._visibility|=2,Cs(c,g,A,P,u)),u&&Q&2048&&Ed(g.alternate,g);break;case 24:Cs(c,g,A,P,u),u&&Q&2048&&bd(g.alternate,g);break;default:Cs(c,g,A,P,u)}n=n.sibling}}function Zo(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,r=n,u=r.flags;switch(r.tag){case 22:Zo(a,r),u&2048&&Ed(r.alternate,r);break;case 24:Zo(a,r),u&2048&&bd(r.alternate,r);break;default:Zo(a,r)}n=n.sibling}}var Hr=8192;function Gr(e,n,a){if(e.subtreeFlags&Hr)for(e=e.child;e!==null;)z0(e,n,a),e=e.sibling}function z0(e,n,a){switch(e.tag){case 26:Gr(e,n,a),e.flags&Hr&&(e.memoizedState!==null?DM(a,Pi,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&kv(a,e)));break;case 5:Gr(e,n,a),e.flags&Hr&&(e=e.stateNode,(n&335544128)===n&&kv(a,e));break;case 3:case 4:var r=Pi;Pi=nl(e.stateNode.containerInfo),Gr(e,n,a),Pi=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Hr,Hr=16777216,Gr(e,n,a),Hr=r):Gr(e,n,a));break;case 30:if((e.flags&Hr)!==0&&(r=e.memoizedProps.name,r!=null&&r!=="auto")){var u=e.stateNode;u.paired=null,li===null&&(li=new Map),li.set(r,u)}Gr(e,n,a);break;default:Gr(e,n,a)}}function F0(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function jo(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];wn=r,H0(r,e)}F0(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)B0(e),e=e.sibling}function B0(e){switch(e.tag){case 0:case 11:case 15:jo(e),e.flags&2048&&Ja(9,e,e.return);break;case 3:jo(e);break;case 12:jo(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Au(e)):jo(e);break;default:jo(e)}}function Au(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];wn=r,H0(r,e)}F0(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Ja(8,n,n.return),Au(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Au(n));break;default:Au(n)}e=e.sibling}}function H0(e,n){for(;wn!==null;){var a=wn;switch(a.tag){case 0:case 11:case 15:Ja(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Uo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,wn=r;else e:for(a=e;wn!==null;){r=wn;var u=r.sibling,c=r.return;if(w0(r),r===a){wn=null;break e}if(u!==null){u.return=c,wn=u;break e}wn=c}}}var Ay={getCacheForType:function(e){var n=Un(vn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return Un(vn).controller.signal}},Ry=typeof WeakMap=="function"?WeakMap:Map,Ht=0,$t=null,Tt=null,Ct=0,Wt=0,ui=null,er=!1,ws=!1,Td=!1,ba=0,pn=0,tr=0,Vr=0,Ru=0,ci=0,Ns=0,Ko=null,$n=null,Ad=!1,Cu=0,G0=0,wu=1/0,Nu=null,nr=null,fn=0,zi=null,Xr=null,ea=0,Rd=0,Cd=null,V0=null,Ds=null,Us=null,Ls=null,Qo=0,Du=null;function fi(){return(Ht&2)!==0&&Ct!==0?Ct&-Ct:Me.T!==null?Fd():So()}function X0(){if(ci===0)if((Ct&536870912)===0||Mt){var e=ai;ai<<=1,(ai&3932160)===0&&(ai=262144),ci=e}else ci=536870912;return e=Ln.current,e!==null&&(e.flags|=32),ci}function Os(e,n){if(n!=null){var a=e.stateNode,r=a.ref;r===null&&(r=a.ref=Ev(pa(e.memoizedProps,a))),Us===null&&(Us=[]),Us.push(n.bind(null,r))}}function ei(e,n,a){(e===$t&&(Wt===2||Wt===9)||e.cancelPendingCommit!==null)&&(Ps(e,0),ir(e,Ct,ci,!1)),za(e,a),((Ht&2)===0||e!==$t)&&(e===$t&&((Ht&2)===0&&(Vr|=a),pn===4&&ir(e,Ct,ci,!1)),ta(e))}function k0(e,n,a){if((Ht&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&e.expiredLanes)===0||Ia(e,n),u=r?Ny(e,n):Nd(e,n,!0),c=r;do{if(u===0){ws&&!r&&ir(e,n,0,!1);break}else{if(a=e.current.alternate,c&&!Cy(a)){u=Nd(e,n,!1),c=!1;continue}if(u===2){if(c=n,e.errorRecoveryDisabledLanes&c)var g=0;else g=e.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){n=g;e:{var A=e;u=Ko;var P=A.current.memoizedState.isDehydrated;if(P&&(Ps(A,g).flags|=256),g=Nd(A,g,!1),g!==2&&g!==6){if(Td&&!P){A.errorRecoveryDisabledLanes|=c,Vr|=c,u=4;break e}c=$n,$n=u,c!==null&&($n===null?$n=c:$n.push.apply($n,c))}u=g}if(c=!1,u!==2)continue}}if(u===1){Ps(e,0),ir(e,n,0,!0);break}e:{switch(r=e,c=u,c){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ir(r,n,ci,!er);break e;case 2:$n=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Cu+300-he(),10<u)){if(ir(r,n,ci,!er),ns(r,0,!0)!==0)break e;ea=n,r.timeoutHandle=jd(W0.bind(null,r,a,$n,Nu,Ad,n,ci,Vr,Ns,er,c,"Throttled",-0,0),u);break e}W0(r,a,$n,Nu,Ad,n,ci,Vr,Ns,er,c,null,-0,0)}}break}while(!0);ta(e)}function W0(e,n,a,r,u,c,g,A,P,Q,le,xe,j,se){e.timeoutHandle=-1;var He=n.subtreeFlags,je=(c&335544064)===c;if(xe=null,(je||He&8192||(He&16785408)===16785408)&&(xe={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Wi},li=null,z0(n,c,xe),je&&(He=xe,je=e.containerInfo,je=(je.nodeType===9?je:je.ownerDocument).__reactViewTransition,je!=null&&(He.count++,He.waitingForViewTransition=!0,He=rl.bind(He),je.finished.then(He,He))),He=(c&62914560)===c?Cu-he():(c&4194048)===c?G0-he():0,He=UM(xe,He),He!==null)){ea=c,e.cancelPendingCommit=He($0.bind(null,e,n,c,a,r,u,g,A,P,Q,le,xe,null,j,se)),ir(e,c,g,!Q);return}$0(e,n,c,a,r,u,g,A,P,Q,le,xe)}function Cy(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],c=u.getSnapshot;u=u.value;try{if(!si(c(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ir(e,n,a,r){n=go(e,n),n&=~Ru,n&=~Vr,e.suspendedLanes|=n,e.pingedLanes&=~n,r&&(e.warmLanes|=n),r=e.expirationTimes;for(var u=n;0<u;){var c=31-We(u),g=1<<c;r[c]=-1,u&=~g}a!==0&&vo(e,a,n)}function Uu(){return(Ht&6)===0?(Jo(0),!1):!0}function wd(){if(Tt!==null){if(Wt===0)var e=Tt.return;else e=Tt,_a=Nr=null,zf(e),ys=null,Po=0,e=Tt;for(;e!==null;)p0(e.alternate,e),e=e.return;Tt=null}}function Ps(e,n){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,Jy(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),ea=0,wd(),$t=e,Tt=a=ga(e.current,null),Ct=n,Wt=0,ui=null,er=!1,ws=Ia(e,n),Td=!1,Ns=ci=Ru=Vr=tr=pn=0,$n=Ko=null,Ad=!1,ba=go(e,n),Hl(),a}function q0(e,n){_t=null,Me.H=fu,n===Ss||n===Ql?(n=$m(),Wt=3):n===bf?(n=$m(),Wt=4):Wt=n===Jf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ui=n,Tt===null&&(pn=1,du(e,Si(n,e.current)))}function Y0(){var e=Ln.current;return e===null?!0:(Ct&4194048)===Ct?Bn===null:(Ct&62914560)===Ct||(Ct&536870912)!==0?e===Bn:!1}function Z0(){var e=Me.H;return Me.H=fu,e===null?fu:e}function j0(){var e=Me.A;return Me.A=Ay,e}function Lu(){pn=4,er||(Ct&4194048)!==Ct&&Ln.current!==null||(ws=!0),(tr&134217727)===0&&(Vr&134217727)===0||$t===null||ir($t,Ct,ci,!1)}function Nd(e,n,a){var r=Ht;Ht|=2;var u=Z0(),c=j0();($t!==e||Ct!==n)&&(Nu=null,Ps(e,n)),n=!1;var g=pn;e:do try{if(Wt!==0&&Tt!==null){var A=Tt,P=ui;switch(Wt){case 8:wd(),g=6;break e;case 3:case 2:case 9:case 6:Ln.current===null&&(n=!0);var Q=Wt;if(Wt=0,ui=null,Is(e,A,P,Q),a&&ws){g=0;break e}break;default:Q=Wt,Wt=0,ui=null,Is(e,A,P,Q)}}wy(),g=pn;break}catch(le){q0(e,le)}while(!0);return n&&e.shellSuspendCounter++,_a=Nr=null,Ht=r,Me.H=u,Me.A=c,Tt===null&&($t=null,Ct=0,Hl()),g}function wy(){for(;Tt!==null;)K0(Tt)}function Ny(e,n){var a=Ht;Ht|=2;var r=Z0(),u=j0();$t!==e||Ct!==n?(Nu=null,wu=he()+500,Ps(e,n)):ws=Ia(e,n);e:do try{if(Wt!==0&&Tt!==null){n=Tt;var c=ui;t:switch(Wt){case 1:Wt=0,ui=null,Is(e,n,c,1);break;case 2:case 9:if(Qm(c)){Wt=0,ui=null,Q0(n);break}n=function(){Wt!==2&&Wt!==9||$t!==e||(Wt=7),ta(e)},c.then(n,n);break e;case 3:Wt=7;break e;case 4:Wt=5;break e;case 7:Qm(c)?(Wt=0,ui=null,Q0(n)):(Wt=0,ui=null,Is(e,n,c,7));break;case 5:var g=null;switch(Tt.tag){case 26:g=Tt.memoizedState;case 5:case 27:var A=Tt;if(g?Vv(g):A.stateNode.complete){Wt=0,ui=null;var P=A.sibling;if(P!==null)Tt=P;else{var Q=A.return;Q!==null?(Tt=Q,Ou(Q)):Tt=null}break t}}Wt=0,ui=null,Is(e,n,c,5);break;case 6:Wt=0,ui=null,Is(e,n,c,6);break;case 8:wd(),pn=6;break e;default:throw Error(s(462))}}Dy();break}catch(le){q0(e,le)}while(!0);return _a=Nr=null,Me.H=r,Me.A=u,Ht=a,Tt!==null?0:($t=null,Ct=0,Hl(),pn)}function Dy(){for(;Tt!==null&&!Ne();)K0(Tt)}function K0(e){var n=d0(e.alternate,e,ba);e.memoizedProps=e.pendingProps,n===null?Ou(e):Tt=n}function Q0(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=r0(a,n,n.pendingProps,n.type,void 0,Ct);break;case 11:n=r0(a,n,n.pendingProps,n.type.render,n.ref,Ct);break;case 5:zf(n);var r=n;r===Rn&&(Mt?(ql(r),r.tag===5&&r.stateNode!=null&&(en=r.stateNode)):(ql(r),Mt=!0));default:p0(a,n),n=Tt=Hm(n,ba),n=d0(a,n,ba)}e.memoizedProps=e.pendingProps,n===null?Ou(e):Tt=n}function Is(e,n,a,r){_a=Nr=null,zf(n),ys=null,Po=0;var u=n.return;try{if(_y(e,u,n,a,Ct)){pn=1,du(e,Si(a,e.current)),Tt=null;return}}catch(c){if(u!==null)throw Tt=u,c;pn=1,du(e,Si(a,e.current)),Tt=null;return}n.flags&32768?(Mt||r===1?e=!0:ws||(Ct&536870912)!==0?e=!1:(er=e=!0,(r===2||r===9||r===3||r===6)&&(r=Ln.current,r!==null&&r.tag===13&&(r.flags|=16384))),J0(n,e)):Ou(n)}function Ou(e){var n=e;do{if((n.flags&32768)!==0){J0(n,er);return}e=n.return;var a=My(n.alternate,n,ba);if(a!==null){Tt=a;return}if(n=n.sibling,n!==null){Tt=n;return}Tt=n=e}while(n!==null);pn===0&&(pn=5)}function J0(e,n){do{var a=Ey(e.alternate,e);if(a!==null){a.flags&=32767,Tt=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){Tt=e;return}Tt=e=a}while(e!==null);pn=6,Tt=null}function $0(e,n,a,r,u,c,g,A,P,Q,le,xe){e.cancelPendingCommit=null;do Pu();while(fn!==0);if((Ht&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));e===$t&&(Tt=$t=null,Ct=0),Xr=n,zi=e,ea=a,Cd=u,V0=r,Uy(e,n,a,g,A,P,xe)}}function Uy(e,n,a,r,u,c,g){var A=n.lanes|n.childLanes;if(Rd=A,A|=ff,rs(e,a,A,r,u,c),Us=null,(a&335544064)===a?(Ls=sy(e),r=10262):(Ls=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,Fy(ge,function(){return Od(),null})):(e.callbackNode=null,e.callbackPriority=0),Su=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Me.T,Me.T=null,u=Ge.p,Ge.p=2,c=Ht,Ht|=4;try{by(e,n,a)}finally{Ht=c,Ge.p=u,Me.T=r}}fn=1,Su?Ds=aM(g,e.containerInfo,Ls,Dd,Ud,Oy,Ld,Od,Ly):(Dd(),Ud(),Ld())}function Ly(e){if(fn!==0){var n=zi.onRecoverableError;n(e,{componentStack:null})}}function Oy(){fn===3&&(fn=0,P0(Xr,zi),fn=4)}function Dd(){if(fn===1){fn=0;var e=zi,n=Xr,a=ea,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Me.T,Me.T=null;var u=Ge.p;Ge.p=2;var c=Ht;Ht|=4;try{Yo=Eu=!1,L0(n,e,a),a=qd;var g=Nm(e.containerInfo),A=a.focusedElem,P=a.selectionRange;if(g!==A&&A&&A.ownerDocument&&wm(A.ownerDocument.documentElement,A)){if(P!==null&&sf(A)){var Q=P.start,le=P.end;if(le===void 0&&(le=Q),"selectionStart"in A)A.selectionStart=Q,A.selectionEnd=Math.min(le,A.value.length);else{var xe=A.ownerDocument||document,j=xe&&xe.defaultView||window;if(j.getSelection){var se=j.getSelection(),He=A.textContent.length,je=Math.min(P.start,He),xt=P.end===void 0?je:Math.min(P.end,He);!se.extend&&je>xt&&(g=xt,xt=je,je=g);var K=Cm(A,je),k=Cm(A,xt);if(K&&k&&(se.rangeCount!==1||se.anchorNode!==K.node||se.anchorOffset!==K.offset||se.focusNode!==k.node||se.focusOffset!==k.offset)){var te=xe.createRange();te.setStart(K.node,K.offset),se.removeAllRanges(),je>xt?(se.addRange(te),se.extend(k.node,k.offset)):(te.setEnd(k.node,k.offset),se.addRange(te))}}}}for(xe=[],se=A;se=se.parentNode;)se.nodeType===1&&xe.push({element:se,left:se.scrollLeft,top:se.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<xe.length;A++){var _e=xe[A];_e.element.scrollLeft=_e.left,_e.element.scrollTop=_e.top}}ks=!!Wd,qd=Wd=null}finally{Ht=c,Ge.p=u,Me.T=r}}e.current=n,fn=2}}function Ud(){if(fn===2){fn=0;var e=zi,n=Xr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Me.T,Me.T=null;var r=Ge.p;Ge.p=2;var u=Ht;Ht|=4;try{R0(e,n.alternate,n)}finally{Ht=u,Ge.p=r,Me.T=a}}fn=3}}function Ld(){if(fn===4||fn===3){fn=0;var e=Ds;Ds=null,Oe();var n=zi,a=Xr,r=ea,u=V0,c=(r&335544064)===r?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?fn=5:(fn=0,Xr=zi=null,ev(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(nr=null),ss(r),a=a.stateNode,it&&typeof it.onCommitFiberRoot=="function")try{it.onCommitFiberRoot(Ke,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=Me.T,c=Ge.p,Ge.p=2,Me.T=null;try{for(var g=n.onRecoverableError,A=0;A<u.length;A++){var P=u[A];g(P.value,{componentStack:P.stack})}}finally{Me.T=a,Ge.p=c}}if(u=Us,g=Ls,Ls=null,u!==null&&(Us=null,g===null&&(g=[]),e!==null))for(P=0;P<u.length;P++)a=(0,u[P])(g),a!==void 0&&e.finished.finally(a);(ea&3)!==0&&Pu(),ta(n),c=n.pendingLanes,(r&261930)!==0&&(c&42)!==0?n===Du?Qo++:(Qo=0,Du=n):(Qo=0,Du=null),Jo(0)}}function ev(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Uo(n)))}function Pu(){return Ds!==null&&(Ds.skipTransition(),Ds=null),Dd(),Ud(),Ld(),Od()}function Od(){if(fn!==5)return!1;var e=zi,n=Rd;Rd=0;var a=ss(ea),r=Me.T,u=Ge.p;try{Ge.p=32>a?32:a,Me.T=null,a=Cd,Cd=null;var c=zi,g=ea;if(fn=0,Xr=zi=null,ea=0,(Ht&6)!==0)throw Error(s(331));var A=Ht;if(Ht|=4,B0(c.current),I0(c,c.current,g,a),Ht=A,Jo(0,!1),it&&typeof it.onPostCommitFiberRoot=="function")try{it.onPostCommitFiberRoot(Ke,c)}catch{}return!0}finally{Ge.p=u,Me.T=r,ev(e,n)}}function tv(e,n,a){n=Si(a,n),n=Qf(e.stateNode,n,2),e=Za(e,n,2),e!==null&&(za(e,2),ta(e))}function qt(e,n,a){if(e.tag===3)tv(e,e,a);else for(;n!==null;){if(n.tag===3){tv(n,e,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(nr===null||!nr.has(r))){e=Si(a,e),a=Qg(2),r=Za(n,a,2),r!==null&&(Jg(a,r,n,e),za(r,2),ta(r));break}}n=n.return}}function Pd(e,n,a){var r=e.pingCache;if(r===null){r=e.pingCache=new Ry;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(Td=!0,u.add(a),e=Py.bind(null,e,n,a),n.then(e,e))}function Py(e,n,a){var r=e.pingCache;r!==null&&r.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,$t===e&&(Ct&a)===a&&((pn===4||pn===3&&(Ct&62914560)===Ct&&300>he()-Cu)&&(Ht&2)===0?Ps(e,0):Ru|=a,Ns===Ct&&(Ns=0)),ta(e)}function nv(e,n){n===0&&(n=is()),e=Rr(e,n),e!==null&&(za(e,n),ta(e))}function Iy(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),nv(e,a)}function zy(e,n){var a=0;switch(e.tag){case 31:case 13:var r=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),nv(e,a)}function Fy(e,n){return Ae(e,n)}var zs=null,Fs=null,Id=!1,Iu=!1,zd=!1,ar=0;function ta(e){e!==Fs&&e.next===null&&(Fs===null?zs=Fs=e:Fs=Fs.next=e),Iu=!0,Id||(Id=!0,Hy())}function Jo(e,n){if(!zd&&Iu){zd=!0;do for(var a=!1,r=zs;r!==null;){if(e!==0){var u=r.pendingLanes;if(u===0)var c=0;else{var g=r.suspendedLanes,A=r.pingedLanes;c=(1<<31-We(42|e)+1)-1,c&=u&~(g&~A),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,sv(r,c))}else c=Ct,c=ns(r,r===$t?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||Ia(r,c)||(a=!0,sv(r,c));r=r.next}while(a);zd=!1}}function By(){iv()}function iv(){Iu=Id=!1;var e=0;ar!==0&&Qy()&&(e=ar);for(var n=he(),a=null,r=zs;r!==null;){var u=r.next,c=av(r,n);c===0?(r.next=null,a===null?zs=u:a.next=u,u===null&&(Fs=a)):(a=r,(e!==0||(c&3)!==0)&&(Iu=!0)),r=u}fn!==0&&fn!==5||Jo(e),ar!==0&&(ar=0)}function av(e,n){for(var a=e.suspendedLanes,r=e.pingedLanes,u=e.expirationTimes,c=e.pendingLanes&-62914561;0<c;){var g=31-We(c),A=1<<g,P=u[g];P===-1?((A&a)===0||(A&r)!==0)&&(u[g]=fa(A,n)):P<=n&&(e.expiredLanes|=A),c&=~A}if(n=$t,a=Ct,a=ns(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,a===0||e===n&&(Wt===2||Wt===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Se(r),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Ia(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(r!==null&&Se(r),ss(a)){case 2:case 8:a=F;break;case 32:a=ge;break;case 268435456:a=Ue;break;default:a=ge}return r=rv.bind(null,e),a=Ae(a,r),e.callbackPriority=n,e.callbackNode=a,n}return r!==null&&r!==null&&Se(r),e.callbackPriority=2,e.callbackNode=null,2}function rv(e,n){if(fn!==0&&fn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Pu()&&e.callbackNode!==a)return null;var r=Ct;return r=ns(e,e===$t?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(k0(e,r,n),av(e,he()),e.callbackNode!=null&&e.callbackNode===a?rv.bind(null,e):null)}function sv(e,n){if(Pu())return null;k0(e,n,!0)}function Hy(){$y(function(){(Ht&6)!==0?Ae(De,By):iv()})}function Fd(){if(ar===0){var e=Lr;e===0&&(e=ln,ln<<=1,(ln&261888)===0&&(ln=256)),ar=e}return ar}function ov(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Ul(e)}function Gy(e,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var c=ov((u[Dn]||null).action),g=r.submitter;g&&(n=(n=g[Dn]||null)?ov(n.formAction):g.getAttribute("formAction"),n!==null&&(c=n,g=null));var A=new Il("action","action",null,r,u);e.push({event:A,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ar!==0){var P=new FormData(u,g);qf(a,{pending:!0,data:P,method:u.method,action:c},null,P)}}else typeof c=="function"&&(A.preventDefault(),P=new FormData(u,g),qf(a,{pending:!0,data:P,method:u.method,action:c},c,P))},currentTarget:u}]})}}for(var Bd=0;Bd<cf.length;Bd++){var Hd=cf[Bd],Vy=Hd.toLowerCase(),Xy=Hd[0].toUpperCase()+Hd.slice(1);Li(Vy,"on"+Xy)}Li(Lm,"onAnimationEnd"),Li(Om,"onAnimationIteration"),Li(Pm,"onAnimationStart"),Li("dblclick","onDoubleClick"),Li("focusin","onFocus"),Li("focusout","onBlur"),Li(JS,"onTransitionRun"),Li($S,"onTransitionStart"),Li(ey,"onTransitionCancel"),Li(Im,"onTransitionEnd"),cn("onMouseEnter",["mouseout","mouseover"]),cn("onMouseLeave",["mouseout","mouseover"]),cn("onPointerEnter",["pointerout","pointerover"]),cn("onPointerLeave",["pointerout","pointerover"]),Dt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Dt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Dt("onBeforeInput",["compositionend","keypress","textInput","paste"]),Dt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Dt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Dt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $o="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ky=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat($o));function lv(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var r=e[a],u=r.event;r=r.listeners;e:{var c=void 0;if(n)for(var g=r.length-1;0<=g;g--){var A=r[g],P=A.instance,Q=A.currentTarget;if(A=A.listener,P!==c&&u.isPropagationStopped())break e;c=A,u.currentTarget=Q;try{c(u)}catch(le){Bl(le)}u.currentTarget=null,c=P}else for(g=0;g<r.length;g++){if(A=r[g],P=A.instance,Q=A.currentTarget,A=A.listener,P!==c&&u.isPropagationStopped())break e;c=A,u.currentTarget=Q;try{c(u)}catch(le){Bl(le)}u.currentTarget=null,c=P}}}}function At(e,n){var a=n[X];a===void 0&&(a=n[X]=new Set);var r=e+"__bubble";a.has(r)||(uv(n,e,2,!1),a.add(r))}function Gd(e,n,a){var r=0;n&&(r|=4),uv(a,e,r,n)}var zu="_reactListening"+Math.random().toString(36).slice(2);function Vd(e){if(!e[zu]){e[zu]=!0,un.forEach(function(a){a!=="selectionchange"&&(ky.has(a)||Gd(a,!1,e),Gd(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[zu]||(n[zu]=!0,Gd("selectionchange",!1,n))}}function uv(e,n,a,r){switch(Jv(n)){case 2:var u=IM;break;case 8:u=zM;break;default:u=lh}a=u.bind(null,n,a,e),u=void 0,!jc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function Xd(e,n,a,r,u){var c=r;if((n&1)===0&&(n&2)===0&&r!==null)e:for(;;){if(r===null)return;var g=r.tag;if(g===3||g===4){var A=r.stateNode.containerInfo;if(A===u)break;if(g===4)for(g=r.return;g!==null;){var P=g.tag;if((P===3||P===4)&&g.stateNode.containerInfo===u)return;g=g.return}for(;A!==null;){if(g=Be(A),g===null)return;if(P=g.tag,P===5||P===6||P===26||P===27){r=c=g;continue e}A=A.parentNode}}r=r.return}um(function(){var Q=c,le=Yc(a),xe=[];e:{var j=zm.get(e);if(j!==void 0){var se=Il,He=e;switch(e){case"keypress":if(Ol(a)===0)break e;case"keydown":case"keyup":se=CS;break;case"focusin":He="focus",se=$c;break;case"focusout":He="blur",se=$c;break;case"beforeblur":case"afterblur":se=$c;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":se=dm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":se=gS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":se=LS;break;case Lm:case Om:case Pm:se=xS;break;case Im:se=PS;break;case"scroll":case"scrollend":se=pS;break;case"wheel":se=zS;break;case"copy":case"cut":case"paste":se=yS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":se=pm;break;case"submit":se=DS;break;case"toggle":case"beforetoggle":se=BS}var je=(n&4)!==0,xt=!je&&(e==="scroll"||e==="scrollend"),K=je?j!==null?j+"Capture":null:j;je=[];for(var k=Q,te;k!==null;){var _e=k;if(te=_e.stateNode,_e=_e.tag,_e!==5&&_e!==26&&_e!==27||te===null||K===null||(_e=yo(k,K),_e!=null&&je.push(el(k,_e,te))),xt)break;k=k.return}0<je.length&&(j=new se(j,He,null,a,le),xe.push({event:j,listeners:je}))}}if((n&7)===0){e:{if(se=e==="mouseover"||e==="pointerover",j=e==="mouseout"||e==="pointerout",se&&a!==qc&&(He=a.relatedTarget||a.fromElement)&&(Be(He)||He[R]))break e;(j||se)&&(He=le.window===le?le:(se=le.ownerDocument)?se.defaultView||se.parentWindow:window,j?(se=a.relatedTarget||a.toElement,j=Q,se=se?Be(se):null,se!==null&&(xt=f(se),je=se.tag,se!==xt||je!==5&&je!==27&&je!==6)&&(se=null)):(j=null,se=Q),j!==se&&(je=dm,_e="onMouseLeave",K="onMouseEnter",k="mouse",(e==="pointerout"||e==="pointerover")&&(je=pm,_e="onPointerLeave",K="onPointerEnter",k="pointer"),xt=j==null?He:rt(j),te=se==null?He:rt(se),He=new je(_e,k+"leave",j,a,le),He.target=xt,He.relatedTarget=te,_e=null,Be(le)===Q&&(je=new je(K,k+"enter",se,a,le),je.target=te,je.relatedTarget=xt,_e=je),xt=_e,je=j&&se?O(j,se,Wy):null,j!==null&&cv(xe,He,j,je,!1),se!==null&&xt!==null&&cv(xe,xt,se,je,!0)))}e:{if(j=Q?rt(Q):window,se=j.nodeName&&j.nodeName.toLowerCase(),se==="select"||se==="input"&&j.type==="file")var qe=Mm;else if(Sm(j))if(Em)qe=jS;else{qe=YS;var wt=qS}else se=j.nodeName,!se||se.toLowerCase()!=="input"||j.type!=="checkbox"&&j.type!=="radio"?Q&&Wc(Q.elementType)&&(qe=Mm):qe=ZS;if(qe&&(qe=qe(e,Q))){ym(xe,qe,a,le);break e}wt&&wt(e,j,Q)}switch(wt=Q?rt(Q):window,e){case"focusin":(Sm(wt)||wt.contentEditable==="true")&&(ds=wt,of=Q,wo=null);break;case"focusout":wo=of=ds=null;break;case"mousedown":lf=!0;break;case"contextmenu":case"mouseup":case"dragend":lf=!1,Dm(xe,a,le);break;case"selectionchange":if(QS)break;case"keydown":case"keyup":Dm(xe,a,le)}var $e;if(tf)e:{switch(e){case"compositionstart":var st="onCompositionStart";break e;case"compositionend":st="onCompositionEnd";break e;case"compositionupdate":st="onCompositionUpdate";break e}st=void 0}else fs?_m(e,a)&&(st="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(st="onCompositionStart");st&&(mm&&a.locale!=="ko"&&(fs||st!=="onCompositionStart"?st==="onCompositionEnd"&&fs&&($e=cm()):(Ba=le,Kc="value"in Ba?Ba.value:Ba.textContent,fs=!0)),wt=Fu(Q,st),0<wt.length&&(st=new hm(st,e,null,a,le),xe.push({event:st,listeners:wt}),$e?st.data=$e:($e=xm(a),$e!==null&&(st.data=$e)))),($e=GS?VS(e,a):XS(e,a))&&(st=Fu(Q,"onBeforeInput"),0<st.length&&(wt=new hm("onBeforeInput","beforeinput",null,a,le),xe.push({event:wt,listeners:st}),wt.data=$e)),Gy(xe,e,Q,a,le)}lv(xe,n)})}function el(e,n,a){return{instance:e,listener:n,currentTarget:a}}function Fu(e,n){for(var a=n+"Capture",r=[];e!==null;){var u=e,c=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||c===null||(u=yo(e,a),u!=null&&r.unshift(el(e,u,c)),u=yo(e,n),u!=null&&r.push(el(e,u,c))),e.tag===3)return r;e=e.return}return[]}function Wy(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function cv(e,n,a,r,u){for(var c=n._reactName,g=[];a!==null&&a!==r;){var A=a,P=A.alternate,Q=A.stateNode;if(A=A.tag,P!==null&&P===r)break;A!==5&&A!==26&&A!==27||Q===null||(P=Q,u?(Q=yo(a,c),Q!=null&&g.unshift(el(a,Q,P))):u||(Q=yo(a,c),Q!=null&&g.push(el(a,Q,P)))),a=a.return}g.length!==0&&e.push({event:n,listeners:g})}var qy=/\r\n?/g,Yy=/\u0000|\uFFFD/g;function fv(e){return(typeof e=="string"?e:""+e).replace(qy,`
`).replace(Yy,"")}function dv(e,n){return n=fv(n),fv(e)===n}function Yt(e,n,a,r,u,c){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||ls(e,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&ls(e,""+r);else return;break;case"className":gi(e,"class",r);break;case"tabIndex":gi(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":gi(e,a,r);break;case"style":om(e,r,c);return;case"data":if(n!=="object"){gi(e,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Ul(r),e.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&Yt(e,n,"name",u.name,u,null),Yt(e,n,"formEncType",u.formEncType,u,null),Yt(e,n,"formMethod",u.formMethod,u,null),Yt(e,n,"formTarget",u.formTarget,u,null)):(Yt(e,n,"encType",u.encType,u,null),Yt(e,n,"method",u.method,u,null),Yt(e,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Ul(r),e.setAttribute(a,r);break;case"onClick":r!=null&&(e.onclick=Wi);return;case"onScroll":r!=null&&At("scroll",e);return;case"onScrollEnd":r!=null&&At("scrollend",e);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}a=Ul(r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":r===!0?e.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(a,r):e.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(a):e.setAttribute(a,r);break;case"popover":At("beforetoggle",e),At("toggle",e),ri(e,"popover",r);break;case"xlinkActuate":gt(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":gt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":gt(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":gt(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":gt(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":gt(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":gt(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":gt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":gt(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":ri(e,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=dS.get(a)||a,ri(e,a,r);else return}lt=!0}function kd(e,n,a,r,u,c){switch(a){case"style":om(e,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"children":if(typeof r=="string")ls(e,r);else if(typeof r=="number"||typeof r=="bigint")ls(e,""+r);else return;break;case"onScroll":r!=null&&At("scroll",e);return;case"onScrollEnd":r!=null&&At("scrollend",e);return;case"onClick":r!=null&&(e.onclick=Wi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!kt.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),c=a.slice(2,u?a.length-7:void 0),n=e[Dn]||null,n=n!=null?n[a]:null,typeof n=="function"&&e.removeEventListener(c,n,u),typeof r=="function")){typeof n!="function"&&n!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(c,r,u);break e}lt=!0,a in e?e[a]=r:r===!0?e.setAttribute(a,""):ri(e,a,r)}return}lt=!0}function In(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":At("error",e),At("load",e);var r=!1,u=!1,c;for(c in a)if(a.hasOwnProperty(c)){var g=a[c];if(g!=null)switch(c){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Yt(e,n,c,g,a,null)}}u&&Yt(e,n,"srcSet",a.srcSet,a,null),r&&Yt(e,n,"src",a.src,a,null);return;case"input":At("invalid",e);var A=c=g=u=null,P=null,Q=null;for(r in a)if(a.hasOwnProperty(r)){var le=a[r];if(le!=null)switch(r){case"name":u=le;break;case"type":g=le;break;case"checked":P=le;break;case"defaultChecked":Q=le;break;case"value":c=le;break;case"defaultValue":A=le;break;case"children":case"dangerouslySetInnerHTML":if(le!=null)throw Error(s(137,n));break;default:Yt(e,n,r,le,a,null)}}im(e,c,A,P,Q,g,u,!1);return;case"select":At("invalid",e),r=g=c=null;for(u in a)if(a.hasOwnProperty(u)&&(A=a[u],A!=null))switch(u){case"value":c=A;break;case"defaultValue":g=A;break;case"multiple":r=A;default:Yt(e,n,u,A,a,null)}n=c,a=g,e.multiple=!!r,n!=null?os(e,!!r,n,!1):a!=null&&os(e,!!r,a,!0);return;case"textarea":At("invalid",e),c=u=r=null;for(g in a)if(a.hasOwnProperty(g)&&(A=a[g],A!=null))switch(g){case"value":r=A;break;case"defaultValue":u=A;break;case"children":c=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(s(91));break;default:Yt(e,n,g,A,a,null)}rm(e,r,u,c);return;case"option":for(P in a)if(a.hasOwnProperty(P)&&(r=a[P],r!=null))switch(P){case"selected":e.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Yt(e,n,P,r,a,null)}return;case"dialog":At("beforetoggle",e),At("toggle",e),At("cancel",e),At("close",e);break;case"iframe":case"object":At("load",e);break;case"video":case"audio":for(r=0;r<$o.length;r++)At($o[r],e);break;case"image":At("error",e),At("load",e);break;case"details":At("toggle",e);break;case"embed":case"source":case"link":At("error",e),At("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Q in a)if(a.hasOwnProperty(Q)&&(r=a[Q],r!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Yt(e,n,Q,r,a,null)}return;default:if(Wc(n)){for(le in a)a.hasOwnProperty(le)&&(r=a[le],r!==void 0&&kd(e,n,le,r,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(r=a[A],r!=null&&Yt(e,n,A,r,a,null))}var Zy={};function jy(e,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,c=null,g=null,A=null,P=null,Q=null,le=null;for(se in a){var xe=a[se];if(a.hasOwnProperty(se)&&xe!=null)switch(se){case"checked":break;case"value":break;case"defaultValue":P=xe;default:r.hasOwnProperty(se)||Yt(e,n,se,null,r,xe)}}for(var j in r){var se=r[j];if(xe=a[j],r.hasOwnProperty(j)&&(se!=null||xe!=null))switch(j){case"type":se!==xe&&(lt=!0),c=se;break;case"name":se!==xe&&(lt=!0),u=se;break;case"checked":se!==xe&&(lt=!0),Q=se;break;case"defaultChecked":se!==xe&&(lt=!0),le=se;break;case"value":se!==xe&&(lt=!0),g=se;break;case"defaultValue":se!==xe&&(lt=!0),A=se;break;case"children":case"dangerouslySetInnerHTML":if(se!=null)throw Error(s(137,n));break;default:se!==xe&&Yt(e,n,j,se,r,xe)}}Xc(e,g,A,P,Q,le,c,u);return;case"select":se=g=A=j=null;for(c in a)if(P=a[c],a.hasOwnProperty(c)&&P!=null)switch(c){case"value":break;case"multiple":se=P;default:r.hasOwnProperty(c)||Yt(e,n,c,null,r,P)}for(u in r)if(c=r[u],P=a[u],r.hasOwnProperty(u)&&(c!=null||P!=null))switch(u){case"value":c!==P&&(lt=!0),j=c;break;case"defaultValue":c!==P&&(lt=!0),A=c;break;case"multiple":c!==P&&(lt=!0),g=c;default:c!==P&&Yt(e,n,u,c,r,P)}n=A,a=g,r=se,j!=null?os(e,!!a,j,!1):!!r!=!!a&&(n!=null?os(e,!!a,n,!0):os(e,!!a,a?[]:"",!1));return;case"textarea":se=j=null;for(A in a)if(u=a[A],a.hasOwnProperty(A)&&u!=null&&!r.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:Yt(e,n,A,null,r,u)}for(g in r)if(u=r[g],c=a[g],r.hasOwnProperty(g)&&(u!=null||c!=null))switch(g){case"value":u!==c&&(lt=!0),j=u;break;case"defaultValue":u!==c&&(lt=!0),se=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==c&&Yt(e,n,g,u,r,c)}am(e,j,se);return;case"option":for(var He in a)if(j=a[He],a.hasOwnProperty(He)&&j!=null&&!r.hasOwnProperty(He))switch(He){case"selected":e.selected=!1;break;default:Yt(e,n,He,null,r,j)}for(P in r)if(j=r[P],se=a[P],r.hasOwnProperty(P)&&j!==se&&(j!=null||se!=null))switch(P){case"selected":j!==se&&(lt=!0),e.selected=j&&typeof j!="function"&&typeof j!="symbol";break;default:Yt(e,n,P,j,r,se)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var je in a)j=a[je],a.hasOwnProperty(je)&&j!=null&&!r.hasOwnProperty(je)&&Yt(e,n,je,null,r,j);for(Q in r)if(j=r[Q],se=a[Q],r.hasOwnProperty(Q)&&j!==se&&(j!=null||se!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":if(j!=null)throw Error(s(137,n));break;default:Yt(e,n,Q,j,r,se)}return;default:if(Wc(n)){for(var xt in a)j=a[xt],a.hasOwnProperty(xt)&&j!==void 0&&!r.hasOwnProperty(xt)&&kd(e,n,xt,void 0,r,j);for(le in r)j=r[le],se=a[le],!r.hasOwnProperty(le)||j===se||j===void 0&&se===void 0||kd(e,n,le,j,r,se);return}}for(var K in a)j=a[K],a.hasOwnProperty(K)&&j!=null&&!r.hasOwnProperty(K)&&Yt(e,n,K,null,r,j);for(xe in r)j=r[xe],se=a[xe],!r.hasOwnProperty(xe)||j===se||j==null&&se==null||Yt(e,n,xe,j,r,se)}function hv(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Ky(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],c=u.transferSize,g=u.initiatorType,A=u.duration;if(c&&A&&hv(g)){for(g=0,A=u.responseEnd,r+=1;r<a.length;r++){var P=a[r],Q=P.startTime;if(Q>A)break;var le=P.transferSize,xe=P.initiatorType;le&&hv(xe)&&(P=P.responseEnd,g+=le*(P<A?1:(A-Q)/(P-Q)))}if(--r,n+=8*(c+g)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Wd=null,qd=null;function tl(e){return e.nodeType===9?e:e.ownerDocument}function pv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function mv(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function gv(e,n,a,r){return a=tl(a).createElement(e),a[Mn]=r,a[Dn]=n,In(a,e,n),Ie(a),a}function Yd(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Zd=null;function Qy(){var e=window.event;return e&&e.type==="popstate"?e===Zd?!1:(Zd=e,!0):(Zd=null,!1)}var jd=typeof setTimeout=="function"?setTimeout:void 0,Jy=typeof clearTimeout=="function"?clearTimeout:void 0,vv=typeof Promise=="function"?Promise:void 0,_v=typeof requestAnimationFrame=="function"?requestAnimationFrame:jd,$y=typeof queueMicrotask=="function"?queueMicrotask:typeof vv<"u"?function(e){return vv.resolve(null).then(e).catch(eM)}:jd;function eM(e){setTimeout(function(){throw e})}function rr(e){return e==="head"}function xv(e,n){var a=n,r=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){e.removeChild(u),Ws(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")ih(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,ih(a);for(var c=a.firstChild;c;){var g=c.nextSibling,A=c.nodeName;c[Ce]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=g}}else a==="body"&&ih(e.ownerDocument.body);a=u}while(a);Ws(n)}function Sv(e,n){var a=e;e=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=r}while(a)}function yv(e,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(n=e.getClientRects(),n.length===1)var r=1;else for(var u=r=0;u<n.length;u++){var c=n[u];0<c.width&&0<c.height&&r++}r===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function Mv(e,n){e=e.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(a=n.display,e.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?e.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function tM(e,n,a){return a=a.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function Kd(e){var n=e.getBoundingClientRect(),a=getComputedStyle(e);return tM(n,a,e)}function nM(e){return e.documentElement.clientHeight}function iM(e){this.addEventListener("load",e),this.addEventListener("error",e)}function aM(e,n,a,r,u,c,g,A,P){var Q=n.nodeType===9?n:n.ownerDocument;try{var le=Q.startViewTransition({update:function(){var j=Q.defaultView,se=j.navigation&&j.navigation.transition,He=Q.fonts.status;r();var je=[];if(He==="loaded"&&(nM(Q),Q.fonts.status==="loading"&&je.push(Q.fonts.ready)),He=je.length,e!==null)for(var xt=e.suspenseyImages,K=0,k=0;k<xt.length;k++){var te=xt[k];if(!te.complete){var _e=te.getBoundingClientRect();if(0<_e.bottom&&0<_e.right&&_e.top<j.innerHeight&&_e.left<j.innerWidth){if(K+=Xv(te),K>Gu){je.length=He;break}te=new Promise(iM.bind(te)),je.push(te)}}}if(0<je.length)return j=Promise.race([Promise.all(je),new Promise(function(qe){return setTimeout(qe,500)})]).then(u,u),(se?Promise.allSettled([se.finished,j]):j).then(c,c);if(u(),se)return se.finished.then(c,c);c()},types:a});Q.__reactViewTransition=le;var xe=[];return le.ready.then(function(){for(var j=Q.documentElement.getAnimations({subtree:!0}),se=0;se<j.length;se++){var He=j[se],je=He.effect,xt=je.pseudoElement;if(xt!=null&&xt.startsWith("::view-transition")){xe.push(He),He=je.getKeyframes();for(var K=xt=void 0,k=!0,te=0;te<He.length;te++){var _e=He[te],qe=_e.width;if(xt===void 0)xt=qe;else if(xt!==qe){k=!1;break}if(qe=_e.height,K===void 0)K=qe;else if(K!==qe){k=!1;break}delete _e.width,delete _e.height,_e.transform==="none"&&delete _e.transform}k&&xt!==void 0&&K!==void 0&&(je.setKeyframes(He),k=getComputedStyle(je.target,je.pseudoElement),k.width!==xt||k.height!==K)&&(k=He[0],k.width=xt,k.height=K,k=He[He.length-1],k.width=xt,k.height=K,je.setKeyframes(He))}}g()},function(j){Q.__reactViewTransition===le&&(Q.__reactViewTransition=null);try{if(typeof j=="object"&&j!==null)switch(j.name){case"InvalidStateError":(j.message==="View transition was skipped because document visibility state is hidden."||j.message==="Skipping view transition because document visibility state has become hidden."||j.message==="Skipping view transition because viewport size changed."||j.message==="Transition was aborted because of invalid state")&&(j=null)}j!==null&&P(j)}finally{r(),u(),g()}}),le.finished.finally(function(){for(var j=0;j<xe.length;j++)xe[j].cancel();Q.__reactViewTransition===le&&(Q.__reactViewTransition=null),A()}),le}catch{return r(),u(),g(),null}}function kr(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}kr.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:E({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},kr.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,a=e.getAnimations({subtree:!0}),r=[],u=0;u<a.length;u++){var c=a[u].effect;c!==null&&c.target===e&&c.pseudoElement===n&&r.push(a[u])}return r},kr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Ev(e){return{name:e,group:new kr("group",e),imagePair:new kr("image-pair",e),old:new kr("old",e),new:new kr("new",e)}}function di(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}di.prototype.addEventListener=function(e,n,a){var r=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(Tv(c,e,n,a)===-1){var g=this,A=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(A=function(P){g.removeEventListener(e,n,a),typeof n=="function"?n.call(this,P):n.handleEvent(P)}),r!==null&&(u=g.removeEventListener.bind(g,e,n,a),r.addEventListener("abort",u,{once:!0}),u=r.removeEventListener.bind(r,"abort",u)),r=Bs(a),c.push({type:e,listener:n,optionsOrUseCapture:a,attachedListener:A,cleanup:u}),v(this._fragmentFiber.child,!1,rM,e,A,r)}this._eventListeners=c}};function rM(e,n,a,r){return S(e).addEventListener(n,a,r),!1}di.prototype.removeEventListener=function(e,n,a){var r=this._eventListeners;if(r!==null&&(n=Tv(r,e,n,a),n!==-1)){var u=r[n];a=u.attachedListener;var c=u.cleanup;u=Bs(u.optionsOrUseCapture),v(this._fragmentFiber.child,!1,sM,e,a,u),r.splice(n,1),c!==null&&c()}};function sM(e,n,a,r){return S(e).removeEventListener(n,a,r),!1}function Bs(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function bv(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Tv(e,n,a,r){if(e.length===0)return-1;r=bv(r);for(var u=0;u<e.length;u++){var c=e[u];if(c.type===n&&c.listener===a&&bv(c.optionsOrUseCapture)===r)return u}return-1}di.prototype.dispatchEvent=function(e){var n=x(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var c=a[u];r.addEventListener(c.type,c.attachedListener,Bs(c.optionsOrUseCapture))}if(n.appendChild(r),e=r.dispatchEvent(e),a)for(u=0;u<a.length;u++)c=a[u],r.removeEventListener(c.type,c.attachedListener,Bs(c.optionsOrUseCapture));return n.removeChild(r),e}return n.dispatchEvent(e)},di.prototype.focus=function(e){v(this._fragmentFiber.child,!0,Av,e,void 0,void 0)};function Av(e,n){return e.tag===6?!1:(e=S(e),_M(e,n))}di.prototype.focusLast=function(e){var n=[];v(this._fragmentFiber.child,!0,Qd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Av(n[a],e);a--);};function Qd(e,n){return n.push(e),!1}di.prototype.blur=function(){var e=x(this._fragmentFiber);e!==null&&(e=S(e),e=tl(e).activeElement,e!==null&&v(this._fragmentFiber.child,!1,oM,e,void 0,void 0))};function oM(e,n){return e.tag===6?!1:(e=S(e),e===n||e.contains(n)?(n.blur(),!0):!1)}di.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),v(this._fragmentFiber.child,!1,lM,e,void 0,void 0)};function lM(e,n){return e.tag===6||(e=S(e),n.observe(e)),!1}di.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),v(this._fragmentFiber.child,!1,uM,e,void 0,void 0);for(var a=n=0;a<Fi.length;a++){var r=Fi[a];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Fi[n++]=r}Fi.length=n}};function uM(e,n){return e.tag===6||(e=S(e),n.unobserve(e)),!1}var Fi=[],Jd=!1;function cM(e,n,a){Fi.push({fragmentInstance:e,observer:n,instance:a}),Jd||(Jd=!0,xM(function(){Jd=!1;var r=Fi;Fi=[];for(var u=0;u<r.length;u++){var c=r[u];c.observer.unobserve(c.instance)}}))}di.prototype.getClientRects=function(){var e=[];return v(this._fragmentFiber.child,!1,fM,e,void 0,void 0),e};function fM(e,n){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),n.push.apply(n,a.getClientRects())}else e=S(e),n.push.apply(n,e.getClientRects());return!1}di.prototype.getRootNode=function(e){var n=x(this._fragmentFiber);return n===null?this:S(n).getRootNode(e)},di.prototype.compareDocumentPosition=function(e){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];v(this._fragmentFiber.child,!1,Qd,a,void 0,void 0);var r=S(n);if(a.length===0){if(a=r,M(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=r=a.compareDocumentPosition(e);return a===e?u=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=b(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(e=S(a).compareDocumentPosition(e),u=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),u=S(a[a.length-1]);var c=M(this._fragmentFiber)?n.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=n.compareDocumentPosition(e),A=u.compareDocumentPosition(e),P=g&Node.DOCUMENT_POSITION_CONTAINED_BY||A&Node.DOCUMENT_POSITION_CONTAINED_BY;return A=r&&c&&g&Node.DOCUMENT_POSITION_FOLLOWING&&A&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===e||c&&u===e||P||A?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===e||!c&&u===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||dM(n,this._fragmentFiber,a[0],a[a.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function dM(e,n,a,r,u){var c=Be(u);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)e:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break e}c=c.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=u.ownerDocument,u===c||u===c.documentElement||u===c.body;e:{for(c=n,n=x(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break e}c=c.return}c=!1}return c}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=O(a,c,z),n===null?n=!1:(v(n,!0,I,c,a),c=y,y=null,n=c!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===r)&&(n=O(r,c,z),n===null?n=!1:(v(n,!0,U,c,r),c=y,D=y=null,n=c!==null)),n):!1}function Rv(e,n){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}di.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(s(566));var n=[];v(this._fragmentFiber.child,!1,Qd,n,void 0,void 0);var a=e!==!1;if(n.length===0){var r=b(this._fragmentFiber);if(r=a?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=S(r),Rv(e,a);return}if(r=S(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var u=n[r];u.tag===6?(u=S(u),Rv(u,a)):S(u).scrollIntoView(e),r+=a?-1:1}};function hM(e,n){return e=S(e),Cv(e,n),!1}function Cv(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function wv(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];e.addEventListener(u.type,u.attachedListener,Bs(u.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var g=0,A=0;A<Fi.length;A++){var P=Fi[A];(P.fragmentInstance!==n||P.observer!==c||P.instance!==e)&&(Fi[g++]=P)}Fi.length=g,c.observe(e)}),Cv(e,n))}function pM(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];e.removeEventListener(u.type,u.attachedListener,Bs(u.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?cM(n,c,e):c.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function $d(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":$d(a),we(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function mM(e,n,a,r){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[Ce])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(c=e.getAttribute("rel"),c==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(c!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(c=e.getAttribute("src"),(c!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&c&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var c=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===c)return e}else return e;if(e=Ti(e.nextSibling),e===null)break}return null}function gM(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ti(e.nextSibling),e===null))return null;return e}function Nv(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ti(e.nextSibling),e===null))return null;return e}function eh(e){return e.data==="$?"||e.data==="$~"}function th(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function vM(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function Ti(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var nh=null;function Dv(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return Ti(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function Uv(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function _M(e,n){function a(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return r}function xM(e){_v(function(){_v(function(n){return e(n)})})}function Lv(e,n,a){switch(n=tl(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function Ov(e,n,a){for(var r in a){var u=a[r];a.hasOwnProperty(r)&&u!=null&&Yt(e,n,r,null,Zy,u)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Wi&&(e.onclick=null),we(e)}function ih(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);we(e)}var Ai=new Map,Pv=new Set;function nl(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Ta=Ge.d;Ge.d={f:SM,r:yM,D:MM,C:EM,L:bM,m:TM,X:RM,S:AM,M:CM};function SM(){var e=Ta.f(),n=Uu();return e||n}function yM(e){var n=Ye(e);n!==null&&n.tag===5&&n.type==="form"?zg(n):Ta.r(e)}var Hs=typeof document>"u"?null:document;function Iv(e,n,a){var r=Hs;if(r&&typeof n=="string"&&n){var u=_i(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),Pv.has(u)||(Pv.add(u),e={rel:e,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),In(n,"link",e),Ie(n),r.head.appendChild(n)))}}function MM(e){Ta.D(e),Iv("dns-prefetch",e,null)}function EM(e,n){Ta.C(e,n),Iv("preconnect",e,n)}function bM(e,n,a){Ta.L(e,n,a);var r=Hs;if(r&&e&&n){var u='link[rel="preload"][as="'+_i(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+_i(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+_i(a.imageSizes)+'"]')):u+='[href="'+_i(e)+'"]';var c=u;switch(n){case"style":c=Gs(e);break;case"script":c=Vs(e)}if(!(Ai.has(c)||(e=E({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),Ai.set(c,e),r.querySelector(u)!==null||n==="style"&&r.querySelector(il(c))||n==="script"&&r.querySelector(al(c))))){var g=r.createElement("link");In(g,"link",e),n==="style"&&(g[ke]=!0,g.onload=g.onerror=function(){yt(g)}),Ie(g),r.head.appendChild(g)}}}function TM(e,n){Ta.m(e,n);var a=Hs;if(a&&e){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+_i(r)+'"][href="'+_i(e)+'"]',c=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Vs(e)}if(!Ai.has(c)&&(e=E({rel:"modulepreload",href:e},n),Ai.set(c,e),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(al(c)))return}r=a.createElement("link"),In(r,"link",e),Ie(r),a.head.appendChild(r)}}}function AM(e,n,a){Ta.S(e,n,a);var r=Hs;if(r&&e){var u=mt(r).hoistableStyles,c=Gs(e);n=n||"default";var g=u.get(c);if(!g){var A={loading:0,preload:null};if(g=r.querySelector(il(c)))A.loading=5;else{e=E({rel:"stylesheet",href:e,"data-precedence":n},a),(a=Ai.get(c))&&ah(e,a);var P=g=r.createElement("link");Ie(P),In(P,"link",e),P._p=new Promise(function(Q,le){P.onload=Q,P.onerror=le}),P.addEventListener("load",function(){A.loading|=1}),P.addEventListener("error",function(){A.loading|=2}),A.loading|=4,Bu(g,n,r)}g={type:"stylesheet",instance:g,count:1,state:A},u.set(c,g)}}}function RM(e,n){Ta.X(e,n);var a=Hs;if(a&&e){var r=mt(a).hoistableScripts,u=Vs(e),c=r.get(u);c||(c=a.querySelector(al(u)),c||(e=E({src:e,async:!0},n),(n=Ai.get(u))&&rh(e,n),c=a.createElement("script"),Ie(c),In(c,"link",e),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(u,c))}}function CM(e,n){Ta.M(e,n);var a=Hs;if(a&&e){var r=mt(a).hoistableScripts,u=Vs(e),c=r.get(u);c||(c=a.querySelector(al(u)),c||(e=E({src:e,async:!0,type:"module"},n),(n=Ai.get(u))&&rh(e,n),c=a.createElement("script"),Ie(c),In(c,"link",e),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(u,c))}}function zv(e,n,a,r){var u=(u=Je.current)?nl(u):null;if(!u)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Gs(a.href),n=mt(u).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Gs(a.href);var c=mt(u).hoistableStyles,g=c.get(e);if(g||(u=u.ownerDocument||u,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(e,g),(c=u.querySelector(il(e)))?c._p||(g.instance=c,g.state.loading=5):(c=Ai.get(e),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ai.set(e,c)),wM(u,e,c,g.state))),n&&r===null)throw Error(s(528,""));return g}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Vs(a),n=mt(u).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Gs(e){return'href="'+_i(e)+'"'}function il(e){return'link[rel="stylesheet"]['+e+"]"}function Fv(e){return E({},e,{"data-precedence":e.precedence,precedence:null})}function wM(e,n,a,r){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[ke]!==!0){r.loading=1;return}}else n=e.createElement("link"),n[ke]=!0,n.onload=n.onerror=yt.bind(null,n),In(n,"link",a),Ie(n),e.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Vs(e){return'[src="'+_i(e)+'"]'}function al(e){return"script[async]"+e}function Bv(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=e.querySelector('style[data-href~="'+_i(a.href)+'"]');if(r)return n.instance=r,Ie(r),r;var u=E({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),Ie(r),In(r,"style",u),Bu(r,a.precedence,e),n.instance=r;case"stylesheet":u=Gs(a.href);var c=e.querySelector(il(u));if(c)return n.state.loading|=4,n.instance=c,Ie(c),c;r=Fv(a),(u=Ai.get(u))&&ah(r,u),c=(e.ownerDocument||e).createElement("link"),Ie(c);var g=c;return g._p=new Promise(function(A,P){g.onload=A,g.onerror=P}),In(c,"link",r),n.state.loading|=4,Bu(c,a.precedence,e),n.instance=c;case"script":return c=Vs(a.src),(u=e.querySelector(al(c)))?(n.instance=u,Ie(u),u):(r=a,(u=Ai.get(c))&&(r=E({},a),rh(r,u)),e=e.ownerDocument||e,u=e.createElement("script"),Ie(u),In(u,"link",r),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Bu(r,a.precedence,e));return n.instance}function Bu(e,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,c=u,g=0;g<r.length;g++){var A=r[g];if(A.dataset.precedence===n)c=A;else if(c!==u)break}c?c.parentNode.insertBefore(e,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function ah(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function rh(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Hu=null;function Hv(e,n,a){if(Hu===null){var r=new Map,u=Hu=new Map;u.set(a,r)}else u=Hu,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(e))return r;for(r.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var c=a[u];if(!(c[Ce]||c[Mn]||e==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var g=c.getAttribute(n)||"";g=e+g;var A=r.get(g);A?A.push(c):r.set(g,[c])}}return r}function sh(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function NM(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Gv(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Vv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Xv(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function kv(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=Xv(n),e.suspenseyImages.push(n)),e=LM.bind(e),n.decode().then(e,e))}function DM(e,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Gs(r.href),c=n.querySelector(il(u));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=rl.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=c,Ie(c);return}c=n.ownerDocument||n,r=Fv(r),(u=Ai.get(u))&&ah(r,u),c=c.createElement("link"),Ie(c);var g=c;g._p=new Promise(function(A,P){g.onload=A,g.onerror=P}),In(c,"link",r),a.instance=c}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=rl.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var Gu=0;function UM(e,n){return e.stylesheets&&e.count===0&&Xu(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var r=setTimeout(function(){if(e.stylesheets&&Xu(e,e.stylesheets),e.unsuspend){var c=e.unsuspend;e.unsuspend=null,c()}},6e4+n);0<e.imgBytes&&Gu===0&&(Gu=62500*Ky());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Xu(e,e.stylesheets),e.unsuspend)){var c=e.unsuspend;e.unsuspend=null,c()}},(e.imgBytes>Gu?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function Wv(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Xu(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function rl(){this.count--,Wv(this)}function LM(){this.imgCount--,Wv(this)}var Vu=null;function Xu(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Vu=new Map,n.forEach(OM,e),Vu=null,rl.call(e))}function OM(e,n){if(!(n.state.loading&4)){var a=Vu.get(e);if(a)var r=a.get(null);else{a=new Map,Vu.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<u.length;c++){var g=u[c];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(a.set(g.dataset.precedence,g),r=g)}r&&a.set(null,r)}u=n.instance,g=u.getAttribute("data-precedence"),c=a.get(g)||r,c===r&&a.set(null,u),a.set(g,u),this.count++,r=rl.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),c?c.parentNode.insertBefore(u,c.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var Xs={$$typeof:ee,Provider:null,Consumer:null,_currentValue:vt,_currentValue2:vt,_threadCount:0};function PM(e,n,a,r,u,c,g,A,P){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=as(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=as(0),this.hiddenUpdates=as(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=c,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=P,this.transitionTypes=null,this.incompleteTransitions=new Map}function qv(e,n,a,r,u,c,g,A,P,Q,le,xe){return e=new PM(e,n,a,g,P,Q,le,xe,A),n=1,c===!0&&(n|=24),c=Kn(3,null,null,n),e.current=c,c.stateNode=e,n=yf(),n.refCount++,e.pooledCache=n,n.refCount++,c.memoizedState={element:r,isDehydrated:a,cache:n},Tf(c),e}function Yv(e){return e?(e=ms,e):ms}function Zv(e,n,a,r,u,c){u=Yv(u),r.context===null?r.context=u:r.pendingContext=u,r=Ya(n),r.payload={element:a},c=c===void 0?null:c,c!==null&&(r.callback=c),a=Za(e,r,n),a!==null&&(ei(a,e,n),Io(a,e,n))}function jv(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function oh(e,n){jv(e,n),(e=e.alternate)&&jv(e,n)}function Kv(e){if(e.tag===13||e.tag===31){var n=Rr(e,67108864);n!==null&&ei(n,e,67108864),oh(e,67108864)}}function Qv(e){if(e.tag===13||e.tag===31){var n=fi();n=xo(n);var a=Rr(e,n);a!==null&&ei(a,e,n),oh(e,n)}}var ks=!0;function IM(e,n,a,r){var u=Me.T;Me.T=null;var c=Ge.p;try{Ge.p=2,lh(e,n,a,r)}finally{Ge.p=c,Me.T=u}}function zM(e,n,a,r){var u=Me.T;Me.T=null;var c=Ge.p;try{Ge.p=8,lh(e,n,a,r)}finally{Ge.p=c,Me.T=u}}function lh(e,n,a,r){if(ks){var u=uh(r);if(u===null)Xd(e,n,r,ku,a),$v(e,r);else if(BM(u,e,n,a,r))r.stopPropagation();else if($v(e,r),n&4&&-1<FM.indexOf(e)){for(;u!==null;){var c=Ye(u);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var g=Di(c.pendingLanes);if(g!==0){var A=c;for(A.pendingLanes|=2,A.entangledLanes|=2;g;){var P=1<<31-We(g);A.entanglements[1]|=P,g&=~P}ta(c),(Ht&6)===0&&(wu=he()+500,Jo(0))}}break;case 31:case 13:A=Rr(c,2),A!==null&&ei(A,c,2),Uu(),oh(c,2)}if(c=uh(r),c===null&&Xd(e,n,r,ku,a),c===u)break;u=c}u!==null&&r.stopPropagation()}else Xd(e,n,r,null,a)}}function uh(e){return e=Yc(e),ch(e)}var ku=null;function ch(e){if(ku=null,e=Be(e),e!==null){var n=f(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=d(n),e!==null)return e;e=null}else if(a===31){if(e=h(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return ku=e,null}function Jv(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ve()){case De:return 2;case F:return 8;case ge:case pe:return 32;case Ue:return 268435456;default:return 32}default:return 32}}var fh=!1,sr=null,or=null,lr=null,sl=new Map,ol=new Map,ur=[],FM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function $v(e,n){switch(e){case"focusin":case"focusout":sr=null;break;case"dragenter":case"dragleave":or=null;break;case"mouseover":case"mouseout":lr=null;break;case"pointerover":case"pointerout":sl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ol.delete(n.pointerId)}}function ll(e,n,a,r,u,c){return e===null||e.nativeEvent!==c?(e={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:c,targetContainers:[u]},n!==null&&(n=Ye(n),n!==null&&Kv(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function BM(e,n,a,r,u){switch(n){case"focusin":return sr=ll(sr,e,n,a,r,u),!0;case"dragenter":return or=ll(or,e,n,a,r,u),!0;case"mouseover":return lr=ll(lr,e,n,a,r,u),!0;case"pointerover":var c=u.pointerId;return sl.set(c,ll(sl.get(c)||null,e,n,a,r,u)),!0;case"gotpointercapture":return c=u.pointerId,ol.set(c,ll(ol.get(c)||null,e,n,a,r,u)),!0}return!1}function e_(e){var n=Be(e.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){e.blockedOn=n,Nl(e.priority,function(){Qv(a)});return}}else if(n===31){if(n=h(a),n!==null){e.blockedOn=n,Nl(e.priority,function(){Qv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Wu(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=uh(e.nativeEvent);if(a===null){a=e.nativeEvent;var r=new a.constructor(a.type,a);qc=r,a.target.dispatchEvent(r),qc=null}else return n=Ye(a),n!==null&&Kv(n),e.blockedOn=a,!1;n.shift()}return!0}function t_(e,n,a){Wu(e)&&a.delete(n)}function HM(){fh=!1,sr!==null&&Wu(sr)&&(sr=null),or!==null&&Wu(or)&&(or=null),lr!==null&&Wu(lr)&&(lr=null),sl.forEach(t_),ol.forEach(t_)}function qu(e,n){e.blockedOn===n&&(e.blockedOn=null,fh||(fh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,HM)))}var Yu=null;function n_(e){Yu!==e&&(Yu=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Yu===e&&(Yu=null);for(var n=0;n<e.length;n+=3){var a=e[n],r=e[n+1],u=e[n+2];if(typeof r!="function"){if(ch(r||a)===null)continue;break}var c=Ye(a);c!==null&&(e.splice(n,3),n-=3,qf(c,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function Ws(e){function n(P){return qu(P,e)}sr!==null&&qu(sr,e),or!==null&&qu(or,e),lr!==null&&qu(lr,e),sl.forEach(n),ol.forEach(n);for(var a=0;a<ur.length;a++){var r=ur[a];r.blockedOn===e&&(r.blockedOn=null)}for(;0<ur.length&&(a=ur[0],a.blockedOn===null);)e_(a),a.blockedOn===null&&ur.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],c=a[r+1],g=u[Dn]||null;if(typeof c=="function")g||n_(a);else if(g){var A=null;if(c&&c.hasAttribute("formAction")){if(u=c,g=c[Dn]||null)A=g.formAction;else if(ch(u)!==null)continue}else A=g.action;typeof A=="function"?a[r+1]=A:(a.splice(r,3),r-=3),n_(a)}}}function i_(){function e(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(g){return u=g})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function dh(e){this._internalRoot=e}Zu.prototype.render=dh.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=fi();Zv(a,r,e,n,null,null)},Zu.prototype.unmount=dh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Zv(e.current,2,null,e,null,null),Uu(),n[R]=null}};function Zu(e){this._internalRoot=e}Zu.prototype.unstable_scheduleHydration=function(e){if(e){var n=So();e={blockedOn:null,target:e,priority:n};for(var a=0;a<ur.length&&n!==0&&n<ur[a].priority;a++);ur.splice(a,0,e),a===0&&e_(e)}};var a_=t.version;if(a_!=="19.3.1")throw Error(s(527,a_,"19.3.1"));Ge.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=m(n),e=e!==null?_(e):null,e=e===null?null:e.stateNode,e};var GM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Me,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ju=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ju.isDisabled&&ju.supportsFiber)try{Ke=ju.inject(GM),it=ju}catch{}}return cl.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,r="",u=Yg,c=Zg,g=jg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(g=n.onRecoverableError)),n=qv(e,1,!1,null,null,a,r,null,u,c,g,i_),e[R]=n.current,Vd(e),new dh(n)},cl.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var r=!1,u="",c=Yg,g=Zg,A=jg,P=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(g=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(P=a.formState)),n=qv(e,1,!0,n,a??null,r,u,P,c,g,A,i_),n.context=Yv(null),a=n.current,r=fi(),r=xo(r),u=Ya(r),u.callback=null,Za(a,u,r),a=r,n.current.lanes=a,za(n,a),ta(n),e[R]=n.current,Vd(e),new Zu(n)},cl.version="19.3.1",cl}var p_;function QM(){if(p_)return mh.exports;p_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),mh.exports=KM(),mh.exports}var JM=QM();const jr=[{id:"home",label:"HOME",href:"#home",icon:"home"},{id:"about",label:"PROFILE",href:"#about",icon:"person"},{id:"expertise",label:"SKILLS",href:"#expertise",icon:"code"},{id:"projects",label:"PROJECTS",href:"#projects",icon:"folder_open"},{id:"experience",label:"EXPERIENCE",href:"#experience",icon:"work_outline"},{id:"contact",label:"CONTACT",href:"#contact",icon:"mail"}],$M=[{value:"[ — ]",label:"Projects built",accentColor:"accent"},{value:"[ — ]",label:"Hackathons participated",accentColor:"blush"},{value:"[ — ]",label:"Awards and recognitions",accentColor:"accent"},{value:"[ — ]",label:"Technical domains explored",accentColor:"blush"}],eE=[{index:"01",icon:"code",title:"Full-Stack Development",description:"Building responsive web applications and scalable backend services with clean architecture and dependable data flows.",tags:["React","JavaScript","TypeScript","Node.js","MongoDB","Firebase"]},{index:"02",icon:"shield_lock",title:"Cybersecurity",description:"Developing security-first intuition through systems exploration, network analysis, and hands-on Capture The Flag problem-solving.",tags:["Linux","Networking","Security Fundamentals","Ethical Hacking","CTF Exploration"]},{index:"03",icon:"design_services",title:"UI/UX Design",description:"Crafting clear information hierarchies, interactive prototypes, and cohesive design systems that translate seamlessly to code.",tags:["Figma","Wireframing","Prototyping","Design Systems","Responsive Interfaces"]},{index:"04",icon:"terminal",title:"Software Engineering",description:"Structuring maintainable codebases, designing reliable APIs, and collaborating effectively across product and engineering workflows.",tags:["Problem-Solving","Git","APIs","Databases","Collaborative Dev"]}],tE=[{category:"BACKEND ARCHITECTURE · CIVIC TECH",title:"Apka Sikayat",description:"An AI-powered grievance management platform featuring complaint registration, automated departmental routing, real-time status tracking, and geographic insights. Contributed core backend development—structuring APIs, routing workflows, and database schemas.",image:"https://lh3.googleusercontent.com/aida/ALJJyrBvFFGFHHaH8PbdFc3fksiVJ2XiR6xFs0-U-ouxxjIibnBYF-z3qY3dJtgDWdi96LX1KtdZyo2lFutAM5Ov-peE3fjvg_TH1HVDJRc0ctZOxdbC0qJgaglHmwOgGg2qSQavR12IHMiw1fwFFlJE3MOap_2MQJAW5an5BsTzabVj28U0lR1z7L7Z2CHTChbGzGzwwRb-qiXkDYDevLM1HmKt5bGngStdheWH4WmdOCJKdnUtWXjBLciAjLR4dWi7dA",imageAlt:"Apka Sikayat AI-powered grievance management platform dashboard interface",tags:["Node.js","MongoDB","REST APIs","AI Routing"],liveUrl:"#projects",githubUrl:"#projects",imageFirst:!0},{category:"STARTUP CONCEPT · PRODUCT DESIGN",title:"Pujo Planner",description:"A startup concept focused on improving Puja planning and organization—bringing structured itinerary mapping, route coordination, and group scheduling into a calm, accessible experience. Recognized at Jadavpur University.",image:"/images/pujo-planner.png",imageAlt:"Pujo Planner itinerary and route planning application interface mockup",tags:["React","UI/UX Design","Figma","Product Strategy"],liveUrl:"#projects",githubUrl:"#projects",imageFirst:!1},{category:"RAPID PROTOTYPING · TEAM ENGINEERING",title:"Hackathon Projects",description:"A collection of rapid-build software prototypes showcasing applied problem-solving, full-stack execution, and collaborative engineering under tight hackathon constraints.",image:"https://lh3.googleusercontent.com/aida/ALJJyrCtHNjlpexvgBYu7SakqNRK-04SOoazp7EkzJE4A0MfEmalURVDDwDf16GsrMwnshCQL6ezLZ6P4QI_GHHmp6VOo0BdCmkfFhXjU_bXtJxS6zlehJFfnGu-UljvjxtyKvBouZTMC-xpAM8fkzzD_zSLv3g2q3L-R8nqUStj3TPwH0zc8rmBhgPchpVCpJuLvXs37fQX8YXW7rlJj6TgIbRFBXPu0ohF8OssP2wD9GGbyxMkclY6Yj6BUC5wOg",imageAlt:"Hackathon engineering and security analytics workspace interface mockup",tags:["TypeScript","Firebase","APIs","Open Innovation"],liveUrl:"#projects",githubUrl:"#projects",imageFirst:!0}],nE=[{category:"LEADERSHIP · VENTURE",role:"Co-Founder — Sollvin Pvt. Ltd.",description:"Driving product direction, technical architecture, and cross-functional execution from concept to delivery.",dotVariant:"filled"},{category:"ENGINEERING · COMMUNITY",role:"Web Development Sub-Core — Club of IgniteX",description:"Collaborating on web initiatives, mentoring peers on modern frontend and backend workflows, and shipping community platforms.",dotVariant:"accent-outline"},{category:"TECHNICAL · EXPLORATION",role:"Blockchain Sub-Core — RCC Talkies",description:"Exploring decentralized architectures, contributing to technical discussions, and coordinating hands-on sessions.",dotVariant:"outline"},{category:"COMMUNICATION · EDITORIAL",role:"Content Wing — RCC Talkies",description:"Shaping technical narratives, editorial copy, and clear communication for events and community publications.",dotVariant:"outline"}],iE=[{badge:"1st Place",badgeVariant:"primary-container",icon:"emoji_events",iconAccent:!0,title:"Kritanj Techno Management Fest",subtitle:"Business Pitch"},{badge:"1st Place",badgeVariant:"primary-container",icon:"emoji_events",iconAccent:!0,title:"UI-Phoria",subtitle:"UI/UX Redesign"},{badge:"3rd Place",badgeVariant:"accent",icon:"military_tech",title:"Codeflow",subtitle:"Open Innovation"},{badge:"Top 20",badgeVariant:"neutral",icon:"verified",title:"Codeflow — Chakravyuh 2.0",subtitle:"Competitive Engineering & Problem Solving"},{badge:"Startup Idea",badgeVariant:"neutral",icon:"lightbulb",title:"Syncronicity 2.0",subtitle:"Jadavpur University Startup Idea"},{badge:"Recognition",badgeVariant:"neutral",icon:"workspace_premium",title:"Pujo Planner",subtitle:"Jadavpur University Startup Idea Recognition"}],gx=[{label:"Email",href:"#contact",primary:!0},{label:"LinkedIn",href:"#contact"},{label:"GitHub",href:"#contact"},{label:"Instagram",href:"#contact"}],aE=[{id:"front",src:"/portraits/01-front-Photoroom.png",alt:"Sahina Parveen portrait looking forward"},{id:"looking-left",src:"/portraits/02-looking-left-Photoroom.png",alt:"Sahina Parveen portrait looking left"},{id:"looking-right",src:"/portraits/03-looking-right-Photoroom.png",alt:"Sahina Parveen portrait looking right"},{id:"smiling",src:"/portraits/04-smiling-Photoroom.png",alt:"Sahina Parveen portrait smiling"},{id:"looking-down",src:"/portraits/05-looking-down-Photoroom.png",alt:"Sahina Parveen portrait looking down"},{id:"head-tilt",src:"/portraits/06-head-tilt-Photoroom.png",alt:"Sahina Parveen portrait with head tilt"}];function rE(o,t,i){const s=Math.hypot(o,t);return s<.14?0:s<.28?4:Math.abs(t)>Math.abs(o)?t>0?3:5:o<0?2:1}function sE({poses:o=aE,size:t,transitionDurationMs:i=700,className:s=""}){var N;const l=ct.useRef(null),[f,d]=ct.useState(0),[h,p]=ct.useState(null),[m,_]=ct.useState(!1),[v,x]=ct.useState(0),M=ct.useRef(0),b=ct.useRef(!1),C=ct.useRef(null),S=ct.useRef(0),y=ct.useRef(null),D=ct.useRef(null),I=ct.useRef(null),U=ct.useRef({x:0,y:0}),z=v>=o.length,O=Z=>{if(!(Z<0||Z>=o.length)){if(b.current){C.current=Z;return}Z!==M.current&&(b.current=!0,S.current=performance.now(),p(Z),_(!1),D.current!==null&&window.cancelAnimationFrame(D.current),D.current=window.requestAnimationFrame(()=>{D.current=window.requestAnimationFrame(()=>{_(!0)})}),y.current!==null&&window.clearTimeout(y.current),y.current=window.setTimeout(()=>{M.current=Z,d(Z),p(null),_(!1),b.current=!1;const B=C.current;C.current=null,B!==null&&B!==Z&&O(B)},i))}};ct.useEffect(()=>{let Z=!1,B=0;return o.forEach(q=>{const J=new Image,ce=()=>{Z||(B+=1,x(B))};J.onload=()=>{typeof J.decode=="function"?J.decode().then(ce,ce):ce()},J.onerror=ce,J.src=q.src}),()=>{Z=!0}},[o]),ct.useEffect(()=>()=>{y.current!==null&&window.clearTimeout(y.current),D.current!==null&&window.cancelAnimationFrame(D.current)},[]),ct.useEffect(()=>{const Z=B=>{const q=l.current;if(!q)return;const J=q.getBoundingClientRect(),ce=B.clientX>=J.left&&B.clientX<=J.right&&B.clientY>=J.top&&B.clientY<=J.bottom;let G=null;if(ce){const Y=J.left+J.width/2,V=J.top+J.height/2,ue=Math.max(-1,Math.min(1,(B.clientX-Y)/(J.width/2))),ne=Math.max(-1,Math.min(1,(B.clientY-V)/(J.height/2)));G=rE(ue,ne),I.current={x:B.clientX,y:B.clientY},U.current={x:0,y:0}}else{const Y=I.current;if(I.current={x:B.clientX,y:B.clientY},Y){U.current.x+=B.clientX-Y.x,U.current.y+=B.clientY-Y.y;const{x:V,y:ue}=U.current;Math.hypot(V,ue)>=18&&(Math.abs(ue)>Math.abs(V)?G=ue>0?3:5:G=V<0?2:1,U.current={x:0,y:0})}}if(G===null)return;const ee=performance.now();G<o.length&&ee-S.current>=140?O(G):G<o.length&&b.current&&(C.current=G)};return window.addEventListener("mousemove",Z,{passive:!0}),()=>{window.removeEventListener("mousemove",Z)}},[o.length,i]);const E=((N=o[h??f])==null?void 0:N.id)??"";return H.jsx("div",{ref:l,style:t!==void 0?{width:`${t}px`,height:`${t}px`,maxWidth:"100%",aspectRatio:"1 / 1"}:{aspectRatio:"1 / 1"},className:`relative select-none overflow-hidden ${s}`,"aria-label":"Interactive portrait of Sahina Parveen","data-testid":"portrait-animation","data-loaded":z?"true":"false","data-active-pose":E,children:H.jsx("div",{className:"relative w-full h-full",style:{maskImage:"radial-gradient(ellipse 74% 78% at 50% 48%, #000 56%, rgba(0, 0, 0, 0.75) 72%, transparent 95%)",WebkitMaskImage:"radial-gradient(ellipse 74% 78% at 50% 48%, #000 56%, rgba(0, 0, 0, 0.75) 72%, transparent 95%)"},children:H.jsx("div",{className:"relative w-full h-full",children:o.map((Z,B)=>{const q=B===f,J=B===h;let ce=0,G=0,ee="none";return q?(ce=h!==null&&m?0:1,G=1,h!==null&&(ee=`opacity ${i}ms cubic-bezier(0.22, 1, 0.36, 1)`)):J&&(ce=m?1:0,G=2,ee=`opacity ${i}ms cubic-bezier(0.22, 1, 0.36, 1)`),H.jsx("img",{src:Z.src,alt:Z.alt,draggable:!1,className:"absolute inset-0 w-full h-full object-contain object-center pointer-events-none select-none",style:{opacity:ce,zIndex:G,transition:ee,visibility:q||J?"visible":"hidden"}},Z.id)})})})})}function ti({children:o,className:t="",delayMs:i=0}){const s=ct.useRef(null),[l,f]=ct.useState(!1);return ct.useEffect(()=>{var p;const d=s.current;if(!d)return;if((p=window.matchMedia)!=null&&p.call(window,"(prefers-reduced-motion: reduce)").matches){f(!0);return}const h=new IntersectionObserver(m=>{for(const _ of m)_.isIntersecting&&(f(!0),h.unobserve(_.target))},{threshold:.12,rootMargin:"0px 0px -40px 0px"});return h.observe(d),()=>h.disconnect()},[]),H.jsx("div",{ref:s,style:i>0?{transitionDelay:`${i}ms`}:void 0,className:`reveal ${l?"is-visible":""} ${t}`.trim(),children:o})}function oE(){return H.jsx("section",{id:"about",className:"border-b border-border-subtle",children:H.jsx("div",{className:"w-full px-page-margin lg:pl-[50px] lg:pr-[40px] py-section-sm lg:py-section",children:H.jsxs("div",{className:"flex flex-col lg:flex-row items-center lg:items-center gap-gutter-lg xl:gap-gutter-xl",children:[H.jsxs("div",{className:"w-full lg:flex-1 min-w-0",children:[H.jsxs(ti,{className:"flex flex-col gap-gutter-md mb-gutter-lg xl:mb-gutter-xl",children:[H.jsx("span",{className:"font-mono text-mono-sm text-accent uppercase",children:"01 — A LITTLE ABOUT ME"}),H.jsx("h2",{className:"font-headline text-display-lg-mobile md:text-display-lg text-on-surface max-w-3xl text-balance",children:"Curiosity drives me. Code brings ideas to life."})]}),H.jsxs("div",{className:"flex flex-col gap-gutter-lg xl:gap-gutter-xl",children:[H.jsxs(ti,{delayMs:80,className:"flex flex-col gap-gutter-md xl:gap-gutter-lg max-w-prose",children:[H.jsx("p",{className:"font-body text-body-lg text-on-surface text-pretty",children:"Based in Kolkata, India, I'm a software developer and UI/UX designer passionate about crafting thoughtful digital experiences and building products from the ground up."}),H.jsx("p",{className:"font-body text-body-md text-on-surface-variant text-pretty",children:"I'm currently pursuing my Bachelor's in Computer Applications at RCC Institute of Information Technology (RCCIIT), with a focus on UI/UX design, frontend development, and exploring the intersection of technology and cybersecurity."}),H.jsx("p",{className:"font-body text-body-md text-on-surface-variant text-pretty",children:"Beyond development, I work across graphic design, creative direction, and content development, bringing ideas to life through technical execution and visual storytelling. Having won and received recognition at several hackathons and competitions, I enjoy taking on challenges that push me to think differently, experiment, and build better."}),H.jsx("p",{className:"font-body text-body-md text-on-surface-variant text-pretty",children:"I'm always open to exciting internships, freelance projects, and collaborative opportunities where I can contribute, learn, and create something meaningful alongside like-minded people."})]}),H.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm xl:gap-gutter-md items-stretch",children:$M.map((o,t)=>H.jsx(ti,{delayMs:100+t*70,className:"h-full",children:H.jsxs("div",{className:"h-full bg-surface-container border border-border-subtle rounded p-gutter-md xl:p-gutter-lg flex flex-col justify-between gap-gutter-md",children:[H.jsx("span",{className:`font-display text-headline-lg tabular-nums ${o.accentColor==="accent"?"text-accent":"text-blush"}`,children:o.value}),H.jsx("span",{className:"font-body text-body-sm text-on-surface-variant",children:o.label})]})},o.label))})]})]}),H.jsx(ti,{delayMs:40,className:"w-full max-w-[460px] md:max-w-[560px] lg:max-w-none lg:w-[44%] xl:w-[46%] 2xl:w-[48%] shrink-0 mx-auto lg:mx-0 flex justify-center lg:justify-end",children:H.jsx(sE,{className:"w-full max-w-[min(100%,80vh)]"})})]})})})}const lE={"primary-container":"bg-accent-container text-on-accent-container",accent:"bg-surface text-accent",neutral:"bg-surface text-on-surface"};function uE(){return H.jsx("section",{id:"achievements",className:"border-b border-border-subtle",children:H.jsxs("div",{className:"max-w-6xl mx-auto px-page-margin py-section-sm lg:py-section",children:[H.jsxs(ti,{className:"flex flex-col gap-gutter-md mb-gutter-xl",children:[H.jsx("span",{className:"font-mono text-mono-sm text-accent uppercase",children:"05 — RECOGNITION"}),H.jsx("h2",{className:"font-headline text-display-lg-mobile md:text-display-lg text-on-surface max-w-2xl text-balance",children:"Achievements & Recognition"})]}),H.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch",children:iE.map((o,t)=>H.jsx(ti,{delayMs:t*70,className:"h-full",children:H.jsxs("article",{className:"light-hover-pink-card h-full bg-surface-container border border-border-subtle rounded p-gutter-lg flex flex-col justify-between gap-gutter-md transition-colors duration-state-change hover:border-accent",children:[H.jsxs("div",{className:"flex items-center justify-between gap-gutter-sm",children:[H.jsx("span",{className:`inline-flex items-center px-gutter-sm py-gutter-xs border border-border-subtle rounded-sm font-mono text-mono-sm ${lE[o.badgeVariant]}`,children:o.badge}),H.jsx("span",{className:`material-symbols-outlined text-title-lg ${o.iconAccent?"text-accent":"text-on-surface-variant"}`,"aria-hidden":"true",children:o.icon})]}),H.jsxs("div",{className:"flex flex-col gap-gutter-xs",children:[H.jsx("h3",{className:"font-headline text-headline-sm text-on-surface",children:o.title}),H.jsx("p",{className:"font-body text-body-md text-on-surface-variant",children:o.subtitle})]})]})},`${o.title}-${o.subtitle}`))})]})})}function cE(){return H.jsx("section",{id:"contact",children:H.jsx("div",{className:"max-w-6xl mx-auto px-page-margin py-section-sm lg:py-section",children:H.jsx(ti,{children:H.jsxs("div",{className:"bg-surface-container border border-border-subtle rounded-md p-gutter-lg lg:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center",children:[H.jsxs("div",{className:"lg:col-span-7 flex flex-col gap-gutter-md",children:[H.jsx("span",{className:"font-mono text-mono-sm text-accent uppercase",children:"GET IN TOUCH"}),H.jsx("h2",{className:"font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance",children:"Have an idea? Let's make it happen."}),H.jsx("p",{className:"font-body text-body-lg text-on-surface-variant max-w-prose text-pretty",children:"Always open to interesting collaborations, innovative projects and meaningful conversations."}),H.jsx("div",{className:"pt-gutter-sm",children:H.jsx("a",{href:"#contact",className:"light-hover-pink inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md bg-primary text-on-primary rounded-sm font-label transition-colors duration-state-change ease-state-change hover:bg-secondary hover:text-on-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",children:H.jsx("span",{className:"text-label-lg",children:"Start a Conversation ↗"})})})]}),H.jsx("div",{className:"lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-gutter-sm",children:gx.map(o=>H.jsxs("a",{href:o.href,className:"group bg-transparent border border-border-subtle rounded p-gutter-md flex items-center justify-between gap-gutter-md transition-colors duration-state-change ease-state-change hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",children:[H.jsx("span",{className:"font-title text-title-md text-on-surface transition-colors duration-state-change ease-state-change group-hover:text-accent",children:o.label}),H.jsx("span",{className:`material-symbols-outlined text-title-md transition-colors duration-state-change ease-state-change ${o.primary?"text-accent":"text-on-surface-variant group-hover:text-accent"}`,"aria-hidden":"true",children:"arrow_outward"})]},o.label))})]})})})})}function fE(){const o=ct.useRef(null);return ct.useEffect(()=>{var l;const t=o.current;if(!t||!((l=window.matchMedia)!=null&&l.call(window,"(pointer: fine)").matches))return;const i=f=>{t.style.opacity="0.65",t.style.transform=`translate3d(${f.clientX-12}px, ${f.clientY-12}px, 0)`},s=()=>{t.style.opacity="0"};return document.addEventListener("mousemove",i),document.addEventListener("mouseleave",s),()=>{document.removeEventListener("mousemove",i),document.removeEventListener("mouseleave",s)}},[]),H.jsx("div",{ref:o,id:"cursor-ring",className:"cursor-ring","aria-hidden":"true"})}const dE={filled:"bg-accent border-surface","accent-outline":"bg-surface-container-high border-accent",outline:"bg-surface-container-high border-outline"};function hE(){return H.jsx("section",{id:"experience",className:"border-b border-border-subtle",children:H.jsx("div",{className:"max-w-6xl mx-auto px-page-margin py-section-sm lg:py-section",children:H.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl",children:[H.jsxs(ti,{className:"lg:col-span-5 flex flex-col gap-gutter-md",children:[H.jsx("span",{className:"font-mono text-mono-sm text-accent uppercase",children:"04 — BEYOND THE CODE"}),H.jsx("h2",{className:"font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance",children:"Experience & Leadership"}),H.jsx("p",{className:"font-body text-body-md text-on-surface-variant max-w-prose text-pretty",children:"Building products alongside teams—combining technical execution, product thinking, and community leadership."})]}),H.jsx("div",{className:"lg:col-span-7",children:H.jsx("div",{className:"border-l border-border-subtle pl-gutter-lg lg:pl-gutter-xl flex flex-col gap-gutter-xl",children:nE.map((o,t)=>H.jsx(ti,{delayMs:t*90,children:H.jsxs("div",{className:"relative flex flex-col gap-gutter-xs",children:[H.jsx("span",{className:`absolute -left-7 lg:-left-9 top-2 w-3 h-3 rounded-full border-2 ${dE[o.dotVariant]}`,"aria-hidden":"true"}),H.jsx("span",{className:`font-mono text-mono-sm uppercase ${o.dotVariant==="filled"?"text-accent":"text-on-surface-variant"}`,children:o.category}),H.jsx("h3",{className:"font-headline text-headline-sm text-on-surface",children:o.role}),H.jsx("p",{className:"font-body text-body-md text-on-surface-variant text-pretty",children:o.description})]})},o.role))})})]})})})}function pE(){return H.jsx("section",{id:"expertise",className:"border-b border-border-subtle",children:H.jsxs("div",{className:"max-w-6xl mx-auto px-page-margin py-section-sm lg:py-section",children:[H.jsxs(ti,{className:"flex flex-col gap-gutter-md mb-gutter-xl",children:[H.jsx("span",{className:"font-mono text-mono-sm text-accent uppercase",children:"02 — WHAT I DO"}),H.jsx("h2",{className:"font-headline text-display-lg-mobile md:text-display-lg text-on-surface max-w-2xl text-balance",children:"Core disciplines across engineering, security, and craft."})]}),H.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch",children:eE.map((o,t)=>H.jsx(ti,{delayMs:t*80,className:"h-full",children:H.jsxs("article",{className:"light-hover-pink-card h-full bg-surface-container border border-border-subtle rounded p-gutter-lg flex flex-col justify-between gap-gutter-lg transition-colors duration-state-change ease-state-change hover:border-accent",children:[H.jsxs("div",{className:"flex flex-col gap-gutter-md",children:[H.jsxs("div",{className:"flex items-center justify-between",children:[H.jsx("span",{className:"material-symbols-outlined text-headline-md text-accent","aria-hidden":"true",children:o.icon}),H.jsx("span",{className:"font-mono text-mono-sm text-on-surface-variant",children:o.index})]}),H.jsx("h3",{className:"font-headline text-headline-sm text-on-surface",children:o.title}),H.jsx("p",{className:"font-body text-body-md text-on-surface-variant text-pretty",children:o.description})]}),H.jsx("div",{className:"flex flex-wrap gap-gutter-sm pt-gutter-md border-t border-border-subtle",children:o.tags.map(i=>H.jsx("span",{className:"inline-flex items-center px-gutter-sm py-gutter-xs bg-surface border border-border-subtle rounded-sm text-on-surface-variant font-mono",children:H.jsx("span",{className:"text-mono-sm",children:i})},i))})]})},o.index))})]})})}const mE=jr.filter(o=>o.href!=="#home"&&o.href!=="#contact");function gE(){return H.jsx("footer",{className:"border-t border-border-subtle bg-surface",children:H.jsxs("div",{className:"max-w-6xl mx-auto px-page-margin py-gutter-xl flex flex-col gap-gutter-lg",children:[H.jsxs("div",{className:"flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg",children:[H.jsxs("div",{className:"flex items-center gap-gutter-md",children:[H.jsxs("a",{href:"#home",className:"font-display text-headline-sm text-on-surface",children:[H.jsx("span",{children:"SP"}),H.jsx("span",{className:"text-accent",children:"."})]}),H.jsx("span",{className:"font-body text-body-sm text-on-surface-variant",children:"© 2026 Sahina Parveen. All rights reserved."})]}),H.jsx("nav",{"aria-label":"Footer navigation",className:"flex flex-wrap items-center gap-gutter-lg",children:mE.map(o=>H.jsx("a",{href:o.href,className:"light-hover-pink-link rounded-sm px-2 -mx-2 py-1 -my-1 font-label text-label-md text-on-surface-variant hover:text-on-surface transition-colors duration-state-change",children:H.jsx("span",{children:o.label})},o.href))})]}),H.jsxs("div",{className:"pt-gutter-md border-t border-border-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md",children:[H.jsx("span",{className:"font-mono text-mono-sm text-on-surface-variant",children:"Designed & developed with curiosity."}),H.jsx("div",{className:"flex flex-wrap items-center gap-gutter-lg",children:gx.map(o=>H.jsx("a",{href:o.href,className:"light-hover-pink-link rounded-sm px-2 -mx-2 py-1 -my-1 font-label text-label-md text-on-surface-variant hover:text-pink-hover transition-colors duration-state-change",children:H.jsx("span",{children:o.label})},o.label))})]})]})})}function vE(){const[o,t]=ct.useState(!1),[i,s]=ct.useState("home"),[l,f]=ct.useState(()=>typeof document>"u"?!1:document.documentElement.classList.contains("dark")),d=ct.useRef(null),h=ct.useRef({}),[p,m]=ct.useState({left:0,width:0,ready:!1});ct.useEffect(()=>{document.documentElement.classList.toggle("dark",l);try{localStorage.setItem("theme",l?"dark":"light")}catch{}},[l]),ct.useEffect(()=>{let b=0;const C=()=>{const y=window.scrollY;if(y<80){s("home");return}if(window.innerHeight+y>=document.documentElement.scrollHeight-48){s("contact");return}const I=y+window.innerHeight*.35;let U=jr[0].id;for(const z of jr){const O=document.getElementById(z.id);O&&O.offsetTop<=I&&(U=z.id)}s(U)},S=()=>{b&&cancelAnimationFrame(b),b=requestAnimationFrame(C)};return C(),window.addEventListener("scroll",S,{passive:!0}),()=>{window.removeEventListener("scroll",S),b&&cancelAnimationFrame(b)}},[]);const _=ct.useCallback(()=>{const b=d.current,C=h.current[i];if(!b||!C)return;const S=b.getBoundingClientRect(),y=C.getBoundingClientRect();m({left:y.left-S.left,width:y.width,ready:!0})},[i]);ct.useLayoutEffect(()=>{_()},[_]),ct.useEffect(()=>{const b=h.current[i];if(!b)return;const C=new ResizeObserver(()=>{_()});return C.observe(b),window.addEventListener("resize",_),()=>{C.disconnect(),window.removeEventListener("resize",_)}},[i,_]);const v=(b,C)=>{var D;b.preventDefault(),s(C),t(!1);const S=document.getElementById(C);if(!S)return;const y=(D=window.matchMedia)==null?void 0:D.call(window,"(prefers-reduced-motion: reduce)").matches;S.scrollIntoView({behavior:y?"auto":"smooth",block:"start"})},x=()=>f(b=>!b),M=jr.find(b=>b.id===i)??jr[0];return H.jsx("header",{className:"sticky top-0 z-40 pt-3 pb-1 px-4 sm:px-page-margin pointer-events-none",children:H.jsxs("div",{className:"w-full max-w-6xl mx-auto flex items-center justify-center gap-3 pointer-events-none",children:[H.jsx("div",{className:"hidden md:block md:w-[108px] shrink-0","aria-hidden":"true"}),H.jsxs("div",{className:"w-full max-w-[min(90vw,680px)] pointer-events-auto",children:[H.jsxs("div",{className:"glass-navbar rounded-full px-4 sm:px-5 h-14 md:h-[60px] flex items-center justify-between gap-3 sm:gap-5",children:[H.jsxs("a",{href:"#home",onClick:b=>v(b,"home"),className:"font-display text-[19px] font-bold text-on-surface tracking-tight inline-flex items-baseline shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-pink rounded-sm",children:[H.jsx("span",{children:"SP"}),H.jsx("span",{className:"nav-label-active",children:"."})]}),H.jsxs("nav",{ref:d,"aria-label":"Primary",className:"hidden md:flex items-center gap-6 lg:gap-8 relative h-9",children:[jr.map(b=>{const C=b.id===i;return H.jsxs("a",{ref:S=>{h.current[b.id]=S},href:b.href,onClick:S=>v(S,b.id),"aria-current":C?"page":void 0,"aria-label":b.label,title:C?void 0:b.label,className:`group relative inline-flex items-center justify-center h-9 px-1 bg-transparent border-0 rounded-none transition-colors duration-300 ease-[cubic-bezier(0.2,0,0,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-pink ${C?"nav-item-active":"nav-hover-underline nav-item-inactive"}`,children:[H.jsx("span",{"aria-hidden":"true",className:`material-symbols-outlined text-[22px] leading-none transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${C?"opacity-0 scale-75 max-w-0 overflow-hidden":"opacity-85 scale-100 max-w-[24px] group-hover:opacity-100 group-hover:scale-110"}`,children:b.icon}),H.jsx("span",{className:`font-mono text-[12px] font-medium uppercase tracking-[0.14em] leading-none whitespace-nowrap transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${C?"nav-label-active opacity-100 max-w-[120px]":"opacity-0 max-w-0 overflow-hidden pointer-events-none"}`,children:b.label})]},b.id)}),H.jsx("span",{"aria-hidden":"true",style:{transform:`translate3d(${p.left}px, 0, 0)`,width:`${p.width}px`,opacity:p.ready?1:0},className:"nav-gliding-underline pointer-events-none absolute bottom-0 left-0 h-[1.5px] transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.2,0,0,1)]"})]}),H.jsx("span",{className:"md:hidden font-mono text-[11px] uppercase tracking-[0.14em] nav-label-active border-b nav-active-border pb-0.5",children:M.label}),H.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[H.jsx("button",{type:"button",onClick:x,"aria-label":l?"Switch to light beige mode":"Switch to dark mode",title:l?"Light mode (Beige)":"Dark mode (Black)",className:"light-hover-pink inline-flex items-center justify-center w-8 h-8 nav-item-inactive transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-pink rounded-full",children:H.jsx("span",{className:"material-symbols-outlined text-[20px]","aria-hidden":"true",children:l?"light_mode":"dark_mode"})}),H.jsx("button",{type:"button","aria-label":"Toggle navigation menu","aria-expanded":o,"aria-controls":"mobile-menu",onClick:()=>t(b=>!b),className:"light-hover-pink md:hidden inline-flex items-center justify-center w-8 h-8 text-on-surface nav-menu-toggle transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-pink rounded-full",children:H.jsx("span",{className:"material-symbols-outlined text-[20px]","aria-hidden":"true",children:o?"close":"menu"})})]})]}),H.jsx("div",{id:"mobile-menu",hidden:!o,className:"md:hidden mt-2 glass-navbar rounded-2xl px-5 py-4",children:H.jsxs("nav",{"aria-label":"Mobile",className:"flex flex-col gap-3",children:[jr.map(b=>{const C=b.id===i;return H.jsxs("a",{href:b.href,onClick:S=>v(S,b.id),"aria-current":C?"page":void 0,className:`inline-flex items-center gap-3 py-1.5 font-mono text-[12px] uppercase tracking-[0.14em] transition-colors duration-200 ${C?"nav-item-active":"nav-item-inactive light-hover-pink-link rounded-sm px-2 -mx-2"}`,children:[H.jsx("span",{className:"material-symbols-outlined text-[18px]","aria-hidden":"true",children:b.icon}),H.jsx("span",{className:C?"nav-label-active border-b nav-active-border pb-0.5":"",children:b.label})]},b.id)}),H.jsxs("a",{href:"#contact",onClick:()=>t(!1),className:"mt-1 pt-3 border-t border-border-subtle inline-flex items-center justify-between font-label text-label-md text-on-surface hover:text-pink-hover transition-colors duration-200",children:[H.jsx("span",{children:"Resume"}),H.jsx("span",{"aria-hidden":"true",children:"↗"})]})]})})]}),H.jsx("div",{className:"hidden md:flex items-center justify-start md:w-[108px] shrink-0 pointer-events-auto",children:H.jsx("a",{href:"#contact",className:"light-hover-pink glass-navbar inline-flex items-center justify-center gap-1.5 px-4 h-11 rounded-full font-label text-label-md text-on-surface whitespace-nowrap transition-colors duration-state-change ease-state-change hover:border-pink hover:text-pink-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink",children:H.jsx("span",{children:"Resume ↗"})})})]})})}/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _E=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),vx=(...o)=>o.filter((t,i,s)=>!!t&&t.trim()!==""&&s.indexOf(t)===i).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var xE={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SE=ct.forwardRef(({color:o="currentColor",size:t=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:f,iconNode:d,...h},p)=>ct.createElement("svg",{ref:p,...xE,width:t,height:t,stroke:o,strokeWidth:s?Number(i)*24/Number(t):i,className:vx("lucide",l),...h},[...d.map(([m,_])=>ct.createElement(m,_)),...Array.isArray(f)?f:[f]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tl=(o,t)=>{const i=ct.forwardRef(({className:s,...l},f)=>ct.createElement(SE,{ref:f,iconNode:t,className:vx(`lucide-${_E(o)}`,s),...l}));return i.displayName=`${o}`,i};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yE=[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]],ME=Tl("Bot",yE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EE=[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]],bE=Tl("Github",EE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TE=[["rect",{width:"20",height:"20",x:"2",y:"2",rx:"5",ry:"5",key:"2e1cvw"}],["path",{d:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",key:"9exkf1"}],["line",{x1:"17.5",x2:"17.51",y1:"6.5",y2:"6.5",key:"r4j83e"}]],AE=Tl("Instagram",TE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RE=[["path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",key:"c2jq9f"}],["rect",{width:"4",height:"12",x:"2",y:"9",key:"mk3on5"}],["circle",{cx:"4",cy:"4",r:"2",key:"bt5ra8"}]],CE=Tl("Linkedin",RE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wE=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]],NE=Tl("Mail",wE);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fp="187",DE=0,m_=1,UE=2,Mc=1,LE=2,vl=3,Qr=0,ii=1,Da=2,ro=0,yr=1,gr=2,g_=3,v_=4,OE=5,ao=100,PE=101,IE=102,zE=103,FE=104,BE=200,HE=201,GE=202,VE=203,_x=204,xx=205,XE=206,kE=207,WE=208,qE=209,YE=210,ZE=211,jE=212,KE=213,QE=214,jh=0,Kh=1,Qh=2,yl=3,Jh=4,$h=5,ep=6,tp=7,Sx=0,JE=1,$E=2,La=0,yx=1,Mx=2,Ex=3,bx=4,Tx=5,Ax=6,Rx=7,Cx=300,oo=301,Ml=302,xh=303,Sh=304,np=1e3,Ua=1001,ip=1002,Fn=1003,eb=1004,Ku=1005,ni=1006,yh=1007,xr=1008,wi=1009,wx=1010,Nx=1011,El=1012,Bp=1013,ua=1014,ra=1015,ca=1016,Hp=1017,Gp=1018,lo=1020,Dx=35902,Ux=35899,Lx=1021,Ox=1022,sa=1023,Mr=1026,Sr=1027,Px=1028,Vp=1029,Jr=1030,Xp=1031,kp=1033,Ec=33776,bc=33777,Tc=33778,Ac=33779,ap=35840,rp=35841,sp=35842,op=35843,lp=36196,up=37492,cp=37496,fp=37488,dp=37489,wc=37490,hp=37491,pp=37808,mp=37809,gp=37810,vp=37811,_p=37812,xp=37813,Sp=37814,yp=37815,Mp=37816,Ep=37817,bp=37818,Tp=37819,Ap=37820,Rp=37821,Cp=36492,wp=36494,Np=36495,Dp=36283,Up=36284,Nc=36285,Lp=36286,tb=3200,__=0,nb=1,_r="",Ci="srgb",Dc="srgb-linear",Uc="linear",Zt="srgb",Mh=7680,ib=519,ab=512,rb=513,sb=514,Ix=515,ob=516,lb=517,zx=518,Fx=519,ub=35044,x_="300 es",ki=2e3,Lc=2001;function cb(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Oc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function fb(){const o=Oc("canvas");return o.style.display="block",o}const S_={};function y_(...o){const t="THREE."+o.shift();console.log(t,...o)}function Bx(o){const t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function ut(...o){o=Bx(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...o)}}function Gt(...o){o=Bx(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...o)}}function Rc(...o){const t=o.join(" ");t in S_||(S_[t]=!0,ut(...o))}function db(o,t,i){return new Promise(function(s,l){function f(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}const hb={[jh]:jh,[Qh]:ep,[Jh]:Jh,[yl]:$h,[Kh]:Kh,[ep]:Qh,[tp]:tp,[$h]:yl};class ts{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){const s=this._listeners;if(s===void 0)return;const l=s[t];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const s=i[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let f=0,d=l.length;f<d;f++)l[f].call(this,t);t.target=null}}}const Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let M_=1234567;const xl=Math.PI/180,bl=180/Math.PI;function fo(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Hn[o&255]+Hn[o>>8&255]+Hn[o>>16&255]+Hn[o>>24&255]+"-"+Hn[t&255]+Hn[t>>8&255]+"-"+Hn[t>>16&15|64]+Hn[t>>24&255]+"-"+Hn[i&63|128]+Hn[i>>8&255]+"-"+Hn[i>>16&255]+Hn[i>>24&255]+Hn[s&255]+Hn[s>>8&255]+Hn[s>>16&255]+Hn[s>>24&255]).toLowerCase()}function bt(o,t,i){return Math.max(t,Math.min(i,o))}function Wp(o,t){return(o%t+t)%t}function pb(o,t,i,s,l){return s+(o-t)*(l-s)/(i-t)}function mb(o,t,i){return o!==t?(i-o)/(t-o):0}function Sl(o,t,i){return(1-i)*o+i*t}function gb(o,t,i,s){return Sl(o,t,1-Math.exp(-i*s))}function vb(o,t=1){return t-Math.abs(Wp(o,t*2)-t)}function _b(o,t,i){return o<=t?0:o>=i?1:(o=(o-t)/(i-t),o*o*(3-2*o))}function xb(o,t,i){return o<=t?0:o>=i?1:(o=(o-t)/(i-t),o*o*o*(o*(o*6-15)+10))}function Sb(o,t){return o+Math.floor(Math.random()*(t-o+1))}function yb(o,t){return o+Math.random()*(t-o)}function Mb(o){return o*(.5-Math.random())}function Eb(o){o!==void 0&&(M_=o);let t=M_+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function bb(o){return o*xl}function Tb(o){return o*bl}function Ab(o){return o>0&&Number.isInteger(o)&&2**Math.round(Math.log2(o))===o}function Rb(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function Hx(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function Cb(o,t,i,s,l){const f=Math.cos,d=Math.sin,h=f(i/2),p=d(i/2),m=f((t+s)/2),_=d((t+s)/2),v=f((t-s)/2),x=d((t-s)/2),M=f((s-t)/2),b=d((s-t)/2);switch(l){case"XYX":o.set(h*_,p*v,p*x,h*m);break;case"YZY":o.set(p*x,h*_,p*v,h*m);break;case"ZXZ":o.set(p*v,p*x,h*_,h*m);break;case"XZX":o.set(h*_,p*b,p*M,h*m);break;case"YXY":o.set(p*M,h*_,p*b,h*m);break;case"ZYZ":o.set(p*b,p*M,h*_,h*m);break;default:ut("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function qp(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gx(o,t){if(t.constructor===Float32Array)return o;const i=qp(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function Vx(o,t){if(t.constructor===Float32Array)return o;const i=qp(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const wb={DEG2RAD:xl,RAD2DEG:bl,generateUUID:fo,clamp:bt,euclideanModulo:Wp,mapLinear:pb,inverseLerp:mb,lerp:Sl,damp:gb,pingpong:vb,smoothstep:_b,smootherstep:xb,randInt:Sb,randFloat:yb,randFloatSpread:Mb,seededRandom:Eb,degToRad:bb,radToDeg:Tb,isPowerOfTwo:Ab,ceilPowerOfTwo:Rb,floorPowerOfTwo:Hx,setQuaternionFromProperEuler:Cb,normalize:Vx,denormalize:Gx},$p=class $p{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=bt(this.x,t.x,i.x),this.y=bt(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=bt(this.x,t,i),this.y=bt(this.y,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(bt(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(bt(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),f=this.x-t.x,d=this.y-t.y;return this.x=f*s-d*l+t.x,this.y=f*l+d*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$p.prototype.isVector2=!0;let zt=$p;class ho{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,f,d,h){let p=s[l+0],m=s[l+1],_=s[l+2],v=s[l+3],x=f[d+0],M=f[d+1],b=f[d+2],C=f[d+3];if(v!==C||p!==x||m!==M||_!==b){let S=p*x+m*M+_*b+v*C;S<0&&(x=-x,M=-M,b=-b,C=-C,S=-S);let y=1-h;if(S<.9995){const D=Math.acos(S),I=Math.sin(D);y=Math.sin(y*D)/I,h=Math.sin(h*D)/I,p=p*y+x*h,m=m*y+M*h,_=_*y+b*h,v=v*y+C*h}else{p=p*y+x*h,m=m*y+M*h,_=_*y+b*h,v=v*y+C*h;const D=1/Math.sqrt(p*p+m*m+_*_+v*v);p*=D,m*=D,_*=D,v*=D}}t[i]=p,t[i+1]=m,t[i+2]=_,t[i+3]=v}static multiplyQuaternionsFlat(t,i,s,l,f,d){const h=s[l],p=s[l+1],m=s[l+2],_=s[l+3],v=f[d],x=f[d+1],M=f[d+2],b=f[d+3];return t[i]=h*b+_*v+p*M-m*x,t[i+1]=p*b+_*x+m*v-h*M,t[i+2]=m*b+_*M+h*x-p*v,t[i+3]=_*b-h*v-p*x-m*M,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,f=t._z,d=t._order,h=Math.cos,p=Math.sin,m=h(s/2),_=h(l/2),v=h(f/2),x=p(s/2),M=p(l/2),b=p(f/2);switch(d){case"XYZ":this._x=x*_*v+m*M*b,this._y=m*M*v-x*_*b,this._z=m*_*b+x*M*v,this._w=m*_*v-x*M*b;break;case"YXZ":this._x=x*_*v+m*M*b,this._y=m*M*v-x*_*b,this._z=m*_*b-x*M*v,this._w=m*_*v+x*M*b;break;case"ZXY":this._x=x*_*v-m*M*b,this._y=m*M*v+x*_*b,this._z=m*_*b+x*M*v,this._w=m*_*v-x*M*b;break;case"ZYX":this._x=x*_*v-m*M*b,this._y=m*M*v+x*_*b,this._z=m*_*b-x*M*v,this._w=m*_*v+x*M*b;break;case"YZX":this._x=x*_*v+m*M*b,this._y=m*M*v+x*_*b,this._z=m*_*b-x*M*v,this._w=m*_*v-x*M*b;break;case"XZY":this._x=x*_*v-m*M*b,this._y=m*M*v-x*_*b,this._z=m*_*b+x*M*v,this._w=m*_*v+x*M*b;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],f=i[8],d=i[1],h=i[5],p=i[9],m=i[2],_=i[6],v=i[10],x=s+h+v;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(_-p)*M,this._y=(f-m)*M,this._z=(d-l)*M}else if(s>h&&s>v){const M=2*Math.sqrt(1+s-h-v);this._w=(_-p)/M,this._x=.25*M,this._y=(l+d)/M,this._z=(f+m)/M}else if(h>v){const M=2*Math.sqrt(1+h-s-v);this._w=(f-m)/M,this._x=(l+d)/M,this._y=.25*M,this._z=(p+_)/M}else{const M=2*Math.sqrt(1+v-s-h);this._w=(d-l)/M,this._x=(f+m)/M,this._y=(p+_)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(bt(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,f=t._z,d=t._w,h=i._x,p=i._y,m=i._z,_=i._w;return this._x=s*_+d*h+l*m-f*p,this._y=l*_+d*p+f*h-s*m,this._z=f*_+d*m+s*p-l*h,this._w=d*_-s*h-l*p-f*m,this._onChangeCallback(),this}slerp(t,i){let s=t._x,l=t._y,f=t._z,d=t._w,h=this.dot(t);h<0&&(s=-s,l=-l,f=-f,d=-d,h=-h);let p=1-i;if(h<.9995){const m=Math.acos(h),_=Math.sin(m);p=Math.sin(p*m)/_,i=Math.sin(i*m)/_,this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+f*i,this._w=this._w*p+d*i,this._onChangeCallback()}else this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+f*i,this._w=this._w*p+d*i,this.normalize();return this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),f*Math.sin(i),f*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const em=class em{constructor(t=0,i=0,s=0){this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(E_.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(E_.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,f=t.elements;return this.x=f[0]*i+f[3]*s+f[6]*l,this.y=f[1]*i+f[4]*s+f[7]*l,this.z=f[2]*i+f[5]*s+f[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,f=t.elements,d=1/(f[3]*i+f[7]*s+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*l+f[12])*d,this.y=(f[1]*i+f[5]*s+f[9]*l+f[13])*d,this.z=(f[2]*i+f[6]*s+f[10]*l+f[14])*d,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,f=t.x,d=t.y,h=t.z,p=t.w,m=2*(d*l-h*s),_=2*(h*i-f*l),v=2*(f*s-d*i);return this.x=i+p*m+d*v-h*_,this.y=s+p*_+h*m-f*v,this.z=l+p*v+f*_-d*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,f=t.elements;return this.x=f[0]*i+f[4]*s+f[8]*l,this.y=f[1]*i+f[5]*s+f[9]*l,this.z=f[2]*i+f[6]*s+f[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=bt(this.x,t.x,i.x),this.y=bt(this.y,t.y,i.y),this.z=bt(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=bt(this.x,t,i),this.y=bt(this.y,t,i),this.z=bt(this.z,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(bt(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,f=t.z,d=i.x,h=i.y,p=i.z;return this.x=l*p-f*h,this.y=f*d-s*p,this.z=s*h-l*d,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Eh.copy(this).projectOnVector(t),this.sub(Eh)}reflect(t){return this.sub(Eh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(bt(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};em.prototype.isVector3=!0;let oe=em;const Eh=new oe,E_=new ho,tm=class tm{constructor(t,i,s,l,f,d,h,p,m){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,f,d,h,p,m)}set(t,i,s,l,f,d,h,p,m){const _=this.elements;return _[0]=t,_[1]=l,_[2]=h,_[3]=i,_[4]=f,_[5]=p,_[6]=s,_[7]=d,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,f=this.elements,d=s[0],h=s[3],p=s[6],m=s[1],_=s[4],v=s[7],x=s[2],M=s[5],b=s[8],C=l[0],S=l[3],y=l[6],D=l[1],I=l[4],U=l[7],z=l[2],O=l[5],E=l[8];return f[0]=d*C+h*D+p*z,f[3]=d*S+h*I+p*O,f[6]=d*y+h*U+p*E,f[1]=m*C+_*D+v*z,f[4]=m*S+_*I+v*O,f[7]=m*y+_*U+v*E,f[2]=x*C+M*D+b*z,f[5]=x*S+M*I+b*O,f[8]=x*y+M*U+b*E,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],f=t[3],d=t[4],h=t[5],p=t[6],m=t[7],_=t[8];return i*d*_-i*h*m-s*f*_+s*h*p+l*f*m-l*d*p}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],f=t[3],d=t[4],h=t[5],p=t[6],m=t[7],_=t[8],v=_*d-h*m,x=h*p-_*f,M=m*f-d*p,b=i*v+s*x+l*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/b;return t[0]=v*C,t[1]=(l*m-_*s)*C,t[2]=(h*s-l*d)*C,t[3]=x*C,t[4]=(_*i-l*p)*C,t[5]=(l*f-h*i)*C,t[6]=M*C,t[7]=(s*p-m*i)*C,t[8]=(d*i-s*f)*C,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,f,d,h){const p=Math.cos(f),m=Math.sin(f);return this.set(s*p,s*m,-s*(p*d+m*h)+d+t,-l*m,l*p,-l*(-m*d+p*h)+h+i,0,0,1),this}scale(t,i){return Rc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bh.makeScale(t,i)),this}rotate(t){return Rc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bh.makeRotation(-t)),this}translate(t,i){return Rc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bh.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}};tm.prototype.isMatrix3=!0;let ht=tm;const bh=new ht,b_=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),T_=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nb(){const o={enabled:!0,workingColorSpace:Dc,spaces:{},convert:function(l,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===Zt&&(l.r=Oa(l.r),l.g=Oa(l.g),l.b=Oa(l.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[f].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Zt&&(l.r=so(l.r),l.g=so(l.g),l.b=so(l.b))),l},workingToColorSpace:function(l,f){return this.convert(l,this.workingColorSpace,f)},colorSpaceToWorking:function(l,f){return this.convert(l,f,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===_r?Uc:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,f=this.workingColorSpace){return l.fromArray(this.spaces[f].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,f,d){return l.copy(this.spaces[d].fromXYZ).multiply(this.spaces[f].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Dc]:{primaries:t,whitePoint:s,transfer:Uc,toXYZ:b_,fromXYZ:T_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ci},outputColorSpaceConfig:{drawingBufferColorSpace:Ci}},[Ci]:{primaries:t,whitePoint:s,transfer:Zt,toXYZ:b_,fromXYZ:T_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ci}}}),o}const Ut=Nb();function Oa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function so(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let qs;class Db{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{qs===void 0&&(qs=Oc("canvas")),qs.width=t.width,qs.height=t.height;const l=qs.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),s=qs}return s.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Oc("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),f=l.data;for(let d=0;d<f.length;d++)f[d]=Oa(f[d]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Oa(i[s]/255)*255):i[s]=Oa(i[s]);return{data:i,width:t.width,height:t.height}}else return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ub=0;class Yp{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ub++}),this.uuid=fo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?t.set(i.displayWidth,i.displayHeight,0):i!==null?t.set(i.width||0,i.height||0,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?f.push(Th(l[d].image)):f.push(Th(l[d]))}else f=Th(l);s.url=f}return i||(t.images[this.uuid]=s),s}}function Th(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Db.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(ut("Texture: Unable to serialize Texture."),{})}let Lb=0;const Ah=new oe;class Yn extends ts{constructor(t=Yn.DEFAULT_IMAGE,i=Yn.DEFAULT_MAPPING,s=Ua,l=Ua,f=ni,d=xr,h=sa,p=wi,m=Yn.DEFAULT_ANISOTROPY,_=_r){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lb++}),this.uuid=fo(),this.name="",this.source=new Yp(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=f,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=p,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const s=t[i];if(s===void 0){ut(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ut(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cx)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case np:t.x=t.x-Math.floor(t.x);break;case Ua:t.x=t.x<0?0:1;break;case ip:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case np:t.y=t.y-Math.floor(t.y);break;case Ua:t.y=t.y<0?0:1;break;case ip:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=Cx;Yn.DEFAULT_ANISOTROPY=1;const nm=class nm{constructor(t=0,i=0,s=0,l=1){this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,f=this.w,d=t.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*f,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*f,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*f,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*f,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,f;const p=t.elements,m=p[0],_=p[4],v=p[8],x=p[1],M=p[5],b=p[9],C=p[2],S=p[6],y=p[10];if(Math.abs(_-x)<.01&&Math.abs(v-C)<.01&&Math.abs(b-S)<.01){if(Math.abs(_+x)<.1&&Math.abs(v+C)<.1&&Math.abs(b+S)<.1&&Math.abs(m+M+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const I=(m+1)/2,U=(M+1)/2,z=(y+1)/2,O=(_+x)/4,E=(v+C)/4,N=(b+S)/4;return I>U&&I>z?I<.01?(s=0,l=.707106781,f=.707106781):(s=Math.sqrt(I),l=O/s,f=E/s):U>z?U<.01?(s=.707106781,l=0,f=.707106781):(l=Math.sqrt(U),s=O/l,f=N/l):z<.01?(s=.707106781,l=.707106781,f=0):(f=Math.sqrt(z),s=E/f,l=N/f),this.set(s,l,f,i),this}let D=Math.sqrt((S-b)*(S-b)+(v-C)*(v-C)+(x-_)*(x-_));return Math.abs(D)<.001&&(D=1),this.x=(S-b)/D,this.y=(v-C)/D,this.z=(x-_)/D,this.w=Math.acos((m+M+y-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=bt(this.x,t.x,i.x),this.y=bt(this.y,t.y,i.y),this.z=bt(this.z,t.z,i.z),this.w=bt(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=bt(this.x,t,i),this.y=bt(this.y,t,i),this.z=bt(this.z,t,i),this.w=bt(this.w,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(bt(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};nm.prototype.isVector4=!0;let mn=nm;class Ob extends ts{constructor(t=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=s.depth,this.scissor=new mn(0,0,t,i),this.scissorTest=!1,this.viewport=new mn(0,0,t,i),this.textures=[];const l=s.count;for(let f=0;f<l;f++)this.textures[f]=new Yn({width:t,height:i,depth:s.depth}),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(t={}){const i={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new Yp(l)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const i=t.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class oa extends Ob{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class Xx extends Yn{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Ua,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pb extends Yn{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Ua,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Bc=class Bc{constructor(t,i,s,l,f,d,h,p,m,_,v,x,M,b,C,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,f,d,h,p,m,_,v,x,M,b,C,S)}set(t,i,s,l,f,d,h,p,m,_,v,x,M,b,C,S){const y=this.elements;return y[0]=t,y[4]=i,y[8]=s,y[12]=l,y[1]=f,y[5]=d,y[9]=h,y[13]=p,y[2]=m,y[6]=_,y[10]=v,y[14]=x,y[3]=M,y[7]=b,y[11]=C,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bc().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const i=this.elements,s=t.elements,l=1/Ys.setFromMatrixColumn(t,0).length(),f=1/Ys.setFromMatrixColumn(t,1).length(),d=1/Ys.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,f=t.z,d=Math.cos(s),h=Math.sin(s),p=Math.cos(l),m=Math.sin(l),_=Math.cos(f),v=Math.sin(f);if(t.order==="XYZ"){const x=d*_,M=d*v,b=h*_,C=h*v;i[0]=p*_,i[4]=-p*v,i[8]=m,i[1]=M+b*m,i[5]=x-C*m,i[9]=-h*p,i[2]=C-x*m,i[6]=b+M*m,i[10]=d*p}else if(t.order==="YXZ"){const x=p*_,M=p*v,b=m*_,C=m*v;i[0]=x+C*h,i[4]=b*h-M,i[8]=d*m,i[1]=d*v,i[5]=d*_,i[9]=-h,i[2]=M*h-b,i[6]=C+x*h,i[10]=d*p}else if(t.order==="ZXY"){const x=p*_,M=p*v,b=m*_,C=m*v;i[0]=x-C*h,i[4]=-d*v,i[8]=b+M*h,i[1]=M+b*h,i[5]=d*_,i[9]=C-x*h,i[2]=-d*m,i[6]=h,i[10]=d*p}else if(t.order==="ZYX"){const x=d*_,M=d*v,b=h*_,C=h*v;i[0]=p*_,i[4]=b*m-M,i[8]=x*m+C,i[1]=p*v,i[5]=C*m+x,i[9]=M*m-b,i[2]=-m,i[6]=h*p,i[10]=d*p}else if(t.order==="YZX"){const x=d*p,M=d*m,b=h*p,C=h*m;i[0]=p*_,i[4]=C-x*v,i[8]=b*v+M,i[1]=v,i[5]=d*_,i[9]=-h*_,i[2]=-m*_,i[6]=M*v+b,i[10]=x-C*v}else if(t.order==="XZY"){const x=d*p,M=d*m,b=h*p,C=h*m;i[0]=p*_,i[4]=-v,i[8]=m*_,i[1]=x*v+C,i[5]=d*_,i[9]=M*v-b,i[2]=b*v-M,i[6]=h*_,i[10]=C*v+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ib,t,zb)}lookAt(t,i,s){const l=this.elements;return hi.subVectors(t,i),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),fr.crossVectors(s,hi),fr.lengthSq()===0&&(Math.abs(s.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),fr.crossVectors(s,hi)),fr.normalize(),Qu.crossVectors(hi,fr),l[0]=fr.x,l[4]=Qu.x,l[8]=hi.x,l[1]=fr.y,l[5]=Qu.y,l[9]=hi.y,l[2]=fr.z,l[6]=Qu.z,l[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,f=this.elements,d=s[0],h=s[4],p=s[8],m=s[12],_=s[1],v=s[5],x=s[9],M=s[13],b=s[2],C=s[6],S=s[10],y=s[14],D=s[3],I=s[7],U=s[11],z=s[15],O=l[0],E=l[4],N=l[8],Z=l[12],B=l[1],q=l[5],J=l[9],ce=l[13],G=l[2],ee=l[6],Y=l[10],V=l[14],ue=l[3],ne=l[7],de=l[11],ye=l[15];return f[0]=d*O+h*B+p*G+m*ue,f[4]=d*E+h*q+p*ee+m*ne,f[8]=d*N+h*J+p*Y+m*de,f[12]=d*Z+h*ce+p*V+m*ye,f[1]=_*O+v*B+x*G+M*ue,f[5]=_*E+v*q+x*ee+M*ne,f[9]=_*N+v*J+x*Y+M*de,f[13]=_*Z+v*ce+x*V+M*ye,f[2]=b*O+C*B+S*G+y*ue,f[6]=b*E+C*q+S*ee+y*ne,f[10]=b*N+C*J+S*Y+y*de,f[14]=b*Z+C*ce+S*V+y*ye,f[3]=D*O+I*B+U*G+z*ue,f[7]=D*E+I*q+U*ee+z*ne,f[11]=D*N+I*J+U*Y+z*de,f[15]=D*Z+I*ce+U*V+z*ye,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],f=t[12],d=t[1],h=t[5],p=t[9],m=t[13],_=t[2],v=t[6],x=t[10],M=t[14],b=t[3],C=t[7],S=t[11],y=t[15],D=p*M-m*x,I=h*M-m*v,U=h*x-p*v,z=d*M-m*_,O=d*x-p*_,E=d*v-h*_;return i*(C*D-S*I+y*U)-s*(b*D-S*z+y*O)+l*(b*I-C*z+y*E)-f*(b*U-C*O+S*E)}determinantAffine(){const t=this.elements,i=t[0],s=t[4],l=t[8],f=t[1],d=t[5],h=t[9],p=t[2],m=t[6],_=t[10];return i*(d*_-h*m)-s*(f*_-h*p)+l*(f*m-d*p)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],f=t[3],d=t[4],h=t[5],p=t[6],m=t[7],_=t[8],v=t[9],x=t[10],M=t[11],b=t[12],C=t[13],S=t[14],y=t[15],D=i*h-s*d,I=i*p-l*d,U=i*m-f*d,z=s*p-l*h,O=s*m-f*h,E=l*m-f*p,N=_*C-v*b,Z=_*S-x*b,B=_*y-M*b,q=v*S-x*C,J=v*y-M*C,ce=x*y-M*S,G=D*ce-I*J+U*q+z*B-O*Z+E*N;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const ee=1/G;return t[0]=(h*ce-p*J+m*q)*ee,t[1]=(l*J-s*ce-f*q)*ee,t[2]=(C*E-S*O+y*z)*ee,t[3]=(x*O-v*E-M*z)*ee,t[4]=(p*B-d*ce-m*Z)*ee,t[5]=(i*ce-l*B+f*Z)*ee,t[6]=(S*U-b*E-y*I)*ee,t[7]=(_*E-x*U+M*I)*ee,t[8]=(d*J-h*B+m*N)*ee,t[9]=(s*B-i*J-f*N)*ee,t[10]=(b*O-C*U+y*D)*ee,t[11]=(v*U-_*O-M*D)*ee,t[12]=(h*Z-d*q-p*N)*ee,t[13]=(i*q-s*Z+l*N)*ee,t[14]=(C*I-b*z-S*D)*ee,t[15]=(_*z-v*I+x*D)*ee,this}scale(t){const i=this.elements,s=t.x,l=t.y,f=t.z;return i[0]*=s,i[4]*=l,i[8]*=f,i[1]*=s,i[5]*=l,i[9]*=f,i[2]*=s,i[6]*=l,i[10]*=f,i[3]*=s,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),f=1-s,d=t.x,h=t.y,p=t.z,m=f*d,_=f*h;return this.set(m*d+s,m*h-l*p,m*p+l*h,0,m*h+l*p,_*h+s,_*p-l*d,0,m*p-l*h,_*p+l*d,f*p*p+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,f,d){return this.set(1,s,f,0,t,1,d,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,f=i._x,d=i._y,h=i._z,p=i._w,m=f+f,_=d+d,v=h+h,x=f*m,M=f*_,b=f*v,C=d*_,S=d*v,y=h*v,D=p*m,I=p*_,U=p*v,z=s.x,O=s.y,E=s.z;return l[0]=(1-(C+y))*z,l[1]=(M+U)*z,l[2]=(b-I)*z,l[3]=0,l[4]=(M-U)*O,l[5]=(1-(x+y))*O,l[6]=(S+D)*O,l[7]=0,l[8]=(b+I)*E,l[9]=(S-D)*E,l[10]=(1-(x+C))*E,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;t.x=l[12],t.y=l[13],t.z=l[14];const f=this.determinantAffine();if(f===0)return s.set(1,1,1),i.identity(),this;let d=Ys.set(l[0],l[1],l[2]).length();const h=Ys.set(l[4],l[5],l[6]).length(),p=Ys.set(l[8],l[9],l[10]).length();f<0&&(d=-d),Bi.copy(this);const m=1/d,_=1/h,v=1/p;return Bi.elements[0]*=m,Bi.elements[1]*=m,Bi.elements[2]*=m,Bi.elements[4]*=_,Bi.elements[5]*=_,Bi.elements[6]*=_,Bi.elements[8]*=v,Bi.elements[9]*=v,Bi.elements[10]*=v,i.setFromRotationMatrix(Bi),s.x=d,s.y=h,s.z=p,this}makePerspective(t,i,s,l,f,d,h=ki,p=!1){const m=this.elements,_=2*f/(i-t),v=2*f/(s-l),x=(i+t)/(i-t),M=(s+l)/(s-l);let b,C;if(p)b=f/(d-f),C=d*f/(d-f);else if(h===ki)b=-(d+f)/(d-f),C=-2*d*f/(d-f);else if(h===Lc)b=-d/(d-f),C=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=_,m[4]=0,m[8]=x,m[12]=0,m[1]=0,m[5]=v,m[9]=M,m[13]=0,m[2]=0,m[6]=0,m[10]=b,m[14]=C,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(t,i,s,l,f,d,h=ki,p=!1){const m=this.elements,_=2/(i-t),v=2/(s-l),x=-(i+t)/(i-t),M=-(s+l)/(s-l);let b,C;if(p)b=1/(d-f),C=d/(d-f);else if(h===ki)b=-2/(d-f),C=-(d+f)/(d-f);else if(h===Lc)b=-1/(d-f),C=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=_,m[4]=0,m[8]=0,m[12]=x,m[1]=0,m[5]=v,m[9]=0,m[13]=M,m[2]=0,m[6]=0,m[10]=b,m[14]=C,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}};Bc.prototype.isMatrix4=!0;let sn=Bc;const Ys=new oe,Bi=new sn,Ib=new oe(0,0,0),zb=new oe(1,1,1),fr=new oe,Qu=new oe,hi=new oe,A_=new sn,R_=new ho;class $r{constructor(t=0,i=0,s=0,l=$r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,f=l[0],d=l[4],h=l[8],p=l[1],m=l[5],_=l[9],v=l[2],x=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(bt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-_,M),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(x,m),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-v,f),this._z=0);break;case"ZXY":this._x=Math.asin(bt(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-v,M),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-bt(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(bt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-v,f)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-bt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(x,m),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-_,M),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return A_.makeRotationFromQuaternion(t),this.setFromRotationMatrix(A_,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return R_.setFromEuler(this),this.setFromQuaternion(R_,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$r.DEFAULT_ORDER="XYZ";class kx{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Fb=0;const C_=new oe,Zs=new ho,Aa=new sn,Ju=new oe,fl=new oe,Bb=new oe,Hb=new ho,w_=new oe(1,0,0),N_=new oe(0,1,0),D_=new oe(0,0,1),U_={type:"added"},Gb={type:"removed"},js={type:"childadded",child:null},Rh={type:"childremoved",child:null};class Zn extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fb++}),this.uuid=fo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Zn.DEFAULT_UP.clone();const t=new oe,i=new $r,s=new ho,l=new oe(1,1,1);function f(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new sn},normalMatrix:{value:new ht}}),this.matrix=new sn,this.matrixWorld=new sn,this.matrixAutoUpdate=Zn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Zs.setFromAxisAngle(t,i),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(t,i){return Zs.setFromAxisAngle(t,i),this.quaternion.premultiply(Zs),this}rotateX(t){return this.rotateOnAxis(w_,t)}rotateY(t){return this.rotateOnAxis(N_,t)}rotateZ(t){return this.rotateOnAxis(D_,t)}translateOnAxis(t,i){return C_.copy(t).applyQuaternion(this.quaternion),this.position.add(C_.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(w_,t)}translateY(t){return this.translateOnAxis(N_,t)}translateZ(t){return this.translateOnAxis(D_,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Aa.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?Ju.copy(t):Ju.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),fl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Aa.lookAt(fl,Ju,this.up):Aa.lookAt(Ju,fl,this.up),this.quaternion.setFromRotationMatrix(Aa),l&&(Aa.extractRotation(l.matrixWorld),Zs.setFromRotationMatrix(Aa),this.quaternion.premultiply(Zs.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(U_),js.child=t,this.dispatchEvent(js),js.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Gb),Rh.child=t,this.dispatchEvent(Rh),Rh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Aa.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Aa.multiply(t.parent.matrixWorld)),t.applyMatrix4(Aa),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(U_),js.child=t,this.dispatchEvent(js),js.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(t,i);if(d!==void 0)return d}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let f=0,d=l.length;f<d;f++)l[f].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fl,t,Bb),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fl,Hb,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const i=t.x,s=t.y,l=t.z,f=this.matrix.elements;f[12]+=i-f[0]*i-f[4]*s-f[8]*l,f[13]+=s-f[1]*i-f[5]*s-f[9]*l,f[14]+=l-f[2]*i-f[6]*s-f[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i,s=!1){const l=this.parent;if(t===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const f=this.children;for(let d=0,h=f.length;d<h;d++)f[d].updateWorldMatrix(!1,!0,s)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(h=>({...h})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function f(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let m=0,_=p.length;m<_;m++){const v=p[m];f(t.shapes,v)}else f(t.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,m=this.material.length;p<m;p++)h.push(f(t.materials,this.material[p]));l.material=h}else l.material=f(t.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];l.animations.push(f(t.animations,p))}}if(i){const h=d(t.geometries),p=d(t.materials),m=d(t.textures),_=d(t.images),v=d(t.shapes),x=d(t.skeletons),M=d(t.animations),b=d(t.nodes);h.length>0&&(s.geometries=h),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),_.length>0&&(s.images=_),v.length>0&&(s.shapes=v),x.length>0&&(s.skeletons=x),M.length>0&&(s.animations=M),b.length>0&&(s.nodes=b)}return s.object=l,s;function d(h){const p=[];for(const m in h){const _=h[m];delete _.metadata,p.push(_)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Zn.DEFAULT_UP=new oe(0,1,0);Zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Kr extends Zn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vb={type:"move"};class Ch{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new oe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new oe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new oe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new oe,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,f=null,d=null;const h=this._targetRay,p=this._grip,m=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(m&&t.hand){d=!0;for(const C of t.hand.values()){const S=i.getJointPose(C,s),y=this._getHandJoint(m,C);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const _=m.joints["index-finger-tip"],v=m.joints["thumb-tip"],x=_.position.distanceTo(v.position),M=.02,b=.005;m.inputState.pinching&&x>M+b?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&x<=M-b&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(f=i.getPose(t.gripSpace,s),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:t,target:this})));h!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&f!==null&&(l=f),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(Vb)))}return h!==null&&(h.visible=l!==null),p!==null&&(p.visible=f!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new Kr;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}const Wx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dr={h:0,s:0,l:0},$u={h:0,s:0,l:0};function wh(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class Rt{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=Ci){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ut.colorSpaceToWorking(this,i),this}setRGB(t,i,s,l=Ut.workingColorSpace){return this.r=t,this.g=i,this.b=s,Ut.colorSpaceToWorking(this,l),this}setHSL(t,i,s,l=Ut.workingColorSpace){if(t=Wp(t,1),i=bt(i,0,1),s=bt(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,d=2*s-f;this.r=wh(d,f,t+1/3),this.g=wh(d,f,t),this.b=wh(d,f,t-1/3)}return Ut.colorSpaceToWorking(this,l),this}setStyle(t,i=Ci){function s(f){f!==void 0&&parseFloat(f)<1&&ut("Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let f;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(100,parseFloat(f[1]))/100,Math.min(100,parseFloat(f[2]))/100,Math.min(100,parseFloat(f[3]))/100,i);break;case"hsl":case"hsla":if(f=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:ut("Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const f=l[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(f,16),i);ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=Ci){const s=Wx[t.toLowerCase()];return s!==void 0?this.setHex(s,i):ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oa(t.r),this.g=Oa(t.g),this.b=Oa(t.b),this}copyLinearToSRGB(t){return this.r=so(t.r),this.g=so(t.g),this.b=so(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ci){return Ut.workingToColorSpace(Gn.copy(this),t),Math.round(bt(Gn.r*255,0,255))*65536+Math.round(bt(Gn.g*255,0,255))*256+Math.round(bt(Gn.b*255,0,255))}getHexString(t=Ci){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Ut.workingColorSpace){Ut.workingToColorSpace(Gn.copy(this),i);const s=Gn.r,l=Gn.g,f=Gn.b,d=Math.max(s,l,f),h=Math.min(s,l,f);let p,m;const _=(h+d)/2;if(h===d)p=0,m=0;else{const v=d-h;switch(m=_<=.5?v/(d+h):v/(2-d-h),d){case s:p=(l-f)/v+(l<f?6:0);break;case l:p=(f-s)/v+2;break;case f:p=(s-l)/v+4;break}p/=6}return t.h=p,t.s=m,t.l=_,t}getRGB(t,i=Ut.workingColorSpace){return Ut.workingToColorSpace(Gn.copy(this),i),t.r=Gn.r,t.g=Gn.g,t.b=Gn.b,t}getStyle(t=Ci){Ut.workingToColorSpace(Gn.copy(this),t);const i=Gn.r,s=Gn.g,l=Gn.b;return t!==Ci?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(dr),this.setHSL(dr.h+t,dr.s+i,dr.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(dr),t.getHSL($u);const s=Sl(dr.h,$u.h,i),l=Sl(dr.s,$u.s,i),f=Sl(dr.l,$u.l,i);return this.setHSL(s,l,f),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,f=t.elements;return this.r=f[0]*i+f[3]*s+f[6]*l,this.g=f[1]*i+f[4]*s+f[7]*l,this.b=f[2]*i+f[5]*s+f[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gn=new Rt;Rt.NAMES=Wx;class Xb extends Zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $r,this.environmentIntensity=1,this.environmentRotation=new $r,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Hi=new oe,Ra=new oe,Nh=new oe,Ca=new oe,Ks=new oe,Qs=new oe,L_=new oe,Dh=new oe,Uh=new oe,Lh=new oe,Oh=new mn,Ph=new mn,Ih=new mn;class Xi{constructor(t=new oe,i=new oe,s=new oe){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),Hi.subVectors(t,i),l.cross(Hi);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(t,i,s,l,f){Hi.subVectors(l,i),Ra.subVectors(s,i),Nh.subVectors(t,i);const d=Hi.dot(Hi),h=Hi.dot(Ra),p=Hi.dot(Nh),m=Ra.dot(Ra),_=Ra.dot(Nh),v=d*m-h*h;if(v===0)return f.set(0,0,0),null;const x=1/v,M=(m*p-h*_)*x,b=(d*_-h*p)*x;return f.set(1-M-b,b,M)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,Ca)===null?!1:Ca.x>=0&&Ca.y>=0&&Ca.x+Ca.y<=1}static getInterpolation(t,i,s,l,f,d,h,p){return this.getBarycoord(t,i,s,l,Ca)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,Ca.x),p.addScaledVector(d,Ca.y),p.addScaledVector(h,Ca.z),p)}static getInterpolatedAttribute(t,i,s,l,f,d){return Oh.setScalar(0),Ph.setScalar(0),Ih.setScalar(0),Oh.fromBufferAttribute(t,i),Ph.fromBufferAttribute(t,s),Ih.fromBufferAttribute(t,l),d.setScalar(0),d.addScaledVector(Oh,f.x),d.addScaledVector(Ph,f.y),d.addScaledVector(Ih,f.z),d}static isFrontFacing(t,i,s,l){return Hi.subVectors(s,i),Ra.subVectors(t,i),Hi.cross(Ra).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hi.subVectors(this.c,this.b),Ra.subVectors(this.a,this.b),Hi.cross(Ra).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Xi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Xi.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,f){return Xi.getInterpolation(t,this.a,this.b,this.c,i,s,l,f)}containsPoint(t){return Xi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Xi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,f=this.c;let d,h;Ks.subVectors(l,s),Qs.subVectors(f,s),Dh.subVectors(t,s);const p=Ks.dot(Dh),m=Qs.dot(Dh);if(p<=0&&m<=0)return i.copy(s);Uh.subVectors(t,l);const _=Ks.dot(Uh),v=Qs.dot(Uh);if(_>=0&&v<=_)return i.copy(l);const x=p*v-_*m;if(x<=0&&p>=0&&_<=0&&p-_>0)return d=p/(p-_),i.copy(s).addScaledVector(Ks,d);Lh.subVectors(t,f);const M=Ks.dot(Lh),b=Qs.dot(Lh);if(b>=0&&M<=b)return i.copy(f);const C=M*m-p*b;if(C<=0&&m>=0&&b<=0)return h=m/(m-b),i.copy(s).addScaledVector(Qs,h);const S=_*b-M*v;if(S<=0&&v-_>=0&&M-b>=0)return L_.subVectors(f,l),h=(v-_)/(v-_+(M-b)),i.copy(l).addScaledVector(L_,h);const y=1/(S+C+x);return d=C*y,h=x*y,i.copy(s).addScaledVector(Ks,d).addScaledVector(Qs,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Al{constructor(t=new oe(1/0,1/0,1/0),i=new oe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(Gi.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(Gi.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=Gi.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let d=0,h=f.count;d<h;d++)t.isMesh===!0?t.getVertexPosition(d,Gi):Gi.fromBufferAttribute(f,d),Gi.applyMatrix4(t.matrixWorld),this.expandByPoint(Gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ec.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),ec.copy(s.boundingBox)),ec.applyMatrix4(t.matrixWorld),this.union(ec)}const l=t.children;for(let f=0,d=l.length;f<d;f++)this.expandByObject(l[f],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gi),Gi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(dl),tc.subVectors(this.max,dl),Js.subVectors(t.a,dl),$s.subVectors(t.b,dl),eo.subVectors(t.c,dl),hr.subVectors($s,Js),pr.subVectors(eo,$s),Wr.subVectors(Js,eo);let i=[0,-hr.z,hr.y,0,-pr.z,pr.y,0,-Wr.z,Wr.y,hr.z,0,-hr.x,pr.z,0,-pr.x,Wr.z,0,-Wr.x,-hr.y,hr.x,0,-pr.y,pr.x,0,-Wr.y,Wr.x,0];return!zh(i,Js,$s,eo,tc)||(i=[1,0,0,0,1,0,0,0,1],!zh(i,Js,$s,eo,tc))?!1:(nc.crossVectors(hr,pr),i=[nc.x,nc.y,nc.z],zh(i,Js,$s,eo,tc))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wa),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const wa=[new oe,new oe,new oe,new oe,new oe,new oe,new oe,new oe],Gi=new oe,ec=new Al,Js=new oe,$s=new oe,eo=new oe,hr=new oe,pr=new oe,Wr=new oe,dl=new oe,tc=new oe,nc=new oe,qr=new oe;function zh(o,t,i,s,l){for(let f=0,d=o.length-3;f<=d;f+=3){qr.fromArray(o,f);const h=l.x*Math.abs(qr.x)+l.y*Math.abs(qr.y)+l.z*Math.abs(qr.z),p=t.dot(qr),m=i.dot(qr),_=s.dot(qr);if(Math.max(-Math.max(p,m,_),Math.min(p,m,_))>h)return!1}return!0}const yn=new oe,ic=new zt;let kb=0;class la extends ts{constructor(t,i,s=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kb++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=ub,this.updateRanges=[],this.gpuType=ra,this.version=0,this._normalizationScale=t!==void 0?qp(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)ic.fromBufferAttribute(this,i),ic.applyMatrix3(t),this.setXY(i,ic.x,ic.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)yn.fromBufferAttribute(this,i),yn.applyMatrix3(t),this.setXYZ(i,yn.x,yn.y,yn.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)yn.fromBufferAttribute(this,i),yn.applyMatrix4(t),this.setXYZ(i,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)yn.fromBufferAttribute(this,i),yn.applyNormalMatrix(t),this.setXYZ(i,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)yn.fromBufferAttribute(this,i),yn.transformDirection(t),this.setXYZ(i,yn.x,yn.y,yn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(t,i,s){return this.normalized&&(s=this._normalize(s)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,f){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),f=this._normalize(f)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=f,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):Gx(t,this.array)}_normalize(t){const i=this._normalizationScale;return i!==void 0?Math.round(t*i):Vx(t,this.array)}}class qx extends la{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class Yx extends la{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class mi extends la{constructor(t,i,s){super(new Float32Array(t),i,s)}}const Wb=new Al,hl=new oe,Fh=new oe;class Rl{constructor(t=new oe,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):Wb.setFromPoints(t).getCenter(s);let l=0;for(let f=0,d=t.length;f<d;f++)l=Math.max(l,s.distanceToSquared(t[f]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hl.subVectors(t,this.center);const i=hl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(hl,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hl.copy(t.center).add(Fh)),this.expandByPoint(hl.copy(t.center).sub(Fh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let qb=0;const Ri=new sn,Bh=new Zn,to=new oe,pi=new Al,pl=new Al,Nn=new oe;class Ni extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qb++}),this.uuid=fo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cb(t)?Yx:qx)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new ht().getNormalMatrix(t);s.applyNormalMatrix(f),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ri.makeRotationFromQuaternion(t),this.applyMatrix4(Ri),this}rotateX(t){return Ri.makeRotationX(t),this.applyMatrix4(Ri),this}rotateY(t){return Ri.makeRotationY(t),this.applyMatrix4(Ri),this}rotateZ(t){return Ri.makeRotationZ(t),this.applyMatrix4(Ri),this}translate(t,i,s){return Ri.makeTranslation(t,i,s),this.applyMatrix4(Ri),this}scale(t,i,s){return Ri.makeScale(t,i,s),this.applyMatrix4(Ri),this}lookAt(t){return Bh.lookAt(t),Bh.updateMatrix(),this.applyMatrix4(Bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(to).negate(),this.translate(to.x,to.y,to.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,f=t.length;l<f;l++){const d=t[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new mi(s,3))}else{const s=Math.min(t.length,i.count);for(let l=0;l<s;l++){const f=t[l];i.setXYZ(l,f.x,f.y,f.z||0)}t.length>i.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Al);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new oe(-1/0,-1/0,-1/0),new oe(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const f=i[s];pi.setFromBufferAttribute(f),this.morphTargetsRelative?(Nn.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(Nn),Nn.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Nn)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rl);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new oe,1/0);return}if(t){const s=this.boundingSphere.center;if(pi.setFromBufferAttribute(t),i)for(let f=0,d=i.length;f<d;f++){const h=i[f];pl.setFromBufferAttribute(h),this.morphTargetsRelative?(Nn.addVectors(pi.min,pl.min),pi.expandByPoint(Nn),Nn.addVectors(pi.max,pl.max),pi.expandByPoint(Nn)):(pi.expandByPoint(pl.min),pi.expandByPoint(pl.max))}pi.getCenter(s);let l=0;for(let f=0,d=t.count;f<d;f++)Nn.fromBufferAttribute(t,f),l=Math.max(l,s.distanceToSquared(Nn));if(i)for(let f=0,d=i.length;f<d;f++){const h=i[f],p=this.morphTargetsRelative;for(let m=0,_=h.count;m<_;m++)Nn.fromBufferAttribute(h,m),p&&(to.fromBufferAttribute(t,m),Nn.add(to)),l=Math.max(l,s.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,f=i.uv;let d=this.getAttribute("tangent");(d===void 0||d.count!==s.count)&&(d=new la(new Float32Array(4*s.count),4),this.setAttribute("tangent",d));const h=[],p=[],m=new Uint8Array(s.count);for(let Z=0;Z<s.count;Z++)h[Z]=new oe,p[Z]=new oe;const _=new oe,v=new oe,x=new oe,M=new zt,b=new zt,C=new zt,S=new oe,y=new oe;function D(Z,B,q){m[Z]=m[B]=m[q]=1,_.fromBufferAttribute(s,Z),v.fromBufferAttribute(s,B),x.fromBufferAttribute(s,q),M.fromBufferAttribute(f,Z),b.fromBufferAttribute(f,B),C.fromBufferAttribute(f,q),v.sub(_),x.sub(_),b.sub(M),C.sub(M);const J=1/(b.x*C.y-C.x*b.y);isFinite(J)&&(S.copy(v).multiplyScalar(C.y).addScaledVector(x,-b.y).multiplyScalar(J),y.copy(x).multiplyScalar(b.x).addScaledVector(v,-C.x).multiplyScalar(J),h[Z].add(S),h[B].add(S),h[q].add(S),p[Z].add(y),p[B].add(y),p[q].add(y))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let Z=0,B=I.length;Z<B;++Z){const q=I[Z],J=q.start,ce=q.count;for(let G=J,ee=J+ce;G<ee;G+=3)D(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const U=new oe,z=new oe,O=new oe,E=new oe;function N(Z){O.fromBufferAttribute(l,Z),E.copy(O);const B=h[Z];U.copy(B),U.sub(O.multiplyScalar(O.dot(B))).normalize(),z.crossVectors(E,B);const J=z.dot(p[Z])<0?-1:1;d.setXYZW(Z,U.x,U.y,U.z,J)}for(let Z=0,B=s.count;Z<B;++Z)m[Z]&&N(Z);this._transformed=!0}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new la(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let x=0,M=s.count;x<M;x++)s.setXYZ(x,0,0,0);const l=new oe,f=new oe,d=new oe,h=new oe,p=new oe,m=new oe,_=new oe,v=new oe;if(t)for(let x=0,M=t.count;x<M;x+=3){const b=t.getX(x+0),C=t.getX(x+1),S=t.getX(x+2);l.fromBufferAttribute(i,b),f.fromBufferAttribute(i,C),d.fromBufferAttribute(i,S),_.subVectors(d,f),v.subVectors(l,f),_.cross(v),h.fromBufferAttribute(s,b),p.fromBufferAttribute(s,C),m.fromBufferAttribute(s,S),h.add(_),p.add(_),m.add(_),s.setXYZ(b,h.x,h.y,h.z),s.setXYZ(C,p.x,p.y,p.z),s.setXYZ(S,m.x,m.y,m.z)}else for(let x=0,M=i.count;x<M;x+=3)l.fromBufferAttribute(i,x+0),f.fromBufferAttribute(i,x+1),d.fromBufferAttribute(i,x+2),_.subVectors(d,f),v.subVectors(l,f),_.cross(v),s.setXYZ(x+0,_.x,_.y,_.z),s.setXYZ(x+1,_.x,_.y,_.z),s.setXYZ(x+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)Nn.fromBufferAttribute(t,i),Nn.normalize(),t.setXYZ(i,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function t(h,p){const m=h.array,_=h.itemSize,v=h.normalized,x=new m.constructor(p.length*_);let M=0,b=0;for(let C=0,S=p.length;C<S;C++){h.isInterleavedBufferAttribute?M=p[C]*h.data.stride+h.offset:M=p[C]*_;for(let y=0;y<_;y++)x[b++]=m[M++]}return new la(x,_,v)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Ni,s=this.index.array,l=this.attributes;for(const h in l){const p=l[h],m=t(p,s);i.setAttribute(h,m)}const f=this.morphAttributes;for(const h in f){const p=[],m=f[h];for(let _=0,v=m.length;_<v;_++){const x=m[_],M=t(x,s);p.push(M)}i.morphAttributes[h]=p}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,p=d.length;h<p;h++){const m=d[h];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];t.data.attributes[p]=m.toJSON(t.data)}const l={};let f=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],_=[];for(let v=0,x=m.length;v<x;v++){const M=m[v];_.push(M.toJSON(t.data))}_.length>0&&(l[p]=_,f=!0)}f&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(t.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere=h.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone());const l=t.attributes;for(const m in l){const _=l[m];this.setAttribute(m,_.clone(i))}const f=t.morphAttributes;for(const m in f){const _=[],v=f[m];for(let x=0,M=v.length;x<M;x++)_.push(v[x].clone(i));this.morphAttributes[m]=_}this.morphTargetsRelative=t.morphTargetsRelative;const d=t.groups;for(let m=0,_=d.length;m<_;m++){const v=d[m];this.addGroup(v.start,v.count,v.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hh=new oe,Yb=new oe,Zb=new ht;class vr{constructor(t=new oe(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=Hh.subVectors(s,i).cross(Yb.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i,s=!0){const l=t.delta(Hh),f=this.normal.dot(l);if(f===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const d=-(t.start.dot(this.normal)+this.constant)/f;return s===!0&&(d<0||d>1)?null:i.copy(t.start).addScaledVector(l,d)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||Zb.getNormalMatrix(t),l=this.coplanarPoint(Hh).applyMatrix4(t),f=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(f),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let jb=0;class po extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jb++}),this.uuid=fo(),this.name="",this.type="Material",this.blending=yr,this.side=Qr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_x,this.blendDst=xx,this.blendEquation=ao,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=yl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ib,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mh,this.stencilZFail=Mh,this.stencilZPass=Mh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){ut(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ut(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(f=>f.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(f){const d=[];for(const h in f){const p=f[h];delete p.metadata,d.push(p)}return d}if(i){const f=l(t.textures),d=l(t.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}fromJSON(t,i){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Rt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(s=>new vr().fromJSON(s))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=i[t.map]||null),t.matcap!==void 0&&(this.matcap=i[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=i[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=i[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=i[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let s=t.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new zt().fromArray(s)}return t.displacementMap!==void 0&&(this.displacementMap=i[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=i[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=i[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=i[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=i[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=i[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=i[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=i[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=i[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=i[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=i[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=i[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=i[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=i[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=i[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=i[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let f=0;f!==l;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Na=new oe,Gh=new oe,ac=new oe,rc=new oe;class Zp{constructor(t=new oe,i=new oe(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Na)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=Na.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(Na.copy(this.origin).addScaledVector(this.direction,i),Na.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){Gh.copy(t).add(i).multiplyScalar(.5),ac.copy(i).sub(t).normalize(),rc.copy(this.origin).sub(Gh);const f=t.distanceTo(i)*.5,d=-this.direction.dot(ac),h=rc.dot(this.direction),p=-rc.dot(ac),m=rc.lengthSq(),_=Math.abs(1-d*d);let v,x,M,b;if(_>0)if(v=d*p-h,x=d*h-p,b=f*_,v>=0)if(x>=-b)if(x<=b){const C=1/_;v*=C,x*=C,M=v*(v+d*x+2*h)+x*(d*v+x+2*p)+m}else x=f,v=Math.max(0,-(d*x+h)),M=-v*v+x*(x+2*p)+m;else x=-f,v=Math.max(0,-(d*x+h)),M=-v*v+x*(x+2*p)+m;else x<=-b?(v=Math.max(0,-(-d*f+h)),x=v>0?-f:Math.min(Math.max(-f,-p),f),M=-v*v+x*(x+2*p)+m):x<=b?(v=0,x=Math.min(Math.max(-f,-p),f),M=x*(x+2*p)+m):(v=Math.max(0,-(d*f+h)),x=v>0?f:Math.min(Math.max(-f,-p),f),M=-v*v+x*(x+2*p)+m);else x=d>0?-f:f,v=Math.max(0,-(d*x+h)),M=-v*v+x*(x+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,v),l&&l.copy(Gh).addScaledVector(ac,x),M}intersectSphere(t,i){if(t.radius<0)return null;Na.subVectors(t.center,this.origin);const s=Na.dot(this.direction),l=Na.dot(Na)-s*s,f=t.radius*t.radius;if(l>f)return null;const d=Math.sqrt(f-l),h=s-d,p=s+d;return p<0?null:h<0?this.at(p,i):this.at(h,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,f,d,h,p;const m=1/this.direction.x,_=1/this.direction.y,v=1/this.direction.z,x=this.origin;return m>=0?(s=(t.min.x-x.x)*m,l=(t.max.x-x.x)*m):(s=(t.max.x-x.x)*m,l=(t.min.x-x.x)*m),_>=0?(f=(t.min.y-x.y)*_,d=(t.max.y-x.y)*_):(f=(t.max.y-x.y)*_,d=(t.min.y-x.y)*_),s>d||f>l||((f>s||isNaN(s))&&(s=f),(d<l||isNaN(l))&&(l=d),v>=0?(h=(t.min.z-x.z)*v,p=(t.max.z-x.z)*v):(h=(t.max.z-x.z)*v,p=(t.min.z-x.z)*v),s>p||h>l)||((h>s||s!==s)&&(s=h),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,Na)!==null}intersectTriangle(t,i,s,l,f){const d=this.origin,h=this.direction,p=h.x,m=h.y,_=h.z,v=t.x-d.x,x=t.y-d.y,M=t.z-d.z,b=i.x-d.x,C=i.y-d.y,S=i.z-d.z,y=s.x-d.x,D=s.y-d.y,I=s.z-d.z,U=Math.abs(p),z=Math.abs(m),O=Math.abs(_);let E,N,Z,B,q,J,ce,G,ee,Y,V,ue;if(U>=z&&U>=O?(Z=p,J=v,ee=b,ue=y,p>=0?(E=m,N=_,B=x,q=M,ce=C,G=S,Y=D,V=I):(E=_,N=m,B=M,q=x,ce=S,G=C,Y=I,V=D)):z>=O?(Z=m,J=x,ee=C,ue=D,m>=0?(E=_,N=p,B=M,q=v,ce=S,G=b,Y=I,V=y):(E=p,N=_,B=v,q=M,ce=b,G=S,Y=y,V=I)):(Z=_,J=M,ee=S,ue=I,_>=0?(E=p,N=m,B=v,q=x,ce=b,G=C,Y=y,V=D):(E=m,N=p,B=x,q=v,ce=C,G=b,Y=D,V=y)),Z===0)return null;const ne=E/Z,de=N/Z,ye=1/Z,ze=B-ne*J,et=q-de*J,w=ce-ne*ee,$=G-de*ee,me=Y-ne*ue,Ee=V-de*ue,be=me*$-Ee*w,Pe=ze*Ee-et*me,tt=w*et-$*ze;if(l){if(be<0||Pe<0||tt<0)return null}else if((be<0||Pe<0||tt<0)&&(be>0||Pe>0||tt>0))return null;const Me=be+Pe+tt;if(Me===0)return null;const Ge=ye*(be*J+Pe*ee+tt*ue);return(Me>0?Ge<0:Ge>0)?null:this.at(Ge/Me,f)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Kb extends po{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $r,this.combine=Sx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const O_=new sn,Yr=new Zp,sc=new Rl,P_=new oe,oc=new oe,lc=new oe,uc=new oe,Vh=new oe,cc=new oe,I_=new oe,fc=new oe;class es extends Zn{constructor(t=new Ni,i=new Kb){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=l.length;f<d;f++){const h=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,f=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const h=this.morphTargetInfluences;if(f&&h){cc.set(0,0,0);for(let p=0,m=f.length;p<m;p++){const _=h[p],v=f[p];_!==0&&(Vh.fromBufferAttribute(v,t),d?cc.addScaledVector(Vh,_):cc.addScaledVector(Vh.sub(i),_))}i.add(cc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),sc.copy(s.boundingSphere),sc.applyMatrix4(f),Yr.copy(t.ray).recast(t.near),!(sc.containsPoint(Yr.origin)===!1&&(Yr.intersectSphere(sc,P_)===null||Yr.origin.distanceToSquared(P_)>(t.far-t.near)**2))&&(O_.copy(f).invert(),Yr.copy(t.ray).applyMatrix4(O_),!(s.boundingBox!==null&&Yr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,Yr)))}_computeIntersections(t,i,s){let l;const f=this.geometry,d=this.material,h=f.index,p=f.attributes.position,m=f.attributes.uv,_=f.attributes.uv1,v=f.attributes.normal,x=f.groups,M=f.drawRange;if(h!==null)if(Array.isArray(d))for(let b=0,C=x.length;b<C;b++){const S=x[b],y=d[S.materialIndex],D=Math.max(S.start,M.start),I=Math.min(h.count,Math.min(S.start+S.count,M.start+M.count));for(let U=D,z=I;U<z;U+=3){const O=h.getX(U),E=h.getX(U+1),N=h.getX(U+2);l=dc(this,y,t,s,m,_,v,O,E,N),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const b=Math.max(0,M.start),C=Math.min(h.count,M.start+M.count);for(let S=b,y=C;S<y;S+=3){const D=h.getX(S),I=h.getX(S+1),U=h.getX(S+2);l=dc(this,d,t,s,m,_,v,D,I,U),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(d))for(let b=0,C=x.length;b<C;b++){const S=x[b],y=d[S.materialIndex],D=Math.max(S.start,M.start),I=Math.min(p.count,Math.min(S.start+S.count,M.start+M.count));for(let U=D,z=I;U<z;U+=3){const O=U,E=U+1,N=U+2;l=dc(this,y,t,s,m,_,v,O,E,N),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const b=Math.max(0,M.start),C=Math.min(p.count,M.start+M.count);for(let S=b,y=C;S<y;S+=3){const D=S,I=S+1,U=S+2;l=dc(this,d,t,s,m,_,v,D,I,U),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function Qb(o,t,i,s,l,f,d,h){let p;if(t.side===ii?p=s.intersectTriangle(d,f,l,!0,h):p=s.intersectTriangle(l,f,d,t.side===Qr,h),p===null)return null;fc.copy(h),fc.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(fc);return m<i.near||m>i.far?null:{distance:m,point:fc.clone(),object:o}}function dc(o,t,i,s,l,f,d,h,p,m){o.getVertexPosition(h,oc),o.getVertexPosition(p,lc),o.getVertexPosition(m,uc);const _=Qb(o,t,i,s,oc,lc,uc,I_);if(_){const v=new oe;Xi.getBarycoord(I_,oc,lc,uc,v),l&&(_.uv=Xi.getInterpolatedAttribute(l,h,p,m,v,new zt)),f&&(_.uv1=Xi.getInterpolatedAttribute(f,h,p,m,v,new zt)),d&&(_.normal=Xi.getInterpolatedAttribute(d,h,p,m,v,new oe),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const x={a:h,b:p,c:m,normal:new oe,materialIndex:0};Xi.getNormal(oc,lc,uc,x.normal),_.face=x,_.barycoord=v}return _}class Jb extends Yn{constructor(t=null,i=1,s=1,l,f,d,h,p,m=Fn,_=Fn,v,x){super(null,d,h,p,m,_,l,f,v,x),this.isDataTexture=!0,this.image={data:t,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Zr=new Rl,$b=new zt(.5,.5),hc=new oe;class Pc{constructor(t=new vr,i=new vr,s=new vr,l=new vr,f=new vr,d=new vr){this.planes=[t,i,s,l,f,d]}set(t,i,s,l,f,d){const h=this.planes;return h[0].copy(t),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(f),h[5].copy(d),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=ki,s=!1){const l=this.planes,f=t.elements,d=f[0],h=f[1],p=f[2],m=f[3],_=f[4],v=f[5],x=f[6],M=f[7],b=f[8],C=f[9],S=f[10],y=f[11],D=f[12],I=f[13],U=f[14],z=f[15];if(l[0].setComponents(m-d,M-_,y-b,z-D).normalize(),l[1].setComponents(m+d,M+_,y+b,z+D).normalize(),l[2].setComponents(m+h,M+v,y+C,z+I).normalize(),l[3].setComponents(m-h,M-v,y-C,z-I).normalize(),s)l[4].setComponents(p,x,S,U).normalize(),l[5].setComponents(m-p,M-x,y-S,z-U).normalize();else if(l[4].setComponents(m-p,M-x,y-S,z-U).normalize(),i===ki)l[5].setComponents(m+p,M+x,y+S,z+U).normalize();else if(i===Lc)l[5].setComponents(p,x,S,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Zr.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zr)}intersectsSprite(t){Zr.center.set(0,0,0);const i=$b.distanceTo(t.center);return Zr.radius=.7071067811865476+i,Zr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zr)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(hc.x=l.normal.x>0?t.max.x:t.min.x,hc.y=l.normal.y>0?t.max.y:t.min.y,hc.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(hc)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const z_=new sn;class jp{constructor(){this.coordinateSystem=ki,this._frustums=[],this._count=0}setFromArrayCamera(t){const i=t.cameras,s=this._frustums;for(let l=0;l<i.length;l++){const f=i[l];z_.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),s[l]===void 0&&(s[l]=new Pc),s[l].setFromProjectionMatrix(z_,f.coordinateSystem,f.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsObject(t))return!0;return!1}intersectsSprite(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSphere(t))return!0;return!1}intersectsBox(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsBox(t))return!0;return!1}containsPoint(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const i=this._frustums,s=t._frustums;for(let l=0;l<t._count;l++)i[l]===void 0&&(i[l]=new Pc),i[l].copy(s[l]);return this._count=t._count,this}clone(){return new jp().copy(this)}}class Zx extends po{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ic=new oe,zc=new oe,F_=new sn,ml=new Zp,pc=new Rl,Xh=new oe,B_=new oe;class eT extends Zn{constructor(t=new Ni,i=new Zx){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[0];for(let l=1,f=i.count;l<f;l++)Ic.fromBufferAttribute(i,l-1),zc.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=Ic.distanceTo(zc);t.setAttribute("lineDistance",new mi(s,1))}else ut("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.matrixWorld,f=t.params.Line.threshold,d=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),pc.copy(s.boundingSphere),pc.applyMatrix4(l),pc.radius+=f,t.ray.intersectsSphere(pc)===!1)return;F_.copy(l).invert(),ml.copy(t.ray).applyMatrix4(F_);const h=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,m=this.isLineSegments?2:1,_=s.index,x=s.attributes.position;if(_!==null){const M=Math.max(0,d.start),b=Math.min(_.count,d.start+d.count);for(let C=M,S=b-1;C<S;C+=m){const y=_.getX(C),D=_.getX(C+1),I=mc(this,t,ml,p,y,D,C);I&&i.push(I)}if(this.isLineLoop){const C=_.getX(b-1),S=_.getX(M),y=mc(this,t,ml,p,C,S,b-1);y&&i.push(y)}}else{const M=Math.max(0,d.start),b=Math.min(x.count,d.start+d.count);for(let C=M,S=b-1;C<S;C+=m){const y=mc(this,t,ml,p,C,C+1,C);y&&i.push(y)}if(this.isLineLoop){const C=mc(this,t,ml,p,b-1,M,b-1);C&&i.push(C)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=l.length;f<d;f++){const h=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}}function mc(o,t,i,s,l,f,d){const h=o.geometry.attributes.position;if(Ic.fromBufferAttribute(h,l),zc.fromBufferAttribute(h,f),i.distanceSqToSegment(Ic,zc,Xh,B_)>s)return;Xh.applyMatrix4(o.matrixWorld);const m=t.ray.origin.distanceTo(Xh);if(!(m<t.near||m>t.far))return{distance:m,point:B_.clone().applyMatrix4(o.matrixWorld),index:d,face:null,faceIndex:null,barycoord:null,object:o}}class tT extends eT{constructor(t,i){super(t,i),this.isLineLoop=!0,this.type="LineLoop"}}class nT extends po{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const H_=new sn,Op=new Zp,gc=new Rl,vc=new oe;class G_ extends Zn{constructor(t=new Ni,i=new nT){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.matrixWorld,f=t.params.Points.threshold,d=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),gc.copy(s.boundingSphere),gc.applyMatrix4(l),gc.radius+=f,t.ray.intersectsSphere(gc)===!1)return;H_.copy(l).invert(),Op.copy(t.ray).applyMatrix4(H_);const h=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,m=s.index,v=s.attributes.position;if(m!==null){const x=Math.max(0,d.start),M=Math.min(m.count,d.start+d.count);for(let b=x,C=M;b<C;b++){const S=m.getX(b);vc.fromBufferAttribute(v,S),V_(vc,S,p,l,t,i,this)}}else{const x=Math.max(0,d.start),M=Math.min(v.count,d.start+d.count);for(let b=x,C=M;b<C;b++)vc.fromBufferAttribute(v,b),V_(vc,b,p,l,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=l.length;f<d;f++){const h=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}}function V_(o,t,i,s,l,f,d){const h=Op.distanceSqToPoint(o);if(h<i){const p=new oe;Op.closestPointToPoint(o,p),p.applyMatrix4(s);const m=l.ray.origin.distanceTo(p);if(m<l.near||m>l.far)return;f.push({distance:m,distanceToRay:Math.sqrt(h),point:p,index:t,face:null,faceIndex:null,barycoord:null,object:d})}}class jx extends Yn{constructor(t=[],i=oo,s,l,f,d,h,p,m,_){super(t,i,s,l,f,d,h,p,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class uo extends Yn{constructor(t,i,s=ua,l,f,d,h=Fn,p=Fn,m,_=Mr,v=1){if(_!==Mr&&_!==Sr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:t,height:i,depth:v};super(x,l,f,d,h,p,_,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Yp(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return i.compareFunction=this.compareFunction,i}}class Kx extends uo{constructor(t,i=ua,s=oo,l,f,d=Fn,h=Fn,p,m=Mr){const _={width:t,height:t,depth:1},v=[_,_,_,_,_,_];super(t,t,i,s,l,f,d,h,p,m),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Qx extends Yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Cl extends Ni{constructor(t=1,i=1,s=1,l=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:f,depthSegments:d};const h=this;l=Math.floor(l),f=Math.floor(f),d=Math.floor(d);const p=[],m=[],_=[],v=[];let x=0,M=0;b("z","y","x",-1,-1,s,i,t,d,f,0),b("z","y","x",1,-1,s,i,-t,d,f,1),b("x","z","y",1,1,t,s,i,l,d,2),b("x","z","y",1,-1,t,s,-i,l,d,3),b("x","y","z",1,-1,t,i,s,l,f,4),b("x","y","z",-1,-1,t,i,-s,l,f,5),this.setIndex(p),this.setAttribute("position",new mi(m,3)),this.setAttribute("normal",new mi(_,3)),this.setAttribute("uv",new mi(v,2));function b(C,S,y,D,I,U,z,O,E,N,Z){const B=U/E,q=z/N,J=U/2,ce=z/2,G=O/2,ee=E+1,Y=N+1;let V=0,ue=0;const ne=new oe;for(let de=0;de<Y;de++){const ye=de*q-ce;for(let ze=0;ze<ee;ze++){const et=ze*B-J;ne[C]=et*D,ne[S]=ye*I,ne[y]=G,m.push(ne.x,ne.y,ne.z),ne[C]=0,ne[S]=0,ne[y]=O>0?1:-1,_.push(ne.x,ne.y,ne.z),v.push(ze/E),v.push(1-de/N),V+=1}}for(let de=0;de<N;de++)for(let ye=0;ye<E;ye++){const ze=x+ye+ee*de,et=x+ye+ee*(de+1),w=x+(ye+1)+ee*(de+1),$=x+(ye+1)+ee*de;p.push(ze,et,$),p.push(et,w,$),ue+=6}h.addGroup(M,ue,Z),M+=ue,x+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cl(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class iT{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ut("Curve: .getPoint() not implemented.")}getPointAt(t,i){const s=this.getUtoTmapping(t);return this.getPoint(s,i)}getPoints(t=5){const i=[];for(let s=0;s<=t;s++)i.push(this.getPoint(s/t));return i}getSpacedPoints(t=5){const i=[];for(let s=0;s<=t;s++)i.push(this.getPointAt(s/t));return i}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let s,l=this.getPoint(0),f=0;i.push(0);for(let d=1;d<=t;d++)s=this.getPoint(d/t),f+=s.distanceTo(l),i.push(f),l=s;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,i=null){const s=this.getLengths();let l=0;const f=s.length;let d;i?d=i:d=t*s[f-1];let h=0,p=f-1,m;for(;h<=p;)if(l=Math.floor(h+(p-h)/2),m=s[l]-d,m<0)h=l+1;else if(m>0)p=l-1;else{p=l;break}if(l=p,s[l]===d)return l/(f-1);const _=s[l],x=s[l+1]-_,M=(d-_)/x;return(l+M)/(f-1)}getTangent(t,i){let l=t-1e-4,f=t+1e-4;l<0&&(l=0),f>1&&(f=1);const d=this.getPoint(l),h=this.getPoint(f),p=i||(d.isVector2?new zt:new oe);return p.copy(h).sub(d).normalize(),p}getTangentAt(t,i){const s=this.getUtoTmapping(t);return this.getTangent(s,i)}computeFrenetFrames(t,i=!1){const s=new oe,l=[],f=[],d=[],h=new oe,p=new sn;for(let M=0;M<=t;M++){const b=M/t;l[M]=this.getTangentAt(b,new oe)}f[0]=new oe,d[0]=new oe;let m=Number.MAX_VALUE;const _=Math.abs(l[0].x),v=Math.abs(l[0].y),x=Math.abs(l[0].z);_<=m&&(m=_,s.set(1,0,0)),v<=m&&(m=v,s.set(0,1,0)),x<=m&&s.set(0,0,1),h.crossVectors(l[0],s).normalize(),f[0].crossVectors(l[0],h),d[0].crossVectors(l[0],f[0]);for(let M=1;M<=t;M++){if(f[M]=f[M-1].clone(),d[M]=d[M-1].clone(),h.crossVectors(l[M-1],l[M]),h.length()>Number.EPSILON){h.normalize();const b=Math.acos(bt(l[M-1].dot(l[M]),-1,1));f[M].applyMatrix4(p.makeRotationAxis(h,b))}d[M].crossVectors(l[M],f[M])}if(i===!0){let M=Math.acos(bt(f[0].dot(f[t]),-1,1));M/=t,l[0].dot(h.crossVectors(f[0],f[t]))>0&&(M=-M);for(let b=1;b<=t;b++)f[b].applyMatrix4(p.makeRotationAxis(l[b],M*b)),d[b].crossVectors(l[b],f[b])}return{tangents:l,normals:f,binormals:d}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}function Kp(){let o=0,t=0,i=0,s=0;function l(f,d,h,p){o=f,t=h,i=-3*f+3*d-2*h-p,s=2*f-2*d+h+p}return{initCatmullRom:function(f,d,h,p,m){l(d,h,m*(h-f),m*(p-d))},initNonuniformCatmullRom:function(f,d,h,p,m,_,v){let x=(d-f)/m-(h-f)/(m+_)+(h-d)/_,M=(h-d)/_-(p-d)/(_+v)+(p-h)/v;x*=_,M*=_,l(d,h,x,M)},calc:function(f){const d=f*f,h=d*f;return o+t*f+i*d+s*h}}}const X_=new oe,k_=new oe,kh=new Kp,Wh=new Kp,qh=new Kp;class aT extends iT{constructor(t=[],i=!1,s="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=i,this.curveType=s,this.tension=l}getPoint(t,i=new oe){const s=i,l=this.points,f=l.length,d=(f-(this.closed?0:1))*t;let h=Math.floor(d),p=d-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/f)+1)*f:p===0&&h===f-1&&(h=f-2,p=1);let m,_;this.closed||h>0?m=l[(h-1)%f]:(k_.subVectors(l[0],l[1]).add(l[0]),m=k_);const v=l[h%f],x=l[(h+1)%f];if(this.closed||h+2<f?_=l[(h+2)%f]:(X_.subVectors(l[f-1],l[f-2]).add(l[f-1]),_=X_),this.curveType==="centripetal"||this.curveType==="chordal"){const M=this.curveType==="chordal"?.5:.25;let b=Math.pow(m.distanceToSquared(v),M),C=Math.pow(v.distanceToSquared(x),M),S=Math.pow(x.distanceToSquared(_),M);C<1e-4&&(C=1),b<1e-4&&(b=C),S<1e-4&&(S=C),kh.initNonuniformCatmullRom(m.x,v.x,x.x,_.x,b,C,S),Wh.initNonuniformCatmullRom(m.y,v.y,x.y,_.y,b,C,S),qh.initNonuniformCatmullRom(m.z,v.z,x.z,_.z,b,C,S)}else this.curveType==="catmullrom"&&(kh.initCatmullRom(m.x,v.x,x.x,_.x,this.tension),Wh.initCatmullRom(m.y,v.y,x.y,_.y,this.tension),qh.initCatmullRom(m.z,v.z,x.z,_.z,this.tension));return s.set(kh.calc(p),Wh.calc(p),qh.calc(p)),s}copy(t){super.copy(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){const l=t.points[i];this.points.push(l.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];t.points.push(l.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){const l=t.points[i];this.points.push(new oe().fromArray(l))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class Hc extends Ni{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const f=t/2,d=i/2,h=Math.floor(s),p=Math.floor(l),m=h+1,_=p+1,v=t/h,x=i/p,M=[],b=[],C=[],S=[];for(let y=0;y<_;y++){const D=y*x-d;for(let I=0;I<m;I++){const U=I*v-f;b.push(U,-D,0),C.push(0,0,1),S.push(I/h),S.push(1-y/p)}}for(let y=0;y<p;y++)for(let D=0;D<h;D++){const I=D+m*y,U=D+m*(y+1),z=D+1+m*(y+1),O=D+1+m*y;M.push(I,U,O),M.push(U,z,O)}this.setIndex(M),this.setAttribute("position",new mi(b,3)),this.setAttribute("normal",new mi(C,3)),this.setAttribute("uv",new mi(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hc(t.width,t.height,t.widthSegments,t.heightSegments)}}class Qp extends Ni{constructor(t=1,i=32,s=16,l=0,f=Math.PI*2,d=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:s,phiStart:l,phiLength:f,thetaStart:d,thetaLength:h},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(d+h,Math.PI);let m=0;const _=[],v=new oe,x=new oe,M=[],b=[],C=[],S=[];for(let y=0;y<=s;y++){const D=[],I=y/s,U=d+I*h,z=t*Math.cos(U),O=Math.sqrt(t*t-z*z);let E=0;y===0&&d===0?E=.5/i:y===s&&p===Math.PI&&(E=-.5/i);for(let N=0;N<=i;N++){const Z=N/i,B=l+Z*f;v.x=-O*Math.cos(B),v.y=z,v.z=O*Math.sin(B),b.push(v.x,v.y,v.z),x.copy(v).normalize(),C.push(x.x,x.y,x.z),S.push(Z+E,1-I),D.push(m++)}_.push(D)}for(let y=0;y<s;y++)for(let D=0;D<i;D++){const I=_[y][D+1],U=_[y][D],z=_[y+1][D],O=_[y+1][D+1];(y!==0||d>0)&&M.push(I,U,O),(y!==s-1||p<Math.PI)&&M.push(U,z,O)}this.setIndex(M),this.setAttribute("position",new mi(b,3)),this.setAttribute("normal",new mi(C,3)),this.setAttribute("uv",new mi(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qp(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function co(o){const t={};for(const i in o){t[i]={};for(const s in o[i]){const l=o[i][s];if(W_(l))l.isRenderTargetTexture?(ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone();else if(Array.isArray(l))if(W_(l[0])){const f=[];for(let d=0,h=l.length;d<h;d++)f[d]=l[d].clone();t[i][s]=f}else t[i][s]=l.slice();else t[i][s]=l}}return t}function qn(o){const t={};for(let i=0;i<o.length;i++){const s=co(o[i]);for(const l in s)t[l]=s[l]}return t}function W_(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function rT(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function Jx(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ut.workingColorSpace}const sT={clone:co,merge:qn};var oT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pa extends po{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=oT,this.fragmentShader=lT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=co(t.uniforms),this.uniformsGroups=rT(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(t).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(t,i){if(super.fromJSON(t,i),t.uniforms!==void 0)for(const s in t.uniforms){const l=t.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new Rt().setHex(l.value);break;case"v2":this.uniforms[s].value=new zt().fromArray(l.value);break;case"v3":this.uniforms[s].value=new oe().fromArray(l.value);break;case"v4":this.uniforms[s].value=new mn().fromArray(l.value);break;case"m3":this.uniforms[s].value=new ht().fromArray(l.value);break;case"m4":this.uniforms[s].value=new sn().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const s in t.extensions)this.extensions[s]=t.extensions[s];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class uT extends Pa{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class cT extends po{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class fT extends po{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const _c=new oe,xc=new ho,na=new oe;class $x extends Zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new sn,this.projectionMatrix=new sn,this.projectionMatrixInverse=new sn,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_c,xc,na),na.x===1&&na.y===1&&na.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_c,xc,na.set(1,1,1)).invert()}updateWorldMatrix(t,i,s=!1){super.updateWorldMatrix(t,i,s),this.matrixWorld.decompose(_c,xc,na),na.x===1&&na.y===1&&na.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_c,xc,na.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const mr=new oe,q_=new zt,Y_=new zt;class Vi extends $x{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=bl*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(xl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bl*2*Math.atan(Math.tan(xl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(mr.x,mr.y).multiplyScalar(-t/mr.z),mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(mr.x,mr.y).multiplyScalar(-t/mr.z)}getViewSize(t,i){return this.getViewBounds(t,q_,Y_),i.subVectors(Y_,q_)}setViewOffset(t,i,s,l,f,d){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(xl*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,f=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,m=d.fullHeight;f+=d.offsetX*l/p,i-=d.offsetY*s/m,l*=d.width/p,s*=d.height/m}const h=this.filmOffset;h!==0&&(f+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class dT extends $x{constructor(t=-1,i=1,s=1,l=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=s-t,d=s+t,h=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=m*this.view.offsetX,d=f+m*this.view.width,h-=_*this.view.offsetY,p=h-_*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const no=-90,io=1;class Pp extends Zn{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Vi(no,io,t,i);l.layers=this.layers,this.add(l);const f=new Vi(no,io,t,i);f.layers=this.layers,this.add(f);const d=new Vi(no,io,t,i);d.layers=this.layers,this.add(d);const h=new Vi(no,io,t,i);h.layers=this.layers,this.add(h);const p=new Vi(no,io,t,i);p.layers=this.layers,this.add(p);const m=new Vi(no,io,t,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,f,d,h,p]=i;for(const m of i)this.remove(m);if(t===ki)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===Lc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of i)this.add(m),m.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,p,m,_]=this.children,v=t.getRenderTarget(),x=t.getActiveCubeFace(),M=t.getActiveMipmapLevel(),b=t.xr.enabled;t.xr.enabled=!1;const C=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let S=!1;t.isWebGLRenderer===!0?S=t.state.buffers.depth.getReversed():S=t.reversedDepthBuffer,t.setRenderTarget(s,0,l),S&&t.autoClear===!1&&t.clearDepth(),t.render(i,f),t.setRenderTarget(s,1,l),S&&t.autoClear===!1&&t.clearDepth(),t.render(i,d),t.setRenderTarget(s,2,l),S&&t.autoClear===!1&&t.clearDepth(),t.render(i,h),t.setRenderTarget(s,3,l),S&&t.autoClear===!1&&t.clearDepth(),t.render(i,p),t.setRenderTarget(s,4,l),S&&t.autoClear===!1&&t.clearDepth(),t.render(i,m),s.texture.mipmapsAutoUpdate=C,t.setRenderTarget(s,5,l),S&&t.autoClear===!1&&t.clearDepth(),t.render(i,_),t.setRenderTarget(v,x,M),t.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class hT extends Vi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function Z_(o,t,i,s){const l=pT(s);switch(i){case Lx:return o*t;case Px:return o*t/l.components*l.byteLength;case Vp:return o*t/l.components*l.byteLength;case Jr:return o*t*2/l.components*l.byteLength;case Xp:return o*t*2/l.components*l.byteLength;case Ox:return o*t*3/l.components*l.byteLength;case sa:return o*t*4/l.components*l.byteLength;case kp:return o*t*4/l.components*l.byteLength;case Ec:case bc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Tc:case Ac:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case rp:case op:return Math.max(o,16)*Math.max(t,8)/4;case ap:case sp:return Math.max(o,8)*Math.max(t,8)/2;case lp:case up:case fp:case dp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case cp:case wc:case hp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case pp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case mp:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case gp:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case vp:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case _p:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case xp:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case Sp:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case yp:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case Mp:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case Ep:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case bp:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case Tp:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case Ap:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case Rp:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Cp:case wp:case Np:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Dp:case Up:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Nc:case Lp:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function pT(o){switch(o){case wi:case wx:return{byteLength:1,components:1};case El:case Nx:case ca:return{byteLength:2,components:1};case Hp:case Gp:return{byteLength:2,components:4};case ua:case Bp:case ra:return{byteLength:4,components:1};case Dx:case Ux:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fp}}));typeof window<"u"&&(window.__THREE__?ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function eS(){let o=null,t=!1,i=null,s=null;function l(f,d){s=o.requestAnimationFrame(l),i(f,d)}return{start:function(){t!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(l),t=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function mT(o){const t=new WeakMap;function i(h,p){const m=h.array,_=h.usage,v=m.byteLength,x=o.createBuffer();o.bindBuffer(p,x),o.bufferData(p,m,_),h.onUploadCallback();let M;if(m instanceof Float32Array)M=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)M=o.HALF_FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=o.SHORT;else if(m instanceof Uint32Array)M=o.UNSIGNED_INT;else if(m instanceof Int32Array)M=o.INT;else if(m instanceof Int8Array)M=o.BYTE;else if(m instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:v}}function s(h,p,m){const _=p.array,v=p.updateRanges;if(o.bindBuffer(m,h),v.length===0)o.bufferSubData(m,0,_);else{v.sort((M,b)=>M.start-b.start);let x=0;for(let M=1;M<v.length;M++){const b=v[x],C=v[M];C.start<=b.start+b.count+1?b.count=Math.max(b.count,C.start+C.count-b.start):(++x,v[x]=C)}v.length=x+1;for(let M=0,b=v.length;M<b;M++){const C=v[M];o.bufferSubData(m,C.start*_.BYTES_PER_ELEMENT,_,C.start,C.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=t.get(h);p&&(o.deleteBuffer(p.buffer),t.delete(h))}function d(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const _=t.get(h);(!_||_.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=t.get(h);if(m===void 0)t.set(h,i(h,p));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,h,p),m.version=h.version}}return{get:l,remove:f,update:d}}var gT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vT=`#ifdef USE_ALPHAHASH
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
#endif`,_T=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ST=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,MT=`#ifdef USE_AOMAP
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
#endif`,ET=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bT=`#ifdef USE_BATCHING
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
#endif`,TT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,AT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,RT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,CT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wT=`#ifdef USE_IRIDESCENCE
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
#endif`,NT=`#ifdef USE_BUMPMAP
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
#endif`,DT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,UT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,LT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,OT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,PT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,IT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,FT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,BT=`#define PI 3.141592653589793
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
} // validated`,HT=`vec3 transformedNormal = objectNormal;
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
#endif`,GT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,VT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,XT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,WT="gl_FragColor = linearToOutputTexel( gl_FragColor );",qT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,YT=`#ifdef USE_ENVMAP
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
#endif`,ZT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jT=`#ifdef USE_ENVMAP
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
#endif`,KT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,QT=`#ifdef USE_ENVMAP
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
#endif`,JT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$T=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nA=`#ifdef USE_GRADIENTMAP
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
}`,iA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,aA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sA=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,oA=`#ifdef USE_ENVMAP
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
#endif`,lA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dA=`PhysicalMaterial material;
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
#endif`,hA=`uniform sampler2D dfgLUT;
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
}`,pA=`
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
#endif`,mA=`#if defined( RE_IndirectDiffuse )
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
#endif`,gA=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vA=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_A=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,SA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,MA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,EA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,TA=`#if defined( USE_POINTS_UV )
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
#endif`,AA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,RA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,CA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wA=`#if defined( USE_MORPHCOLORS )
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
#endif`,NA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DA=`#ifdef USE_MORPHTARGETS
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
#endif`,UA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,LA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,OA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,PA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,IA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,FA=`#ifdef USE_NORMALMAP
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
#endif`,BA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,HA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,GA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,VA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,XA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,WA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,YA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ZA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,KA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,QA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,JA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$A=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e1=`float getShadowMask() {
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
}`,t1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n1=`#ifdef USE_SKINNING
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
#endif`,i1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a1=`#ifdef USE_SKINNING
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
#endif`,r1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u1=`#ifdef USE_TRANSMISSION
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
#endif`,c1=`#ifdef USE_TRANSMISSION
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
#endif`,f1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const m1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g1=`uniform sampler2D t2D;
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
}`,v1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_1=`uniform float backgroundBlurriness;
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
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y1=`#include <common>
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
}`,M1=`#if DEPTH_PACKING == 3200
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
}`,E1=`#define DISTANCE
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
}`,b1=`#define DISTANCE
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
}`,T1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R1=`uniform float scale;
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
}`,C1=`uniform vec3 diffuse;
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
}`,w1=`#include <common>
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
}`,N1=`uniform vec3 diffuse;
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
}`,D1=`#define LAMBERT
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
}`,U1=`#define LAMBERT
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
}`,L1=`#define MATCAP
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
}`,O1=`#define MATCAP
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
}`,P1=`#define NORMAL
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
}`,I1=`#define NORMAL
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
}`,z1=`#define PHONG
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
}`,F1=`#define PHONG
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
}`,B1=`#define STANDARD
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
}`,H1=`#define STANDARD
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
}`,G1=`#define TOON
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
}`,V1=`#define TOON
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
}`,X1=`uniform float size;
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
}`,k1=`uniform vec3 diffuse;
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
}`,W1=`#include <common>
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
}`,q1=`uniform vec3 color;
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
}`,Y1=`uniform float rotation;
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
}`,Z1=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:gT,alphahash_pars_fragment:vT,alphamap_fragment:_T,alphamap_pars_fragment:xT,alphatest_fragment:ST,alphatest_pars_fragment:yT,aomap_fragment:MT,aomap_pars_fragment:ET,batching_pars_vertex:bT,batching_vertex:TT,begin_vertex:AT,beginnormal_vertex:RT,bsdfs:CT,iridescence_fragment:wT,bumpmap_pars_fragment:NT,clipping_planes_fragment:DT,clipping_planes_pars_fragment:UT,clipping_planes_pars_vertex:LT,clipping_planes_vertex:OT,color_fragment:PT,color_pars_fragment:IT,color_pars_vertex:zT,color_vertex:FT,common:BT,defaultnormal_vertex:HT,displacementmap_pars_vertex:GT,displacementmap_vertex:VT,emissivemap_fragment:XT,emissivemap_pars_fragment:kT,colorspace_fragment:WT,colorspace_pars_fragment:qT,envmap_fragment:YT,envmap_common_pars_fragment:ZT,envmap_pars_fragment:jT,envmap_pars_vertex:KT,envmap_physical_pars_fragment:oA,envmap_vertex:QT,fog_vertex:JT,fog_pars_vertex:$T,fog_fragment:eA,fog_pars_fragment:tA,gradientmap_pars_fragment:nA,lightmap_pars_fragment:iA,lights_lambert_fragment:aA,lights_lambert_pars_fragment:rA,lights_pars_begin:sA,lights_toon_fragment:lA,lights_toon_pars_fragment:uA,lights_phong_fragment:cA,lights_phong_pars_fragment:fA,lights_physical_fragment:dA,lights_physical_pars_fragment:hA,lights_fragment_begin:pA,lights_fragment_maps:mA,lights_fragment_end:gA,lightprobes_pars_fragment:vA,logdepthbuf_fragment:_A,logdepthbuf_pars_fragment:xA,logdepthbuf_pars_vertex:SA,logdepthbuf_vertex:yA,map_fragment:MA,map_pars_fragment:EA,map_particle_fragment:bA,map_particle_pars_fragment:TA,metalnessmap_fragment:AA,metalnessmap_pars_fragment:RA,morphinstance_vertex:CA,morphcolor_vertex:wA,morphnormal_vertex:NA,morphtarget_pars_vertex:DA,morphtarget_vertex:UA,normal_fragment_begin:LA,normal_fragment_maps:OA,normal_pars_fragment:PA,normal_pars_vertex:IA,normal_vertex:zA,normalmap_pars_fragment:FA,clearcoat_normal_fragment_begin:BA,clearcoat_normal_fragment_maps:HA,clearcoat_pars_fragment:GA,iridescence_pars_fragment:VA,opaque_fragment:XA,packing:kA,premultiplied_alpha_fragment:WA,project_vertex:qA,dithering_fragment:YA,dithering_pars_fragment:ZA,roughnessmap_fragment:jA,roughnessmap_pars_fragment:KA,shadowmap_pars_fragment:QA,shadowmap_pars_vertex:JA,shadowmap_vertex:$A,shadowmask_pars_fragment:e1,skinbase_vertex:t1,skinning_pars_vertex:n1,skinning_vertex:i1,skinnormal_vertex:a1,specularmap_fragment:r1,specularmap_pars_fragment:s1,tonemapping_fragment:o1,tonemapping_pars_fragment:l1,transmission_fragment:u1,transmission_pars_fragment:c1,uv_pars_fragment:f1,uv_pars_vertex:d1,uv_vertex:h1,worldpos_vertex:p1,background_vert:m1,background_frag:g1,backgroundCube_vert:v1,backgroundCube_frag:_1,cube_vert:x1,cube_frag:S1,depth_vert:y1,depth_frag:M1,distance_vert:E1,distance_frag:b1,equirect_vert:T1,equirect_frag:A1,linedashed_vert:R1,linedashed_frag:C1,meshbasic_vert:w1,meshbasic_frag:N1,meshlambert_vert:D1,meshlambert_frag:U1,meshmatcap_vert:L1,meshmatcap_frag:O1,meshnormal_vert:P1,meshnormal_frag:I1,meshphong_vert:z1,meshphong_frag:F1,meshphysical_vert:B1,meshphysical_frag:H1,meshtoon_vert:G1,meshtoon_frag:V1,points_vert:X1,points_frag:k1,shadow_vert:W1,shadow_frag:q1,sprite_vert:Y1,sprite_frag:Z1},Xe={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},aa={basic:{uniforms:qn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:qn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:qn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:qn([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:qn([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new Rt(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:qn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:qn([Xe.points,Xe.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:qn([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:qn([Xe.common,Xe.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:qn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:qn([Xe.sprite,Xe.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distance:{uniforms:qn([Xe.common,Xe.displacementmap,{referencePosition:{value:new oe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distance_vert,fragmentShader:St.distance_frag},shadow:{uniforms:qn([Xe.lights,Xe.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};aa.physical={uniforms:qn([aa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};const Sc={r:0,b:0,g:0},j1=new sn,tS=new ht;tS.set(-1,0,0,0,1,0,0,0,1);function K1(o,t,i,s,l,f){const d=new Rt(0);let h=l===!0?0:1,p,m,_=null,v=0,x=null;function M(D){let I=D.isScene===!0?D.background:null;if(I&&I.isTexture){const U=D.backgroundBlurriness>0;I=t.get(I,U)}return I}function b(D){let I=!1;const U=M(D);U===null?S(d,h):U&&U.isColor&&(S(U,1),I=!0);const z=o.xr.getEnvironmentBlendMode();z==="additive"?i.buffers.color.setClear(0,0,0,1,f):z==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,f),(o.autoClear||I)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function C(D,I){const U=M(I);U&&U.isCubeTexture?(m===void 0&&(m=new es(new Cl(1,1,1),new Pa({name:"BackgroundCubeMaterial",uniforms:co(aa.backgroundCube.uniforms),vertexShader:aa.backgroundCube.vertexShader,fragmentShader:aa.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(z,O,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),m.material.uniforms.envMap.value=U,m.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(j1.makeRotationFromEuler(I.backgroundRotation)).transpose(),U.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(tS),m.material.toneMapped=Ut.getTransfer(U.colorSpace)!==Zt,(_!==U||v!==U.version||x!==o.toneMapping)&&(m.material.needsUpdate=!0,_=U,v=U.version,x=o.toneMapping),m.layers.enableAll(),D.unshift(m,m.geometry,m.material,0,0,null)):U&&U.isTexture&&(p===void 0&&(p=new es(new Hc(2,2),new Pa({name:"BackgroundMaterial",uniforms:co(aa.background.uniforms),vertexShader:aa.background.vertexShader,fragmentShader:aa.background.fragmentShader,side:Qr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(p)),p.material.uniforms.t2D.value=U,p.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,p.material.toneMapped=Ut.getTransfer(U.colorSpace)!==Zt,U.matrixAutoUpdate===!0&&U.updateMatrix(),p.material.uniforms.uvTransform.value.copy(U.matrix),(_!==U||v!==U.version||x!==o.toneMapping)&&(p.material.needsUpdate=!0,_=U,v=U.version,x=o.toneMapping),p.layers.enableAll(),D.unshift(p,p.geometry,p.material,0,0,null))}function S(D,I){D.getRGB(Sc,Jx(o)),i.buffers.color.setClear(Sc.r,Sc.g,Sc.b,I,f)}function y(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return d},setClearColor:function(D,I=1){d.set(D),h=I,S(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(D){h=D,S(d,h)},render:b,addToRenderList:C,dispose:y}}function Q1(o,t){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=x(null);let f=l,d=!1;function h(q,J,ce,G,ee){let Y=!1;const V=v(q,G,ce,J);f!==V&&(f=V,m(f.object)),Y=M(q,G,ce,ee),Y&&b(q,G,ce,ee),ee!==null&&t.update(ee,o.ELEMENT_ARRAY_BUFFER),(Y||d)&&(d=!1,U(q,J,ce,G),ee!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(ee).buffer))}function p(){return o.createVertexArray()}function m(q){return o.bindVertexArray(q)}function _(q){return o.deleteVertexArray(q)}function v(q,J,ce,G){const ee=G.wireframe===!0;let Y=s[J.id];Y===void 0&&(Y={},s[J.id]=Y);const V=q.isInstancedMesh===!0?q.id:0;let ue=Y[V];ue===void 0&&(ue={},Y[V]=ue);let ne=ue[ce.id];ne===void 0&&(ne={},ue[ce.id]=ne);let de=ne[ee];return de===void 0&&(de=x(p()),ne[ee]=de),de}function x(q){const J=[],ce=[],G=[];for(let ee=0;ee<i;ee++)J[ee]=0,ce[ee]=0,G[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:ce,attributeDivisors:G,object:q,attributes:{},index:null}}function M(q,J,ce,G){const ee=f.attributes,Y=J.attributes;let V=0;const ue=ce.getAttributes();for(const ne in ue)if(ue[ne].location>=0){const ye=ee[ne];let ze=Y[ne];if(ze===void 0&&(ne==="instanceMatrix"&&q.instanceMatrix&&(ze=q.instanceMatrix),ne==="instanceColor"&&q.instanceColor&&(ze=q.instanceColor)),ye===void 0||ye.attribute!==ze||ze&&ye.data!==ze.data)return!0;V++}return f.attributesNum!==V||f.index!==G}function b(q,J,ce,G){const ee={},Y=J.attributes;let V=0;const ue=ce.getAttributes();for(const ne in ue)if(ue[ne].location>=0){let ye=Y[ne];ye===void 0&&(ne==="instanceMatrix"&&q.instanceMatrix&&(ye=q.instanceMatrix),ne==="instanceColor"&&q.instanceColor&&(ye=q.instanceColor));const ze={};ze.attribute=ye,ye&&ye.data&&(ze.data=ye.data),ee[ne]=ze,V++}f.attributes=ee,f.attributesNum=V,f.index=G}function C(){const q=f.newAttributes;for(let J=0,ce=q.length;J<ce;J++)q[J]=0}function S(q){y(q,0)}function y(q,J){const ce=f.newAttributes,G=f.enabledAttributes,ee=f.attributeDivisors;ce[q]=1,G[q]===0&&(o.enableVertexAttribArray(q),G[q]=1),ee[q]!==J&&(o.vertexAttribDivisor(q,J),ee[q]=J)}function D(){const q=f.newAttributes,J=f.enabledAttributes;for(let ce=0,G=J.length;ce<G;ce++)J[ce]!==q[ce]&&(o.disableVertexAttribArray(ce),J[ce]=0)}function I(q,J,ce,G,ee,Y,V){V===!0?o.vertexAttribIPointer(q,J,ce,ee,Y):o.vertexAttribPointer(q,J,ce,G,ee,Y)}function U(q,J,ce,G){C();const ee=G.attributes,Y=ce.getAttributes(),V=J.defaultAttributeValues;for(const ue in Y){const ne=Y[ue];if(ne.location>=0){let de=ee[ue];if(de===void 0&&(ue==="instanceMatrix"&&q.instanceMatrix&&(de=q.instanceMatrix),ue==="instanceColor"&&q.instanceColor&&(de=q.instanceColor)),de!==void 0){const ye=de.normalized,ze=de.itemSize,et=t.get(de);if(et===void 0)continue;const w=et.buffer,$=et.type,me=et.bytesPerElement,Ee=$===o.INT||$===o.UNSIGNED_INT||de.gpuType===Bp;if(de.isInterleavedBufferAttribute){const be=de.data,Pe=be.isInterleavedBuffer===!0?be.stride:be.itemSize,tt=de.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let Me=0;Me<ne.locationSize;Me++)y(ne.location+Me,be.meshPerAttribute);q.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Me=0;Me<ne.locationSize;Me++)S(ne.location+Me);o.bindBuffer(o.ARRAY_BUFFER,w);for(let Me=0;Me<ne.locationSize;Me++)I(ne.location+Me,ze/ne.locationSize,$,ye,Pe*me,(tt+ze/ne.locationSize*Me)*me,Ee)}else{if(de.isInstancedBufferAttribute){for(let be=0;be<ne.locationSize;be++)y(ne.location+be,de.meshPerAttribute);q.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let be=0;be<ne.locationSize;be++)S(ne.location+be);o.bindBuffer(o.ARRAY_BUFFER,w);for(let be=0;be<ne.locationSize;be++)I(ne.location+be,ze/ne.locationSize,$,ye,ze*me,ze/ne.locationSize*be*me,Ee)}}else if(V!==void 0){const ye=V[ue];if(ye!==void 0)switch(ye.length){case 2:o.vertexAttrib2fv(ne.location,ye);break;case 3:o.vertexAttrib3fv(ne.location,ye);break;case 4:o.vertexAttrib4fv(ne.location,ye);break;default:o.vertexAttrib1fv(ne.location,ye)}}}}D()}function z(){Z();for(const q in s){const J=s[q];for(const ce in J){const G=J[ce];for(const ee in G){const Y=G[ee];for(const V in Y)_(Y[V].object),delete Y[V];delete G[ee]}}delete s[q]}}function O(q){if(s[q.id]===void 0)return;const J=s[q.id];for(const ce in J){const G=J[ce];for(const ee in G){const Y=G[ee];for(const V in Y)_(Y[V].object),delete Y[V];delete G[ee]}}delete s[q.id]}function E(q){for(const J in s){const ce=s[J];for(const G in ce){const ee=ce[G];if(ee[q.id]===void 0)continue;const Y=ee[q.id];for(const V in Y)_(Y[V].object),delete Y[V];delete ee[q.id]}}}function N(q){for(const J in s){const ce=s[J],G=q.isInstancedMesh===!0?q.id:0,ee=ce[G];if(ee!==void 0){for(const Y in ee){const V=ee[Y];for(const ue in V)_(V[ue].object),delete V[ue];delete ee[Y]}delete ce[G],Object.keys(ce).length===0&&delete s[J]}}}function Z(){B(),d=!0,f!==l&&(f=l,m(f.object))}function B(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:Z,resetDefaultState:B,dispose:z,releaseStatesOfGeometry:O,releaseStatesOfObject:N,releaseStatesOfProgram:E,initAttributes:C,enableAttribute:S,disableUnusedAttributes:D}}function J1(o,t,i){let s;function l(p){s=p}function f(p,m){o.drawArrays(s,p,m),i.update(m,s,1)}function d(p,m,_){_!==0&&(o.drawArraysInstanced(s,p,m,_),i.update(m,s,_))}function h(p,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,m,0,_);let x=0;for(let M=0;M<_;M++)x+=m[M];i.update(x,s,1)}this.setMode=l,this.render=f,this.renderInstances=d,this.renderMultiDraw=h}function $1(o,t,i,s){let l;function f(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");l=o.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(E){return!(E!==sa&&s.convert(E)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(E){const N=E===ca&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==wi&&E!==ra&&!N&&s.convert(E)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function p(E){if(E==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const _=p(m);_!==m&&(ut("WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const v=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),x=i.logarithmicDepthBuffer===!0&&v===!1;i.reversedDepthBuffer===!0&&v===!1&&ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&v===!0&&ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),D=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),I=o.getParameter(o.MAX_VARYING_VECTORS),U=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),z=o.getParameter(o.MAX_SAMPLES),O=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:x,reversedDepthBuffer:v,maxTextures:M,maxVertexTextures:b,maxTextureSize:C,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:D,maxVaryings:I,maxFragmentUniforms:U,maxSamples:z,samples:O}}function eR(o){const t=this;let i=null,s=0,l=!1,f=!1;const d=new vr,h=new ht,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(v,x){const M=v.length!==0||x||s!==0||l;return l=x,s=v.length,M},this.beginShadows=function(){f=!0,_(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(v,x){i=_(v,x,0)},this.setState=function(v,x,M){const b=v.clippingPlanes,C=v.clipIntersection,S=v.clipShadows,y=o.get(v);if(!l||b===null||b.length===0||f&&!S)f?_(null):m();else{const D=f?0:s,I=D*4;let U=y.clippingState||null;p.value=U,U=_(b,x,I,M);for(let z=0;z!==I;++z)U[z]=i[z];y.clippingState=U,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=D}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function _(v,x,M,b){const C=v!==null?v.length:0;let S=null;if(C!==0){if(S=p.value,b!==!0||S===null){const y=M+C*4,D=x.matrixWorldInverse;h.getNormalMatrix(D),(S===null||S.length<y)&&(S=new Float32Array(y));for(let I=0,U=M;I!==C;++I,U+=4)d.copy(v[I]).applyMatrix4(D,h),d.normal.toArray(S,U),S[U+3]=d.constant}p.value=S,p.needsUpdate=!0}return t.numPlanes=C,t.numIntersection=0,S}}class Jp extends oa{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new jx(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Cl(5,5,5),f=new Pa({name:"CubemapFromEquirect",uniforms:co(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ii,blending:ro});f.uniforms.tEquirect.value=i;const d=new es(l,f),h=i.minFilter;return i.minFilter===xr&&(i.minFilter=ni),new Pp(1,10,this).update(t,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(t,i=!0,s=!0,l=!0){const f=t.getRenderTarget();for(let d=0;d<6;d++)t.setRenderTarget(this,d),t.clear(i,s,l);t.setRenderTarget(f)}}const j_=256,tR=3,nR=20,nS=256,iS=16,iR=3,aR=new oe,rR=new Rt;class Fc{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Pp(1,10,null),this._boxMesh=new es(new Cl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,s=.1,l=100,f={}){const{size:d=256,position:h=aR}=f,p=this._renderer;this._setSize(d);const m=this._allocateTarget(),_=this._getSourceTarget(!0);i>0&&(_.texture.mipmapsAutoUpdate=!1);const v=p.autoClear,x=p.autoClearColor,M=p.autoClearDepth,b=p.autoClearStencil,C=t.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,C===null&&(t.background=p.getClearColor(rR));const S=new Pp(s,l,_);return S.position.copy(h),S.update(p,t),p.autoClear=v,p.autoClearColor=x,p.autoClearDepth=M,p.autoClearStencil=b,t.background=C,i>0&&(_.texture.mipmapsAutoUpdate=!0,this._blur(m,i)),this._applyPMREM(m),m}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=J_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Q_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(j_,Hx(t))}_fromTexture(t,i){t.mapping===oo||t.mapping===Ml?this._setSize(t.image.length===0?j_:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const s=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(s),s}_allocateTarget(){const t=this._cubeSize,i=K_(t,!1,!1),s=Math.log2(t)-tR;for(let l=0;l<=s;l++)i.texture.mipmaps.push({width:t>>l,height:t>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){const i=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==i||t&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=K_(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,s){const l=this._boxMesh,f=this._cubeCamera;l.material=s,f.renderTarget=t,f.activeMipmapLevel=i;const d=t.width>>i;t.viewport.set(0,0,d,d),f.update(this._renderer,l),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===oo||t.mapping===Ml?(this._cubemapMaterial===null&&(this._cubemapMaterial=J_()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Q_()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=sR(),this._integrationMaterial=oR());const i=this._cubeSize,s=t.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const f=this._integrationMaterial.uniforms;f.envMap.value=this._sourceTarget.texture,f.sourceLod.value=Math.log2(i/iS);for(let d=0;d<=s;d++){const h=Fc.lodToRoughness(d,s);if(d>s-iR)f.roughness.value=h,this._renderCube(t,d,this._integrationMaterial);else{const p=h>0?Math.log2(i)+.5*Math.log2(6/(nS*Math.pow(h,4)))+.5:0;l.roughness.value=h,l.lodBias.value=p,this._renderCube(t,d,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=lR());const s=this._blurMaterial,l=s.uniforms,f=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=f.texture,this._renderCube(t,0,s),l.envMap.value=t.texture,this._renderCube(f,0,s)}}function K_(o,t,i){return new Jp(o,{minFilter:xr,generateMipmaps:t,type:ca,colorSpace:Dc,depthBuffer:i})}function wl(o,t,i){return new Pa({name:o,uniforms:t,vertexShader:St.cube_vert,fragmentShader:i,side:ii,blending:ro,depthTest:!1,depthWrite:!1})}function sR(){return wl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nS}u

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
	`)}function oR(){return wl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:iS}},`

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
	`)}function lR(){return wl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nR}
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
	`)}function Q_(){return wl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function J_(){return wl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function uR(o){let t=new WeakMap,i=new WeakMap,s=null;function l(x,M=!1){return x==null?null:M?d(x):f(x)}function f(x){if(x&&x.isTexture){const M=x.mapping;if(M===xh||M===Sh)if(t.has(x)){const b=t.get(x).texture;return h(b,x.mapping)}else{const b=x.image;if(b&&b.height>0){const C=new Jp(b.height);return C.fromEquirectangularTexture(o,x),t.set(x,C),x.addEventListener("dispose",m),h(C.texture,x.mapping)}else return null}}return x}function d(x){if(x&&x.isTexture&&x.isPMREMTexture!==!0){const M=x.mapping,b=M===xh||M===Sh,C=M===oo||M===Ml;if(b||C){let S=i.get(x);const y=S!==void 0?S.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==y)return s===null&&(s=new Fc(o)),S=b?s.fromEquirectangular(x,S):s.fromCubemap(x,S),S.texture.pmremVersion=x.pmremVersion,i.set(x,S),S.texture;if(S!==void 0)return S.texture;{const D=x.image;return b&&D&&D.height>0||C&&D&&p(D)?(s===null&&(s=new Fc(o)),S=b?s.fromEquirectangular(x):s.fromCubemap(x),S.texture.pmremVersion=x.pmremVersion,i.set(x,S),x.addEventListener("dispose",_),S.texture):null}}}return x}function h(x,M){return M===xh?x.mapping=oo:M===Sh&&(x.mapping=Ml),x}function p(x){let M=0;const b=6;for(let C=0;C<b;C++)x[C]!==void 0&&M++;return M===b}function m(x){const M=x.target;M.removeEventListener("dispose",m);const b=t.get(M);b!==void 0&&(t.delete(M),b.dispose())}function _(x){const M=x.target;M.removeEventListener("dispose",_);const b=i.get(M);b!==void 0&&(i.delete(M),b.dispose())}function v(){t=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:v}}function cR(o){const t={};function i(s){if(t[s]!==void 0)return t[s];const l=o.getExtension(s);return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Rc("WebGLRenderer: "+s+" extension not supported."),l}}}function fR(o,t,i,s){const l={},f=new WeakMap,d=new FinalizationRegistry(b=>delete l[b]);function h(b){p(b.target)}function p(b){b.index!==null&&t.remove(b.index);for(const S in b.attributes)t.remove(b.attributes[S]);b.removeEventListener("dispose",h),delete l[b.id],d.unregister(b);const C=f.get(b);C&&(t.remove(C),f.delete(b)),s.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,i.memory.geometries--}function m(b,C){return l[C.id]!==void 0||(C.addEventListener("dispose",h),l[C.id]=new WeakRef(C),d.register(C,C.id,C),i.memory.geometries++),C}function _(b){const C=b.attributes;for(const S in C)t.update(C[S],o.ARRAY_BUFFER)}function v(b){const C=b.index,S=b.attributes.position;let y=0;if(S===void 0)return;const D=C!==null?C.array.length:S.array.length/3-1,I=S.count>=65535?Yx:qx,U=new I(Math.ceil(D/3)*6,1),z=U.array;if(C!==null){const E=C.array;y=C.version;for(let N=0,Z=0;N<D;N+=3){const B=E[N+0],q=E[N+1],J=E[N+2];z[Z++]=B,z[Z++]=q,z[Z++]=q,z[Z++]=J,z[Z++]=J,z[Z++]=B}}else{y=S.version;for(let E=0,N=0;E<D;E+=3){const Z=E+0,B=E+1,q=E+2;z[N++]=Z,z[N++]=B,z[N++]=B,z[N++]=q,z[N++]=q,z[N++]=Z}}U.version=y;const O=f.get(b);O&&t.remove(O),f.set(b,U)}function x(b){const C=f.get(b);if(C){const S=b.index;S!==null&&C.version<S.version&&v(b)}else v(b);return f.get(b)}function M(){for(const b in l){const C=l[b].deref();C!==void 0&&p(C)}}return{get:m,update:_,getWireframeAttribute:x,dispose:M}}function dR(o,t,i){let s;function l(v){s=v}let f,d;function h(v){f=v.type,d=v.bytesPerElement}function p(v,x){o.drawElements(s,x,f,v*d),i.update(x,s,1)}function m(v,x,M){M!==0&&(o.drawElementsInstanced(s,x,f,v*d,M),i.update(x,s,M))}function _(v,x,M){if(M===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,x,0,f,v,0,M);let C=0;for(let S=0;S<M;S++)C+=x[S];i.update(C,s,1)}this.setMode=l,this.setIndex=h,this.render=p,this.renderInstances=m,this.renderMultiDraw=_}function hR(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(f/3);break;case o.LINES:i.lines+=h*(f/2);break;case o.LINE_STRIP:i.lines+=h*(f-1);break;case o.LINE_LOOP:i.lines+=h*f;break;case o.POINTS:i.points+=h*f;break;default:Gt("WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function pR(o,t,i){const s=new WeakMap,l=new mn;function f(d,h,p){const m=d.morphTargetInfluences,_=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=_!==void 0?_.length:0;let x=s.get(h);if(x===void 0||x.count!==v){let B=function(){N.dispose(),s.delete(h),h.removeEventListener("dispose",B)};var M=B;x!==void 0&&x.texture.dispose();const b=h.morphAttributes.position!==void 0,C=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],D=h.morphAttributes.normal||[],I=h.morphAttributes.color||[];let U=0;b===!0&&(U=1),C===!0&&(U=2),S===!0&&(U=3);let z=h.attributes.position.count*U,O=1;z>t.maxTextureSize&&(O=Math.ceil(z/t.maxTextureSize),z=t.maxTextureSize);const E=new Float32Array(z*O*4*v),N=new Xx(E,z,O,v);N.type=ra,N.needsUpdate=!0;const Z=U*4;for(let q=0;q<v;q++){const J=y[q],ce=D[q],G=I[q],ee=z*O*4*q;for(let Y=0;Y<J.count;Y++){const V=Y*Z;b===!0&&(l.fromBufferAttribute(J,Y),E[ee+V+0]=l.x,E[ee+V+1]=l.y,E[ee+V+2]=l.z,E[ee+V+3]=0),C===!0&&(l.fromBufferAttribute(ce,Y),E[ee+V+4]=l.x,E[ee+V+5]=l.y,E[ee+V+6]=l.z,E[ee+V+7]=0),S===!0&&(l.fromBufferAttribute(G,Y),E[ee+V+8]=l.x,E[ee+V+9]=l.y,E[ee+V+10]=l.z,E[ee+V+11]=G.itemSize===4?l.w:1)}}x={count:v,texture:N,size:new zt(z,O)},s.set(h,x),h.addEventListener("dispose",B)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let b=0;for(let S=0;S<m.length;S++)b+=m[S];const C=h.morphTargetsRelative?1:1-b;p.getUniforms().setValue(o,"morphTargetBaseInfluence",C),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:f}}function mR(o,t,i,s,l){let f=new WeakMap;function d(m){const _=l.render.frame,v=m.geometry,x=t.get(m,v);if(f.get(x)!==_&&(t.update(x),f.set(x,_)),m.isInstancedMesh&&(m.hasEventListener("dispose",p)===!1&&m.addEventListener("dispose",p),f.get(m)!==_&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),f.set(m,_))),m.isSkinnedMesh){const M=m.skeleton;f.get(M)!==_&&(M.update(),f.set(M,_))}return x}function h(){f=new WeakMap}function p(m){const _=m.target;_.removeEventListener("dispose",p),s.releaseStatesOfObject(_),i.remove(_.instanceMatrix),_.instanceColor!==null&&i.remove(_.instanceColor)}return{update:d,dispose:h}}const gR={[yx]:"LINEAR_TONE_MAPPING",[Mx]:"REINHARD_TONE_MAPPING",[Ex]:"CINEON_TONE_MAPPING",[bx]:"ACES_FILMIC_TONE_MAPPING",[Ax]:"AGX_TONE_MAPPING",[Rx]:"NEUTRAL_TONE_MAPPING",[Tx]:"CUSTOM_TONE_MAPPING"};function vR(o,t,i,s,l,f){const d=new oa(t,i,{type:o,depthBuffer:l,stencilBuffer:f,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,p=null,m=null;const _=new Ni;_.setAttribute("position",new mi([-1,3,0,-1,-1,0,3,-1,0],3)),_.setAttribute("uv",new mi([0,2,0,0,2,0],2));const v=new uT({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),x=new es(_,v),M=new dT(-1,1,1,-1,0,1);let b=null,C=null,S=!1,y,D=null,I=[],U=!1;this.setSize=function(z,O){d.setSize(z,O),h!==null&&h.setSize(z,O),p!==null&&p.setSize(z,O);for(let E=0;E<I.length;E++){const N=I[E];N.setSize&&N.setSize(z,O)}},this.setEffects=function(z){I=z,U=I.length>0&&I[0].isRenderPass===!0;const O=d.width,E=d.height;I.length>0&&h===null&&(h=new oa(O,E,{type:ca,depthBuffer:!1,stencilBuffer:!1}),p=new oa(O,E,{type:ca,depthBuffer:!1,stencilBuffer:!1}));const N=l===!0&&I.some(Z=>Z.needsDepthTexture===!0);N!==(d.depthTexture!==null)&&(N===!0&&m===null&&(m=new uo(O,E),f===!0&&(m.format=Sr,m.type=lo)),d.dispose(),d.depthTexture=N?m:null,d.resolveDepthBuffer=N,d.storeMultisampledDepthBuffer=N);for(let Z=0;Z<I.length;Z++){const B=I[Z];B.setSize&&B.setSize(O,E),N&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(m)}},this.begin=function(z,O){if(S||z.toneMapping===La&&I.length===0)return!1;if(D=O,O!==null){const E=O.width,N=O.height;(d.width!==E||d.height!==N)&&this.setSize(E,N)}return U===!1&&z.setRenderTarget(d),y=z.toneMapping,z.toneMapping=La,!0},this.hasRenderPass=function(){return U},this.end=function(z,O){z.toneMapping=y,S=!0;let E=d,N=h;for(let Z=0;Z<I.length;Z++){const B=I[Z];B.enabled!==!1&&(B.render(z,N,E,O),B.needsSwap!==!1&&(E=N,N=N===h?p:h))}if(b!==z.outputColorSpace||C!==z.toneMapping){b=z.outputColorSpace,C=z.toneMapping,v.defines={},Ut.getTransfer(b)===Zt&&(v.defines.SRGB_TRANSFER="");const Z=gR[C];Z&&(v.defines[Z]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=E.texture,z.setRenderTarget(D),z.render(x,M),D=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){d.dispose(),h!==null&&h.dispose(),p!==null&&p.dispose(),_.dispose(),v.dispose()}}const aS=new Yn,rS=new uo(1,1),sS=new Kx(1),oS=new Xx,lS=new Pb,uS=new jx,$_=[],ex=[],tx=new Float32Array(16),nx=new Float32Array(9),ix=new Float32Array(4);function mo(o,t,i){const s=o[0];if(s<=0||s>0)return o;const l=t*i;let f=$_[l];if(f===void 0&&(f=new Float32Array(l),$_[l]=f),t!==0){s.toArray(f,0);for(let d=1,h=0;d!==t;++d)h+=i,o[d].toArray(f,h)}return f}function bn(o,t){if(o.length!==t.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==t[i])return!1;return!0}function Tn(o,t){for(let i=0,s=t.length;i<s;i++)o[i]=t[i]}function Gc(o,t){let i=ex[t];i===void 0&&(i=new Int32Array(t),ex[t]=i);for(let s=0;s!==t;++s)i[s]=o.allocateTextureUnit();return i}function _R(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function xR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(bn(i,t))return;o.uniform2fv(this.addr,t),Tn(i,t)}}function SR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(bn(i,t))return;o.uniform3fv(this.addr,t),Tn(i,t)}}function yR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(bn(i,t))return;o.uniform4fv(this.addr,t),Tn(i,t)}}function MR(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(bn(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),Tn(i,t)}else{if(bn(i,s))return;ix.set(s),o.uniformMatrix2fv(this.addr,!1,ix),Tn(i,s)}}function ER(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(bn(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),Tn(i,t)}else{if(bn(i,s))return;nx.set(s),o.uniformMatrix3fv(this.addr,!1,nx),Tn(i,s)}}function bR(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(bn(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),Tn(i,t)}else{if(bn(i,s))return;tx.set(s),o.uniformMatrix4fv(this.addr,!1,tx),Tn(i,s)}}function TR(o,t){const i=this.cache;i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function AR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(bn(i,t))return;o.uniform2iv(this.addr,t),Tn(i,t)}}function RR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(bn(i,t))return;o.uniform3iv(this.addr,t),Tn(i,t)}}function CR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(bn(i,t))return;o.uniform4iv(this.addr,t),Tn(i,t)}}function wR(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function NR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(bn(i,t))return;o.uniform2uiv(this.addr,t),Tn(i,t)}}function DR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(bn(i,t))return;o.uniform3uiv(this.addr,t),Tn(i,t)}}function UR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(bn(i,t))return;o.uniform4uiv(this.addr,t),Tn(i,t)}}function Vc(o){return o.version===0&&(o.compareFunction=Fx,o.needsUpdate=!0),o}function LR(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?f=Vc(rS):f=aS,i.setTexture2D(t||f,l)}function OR(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||lS,l)}function PR(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_CUBE_SHADOW?f=Vc(sS):f=uS,i.setTextureCube(t||f,l)}function IR(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||oS,l)}function zR(o){switch(o){case 5126:return _R;case 35664:return xR;case 35665:return SR;case 35666:return yR;case 35674:return MR;case 35675:return ER;case 35676:return bR;case 5124:case 35670:return TR;case 35667:case 35671:return AR;case 35668:case 35672:return RR;case 35669:case 35673:return CR;case 5125:return wR;case 36294:return NR;case 36295:return DR;case 36296:return UR;case 35678:case 36198:case 36298:case 36306:case 35682:return LR;case 35679:case 36299:case 36307:return OR;case 35680:case 36300:case 36308:case 36293:return PR;case 36289:case 36303:case 36311:case 36292:return IR}}function FR(o,t){o.uniform1fv(this.addr,t)}function BR(o,t){const i=mo(t,this.size,2);o.uniform2fv(this.addr,i)}function HR(o,t){const i=mo(t,this.size,3);o.uniform3fv(this.addr,i)}function GR(o,t){const i=mo(t,this.size,4);o.uniform4fv(this.addr,i)}function VR(o,t){const i=mo(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function XR(o,t){const i=mo(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function kR(o,t){const i=mo(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function WR(o,t){o.uniform1iv(this.addr,t)}function qR(o,t){o.uniform2iv(this.addr,t)}function YR(o,t){o.uniform3iv(this.addr,t)}function ZR(o,t){o.uniform4iv(this.addr,t)}function jR(o,t){o.uniform1uiv(this.addr,t)}function KR(o,t){o.uniform2uiv(this.addr,t)}function QR(o,t){o.uniform3uiv(this.addr,t)}function JR(o,t){o.uniform4uiv(this.addr,t)}function $R(o,t,i){const s=this.cache,l=t.length,f=Gc(i,l);bn(s,f)||(o.uniform1iv(this.addr,f),Tn(s,f));let d;this.type===o.SAMPLER_2D_SHADOW?d=Vc(rS):d=aS;for(let h=0;h!==l;++h)i.setTexture2D(t[h]||d,f[h])}function eC(o,t,i){const s=this.cache,l=t.length,f=Gc(i,l);bn(s,f)||(o.uniform1iv(this.addr,f),Tn(s,f));for(let d=0;d!==l;++d)i.setTexture3D(t[d]||lS,f[d])}function tC(o,t,i){const s=this.cache,l=t.length,f=Gc(i,l);bn(s,f)||(o.uniform1iv(this.addr,f),Tn(s,f));let d;this.type===o.SAMPLER_CUBE_SHADOW?d=Vc(sS):d=uS;for(let h=0;h!==l;++h)i.setTextureCube(t[h]||d,f[h])}function nC(o,t,i){const s=this.cache,l=t.length,f=Gc(i,l);bn(s,f)||(o.uniform1iv(this.addr,f),Tn(s,f));for(let d=0;d!==l;++d)i.setTexture2DArray(t[d]||oS,f[d])}function iC(o){switch(o){case 5126:return FR;case 35664:return BR;case 35665:return HR;case 35666:return GR;case 35674:return VR;case 35675:return XR;case 35676:return kR;case 5124:case 35670:return WR;case 35667:case 35671:return qR;case 35668:case 35672:return YR;case 35669:case 35673:return ZR;case 5125:return jR;case 36294:return KR;case 36295:return QR;case 36296:return JR;case 35678:case 36198:case 36298:case 36306:case 35682:return $R;case 35679:case 36299:case 36307:return eC;case 35680:case 36300:case 36308:case 36293:return tC;case 36289:case 36303:case 36311:case 36292:return nC}}class aC{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=zR(i.type)}}class rC{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=iC(i.type)}}class sC{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let f=0,d=l.length;f!==d;++f){const h=l[f];h.setValue(t,i[h.id],s)}}}const Yh=/(\w+)(\])?(\[|\.)?/g;function ax(o,t){o.seq.push(t),o.map[t.id]=t}function oC(o,t,i){const s=o.name,l=s.length;for(Yh.lastIndex=0;;){const f=Yh.exec(s),d=Yh.lastIndex;let h=f[1];const p=f[2]==="]",m=f[3];if(p&&(h=h|0),m===void 0||m==="["&&d+2===l){ax(i,m===void 0?new aC(h,o,t):new rC(h,o,t));break}else{let v=i.map[h];v===void 0&&(v=new sC(h),ax(i,v)),i=v}}}class Cc{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let d=0;d<s;++d){const h=t.getActiveUniform(i,d),p=t.getUniformLocation(i,h.name);oC(h,p,this)}const l=[],f=[];for(const d of this.seq)d.type===t.SAMPLER_2D_SHADOW||d.type===t.SAMPLER_CUBE_SHADOW||d.type===t.SAMPLER_2D_ARRAY_SHADOW?l.push(d):f.push(d);l.length>0&&(this.seq=l.concat(f))}setValue(t,i,s,l){const f=this.map[i];f!==void 0&&f.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let f=0,d=i.length;f!==d;++f){const h=i[f],p=s[h.id];p.needsUpdate!==!1&&h.setValue(t,p.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,f=t.length;l!==f;++l){const d=t[l];d.id in i&&s.push(d)}return s}}function rx(o,t,i){const s=o.createShader(t);return o.shaderSource(s,i),o.compileShader(s),s}const lC=37297;let uC=0;function cC(o,t){const i=o.split(`
`),s=[],l=Math.max(t-6,0),f=Math.min(t+6,i.length);for(let d=l;d<f;d++){const h=d+1;s.push(`${h===t?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const sx=new ht;function fC(o){Ut._getMatrix(sx,Ut.workingColorSpace,o);const t=`mat3( ${sx.elements.map(i=>i.toFixed(4))} )`;switch(Ut.getTransfer(o)){case Uc:return[t,"LinearTransferOETF"];case Zt:return[t,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function ox(o,t,i){const s=o.getShaderParameter(t,o.COMPILE_STATUS),f=(o.getShaderInfoLog(t)||"").trim();if(s&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+f+`

`+cC(o.getShaderSource(t),h)}else return f}function dC(o,t){const i=fC(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const hC={[yx]:"Linear",[Mx]:"Reinhard",[Ex]:"Cineon",[bx]:"ACESFilmic",[Ax]:"AgX",[Rx]:"Neutral",[Tx]:"Custom"};function pC(o,t){const i=hC[t];return i===void 0?(ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const yc=new oe;function mC(){Ut.getLuminanceCoefficients(yc);const o=yc.x.toFixed(4),t=yc.y.toFixed(4),i=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gC(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_l).join(`
`)}function vC(o){const t=[];for(const i in o){const s=o[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function _C(o,t){const i={},s=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const f=o.getActiveAttrib(t,l),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),i[d]={type:f.type,location:o.getAttribLocation(t,d),locationSize:h}}return i}function _l(o){return o!==""}function lx(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ux(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const xC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ip(o){return o.replace(xC,SC)}function SC(o,t){const i=St[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ip(i)}const yC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cx(o){return o.replace(yC,MC)}function MC(o,t,i,s){let l="";for(let f=parseInt(t);f<parseInt(i);f++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function fx(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const EC={[Mc]:"SHADOWMAP_TYPE_PCF",[vl]:"SHADOWMAP_TYPE_VSM"};function bC(o){return EC[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const TC={[Ml]:"ENVMAP_MODE_REFRACTION"};function AC(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":TC[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const RC={[Sx]:"ENVMAP_BLENDING_MULTIPLY",[JE]:"ENVMAP_BLENDING_MIX",[$E]:"ENVMAP_BLENDING_ADD"};function CC(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":RC[o.combine]||"ENVMAP_BLENDING_NONE"}function wC(o,t,i,s){const l=o.getContext(),f=i.defines;let d=i.vertexShader,h=i.fragmentShader;const p=bC(i),m=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",_=AC(i),v=CC(i),x=gC(i),M=vC(f),b=l.createProgram();let C,S,y=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(C=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M].filter(_l).join(`
`),C.length>0&&(C+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M].filter(_l).join(`
`),S.length>0&&(S+=`
`)):(C=[fx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_l).join(`
`),S=[fx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+_:"",i.envMap?"#define "+v:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==La?"#define TONE_MAPPING":"",i.toneMapping!==La?St.tonemapping_pars_fragment:"",i.toneMapping!==La?pC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,dC("linearToOutputTexel",i.outputColorSpace),mC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(_l).join(`
`)),d=Ip(d),d=lx(d,i),d=ux(d,i),h=Ip(h),h=lx(h,i),h=ux(h,i),d=cx(d),h=cx(h),i.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,C=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,S=["#define varying in",i.glslVersion===x_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===x_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const D=y+C+d,I=y+S+h,U=rx(l,l.VERTEX_SHADER,D),z=rx(l,l.FRAGMENT_SHADER,I);l.attachShader(b,U),l.attachShader(b,z),i.index0AttributeName!==void 0?l.bindAttribLocation(b,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(b,0,"position"),l.linkProgram(b);function O(B){if(o.debug.checkShaderErrors){const q=l.getProgramInfoLog(b)||"",J=l.getShaderInfoLog(U)||"",ce=l.getShaderInfoLog(z)||"",G=q.trim(),ee=J.trim(),Y=ce.trim();let V=!0,ue=!0;if(l.getProgramParameter(b,l.LINK_STATUS)===!1)if(V=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,b,U,z);else{const ne=ox(l,U,"vertex"),de=ox(l,z,"fragment");Gt("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(b,l.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+G+`
`+ne+`
`+de)}else G!==""?ut("WebGLProgram: Program Info Log:",G):(ee===""||Y==="")&&(ue=!1);ue&&(B.diagnostics={runnable:V,programLog:G,vertexShader:{log:ee,prefix:C},fragmentShader:{log:Y,prefix:S}})}l.deleteShader(U),l.deleteShader(z),E=new Cc(l,b),N=_C(l,b)}let E;this.getUniforms=function(){return E===void 0&&O(this),E};let N;this.getAttributes=function(){return N===void 0&&O(this),N};let Z=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Z===!1&&(Z=l.getProgramParameter(b,lC)),Z},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(b),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=uC++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=U,this.fragmentShader=z,this}let NC=0;class DC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,i,s){const l=this._getShaderCacheForMaterial(t);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new UC(t),i.set(t,s)),s}}class UC{constructor(t){this.id=NC++,this.code=t,this.usedTimes=0}}function LC(o){return o===Jr||o===wc||o===Nc}function OC(o,t,i,s,l,f){const d=new kx,h=new DC,p=new Set,m=[],_=new Map,v=s.logarithmicDepthBuffer,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(E){return p.add(E),E===0?"uv":`uv${E}`}function b(E,N,Z,B,q,J){const ce=B.fog,G=q.geometry,ee=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,Y=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,V=t.get(E.envMap||ee,Y),ue=x[E.type];let ne=s.precision;E.precision!==null&&(ne=s.getMaxPrecision(E.precision),ne!==E.precision&&ut("WebGLProgram.getParameters:",E.precision,"not supported, using",ne,"instead."));const de=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ye=de!==void 0?de.length:0;let ze=0;G.morphAttributes.position!==void 0&&(ze=1),G.morphAttributes.normal!==void 0&&(ze=2),G.morphAttributes.color!==void 0&&(ze=3);let et,w,$,me;if(ue){const Ve=aa[ue];et=Ve.vertexShader,w=Ve.fragmentShader}else{et=E.vertexShader,w=E.fragmentShader;const Ve=h.getVertexShaderStage(E),Ft=h.getFragmentShaderStage(E);h.update(E,Ve,Ft),$=Ve.id,me=Ft.id}const Ee=o.getRenderTarget(),be=o.state.buffers.depth.getReversed(),Pe=q.isInstancedMesh===!0,tt=q.isBatchedMesh===!0,Me=!!E.map,Ge=!!E.matcap,vt=!!V,dt=vt&&V.isPMREMTexture===!0,Qt=!!E.aoMap,Pt=!!E.lightMap,Nt=!!E.bumpMap&&E.wireframe===!1,at=!!E.normalMap,an=!!E.displacementMap,Qe=!!E.emissiveMap,Je=!!E.metalnessMap,Jt=!!E.roughnessMap,It=E.anisotropy>0,W=E.clearcoat>0,on=E.diffuseRoughness>0,Et=E.dispersion>0,Vt=E.retroreflectivity>0,Fe=E.iridescence>0,jt=E.sheen>0,nt=E.transmission>0,ot=It&&!!E.anisotropyMap,L=W&&!!E.clearcoatMap,T=W&&!!E.clearcoatNormalMap,ie=W&&!!E.clearcoatRoughnessMap,Ae=on&&!!E.diffuseRoughnessMap,Se=Fe&&!!E.iridescenceMap,Ne=Fe&&!!E.iridescenceThicknessMap,Oe=jt&&!!E.sheenColorMap,he=jt&&!!E.sheenRoughnessMap,ve=!!E.specularMap,De=!!E.specularColorMap,F=!!E.specularIntensityMap,ge=nt&&!!E.transmissionMap,pe=nt&&!!E.thicknessMap,Ue=!!E.gradientMap,Re=!!E.alphaMap,Le=E.alphaTest>0,Ke=!!E.alphaHash,it=!!E.extensions;let Te=La;E.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(Te=o.toneMapping);const We=dt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,pt={shaderID:ue,shaderType:E.type,shaderName:E.name,vertexShader:et,fragmentShader:w,defines:E.defines,customVertexShaderID:$,customFragmentShaderID:me,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:ne,batching:tt,batchingColor:tt&&q._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&q.instanceColor!==null,instancingMorph:Pe&&q.morphTexture!==null,outputColorSpace:Ee===null?o.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:Ut.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:Me,matcap:Ge,envMap:vt,envMapMode:vt&&V.mapping,envMapPMREM:dt,envMapMaxLod:dt?We.length-1:null,envMapSize:dt?We[0].width:null,aoMap:Qt,lightMap:Pt,bumpMap:Nt,normalMap:at,displacementMap:an,emissiveMap:Qe,normalMapObjectSpace:at&&E.normalMapType===nb,normalMapTangentSpace:at&&E.normalMapType===__,packedNormalMap:at&&E.normalMapType===__&&LC(E.normalMap.format),metalnessMap:Je,roughnessMap:Jt,anisotropy:It,anisotropyMap:ot,clearcoat:W,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:ie,diffuseRoughness:on,diffuseRoughnessMap:Ae,dispersion:Et,retroreflection:Vt,iridescence:Fe,iridescenceMap:Se,iridescenceThicknessMap:Ne,sheen:jt,sheenColorMap:Oe,sheenRoughnessMap:he,specularMap:ve,specularColorMap:De,specularIntensityMap:F,transmission:nt,transmissionMap:ge,thicknessMap:pe,gradientMap:Ue,opaque:E.transparent===!1&&E.blending===yr&&E.alphaToCoverage===!1,alphaMap:Re,alphaTest:Le,alphaHash:Ke,combine:E.combine,mapUv:Me&&M(E.map.channel),aoMapUv:Qt&&M(E.aoMap.channel),lightMapUv:Pt&&M(E.lightMap.channel),bumpMapUv:Nt&&M(E.bumpMap.channel),normalMapUv:at&&M(E.normalMap.channel),displacementMapUv:an&&M(E.displacementMap.channel),emissiveMapUv:Qe&&M(E.emissiveMap.channel),metalnessMapUv:Je&&M(E.metalnessMap.channel),roughnessMapUv:Jt&&M(E.roughnessMap.channel),anisotropyMapUv:ot&&M(E.anisotropyMap.channel),clearcoatMapUv:L&&M(E.clearcoatMap.channel),clearcoatNormalMapUv:T&&M(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&M(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ae&&M(E.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&M(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&M(E.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&M(E.sheenColorMap.channel),sheenRoughnessMapUv:he&&M(E.sheenRoughnessMap.channel),specularMapUv:ve&&M(E.specularMap.channel),specularColorMapUv:De&&M(E.specularColorMap.channel),specularIntensityMapUv:F&&M(E.specularIntensityMap.channel),transmissionMapUv:ge&&M(E.transmissionMap.channel),thicknessMapUv:pe&&M(E.thicknessMap.channel),alphaMapUv:Re&&M(E.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(at||It),vertexNormals:!!G.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!G.attributes.uv&&(Me||Re),fog:!!ce,useFog:E.fog===!0,fogExp2:!!ce&&ce.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||G.attributes.normal===void 0&&at===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:be,skinning:q.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:ze,numSunLights:N.sun.length,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numSunLightShadows:N.sunShadowMap.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbes:N.numLightProbes,numLightProbeGrids:J.filter(Ve=>Ve.texture!==null).length,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:E.dithering,shadowMapEnabled:o.shadowMap.enabled&&Z.length>0,shadowMapType:o.shadowMap.type,toneMapping:Te,decodeVideoTexture:Me&&E.map.isVideoTexture===!0&&Ut.getTransfer(E.map.colorSpace)===Zt,decodeVideoTextureEmissive:Qe&&E.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(E.emissiveMap.colorSpace)===Zt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Da,flipSided:E.side===ii,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:it&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&E.extensions.multiDraw===!0||tt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return pt.vertexUv1s=p.has(1),pt.vertexUv2s=p.has(2),pt.vertexUv3s=p.has(3),p.clear(),pt}function C(E){const N=[];if(E.shaderID?N.push(E.shaderID):(N.push(E.customVertexShaderID),N.push(E.customFragmentShaderID)),E.defines!==void 0)for(const Z in E.defines)N.push(Z),N.push(E.defines[Z]);return E.isRawShaderMaterial===!1&&(S(N,E),y(N,E),N.push(o.outputColorSpace)),N.push(E.customProgramCacheKey),N.join()}function S(E,N){E.push(N.precision),E.push(N.outputColorSpace),E.push(N.envMapMode),E.push(N.envMapPMREM),E.push(N.envMapMaxLod),E.push(N.envMapSize),E.push(N.mapUv),E.push(N.alphaMapUv),E.push(N.lightMapUv),E.push(N.aoMapUv),E.push(N.bumpMapUv),E.push(N.normalMapUv),E.push(N.displacementMapUv),E.push(N.emissiveMapUv),E.push(N.metalnessMapUv),E.push(N.roughnessMapUv),E.push(N.anisotropyMapUv),E.push(N.clearcoatMapUv),E.push(N.clearcoatNormalMapUv),E.push(N.clearcoatRoughnessMapUv),E.push(N.diffuseRoughnessMapUv),E.push(N.iridescenceMapUv),E.push(N.iridescenceThicknessMapUv),E.push(N.sheenColorMapUv),E.push(N.sheenRoughnessMapUv),E.push(N.specularMapUv),E.push(N.specularColorMapUv),E.push(N.specularIntensityMapUv),E.push(N.transmissionMapUv),E.push(N.thicknessMapUv),E.push(N.combine),E.push(N.fogExp2),E.push(N.sizeAttenuation),E.push(N.morphTargetsCount),E.push(N.numSunLights),E.push(N.numDirLights),E.push(N.numPointLights),E.push(N.numSpotLights),E.push(N.numSpotLightMaps),E.push(N.numHemiLights),E.push(N.numRectAreaLights),E.push(N.numSunLightShadows),E.push(N.numDirLightShadows),E.push(N.numPointLightShadows),E.push(N.numSpotLightShadows),E.push(N.numSpotLightShadowsWithMaps),E.push(N.numLightProbes),E.push(N.numLightProbeGrids),E.push(N.shadowMapType),E.push(N.toneMapping),E.push(N.numClippingPlanes),E.push(N.numClipIntersection),E.push(N.depthPacking)}function y(E,N){d.disableAll(),N.instancing&&d.enable(0),N.instancingColor&&d.enable(1),N.instancingMorph&&d.enable(2),N.matcap&&d.enable(3),N.envMap&&d.enable(4),N.normalMapObjectSpace&&d.enable(5),N.normalMapTangentSpace&&d.enable(6),N.clearcoat&&d.enable(7),N.iridescence&&d.enable(8),N.alphaTest&&d.enable(9),N.vertexColors&&d.enable(10),N.vertexAlphas&&d.enable(11),N.vertexUv1s&&d.enable(12),N.vertexUv2s&&d.enable(13),N.vertexUv3s&&d.enable(14),N.vertexTangents&&d.enable(15),N.anisotropy&&d.enable(16),N.alphaHash&&d.enable(17),N.batching&&d.enable(18),N.dispersion&&d.enable(19),N.retroreflection&&d.enable(24),N.diffuseRoughness&&d.enable(25),N.batchingColor&&d.enable(20),N.gradientMap&&d.enable(21),N.packedNormalMap&&d.enable(22),N.vertexNormals&&d.enable(23),E.push(d.mask),d.disableAll(),N.fog&&d.enable(0),N.useFog&&d.enable(1),N.flatShading&&d.enable(2),N.logarithmicDepthBuffer&&d.enable(3),N.reversedDepthBuffer&&d.enable(4),N.skinning&&d.enable(5),N.morphTargets&&d.enable(6),N.morphNormals&&d.enable(7),N.morphColors&&d.enable(8),N.premultipliedAlpha&&d.enable(9),N.shadowMapEnabled&&d.enable(10),N.doubleSided&&d.enable(11),N.flipSided&&d.enable(12),N.useDepthPacking&&d.enable(13),N.dithering&&d.enable(14),N.transmission&&d.enable(15),N.sheen&&d.enable(16),N.opaque&&d.enable(17),N.pointsUvs&&d.enable(18),N.decodeVideoTexture&&d.enable(19),N.decodeVideoTextureEmissive&&d.enable(20),N.alphaToCoverage&&d.enable(21),N.numLightProbeGrids>0&&d.enable(22),N.hasPositionAttribute&&d.enable(23),E.push(d.mask)}function D(E){const N=x[E.type];let Z;if(N){const B=aa[N];Z=sT.clone(B.uniforms)}else Z=E.uniforms;return Z}function I(E,N){let Z=_.get(N);return Z!==void 0?++Z.usedTimes:(Z=new wC(o,N,E,l),m.push(Z),_.set(N,Z)),Z}function U(E){if(--E.usedTimes===0){const N=m.indexOf(E);m[N]=m[m.length-1],m.pop(),_.delete(E.cacheKey),E.destroy()}}function z(E){h.remove(E)}function O(){h.dispose()}return{getParameters:b,getProgramCacheKey:C,getUniforms:D,acquireProgram:I,releaseProgram:U,releaseShaderCache:z,programs:m,dispose:O}}function PC(){let o=new WeakMap;function t(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function l(d,h,p){o.get(d)[h]=p}function f(){o=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:f}}function IC(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.materialVariant!==t.materialVariant?o.materialVariant-t.materialVariant:o.z!==t.z?o.z-t.z:o.id-t.id}function dx(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function hx(){const o=[];let t=0;const i=[],s=[],l=[];function f(){t=0,i.length=0,s.length=0,l.length=0}function d(x){let M=0;return x.isInstancedMesh&&(M+=2),x.isSkinnedMesh&&(M+=1),M}function h(x,M,b,C,S,y){let D=o[t];return D===void 0?(D={id:x.id,object:x,geometry:M,material:b,materialVariant:d(x),groupOrder:C,renderOrder:x.renderOrder,z:S,group:y},o[t]=D):(D.id=x.id,D.object=x,D.geometry=M,D.material=b,D.materialVariant=d(x),D.groupOrder=C,D.renderOrder=x.renderOrder,D.z=S,D.group=y),t++,D}function p(x,M,b,C,S,y,D){D.reversedDepth===!0&&(S=-S);const I=h(x,M,b,C,S,y);b.transmission>0?s.push(I):b.transparent===!0?l.push(I):i.push(I)}function m(x,M,b,C,S,y){const D=h(x,M,b,C,S,y);b.transmission>0?s.unshift(D):b.transparent===!0?l.unshift(D):i.unshift(D)}function _(x,M){i.length>1&&i.sort(x||IC),s.length>1&&s.sort(M||dx),l.length>1&&l.sort(M||dx)}function v(){for(let x=t,M=o.length;x<M;x++){const b=o[x];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:i,transmissive:s,transparent:l,init:f,push:p,unshift:m,finish:v,sort:_}}function zC(){let o=new WeakMap;function t(s,l){const f=o.get(s);let d;return f===void 0?(d=new hx,o.set(s,[d])):l>=f.length?(d=new hx,f.push(d)):d=f[l],d}function i(){o=new WeakMap}return{get:t,dispose:i}}function FC(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new oe,color:new Rt};break;case"SpotLight":i={position:new oe,direction:new oe,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new oe,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new oe,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":i={color:new Rt,position:new oe,halfWidth:new oe,halfHeight:new oe};break}return o[t.id]=i,i}}}function BC(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let HC=0;function GC(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function VC(o){const t=new FC,i=BC(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new oe);const l=new oe,f=new sn,d=new sn;function h(m){let _=0,v=0,x=0;for(let J=0;J<9;J++)s.probe[J].set(0,0,0);let M=0,b=0,C=0,S=0,y=0,D=0,I=0,U=0,z=0,O=0,E=0,N=0,Z=0,B=0;m.sort(GC);for(let J=0,ce=m.length;J<ce;J++){const G=m[J],ee=G.color,Y=G.intensity,V=G.distance;let ue=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===Jr?ue=G.shadow.map.texture:ue=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)_+=ee.r*Y,v+=ee.g*Y,x+=ee.b*Y;else if(G.isLightProbe){for(let ne=0;ne<9;ne++)s.probe[ne].addScaledVector(G.sh.coefficients[ne],Y);B++}else if(G.isSunLight){const ne=t.get(G);if(ne.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const de=G.shadow,ye=i.get(G);ye.shadowIntensity=de.intensity,ye.shadowBias=de.bias,ye.shadowNormalBias=de.normalBias,ye.shadowRadius=de.radius,ye.shadowMapSize.copy(de.mapSize).multiply(de.getFrameExtents()),s.sunShadow[b]=ye,s.sunShadowMap[b]=ue;const ze=de.getViewportCount();for(let et=0;et<ze;et++)s.sunShadowMatrix[C+et]=de.getMatrix(et),s.sunShadowCascade[C+et]=de._cascadeData[et];C+=ze,b++}s.sun[M]=ne,M++}else if(G.isDirectionalLight){const ne=t.get(G);if(ne.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const de=G.shadow,ye=i.get(G);ye.shadowIntensity=de.intensity,ye.shadowBias=de.bias,ye.shadowNormalBias=de.normalBias,ye.shadowRadius=de.radius,ye.shadowMapSize=de.mapSize,s.directionalShadow[S]=ye,s.directionalShadowMap[S]=ue,s.directionalShadowMatrix[S]=G.shadow.matrix,z++}s.directional[S]=ne,S++}else if(G.isSpotLight){const ne=t.get(G);ne.position.setFromMatrixPosition(G.matrixWorld),ne.color.copy(ee).multiplyScalar(Y),ne.distance=V,ne.coneCos=Math.cos(G.angle),ne.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),ne.decay=G.decay,s.spot[D]=ne;const de=G.shadow;if(G.map&&(s.spotLightMap[N]=G.map,N++,de.updateMatrices(G),G.castShadow&&Z++),s.spotLightMatrix[D]=de.matrix,G.castShadow){const ye=i.get(G);ye.shadowIntensity=de.intensity,ye.shadowBias=de.bias,ye.shadowNormalBias=de.normalBias,ye.shadowRadius=de.radius,ye.shadowMapSize=de.mapSize,s.spotShadow[D]=ye,s.spotShadowMap[D]=ue,E++}D++}else if(G.isRectAreaLight){const ne=t.get(G);ne.color.copy(ee).multiplyScalar(Y),ne.halfWidth.set(G.width*.5,0,0),ne.halfHeight.set(0,G.height*.5,0),s.rectArea[I]=ne,I++}else if(G.isPointLight){const ne=t.get(G);if(ne.color.copy(G.color).multiplyScalar(G.intensity),ne.distance=G.distance,ne.decay=G.decay,G.castShadow){const de=G.shadow,ye=i.get(G);ye.shadowIntensity=de.intensity,ye.shadowBias=de.bias,ye.shadowNormalBias=de.normalBias,ye.shadowRadius=de.radius,ye.shadowMapSize=de.mapSize,ye.shadowCameraNear=de.camera.near,ye.shadowCameraFar=de.camera.far,s.pointShadow[y]=ye,s.pointShadowMap[y]=ue,s.pointShadowMatrix[y]=G.shadow.matrix,O++}s.point[y]=ne,y++}else if(G.isHemisphereLight){const ne=t.get(G);ne.skyColor.copy(G.color).multiplyScalar(Y),ne.groundColor.copy(G.groundColor).multiplyScalar(Y),s.hemi[U]=ne,U++}}I>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Xe.LTC_FLOAT_1,s.rectAreaLTC2=Xe.LTC_FLOAT_2):(s.rectAreaLTC1=Xe.LTC_HALF_1,s.rectAreaLTC2=Xe.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=v,s.ambient[2]=x;const q=s.hash;(q.sunLength!==M||q.directionalLength!==S||q.pointLength!==y||q.spotLength!==D||q.rectAreaLength!==I||q.hemiLength!==U||q.numSunShadows!==b||q.numDirectionalShadows!==z||q.numPointShadows!==O||q.numSpotShadows!==E||q.numSpotMaps!==N||q.numLightProbes!==B)&&(s.sun.length=M,s.directional.length=S,s.spot.length=D,s.rectArea.length=I,s.point.length=y,s.hemi.length=U,s.sunShadow.length=b,s.sunShadowMap.length=b,s.sunShadowMatrix.length=C,s.sunShadowCascade.length=C,s.directionalShadow.length=z,s.directionalShadowMap.length=z,s.directionalShadowMatrix.length=z,s.pointShadow.length=O,s.pointShadowMap.length=O,s.pointShadowMatrix.length=O,s.spotShadow.length=E,s.spotShadowMap.length=E,s.spotLightMatrix.length=E+N-Z,s.spotLightMap.length=N,s.numSpotLightShadowsWithMaps=Z,s.numLightProbes=B,q.sunLength=M,q.directionalLength=S,q.pointLength=y,q.spotLength=D,q.rectAreaLength=I,q.hemiLength=U,q.numSunShadows=b,q.numDirectionalShadows=z,q.numPointShadows=O,q.numSpotShadows=E,q.numSpotMaps=N,q.numLightProbes=B,s.version=HC++)}function p(m,_){let v=0,x=0,M=0,b=0,C=0,S=0;const y=_.matrixWorldInverse;for(let D=0,I=m.length;D<I;D++){const U=m[D];if(U.isSunLight){const z=s.sun[v];z.direction.setFromMatrixPosition(U.matrixWorld),z.direction.transformDirection(y),v++}else if(U.isDirectionalLight){const z=s.directional[x];z.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),z.direction.sub(l),z.direction.transformDirection(y),x++}else if(U.isSpotLight){const z=s.spot[b];z.position.setFromMatrixPosition(U.matrixWorld),z.position.applyMatrix4(y),z.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),z.direction.sub(l),z.direction.transformDirection(y),b++}else if(U.isRectAreaLight){const z=s.rectArea[C];z.position.setFromMatrixPosition(U.matrixWorld),z.position.applyMatrix4(y),d.identity(),f.copy(U.matrixWorld),f.premultiply(y),d.extractRotation(f),z.halfWidth.set(U.width*.5,0,0),z.halfHeight.set(0,U.height*.5,0),z.halfWidth.applyMatrix4(d),z.halfHeight.applyMatrix4(d),C++}else if(U.isPointLight){const z=s.point[M];z.position.setFromMatrixPosition(U.matrixWorld),z.position.applyMatrix4(y),M++}else if(U.isHemisphereLight){const z=s.hemi[S];z.direction.setFromMatrixPosition(U.matrixWorld),z.direction.transformDirection(y),S++}}}return{setup:h,setupView:p,state:s}}function px(o){const t=new VC(o),i=[],s=[],l=[];function f(v){_.camera=v,i.length=0,s.length=0,l.length=0}function d(v){v.isLightProbeGrid?l.push(v):i.push(v)}function h(v){s.push(v)}function p(){t.setup(i),l.sort((v,x)=>v.priority-x.priority||v.id-x.id)}function m(v){t.setupView(i,v)}const _={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:f,state:_,setupLights:p,setupLightsView:m,pushLight:d,pushShadow:h}}function XC(o){let t=new WeakMap;function i(l,f=0){const d=t.get(l);let h;return d===void 0?(h=new px(o),t.set(l,[h])):f>=d.length?(h=new px(o),d.push(h)):h=d[f],h}function s(){t=new WeakMap}return{get:i,dispose:s}}const kC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WC=`uniform sampler2D shadow_pass;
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
}`,qC=[new oe(1,0,0),new oe(-1,0,0),new oe(0,1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1)],YC=[new oe(0,-1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1),new oe(0,-1,0),new oe(0,-1,0)],mx=new sn,gl=new oe,Zh=new oe;function ZC(o,t,i){let s=new Pc;const l=new zt,f=new zt,d=new mn,h=new cT,p=new fT,m={},_=i.maxTextureSize,v={[Qr]:ii,[ii]:Qr,[Da]:Da},x=new Pa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:kC,fragmentShader:WC}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const b=new Ni;b.setAttribute("position",new la(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new es(b,x),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mc;let y=this.type;this.render=function(O,E,N){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||O.length===0)return;this.type===LE&&(ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mc);const Z=o.getRenderTarget(),B=o.getActiveCubeFace(),q=o.getActiveMipmapLevel(),J=o.state;J.setBlending(ro),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);const ce=y!==this.type;ce&&E.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(ee=>ee.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,ee=O.length;G<ee;G++){const Y=O[G],V=Y.shadow;if(V===void 0){ut("WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;l.copy(V.mapSize);const ue=V.getFrameExtents();l.multiply(ue),f.copy(V.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(f.x=Math.floor(_/ue.x),l.x=f.x*ue.x,V.mapSize.x=f.x),l.y>_&&(f.y=Math.floor(_/ue.y),l.y=f.y*ue.y,V.mapSize.y=f.y));const ne=o.state.buffers.depth.getReversed();if(V.camera._reversedDepth=ne,V.map===null||ce===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===vl){if(Y.isPointLight){ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new oa(l.x,l.y,{format:Jr,type:ca,minFilter:ni,magFilter:ni,generateMipmaps:!1}),V.map.texture.name=Y.name+".shadowMap",V.map.depthTexture=new uo(l.x,l.y,ra),V.map.depthTexture.name=Y.name+".shadowMapDepth",V.map.depthTexture.format=Mr,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Fn,V.map.depthTexture.magFilter=Fn}else Y.isPointLight?(V.map=new Jp(l.x),V.map.depthTexture=new Kx(l.x,ua)):(V.map=new oa(l.x,l.y),V.map.depthTexture=new uo(l.x,l.y,ua)),V.map.depthTexture.name=Y.name+".shadowMap",V.map.depthTexture.format=Mr,this.type===Mc?(V.map.depthTexture.compareFunction=ne?zx:Ix,V.map.depthTexture.minFilter=ni,V.map.depthTexture.magFilter=ni):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Fn,V.map.depthTexture.magFilter=Fn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==l.x||V.map.height!==l.y)&&V.map.setSize(l.x,l.y);const de=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Y.isPointLight!==!0&&V.updateMatrices(Y,N);const ye=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:N.layers;for(let ze=0;ze<de;ze++){const et=V.getCamera(ze);if(Y.isPointLight){const w=V.camera,$=V.matrix,me=Y.distance||w.far;me!==w.far&&(w.far=me,w.updateProjectionMatrix()),gl.setFromMatrixPosition(Y.matrixWorld),w.position.copy(gl),Zh.copy(w.position),Zh.add(qC[ze]),w.up.copy(YC[ze]),w.lookAt(Zh),w.updateMatrixWorld(),$.makeTranslation(-gl.x,-gl.y,-gl.z),mx.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),V._frustum.setFromProjectionMatrix(mx,w.coordinateSystem,w.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)o.setRenderTarget(V.map,ze),o.clear();else{ze===0&&(o.setRenderTarget(V.map),o.clear());const w=V.getViewport(ze);d.set(f.x*w.x,f.y*w.y,f.x*w.z,f.y*w.w),J.viewport(d)}s=V.getFrustum(ze),U(E,N,et,Y,ye,this.type)}V.isPointLightShadow!==!0&&this.type===vl&&D(V,N),V.needsUpdate=!1}y=this.type,S.needsUpdate=!1,o.setRenderTarget(Z,B,q)};function D(O,E){const N=t.update(C);x.defines.VSM_SAMPLES!==O.blurSamples&&(x.defines.VSM_SAMPLES=O.blurSamples,M.defines.VSM_SAMPLES=O.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),O.mapPass===null?O.mapPass=new oa(l.x,l.y,{format:Jr,type:ca}):(O.mapPass.width!==O.map.width||O.mapPass.height!==O.map.height)&&O.mapPass.setSize(O.map.width,O.map.height),x.uniforms.shadow_pass.value=O.map.depthTexture,x.uniforms.resolution.value.set(O.map.width,O.map.height),x.uniforms.radius.value=O.radius,o.setRenderTarget(O.mapPass),o.clear(),o.renderBufferDirect(E,null,N,x,C,null),M.uniforms.shadow_pass.value=O.mapPass.texture,M.uniforms.resolution.value.set(O.map.width,O.map.height),M.uniforms.radius.value=O.radius,o.setRenderTarget(O.map),o.clear(),o.renderBufferDirect(E,null,N,M,C,null)}function I(O,E,N,Z){let B=null;const q=N.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(q!==void 0)B=q;else if(B=N.isPointLight===!0?p:h,o.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const J=B.uuid,ce=E.uuid;let G=m[J];G===void 0&&(G={},m[J]=G);let ee=G[ce];ee===void 0&&(ee=B.clone(),G[ce]=ee,E.addEventListener("dispose",z)),B=ee}if(B.visible=E.visible,B.wireframe=E.wireframe,Z===vl?B.side=E.shadowSide!==null?E.shadowSide:E.side:B.side=E.shadowSide!==null?E.shadowSide:v[E.side],B.alphaMap=E.alphaMap,B.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,B.map=E.map,B.clipShadows=E.clipShadows,B.clippingPlanes=E.clippingPlanes,B.clipIntersection=E.clipIntersection,B.displacementMap=E.displacementMap,B.displacementScale=E.displacementScale,B.displacementBias=E.displacementBias,B.wireframeLinewidth=E.wireframeLinewidth,B.linewidth=E.linewidth,N.isPointLight===!0&&B.isMeshDistanceMaterial===!0){const J=o.properties.get(B);J.light=N}return B}function U(O,E,N,Z,B,q){if(O.visible===!1)return;if(O.layers.test(B)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&q===vl)&&(!O.frustumCulled||O.intersectsFrustum(s))){O.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,O.matrixWorld);const G=t.update(O),ee=O.material;if(Array.isArray(ee)){const Y=G.groups;for(let V=0,ue=Y.length;V<ue;V++){const ne=Y[V],de=ee[ne.materialIndex];if(de&&de.visible){const ye=I(O,de,Z,q);O.onBeforeShadow(o,O,E,N,G,ye,ne),o.renderBufferDirect(N,null,G,ye,O,ne),O.onAfterShadow(o,O,E,N,G,ye,ne)}}}else if(ee.visible){const Y=I(O,ee,Z,q);O.onBeforeShadow(o,O,E,N,G,Y,null),o.renderBufferDirect(N,null,G,Y,O,null),O.onAfterShadow(o,O,E,N,G,Y,null)}}const ce=O.children;for(let G=0,ee=ce.length;G<ee;G++)U(ce[G],E,N,Z,B,q)}function z(O){O.target.removeEventListener("dispose",z);for(const N in m){const Z=m[N],B=O.target.uuid;B in Z&&(Z[B].dispose(),delete Z[B])}}}function jC(o,t){function i(){let F=!1;const ge=new mn;let pe=null;const Ue=new mn(0,0,0,0);return{setMask:function(Re){pe!==Re&&!F&&(o.colorMask(Re,Re,Re,Re),pe=Re)},setLocked:function(Re){F=Re},setClear:function(Re,Le,Ke,it,Te){Te===!0&&(Re*=it,Le*=it,Ke*=it),ge.set(Re,Le,Ke,it),Ue.equals(ge)===!1&&(o.clearColor(Re,Le,Ke,it),Ue.copy(ge))},reset:function(){F=!1,pe=null,Ue.set(-1,0,0,0)}}}function s(){let F=!1,ge=!1,pe=null,Ue=null,Re=null;return{setReversed:function(Le){if(ge!==Le){const Ke=t.get("EXT_clip_control");Le?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),ge=Le;const it=Re;Re=null,this.setClear(it)}},getReversed:function(){return ge},setTest:function(Le){Le?be(o.DEPTH_TEST):Pe(o.DEPTH_TEST)},setMask:function(Le){pe!==Le&&!F&&(o.depthMask(Le),pe=Le)},setFunc:function(Le){if(ge&&(Le=hb[Le]),Ue!==Le){switch(Le){case jh:o.depthFunc(o.NEVER);break;case Kh:o.depthFunc(o.ALWAYS);break;case Qh:o.depthFunc(o.LESS);break;case yl:o.depthFunc(o.LEQUAL);break;case Jh:o.depthFunc(o.EQUAL);break;case $h:o.depthFunc(o.GEQUAL);break;case ep:o.depthFunc(o.GREATER);break;case tp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Ue=Le}},setLocked:function(Le){F=Le},setClear:function(Le){Re!==Le&&(Re=Le,ge&&(Le=1-Le),o.clearDepth(Le))},reset:function(){F=!1,pe=null,Ue=null,Re=null,ge=!1}}}function l(){let F=!1,ge=null,pe=null,Ue=null,Re=null,Le=null,Ke=null,it=null,Te=null;return{setTest:function(We){F||(We?be(o.STENCIL_TEST):Pe(o.STENCIL_TEST))},setMask:function(We){ge!==We&&!F&&(o.stencilMask(We),ge=We)},setFunc:function(We,pt,Ve){(pe!==We||Ue!==pt||Re!==Ve)&&(o.stencilFunc(We,pt,Ve),pe=We,Ue=pt,Re=Ve)},setOp:function(We,pt,Ve){(Le!==We||Ke!==pt||it!==Ve)&&(o.stencilOp(We,pt,Ve),Le=We,Ke=pt,it=Ve)},setLocked:function(We){F=We},setClear:function(We){Te!==We&&(o.clearStencil(We),Te=We)},reset:function(){F=!1,ge=null,pe=null,Ue=null,Re=null,Le=null,Ke=null,it=null,Te=null}}}const f=new i,d=new s,h=new l;let p={};const m=new WeakMap;let _={},v={},x={},M=new WeakMap,b=[],C=null,S=!1,y=null,D=null,I=null,U=null,z=null,O=null,E=null,N=new Rt(0,0,0),Z=0,B=!1,q=null,J=null,ce=null,G=null,ee=null;const Y=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,ue=0;const ne=o.getParameter(o.VERSION);ne.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(ne)[1]),V=ue>=1):ne.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),V=ue>=2);let de=null,ye={};const ze=o.getParameter(o.SCISSOR_BOX),et=o.getParameter(o.VIEWPORT),w=new mn().fromArray(ze),$=new mn().fromArray(et);function me(F,ge,pe,Ue){const Re=new Uint8Array(4),Le=o.createTexture();o.bindTexture(F,Le),o.texParameteri(F,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(F,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Ke=0;Ke<pe;Ke++)F===o.TEXTURE_3D||F===o.TEXTURE_2D_ARRAY?o.texImage3D(ge,0,o.RGBA,1,1,Ue,0,o.RGBA,o.UNSIGNED_BYTE,Re):o.texImage2D(ge+Ke,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Re);return Le}const Ee={};Ee[o.TEXTURE_2D]=me(o.TEXTURE_2D,o.TEXTURE_2D,1),Ee[o.TEXTURE_CUBE_MAP]=me(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[o.TEXTURE_2D_ARRAY]=me(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Ee[o.TEXTURE_3D]=me(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),be(o.DEPTH_TEST),d.setFunc(yl),Nt(!1),at(m_),be(o.CULL_FACE),Qt(ro);function be(F){_[F]!==!0&&(o.enable(F),_[F]=!0)}function Pe(F){_[F]!==!1&&(o.disable(F),_[F]=!1)}function tt(F,ge){return x[F]!==ge?(o.bindFramebuffer(F,ge),x[F]=ge,F===o.DRAW_FRAMEBUFFER&&(x[o.FRAMEBUFFER]=ge),F===o.FRAMEBUFFER&&(x[o.DRAW_FRAMEBUFFER]=ge),!0):!1}function Me(F,ge){let pe=b,Ue=!1;if(F){pe=M.get(ge),pe===void 0&&(pe=[],M.set(ge,pe));const Re=F.textures;if(pe.length!==Re.length||pe[0]!==o.COLOR_ATTACHMENT0){for(let Le=0,Ke=Re.length;Le<Ke;Le++)pe[Le]=o.COLOR_ATTACHMENT0+Le;pe.length=Re.length,Ue=!0}}else pe[0]!==o.BACK&&(pe[0]=o.BACK,Ue=!0);Ue&&o.drawBuffers(pe)}function Ge(F){return C!==F?(o.useProgram(F),C=F,!0):!1}const vt={[ao]:o.FUNC_ADD,[PE]:o.FUNC_SUBTRACT,[IE]:o.FUNC_REVERSE_SUBTRACT};vt[zE]=o.MIN,vt[FE]=o.MAX;const dt={[BE]:o.ZERO,[HE]:o.ONE,[GE]:o.SRC_COLOR,[_x]:o.SRC_ALPHA,[YE]:o.SRC_ALPHA_SATURATE,[WE]:o.DST_COLOR,[XE]:o.DST_ALPHA,[VE]:o.ONE_MINUS_SRC_COLOR,[xx]:o.ONE_MINUS_SRC_ALPHA,[qE]:o.ONE_MINUS_DST_COLOR,[kE]:o.ONE_MINUS_DST_ALPHA,[ZE]:o.CONSTANT_COLOR,[jE]:o.ONE_MINUS_CONSTANT_COLOR,[KE]:o.CONSTANT_ALPHA,[QE]:o.ONE_MINUS_CONSTANT_ALPHA};function Qt(F,ge,pe,Ue,Re,Le,Ke,it,Te,We){if(F===ro){S===!0&&(Pe(o.BLEND),S=!1);return}if(S===!1&&(be(o.BLEND),S=!0),F!==OE){if(F!==y||We!==B){if((D!==ao||z!==ao)&&(o.blendEquation(o.FUNC_ADD),D=ao,z=ao),We)switch(F){case yr:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case gr:o.blendFunc(o.ONE,o.ONE);break;case g_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case v_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Gt("WebGLState: Invalid blending: ",F);break}else switch(F){case yr:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case gr:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case g_:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case v_:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",F);break}I=null,U=null,O=null,E=null,N.set(0,0,0),Z=0,y=F,B=We}return}Re=Re||ge,Le=Le||pe,Ke=Ke||Ue,(ge!==D||Re!==z)&&(o.blendEquationSeparate(vt[ge],vt[Re]),D=ge,z=Re),(pe!==I||Ue!==U||Le!==O||Ke!==E)&&(o.blendFuncSeparate(dt[pe],dt[Ue],dt[Le],dt[Ke]),I=pe,U=Ue,O=Le,E=Ke),(it.equals(N)===!1||Te!==Z)&&(o.blendColor(it.r,it.g,it.b,Te),N.copy(it),Z=Te),y=F,B=!1}function Pt(F,ge){F.side===Da?Pe(o.CULL_FACE):be(o.CULL_FACE);let pe=F.side===ii;ge&&(pe=!pe),Nt(pe),F.blending===yr&&F.transparent===!1?Qt(ro):Qt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),d.setFunc(F.depthFunc),d.setTest(F.depthTest),d.setMask(F.depthWrite),f.setMask(F.colorWrite);const Ue=F.stencilWrite;h.setTest(Ue),Ue&&(h.setMask(F.stencilWriteMask),h.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),h.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Qe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?be(o.SAMPLE_ALPHA_TO_COVERAGE):Pe(o.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(F){q!==F&&(F?o.frontFace(o.CW):o.frontFace(o.CCW),q=F)}function at(F){F!==DE?(be(o.CULL_FACE),F!==J&&(F===m_?o.cullFace(o.BACK):F===UE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Pe(o.CULL_FACE),J=F}function an(F){F!==ce&&(V&&o.lineWidth(F),ce=F)}function Qe(F,ge,pe){F?(be(o.POLYGON_OFFSET_FILL),(G!==ge||ee!==pe)&&(G=ge,ee=pe,d.getReversed()&&(ge=-ge,pe=-pe),o.polygonOffset(ge,pe))):Pe(o.POLYGON_OFFSET_FILL)}function Je(F){F?be(o.SCISSOR_TEST):Pe(o.SCISSOR_TEST)}function Jt(F){F===void 0&&(F=o.TEXTURE0+Y-1),de!==F&&(o.activeTexture(F),de=F)}function It(F,ge,pe){pe===void 0&&(de===null?pe=o.TEXTURE0+Y-1:pe=de);let Ue=ye[pe];Ue===void 0&&(Ue={type:void 0,texture:void 0},ye[pe]=Ue),(Ue.type!==F||Ue.texture!==ge)&&(de!==pe&&(o.activeTexture(pe),de=pe),o.bindTexture(F,ge||Ee[F]),Ue.type=F,Ue.texture=ge)}function W(){const F=ye[de];F!==void 0&&F.type!==void 0&&(o.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function on(){try{o.compressedTexImage2D(...arguments)}catch(F){Gt("WebGLState:",F)}}function Et(){try{o.compressedTexImage3D(...arguments)}catch(F){Gt("WebGLState:",F)}}function Vt(){try{o.texSubImage2D(...arguments)}catch(F){Gt("WebGLState:",F)}}function Fe(){try{o.texSubImage3D(...arguments)}catch(F){Gt("WebGLState:",F)}}function jt(){try{o.compressedTexSubImage2D(...arguments)}catch(F){Gt("WebGLState:",F)}}function nt(){try{o.compressedTexSubImage3D(...arguments)}catch(F){Gt("WebGLState:",F)}}function ot(){try{o.texStorage2D(...arguments)}catch(F){Gt("WebGLState:",F)}}function L(){try{o.texStorage3D(...arguments)}catch(F){Gt("WebGLState:",F)}}function T(){try{o.texImage2D(...arguments)}catch(F){Gt("WebGLState:",F)}}function ie(){try{o.texImage3D(...arguments)}catch(F){Gt("WebGLState:",F)}}function Ae(F){return v[F]!==void 0?v[F]:o.getParameter(F)}function Se(F,ge){v[F]!==ge&&(o.pixelStorei(F,ge),v[F]=ge)}function Ne(F){w.equals(F)===!1&&(o.scissor(F.x,F.y,F.z,F.w),w.copy(F))}function Oe(F){$.equals(F)===!1&&(o.viewport(F.x,F.y,F.z,F.w),$.copy(F))}function he(F,ge){let pe=m.get(ge);pe===void 0&&(pe=new WeakMap,m.set(ge,pe));let Ue=pe.get(F);Ue===void 0&&(Ue=o.getUniformBlockIndex(ge,F.name),o.uniformBlockBinding(ge,Ue,Ue),pe.set(F,Ue))}function ve(F,ge,pe){const Re=m.get(ge).get(F);p[Re]!==pe&&(o.bindBufferBase(o.UNIFORM_BUFFER,Re,pe),p[Re]=pe)}function De(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),_={},v={},de=null,ye={},x={},p={},M=new WeakMap,b=[],C=null,S=!1,y=null,D=null,I=null,U=null,z=null,O=null,E=null,N=new Rt(0,0,0),Z=0,B=!1,q=null,J=null,ce=null,G=null,ee=null,w.set(0,0,o.canvas.width,o.canvas.height),$.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:be,disable:Pe,bindFramebuffer:tt,drawBuffers:Me,useProgram:Ge,setBlending:Qt,setMaterial:Pt,setFlipSided:Nt,setCullFace:at,setLineWidth:an,setPolygonOffset:Qe,setScissorTest:Je,activeTexture:Jt,bindTexture:It,unbindTexture:W,compressedTexImage2D:on,compressedTexImage3D:Et,texImage2D:T,texImage3D:ie,pixelStorei:Se,getParameter:Ae,updateUBOMapping:he,uniformBlockBinding:ve,texStorage2D:ot,texStorage3D:L,texSubImage2D:Vt,texSubImage3D:Fe,compressedTexSubImage2D:jt,compressedTexSubImage3D:nt,scissor:Ne,viewport:Oe,reset:De}}function KC(o,t,i,s,l,f,d){const h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new zt,_=new WeakMap,v=new Set;let x;const M=new WeakMap,b=new Set,C=new FinalizationRegistry(L=>b.delete(L));let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(L,T){return S?new OffscreenCanvas(L,T):Oc("canvas")}function D(L,T,ie){let Ae=1;const Se=ot(L);if((Se.width>ie||Se.height>ie)&&(Ae=ie/Math.max(Se.width,Se.height)),Ae<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Ne=Math.floor(Ae*Se.width),Oe=Math.floor(Ae*Se.height);x===void 0&&(x=y(Ne,Oe));const he=T?y(Ne,Oe):x;return he.width=Ne,he.height=Oe,he.getContext("2d").drawImage(L,0,0,Ne,Oe),ut("WebGLRenderer: Texture has been resized from ("+Se.width+"x"+Se.height+") to ("+Ne+"x"+Oe+")."),he}else return"data"in L&&ut("WebGLRenderer: Image in DataTexture is too big ("+Se.width+"x"+Se.height+")."),L;return L}function I(L){return L.generateMipmaps}function U(L){o.generateMipmap(L)}function z(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function O(L,T,ie,Ae,Se,Ne=!1){if(L!==null){if(o[L]!==void 0)return o[L];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Oe;Ae&&(Oe=t.get("EXT_texture_norm16"),Oe||ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=T;if(T===o.RED&&(ie===o.FLOAT&&(he=o.R32F),ie===o.HALF_FLOAT&&(he=o.R16F),ie===o.UNSIGNED_BYTE&&(he=o.R8),ie===o.UNSIGNED_SHORT&&Oe&&(he=Oe.R16_EXT),ie===o.SHORT&&Oe&&(he=Oe.R16_SNORM_EXT)),T===o.RED_INTEGER&&(ie===o.UNSIGNED_BYTE&&(he=o.R8UI),ie===o.UNSIGNED_SHORT&&(he=o.R16UI),ie===o.UNSIGNED_INT&&(he=o.R32UI),ie===o.BYTE&&(he=o.R8I),ie===o.SHORT&&(he=o.R16I),ie===o.INT&&(he=o.R32I)),T===o.RG&&(ie===o.FLOAT&&(he=o.RG32F),ie===o.HALF_FLOAT&&(he=o.RG16F),ie===o.UNSIGNED_BYTE&&(he=o.RG8),ie===o.UNSIGNED_SHORT&&Oe&&(he=Oe.RG16_EXT),ie===o.SHORT&&Oe&&(he=Oe.RG16_SNORM_EXT)),T===o.RG_INTEGER&&(ie===o.UNSIGNED_BYTE&&(he=o.RG8UI),ie===o.UNSIGNED_SHORT&&(he=o.RG16UI),ie===o.UNSIGNED_INT&&(he=o.RG32UI),ie===o.BYTE&&(he=o.RG8I),ie===o.SHORT&&(he=o.RG16I),ie===o.INT&&(he=o.RG32I)),T===o.RGB_INTEGER&&(ie===o.UNSIGNED_BYTE&&(he=o.RGB8UI),ie===o.UNSIGNED_SHORT&&(he=o.RGB16UI),ie===o.UNSIGNED_INT&&(he=o.RGB32UI),ie===o.BYTE&&(he=o.RGB8I),ie===o.SHORT&&(he=o.RGB16I),ie===o.INT&&(he=o.RGB32I)),T===o.RGBA_INTEGER&&(ie===o.UNSIGNED_BYTE&&(he=o.RGBA8UI),ie===o.UNSIGNED_SHORT&&(he=o.RGBA16UI),ie===o.UNSIGNED_INT&&(he=o.RGBA32UI),ie===o.BYTE&&(he=o.RGBA8I),ie===o.SHORT&&(he=o.RGBA16I),ie===o.INT&&(he=o.RGBA32I)),T===o.RGB&&(ie===o.UNSIGNED_SHORT&&Oe&&(he=Oe.RGB16_EXT),ie===o.SHORT&&Oe&&(he=Oe.RGB16_SNORM_EXT),ie===o.UNSIGNED_INT_5_9_9_9_REV&&(he=o.RGB9_E5),ie===o.UNSIGNED_INT_10F_11F_11F_REV&&(he=o.R11F_G11F_B10F)),T===o.RGBA){const ve=Ne?Uc:Ut.getTransfer(Se);ie===o.FLOAT&&(he=o.RGBA32F),ie===o.HALF_FLOAT&&(he=o.RGBA16F),ie===o.UNSIGNED_BYTE&&(he=ve===Zt?o.SRGB8_ALPHA8:o.RGBA8),ie===o.UNSIGNED_SHORT&&Oe&&(he=Oe.RGBA16_EXT),ie===o.SHORT&&Oe&&(he=Oe.RGBA16_SNORM_EXT),ie===o.UNSIGNED_SHORT_4_4_4_4&&(he=o.RGBA4),ie===o.UNSIGNED_SHORT_5_5_5_1&&(he=o.RGB5_A1)}return(he===o.R16F||he===o.R32F||he===o.RG16F||he===o.RG32F||he===o.RGBA16F||he===o.RGBA32F)&&t.get("EXT_color_buffer_float"),he}function E(L,T){let ie;return L?T===null||T===ua||T===lo?ie=o.DEPTH24_STENCIL8:T===ra?ie=o.DEPTH32F_STENCIL8:T===El&&(ie=o.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ua||T===lo?ie=o.DEPTH_COMPONENT24:T===ra?ie=o.DEPTH_COMPONENT32F:T===El&&(ie=o.DEPTH_COMPONENT16),ie}function N(L,T){return I(L)===!0||L.isFramebufferTexture&&L.minFilter!==Fn&&L.minFilter!==ni?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function Z(L){const T=new WeakRef(L);s.get(L).__ref=T,b.add(T),C.register(L,T,T)}function B(L){const T=s.get(L).__ref;T!==void 0&&(b.delete(T),C.unregister(T))}function q(L){ce(L.target)}function J(L){G(L.target)}function ce(L){L.removeEventListener("dispose",q),B(L),Y(L),L.isVideoTexture&&_.delete(L),L.isHTMLTexture&&v.delete(L)}function G(L){L.removeEventListener("dispose",J),B(L),ue(L)}function ee(){for(const L of b){const T=L.deref();T!==void 0&&(T.isRenderTarget===!0?G(T):ce(T))}b.clear(),v.clear()}function Y(L){const T=s.get(L);if(T.__webglInit===void 0)return;const ie=L.source,Ae=M.get(ie);if(Ae){const Se=Ae[T.__cacheKey];Se.usedTimes--,Se.usedTimes===0&&V(L),Object.keys(Ae).length===0&&M.delete(ie)}s.remove(L)}function V(L){const T=s.get(L);o.deleteTexture(T.__webglTexture);const ie=L.source,Ae=M.get(ie);delete Ae[T.__cacheKey],d.memory.textures--}function ue(L){const T=s.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();const ie=L.depthTexture;if(ie&&ie.renderTarget===L&&ce(ie),L.isWebGLCubeRenderTarget)for(let Se=0;Se<6;Se++){if(Array.isArray(T.__webglFramebuffer[Se]))for(let Ne=0;Ne<T.__webglFramebuffer[Se].length;Ne++)o.deleteFramebuffer(T.__webglFramebuffer[Se][Ne]);else o.deleteFramebuffer(T.__webglFramebuffer[Se]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[Se])}else{if(Array.isArray(T.__webglFramebuffer))for(let Se=0;Se<T.__webglFramebuffer.length;Se++)o.deleteFramebuffer(T.__webglFramebuffer[Se]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Se=0;Se<T.__webglColorRenderbuffer.length;Se++)T.__webglColorRenderbuffer[Se]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[Se]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Ae=L.textures;for(let Se=0,Ne=Ae.length;Se<Ne;Se++){const Oe=s.get(Ae[Se]);Oe.__webglTexture&&(o.deleteTexture(Oe.__webglTexture),d.memory.textures--),s.remove(Ae[Se])}s.remove(L)}let ne=0;function de(){ne=0}function ye(){return ne}function ze(L){ne=L}function et(){const L=ne;return L>=l.maxTextures&&ut("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+l.maxTextures),ne+=1,L}function w(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function $(L,T){const ie=s.get(L);if(L.isVideoTexture&&jt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&ie.__version!==L.version){const Ae=L.image;if(Ae===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else if(Ae.complete===!1)ut("WebGLRenderer: Texture marked for update but image is incomplete");else{Pt(ie,L,T);return}}else L.isExternalTexture&&(ie.__webglTexture=L.sourceTexture?L.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,ie.__webglTexture,o.TEXTURE0+T)}function me(L,T){const ie=s.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&ie.__version!==L.version){Pt(ie,L,T);return}else L.isExternalTexture&&(ie.__webglTexture=L.sourceTexture?L.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,ie.__webglTexture,o.TEXTURE0+T)}function Ee(L,T){const ie=s.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&ie.__version!==L.version){Pt(ie,L,T);return}i.bindTexture(o.TEXTURE_3D,ie.__webglTexture,o.TEXTURE0+T)}function be(L,T){const ie=s.get(L);if(L.version>0&&ie.__version!==L.version){Nt(ie,L,T);return}i.bindTexture(o.TEXTURE_CUBE_MAP,ie.__webglTexture,o.TEXTURE0+T)}const Pe={[np]:o.REPEAT,[Ua]:o.CLAMP_TO_EDGE,[ip]:o.MIRRORED_REPEAT},tt={[Fn]:o.NEAREST,[eb]:o.NEAREST_MIPMAP_NEAREST,[Ku]:o.NEAREST_MIPMAP_LINEAR,[ni]:o.LINEAR,[yh]:o.LINEAR_MIPMAP_NEAREST,[xr]:o.LINEAR_MIPMAP_LINEAR},Me={[ab]:o.NEVER,[Fx]:o.ALWAYS,[rb]:o.LESS,[Ix]:o.LEQUAL,[sb]:o.EQUAL,[zx]:o.GEQUAL,[ob]:o.GREATER,[lb]:o.NOTEQUAL};function Ge(L,T){if(T.type===ra&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===ni||T.magFilter===yh||T.magFilter===Ku||T.magFilter===xr||T.minFilter===ni||T.minFilter===yh||T.minFilter===Ku||T.minFilter===xr)&&ut("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,Pe[T.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,Pe[T.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,Pe[T.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,tt[T.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,tt[T.minFilter]),T.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,Me[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Fn||T.minFilter!==Ku&&T.minFilter!==xr||T.type===ra&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const ie=t.get("EXT_texture_filter_anisotropic");o.texParameterf(L,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function vt(L,T){let ie=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",q),Z(T));const Ae=T.source;let Se=M.get(Ae);Se===void 0&&(Se={},M.set(Ae,Se));const Ne=w(T);if(Ne!==L.__cacheKey){Se[Ne]===void 0&&(Se[Ne]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,ie=!0),Se[Ne].usedTimes++;const Oe=Se[L.__cacheKey];Oe!==void 0&&(Se[L.__cacheKey].usedTimes--,Oe.usedTimes===0&&V(T)),L.__cacheKey=Ne,L.__webglTexture=Se[Ne].texture}return ie}function dt(L,T,ie){return Math.floor(Math.floor(L/ie)/T)}function Qt(L,T,ie,Ae){const Ne=L.updateRanges;if(Ne.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,ie,Ae,T.data);else{Ne.sort((F,ge)=>F.start-ge.start);let Oe=0;for(let F=1;F<Ne.length;F++){const ge=Ne[Oe],pe=Ne[F],Ue=ge.start+ge.count,Re=dt(pe.start,T.width,4),Le=dt(ge.start,T.width,4);pe.start<=Ue+1&&Re===Le&&dt(pe.start+pe.count-1,T.width,4)===Re?ge.count=Math.max(ge.count,pe.start+pe.count-ge.start):(++Oe,Ne[Oe]=pe)}Ne.length=Oe+1;const he=i.getParameter(o.UNPACK_ROW_LENGTH),ve=i.getParameter(o.UNPACK_SKIP_PIXELS),De=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let F=0,ge=Ne.length;F<ge;F++){const pe=Ne[F],Ue=Math.floor(pe.start/4),Re=Math.ceil(pe.count/4),Le=Ue%T.width,Ke=Math.floor(Ue/T.width),it=Re,Te=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Le),i.pixelStorei(o.UNPACK_SKIP_ROWS,Ke),i.texSubImage2D(o.TEXTURE_2D,0,Le,Ke,it,Te,ie,Ae,T.data)}L.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,he),i.pixelStorei(o.UNPACK_SKIP_PIXELS,ve),i.pixelStorei(o.UNPACK_SKIP_ROWS,De)}}function Pt(L,T,ie){let Ae=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Ae=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Ae=o.TEXTURE_3D);const Se=vt(L,T),Ne=T.source;i.bindTexture(Ae,L.__webglTexture,o.TEXTURE0+ie);const Oe=s.get(Ne);if(Ne.version!==Oe.__version||Se===!0){if(i.activeTexture(o.TEXTURE0+ie),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Te=Ut.getPrimaries(Ut.workingColorSpace),We=T.colorSpace===_r?null:Ut.getPrimaries(T.colorSpace),pt=T.colorSpace===_r||Te===We?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt)}i.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment);let ve=D(T.image,!1,l.maxTextureSize);ve=nt(T,ve);const De=f.convert(T.format,T.colorSpace),F=f.convert(T.type);let ge=O(T.internalFormat,De,F,T.normalized,T.colorSpace,T.isVideoTexture);Ge(Ae,T);let pe;const Ue=T.mipmaps,Re=T.isVideoTexture!==!0,Le=Oe.__version===void 0||Se===!0,Ke=Ne.dataReady,it=N(T,ve);if(T.isDepthTexture)ge=E(T.format===Sr,T.type),Le&&(Re?i.texStorage2D(o.TEXTURE_2D,1,ge,ve.width,ve.height):i.texImage2D(o.TEXTURE_2D,0,ge,ve.width,ve.height,0,De,F,null));else if(T.isDataTexture)if(Ue.length>0){Re&&Le&&i.texStorage2D(o.TEXTURE_2D,it,ge,Ue[0].width,Ue[0].height);for(let Te=0,We=Ue.length;Te<We;Te++)pe=Ue[Te],Re?Ke&&i.texSubImage2D(o.TEXTURE_2D,Te,0,0,pe.width,pe.height,De,F,pe.data):i.texImage2D(o.TEXTURE_2D,Te,ge,pe.width,pe.height,0,De,F,pe.data);T.generateMipmaps=!1}else Re?(Le&&i.texStorage2D(o.TEXTURE_2D,it,ge,ve.width,ve.height),Ke&&Qt(T,ve,De,F)):i.texImage2D(o.TEXTURE_2D,0,ge,ve.width,ve.height,0,De,F,ve.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Re&&Le&&i.texStorage3D(o.TEXTURE_2D_ARRAY,it,ge,Ue[0].width,Ue[0].height,ve.depth);for(let Te=0,We=Ue.length;Te<We;Te++)if(pe=Ue[Te],T.format!==sa)if(De!==null)if(Re){if(Ke)if(T.layerUpdates.size>0){const pt=Z_(pe.width,pe.height,T.format,T.type);for(const Ve of T.layerUpdates){const Ft=pe.data.subarray(Ve*pt/pe.data.BYTES_PER_ELEMENT,(Ve+1)*pt/pe.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Te,0,0,Ve,pe.width,pe.height,1,De,Ft)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Te,0,0,0,pe.width,pe.height,ve.depth,De,pe.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Te,ge,pe.width,pe.height,ve.depth,0,pe.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?Ke&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Te,0,0,0,pe.width,pe.height,ve.depth,De,F,pe.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Te,ge,pe.width,pe.height,ve.depth,0,De,F,pe.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Re&&Le&&i.texStorage2D(o.TEXTURE_2D,it,ge,Ue[0].width,Ue[0].height);for(let Te=0,We=Ue.length;Te<We;Te++)pe=Ue[Te],T.format!==sa?De!==null?Re?Ke&&i.compressedTexSubImage2D(o.TEXTURE_2D,Te,0,0,pe.width,pe.height,De,pe.data):i.compressedTexImage2D(o.TEXTURE_2D,Te,ge,pe.width,pe.height,0,pe.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?Ke&&i.texSubImage2D(o.TEXTURE_2D,Te,0,0,pe.width,pe.height,De,F,pe.data):i.texImage2D(o.TEXTURE_2D,Te,ge,pe.width,pe.height,0,De,F,pe.data)}else if(T.isDataArrayTexture)if(Re){if(Le&&i.texStorage3D(o.TEXTURE_2D_ARRAY,it,ge,ve.width,ve.height,ve.depth),Ke)if(T.layerUpdates.size>0){const Te=Z_(ve.width,ve.height,T.format,T.type);for(const We of T.layerUpdates){const pt=ve.data.subarray(We*Te/ve.data.BYTES_PER_ELEMENT,(We+1)*Te/ve.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,We,ve.width,ve.height,1,De,F,pt)}T.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,De,F,ve.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ge,ve.width,ve.height,ve.depth,0,De,F,ve.data);else if(T.isData3DTexture)Re?(Le&&i.texStorage3D(o.TEXTURE_3D,it,ge,ve.width,ve.height,ve.depth),Ke&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,De,F,ve.data)):i.texImage3D(o.TEXTURE_3D,0,ge,ve.width,ve.height,ve.depth,0,De,F,ve.data);else if(T.isFramebufferTexture){if(Le)if(Re)i.texStorage2D(o.TEXTURE_2D,it,ge,ve.width,ve.height);else{let Te=ve.width,We=ve.height;for(let pt=0;pt<it;pt++)i.texImage2D(o.TEXTURE_2D,pt,ge,Te,We,0,De,F,null),Te>>=1,We>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in o){const Te=o.canvas;if(Te.hasAttribute("layoutsubtree")||Te.setAttribute("layoutsubtree","true"),ve.parentNode!==Te){Te.appendChild(ve),v.add(T),Te.onpaint=We=>{const pt=We.changedElements;for(const Ve of v)pt.includes(Ve.image)&&(Ve.needsUpdate=!0)},Te.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,ve);else{const pt=o.RGBA,Ve=o.RGBA,Ft=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,pt,Ve,Ft,ve)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Ue.length>0){if(Re&&Le){const Te=ot(Ue[0]);i.texStorage2D(o.TEXTURE_2D,it,ge,Te.width,Te.height)}for(let Te=0,We=Ue.length;Te<We;Te++)pe=Ue[Te],Re?Ke&&i.texSubImage2D(o.TEXTURE_2D,Te,0,0,De,F,pe):i.texImage2D(o.TEXTURE_2D,Te,ge,De,F,pe);T.generateMipmaps=!1}else if(Re){if(Le){const Te=ot(ve);i.texStorage2D(o.TEXTURE_2D,it,ge,Te.width,Te.height)}Ke&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,De,F,ve)}else i.texImage2D(o.TEXTURE_2D,0,ge,De,F,ve);I(T)&&T.mipmapsAutoUpdate===!0&&U(Ae),Oe.__version=Ne.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Nt(L,T,ie){if(T.image.length!==6)return;const Ae=vt(L,T),Se=T.source;i.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+ie);const Ne=s.get(Se);if(Se.version!==Ne.__version||Ae===!0){i.activeTexture(o.TEXTURE0+ie);const Oe=Ut.getPrimaries(Ut.workingColorSpace),he=T.colorSpace===_r?null:Ut.getPrimaries(T.colorSpace),ve=T.colorSpace===_r||Oe===he?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const De=T.isCompressedTexture||T.image[0].isCompressedTexture,F=T.image[0]&&T.image[0].isDataTexture,ge=[];for(let Ve=0;Ve<6;Ve++)!De&&!F?ge[Ve]=D(T.image[Ve],!0,l.maxCubemapSize):ge[Ve]=F?T.image[Ve].image:T.image[Ve],ge[Ve]=nt(T,ge[Ve]);const pe=ge[0],Ue=f.convert(T.format,T.colorSpace),Re=f.convert(T.type);let Le=O(T.internalFormat,Ue,Re,T.normalized,T.colorSpace);const Ke=T.isVideoTexture!==!0,it=Ne.__version===void 0||Ae===!0,Te=Se.dataReady;let We=N(T,pe);Ge(o.TEXTURE_CUBE_MAP,T);let pt;if(T.isDepthTexture){if(Le=E(T.format===Sr,T.type),it)if(Ke)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,Le,pe.width,pe.height);else for(let Ve=0;Ve<6;Ve++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Le,pe.width,pe.height,0,Ue,Re,null)}else if(De){Ke&&it&&i.texStorage2D(o.TEXTURE_CUBE_MAP,We,Le,pe.width,pe.height);for(let Ve=0;Ve<6;Ve++){pt=ge[Ve].mipmaps;for(let Ft=0;Ft<pt.length;Ft++){const ln=pt[Ft];T.format!==sa?Ue!==null?Ke?Te&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Ft,0,0,ln.width,ln.height,Ue,ln.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Ft,Le,ln.width,ln.height,0,ln.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?Te&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Ft,0,0,ln.width,ln.height,Ue,Re,ln.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Ft,Le,ln.width,ln.height,0,Ue,Re,ln.data)}}}else{if(pt=T.mipmaps,Ke&&it){pt.length>0&&We++;const Ve=ot(ge[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,We,Le,Ve.width,Ve.height)}for(let Ve=0;Ve<6;Ve++)if(F){Ke?Te&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,ge[Ve].width,ge[Ve].height,Ue,Re,ge[Ve].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Le,ge[Ve].width,ge[Ve].height,0,Ue,Re,ge[Ve].data);for(let Ft=0;Ft<pt.length;Ft++){const ai=pt[Ft].image[Ve].image;Ke?Te&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Ft+1,0,0,ai.width,ai.height,Ue,Re,ai.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Ft+1,Le,ai.width,ai.height,0,Ue,Re,ai.data)}}else{Ke?Te&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,Ue,Re,ge[Ve]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Le,Ue,Re,ge[Ve]);for(let Ft=0;Ft<pt.length;Ft++){const ln=pt[Ft];Ke?Te&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Ft+1,0,0,Ue,Re,ln.image[Ve]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Ft+1,Le,Ue,Re,ln.image[Ve])}}}I(T)&&T.mipmapsAutoUpdate===!0&&U(o.TEXTURE_CUBE_MAP),Ne.__version=Se.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function at(L,T,ie,Ae,Se,Ne){const Oe=f.convert(ie.format,ie.colorSpace),he=f.convert(ie.type),ve=O(ie.internalFormat,Oe,he,ie.normalized,ie.colorSpace),De=s.get(T),F=s.get(ie);if(F.__renderTarget=T,!De.__hasExternalTextures){const ge=Math.max(1,T.width>>Ne),pe=Math.max(1,T.height>>Ne);Se===o.TEXTURE_3D||Se===o.TEXTURE_2D_ARRAY?i.texImage3D(Se,Ne,ve,ge,pe,T.depth,0,Oe,he,null):i.texImage2D(Se,Ne,ve,ge,pe,0,Oe,he,null)}i.bindFramebuffer(o.FRAMEBUFFER,L),Fe(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ae,Se,F.__webglTexture,0,Vt(T)):(Se===o.TEXTURE_2D||Se>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Se<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Ae,Se,F.__webglTexture,Ne),i.bindFramebuffer(o.FRAMEBUFFER,null)}function an(L,T,ie){if(o.bindRenderbuffer(o.RENDERBUFFER,L),T.depthBuffer){const Ae=T.depthTexture,Se=Ae&&Ae.isDepthTexture?Ae.type:null,Ne=E(T.stencilBuffer,Se),Oe=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Fe(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Vt(T),Ne,T.width,T.height):ie?o.renderbufferStorageMultisample(o.RENDERBUFFER,Vt(T),Ne,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,Ne,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Oe,o.RENDERBUFFER,L)}else{const Ae=T.textures;for(let Se=0;Se<Ae.length;Se++){const Ne=Ae[Se],Oe=f.convert(Ne.format,Ne.colorSpace),he=f.convert(Ne.type),ve=O(Ne.internalFormat,Oe,he,Ne.normalized,Ne.colorSpace);Fe(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Vt(T),ve,T.width,T.height):ie?o.renderbufferStorageMultisample(o.RENDERBUFFER,Vt(T),ve,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,ve,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Qe(L,T,ie){const Ae=T.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Se=s.get(T.depthTexture);Se.__renderTarget=T;const Ne=Ae?T.depthTexture.image[0]:T.depthTexture.image;(!Se.__webglTexture||Ne.width!==T.width||Ne.height!==T.height)&&(Ne.width=T.width,Ne.height=T.height,T.depthTexture.needsUpdate=!0),Ae?be(T.depthTexture,0):$(T.depthTexture,0);const Oe=Se.__webglTexture,he=Vt(T),ve=Ae?o.TEXTURE_CUBE_MAP_POSITIVE_X+ie:o.TEXTURE_2D,De=T.depthTexture.format===Sr?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(T.depthTexture.format===Mr)Fe(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,De,ve,Oe,0,he):o.framebufferTexture2D(o.FRAMEBUFFER,De,ve,Oe,0);else if(T.depthTexture.format===Sr)Fe(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,De,ve,Oe,0,he):o.framebufferTexture2D(o.FRAMEBUFFER,De,ve,Oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Je(L){const T=s.get(L),ie=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const Ae=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Ae){const Se=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Ae.removeEventListener("dispose",Se)};Ae.addEventListener("dispose",Se),T.__depthDisposeCallback=Se}T.__boundDepthTexture=Ae}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(ie)for(let Ae=0;Ae<6;Ae++)Qe(T.__webglFramebuffer[Ae],L,Ae);else L.texture.mipmaps.length>0?Qe(T.__webglFramebuffer[0],L,0):Qe(T.__webglFramebuffer,L,0);else if(ie){T.__webglDepthbuffer=[];for(let Ae=0;Ae<6;Ae++)if(i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[Ae]),T.__webglDepthbuffer[Ae]===void 0)T.__webglDepthbuffer[Ae]=o.createRenderbuffer(),an(T.__webglDepthbuffer[Ae],L,!1);else{const Se=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ne=T.__webglDepthbuffer[Ae];o.bindRenderbuffer(o.RENDERBUFFER,Ne),o.framebufferRenderbuffer(o.FRAMEBUFFER,Se,o.RENDERBUFFER,Ne)}}else if(L.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),an(T.__webglDepthbuffer,L,!1);else{const Se=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ne=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Ne),o.framebufferRenderbuffer(o.FRAMEBUFFER,Se,o.RENDERBUFFER,Ne)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Jt(L,T,ie){const Ae=s.get(L);T!==void 0&&at(Ae.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),ie!==void 0&&Je(L)}function It(L){const T=L.texture,ie=s.get(L),Ae=s.get(T);L.addEventListener("dispose",J),Z(L);const Se=L.textures,Ne=L.isWebGLCubeRenderTarget===!0,Oe=Se.length>1;if(Oe||(Ae.__webglTexture===void 0&&(Ae.__webglTexture=o.createTexture()),Ae.__version=T.version,d.memory.textures++),Ne){ie.__webglFramebuffer=[];for(let he=0;he<6;he++)if(T.mipmaps.length>0){ie.__webglFramebuffer[he]=[];for(let ve=0;ve<T.mipmaps.length;ve++)ie.__webglFramebuffer[he][ve]=o.createFramebuffer()}else ie.__webglFramebuffer[he]=o.createFramebuffer()}else{if(T.mipmaps.length>0){ie.__webglFramebuffer=[];for(let he=0;he<T.mipmaps.length;he++)ie.__webglFramebuffer[he]=o.createFramebuffer()}else ie.__webglFramebuffer=o.createFramebuffer();if(Oe)for(let he=0,ve=Se.length;he<ve;he++){const De=s.get(Se[he]);De.__webglTexture===void 0&&(De.__webglTexture=o.createTexture(),d.memory.textures++)}if(L.samples>0&&Fe(L)===!1){ie.__webglMultisampledFramebuffer=o.createFramebuffer(),ie.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let he=0;he<Se.length;he++){const ve=Se[he];ie.__webglColorRenderbuffer[he]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,ie.__webglColorRenderbuffer[he]);const De=f.convert(ve.format,ve.colorSpace),F=f.convert(ve.type),ge=O(ve.internalFormat,De,F,ve.normalized,ve.colorSpace,L.isXRRenderTarget===!0),pe=Vt(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,pe,ge,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+he,o.RENDERBUFFER,ie.__webglColorRenderbuffer[he])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(ie.__webglDepthRenderbuffer=o.createRenderbuffer(),an(ie.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Ne){i.bindTexture(o.TEXTURE_CUBE_MAP,Ae.__webglTexture),Ge(o.TEXTURE_CUBE_MAP,T);for(let he=0;he<6;he++)if(T.mipmaps.length>0)for(let ve=0;ve<T.mipmaps.length;ve++)at(ie.__webglFramebuffer[he][ve],L,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+he,ve);else at(ie.__webglFramebuffer[he],L,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);I(T)?U(o.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}else if(Oe){for(let he=0,ve=Se.length;he<ve;he++){const De=Se[he],F=s.get(De);let ge=o.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ge=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(ge,F.__webglTexture),Ge(ge,De),at(ie.__webglFramebuffer,L,De,o.COLOR_ATTACHMENT0+he,ge,0),I(De)&&U(ge)}i.unbindTexture()}else{let he=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(he=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(he,Ae.__webglTexture),Ge(he,T),T.mipmaps.length>0)for(let ve=0;ve<T.mipmaps.length;ve++)at(ie.__webglFramebuffer[ve],L,T,o.COLOR_ATTACHMENT0,he,ve);else at(ie.__webglFramebuffer,L,T,o.COLOR_ATTACHMENT0,he,0);I(T)?U(he):T.mipmaps.length>0&&o.texParameteri(he,o.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}L.depthBuffer&&Je(L)}function W(L){const T=L.textures;for(let ie=0,Ae=T.length;ie<Ae;ie++){const Se=T[ie];if(I(Se)&&Se.mipmapsAutoUpdate===!0){const Ne=z(L),Oe=s.get(Se).__webglTexture;i.bindTexture(Ne,Oe),U(Ne),i.unbindTexture()}}}const on=[];function Et(L){if(L.samples>0){if(Fe(L)===!1){const T=L.textures,ie=L.width,Ae=L.height;let Se=o.COLOR_BUFFER_BIT;const Ne=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Oe=s.get(L),he=T.length>1;if(he)for(let De=0;De<T.length;De++)i.bindFramebuffer(o.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+De,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Oe.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+De,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let De=0;De<T.length;De++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Se|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Se|=o.STENCIL_BUFFER_BIT)),he){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Oe.__webglColorRenderbuffer[De]);const F=s.get(T[De]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,F,0)}o.blitFramebuffer(0,0,ie,Ae,0,0,ie,Ae,Se,o.NEAREST),p===!0&&(on.length=0,on.push(o.COLOR_ATTACHMENT0+De),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&on.push(Ne),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,on))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),he)for(let De=0;De<T.length;De++){i.bindFramebuffer(o.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+De,o.RENDERBUFFER,Oe.__webglColorRenderbuffer[De]);const F=s.get(T[De]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Oe.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+De,o.TEXTURE_2D,F,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&p){const T=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function Vt(L){return Math.min(l.maxSamples,L.samples)}function Fe(L){const T=s.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function jt(L){const T=d.render.frame;_.get(L)!==T&&(_.set(L,T),L.update())}function nt(L,T){const ie=L.colorSpace,Ae=L.format,Se=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||ie!==Dc&&ie!==_r&&(Ut.getTransfer(ie)===Zt?(Ae!==sa||Se!==wi)&&ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",ie)),T}function ot(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(m.width=L.naturalWidth||L.width,m.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(m.width=L.displayWidth,m.height=L.displayHeight):(m.width=L.width,m.height=L.height),m}this.allocateTextureUnit=et,this.resetTextureUnits=de,this.getTextureUnits=ye,this.setTextureUnits=ze,this.setTexture2D=$,this.setTexture2DArray=me,this.setTexture3D=Ee,this.setTextureCube=be,this.rebindTextures=Jt,this.setupRenderTarget=It,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=at,this.useMultisampledRTT=Fe,this.dispose=ee}function QC(o,t){function i(s,l=_r){let f;const d=Ut.getTransfer(l);if(s===wi)return o.UNSIGNED_BYTE;if(s===Hp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Gp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Dx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===Ux)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===wx)return o.BYTE;if(s===Nx)return o.SHORT;if(s===El)return o.UNSIGNED_SHORT;if(s===Bp)return o.INT;if(s===ua)return o.UNSIGNED_INT;if(s===ra)return o.FLOAT;if(s===ca)return o.HALF_FLOAT;if(s===Lx)return o.ALPHA;if(s===Ox)return o.RGB;if(s===sa)return o.RGBA;if(s===Mr)return o.DEPTH_COMPONENT;if(s===Sr)return o.DEPTH_STENCIL;if(s===Px)return o.RED;if(s===Vp)return o.RED_INTEGER;if(s===Jr)return o.RG;if(s===Xp)return o.RG_INTEGER;if(s===kp)return o.RGBA_INTEGER;if(s===Ec||s===bc||s===Tc||s===Ac)if(d===Zt)if(f=t.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===Ec)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===bc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Tc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Ac)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=t.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===Ec)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===bc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Tc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Ac)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===ap||s===rp||s===sp||s===op)if(f=t.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===ap)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===rp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===sp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===op)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===lp||s===up||s===cp||s===fp||s===dp||s===wc||s===hp)if(f=t.get("WEBGL_compressed_texture_etc"),f!==null){if(s===lp||s===up)return d===Zt?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===cp)return d===Zt?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC;if(s===fp)return f.COMPRESSED_R11_EAC;if(s===dp)return f.COMPRESSED_SIGNED_R11_EAC;if(s===wc)return f.COMPRESSED_RG11_EAC;if(s===hp)return f.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===pp||s===mp||s===gp||s===vp||s===_p||s===xp||s===Sp||s===yp||s===Mp||s===Ep||s===bp||s===Tp||s===Ap||s===Rp)if(f=t.get("WEBGL_compressed_texture_astc"),f!==null){if(s===pp)return d===Zt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===mp)return d===Zt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===gp)return d===Zt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===vp)return d===Zt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===_p)return d===Zt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===xp)return d===Zt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Sp)return d===Zt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===yp)return d===Zt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Mp)return d===Zt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Ep)return d===Zt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===bp)return d===Zt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Tp)return d===Zt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Ap)return d===Zt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Rp)return d===Zt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Cp||s===wp||s===Np)if(f=t.get("EXT_texture_compression_bptc"),f!==null){if(s===Cp)return d===Zt?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===wp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Np)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Dp||s===Up||s===Nc||s===Lp)if(f=t.get("EXT_texture_compression_rgtc"),f!==null){if(s===Dp)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Up)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Nc)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Lp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===lo?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const JC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$C=`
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

}`;class e3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const s=new Qx(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new Pa({vertexShader:JC,fragmentShader:$C,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new es(new Hc(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class t3 extends ts{constructor(t,i){super();const s=this;let l=null,f=1,d=null,h="local-floor",p=1,m=null,_=null,v=null,x=null,M=null,b=null;const C=typeof XRWebGLBinding<"u",S=new e3,y={},D=i.getContextAttributes();let I=null,U=null;const z=[],O=[],E=new zt;let N=null,Z=null;const B=new Vi;B.viewport=new mn;const q=new Vi;q.viewport=new mn;const J=[B,q],ce=new hT;let G=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let $=z[w];return $===void 0&&($=new Ch,z[w]=$),$.getTargetRaySpace()},this.getControllerGrip=function(w){let $=z[w];return $===void 0&&($=new Ch,z[w]=$),$.getGripSpace()},this.getHand=function(w){let $=z[w];return $===void 0&&($=new Ch,z[w]=$),$.getHandSpace()};function Y(w){const $=O.indexOf(w.inputSource);if($===-1)return;const me=z[$];me!==void 0&&(me.update(w.inputSource,w.frame,m||d),me.dispatchEvent({type:w.type,data:w.inputSource}))}function V(){l.removeEventListener("select",Y),l.removeEventListener("selectstart",Y),l.removeEventListener("selectend",Y),l.removeEventListener("squeeze",Y),l.removeEventListener("squeezestart",Y),l.removeEventListener("squeezeend",Y),l.removeEventListener("end",V),l.removeEventListener("inputsourceschange",ue);for(let w=0;w<z.length;w++){const $=O[w];$!==null&&(O[w]=null,z[w].disconnect($))}G=null,ee=null,S.reset();for(const w in y)delete y[w];if(t.setRenderTarget(I),M=null,x=null,v=null,l=null,U=null,et.stop(),s.isPresenting=!1,t.setPixelRatio(N),t.setSize(E.width,E.height,!1),Z!==null){const w=Z.camera;w.fov=Z.fov,w.zoom=Z.zoom,w.updateProjectionMatrix(),Z=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){f=w,s.isPresenting===!0&&ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){h=w,s.isPresenting===!0&&ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(w){m=w},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return v===null&&C&&(v=new XRWebGLBinding(l,i)),v},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(w){if(l=w,l!==null){if(I=t.getRenderTarget(),l.addEventListener("select",Y),l.addEventListener("selectstart",Y),l.addEventListener("selectend",Y),l.addEventListener("squeeze",Y),l.addEventListener("squeezestart",Y),l.addEventListener("squeezeend",Y),l.addEventListener("end",V),l.addEventListener("inputsourceschange",ue),D.xrCompatible!==!0&&await i.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(E),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Ee=null,be=null;D.depth&&(be=D.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,me=D.stencil?Sr:Mr,Ee=D.stencil?lo:ua);const Pe={colorFormat:i.RGBA8,depthFormat:be,scaleFactor:f};v=this.getBinding(),x=v.createProjectionLayer(Pe),l.updateRenderState({layers:[x]}),t.setPixelRatio(1),t.setSize(x.textureWidth,x.textureHeight,!1),U=new oa(x.textureWidth,x.textureHeight,{format:sa,type:wi,depthTexture:new uo(x.textureWidth,x.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:D.stencil,colorSpace:t.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{const me={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(l,i,me),l.updateRenderState({baseLayer:M}),t.setPixelRatio(1),t.setSize(M.framebufferWidth,M.framebufferHeight,!1),U=new oa(M.framebufferWidth,M.framebufferHeight,{format:sa,type:wi,colorSpace:t.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1,storeMultisampledDepthBuffer:M.ignoreDepthValues===!1,storeMultisampledStencilBuffer:M.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(p),m=null,d=await l.requestReferenceSpace(h),et.setContext(l),et.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function ue(w){for(let $=0;$<w.removed.length;$++){const me=w.removed[$],Ee=O.indexOf(me);Ee>=0&&(O[Ee]=null,z[Ee].disconnect(me))}for(let $=0;$<w.added.length;$++){const me=w.added[$];let Ee=O.indexOf(me);if(Ee===-1){for(let Pe=0;Pe<z.length;Pe++)if(Pe>=O.length){O.push(me),Ee=Pe;break}else if(O[Pe]===null){O[Pe]=me,Ee=Pe;break}if(Ee===-1)break}const be=z[Ee];be&&be.connect(me)}}function ne(w,$){$===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices($.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(l===null)return;let $=w.near,me=w.far;S.texture!==null&&(S.depthNear>0&&($=S.depthNear),S.depthFar>0&&(me=S.depthFar)),ce.near=q.near=B.near=$,ce.far=q.far=B.far=me,(G!==ce.near||ee!==ce.far)&&(l.updateRenderState({depthNear:ce.near,depthFar:ce.far}),G=ce.near,ee=ce.far),ce.layers.mask=w.layers.mask|6,B.layers.mask=ce.layers.mask&-5,q.layers.mask=ce.layers.mask&-3;const Ee=w.parent,be=ce.cameras;ne(ce,Ee);for(let Pe=0;Pe<be.length;Pe++)ne(be[Pe],Ee);ce.projectionMatrix.copy(B.projectionMatrix),ce.projectionMatrixInverse.copy(B.projectionMatrixInverse),Z===null&&w.isPerspectiveCamera&&(Z={camera:w,fov:w.fov,zoom:w.zoom}),de(w,ce,Ee)};function de(w,$,me){me===null?w.matrix.copy($.matrixWorld):(w.matrix.copy(me.matrixWorld),w.matrix.invert(),w.matrix.multiply($.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy($.projectionMatrix),w.projectionMatrixInverse.copy($.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=bl*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return ce},this.getFoveation=function(){if(!(x===null&&M===null))return p},this.setFoveation=function(w){p=w,x!==null&&(x.fixedFoveation=w),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=w)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(ce)},this.getCameraTexture=function(w){return y[w]};let ye=null;function ze(w,$){if(_=$.getViewerPose(m||d),b=$,_!==null){const me=_.views;M!==null&&(t.setRenderTargetFramebuffer(U,M.framebuffer),t.setRenderTarget(U));let Ee=!1;me.length!==ce.cameras.length&&(ce.cameras.length=0,Ee=!0);for(let Me=0;Me<me.length;Me++){const Ge=me[Me];let vt=null;if(M!==null)vt=M.getViewport(Ge);else{const Qt=v.getViewSubImage(x,Ge);vt=Qt.viewport,Me===0&&(t.setRenderTargetTextures(U,Qt.colorTexture,Qt.depthStencilTexture),t.setRenderTarget(U))}let dt=J[Me];dt===void 0&&(dt=new Vi,dt.layers.enable(Me),dt.viewport=new mn,J[Me]=dt),dt.matrix.fromArray(Ge.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(Ge.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(vt.x,vt.y,vt.width,vt.height),Me===0&&(ce.matrix.copy(dt.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale)),Ee===!0&&ce.cameras.push(dt)}const be=l.enabledFeatures;if(be&&be.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&C){v=s.getBinding();const Me=v.getDepthInformation(me[0]);Me&&Me.isValid&&Me.texture&&S.init(Me,l.renderState)}if(be&&be.includes("camera-access")&&C){t.state.unbindTexture(),v=s.getBinding();for(let Me=0;Me<me.length;Me++){const Ge=me[Me].camera;if(Ge){let vt=y[Ge];vt||(vt=new Qx,y[Ge]=vt);const dt=v.getCameraImage(Ge);vt.sourceTexture=dt}}}}for(let me=0;me<z.length;me++){const Ee=O[me],be=z[me];Ee!==null&&be!==void 0&&be.update(Ee,$,m||d)}ye&&ye(w,$),$.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:$}),b=null}const et=new eS;et.setAnimationLoop(ze),this.setAnimationLoop=function(w){ye=w},this.dispose=function(){}}}const n3=new sn,cS=new ht;cS.set(-1,0,0,0,1,0,0,0,1);function i3(o,t){function i(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function s(S,y){y.color.getRGB(S.fogColor.value,Jx(o)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function l(S,y,D,I,U){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?f(S,y):y.isMeshLambertMaterial?(f(S,y),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(f(S,y),v(S,y)):y.isMeshPhongMaterial?(f(S,y),_(S,y),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(f(S,y),x(S,y),y.isMeshPhysicalMaterial&&M(S,y,U)):y.isMeshMatcapMaterial?(f(S,y),b(S,y)):y.isMeshDepthMaterial?f(S,y):y.isMeshDistanceMaterial?(f(S,y),C(S,y)):y.isMeshNormalMaterial?f(S,y):y.isLineBasicMaterial?(d(S,y),y.isLineDashedMaterial&&h(S,y)):y.isPointsMaterial?p(S,y,D,I):y.isSpriteMaterial?m(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function f(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,i(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,i(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===ii&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,i(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===ii&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,i(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,i(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const D=t.get(y),I=D.envMap,U=D.envMapRotation;I&&(S.envMap.value=I,S.envMapRotation.value.setFromMatrix4(n3.makeRotationFromEuler(U)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(cS),S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,S.aoMapTransform))}function d(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,i(y.map,S.mapTransform))}function h(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function p(S,y,D,I){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*D,S.scale.value=I*.5,y.map&&(S.map.value=y.map,i(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function m(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,i(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function _(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function v(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function x(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function M(S,y,D){S.ior.value=y.ior,y.diffuseRoughness>0&&(S.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(S.diffuseRoughnessMap.value=y.diffuseRoughnessMap,i(y.diffuseRoughnessMap,S.diffuseRoughnessMapTransform))),y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ii&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.retroreflectivity>0&&(S.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,S.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=D.texture,S.transmissionSamplerSize.value.set(D.width,D.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,S.specularIntensityMapTransform))}function b(S,y){y.matcap&&(S.matcap.value=y.matcap)}function C(S,y){const D=t.get(y).light;S.referencePosition.value.setFromMatrixPosition(D.matrixWorld),S.nearDistance.value=D.shadow.camera.near,S.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function a3(o,t,i,s){let l={},f={};function d(D,I){const U=I.program;s.uniformBlockBinding(D,U,l[D.id])}function h(D,I){let U=l[D.id];U===void 0&&(b(D),U=p(D),l[D.id]=U,D.addEventListener("dispose",S));const z=I.program;s.updateUBOMapping(D,z);const O=t.render.frame;f[D.id]!==O&&(m(D),f[D.id]=O)}function p(D){const I=o.createBuffer(),U=D.__size,z=D.usage;return o.bindBuffer(o.UNIFORM_BUFFER,I),o.bufferData(o.UNIFORM_BUFFER,U,z),o.bindBuffer(o.UNIFORM_BUFFER,null),I}function m(D){const I=l[D.id],U=D.uniforms,z=D.__cache;o.bindBuffer(o.UNIFORM_BUFFER,I);for(let O=0,E=U.length;O<E;O++){const N=U[O];if(Array.isArray(N))for(let Z=0,B=N.length;Z<B;Z++)_(N[Z],O,Z,z);else _(N,O,0,z)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function _(D,I,U,z){if(x(D,I,U,z)===!0){const O=D.__offset,E=D.value;if(Array.isArray(E)){let N=0;for(let Z=0;Z<E.length;Z++){const B=E[Z],q=C(B,!0);v(B,D.__data,N),N+=q.storage/Float32Array.BYTES_PER_ELEMENT}}else v(E,D.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,O,D.__data)}}function v(D,I,U){typeof D=="number"||typeof D=="boolean"?I[U]=D:D.isMatrix3?(I[U]=D.elements[0],I[U+1]=D.elements[1],I[U+2]=D.elements[2],I[U+3]=0,I[U+4]=D.elements[3],I[U+5]=D.elements[4],I[U+6]=D.elements[5],I[U+7]=0,I[U+8]=D.elements[6],I[U+9]=D.elements[7],I[U+10]=D.elements[8],I[U+11]=0):ArrayBuffer.isView(D)?I.set(D.subarray(0,I.length-U),U):D.toArray(I,U)}function x(D,I,U,z){const O=D.value,E=I+"_"+U;if(Array.isArray(O)){z[E]===void 0&&(z[E]=[]);const N=z[E];let Z=!1;for(let B=0;B<O.length;B++)M(O[B],N,B)===!0&&(Z=!0);return Z}return M(O,z,E)}function M(D,I,U){if(I[U]===void 0)return typeof D=="number"||typeof D=="boolean"?I[U]=D:ArrayBuffer.isView(D)?I[U]=D.slice():I[U]=D.clone(),!0;{const z=I[U];if(typeof D=="number"||typeof D=="boolean"){if(z!==D)return I[U]=D,!0}else{if(ArrayBuffer.isView(D))return!0;if(z.equals(D)===!1)return z.copy(D),!0}}return!1}function b(D){const I=D.uniforms;let U=0;const z=16;for(let E=0,N=I.length;E<N;E++){const Z=Array.isArray(I[E])?I[E]:[I[E]];for(let B=0,q=Z.length;B<q;B++){const J=Z[B],ce=Array.isArray(J.value)?J.value:[J.value],G=Array.isArray(I[E])||Array.isArray(J.value);let ee=U;for(let V=0,ue=ce.length;V<ue;V++){const ne=ce[V],de=C(ne,G),ye=U%z,ze=ye%de.boundary,et=ye+ze;U+=ze,et!==0&&z-et<de.storage&&(U+=z-et),V===0&&(ee=U),U+=de.storage}const Y=J.type==="int"?Int32Array:J.type==="uint"?Uint32Array:Float32Array;J.__data=new Y((U-ee)/Float32Array.BYTES_PER_ELEMENT),J.__offset=ee}}const O=U%z;return O>0&&(U+=z-O),D.__size=U,D.__cache={},this}function C(D,I){const U={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(U.boundary=4,U.storage=4):D.isVector2?(U.boundary=8,U.storage=8):D.isVector3||D.isColor?(U.boundary=16,U.storage=12):D.isVector4?(U.boundary=16,U.storage=16):D.isMatrix3?(U.boundary=16,U.storage=48):D.isMatrix4?(U.boundary=16,U.storage=64):D.isTexture?ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(D)?(U.boundary=16,U.storage=D.byteLength):ut("WebGLRenderer: Unsupported uniform value type.",D),I===!0&&(U.boundary=16,U.storage=Math.ceil(U.storage/16)*16),U}function S(D){const I=D.target;I.removeEventListener("dispose",S),o.deleteBuffer(l[I.id]),delete l[I.id],delete f[I.id]}function y(){for(const D in l)o.deleteBuffer(l[D]);l={},f={}}return{bind:d,update:h,dispose:y}}const r3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ia=null;function s3(){return ia===null&&(ia=new Jb(r3,16,16,Jr,ca),ia.name="DFG_LUT",ia.minFilter=ni,ia.magFilter=ni,ia.wrapS=Ua,ia.wrapT=Ua,ia.generateMipmaps=!1,ia.needsUpdate=!0),ia}class o3{constructor(t={}){const{canvas:i=fb(),context:s=null,depth:l=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:x=!1,outputBufferType:M=wi}=t;this.isWebGLRenderer=!0;let b;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=s.getContextAttributes().alpha}else b=d;const C=M,S=new Set([kp,Xp,Vp]),y=new Set([wi,ua,El,lo,Hp,Gp]),D=new Uint32Array(4),I=new Int32Array(4),U={textures:[],min:[],max:[],resolution:[]};let z=null,O=null;const E=[],N=[];let Z=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=La,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const B=this;let q=!1,J=null,ce=null,G=null,ee=null;this._outputColorSpace=Ci;let Y=0,V=0,ue=null,ne=-1,de=null;const ye=new mn,ze=new mn;let et=null;const w=new Rt(0);let $=0,me=i.width,Ee=i.height,be=1,Pe=null,tt=null;const Me=new mn(0,0,me,Ee),Ge=new mn(0,0,me,Ee);let vt=!1;const dt=new Pc,Qt=new jp;let Pt=!1,Nt=!1;const at=new sn,an=new oe,Qe=new mn,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Jt=!1;function It(){return ue===null?be:1}let W=s;function on(R,X){return i.getContext(R,X)}let Et,Vt,Fe,jt,nt,ot,L,T,ie,Ae,Se,Ne,Oe,he,ve,De,F,ge,pe,Ue,Re,Le,Ke;try{const R={alpha:!0,depth:l,stencil:f,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:v};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Fp}`),i.addEventListener("webglcontextlost",We,!1),i.addEventListener("webglcontextrestored",pt,!1),i.addEventListener("webglcontextcreationerror",Ve,!1),W===null){const X="webgl2";if(W=on(X,R),W===null)throw on(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(R){throw i.removeEventListener("webglcontextlost",We,!1),i.removeEventListener("webglcontextrestored",pt,!1),i.removeEventListener("webglcontextcreationerror",Ve,!1),Gt("WebGLRenderer: "+R.message),R}function it(){Et=new cR(W),Et.init(),Re=new QC(W,Et),Vt=new $1(W,Et,t,Re),Fe=new jC(W,Et),Vt.reversedDepthBuffer&&x&&Fe.buffers.depth.setReversed(!0),ce=W.createFramebuffer(),G=W.createFramebuffer(),ee=W.createFramebuffer(),jt=new hR(W),nt=new PC,ot=new KC(W,Et,Fe,nt,Vt,Re,jt),L=new uR(B),T=new mT(W),Le=new Q1(W,T),ie=new fR(W,T,jt,Le),Ae=new mR(W,ie,T,Le,jt),ge=new pR(W,Vt,ot),ve=new eR(nt),Se=new OC(B,L,Et,Vt,Le,ve),Ne=new i3(B,nt),Oe=new zC,he=new XC(Et),F=new K1(B,L,Fe,Ae,b,p),De=new ZC(B,Ae,Vt),Ke=new a3(W,jt,Vt,Fe),pe=new J1(W,Et,jt),Ue=new dR(W,Et,jt),jt.programs=Se.programs,B.capabilities=Vt,B.extensions=Et,B.properties=nt,B.renderLists=Oe,B.shadowMap=De,B.state=Fe,B.info=jt}C!==wi&&(Z=new vR(C,i.width,i.height,h,l,f));const Te=new t3(B,W);this.xr=Te,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const R=Et.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Et.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(R){R!==void 0&&(be=R,this.setSize(me,Ee,!1))},this.getSize=function(R){return R.set(me,Ee)},this.setSize=function(R,X,fe=!0){if(Te.isPresenting){ut("WebGLRenderer: Can't change size while VR device is presenting.");return}me=R,Ee=X,i.width=Math.floor(R*be),i.height=Math.floor(X*be),fe===!0&&(i.style.width=R+"px",i.style.height=X+"px"),Z!==null&&Z.setSize(i.width,i.height),this.setViewport(0,0,R,X)},this.getDrawingBufferSize=function(R){return R.set(me*be,Ee*be).floor()},this.setDrawingBufferSize=function(R,X,fe){me=R,Ee=X,be=fe,i.width=Math.floor(R*fe),i.height=Math.floor(X*fe),this.setViewport(0,0,R,X)},this.setEffects=function(R){if(C===wi){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let X=0;X<R.length;X++)if(R[X].isOutputPass===!0){ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Z.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ye)},this.getViewport=function(R){return R.copy(Me)},this.setViewport=function(R,X,fe,ae){R.isVector4?Me.set(R.x,R.y,R.z,R.w):Me.set(R,X,fe,ae),Fe.viewport(ye.copy(Me).multiplyScalar(It()).round())},this.getScissor=function(R){return R.copy(Ge)},this.setScissor=function(R,X,fe,ae){R.isVector4?Ge.set(R.x,R.y,R.z,R.w):Ge.set(R,X,fe,ae),Fe.scissor(ze.copy(Ge).multiplyScalar(It()).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(R){Fe.setScissorTest(vt=R)},this.setOpaqueSort=function(R){Pe=R},this.setTransparentSort=function(R){tt=R},this.getClearColor=function(R){return R.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(R=!0,X=!0,fe=!0){let ae=0;if(R){let re=!1;if(ue!==null){const Ce=ue.texture.format;re=S.has(Ce)}if(re){const Ce=ue.texture.type,ke=y.has(Ce),we=F.getClearColor(),Be=F.getClearAlpha(),Ye=we.r,rt=we.g,mt=we.b;ke?(D[0]=Ye,D[1]=rt,D[2]=mt,D[3]=Be,W.clearBufferuiv(W.COLOR,0,D)):(I[0]=Ye,I[1]=rt,I[2]=mt,I[3]=Be,W.clearBufferiv(W.COLOR,0,I))}else ae|=W.COLOR_BUFFER_BIT}X&&(ae|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),fe&&(ae|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&W.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),J=R},this.dispose=function(){i.removeEventListener("webglcontextlost",We,!1),i.removeEventListener("webglcontextrestored",pt,!1),i.removeEventListener("webglcontextcreationerror",Ve,!1),F.dispose(),Oe.dispose(),he.dispose(),ot.dispose(),nt.dispose(),L.dispose(),Ae.dispose(),ie.dispose(),Le.dispose(),Ke.dispose(),Se.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",Ia),Te.removeEventListener("sessionend",go),fa.stop()};function We(R){R.preventDefault(),y_("WebGLRenderer: Context Lost."),q=!0}function pt(){y_("WebGLRenderer: Context Restored."),q=!1;const R=jt.autoReset,X=De.enabled,fe=De.autoUpdate,ae=De.needsUpdate,re=De.type;it(),jt.autoReset=R,De.enabled=X,De.autoUpdate=fe,De.needsUpdate=ae,De.type=re}function Ve(R){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ft(R){const X=R.target;X.removeEventListener("dispose",Ft),ln(X)}function ln(R){ai(R),nt.remove(R)}function ai(R){const X=nt.get(R).programs;X!==void 0&&(X.forEach(function(fe){Se.releaseProgram(fe)}),R.isShaderMaterial&&Se.releaseShaderCache(R))}this.renderBufferDirect=function(R,X,fe,ae,re,Ce){X===null&&(X=Je);const ke=re.isMesh&&re.matrixWorld.determinantAffine()<0,we=Nl(R,X,fe,ae,re);Fe.setMaterial(ae,ke);let Be=fe.index,Ye=1;if(ae.wireframe===!0){if(Be=ie.getWireframeAttribute(fe),Be===void 0)return;Ye=2}const rt=fe.drawRange,mt=fe.attributes.position;let Ie=rt.start*Ye,yt=(rt.start+rt.count)*Ye;Ce!==null&&(Ie=Math.max(Ie,Ce.start*Ye),yt=Math.min(yt,(Ce.start+Ce.count)*Ye)),Be!==null?(Ie=Math.max(Ie,0),yt=Math.min(yt,Be.count)):mt!=null&&(Ie=Math.max(Ie,0),yt=Math.min(yt,mt.count));const un=yt-Ie;if(un<0||un===1/0)return;Le.setup(re,ae,we,fe,Be);let kt,Dt=pe;if(Be!==null&&(kt=T.get(Be),Dt=Ue,Dt.setIndex(kt)),re.isMesh)ae.wireframe===!0?(Fe.setLineWidth(ae.wireframeLinewidth*It()),Dt.setMode(W.LINES)):Dt.setMode(W.TRIANGLES);else if(re.isLine){let cn=ae.linewidth;cn===void 0&&(cn=1),Fe.setLineWidth(cn*It()),re.isLineSegments?Dt.setMode(W.LINES):re.isLineLoop?Dt.setMode(W.LINE_LOOP):Dt.setMode(W.LINE_STRIP)}else re.isPoints?Dt.setMode(W.POINTS):re.isSprite&&Dt.setMode(W.TRIANGLES);if(re.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))Dt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{const cn=re._multiDrawStarts,Ze=re._multiDrawCounts,An=re._multiDrawCount,Lt=Be?T.get(Be).bytesPerElement:1,da=nt.get(ae).currentProgram.getUniforms();for(let lt=0;lt<An;lt++)da.setValue(W,"_gl_DrawID",lt),Dt.render(cn[lt]/Lt,Ze[lt])}else if(re.isInstancedMesh)Dt.renderInstances(Ie,un,re.count);else if(fe.isInstancedBufferGeometry){const cn=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,Ze=Math.min(fe.instanceCount,cn);Dt.renderInstances(Ie,un,Ze)}else Dt.render(Ie,un)};function Er(R,X,fe,ae){J!==null&&R.isNodeMaterial&&J.setObject(ae,R),Pt===!0&&ve.setState(R,fe,!1),R.transparent===!0&&R.side===Da&&R.forceSinglePass===!1?(R.side=ii,R.needsUpdate=!0,Fa(R,X,ae),R.side=Qr,R.needsUpdate=!0,Fa(R,X,ae),R.side=Da):Fa(R,X,ae)}this.compile=function(R,X,fe=null){fe===null&&(fe=R),J!==null&&J.renderStart(R,X,fe),O=he.get(fe),O.init(X),N.push(O),fe.traverseVisible(function(re){re.isLight&&re.layers.test(X.layers)&&(O.pushLight(re),re.castShadow&&O.pushShadow(re))}),R!==fe&&R.traverseVisible(function(re){re.isLight&&re.layers.test(X.layers)&&(O.pushLight(re),re.castShadow&&O.pushShadow(re))}),O.setupLights(),J!==null&&J.updateLights(O.state.lightsArray),Nt=this.localClippingEnabled,Pt=ve.init(this.clippingPlanes,Nt),Pt===!0&&ve.setGlobalState(this.clippingPlanes,X),J!==null&&De.render(O.state.shadowsArray,fe,X);const ae=new Set;return R.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;const Ce=re.material;if(Ce)if(Array.isArray(Ce))for(let ke=0;ke<Ce.length;ke++){const we=Ce[ke];Er(we,fe,X,re),ae.add(we)}else Er(Ce,fe,X,re),ae.add(Ce)}),O=N.pop(),J!==null&&J.renderEnd(),ae},this.compileAsync=function(R,X,fe=null){const ae=this.compile(R,X,fe);return new Promise(re=>{function Ce(){if(ae.forEach(function(ke){const Be=nt.get(ke).currentProgram;(Be===void 0||Be.isReady())&&ae.delete(ke)}),ae.size===0){re(R);return}setTimeout(Ce,10)}Et.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Di=null;function ns(R){Di&&Di(R)}function Ia(){fa.stop()}function go(){fa.start()}const fa=new eS;fa.setAnimationLoop(ns),typeof self<"u"&&fa.setContext(self),this.setAnimationLoop=function(R){Di=R,Te.setAnimationLoop(R),R===null?fa.stop():fa.start()},Te.addEventListener("sessionstart",Ia),Te.addEventListener("sessionend",go),this.render=function(R,X){if(X!==void 0&&X.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;J!==null&&J.renderStart(R,X);const fe=Te.enabled===!0&&Te.isPresenting===!0,ae=Z!==null&&(ue===null||fe)&&Z.begin(B,ue);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(Z===null||Z.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(X),X=Te.getCamera()),R.isScene===!0&&R.onBeforeRender(B,R,X,ue),O=he.get(R,N.length),O.init(X),O.state.textureUnits=ot.getTextureUnits(),N.push(O),at.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Qt.setFromArrayCamera(X):dt.setFromProjectionMatrix(at,ki,X.reversedDepth),Nt=this.localClippingEnabled,Pt=ve.init(this.clippingPlanes,Nt),z=Oe.get(R,E.length),z.init(),E.push(z),this.info.render.frame++,Te.enabled===!0&&Te.isPresenting===!0){const ke=B.xr.getDepthSensingMesh();ke!==null&&is(ke,X,-1/0,B.sortObjects)}is(R,X,0,B.sortObjects),z.finish(),J!==null&&J.updateLights(O.state.lightsArray),B.sortObjects===!0&&z.sort(Pe,tt),Jt=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,Jt&&F.addToRenderList(z,R),this.info.autoReset===!0&&this.info.reset(),Pt===!0&&ve.beginShadows();const re=O.state.shadowsArray;if(De.render(re,R,X),Pt===!0&&ve.endShadows(),(ae&&Z.hasRenderPass())===!1){const ke=z.opaque,we=z.transmissive;if(O.setupLights(),X.isArrayCamera){const Be=X.cameras;if(we.length>0)for(let Ye=0,rt=Be.length;Ye<rt;Ye++){const mt=Be[Ye];za(ke,we,R,mt)}Jt&&F.render(R);for(let Ye=0,rt=Be.length;Ye<rt;Ye++){const mt=Be[Ye];as(z,R,mt,mt.viewport)}}else we.length>0&&za(ke,we,R,X),Jt&&F.render(R),as(z,R,X)}ue!==null&&V===0&&(ot.updateMultisampleRenderTarget(ue),ot.updateRenderTargetMipmap(ue)),ae&&Z.end(B),R.isScene===!0&&R.onAfterRender(B,R,X),Le.resetDefaultState(),ne=-1,de=null,N.pop(),N.length>0?(O=N[N.length-1],ot.setTextureUnits(O.state.textureUnits),Pt===!0&&ve.setGlobalState(B.clippingPlanes,O.state.camera)):O=null,E.pop(),E.length>0?z=E[E.length-1]:z=null,J!==null&&J.renderEnd()};function is(R,X,fe,ae){if(R.visible===!1)return;if(R.layers.test(X.layers)){if(R.isGroup)fe=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(X);else if(R.isLight)O.pushLight(R),R.castShadow&&O.pushShadow(R);else if(R.isSprite){const ke=X.isArrayCamera?Qt:dt;if(!R.frustumCulled||R.intersectsFrustum(ke)){ae&&Qe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(at);const we=Ae.update(R),Be=R.material;Be.visible&&z.push(R,we,Be,fe,Qe.z,null,X)}}else if(R.isMesh||R.isLine||R.isPoints){const ke=X.isArrayCamera?Qt:dt;if(!R.frustumCulled||R.intersectsFrustum(ke)){const we=Ae.update(R),Be=R.material;if(ae&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Qe.copy(R.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Qe.copy(we.boundingSphere.center)),Qe.applyMatrix4(R.matrixWorld).applyMatrix4(at)),Array.isArray(Be)){const Ye=we.groups;for(let rt=0,mt=Ye.length;rt<mt;rt++){const Ie=Ye[rt],yt=Be[Ie.materialIndex];yt&&yt.visible&&z.push(R,we,yt,fe,Qe.z,Ie,X)}}else Be.visible&&z.push(R,we,Be,fe,Qe.z,null,X)}}}const Ce=R.children;for(let ke=0,we=Ce.length;ke<we;ke++)is(Ce[ke],X,fe,ae)}function as(R,X,fe,ae){const{opaque:re,transmissive:Ce,transparent:ke}=R;O.setupLightsView(fe),Pt===!0&&ve.setGlobalState(B.clippingPlanes,fe),ae&&Fe.viewport(ye.copy(ae)),re.length>0&&rs(re,X,fe),Ce.length>0&&rs(Ce,X,fe),ke.length>0&&rs(ke,X,fe),Fe.buffers.depth.setTest(!0),Fe.buffers.depth.setMask(!0),Fe.buffers.color.setMask(!0),Fe.setPolygonOffset(!1)}function za(R,X,fe,ae){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[ae.id]===void 0){const Ie=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");O.state.transmissionRenderTarget[ae.id]=new oa(1,1,{generateMipmaps:!0,type:Ie?ca:wi,minFilter:xr,samples:Math.max(4,Vt.samples),stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ut.workingColorSpace})}const Ce=O.state.transmissionRenderTarget[ae.id],ke=ae.viewport||ye;Ce.setSize(ke.z*B.transmissionResolutionScale,ke.w*B.transmissionResolutionScale);const we=B.getRenderTarget(),Be=B.getActiveCubeFace(),Ye=B.getActiveMipmapLevel();B.setRenderTarget(Ce),B.getClearColor(w),$=B.getClearAlpha(),$<1&&B.setClearColor(16777215,.5),B.clear(),Jt&&F.render(fe);const rt=B.toneMapping;B.toneMapping=La;const mt=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),O.setupLightsView(ae),Pt===!0&&ve.setGlobalState(B.clippingPlanes,ae),rs(R,fe,ae),ot.updateMultisampleRenderTarget(Ce),ot.updateRenderTargetMipmap(Ce),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let yt=0,un=X.length;yt<un;yt++){const kt=X[yt],{object:Dt,geometry:cn,material:Ze,group:An}=kt;if(Ze.side===Da&&Dt.layers.test(ae.layers)){const Lt=Ze.side;Ze.side=ii,Ze.needsUpdate=!0,vo(Dt,fe,ae,cn,Ze,An),Ze.side=Lt,Ze.needsUpdate=!0,Ie=!0}}Ie===!0&&(ot.updateMultisampleRenderTarget(Ce),ot.updateRenderTargetMipmap(Ce))}B.setRenderTarget(we,Be,Ye),B.setClearColor(w,$),mt!==void 0&&(ae.viewport=mt),B.toneMapping=rt}function rs(R,X,fe){const ae=X.isScene===!0?X.overrideMaterial:null;for(let re=0,Ce=R.length;re<Ce;re++){const ke=R[re],{object:we,geometry:Be,group:Ye}=ke;let rt=ke.material;rt.allowOverride===!0&&ae!==null&&(rt=ae),we.layers.test(fe.layers)&&vo(we,X,fe,Be,rt,Ye)}}function vo(R,X,fe,ae,re,Ce){J!==null&&re.isNodeMaterial&&J.setObject(R,re),R.onBeforeRender(B,X,fe,ae,re,Ce),R.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),re.onBeforeRender(B,X,fe,ae,R,Ce),re.transparent===!0&&re.side===Da&&re.forceSinglePass===!1?(re.side=ii,re.needsUpdate=!0,B.renderBufferDirect(fe,X,ae,re,R,Ce),re.side=Qr,re.needsUpdate=!0,B.renderBufferDirect(fe,X,ae,re,R,Ce),re.side=Da):B.renderBufferDirect(fe,X,ae,re,R,Ce),R.onAfterRender(B,X,fe,ae,re,Ce)}function _o(R){let X=0;for(const fe of R)fe.texture!==null&&X++;return X}function Fa(R,X,fe){X.isScene!==!0&&(X=Je);const ae=nt.get(R),re=O.state.lights,Ce=O.state.shadowsArray,ke=re.state.version,we=Se.getParameters(R,re.state,Ce,X,fe,O.state.lightProbeGridArray),Be=Se.getProgramCacheKey(we);let Ye=ae.programs;ae.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?X.environment:null,ae.fog=X.fog;const rt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ae.envMap=L.get(R.envMap||ae.environment,rt),ae.envMapRotation=ae.environment!==null&&R.envMap===null?X.environmentRotation:R.envMapRotation,Ye===void 0&&(R.addEventListener("dispose",Ft),Ye=new Map,ae.programs=Ye,ae.programVariants=new Map);let mt=Ye.get(Be);if(mt!==void 0){if(ae.currentProgram===mt&&ae.lightsStateVersion===ke)return So(R,we),mt}else we.uniforms=Se.getUniforms(R),J!==null&&R.isNodeMaterial&&J.build(R,fe,we),R.onBeforeCompile(we,B),mt=Se.acquireProgram(we,Be),Ye.set(Be,mt),ae.uniforms=we.uniforms;const Ie=ae.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ie.clippingPlanes=ve.uniform),So(R,we),ae.needsLights=Mn(R),ae.lightsStateVersion=ke,ae.needsLights&&(Ie.ambientLightColor.value=re.state.ambient,Ie.lightProbe.value=re.state.probe,Ie.sunLights.value=re.state.sun,Ie.sunLightShadows.value=re.state.sunShadow,Ie.directionalLights.value=re.state.directional,Ie.directionalLightShadows.value=re.state.directionalShadow,Ie.spotLights.value=re.state.spot,Ie.spotLightShadows.value=re.state.spotShadow,Ie.rectAreaLights.value=re.state.rectArea,Ie.ltc_1.value=re.state.rectAreaLTC1,Ie.ltc_2.value=re.state.rectAreaLTC2,Ie.pointLights.value=re.state.point,Ie.pointLightShadows.value=re.state.pointShadow,Ie.hemisphereLights.value=re.state.hemi,Ie.sunShadowMatrix.value=re.state.sunShadowMatrix,Ie.sunShadowCascade.value=re.state.sunShadowCascade,Ie.directionalShadowMatrix.value=re.state.directionalShadowMatrix,Ie.spotLightMatrix.value=re.state.spotLightMatrix,Ie.spotLightMap.value=re.state.spotLightMap,Ie.pointShadowMatrix.value=re.state.pointShadowMatrix),ae.numLightProbeGrids=_o(O.state.lightProbeGridArray),ae.currentProgram=mt,ae.uniformsList=null,mt}function xo(R,X,fe,ae,re){const Ce=nt.get(R),ke=Ce.currentProgram.id+","+ae+","+re;let we=Ce.programVariants.get(ke);return we===void 0?(we=Fa(R,X,fe),Ce.programVariants.set(ke,we)):(Ce.currentProgram=we,Ce.uniformsList=null,Ce.outputColorSpace=ae,Ce.toneMapping=re),we}function ss(R){if(R.uniformsList===null){const X=R.currentProgram.getUniforms();R.uniformsList=Cc.seqWithValue(X.seq,R.uniforms)}return R.uniformsList}function So(R,X){const fe=nt.get(R);fe.outputColorSpace=X.outputColorSpace,fe.batching=X.batching,fe.batchingColor=X.batchingColor,fe.instancing=X.instancing,fe.instancingColor=X.instancingColor,fe.instancingMorph=X.instancingMorph,fe.skinning=X.skinning,fe.morphTargets=X.morphTargets,fe.morphNormals=X.morphNormals,fe.morphColors=X.morphColors,fe.morphTargetsCount=X.morphTargetsCount,fe.numClippingPlanes=X.numClippingPlanes,fe.numIntersection=X.numClipIntersection,fe.vertexAlphas=X.vertexAlphas,fe.vertexTangents=X.vertexTangents,fe.toneMapping=X.toneMapping}function Nl(R,X,fe,ae,re){X.isScene!==!0&&(X=Je),ot.resetTextureUnits();const Ce=X.fog,ke=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial?X.environment:null,we=ue===null?B.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Ut.workingColorSpace,Be=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial&&!ae.envMap||ae.isMeshPhongMaterial&&!ae.envMap,Ye=L.get(ae.envMap||ke,Be),rt=ae.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,mt=!!fe.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Ie=!!fe.morphAttributes.position,yt=!!fe.morphAttributes.normal,un=!!fe.morphAttributes.color;let kt=La;ae.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(kt=B.toneMapping);const Dt=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,cn=Dt!==void 0?Dt.length:0,Ze=nt.get(ae),An=O.state.lights;if(Pt===!0&&(Nt===!0||R!==de)){const nn=R===de&&ae.id===ne;ve.setState(ae,R,nn)}let Lt=!1,da=!1;ae.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==An.state.version||re.isBatchedMesh&&Ze.batching===!1||!re.isBatchedMesh&&Ze.batching===!0||re.isBatchedMesh&&Ze.batchingColor===!0&&re._colorsTexture===null||re.isBatchedMesh&&Ze.batchingColor===!1&&re._colorsTexture!==null||re.isInstancedMesh&&Ze.instancing===!1||!re.isInstancedMesh&&Ze.instancing===!0||re.isSkinnedMesh&&Ze.skinning===!1||!re.isSkinnedMesh&&Ze.skinning===!0||re.isInstancedMesh&&Ze.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&Ze.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&Ze.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&Ze.instancingMorph===!1&&re.morphTexture!==null||Ze.envMap!==Ye||ae.fog===!0&&Ze.fog!==Ce||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==ve.numPlanes||Ze.numIntersection!==ve.numIntersection)||Ze.vertexAlphas!==rt||Ze.vertexTangents!==mt||Ze.morphTargets!==Ie||Ze.morphNormals!==yt||Ze.morphColors!==un||Ze.morphTargetsCount!==cn||Ze.numLightProbeGrids!==_o(O.state.lightProbeGridArray)?Lt=!0:(Ze.outputColorSpace!==we||Ze.toneMapping!==kt)&&(da=!0):(Lt=!0,Ze.__version=ae.version);let lt=Ze.currentProgram;(Lt===!0||da===!0)&&(lt=da===!0?xo(ae,X,re,we,kt):Fa(ae,X,re),J&&ae.isNodeMaterial&&J.onUpdateProgram(ae,lt,Ze));let br=!1,ri=!1,gi=!1;const gt=lt.getUniforms(),Bt=Ze.uniforms;if(Fe.useProgram(lt.program)&&(br=!0,ri=!0,gi=!0),ae.id!==ne&&(ne=ae.id,ri=!0),br||de!==R){Fe.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),gt.setValue(W,"projectionMatrix",R.projectionMatrix),gt.setValue(W,"viewMatrix",R.matrixWorldInverse);const dn=gt.map.cameraPosition;dn!==void 0&&dn.setValue(W,an.setFromMatrixPosition(R.matrixWorld)),Vt.logarithmicDepthBuffer&&gt.setValue(W,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&gt.setValue(W,"isOrthographic",R.isOrthographicCamera===!0),de!==R&&(de=R,ri=!0,gi=!0)}if(Ze.needsLights&&(An.state.sunShadowMap.length>0&&gt.setValue(W,"sunShadowMap",An.state.sunShadowMap,ot),An.state.directionalShadowMap.length>0&&gt.setValue(W,"directionalShadowMap",An.state.directionalShadowMap,ot),An.state.spotShadowMap.length>0&&gt.setValue(W,"spotShadowMap",An.state.spotShadowMap,ot),An.state.pointShadowMap.length>0&&gt.setValue(W,"pointShadowMap",An.state.pointShadowMap,ot)),re.isSkinnedMesh){gt.setOptional(W,re,"bindMatrix"),gt.setOptional(W,re,"bindMatrixInverse");const nn=re.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),gt.setValue(W,"boneTexture",nn.boneTexture,ot))}re.isBatchedMesh&&(gt.setOptional(W,re,"batchingTexture"),gt.setValue(W,"batchingTexture",re._matricesTexture,ot),gt.setOptional(W,re,"batchingIdTexture"),gt.setValue(W,"batchingIdTexture",re._indirectTexture,ot),gt.setOptional(W,re,"batchingColorTexture"),re._colorsTexture!==null&&gt.setValue(W,"batchingColorTexture",re._colorsTexture,ot));const jn=fe.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&ge.update(re,fe,lt),(ri||Ze.receiveShadow!==re.receiveShadow)&&(Ze.receiveShadow=re.receiveShadow,gt.setValue(W,"receiveShadow",re.receiveShadow)),(ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial)&&ae.envMap===null&&X.environment!==null&&(Bt.envMapIntensity.value=X.environmentIntensity),Bt.dfgLUT!==void 0&&(Bt.dfgLUT.value=s3()),ri){if(gt.setValue(W,"toneMappingExposure",B.toneMappingExposure),Ze.needsLights&&Ui(Bt,gi),Ce&&ae.fog===!0&&Ne.refreshFogUniforms(Bt,Ce),Ne.refreshMaterialUniforms(Bt,ae,be,Ee,O.state.transmissionRenderTarget[R.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){const nn=U;let dn=0;for(const vi of O.state.lightProbeGridArray)vi.texture!==null&&(nn.textures[dn]=vi.texture,nn.min[dn]=vi.boundingBox.min,nn.max[dn]=vi.boundingBox.max,nn.resolution[dn]=vi.resolution,dn++);for(const vi in nn)nn[vi].length=dn;Bt.probesSH.value=nn.textures,Bt.probesMin.value=nn.min,Bt.probesMax.value=nn.max,Bt.probesResolution.value=nn.resolution}Cc.upload(W,ss(Ze),Bt,ot)}if(ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Cc.upload(W,ss(Ze),Bt,ot),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&gt.setValue(W,"center",re.center),gt.setValue(W,"modelViewMatrix",re.modelViewMatrix),gt.setValue(W,"normalMatrix",re.normalMatrix),gt.setValue(W,"modelMatrix",re.matrixWorld),ae.uniformsGroups!==void 0){const nn=ae.uniformsGroups;for(let dn=0,vi=nn.length;dn<vi;dn++){const Dl=nn[dn];Ke.update(Dl,lt),Ke.bind(Dl,lt)}}return lt}function Ui(R,X){R.ambientLightColor.needsUpdate=X,R.lightProbe.needsUpdate=X,R.sunLights.needsUpdate=X,R.sunLightShadows.needsUpdate=X,R.directionalLights.needsUpdate=X,R.directionalLightShadows.needsUpdate=X,R.pointLights.needsUpdate=X,R.pointLightShadows.needsUpdate=X,R.spotLights.needsUpdate=X,R.spotLightShadows.needsUpdate=X,R.rectAreaLights.needsUpdate=X,R.hemisphereLights.needsUpdate=X}function Mn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(R,X,fe){const ae=nt.get(R);ae.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),nt.get(R.texture).__webglTexture=X,nt.get(R.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:fe,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,X){const fe=nt.get(R);fe.__webglFramebuffer=X,fe.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(R,X=0,fe=0){ue=R,Y=X,V=fe;let ae=null,re=!1,Ce=!1;if(R){const we=nt.get(R);if(we.__useDefaultFramebuffer!==void 0){Fe.bindFramebuffer(W.FRAMEBUFFER,we.__webglFramebuffer),ye.copy(R.viewport),ze.copy(R.scissor),et=R.scissorTest,Fe.viewport(ye),Fe.scissor(ze),Fe.setScissorTest(et),ne=-1;return}else if(we.__webglFramebuffer===void 0)ot.setupRenderTarget(R);else if(we.__hasExternalTextures)ot.rebindTextures(R,nt.get(R.texture).__webglTexture,nt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const rt=R.depthTexture;if(we.__boundDepthTexture!==rt){if(rt!==null&&nt.has(rt)&&(R.width!==rt.image.width||R.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ot.setupDepthRenderbuffer(R)}}const Be=R.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Ce=!0);const Ye=nt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ye[X])?ae=Ye[X][fe]:ae=Ye[X],re=!0):R.samples>0&&ot.useMultisampledRTT(R)===!1?ae=nt.get(R).__webglMultisampledFramebuffer:Array.isArray(Ye)?ae=Ye[fe]:ae=Ye,ye.copy(R.viewport),ze.copy(R.scissor),et=R.scissorTest}else ye.copy(Me).multiplyScalar(be).floor(),ze.copy(Ge).multiplyScalar(be).floor(),et=vt;if(fe!==0&&(ae=ce),Fe.bindFramebuffer(W.FRAMEBUFFER,ae)&&Fe.drawBuffers(R,ae),Fe.viewport(ye),Fe.scissor(ze),Fe.setScissorTest(et),re){const we=nt.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+X,we.__webglTexture,fe)}else if(Ce){const we=X;for(let Be=0;Be<R.textures.length;Be++){const Ye=nt.get(R.textures[Be]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Be,Ye.__webglTexture,fe,we)}}else if(R!==null&&fe!==0){const we=nt.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,we.__webglTexture,fe)}ne=-1};function Dn(R){const X=nt.get(R);return(X.__readFormat!==R.format||X.__readType!==R.type)&&(X.__readFormat=R.format,X.__readType=R.type,X.__formatReadable=Vt.textureFormatReadable(R.format),X.__typeReadable=Vt.textureTypeReadable(R.type)),X}this.readRenderTargetPixels=function(R,X,fe,ae,re,Ce,ke,we=0){if(!(R&&R.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=nt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ke!==void 0&&(Be=Be[ke],Array.isArray(Be)&&(Be=Be[0])),Be){Fe.bindFramebuffer(W.FRAMEBUFFER,Be);try{const Ye=R.textures[we],rt=Ye.format,mt=Ye.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+we);const Ie=Dn(Ye);if(Ie.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=R.width-ae&&fe>=0&&fe<=R.height-re&&W.readPixels(X,fe,ae,re,Re.convert(rt),Re.convert(mt),Ce)}finally{const Ye=ue!==null?nt.get(ue).__webglFramebuffer:null;Fe.bindFramebuffer(W.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(R,X,fe,ae,re,Ce,ke,we=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=nt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ke!==void 0&&(Be=Be[ke],Array.isArray(Be)&&(Be=Be[0])),Be)if(X>=0&&X<=R.width-ae&&fe>=0&&fe<=R.height-re){Fe.bindFramebuffer(W.FRAMEBUFFER,Be);const Ye=R.textures[we],rt=Ye.format,mt=Ye.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+we);const Ie=Dn(Ye);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const yt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,yt),W.bufferData(W.PIXEL_PACK_BUFFER,Ce.byteLength,W.STREAM_READ),W.readPixels(X,fe,ae,re,Re.convert(rt),Re.convert(mt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);const un=ue!==null?nt.get(ue).__webglFramebuffer:null;Fe.bindFramebuffer(W.FRAMEBUFFER,un);const kt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await db(W,kt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,yt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ce),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(yt),W.deleteSync(kt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,X=null,fe=0){const ae=Math.pow(2,-fe),re=Math.floor(R.image.width*ae),Ce=Math.floor(R.image.height*ae),ke=X!==null?X.x:0,we=X!==null?X.y:0;ot.setTexture2D(R,0),W.copyTexSubImage2D(W.TEXTURE_2D,fe,0,0,ke,we,re,Ce),Fe.unbindTexture()},this.copyTextureToTexture=function(R,X,fe=null,ae=null,re=0,Ce=0){let ke,we,Be,Ye,rt,mt,Ie,yt,un;const kt=R.isCompressedTexture?R.mipmaps[Ce]:R.image;if(fe!==null)ke=fe.max.x-fe.min.x,we=fe.max.y-fe.min.y,Be=fe.isBox3?fe.max.z-fe.min.z:1,Ye=fe.min.x,rt=fe.min.y,mt=fe.isBox3?fe.min.z:0;else{const gt=Math.pow(2,-re);ke=Math.floor(kt.width*gt),we=Math.floor(kt.height*gt),R.isDataArrayTexture?Be=kt.depth:R.isData3DTexture?Be=Math.floor(kt.depth*gt):Be=1,Ye=0,rt=0,mt=0}ae!==null?(Ie=ae.x,yt=ae.y,un=ae.z):(Ie=0,yt=0,un=0);const Dt=Re.convert(X.format),cn=Re.convert(X.type);let Ze;X.isData3DTexture?(ot.setTexture3D(X,0),Ze=W.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(ot.setTexture2DArray(X,0),Ze=W.TEXTURE_2D_ARRAY):(ot.setTexture2D(X,0),Ze=W.TEXTURE_2D),Fe.activeTexture(W.TEXTURE0),Fe.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,X.flipY),Fe.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Fe.pixelStorei(W.UNPACK_ALIGNMENT,X.unpackAlignment);const An=Fe.getParameter(W.UNPACK_ROW_LENGTH),Lt=Fe.getParameter(W.UNPACK_IMAGE_HEIGHT),da=Fe.getParameter(W.UNPACK_SKIP_PIXELS),lt=Fe.getParameter(W.UNPACK_SKIP_ROWS),br=Fe.getParameter(W.UNPACK_SKIP_IMAGES);Fe.pixelStorei(W.UNPACK_ROW_LENGTH,kt.width),Fe.pixelStorei(W.UNPACK_IMAGE_HEIGHT,kt.height),Fe.pixelStorei(W.UNPACK_SKIP_PIXELS,Ye),Fe.pixelStorei(W.UNPACK_SKIP_ROWS,rt),Fe.pixelStorei(W.UNPACK_SKIP_IMAGES,mt);const ri=R.isDataArrayTexture||R.isData3DTexture,gi=X.isDataArrayTexture||X.isData3DTexture;if(R.isDepthTexture){const gt=nt.get(R),Bt=nt.get(X),jn=nt.get(gt.__renderTarget),nn=nt.get(Bt.__renderTarget);Fe.bindFramebuffer(W.READ_FRAMEBUFFER,jn.__webglFramebuffer),Fe.bindFramebuffer(W.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let dn=0;dn<Be;dn++)ri&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,nt.get(R).__webglTexture,re,mt+dn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,nt.get(X).__webglTexture,Ce,un+dn)),W.blitFramebuffer(Ye,rt,Ye+ke,rt+we,Ie,yt,Ie+ke,yt+we,W.DEPTH_BUFFER_BIT,W.NEAREST);Fe.bindFramebuffer(W.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(re!==0||R.isRenderTargetTexture||nt.has(R)){const gt=nt.get(R),Bt=nt.get(X);Fe.bindFramebuffer(W.READ_FRAMEBUFFER,G),Fe.bindFramebuffer(W.DRAW_FRAMEBUFFER,ee);for(let jn=0;jn<Be;jn++)ri?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,gt.__webglTexture,re,mt+jn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,gt.__webglTexture,re),gi?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Bt.__webglTexture,Ce,un+jn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Bt.__webglTexture,Ce),re!==0?W.blitFramebuffer(Ye,rt,Ye+ke,rt+we,Ie,yt,Ie+ke,yt+we,W.COLOR_BUFFER_BIT,W.NEAREST):gi?W.copyTexSubImage3D(Ze,Ce,Ie,yt,un+jn,Ye,rt,ke,we):W.copyTexSubImage2D(Ze,Ce,Ie,yt,Ye,rt,ke,we);Fe.bindFramebuffer(W.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else gi?R.isDataTexture||R.isData3DTexture?W.texSubImage3D(Ze,Ce,Ie,yt,un,ke,we,Be,Dt,cn,kt.data):X.isCompressedArrayTexture?W.compressedTexSubImage3D(Ze,Ce,Ie,yt,un,ke,we,Be,Dt,kt.data):W.texSubImage3D(Ze,Ce,Ie,yt,un,ke,we,Be,Dt,cn,kt):R.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Ce,Ie,yt,ke,we,Dt,cn,kt.data):R.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Ce,Ie,yt,kt.width,kt.height,Dt,kt.data):W.texSubImage2D(W.TEXTURE_2D,Ce,Ie,yt,ke,we,Dt,cn,kt);Fe.pixelStorei(W.UNPACK_ROW_LENGTH,An),Fe.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Lt),Fe.pixelStorei(W.UNPACK_SKIP_PIXELS,da),Fe.pixelStorei(W.UNPACK_SKIP_ROWS,lt),Fe.pixelStorei(W.UNPACK_SKIP_IMAGES,br),Ce===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&W.generateMipmap(Ze),Fe.unbindTexture()},this.initRenderTarget=function(R){nt.get(R).__webglFramebuffer===void 0&&ot.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ot.setTextureCube(R,0):R.isData3DTexture?ot.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ot.setTexture2DArray(R,0):ot.setTexture2D(R,0),Fe.unbindTexture()},this.resetState=function(){Y=0,V=0,ue=null,Fe.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(t),i.unpackColorSpace=Ut._getUnpackColorSpace()}}const l3=`
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uPointSize;
  uniform float uMotionScale;
  uniform vec2 uMouse;

  varying float vDepth;

  // 3D wavy flower displacement across all spherical angles (multi-petal wavy corners)
  float orbitalFlowerDisp(vec3 p, float t) {
    float theta = atan(p.y, p.x);
    float phi = acos(clamp(p.z, -1.0, 1.0));

    float petals = sin(7.0 * theta + p.z * 2.4 + t * 0.24) * sin(phi * 3.5);
    float latitudeWave = cos(6.0 * phi - t * 0.20) * sin(phi);
    float organicRipple = sin(p.x * 5.2 + t * 0.28) * cos(p.y * 5.2 - t * 0.22);

    // Subtle cursor-reactive ripple
    float mouseInfluence = dot(p.xy, uMouse) * 0.12;

    return petals * 0.34 + latitudeWave * 0.18 + organicRipple * 0.14 + mouseInfluence;
  }

  void main() {
    vec3 dir = normalize(position);
    float t = uTime * uMotionScale;

    float disp = orbitalFlowerDisp(dir, t);
    vec3 displaced = dir * (1.34 + disp);

    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float dist = max(-mvPosition.z, 0.5);
    vDepth = clamp((dist - 3.6) / 4.2, 0.0, 1.0);

    gl_PointSize = uPointSize * uPixelRatio * (4.8 / dist);
  }
`,u3=`
  uniform vec3 uColorPrimary;
  uniform vec3 uColorSecondary;
  uniform float uOpacity;

  varying float vDepth;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Crisp micro-dot
    float alpha = smoothstep(0.5, 0.18, d);
    vec3 col = mix(uColorSecondary, uColorPrimary, vDepth);
    float depthFade = mix(1.0, 0.32, vDepth);

    gl_FragColor = vec4(col, alpha * uOpacity * depthFade);
  }
`,c3=`
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uMotionScale;

  attribute float aSize;
  attribute float aPhase;

  varying float vPulse;

  void main() {
    float t = uTime * uMotionScale;
    vPulse = 0.88 + 0.12 * sin(t * 1.7 + aPhase);

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float dist = max(-mvPosition.z, 0.5);
    gl_PointSize = aSize * vPulse * uPixelRatio * (5.2 / dist);
  }
`,f3=`
  uniform vec3 uCoreColor;
  uniform vec3 uGlowColor;
  uniform float uOpacity;

  varying float vPulse;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Crisp bright pinpoint core + defined translucent circular halo disc
    float core = smoothstep(0.14, 0.05, d);
    float haloDisc = smoothstep(0.46, 0.34, d) * 0.36;
    float outerSoft = exp(-d * 4.5) * 0.2;

    float intensity = (core + haloDisc + outerSoft) * vPulse;
    vec3 col = mix(uGlowColor, uCoreColor, clamp(core * 1.2, 0.0, 1.0));

    gl_FragColor = vec4(col, clamp(intensity * uOpacity, 0.0, 1.0));
  }
`;function d3(){try{const o=document.createElement("canvas");return!!(window.WebGLRenderingContext&&(o.getContext("webgl")||o.getContext("experimental-webgl")))}catch{return!1}}function h3(o,t,i=96){const s=[];for(let l=0;l<i;l++){const f=l/i*Math.PI*2;s.push(new oe(Math.cos(f)*o,0,Math.sin(f)*t))}return new aT(s,!0,"catmullrom",.5)}function p3({className:o=""}){const t=ct.useRef(null),[i,s]=ct.useState(!0);return ct.useEffect(()=>{const l=t.current;if(!l)return;if(!d3()){s(!1);return}let f;try{f=new o3({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{s(!1);return}const d=()=>document.documentElement.classList.contains("dark"),h=window.matchMedia("(prefers-reduced-motion: reduce)");let p=h.matches;const m=()=>window.innerWidth<768,_=typeof navigator.hardwareConcurrency=="number"&&navigator.hardwareConcurrency<=4,v=m()||_?68:108,x=m()||_?48:76,M=Math.min(window.devicePixelRatio||1,2);f.setPixelRatio(M),f.setSize(l.clientWidth,l.clientHeight),f.setClearColor(0,0),f.domElement.style.display="block",f.domElement.style.width="100%",f.domElement.style.height="100%",l.appendChild(f.domElement);const b=new Xb,C=new Vi(42,Math.max(l.clientWidth,1)/Math.max(l.clientHeight,1),.1,100);C.position.set(0,0,5.4);const S=new Kr;b.add(S);const y=new Kr;S.add(y);const D=new Qp(1.48,v,x),I={uTime:{value:0},uPixelRatio:{value:M},uPointSize:{value:m()?1.35:1.5},uMotionScale:{value:p?0:1},uMouse:{value:new zt(0,0)},uColorPrimary:{value:new Rt("#ffffff")},uColorSecondary:{value:new Rt("#ffffff")},uOpacity:{value:.26}},U=new Pa({uniforms:I,vertexShader:l3,fragmentShader:u3,transparent:!0,depthWrite:!1,blending:gr}),z=new G_(D,U);y.add(z);const O=[{rx:1.95,rz:1.72,tiltX:.42,tiltY:.25,tiltZ:.35,sx:.012,sy:.036,sz:.008,opacity:.22},{rx:2.08,rz:1.78,tiltX:-.68,tiltY:.52,tiltZ:-.22,sx:-.01,sy:-.032,sz:.011,opacity:.2},{rx:1.88,rz:2.05,tiltX:1.05,tiltY:-.35,tiltZ:.62,sx:.014,sy:.028,sz:-.01,opacity:.2},{rx:2.18,rz:1.85,tiltX:-.25,tiltY:-.82,tiltZ:.88,sx:-.008,sy:.024,sz:.013,opacity:.16},{rx:2.02,rz:2.12,tiltX:.78,tiltY:.94,tiltZ:-.54,sx:.011,sy:-.026,sz:-.012,opacity:.18},{rx:2.26,rz:2.18,tiltX:-1.18,tiltY:.14,tiltZ:.44,sx:-.007,sy:.018,sz:.009,opacity:.15},{rx:1.82,rz:1.92,tiltX:.15,tiltY:-.45,tiltZ:-1.05,sx:.013,sy:.03,sz:-.008,opacity:.19},{rx:2.32,rz:2.28,tiltX:.35,tiltY:.12,tiltZ:-.18,sx:.006,sy:-.016,sz:.007,opacity:.14},{rx:1.96,rz:1.68,tiltX:-.88,tiltY:-.62,tiltZ:.28,sx:-.011,sy:.025,sz:-.01,opacity:.17},{rx:2.14,rz:1.94,tiltX:.62,tiltY:-.78,tiltZ:-.64,sx:.009,sy:.021,sz:.012,opacity:.16}],E=[],N=[];O.forEach(Qe=>{const Je=h3(Qe.rx,Qe.rz),Jt=Je.getPoints(160),It=new Ni().setFromPoints(Jt);N.push(It);const W=new Zx({color:new Rt("#ffffff"),transparent:!0,opacity:Qe.opacity,depthWrite:!1,blending:gr}),on=new tT(It,W),Et=new Kr;Et.rotation.set(Qe.tiltX,Qe.tiltY,Qe.tiltZ),Et.add(on),S.add(Et),E.push({curve:Je,group:Et,lineMaterial:W,speedX:Qe.sx,speedY:Qe.sy,speedZ:Qe.sz,baseOpacity:Qe.opacity})});const Z=[{orbitIndex:0,speed:.042,offset:.12,size:22,phase:0},{orbitIndex:0,speed:.042,offset:.62,size:17,phase:2.1},{orbitIndex:1,speed:-.036,offset:.28,size:20,phase:1.1},{orbitIndex:2,speed:.032,offset:.54,size:24,phase:3.1},{orbitIndex:3,speed:-.029,offset:.18,size:18,phase:.7},{orbitIndex:4,speed:.035,offset:.76,size:21,phase:4.2},{orbitIndex:5,speed:.026,offset:.41,size:26,phase:2.6},{orbitIndex:6,speed:-.038,offset:.85,size:18,phase:5},{orbitIndex:7,speed:.024,offset:.08,size:22,phase:1.7},{orbitIndex:8,speed:-.033,offset:.67,size:19,phase:3.8},{orbitIndex:9,speed:.03,offset:.35,size:20,phase:4.9}],B=new Float32Array(Z.length*3),q=new Float32Array(Z.length),J=new Float32Array(Z.length);Z.forEach((Qe,Je)=>{q[Je]=Qe.size,J[Je]=Qe.phase});const ce=new Ni;ce.setAttribute("position",new la(B,3)),ce.setAttribute("aSize",new la(q,1)),ce.setAttribute("aPhase",new la(J,1));const G={uTime:{value:0},uPixelRatio:{value:M},uMotionScale:{value:p?0:1},uCoreColor:{value:new Rt("#ffffff")},uGlowColor:{value:new Rt("#ffffff")},uOpacity:{value:.95}},ee=new Pa({uniforms:G,vertexShader:c3,fragmentShader:f3,transparent:!0,depthWrite:!1,blending:gr}),Y=new G_(ce,ee);S.add(Y);const V=Qe=>{Qe?(I.uColorPrimary.value.set("#ffffff"),I.uColorSecondary.value.set("#ffffff"),I.uOpacity.value=.24,U.blending=gr,G.uCoreColor.value.set("#ffffff"),G.uGlowColor.value.set("#ffffff"),G.uOpacity.value=.95,ee.blending=gr,E.forEach(Je=>{Je.lineMaterial.color.set("#ffffff"),Je.lineMaterial.opacity=Je.baseOpacity*.65,Je.lineMaterial.blending=gr,Je.lineMaterial.needsUpdate=!0})):(I.uColorPrimary.value.set("#8f3d57"),I.uColorSecondary.value.set("#a64f68"),I.uOpacity.value=.28,U.blending=yr,G.uCoreColor.value.set("#a64f68"),G.uGlowColor.value.set("#c47d94"),G.uOpacity.value=.65,ee.blending=yr,E.forEach(Je=>{Je.lineMaterial.color.set("#a64f68"),Je.lineMaterial.opacity=Je.baseOpacity*.65,Je.lineMaterial.blending=yr,Je.lineMaterial.needsUpdate=!0})),U.needsUpdate=!0,ee.needsUpdate=!0};V(d());const ue={x:0,y:.12},ne=()=>{const Qe=Math.max(l.clientWidth,1),Je=Math.max(l.clientHeight,1);C.aspect=Qe/Je,C.updateProjectionMatrix(),f.setSize(Qe,Je);const Jt=Math.tan(wb.degToRad(C.fov/2))*C.position.z,It=Jt*C.aspect,on=Math.min(It,Jt)/2.26;S.scale.setScalar(on),S.position.set(ue.x,ue.y,0)};ne();const de=window.matchMedia("(pointer: fine)").matches,ye={x:0,y:0},ze={x:0,y:0},et=Qe=>{if(!de||p)return;const Je=Qe.clientX/Math.max(window.innerWidth,1)*2-1,Jt=Qe.clientY/Math.max(window.innerHeight,1)*2-1;ye.x=Je,ye.y=Jt};de&&window.addEventListener("pointermove",et,{passive:!0});let w=!0,$=document.visibilityState==="visible",me=null,Ee=performance.now(),be=0;const Pe=new oe,tt=(Qe,Je)=>{I.uTime.value=Qe,G.uTime.value=Qe,p||(y.rotation.y+=Je*.045,y.rotation.x+=Je*.014,E.forEach(It=>{It.group.rotation.x+=Je*It.speedX,It.group.rotation.y+=Je*It.speedY,It.group.rotation.z+=Je*It.speedZ}),ze.x+=(ye.x-ze.x)*.095,ze.y+=(ye.y-ze.y)*.095,I.uMouse.value.set(ze.x,-ze.y),S.rotation.y=ze.x*.52,S.rotation.x=ze.y*.38,S.position.x=ue.x+ze.x*.24,S.position.y=ue.y-ze.y*.18);const Jt=ce.getAttribute("position");Z.forEach((It,W)=>{const on=E[It.orbitIndex],Et=(It.offset+Qe*It.speed)%1,Vt=Et<0?Et+1:Et;on.curve.getPointAt(Vt,Pe),Pe.applyEuler(on.group.rotation),Jt.setXYZ(W,Pe.x,Pe.y,Pe.z)}),Jt.needsUpdate=!0},Me=()=>{tt(be,0),f.render(b,C)},Ge=Qe=>{if(!w||!$||p){me=null;return}const Je=Math.min((Qe-Ee)/1e3,.05);Ee=Qe,be+=Je,tt(be,Je),f.render(b,C),me=window.requestAnimationFrame(Ge)},vt=()=>{if(p){Me();return}me===null&&w&&$&&(Ee=performance.now(),me=window.requestAnimationFrame(Ge))},dt=()=>{me!==null&&(window.cancelAnimationFrame(me),me=null)};Me(),vt();const Qt=new ResizeObserver(()=>{ne(),(p||!w||!$)&&Me()});Qt.observe(l);const Pt=new IntersectionObserver(Qe=>{const Je=Qe[0];w=Je?Je.isIntersecting:!0,w&&$?vt():dt()},{threshold:.02});Pt.observe(l);const Nt=()=>{$=document.visibilityState==="visible",$&&w?vt():dt()};document.addEventListener("visibilitychange",Nt);const at=new MutationObserver(()=>{V(d()),p&&Me()});at.observe(document.documentElement,{attributes:!0,attributeFilter:["class"]});const an=Qe=>{p=Qe.matches;const Je=p?0:1;I.uMotionScale.value=Je,G.uMotionScale.value=Je,p?(dt(),Me()):vt()};return h.addEventListener("change",an),()=>{dt(),Qt.disconnect(),Pt.disconnect(),at.disconnect(),document.removeEventListener("visibilitychange",Nt),h.removeEventListener("change",an),de&&window.removeEventListener("pointermove",et),D.dispose(),U.dispose(),ce.dispose(),ee.dispose(),N.forEach(Qe=>Qe.dispose()),E.forEach(Qe=>Qe.lineMaterial.dispose()),f.dispose(),f.domElement.parentNode===l&&l.removeChild(f.domElement)}},[]),i?H.jsx("div",{ref:t,"aria-hidden":"true",className:`pointer-events-none select-none ${o}`}):H.jsxs("div",{"aria-hidden":"true",className:`pointer-events-none select-none overflow-hidden ${o}`,children:[H.jsx("div",{className:"absolute -right-12 -bottom-16 w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] rounded-full border border-accent/15 dark:border-white/20"}),H.jsx("div",{className:"absolute -right-4 -bottom-10 w-[260px] h-[260px] sm:w-[380px] sm:h-[380px] rounded-full border border-accent/10 dark:border-white/15 rotate-12"})]})}function m3({text:o,className:t="",delayMs:i=250,charIntervalMs:s=50,eraseIntervalMs:l=25,pauseMs:f=1600}){const d=ct.useRef(null),[h,p]=ct.useState(0),[m,_]=ct.useState(!0),[v,x]=ct.useState(!1);return ct.useEffect(()=>{var S;const M=((S=window.matchMedia)==null?void 0:S.call(window,"(prefers-reduced-motion: reduce)").matches)??!1;if(x(M),M){p(o.length);return}const b=d.current;if(!b||typeof IntersectionObserver>"u")return;const C=new IntersectionObserver(y=>{for(const D of y)_(D.isIntersecting)},{threshold:.1});return C.observe(b),()=>C.disconnect()},[o.length]),ct.useEffect(()=>{if(v||!m)return;let M,b=h,C=b>=o.length?"erasing":"typing",S=!1;const y=I=>{M=window.setTimeout(D,I)},D=()=>{S||(C==="typing"?(b+=1,p(b),b>=o.length?(C="erasing",y(f)):y(s)):(b-=1,p(b),b<=0?(C="typing",y(350)):y(l)))};return y(i),()=>{S=!0,M!==void 0&&window.clearTimeout(M)}},[o,i,s,l,f,m,v]),H.jsxs("span",{ref:d,className:`relative inline-block ${t}`.trim(),"aria-label":o,children:[H.jsxs("span",{"aria-hidden":"true",className:"invisible",children:[o,H.jsx("span",{className:"inline-block w-[0.65em] h-[2px] ml-[3px]"})]}),H.jsxs("span",{"aria-hidden":"true",className:"absolute inset-0",children:[o.slice(0,h),!v&&H.jsx("span",{className:"typewriter-cursor inline-block w-[0.65em] h-[2px] align-baseline ml-[3px] bg-current"})]})]})}const g3=[{label:"Email",href:"#contact",Icon:NE},{label:"LinkedIn",href:"#contact",Icon:CE},{label:"GitHub",href:"#contact",Icon:bE},{label:"Instagram",href:"#contact",Icon:AE}];function v3(){return H.jsxs("section",{id:"home",className:"relative overflow-hidden border-b border-border-subtle w-full min-h-[calc(100svh-72px)] md:min-h-[calc(100svh-76px)] flex flex-col",children:[H.jsx("div",{"aria-hidden":"true",className:"pointer-events-none select-none absolute inset-0 w-full h-full z-0",children:H.jsx(p3,{className:"w-full h-full"})}),H.jsx("div",{className:"relative z-10 flex-1 flex flex-col w-full px-6 sm:px-[50px] pt-8 sm:pt-12 lg:pt-16 pb-6 sm:pb-8",children:H.jsxs(ti,{className:"flex-1 flex flex-col justify-between gap-gutter-lg",children:[H.jsxs("div",{className:"mt-6 sm:mt-10 lg:mt-14 flex flex-col gap-gutter-lg",children:[H.jsx("div",{className:"flex flex-wrap items-center gap-gutter-md",children:H.jsx(m3,{text:"INDEPENDENT DEVELOPER · CREATIVE THINKER",className:"font-mono text-mono-sm text-blush uppercase tracking-wider"})}),H.jsxs("h1",{className:"flex flex-wrap items-baseline gap-x-[50px] text-left select-none max-w-full",children:[H.jsx("span",{className:"hero-name-sahina text-[81px] sm:text-[143px] lg:text-[189px] leading-[1.0] tracking-normal whitespace-nowrap",children:"SAHINA"}),H.jsx("span",{className:"hero-name-parveen text-[51px] sm:text-[83px] lg:text-[113px] leading-[1.08] whitespace-nowrap",children:"parveen"})]})]}),H.jsxs("div",{className:"flex flex-col gap-gutter-lg",children:[H.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-lg pb-4 sm:pb-8",children:[H.jsx("div",{className:"flex-1 max-w-xl",children:H.jsxs("p",{className:"font-body text-body-md sm:text-body-lg text-on-surface-variant",children:["A ",H.jsx("strong",{className:"font-semibold text-on-surface",children:"tech enthusiast"})," passionate about"," ",H.jsx("strong",{className:"font-semibold text-on-surface",children:"software development"}),","," ",H.jsx("strong",{className:"font-semibold text-on-surface",children:"UI/UX design"}),", and"," ",H.jsx("strong",{className:"font-semibold text-on-surface",children:"cybersecurity"})," — turning creative ideas into"," ",H.jsx("span",{className:"font-semibold text-accent",children:"innovative solutions"})," through code and design."]})}),H.jsxs("div",{className:"flex flex-col items-start sm:items-end gap-[28px]",children:[H.jsxs("a",{href:"#projects",className:"light-hover-pink inline-flex items-center justify-between gap-gutter-lg min-w-[216px] px-6 py-3.5 bg-accent text-on-accent rounded-full font-display font-semibold tracking-wide transition-colors duration-state-change ease-state-change hover:bg-on-accent-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",children:[H.jsx("span",{className:"text-[15px] leading-5",children:"Explore My Work"}),H.jsx("span",{"aria-hidden":"true",children:"→"})]}),H.jsx("div",{className:"flex items-center justify-between gap-3 w-[216px]","aria-label":"Social links",children:g3.map(({label:o,href:t,Icon:i})=>H.jsx("a",{href:t,"aria-label":o,title:o,className:"glass-button light-hover-pink-link inline-flex items-center justify-center w-11 h-11 rounded-full text-on-surface-variant hover:text-accent hover:border-accent transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",children:H.jsx(i,{className:"w-4 h-4","aria-hidden":"true"})},o))})]})]}),H.jsxs("div",{className:"pt-gutter-md border-t border-border-subtle grid grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-center",children:[H.jsxs("div",{className:"flex flex-col gap-1",children:[H.jsxs("span",{className:"inline-flex items-center gap-1.5 font-mono text-[11px] text-on-surface-variant uppercase tracking-wider",children:[H.jsx("span",{className:"w-2 h-2 rounded-full bg-success","aria-hidden":"true"}),H.jsx("span",{children:"Available for"})]}),H.jsx("span",{className:"font-mono text-mono-sm text-on-surface",children:"Collaborations"})]}),H.jsxs("div",{className:"flex flex-col gap-1",children:[H.jsx("span",{className:"font-mono text-[11px] text-on-surface-variant uppercase tracking-wider",children:"Specialization"}),H.jsx("span",{className:"font-mono text-mono-sm text-on-surface",children:"Cybersecurity & UI/UX"})]}),H.jsxs("div",{className:"flex flex-col gap-1",children:[H.jsxs("span",{className:"inline-flex items-center gap-1 font-mono text-[11px] text-on-surface-variant uppercase tracking-wider",children:[H.jsx("span",{className:"material-symbols-outlined text-[14px] text-blush","aria-hidden":"true",children:"location_on"}),H.jsx("span",{children:"Location"})]}),H.jsx("span",{className:"font-mono text-mono-sm text-on-surface",children:"Kolkata, India"})]}),H.jsx("div",{className:"flex justify-end",children:H.jsx("button",{type:"button","aria-label":"AI Agent",title:"AI Agent",className:"ai-agent-float glass-button light-hover-pink-link inline-flex items-center justify-center w-14 h-14 rounded-full text-accent hover:border-accent transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",children:H.jsx(ME,{className:"w-6 h-6","aria-hidden":"true"})})})]})]})]})})]})}function _3(){return H.jsx("section",{id:"projects",className:"border-b border-border-subtle",children:H.jsxs("div",{className:"max-w-6xl mx-auto px-page-margin py-section-sm lg:py-section",children:[H.jsxs(ti,{className:"flex flex-col gap-gutter-md mb-gutter-xl",children:[H.jsx("span",{className:"font-mono text-mono-sm text-accent uppercase",children:"03 — SELECTED WORK"}),H.jsx("h2",{className:"font-headline text-display-lg-mobile md:text-display-lg text-on-surface max-w-2xl text-balance",children:"Things I've built and contributed to."})]}),H.jsx("div",{className:"flex flex-col gap-gutter-xl",children:tE.map((o,t)=>H.jsx(ti,{delayMs:t*90,children:H.jsxs("article",{className:"bg-surface-container border border-border-subtle rounded-md p-gutter-lg lg:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center transition-colors duration-state-change hover:border-outline",children:[H.jsx("div",{className:`lg:col-span-7 overflow-hidden rounded-sm border border-border-subtle bg-surface ${o.imageFirst?"":"order-1 lg:order-2"}`,children:H.jsx("img",{src:o.image,alt:o.imageAlt,className:"w-full aspect-video object-cover"})}),H.jsxs("div",{className:`lg:col-span-5 flex flex-col gap-gutter-md ${o.imageFirst?"":"order-2 lg:order-1"}`,children:[H.jsx("span",{className:"font-mono text-mono-sm text-blush uppercase",children:o.category}),H.jsx("h3",{className:"font-headline text-headline-md text-on-surface",children:o.title}),H.jsx("p",{className:"font-body text-body-md text-on-surface-variant text-pretty",children:o.description}),H.jsx("div",{className:"flex flex-wrap gap-gutter-sm pt-gutter-xs",children:o.tags.map(i=>H.jsx("span",{className:"inline-flex items-center px-gutter-sm py-gutter-xs bg-surface border border-border-subtle rounded-sm text-on-surface-variant font-mono text-mono-sm",children:i},i))}),H.jsxs("footer",{className:"flex flex-wrap items-center gap-gutter-lg pt-gutter-md mt-gutter-xs border-t border-border-subtle",children:[H.jsx("a",{href:o.liveUrl,className:"light-hover-pink-link rounded-sm px-2 -mx-2 py-1 -my-1 font-label text-label-lg text-accent hover:text-pink-hover transition-colors duration-state-change",children:H.jsx("span",{className:"text-label-lg",children:"View Project ↗"})}),H.jsx("a",{href:o.githubUrl,className:"light-hover-pink-link rounded-sm px-2 -mx-2 py-1 -my-1 font-label text-label-lg text-on-surface hover:text-pink-hover transition-colors duration-state-change",children:H.jsx("span",{className:"text-label-lg",children:"GitHub ↗"})})]})]})]})},o.title))})]})})}function x3(){return H.jsxs(H.Fragment,{children:[H.jsx(fE,{}),H.jsxs("div",{className:"min-h-screen flex flex-col",children:[H.jsx(vE,{}),H.jsxs("main",{className:"flex-1",children:[H.jsx(v3,{}),H.jsx(oE,{}),H.jsx(pE,{}),H.jsx(_3,{}),H.jsx(hE,{}),H.jsx(uE,{}),H.jsx(cE,{})]}),H.jsx(gE,{})]})]})}JM.createRoot(document.getElementById("root")).render(H.jsx(ct.StrictMode,{children:H.jsx(x3,{})}));
