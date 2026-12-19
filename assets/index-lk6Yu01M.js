(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function z_(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var Gf={exports:{}},ha={},Wf={exports:{}},ht={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sv;function DM(){if(sv)return ht;sv=1;var n=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),c=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),g=Symbol.iterator;function v(O){return O===null||typeof O!="object"?null:(O=g&&O[g]||O["@@iterator"],typeof O=="function"?O:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,E={};function x(O,ie,Ue){this.props=O,this.context=ie,this.refs=E,this.updater=Ue||S}x.prototype.isReactComponent={},x.prototype.setState=function(O,ie){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,ie,"setState")},x.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function y(){}y.prototype=x.prototype;function R(O,ie,Ue){this.props=O,this.context=ie,this.refs=E,this.updater=Ue||S}var b=R.prototype=new y;b.constructor=R,M(b,x.prototype),b.isPureReactComponent=!0;var A=Array.isArray,k=Object.prototype.hasOwnProperty,U={current:null},N={key:!0,ref:!0,__self:!0,__source:!0};function F(O,ie,Ue){var J,fe={},Ee=null,ye=null;if(ie!=null)for(J in ie.ref!==void 0&&(ye=ie.ref),ie.key!==void 0&&(Ee=""+ie.key),ie)k.call(ie,J)&&!N.hasOwnProperty(J)&&(fe[J]=ie[J]);var Ce=arguments.length-2;if(Ce===1)fe.children=Ue;else if(1<Ce){for(var Ne=Array(Ce),Qe=0;Qe<Ce;Qe++)Ne[Qe]=arguments[Qe+2];fe.children=Ne}if(O&&O.defaultProps)for(J in Ce=O.defaultProps,Ce)fe[J]===void 0&&(fe[J]=Ce[J]);return{$$typeof:n,type:O,key:Ee,ref:ye,props:fe,_owner:U.current}}function D(O,ie){return{$$typeof:n,type:O.type,key:ie,ref:O.ref,props:O.props,_owner:O._owner}}function w(O){return typeof O=="object"&&O!==null&&O.$$typeof===n}function B(O){var ie={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(Ue){return ie[Ue]})}var Q=/\/+/g;function q(O,ie){return typeof O=="object"&&O!==null&&O.key!=null?B(""+O.key):ie.toString(36)}function ce(O,ie,Ue,J,fe){var Ee=typeof O;(Ee==="undefined"||Ee==="boolean")&&(O=null);var ye=!1;if(O===null)ye=!0;else switch(Ee){case"string":case"number":ye=!0;break;case"object":switch(O.$$typeof){case n:case e:ye=!0}}if(ye)return ye=O,fe=fe(ye),O=J===""?"."+q(ye,0):J,A(fe)?(Ue="",O!=null&&(Ue=O.replace(Q,"$&/")+"/"),ce(fe,ie,Ue,"",function(Qe){return Qe})):fe!=null&&(w(fe)&&(fe=D(fe,Ue+(!fe.key||ye&&ye.key===fe.key?"":(""+fe.key).replace(Q,"$&/")+"/")+O)),ie.push(fe)),1;if(ye=0,J=J===""?".":J+":",A(O))for(var Ce=0;Ce<O.length;Ce++){Ee=O[Ce];var Ne=J+q(Ee,Ce);ye+=ce(Ee,ie,Ue,Ne,fe)}else if(Ne=v(O),typeof Ne=="function")for(O=Ne.call(O),Ce=0;!(Ee=O.next()).done;)Ee=Ee.value,Ne=J+q(Ee,Ce++),ye+=ce(Ee,ie,Ue,Ne,fe);else if(Ee==="object")throw ie=String(O),Error("Objects are not valid as a React child (found: "+(ie==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":ie)+"). If you meant to render a collection of children, use an array instead.");return ye}function pe(O,ie,Ue){if(O==null)return O;var J=[],fe=0;return ce(O,J,"","",function(Ee){return ie.call(Ue,Ee,fe++)}),J}function ue(O){if(O._status===-1){var ie=O._result;ie=ie(),ie.then(function(Ue){(O._status===0||O._status===-1)&&(O._status=1,O._result=Ue)},function(Ue){(O._status===0||O._status===-1)&&(O._status=2,O._result=Ue)}),O._status===-1&&(O._status=0,O._result=ie)}if(O._status===1)return O._result.default;throw O._result}var se={current:null},V={transition:null},le={ReactCurrentDispatcher:se,ReactCurrentBatchConfig:V,ReactCurrentOwner:U};function oe(){throw Error("act(...) is not supported in production builds of React.")}return ht.Children={map:pe,forEach:function(O,ie,Ue){pe(O,function(){ie.apply(this,arguments)},Ue)},count:function(O){var ie=0;return pe(O,function(){ie++}),ie},toArray:function(O){return pe(O,function(ie){return ie})||[]},only:function(O){if(!w(O))throw Error("React.Children.only expected to receive a single React element child.");return O}},ht.Component=x,ht.Fragment=t,ht.Profiler=o,ht.PureComponent=R,ht.StrictMode=r,ht.Suspense=d,ht.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=le,ht.act=oe,ht.cloneElement=function(O,ie,Ue){if(O==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+O+".");var J=M({},O.props),fe=O.key,Ee=O.ref,ye=O._owner;if(ie!=null){if(ie.ref!==void 0&&(Ee=ie.ref,ye=U.current),ie.key!==void 0&&(fe=""+ie.key),O.type&&O.type.defaultProps)var Ce=O.type.defaultProps;for(Ne in ie)k.call(ie,Ne)&&!N.hasOwnProperty(Ne)&&(J[Ne]=ie[Ne]===void 0&&Ce!==void 0?Ce[Ne]:ie[Ne])}var Ne=arguments.length-2;if(Ne===1)J.children=Ue;else if(1<Ne){Ce=Array(Ne);for(var Qe=0;Qe<Ne;Qe++)Ce[Qe]=arguments[Qe+2];J.children=Ce}return{$$typeof:n,type:O.type,key:fe,ref:Ee,props:J,_owner:ye}},ht.createContext=function(O){return O={$$typeof:u,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},O.Provider={$$typeof:l,_context:O},O.Consumer=O},ht.createElement=F,ht.createFactory=function(O){var ie=F.bind(null,O);return ie.type=O,ie},ht.createRef=function(){return{current:null}},ht.forwardRef=function(O){return{$$typeof:c,render:O}},ht.isValidElement=w,ht.lazy=function(O){return{$$typeof:m,_payload:{_status:-1,_result:O},_init:ue}},ht.memo=function(O,ie){return{$$typeof:h,type:O,compare:ie===void 0?null:ie}},ht.startTransition=function(O){var ie=V.transition;V.transition={};try{O()}finally{V.transition=ie}},ht.unstable_act=oe,ht.useCallback=function(O,ie){return se.current.useCallback(O,ie)},ht.useContext=function(O){return se.current.useContext(O)},ht.useDebugValue=function(){},ht.useDeferredValue=function(O){return se.current.useDeferredValue(O)},ht.useEffect=function(O,ie){return se.current.useEffect(O,ie)},ht.useId=function(){return se.current.useId()},ht.useImperativeHandle=function(O,ie,Ue){return se.current.useImperativeHandle(O,ie,Ue)},ht.useInsertionEffect=function(O,ie){return se.current.useInsertionEffect(O,ie)},ht.useLayoutEffect=function(O,ie){return se.current.useLayoutEffect(O,ie)},ht.useMemo=function(O,ie){return se.current.useMemo(O,ie)},ht.useReducer=function(O,ie,Ue){return se.current.useReducer(O,ie,Ue)},ht.useRef=function(O){return se.current.useRef(O)},ht.useState=function(O){return se.current.useState(O)},ht.useSyncExternalStore=function(O,ie,Ue){return se.current.useSyncExternalStore(O,ie,Ue)},ht.useTransition=function(){return se.current.useTransition()},ht.version="18.3.1",ht}var ov;function Wh(){return ov||(ov=1,Wf.exports=DM()),Wf.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var av;function LM(){if(av)return ha;av=1;var n=Wh(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(c,d,h){var m,g={},v=null,S=null;h!==void 0&&(v=""+h),d.key!==void 0&&(v=""+d.key),d.ref!==void 0&&(S=d.ref);for(m in d)r.call(d,m)&&!l.hasOwnProperty(m)&&(g[m]=d[m]);if(c&&c.defaultProps)for(m in d=c.defaultProps,d)g[m]===void 0&&(g[m]=d[m]);return{$$typeof:e,type:c,key:v,ref:S,props:g,_owner:o.current}}return ha.Fragment=t,ha.jsx=u,ha.jsxs=u,ha}var lv;function IM(){return lv||(lv=1,Gf.exports=LM()),Gf.exports}var re=IM(),Ae=Wh();const UM=z_(Ae);var eu={},jf={exports:{}},Nn={},Xf={exports:{}},Yf={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var uv;function NM(){return uv||(uv=1,(function(n){function e(V,le){var oe=V.length;V.push(le);e:for(;0<oe;){var O=oe-1>>>1,ie=V[O];if(0<o(ie,le))V[O]=le,V[oe]=ie,oe=O;else break e}}function t(V){return V.length===0?null:V[0]}function r(V){if(V.length===0)return null;var le=V[0],oe=V.pop();if(oe!==le){V[0]=oe;e:for(var O=0,ie=V.length,Ue=ie>>>1;O<Ue;){var J=2*(O+1)-1,fe=V[J],Ee=J+1,ye=V[Ee];if(0>o(fe,oe))Ee<ie&&0>o(ye,fe)?(V[O]=ye,V[Ee]=oe,O=Ee):(V[O]=fe,V[J]=oe,O=J);else if(Ee<ie&&0>o(ye,oe))V[O]=ye,V[Ee]=oe,O=Ee;else break e}}return le}function o(V,le){var oe=V.sortIndex-le.sortIndex;return oe!==0?oe:V.id-le.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;n.unstable_now=function(){return l.now()}}else{var u=Date,c=u.now();n.unstable_now=function(){return u.now()-c}}var d=[],h=[],m=1,g=null,v=3,S=!1,M=!1,E=!1,x=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,R=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function b(V){for(var le=t(h);le!==null;){if(le.callback===null)r(h);else if(le.startTime<=V)r(h),le.sortIndex=le.expirationTime,e(d,le);else break;le=t(h)}}function A(V){if(E=!1,b(V),!M)if(t(d)!==null)M=!0,ue(k);else{var le=t(h);le!==null&&se(A,le.startTime-V)}}function k(V,le){M=!1,E&&(E=!1,y(F),F=-1),S=!0;var oe=v;try{for(b(le),g=t(d);g!==null&&(!(g.expirationTime>le)||V&&!B());){var O=g.callback;if(typeof O=="function"){g.callback=null,v=g.priorityLevel;var ie=O(g.expirationTime<=le);le=n.unstable_now(),typeof ie=="function"?g.callback=ie:g===t(d)&&r(d),b(le)}else r(d);g=t(d)}if(g!==null)var Ue=!0;else{var J=t(h);J!==null&&se(A,J.startTime-le),Ue=!1}return Ue}finally{g=null,v=oe,S=!1}}var U=!1,N=null,F=-1,D=5,w=-1;function B(){return!(n.unstable_now()-w<D)}function Q(){if(N!==null){var V=n.unstable_now();w=V;var le=!0;try{le=N(!0,V)}finally{le?q():(U=!1,N=null)}}else U=!1}var q;if(typeof R=="function")q=function(){R(Q)};else if(typeof MessageChannel<"u"){var ce=new MessageChannel,pe=ce.port2;ce.port1.onmessage=Q,q=function(){pe.postMessage(null)}}else q=function(){x(Q,0)};function ue(V){N=V,U||(U=!0,q())}function se(V,le){F=x(function(){V(n.unstable_now())},le)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(V){V.callback=null},n.unstable_continueExecution=function(){M||S||(M=!0,ue(k))},n.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):D=0<V?Math.floor(1e3/V):5},n.unstable_getCurrentPriorityLevel=function(){return v},n.unstable_getFirstCallbackNode=function(){return t(d)},n.unstable_next=function(V){switch(v){case 1:case 2:case 3:var le=3;break;default:le=v}var oe=v;v=le;try{return V()}finally{v=oe}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(V,le){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var oe=v;v=V;try{return le()}finally{v=oe}},n.unstable_scheduleCallback=function(V,le,oe){var O=n.unstable_now();switch(typeof oe=="object"&&oe!==null?(oe=oe.delay,oe=typeof oe=="number"&&0<oe?O+oe:O):oe=O,V){case 1:var ie=-1;break;case 2:ie=250;break;case 5:ie=1073741823;break;case 4:ie=1e4;break;default:ie=5e3}return ie=oe+ie,V={id:m++,callback:le,priorityLevel:V,startTime:oe,expirationTime:ie,sortIndex:-1},oe>O?(V.sortIndex=oe,e(h,V),t(d)===null&&V===t(h)&&(E?(y(F),F=-1):E=!0,se(A,oe-O))):(V.sortIndex=ie,e(d,V),M||S||(M=!0,ue(k))),V},n.unstable_shouldYield=B,n.unstable_wrapCallback=function(V){var le=v;return function(){var oe=v;v=le;try{return V.apply(this,arguments)}finally{v=oe}}}})(Yf)),Yf}var cv;function FM(){return cv||(cv=1,Xf.exports=NM()),Xf.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fv;function OM(){if(fv)return Nn;fv=1;var n=Wh(),e=FM();function t(i){for(var s="https://reactjs.org/docs/error-decoder.html?invariant="+i,a=1;a<arguments.length;a++)s+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+i+"; visit "+s+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(i,s){u(i,s),u(i+"Capture",s)}function u(i,s){for(o[i]=s,i=0;i<s.length;i++)r.add(s[i])}var c=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),d=Object.prototype.hasOwnProperty,h=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},g={};function v(i){return d.call(g,i)?!0:d.call(m,i)?!1:h.test(i)?g[i]=!0:(m[i]=!0,!1)}function S(i,s,a,f){if(a!==null&&a.type===0)return!1;switch(typeof s){case"function":case"symbol":return!0;case"boolean":return f?!1:a!==null?!a.acceptsBooleans:(i=i.toLowerCase().slice(0,5),i!=="data-"&&i!=="aria-");default:return!1}}function M(i,s,a,f){if(s===null||typeof s>"u"||S(i,s,a,f))return!0;if(f)return!1;if(a!==null)switch(a.type){case 3:return!s;case 4:return s===!1;case 5:return isNaN(s);case 6:return isNaN(s)||1>s}return!1}function E(i,s,a,f,p,_,T){this.acceptsBooleans=s===2||s===3||s===4,this.attributeName=f,this.attributeNamespace=p,this.mustUseProperty=a,this.propertyName=i,this.type=s,this.sanitizeURL=_,this.removeEmptyString=T}var x={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(i){x[i]=new E(i,0,!1,i,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(i){var s=i[0];x[s]=new E(s,1,!1,i[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(i){x[i]=new E(i,2,!1,i.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(i){x[i]=new E(i,2,!1,i,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(i){x[i]=new E(i,3,!1,i.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(i){x[i]=new E(i,3,!0,i,null,!1,!1)}),["capture","download"].forEach(function(i){x[i]=new E(i,4,!1,i,null,!1,!1)}),["cols","rows","size","span"].forEach(function(i){x[i]=new E(i,6,!1,i,null,!1,!1)}),["rowSpan","start"].forEach(function(i){x[i]=new E(i,5,!1,i.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function R(i){return i[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(i){var s=i.replace(y,R);x[s]=new E(s,1,!1,i,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(i){var s=i.replace(y,R);x[s]=new E(s,1,!1,i,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(i){var s=i.replace(y,R);x[s]=new E(s,1,!1,i,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(i){x[i]=new E(i,1,!1,i.toLowerCase(),null,!1,!1)}),x.xlinkHref=new E("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(i){x[i]=new E(i,1,!1,i.toLowerCase(),null,!0,!0)});function b(i,s,a,f){var p=x.hasOwnProperty(s)?x[s]:null;(p!==null?p.type!==0:f||!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(M(s,a,p,f)&&(a=null),f||p===null?v(s)&&(a===null?i.removeAttribute(s):i.setAttribute(s,""+a)):p.mustUseProperty?i[p.propertyName]=a===null?p.type===3?!1:"":a:(s=p.attributeName,f=p.attributeNamespace,a===null?i.removeAttribute(s):(p=p.type,a=p===3||p===4&&a===!0?"":""+a,f?i.setAttributeNS(f,s,a):i.setAttribute(s,a))))}var A=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,k=Symbol.for("react.element"),U=Symbol.for("react.portal"),N=Symbol.for("react.fragment"),F=Symbol.for("react.strict_mode"),D=Symbol.for("react.profiler"),w=Symbol.for("react.provider"),B=Symbol.for("react.context"),Q=Symbol.for("react.forward_ref"),q=Symbol.for("react.suspense"),ce=Symbol.for("react.suspense_list"),pe=Symbol.for("react.memo"),ue=Symbol.for("react.lazy"),se=Symbol.for("react.offscreen"),V=Symbol.iterator;function le(i){return i===null||typeof i!="object"?null:(i=V&&i[V]||i["@@iterator"],typeof i=="function"?i:null)}var oe=Object.assign,O;function ie(i){if(O===void 0)try{throw Error()}catch(a){var s=a.stack.trim().match(/\n( *(at )?)/);O=s&&s[1]||""}return`
`+O+i}var Ue=!1;function J(i,s){if(!i||Ue)return"";Ue=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(s)if(s=function(){throw Error()},Object.defineProperty(s.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(s,[])}catch(ee){var f=ee}Reflect.construct(i,[],s)}else{try{s.call()}catch(ee){f=ee}i.call(s.prototype)}else{try{throw Error()}catch(ee){f=ee}i()}}catch(ee){if(ee&&f&&typeof ee.stack=="string"){for(var p=ee.stack.split(`
`),_=f.stack.split(`
`),T=p.length-1,I=_.length-1;1<=T&&0<=I&&p[T]!==_[I];)I--;for(;1<=T&&0<=I;T--,I--)if(p[T]!==_[I]){if(T!==1||I!==1)do if(T--,I--,0>I||p[T]!==_[I]){var z=`
`+p[T].replace(" at new "," at ");return i.displayName&&z.includes("<anonymous>")&&(z=z.replace("<anonymous>",i.displayName)),z}while(1<=T&&0<=I);break}}}finally{Ue=!1,Error.prepareStackTrace=a}return(i=i?i.displayName||i.name:"")?ie(i):""}function fe(i){switch(i.tag){case 5:return ie(i.type);case 16:return ie("Lazy");case 13:return ie("Suspense");case 19:return ie("SuspenseList");case 0:case 2:case 15:return i=J(i.type,!1),i;case 11:return i=J(i.type.render,!1),i;case 1:return i=J(i.type,!0),i;default:return""}}function Ee(i){if(i==null)return null;if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i;switch(i){case N:return"Fragment";case U:return"Portal";case D:return"Profiler";case F:return"StrictMode";case q:return"Suspense";case ce:return"SuspenseList"}if(typeof i=="object")switch(i.$$typeof){case B:return(i.displayName||"Context")+".Consumer";case w:return(i._context.displayName||"Context")+".Provider";case Q:var s=i.render;return i=i.displayName,i||(i=s.displayName||s.name||"",i=i!==""?"ForwardRef("+i+")":"ForwardRef"),i;case pe:return s=i.displayName||null,s!==null?s:Ee(i.type)||"Memo";case ue:s=i._payload,i=i._init;try{return Ee(i(s))}catch{}}return null}function ye(i){var s=i.type;switch(i.tag){case 24:return"Cache";case 9:return(s.displayName||"Context")+".Consumer";case 10:return(s._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return i=s.render,i=i.displayName||i.name||"",s.displayName||(i!==""?"ForwardRef("+i+")":"ForwardRef");case 7:return"Fragment";case 5:return s;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ee(s);case 8:return s===F?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof s=="function")return s.displayName||s.name||null;if(typeof s=="string")return s}return null}function Ce(i){switch(typeof i){case"boolean":case"number":case"string":case"undefined":return i;case"object":return i;default:return""}}function Ne(i){var s=i.type;return(i=i.nodeName)&&i.toLowerCase()==="input"&&(s==="checkbox"||s==="radio")}function Qe(i){var s=Ne(i)?"checked":"value",a=Object.getOwnPropertyDescriptor(i.constructor.prototype,s),f=""+i[s];if(!i.hasOwnProperty(s)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var p=a.get,_=a.set;return Object.defineProperty(i,s,{configurable:!0,get:function(){return p.call(this)},set:function(T){f=""+T,_.call(this,T)}}),Object.defineProperty(i,s,{enumerable:a.enumerable}),{getValue:function(){return f},setValue:function(T){f=""+T},stopTracking:function(){i._valueTracker=null,delete i[s]}}}}function bt(i){i._valueTracker||(i._valueTracker=Qe(i))}function mt(i){if(!i)return!1;var s=i._valueTracker;if(!s)return!0;var a=s.getValue(),f="";return i&&(f=Ne(i)?i.checked?"true":"false":i.value),i=f,i!==a?(s.setValue(i),!0):!1}function It(i){if(i=i||(typeof document<"u"?document:void 0),typeof i>"u")return null;try{return i.activeElement||i.body}catch{return i.body}}function X(i,s){var a=s.checked;return oe({},s,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??i._wrapperState.initialChecked})}function Sn(i,s){var a=s.defaultValue==null?"":s.defaultValue,f=s.checked!=null?s.checked:s.defaultChecked;a=Ce(s.value!=null?s.value:a),i._wrapperState={initialChecked:f,initialValue:a,controlled:s.type==="checkbox"||s.type==="radio"?s.checked!=null:s.value!=null}}function pt(i,s){s=s.checked,s!=null&&b(i,"checked",s,!1)}function ft(i,s){pt(i,s);var a=Ce(s.value),f=s.type;if(a!=null)f==="number"?(a===0&&i.value===""||i.value!=a)&&(i.value=""+a):i.value!==""+a&&(i.value=""+a);else if(f==="submit"||f==="reset"){i.removeAttribute("value");return}s.hasOwnProperty("value")?Rt(i,s.type,a):s.hasOwnProperty("defaultValue")&&Rt(i,s.type,Ce(s.defaultValue)),s.checked==null&&s.defaultChecked!=null&&(i.defaultChecked=!!s.defaultChecked)}function $e(i,s,a){if(s.hasOwnProperty("value")||s.hasOwnProperty("defaultValue")){var f=s.type;if(!(f!=="submit"&&f!=="reset"||s.value!==void 0&&s.value!==null))return;s=""+i._wrapperState.initialValue,a||s===i.value||(i.value=s),i.defaultValue=s}a=i.name,a!==""&&(i.name=""),i.defaultChecked=!!i._wrapperState.initialChecked,a!==""&&(i.name=a)}function Rt(i,s,a){(s!=="number"||It(i.ownerDocument)!==i)&&(a==null?i.defaultValue=""+i._wrapperState.initialValue:i.defaultValue!==""+a&&(i.defaultValue=""+a))}var qe=Array.isArray;function L(i,s,a,f){if(i=i.options,s){s={};for(var p=0;p<a.length;p++)s["$"+a[p]]=!0;for(a=0;a<i.length;a++)p=s.hasOwnProperty("$"+i[a].value),i[a].selected!==p&&(i[a].selected=p),p&&f&&(i[a].defaultSelected=!0)}else{for(a=""+Ce(a),s=null,p=0;p<i.length;p++){if(i[p].value===a){i[p].selected=!0,f&&(i[p].defaultSelected=!0);return}s!==null||i[p].disabled||(s=i[p])}s!==null&&(s.selected=!0)}}function C(i,s){if(s.dangerouslySetInnerHTML!=null)throw Error(t(91));return oe({},s,{value:void 0,defaultValue:void 0,children:""+i._wrapperState.initialValue})}function K(i,s){var a=s.value;if(a==null){if(a=s.children,s=s.defaultValue,a!=null){if(s!=null)throw Error(t(92));if(qe(a)){if(1<a.length)throw Error(t(93));a=a[0]}s=a}s==null&&(s=""),a=s}i._wrapperState={initialValue:Ce(a)}}function me(i,s){var a=Ce(s.value),f=Ce(s.defaultValue);a!=null&&(a=""+a,a!==i.value&&(i.value=a),s.defaultValue==null&&i.defaultValue!==a&&(i.defaultValue=a)),f!=null&&(i.defaultValue=""+f)}function ve(i){var s=i.textContent;s===i._wrapperState.initialValue&&s!==""&&s!==null&&(i.value=s)}function de(i){switch(i){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ge(i,s){return i==null||i==="http://www.w3.org/1999/xhtml"?de(s):i==="http://www.w3.org/2000/svg"&&s==="foreignObject"?"http://www.w3.org/1999/xhtml":i}var Re,Fe=(function(i){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(s,a,f,p){MSApp.execUnsafeLocalFunction(function(){return i(s,a,f,p)})}:i})(function(i,s){if(i.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in i)i.innerHTML=s;else{for(Re=Re||document.createElement("div"),Re.innerHTML="<svg>"+s.valueOf().toString()+"</svg>",s=Re.firstChild;i.firstChild;)i.removeChild(i.firstChild);for(;s.firstChild;)i.appendChild(s.firstChild)}});function ct(i,s){if(s){var a=i.firstChild;if(a&&a===i.lastChild&&a.nodeType===3){a.nodeValue=s;return}}i.textContent=s}var Se={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ke=["Webkit","ms","Moz","O"];Object.keys(Se).forEach(function(i){ke.forEach(function(s){s=s+i.charAt(0).toUpperCase()+i.substring(1),Se[s]=Se[i]})});function Je(i,s,a){return s==null||typeof s=="boolean"||s===""?"":a||typeof s!="number"||s===0||Se.hasOwnProperty(i)&&Se[i]?(""+s).trim():s+"px"}function tt(i,s){i=i.style;for(var a in s)if(s.hasOwnProperty(a)){var f=a.indexOf("--")===0,p=Je(a,s[a],f);a==="float"&&(a="cssFloat"),f?i.setProperty(a,p):i[a]=p}}var Be=oe({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function dt(i,s){if(s){if(Be[i]&&(s.children!=null||s.dangerouslySetInnerHTML!=null))throw Error(t(137,i));if(s.dangerouslySetInnerHTML!=null){if(s.children!=null)throw Error(t(60));if(typeof s.dangerouslySetInnerHTML!="object"||!("__html"in s.dangerouslySetInnerHTML))throw Error(t(61))}if(s.style!=null&&typeof s.style!="object")throw Error(t(62))}}function st(i,s){if(i.indexOf("-")===-1)return typeof s.is=="string";switch(i){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var At=null;function G(i){return i=i.target||i.srcElement||window,i.correspondingUseElement&&(i=i.correspondingUseElement),i.nodeType===3?i.parentNode:i}var Pe=null,ae=null,he=null;function Le(i){if(i=Qo(i)){if(typeof Pe!="function")throw Error(t(280));var s=i.stateNode;s&&(s=ml(s),Pe(i.stateNode,i.type,s))}}function De(i){ae?he?he.push(i):he=[i]:ae=i}function ot(){if(ae){var i=ae,s=he;if(he=ae=null,Le(i),s)for(i=0;i<s.length;i++)Le(s[i])}}function Nt(i,s){return i(s)}function Zt(){}var _t=!1;function Rn(i,s,a){if(_t)return i(s,a);_t=!0;try{return Nt(i,s,a)}finally{_t=!1,(ae!==null||he!==null)&&(Zt(),ot())}}function Mn(i,s){var a=i.stateNode;if(a===null)return null;var f=ml(a);if(f===null)return null;a=f[s];e:switch(s){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(f=!f.disabled)||(i=i.type,f=!(i==="button"||i==="input"||i==="select"||i==="textarea")),i=!f;break e;default:i=!1}if(i)return null;if(a&&typeof a!="function")throw Error(t(231,s,typeof a));return a}var Ps=!1;if(c)try{var dr={};Object.defineProperty(dr,"passive",{get:function(){Ps=!0}}),window.addEventListener("test",dr,dr),window.removeEventListener("test",dr,dr)}catch{Ps=!1}function Vi(i,s,a,f,p,_,T,I,z){var ee=Array.prototype.slice.call(arguments,3);try{s.apply(a,ee)}catch(_e){this.onError(_e)}}var Hi=!1,qr=null,$r=!1,hr=null,$a={onError:function(i){Hi=!0,qr=i}};function bs(i,s,a,f,p,_,T,I,z){Hi=!1,qr=null,Vi.apply($a,arguments)}function Ka(i,s,a,f,p,_,T,I,z){if(bs.apply(this,arguments),Hi){if(Hi){var ee=qr;Hi=!1,qr=null}else throw Error(t(198));$r||($r=!0,hr=ee)}}function wi(i){var s=i,a=i;if(i.alternate)for(;s.return;)s=s.return;else{i=s;do s=i,(s.flags&4098)!==0&&(a=s.return),i=s.return;while(i)}return s.tag===3?a:null}function Za(i){if(i.tag===13){var s=i.memoizedState;if(s===null&&(i=i.alternate,i!==null&&(s=i.memoizedState)),s!==null)return s.dehydrated}return null}function Qa(i){if(wi(i)!==i)throw Error(t(188))}function cc(i){var s=i.alternate;if(!s){if(s=wi(i),s===null)throw Error(t(188));return s!==i?null:i}for(var a=i,f=s;;){var p=a.return;if(p===null)break;var _=p.alternate;if(_===null){if(f=p.return,f!==null){a=f;continue}break}if(p.child===_.child){for(_=p.child;_;){if(_===a)return Qa(p),i;if(_===f)return Qa(p),s;_=_.sibling}throw Error(t(188))}if(a.return!==f.return)a=p,f=_;else{for(var T=!1,I=p.child;I;){if(I===a){T=!0,a=p,f=_;break}if(I===f){T=!0,f=p,a=_;break}I=I.sibling}if(!T){for(I=_.child;I;){if(I===a){T=!0,a=_,f=p;break}if(I===f){T=!0,f=_,a=p;break}I=I.sibling}if(!T)throw Error(t(189))}}if(a.alternate!==f)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?i:s}function P(i){return i=cc(i),i!==null?W(i):null}function W(i){if(i.tag===5||i.tag===6)return i;for(i=i.child;i!==null;){var s=W(i);if(s!==null)return s;i=i.sibling}return null}var te=e.unstable_scheduleCallback,ne=e.unstable_cancelCallback,j=e.unstable_shouldYield,we=e.unstable_requestPaint,Me=e.unstable_now,We=e.unstable_getCurrentPriorityLevel,Ve=e.unstable_ImmediatePriority,nt=e.unstable_UserBlockingPriority,rt=e.unstable_NormalPriority,je=e.unstable_LowPriority,vt=e.unstable_IdlePriority,Et=null,gt=null;function dn(i){if(gt&&typeof gt.onCommitFiberRoot=="function")try{gt.onCommitFiberRoot(Et,i,void 0,(i.current.flags&128)===128)}catch{}}var at=Math.clz32?Math.clz32:St,Ye=Math.log,ui=Math.LN2;function St(i){return i>>>=0,i===0?32:31-(Ye(i)/ui|0)|0}var hn=64,ci=4194304;function Qt(i){switch(i&-i){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return i&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return i}}function Ai(i,s){var a=i.pendingLanes;if(a===0)return 0;var f=0,p=i.suspendedLanes,_=i.pingedLanes,T=a&268435455;if(T!==0){var I=T&~p;I!==0?f=Qt(I):(_&=T,_!==0&&(f=Qt(_)))}else T=a&~p,T!==0?f=Qt(T):_!==0&&(f=Qt(_));if(f===0)return 0;if(s!==0&&s!==f&&(s&p)===0&&(p=f&-f,_=s&-s,p>=_||p===16&&(_&4194240)!==0))return s;if((f&4)!==0&&(f|=a&16),s=i.entangledLanes,s!==0)for(i=i.entanglements,s&=f;0<s;)a=31-at(s),p=1<<a,f|=i[a],s&=~p;return f}function Lt(i,s){switch(i){case 1:case 2:case 4:return s+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return s+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function $n(i,s){for(var a=i.suspendedLanes,f=i.pingedLanes,p=i.expirationTimes,_=i.pendingLanes;0<_;){var T=31-at(_),I=1<<T,z=p[T];z===-1?((I&a)===0||(I&f)!==0)&&(p[T]=Lt(I,s)):z<=s&&(i.expiredLanes|=I),_&=~I}}function Gi(i){return i=i.pendingLanes&-1073741825,i!==0?i:i&1073741824?1073741824:0}function En(){var i=hn;return hn<<=1,(hn&4194240)===0&&(hn=64),i}function Kn(i){for(var s=[],a=0;31>a;a++)s.push(i);return s}function Pn(i,s,a){i.pendingLanes|=s,s!==536870912&&(i.suspendedLanes=0,i.pingedLanes=0),i=i.eventTimes,s=31-at(s),i[s]=a}function Ja(i,s){var a=i.pendingLanes&~s;i.pendingLanes=s,i.suspendedLanes=0,i.pingedLanes=0,i.expiredLanes&=s,i.mutableReadLanes&=s,i.entangledLanes&=s,s=i.entanglements;var f=i.eventTimes;for(i=i.expirationTimes;0<a;){var p=31-at(a),_=1<<p;s[p]=0,f[p]=-1,i[p]=-1,a&=~_}}function fc(i,s){var a=i.entangledLanes|=s;for(i=i.entanglements;a;){var f=31-at(a),p=1<<f;p&s|i[f]&s&&(i[f]|=s),a&=~p}}var Pt=0;function Op(i){return i&=-i,1<i?4<i?(i&268435455)!==0?16:536870912:4:1}var kp,dc,Bp,zp,Vp,hc=!1,el=[],pr=null,mr=null,gr=null,Fo=new Map,Oo=new Map,vr=[],Jx="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Hp(i,s){switch(i){case"focusin":case"focusout":pr=null;break;case"dragenter":case"dragleave":mr=null;break;case"mouseover":case"mouseout":gr=null;break;case"pointerover":case"pointerout":Fo.delete(s.pointerId);break;case"gotpointercapture":case"lostpointercapture":Oo.delete(s.pointerId)}}function ko(i,s,a,f,p,_){return i===null||i.nativeEvent!==_?(i={blockedOn:s,domEventName:a,eventSystemFlags:f,nativeEvent:_,targetContainers:[p]},s!==null&&(s=Qo(s),s!==null&&dc(s)),i):(i.eventSystemFlags|=f,s=i.targetContainers,p!==null&&s.indexOf(p)===-1&&s.push(p),i)}function eS(i,s,a,f,p){switch(s){case"focusin":return pr=ko(pr,i,s,a,f,p),!0;case"dragenter":return mr=ko(mr,i,s,a,f,p),!0;case"mouseover":return gr=ko(gr,i,s,a,f,p),!0;case"pointerover":var _=p.pointerId;return Fo.set(_,ko(Fo.get(_)||null,i,s,a,f,p)),!0;case"gotpointercapture":return _=p.pointerId,Oo.set(_,ko(Oo.get(_)||null,i,s,a,f,p)),!0}return!1}function Gp(i){var s=Kr(i.target);if(s!==null){var a=wi(s);if(a!==null){if(s=a.tag,s===13){if(s=Za(a),s!==null){i.blockedOn=s,Vp(i.priority,function(){Bp(a)});return}}else if(s===3&&a.stateNode.current.memoizedState.isDehydrated){i.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}i.blockedOn=null}function tl(i){if(i.blockedOn!==null)return!1;for(var s=i.targetContainers;0<s.length;){var a=mc(i.domEventName,i.eventSystemFlags,s[0],i.nativeEvent);if(a===null){a=i.nativeEvent;var f=new a.constructor(a.type,a);At=f,a.target.dispatchEvent(f),At=null}else return s=Qo(a),s!==null&&dc(s),i.blockedOn=a,!1;s.shift()}return!0}function Wp(i,s,a){tl(i)&&a.delete(s)}function tS(){hc=!1,pr!==null&&tl(pr)&&(pr=null),mr!==null&&tl(mr)&&(mr=null),gr!==null&&tl(gr)&&(gr=null),Fo.forEach(Wp),Oo.forEach(Wp)}function Bo(i,s){i.blockedOn===s&&(i.blockedOn=null,hc||(hc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,tS)))}function zo(i){function s(p){return Bo(p,i)}if(0<el.length){Bo(el[0],i);for(var a=1;a<el.length;a++){var f=el[a];f.blockedOn===i&&(f.blockedOn=null)}}for(pr!==null&&Bo(pr,i),mr!==null&&Bo(mr,i),gr!==null&&Bo(gr,i),Fo.forEach(s),Oo.forEach(s),a=0;a<vr.length;a++)f=vr[a],f.blockedOn===i&&(f.blockedOn=null);for(;0<vr.length&&(a=vr[0],a.blockedOn===null);)Gp(a),a.blockedOn===null&&vr.shift()}var Ds=A.ReactCurrentBatchConfig,nl=!0;function nS(i,s,a,f){var p=Pt,_=Ds.transition;Ds.transition=null;try{Pt=1,pc(i,s,a,f)}finally{Pt=p,Ds.transition=_}}function iS(i,s,a,f){var p=Pt,_=Ds.transition;Ds.transition=null;try{Pt=4,pc(i,s,a,f)}finally{Pt=p,Ds.transition=_}}function pc(i,s,a,f){if(nl){var p=mc(i,s,a,f);if(p===null)Lc(i,s,f,il,a),Hp(i,f);else if(eS(p,i,s,a,f))f.stopPropagation();else if(Hp(i,f),s&4&&-1<Jx.indexOf(i)){for(;p!==null;){var _=Qo(p);if(_!==null&&kp(_),_=mc(i,s,a,f),_===null&&Lc(i,s,f,il,a),_===p)break;p=_}p!==null&&f.stopPropagation()}else Lc(i,s,f,null,a)}}var il=null;function mc(i,s,a,f){if(il=null,i=G(f),i=Kr(i),i!==null)if(s=wi(i),s===null)i=null;else if(a=s.tag,a===13){if(i=Za(s),i!==null)return i;i=null}else if(a===3){if(s.stateNode.current.memoizedState.isDehydrated)return s.tag===3?s.stateNode.containerInfo:null;i=null}else s!==i&&(i=null);return il=i,null}function jp(i){switch(i){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(We()){case Ve:return 1;case nt:return 4;case rt:case je:return 16;case vt:return 536870912;default:return 16}default:return 16}}var _r=null,gc=null,rl=null;function Xp(){if(rl)return rl;var i,s=gc,a=s.length,f,p="value"in _r?_r.value:_r.textContent,_=p.length;for(i=0;i<a&&s[i]===p[i];i++);var T=a-i;for(f=1;f<=T&&s[a-f]===p[_-f];f++);return rl=p.slice(i,1<f?1-f:void 0)}function sl(i){var s=i.keyCode;return"charCode"in i?(i=i.charCode,i===0&&s===13&&(i=13)):i=s,i===10&&(i=13),32<=i||i===13?i:0}function ol(){return!0}function Yp(){return!1}function Vn(i){function s(a,f,p,_,T){this._reactName=a,this._targetInst=p,this.type=f,this.nativeEvent=_,this.target=T,this.currentTarget=null;for(var I in i)i.hasOwnProperty(I)&&(a=i[I],this[I]=a?a(_):_[I]);return this.isDefaultPrevented=(_.defaultPrevented!=null?_.defaultPrevented:_.returnValue===!1)?ol:Yp,this.isPropagationStopped=Yp,this}return oe(s.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=ol)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=ol)},persist:function(){},isPersistent:ol}),s}var Ls={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(i){return i.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},vc=Vn(Ls),Vo=oe({},Ls,{view:0,detail:0}),rS=Vn(Vo),_c,yc,Ho,al=oe({},Vo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Sc,button:0,buttons:0,relatedTarget:function(i){return i.relatedTarget===void 0?i.fromElement===i.srcElement?i.toElement:i.fromElement:i.relatedTarget},movementX:function(i){return"movementX"in i?i.movementX:(i!==Ho&&(Ho&&i.type==="mousemove"?(_c=i.screenX-Ho.screenX,yc=i.screenY-Ho.screenY):yc=_c=0,Ho=i),_c)},movementY:function(i){return"movementY"in i?i.movementY:yc}}),qp=Vn(al),sS=oe({},al,{dataTransfer:0}),oS=Vn(sS),aS=oe({},Vo,{relatedTarget:0}),xc=Vn(aS),lS=oe({},Ls,{animationName:0,elapsedTime:0,pseudoElement:0}),uS=Vn(lS),cS=oe({},Ls,{clipboardData:function(i){return"clipboardData"in i?i.clipboardData:window.clipboardData}}),fS=Vn(cS),dS=oe({},Ls,{data:0}),$p=Vn(dS),hS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},pS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},mS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function gS(i){var s=this.nativeEvent;return s.getModifierState?s.getModifierState(i):(i=mS[i])?!!s[i]:!1}function Sc(){return gS}var vS=oe({},Vo,{key:function(i){if(i.key){var s=hS[i.key]||i.key;if(s!=="Unidentified")return s}return i.type==="keypress"?(i=sl(i),i===13?"Enter":String.fromCharCode(i)):i.type==="keydown"||i.type==="keyup"?pS[i.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Sc,charCode:function(i){return i.type==="keypress"?sl(i):0},keyCode:function(i){return i.type==="keydown"||i.type==="keyup"?i.keyCode:0},which:function(i){return i.type==="keypress"?sl(i):i.type==="keydown"||i.type==="keyup"?i.keyCode:0}}),_S=Vn(vS),yS=oe({},al,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Kp=Vn(yS),xS=oe({},Vo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Sc}),SS=Vn(xS),MS=oe({},Ls,{propertyName:0,elapsedTime:0,pseudoElement:0}),ES=Vn(MS),TS=oe({},al,{deltaX:function(i){return"deltaX"in i?i.deltaX:"wheelDeltaX"in i?-i.wheelDeltaX:0},deltaY:function(i){return"deltaY"in i?i.deltaY:"wheelDeltaY"in i?-i.wheelDeltaY:"wheelDelta"in i?-i.wheelDelta:0},deltaZ:0,deltaMode:0}),wS=Vn(TS),AS=[9,13,27,32],Mc=c&&"CompositionEvent"in window,Go=null;c&&"documentMode"in document&&(Go=document.documentMode);var CS=c&&"TextEvent"in window&&!Go,Zp=c&&(!Mc||Go&&8<Go&&11>=Go),Qp=" ",Jp=!1;function em(i,s){switch(i){case"keyup":return AS.indexOf(s.keyCode)!==-1;case"keydown":return s.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function tm(i){return i=i.detail,typeof i=="object"&&"data"in i?i.data:null}var Is=!1;function RS(i,s){switch(i){case"compositionend":return tm(s);case"keypress":return s.which!==32?null:(Jp=!0,Qp);case"textInput":return i=s.data,i===Qp&&Jp?null:i;default:return null}}function PS(i,s){if(Is)return i==="compositionend"||!Mc&&em(i,s)?(i=Xp(),rl=gc=_r=null,Is=!1,i):null;switch(i){case"paste":return null;case"keypress":if(!(s.ctrlKey||s.altKey||s.metaKey)||s.ctrlKey&&s.altKey){if(s.char&&1<s.char.length)return s.char;if(s.which)return String.fromCharCode(s.which)}return null;case"compositionend":return Zp&&s.locale!=="ko"?null:s.data;default:return null}}var bS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function nm(i){var s=i&&i.nodeName&&i.nodeName.toLowerCase();return s==="input"?!!bS[i.type]:s==="textarea"}function im(i,s,a,f){De(f),s=dl(s,"onChange"),0<s.length&&(a=new vc("onChange","change",null,a,f),i.push({event:a,listeners:s}))}var Wo=null,jo=null;function DS(i){Sm(i,0)}function ll(i){var s=ks(i);if(mt(s))return i}function LS(i,s){if(i==="change")return s}var rm=!1;if(c){var Ec;if(c){var Tc="oninput"in document;if(!Tc){var sm=document.createElement("div");sm.setAttribute("oninput","return;"),Tc=typeof sm.oninput=="function"}Ec=Tc}else Ec=!1;rm=Ec&&(!document.documentMode||9<document.documentMode)}function om(){Wo&&(Wo.detachEvent("onpropertychange",am),jo=Wo=null)}function am(i){if(i.propertyName==="value"&&ll(jo)){var s=[];im(s,jo,i,G(i)),Rn(DS,s)}}function IS(i,s,a){i==="focusin"?(om(),Wo=s,jo=a,Wo.attachEvent("onpropertychange",am)):i==="focusout"&&om()}function US(i){if(i==="selectionchange"||i==="keyup"||i==="keydown")return ll(jo)}function NS(i,s){if(i==="click")return ll(s)}function FS(i,s){if(i==="input"||i==="change")return ll(s)}function OS(i,s){return i===s&&(i!==0||1/i===1/s)||i!==i&&s!==s}var fi=typeof Object.is=="function"?Object.is:OS;function Xo(i,s){if(fi(i,s))return!0;if(typeof i!="object"||i===null||typeof s!="object"||s===null)return!1;var a=Object.keys(i),f=Object.keys(s);if(a.length!==f.length)return!1;for(f=0;f<a.length;f++){var p=a[f];if(!d.call(s,p)||!fi(i[p],s[p]))return!1}return!0}function lm(i){for(;i&&i.firstChild;)i=i.firstChild;return i}function um(i,s){var a=lm(i);i=0;for(var f;a;){if(a.nodeType===3){if(f=i+a.textContent.length,i<=s&&f>=s)return{node:a,offset:s-i};i=f}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=lm(a)}}function cm(i,s){return i&&s?i===s?!0:i&&i.nodeType===3?!1:s&&s.nodeType===3?cm(i,s.parentNode):"contains"in i?i.contains(s):i.compareDocumentPosition?!!(i.compareDocumentPosition(s)&16):!1:!1}function fm(){for(var i=window,s=It();s instanceof i.HTMLIFrameElement;){try{var a=typeof s.contentWindow.location.href=="string"}catch{a=!1}if(a)i=s.contentWindow;else break;s=It(i.document)}return s}function wc(i){var s=i&&i.nodeName&&i.nodeName.toLowerCase();return s&&(s==="input"&&(i.type==="text"||i.type==="search"||i.type==="tel"||i.type==="url"||i.type==="password")||s==="textarea"||i.contentEditable==="true")}function kS(i){var s=fm(),a=i.focusedElem,f=i.selectionRange;if(s!==a&&a&&a.ownerDocument&&cm(a.ownerDocument.documentElement,a)){if(f!==null&&wc(a)){if(s=f.start,i=f.end,i===void 0&&(i=s),"selectionStart"in a)a.selectionStart=s,a.selectionEnd=Math.min(i,a.value.length);else if(i=(s=a.ownerDocument||document)&&s.defaultView||window,i.getSelection){i=i.getSelection();var p=a.textContent.length,_=Math.min(f.start,p);f=f.end===void 0?_:Math.min(f.end,p),!i.extend&&_>f&&(p=f,f=_,_=p),p=um(a,_);var T=um(a,f);p&&T&&(i.rangeCount!==1||i.anchorNode!==p.node||i.anchorOffset!==p.offset||i.focusNode!==T.node||i.focusOffset!==T.offset)&&(s=s.createRange(),s.setStart(p.node,p.offset),i.removeAllRanges(),_>f?(i.addRange(s),i.extend(T.node,T.offset)):(s.setEnd(T.node,T.offset),i.addRange(s)))}}for(s=[],i=a;i=i.parentNode;)i.nodeType===1&&s.push({element:i,left:i.scrollLeft,top:i.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<s.length;a++)i=s[a],i.element.scrollLeft=i.left,i.element.scrollTop=i.top}}var BS=c&&"documentMode"in document&&11>=document.documentMode,Us=null,Ac=null,Yo=null,Cc=!1;function dm(i,s,a){var f=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Cc||Us==null||Us!==It(f)||(f=Us,"selectionStart"in f&&wc(f)?f={start:f.selectionStart,end:f.selectionEnd}:(f=(f.ownerDocument&&f.ownerDocument.defaultView||window).getSelection(),f={anchorNode:f.anchorNode,anchorOffset:f.anchorOffset,focusNode:f.focusNode,focusOffset:f.focusOffset}),Yo&&Xo(Yo,f)||(Yo=f,f=dl(Ac,"onSelect"),0<f.length&&(s=new vc("onSelect","select",null,s,a),i.push({event:s,listeners:f}),s.target=Us)))}function ul(i,s){var a={};return a[i.toLowerCase()]=s.toLowerCase(),a["Webkit"+i]="webkit"+s,a["Moz"+i]="moz"+s,a}var Ns={animationend:ul("Animation","AnimationEnd"),animationiteration:ul("Animation","AnimationIteration"),animationstart:ul("Animation","AnimationStart"),transitionend:ul("Transition","TransitionEnd")},Rc={},hm={};c&&(hm=document.createElement("div").style,"AnimationEvent"in window||(delete Ns.animationend.animation,delete Ns.animationiteration.animation,delete Ns.animationstart.animation),"TransitionEvent"in window||delete Ns.transitionend.transition);function cl(i){if(Rc[i])return Rc[i];if(!Ns[i])return i;var s=Ns[i],a;for(a in s)if(s.hasOwnProperty(a)&&a in hm)return Rc[i]=s[a];return i}var pm=cl("animationend"),mm=cl("animationiteration"),gm=cl("animationstart"),vm=cl("transitionend"),_m=new Map,ym="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function yr(i,s){_m.set(i,s),l(s,[i])}for(var Pc=0;Pc<ym.length;Pc++){var bc=ym[Pc],zS=bc.toLowerCase(),VS=bc[0].toUpperCase()+bc.slice(1);yr(zS,"on"+VS)}yr(pm,"onAnimationEnd"),yr(mm,"onAnimationIteration"),yr(gm,"onAnimationStart"),yr("dblclick","onDoubleClick"),yr("focusin","onFocus"),yr("focusout","onBlur"),yr(vm,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var qo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),HS=new Set("cancel close invalid load scroll toggle".split(" ").concat(qo));function xm(i,s,a){var f=i.type||"unknown-event";i.currentTarget=a,Ka(f,s,void 0,i),i.currentTarget=null}function Sm(i,s){s=(s&4)!==0;for(var a=0;a<i.length;a++){var f=i[a],p=f.event;f=f.listeners;e:{var _=void 0;if(s)for(var T=f.length-1;0<=T;T--){var I=f[T],z=I.instance,ee=I.currentTarget;if(I=I.listener,z!==_&&p.isPropagationStopped())break e;xm(p,I,ee),_=z}else for(T=0;T<f.length;T++){if(I=f[T],z=I.instance,ee=I.currentTarget,I=I.listener,z!==_&&p.isPropagationStopped())break e;xm(p,I,ee),_=z}}}if($r)throw i=hr,$r=!1,hr=null,i}function Ft(i,s){var a=s[kc];a===void 0&&(a=s[kc]=new Set);var f=i+"__bubble";a.has(f)||(Mm(s,i,2,!1),a.add(f))}function Dc(i,s,a){var f=0;s&&(f|=4),Mm(a,i,f,s)}var fl="_reactListening"+Math.random().toString(36).slice(2);function $o(i){if(!i[fl]){i[fl]=!0,r.forEach(function(a){a!=="selectionchange"&&(HS.has(a)||Dc(a,!1,i),Dc(a,!0,i))});var s=i.nodeType===9?i:i.ownerDocument;s===null||s[fl]||(s[fl]=!0,Dc("selectionchange",!1,s))}}function Mm(i,s,a,f){switch(jp(s)){case 1:var p=nS;break;case 4:p=iS;break;default:p=pc}a=p.bind(null,s,a,i),p=void 0,!Ps||s!=="touchstart"&&s!=="touchmove"&&s!=="wheel"||(p=!0),f?p!==void 0?i.addEventListener(s,a,{capture:!0,passive:p}):i.addEventListener(s,a,!0):p!==void 0?i.addEventListener(s,a,{passive:p}):i.addEventListener(s,a,!1)}function Lc(i,s,a,f,p){var _=f;if((s&1)===0&&(s&2)===0&&f!==null)e:for(;;){if(f===null)return;var T=f.tag;if(T===3||T===4){var I=f.stateNode.containerInfo;if(I===p||I.nodeType===8&&I.parentNode===p)break;if(T===4)for(T=f.return;T!==null;){var z=T.tag;if((z===3||z===4)&&(z=T.stateNode.containerInfo,z===p||z.nodeType===8&&z.parentNode===p))return;T=T.return}for(;I!==null;){if(T=Kr(I),T===null)return;if(z=T.tag,z===5||z===6){f=_=T;continue e}I=I.parentNode}}f=f.return}Rn(function(){var ee=_,_e=G(a),xe=[];e:{var ge=_m.get(i);if(ge!==void 0){var Ie=vc,ze=i;switch(i){case"keypress":if(sl(a)===0)break e;case"keydown":case"keyup":Ie=_S;break;case"focusin":ze="focus",Ie=xc;break;case"focusout":ze="blur",Ie=xc;break;case"beforeblur":case"afterblur":Ie=xc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ie=qp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ie=oS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ie=SS;break;case pm:case mm:case gm:Ie=uS;break;case vm:Ie=ES;break;case"scroll":Ie=rS;break;case"wheel":Ie=wS;break;case"copy":case"cut":case"paste":Ie=fS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ie=Kp}var He=(s&4)!==0,Wt=!He&&i==="scroll",Y=He?ge!==null?ge+"Capture":null:ge;He=[];for(var H=ee,$;H!==null;){$=H;var Te=$.stateNode;if($.tag===5&&Te!==null&&($=Te,Y!==null&&(Te=Mn(H,Y),Te!=null&&He.push(Ko(H,Te,$)))),Wt)break;H=H.return}0<He.length&&(ge=new Ie(ge,ze,null,a,_e),xe.push({event:ge,listeners:He}))}}if((s&7)===0){e:{if(ge=i==="mouseover"||i==="pointerover",Ie=i==="mouseout"||i==="pointerout",ge&&a!==At&&(ze=a.relatedTarget||a.fromElement)&&(Kr(ze)||ze[Wi]))break e;if((Ie||ge)&&(ge=_e.window===_e?_e:(ge=_e.ownerDocument)?ge.defaultView||ge.parentWindow:window,Ie?(ze=a.relatedTarget||a.toElement,Ie=ee,ze=ze?Kr(ze):null,ze!==null&&(Wt=wi(ze),ze!==Wt||ze.tag!==5&&ze.tag!==6)&&(ze=null)):(Ie=null,ze=ee),Ie!==ze)){if(He=qp,Te="onMouseLeave",Y="onMouseEnter",H="mouse",(i==="pointerout"||i==="pointerover")&&(He=Kp,Te="onPointerLeave",Y="onPointerEnter",H="pointer"),Wt=Ie==null?ge:ks(Ie),$=ze==null?ge:ks(ze),ge=new He(Te,H+"leave",Ie,a,_e),ge.target=Wt,ge.relatedTarget=$,Te=null,Kr(_e)===ee&&(He=new He(Y,H+"enter",ze,a,_e),He.target=$,He.relatedTarget=Wt,Te=He),Wt=Te,Ie&&ze)t:{for(He=Ie,Y=ze,H=0,$=He;$;$=Fs($))H++;for($=0,Te=Y;Te;Te=Fs(Te))$++;for(;0<H-$;)He=Fs(He),H--;for(;0<$-H;)Y=Fs(Y),$--;for(;H--;){if(He===Y||Y!==null&&He===Y.alternate)break t;He=Fs(He),Y=Fs(Y)}He=null}else He=null;Ie!==null&&Em(xe,ge,Ie,He,!1),ze!==null&&Wt!==null&&Em(xe,Wt,ze,He,!0)}}e:{if(ge=ee?ks(ee):window,Ie=ge.nodeName&&ge.nodeName.toLowerCase(),Ie==="select"||Ie==="input"&&ge.type==="file")var Xe=LS;else if(nm(ge))if(rm)Xe=FS;else{Xe=US;var Ke=IS}else(Ie=ge.nodeName)&&Ie.toLowerCase()==="input"&&(ge.type==="checkbox"||ge.type==="radio")&&(Xe=NS);if(Xe&&(Xe=Xe(i,ee))){im(xe,Xe,a,_e);break e}Ke&&Ke(i,ge,ee),i==="focusout"&&(Ke=ge._wrapperState)&&Ke.controlled&&ge.type==="number"&&Rt(ge,"number",ge.value)}switch(Ke=ee?ks(ee):window,i){case"focusin":(nm(Ke)||Ke.contentEditable==="true")&&(Us=Ke,Ac=ee,Yo=null);break;case"focusout":Yo=Ac=Us=null;break;case"mousedown":Cc=!0;break;case"contextmenu":case"mouseup":case"dragend":Cc=!1,dm(xe,a,_e);break;case"selectionchange":if(BS)break;case"keydown":case"keyup":dm(xe,a,_e)}var Ze;if(Mc)e:{switch(i){case"compositionstart":var it="onCompositionStart";break e;case"compositionend":it="onCompositionEnd";break e;case"compositionupdate":it="onCompositionUpdate";break e}it=void 0}else Is?em(i,a)&&(it="onCompositionEnd"):i==="keydown"&&a.keyCode===229&&(it="onCompositionStart");it&&(Zp&&a.locale!=="ko"&&(Is||it!=="onCompositionStart"?it==="onCompositionEnd"&&Is&&(Ze=Xp()):(_r=_e,gc="value"in _r?_r.value:_r.textContent,Is=!0)),Ke=dl(ee,it),0<Ke.length&&(it=new $p(it,i,null,a,_e),xe.push({event:it,listeners:Ke}),Ze?it.data=Ze:(Ze=tm(a),Ze!==null&&(it.data=Ze)))),(Ze=CS?RS(i,a):PS(i,a))&&(ee=dl(ee,"onBeforeInput"),0<ee.length&&(_e=new $p("onBeforeInput","beforeinput",null,a,_e),xe.push({event:_e,listeners:ee}),_e.data=Ze))}Sm(xe,s)})}function Ko(i,s,a){return{instance:i,listener:s,currentTarget:a}}function dl(i,s){for(var a=s+"Capture",f=[];i!==null;){var p=i,_=p.stateNode;p.tag===5&&_!==null&&(p=_,_=Mn(i,a),_!=null&&f.unshift(Ko(i,_,p)),_=Mn(i,s),_!=null&&f.push(Ko(i,_,p))),i=i.return}return f}function Fs(i){if(i===null)return null;do i=i.return;while(i&&i.tag!==5);return i||null}function Em(i,s,a,f,p){for(var _=s._reactName,T=[];a!==null&&a!==f;){var I=a,z=I.alternate,ee=I.stateNode;if(z!==null&&z===f)break;I.tag===5&&ee!==null&&(I=ee,p?(z=Mn(a,_),z!=null&&T.unshift(Ko(a,z,I))):p||(z=Mn(a,_),z!=null&&T.push(Ko(a,z,I)))),a=a.return}T.length!==0&&i.push({event:s,listeners:T})}var GS=/\r\n?/g,WS=/\u0000|\uFFFD/g;function Tm(i){return(typeof i=="string"?i:""+i).replace(GS,`
`).replace(WS,"")}function hl(i,s,a){if(s=Tm(s),Tm(i)!==s&&a)throw Error(t(425))}function pl(){}var Ic=null,Uc=null;function Nc(i,s){return i==="textarea"||i==="noscript"||typeof s.children=="string"||typeof s.children=="number"||typeof s.dangerouslySetInnerHTML=="object"&&s.dangerouslySetInnerHTML!==null&&s.dangerouslySetInnerHTML.__html!=null}var Fc=typeof setTimeout=="function"?setTimeout:void 0,jS=typeof clearTimeout=="function"?clearTimeout:void 0,wm=typeof Promise=="function"?Promise:void 0,XS=typeof queueMicrotask=="function"?queueMicrotask:typeof wm<"u"?function(i){return wm.resolve(null).then(i).catch(YS)}:Fc;function YS(i){setTimeout(function(){throw i})}function Oc(i,s){var a=s,f=0;do{var p=a.nextSibling;if(i.removeChild(a),p&&p.nodeType===8)if(a=p.data,a==="/$"){if(f===0){i.removeChild(p),zo(s);return}f--}else a!=="$"&&a!=="$?"&&a!=="$!"||f++;a=p}while(a);zo(s)}function xr(i){for(;i!=null;i=i.nextSibling){var s=i.nodeType;if(s===1||s===3)break;if(s===8){if(s=i.data,s==="$"||s==="$!"||s==="$?")break;if(s==="/$")return null}}return i}function Am(i){i=i.previousSibling;for(var s=0;i;){if(i.nodeType===8){var a=i.data;if(a==="$"||a==="$!"||a==="$?"){if(s===0)return i;s--}else a==="/$"&&s++}i=i.previousSibling}return null}var Os=Math.random().toString(36).slice(2),Ci="__reactFiber$"+Os,Zo="__reactProps$"+Os,Wi="__reactContainer$"+Os,kc="__reactEvents$"+Os,qS="__reactListeners$"+Os,$S="__reactHandles$"+Os;function Kr(i){var s=i[Ci];if(s)return s;for(var a=i.parentNode;a;){if(s=a[Wi]||a[Ci]){if(a=s.alternate,s.child!==null||a!==null&&a.child!==null)for(i=Am(i);i!==null;){if(a=i[Ci])return a;i=Am(i)}return s}i=a,a=i.parentNode}return null}function Qo(i){return i=i[Ci]||i[Wi],!i||i.tag!==5&&i.tag!==6&&i.tag!==13&&i.tag!==3?null:i}function ks(i){if(i.tag===5||i.tag===6)return i.stateNode;throw Error(t(33))}function ml(i){return i[Zo]||null}var Bc=[],Bs=-1;function Sr(i){return{current:i}}function Ot(i){0>Bs||(i.current=Bc[Bs],Bc[Bs]=null,Bs--)}function Ut(i,s){Bs++,Bc[Bs]=i.current,i.current=s}var Mr={},pn=Sr(Mr),bn=Sr(!1),Zr=Mr;function zs(i,s){var a=i.type.contextTypes;if(!a)return Mr;var f=i.stateNode;if(f&&f.__reactInternalMemoizedUnmaskedChildContext===s)return f.__reactInternalMemoizedMaskedChildContext;var p={},_;for(_ in a)p[_]=s[_];return f&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=s,i.__reactInternalMemoizedMaskedChildContext=p),p}function Dn(i){return i=i.childContextTypes,i!=null}function gl(){Ot(bn),Ot(pn)}function Cm(i,s,a){if(pn.current!==Mr)throw Error(t(168));Ut(pn,s),Ut(bn,a)}function Rm(i,s,a){var f=i.stateNode;if(s=s.childContextTypes,typeof f.getChildContext!="function")return a;f=f.getChildContext();for(var p in f)if(!(p in s))throw Error(t(108,ye(i)||"Unknown",p));return oe({},a,f)}function vl(i){return i=(i=i.stateNode)&&i.__reactInternalMemoizedMergedChildContext||Mr,Zr=pn.current,Ut(pn,i),Ut(bn,bn.current),!0}function Pm(i,s,a){var f=i.stateNode;if(!f)throw Error(t(169));a?(i=Rm(i,s,Zr),f.__reactInternalMemoizedMergedChildContext=i,Ot(bn),Ot(pn),Ut(pn,i)):Ot(bn),Ut(bn,a)}var ji=null,_l=!1,zc=!1;function bm(i){ji===null?ji=[i]:ji.push(i)}function KS(i){_l=!0,bm(i)}function Er(){if(!zc&&ji!==null){zc=!0;var i=0,s=Pt;try{var a=ji;for(Pt=1;i<a.length;i++){var f=a[i];do f=f(!0);while(f!==null)}ji=null,_l=!1}catch(p){throw ji!==null&&(ji=ji.slice(i+1)),te(Ve,Er),p}finally{Pt=s,zc=!1}}return null}var Vs=[],Hs=0,yl=null,xl=0,Zn=[],Qn=0,Qr=null,Xi=1,Yi="";function Jr(i,s){Vs[Hs++]=xl,Vs[Hs++]=yl,yl=i,xl=s}function Dm(i,s,a){Zn[Qn++]=Xi,Zn[Qn++]=Yi,Zn[Qn++]=Qr,Qr=i;var f=Xi;i=Yi;var p=32-at(f)-1;f&=~(1<<p),a+=1;var _=32-at(s)+p;if(30<_){var T=p-p%5;_=(f&(1<<T)-1).toString(32),f>>=T,p-=T,Xi=1<<32-at(s)+p|a<<p|f,Yi=_+i}else Xi=1<<_|a<<p|f,Yi=i}function Vc(i){i.return!==null&&(Jr(i,1),Dm(i,1,0))}function Hc(i){for(;i===yl;)yl=Vs[--Hs],Vs[Hs]=null,xl=Vs[--Hs],Vs[Hs]=null;for(;i===Qr;)Qr=Zn[--Qn],Zn[Qn]=null,Yi=Zn[--Qn],Zn[Qn]=null,Xi=Zn[--Qn],Zn[Qn]=null}var Hn=null,Gn=null,kt=!1,di=null;function Lm(i,s){var a=ni(5,null,null,0);a.elementType="DELETED",a.stateNode=s,a.return=i,s=i.deletions,s===null?(i.deletions=[a],i.flags|=16):s.push(a)}function Im(i,s){switch(i.tag){case 5:var a=i.type;return s=s.nodeType!==1||a.toLowerCase()!==s.nodeName.toLowerCase()?null:s,s!==null?(i.stateNode=s,Hn=i,Gn=xr(s.firstChild),!0):!1;case 6:return s=i.pendingProps===""||s.nodeType!==3?null:s,s!==null?(i.stateNode=s,Hn=i,Gn=null,!0):!1;case 13:return s=s.nodeType!==8?null:s,s!==null?(a=Qr!==null?{id:Xi,overflow:Yi}:null,i.memoizedState={dehydrated:s,treeContext:a,retryLane:1073741824},a=ni(18,null,null,0),a.stateNode=s,a.return=i,i.child=a,Hn=i,Gn=null,!0):!1;default:return!1}}function Gc(i){return(i.mode&1)!==0&&(i.flags&128)===0}function Wc(i){if(kt){var s=Gn;if(s){var a=s;if(!Im(i,s)){if(Gc(i))throw Error(t(418));s=xr(a.nextSibling);var f=Hn;s&&Im(i,s)?Lm(f,a):(i.flags=i.flags&-4097|2,kt=!1,Hn=i)}}else{if(Gc(i))throw Error(t(418));i.flags=i.flags&-4097|2,kt=!1,Hn=i}}}function Um(i){for(i=i.return;i!==null&&i.tag!==5&&i.tag!==3&&i.tag!==13;)i=i.return;Hn=i}function Sl(i){if(i!==Hn)return!1;if(!kt)return Um(i),kt=!0,!1;var s;if((s=i.tag!==3)&&!(s=i.tag!==5)&&(s=i.type,s=s!=="head"&&s!=="body"&&!Nc(i.type,i.memoizedProps)),s&&(s=Gn)){if(Gc(i))throw Nm(),Error(t(418));for(;s;)Lm(i,s),s=xr(s.nextSibling)}if(Um(i),i.tag===13){if(i=i.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(t(317));e:{for(i=i.nextSibling,s=0;i;){if(i.nodeType===8){var a=i.data;if(a==="/$"){if(s===0){Gn=xr(i.nextSibling);break e}s--}else a!=="$"&&a!=="$!"&&a!=="$?"||s++}i=i.nextSibling}Gn=null}}else Gn=Hn?xr(i.stateNode.nextSibling):null;return!0}function Nm(){for(var i=Gn;i;)i=xr(i.nextSibling)}function Gs(){Gn=Hn=null,kt=!1}function jc(i){di===null?di=[i]:di.push(i)}var ZS=A.ReactCurrentBatchConfig;function Jo(i,s,a){if(i=a.ref,i!==null&&typeof i!="function"&&typeof i!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var f=a.stateNode}if(!f)throw Error(t(147,i));var p=f,_=""+i;return s!==null&&s.ref!==null&&typeof s.ref=="function"&&s.ref._stringRef===_?s.ref:(s=function(T){var I=p.refs;T===null?delete I[_]:I[_]=T},s._stringRef=_,s)}if(typeof i!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,i))}return i}function Ml(i,s){throw i=Object.prototype.toString.call(s),Error(t(31,i==="[object Object]"?"object with keys {"+Object.keys(s).join(", ")+"}":i))}function Fm(i){var s=i._init;return s(i._payload)}function Om(i){function s(Y,H){if(i){var $=Y.deletions;$===null?(Y.deletions=[H],Y.flags|=16):$.push(H)}}function a(Y,H){if(!i)return null;for(;H!==null;)s(Y,H),H=H.sibling;return null}function f(Y,H){for(Y=new Map;H!==null;)H.key!==null?Y.set(H.key,H):Y.set(H.index,H),H=H.sibling;return Y}function p(Y,H){return Y=Dr(Y,H),Y.index=0,Y.sibling=null,Y}function _(Y,H,$){return Y.index=$,i?($=Y.alternate,$!==null?($=$.index,$<H?(Y.flags|=2,H):$):(Y.flags|=2,H)):(Y.flags|=1048576,H)}function T(Y){return i&&Y.alternate===null&&(Y.flags|=2),Y}function I(Y,H,$,Te){return H===null||H.tag!==6?(H=Of($,Y.mode,Te),H.return=Y,H):(H=p(H,$),H.return=Y,H)}function z(Y,H,$,Te){var Xe=$.type;return Xe===N?_e(Y,H,$.props.children,Te,$.key):H!==null&&(H.elementType===Xe||typeof Xe=="object"&&Xe!==null&&Xe.$$typeof===ue&&Fm(Xe)===H.type)?(Te=p(H,$.props),Te.ref=Jo(Y,H,$),Te.return=Y,Te):(Te=Xl($.type,$.key,$.props,null,Y.mode,Te),Te.ref=Jo(Y,H,$),Te.return=Y,Te)}function ee(Y,H,$,Te){return H===null||H.tag!==4||H.stateNode.containerInfo!==$.containerInfo||H.stateNode.implementation!==$.implementation?(H=kf($,Y.mode,Te),H.return=Y,H):(H=p(H,$.children||[]),H.return=Y,H)}function _e(Y,H,$,Te,Xe){return H===null||H.tag!==7?(H=as($,Y.mode,Te,Xe),H.return=Y,H):(H=p(H,$),H.return=Y,H)}function xe(Y,H,$){if(typeof H=="string"&&H!==""||typeof H=="number")return H=Of(""+H,Y.mode,$),H.return=Y,H;if(typeof H=="object"&&H!==null){switch(H.$$typeof){case k:return $=Xl(H.type,H.key,H.props,null,Y.mode,$),$.ref=Jo(Y,null,H),$.return=Y,$;case U:return H=kf(H,Y.mode,$),H.return=Y,H;case ue:var Te=H._init;return xe(Y,Te(H._payload),$)}if(qe(H)||le(H))return H=as(H,Y.mode,$,null),H.return=Y,H;Ml(Y,H)}return null}function ge(Y,H,$,Te){var Xe=H!==null?H.key:null;if(typeof $=="string"&&$!==""||typeof $=="number")return Xe!==null?null:I(Y,H,""+$,Te);if(typeof $=="object"&&$!==null){switch($.$$typeof){case k:return $.key===Xe?z(Y,H,$,Te):null;case U:return $.key===Xe?ee(Y,H,$,Te):null;case ue:return Xe=$._init,ge(Y,H,Xe($._payload),Te)}if(qe($)||le($))return Xe!==null?null:_e(Y,H,$,Te,null);Ml(Y,$)}return null}function Ie(Y,H,$,Te,Xe){if(typeof Te=="string"&&Te!==""||typeof Te=="number")return Y=Y.get($)||null,I(H,Y,""+Te,Xe);if(typeof Te=="object"&&Te!==null){switch(Te.$$typeof){case k:return Y=Y.get(Te.key===null?$:Te.key)||null,z(H,Y,Te,Xe);case U:return Y=Y.get(Te.key===null?$:Te.key)||null,ee(H,Y,Te,Xe);case ue:var Ke=Te._init;return Ie(Y,H,$,Ke(Te._payload),Xe)}if(qe(Te)||le(Te))return Y=Y.get($)||null,_e(H,Y,Te,Xe,null);Ml(H,Te)}return null}function ze(Y,H,$,Te){for(var Xe=null,Ke=null,Ze=H,it=H=0,an=null;Ze!==null&&it<$.length;it++){Ze.index>it?(an=Ze,Ze=null):an=Ze.sibling;var Mt=ge(Y,Ze,$[it],Te);if(Mt===null){Ze===null&&(Ze=an);break}i&&Ze&&Mt.alternate===null&&s(Y,Ze),H=_(Mt,H,it),Ke===null?Xe=Mt:Ke.sibling=Mt,Ke=Mt,Ze=an}if(it===$.length)return a(Y,Ze),kt&&Jr(Y,it),Xe;if(Ze===null){for(;it<$.length;it++)Ze=xe(Y,$[it],Te),Ze!==null&&(H=_(Ze,H,it),Ke===null?Xe=Ze:Ke.sibling=Ze,Ke=Ze);return kt&&Jr(Y,it),Xe}for(Ze=f(Y,Ze);it<$.length;it++)an=Ie(Ze,Y,it,$[it],Te),an!==null&&(i&&an.alternate!==null&&Ze.delete(an.key===null?it:an.key),H=_(an,H,it),Ke===null?Xe=an:Ke.sibling=an,Ke=an);return i&&Ze.forEach(function(Lr){return s(Y,Lr)}),kt&&Jr(Y,it),Xe}function He(Y,H,$,Te){var Xe=le($);if(typeof Xe!="function")throw Error(t(150));if($=Xe.call($),$==null)throw Error(t(151));for(var Ke=Xe=null,Ze=H,it=H=0,an=null,Mt=$.next();Ze!==null&&!Mt.done;it++,Mt=$.next()){Ze.index>it?(an=Ze,Ze=null):an=Ze.sibling;var Lr=ge(Y,Ze,Mt.value,Te);if(Lr===null){Ze===null&&(Ze=an);break}i&&Ze&&Lr.alternate===null&&s(Y,Ze),H=_(Lr,H,it),Ke===null?Xe=Lr:Ke.sibling=Lr,Ke=Lr,Ze=an}if(Mt.done)return a(Y,Ze),kt&&Jr(Y,it),Xe;if(Ze===null){for(;!Mt.done;it++,Mt=$.next())Mt=xe(Y,Mt.value,Te),Mt!==null&&(H=_(Mt,H,it),Ke===null?Xe=Mt:Ke.sibling=Mt,Ke=Mt);return kt&&Jr(Y,it),Xe}for(Ze=f(Y,Ze);!Mt.done;it++,Mt=$.next())Mt=Ie(Ze,Y,it,Mt.value,Te),Mt!==null&&(i&&Mt.alternate!==null&&Ze.delete(Mt.key===null?it:Mt.key),H=_(Mt,H,it),Ke===null?Xe=Mt:Ke.sibling=Mt,Ke=Mt);return i&&Ze.forEach(function(bM){return s(Y,bM)}),kt&&Jr(Y,it),Xe}function Wt(Y,H,$,Te){if(typeof $=="object"&&$!==null&&$.type===N&&$.key===null&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case k:e:{for(var Xe=$.key,Ke=H;Ke!==null;){if(Ke.key===Xe){if(Xe=$.type,Xe===N){if(Ke.tag===7){a(Y,Ke.sibling),H=p(Ke,$.props.children),H.return=Y,Y=H;break e}}else if(Ke.elementType===Xe||typeof Xe=="object"&&Xe!==null&&Xe.$$typeof===ue&&Fm(Xe)===Ke.type){a(Y,Ke.sibling),H=p(Ke,$.props),H.ref=Jo(Y,Ke,$),H.return=Y,Y=H;break e}a(Y,Ke);break}else s(Y,Ke);Ke=Ke.sibling}$.type===N?(H=as($.props.children,Y.mode,Te,$.key),H.return=Y,Y=H):(Te=Xl($.type,$.key,$.props,null,Y.mode,Te),Te.ref=Jo(Y,H,$),Te.return=Y,Y=Te)}return T(Y);case U:e:{for(Ke=$.key;H!==null;){if(H.key===Ke)if(H.tag===4&&H.stateNode.containerInfo===$.containerInfo&&H.stateNode.implementation===$.implementation){a(Y,H.sibling),H=p(H,$.children||[]),H.return=Y,Y=H;break e}else{a(Y,H);break}else s(Y,H);H=H.sibling}H=kf($,Y.mode,Te),H.return=Y,Y=H}return T(Y);case ue:return Ke=$._init,Wt(Y,H,Ke($._payload),Te)}if(qe($))return ze(Y,H,$,Te);if(le($))return He(Y,H,$,Te);Ml(Y,$)}return typeof $=="string"&&$!==""||typeof $=="number"?($=""+$,H!==null&&H.tag===6?(a(Y,H.sibling),H=p(H,$),H.return=Y,Y=H):(a(Y,H),H=Of($,Y.mode,Te),H.return=Y,Y=H),T(Y)):a(Y,H)}return Wt}var Ws=Om(!0),km=Om(!1),El=Sr(null),Tl=null,js=null,Xc=null;function Yc(){Xc=js=Tl=null}function qc(i){var s=El.current;Ot(El),i._currentValue=s}function $c(i,s,a){for(;i!==null;){var f=i.alternate;if((i.childLanes&s)!==s?(i.childLanes|=s,f!==null&&(f.childLanes|=s)):f!==null&&(f.childLanes&s)!==s&&(f.childLanes|=s),i===a)break;i=i.return}}function Xs(i,s){Tl=i,Xc=js=null,i=i.dependencies,i!==null&&i.firstContext!==null&&((i.lanes&s)!==0&&(Ln=!0),i.firstContext=null)}function Jn(i){var s=i._currentValue;if(Xc!==i)if(i={context:i,memoizedValue:s,next:null},js===null){if(Tl===null)throw Error(t(308));js=i,Tl.dependencies={lanes:0,firstContext:i}}else js=js.next=i;return s}var es=null;function Kc(i){es===null?es=[i]:es.push(i)}function Bm(i,s,a,f){var p=s.interleaved;return p===null?(a.next=a,Kc(s)):(a.next=p.next,p.next=a),s.interleaved=a,qi(i,f)}function qi(i,s){i.lanes|=s;var a=i.alternate;for(a!==null&&(a.lanes|=s),a=i,i=i.return;i!==null;)i.childLanes|=s,a=i.alternate,a!==null&&(a.childLanes|=s),a=i,i=i.return;return a.tag===3?a.stateNode:null}var Tr=!1;function Zc(i){i.updateQueue={baseState:i.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function zm(i,s){i=i.updateQueue,s.updateQueue===i&&(s.updateQueue={baseState:i.baseState,firstBaseUpdate:i.firstBaseUpdate,lastBaseUpdate:i.lastBaseUpdate,shared:i.shared,effects:i.effects})}function $i(i,s){return{eventTime:i,lane:s,tag:0,payload:null,callback:null,next:null}}function wr(i,s,a){var f=i.updateQueue;if(f===null)return null;if(f=f.shared,(yt&2)!==0){var p=f.pending;return p===null?s.next=s:(s.next=p.next,p.next=s),f.pending=s,qi(i,a)}return p=f.interleaved,p===null?(s.next=s,Kc(f)):(s.next=p.next,p.next=s),f.interleaved=s,qi(i,a)}function wl(i,s,a){if(s=s.updateQueue,s!==null&&(s=s.shared,(a&4194240)!==0)){var f=s.lanes;f&=i.pendingLanes,a|=f,s.lanes=a,fc(i,a)}}function Vm(i,s){var a=i.updateQueue,f=i.alternate;if(f!==null&&(f=f.updateQueue,a===f)){var p=null,_=null;if(a=a.firstBaseUpdate,a!==null){do{var T={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};_===null?p=_=T:_=_.next=T,a=a.next}while(a!==null);_===null?p=_=s:_=_.next=s}else p=_=s;a={baseState:f.baseState,firstBaseUpdate:p,lastBaseUpdate:_,shared:f.shared,effects:f.effects},i.updateQueue=a;return}i=a.lastBaseUpdate,i===null?a.firstBaseUpdate=s:i.next=s,a.lastBaseUpdate=s}function Al(i,s,a,f){var p=i.updateQueue;Tr=!1;var _=p.firstBaseUpdate,T=p.lastBaseUpdate,I=p.shared.pending;if(I!==null){p.shared.pending=null;var z=I,ee=z.next;z.next=null,T===null?_=ee:T.next=ee,T=z;var _e=i.alternate;_e!==null&&(_e=_e.updateQueue,I=_e.lastBaseUpdate,I!==T&&(I===null?_e.firstBaseUpdate=ee:I.next=ee,_e.lastBaseUpdate=z))}if(_!==null){var xe=p.baseState;T=0,_e=ee=z=null,I=_;do{var ge=I.lane,Ie=I.eventTime;if((f&ge)===ge){_e!==null&&(_e=_e.next={eventTime:Ie,lane:0,tag:I.tag,payload:I.payload,callback:I.callback,next:null});e:{var ze=i,He=I;switch(ge=s,Ie=a,He.tag){case 1:if(ze=He.payload,typeof ze=="function"){xe=ze.call(Ie,xe,ge);break e}xe=ze;break e;case 3:ze.flags=ze.flags&-65537|128;case 0:if(ze=He.payload,ge=typeof ze=="function"?ze.call(Ie,xe,ge):ze,ge==null)break e;xe=oe({},xe,ge);break e;case 2:Tr=!0}}I.callback!==null&&I.lane!==0&&(i.flags|=64,ge=p.effects,ge===null?p.effects=[I]:ge.push(I))}else Ie={eventTime:Ie,lane:ge,tag:I.tag,payload:I.payload,callback:I.callback,next:null},_e===null?(ee=_e=Ie,z=xe):_e=_e.next=Ie,T|=ge;if(I=I.next,I===null){if(I=p.shared.pending,I===null)break;ge=I,I=ge.next,ge.next=null,p.lastBaseUpdate=ge,p.shared.pending=null}}while(!0);if(_e===null&&(z=xe),p.baseState=z,p.firstBaseUpdate=ee,p.lastBaseUpdate=_e,s=p.shared.interleaved,s!==null){p=s;do T|=p.lane,p=p.next;while(p!==s)}else _===null&&(p.shared.lanes=0);is|=T,i.lanes=T,i.memoizedState=xe}}function Hm(i,s,a){if(i=s.effects,s.effects=null,i!==null)for(s=0;s<i.length;s++){var f=i[s],p=f.callback;if(p!==null){if(f.callback=null,f=a,typeof p!="function")throw Error(t(191,p));p.call(f)}}}var ea={},Ri=Sr(ea),ta=Sr(ea),na=Sr(ea);function ts(i){if(i===ea)throw Error(t(174));return i}function Qc(i,s){switch(Ut(na,s),Ut(ta,i),Ut(Ri,ea),i=s.nodeType,i){case 9:case 11:s=(s=s.documentElement)?s.namespaceURI:Ge(null,"");break;default:i=i===8?s.parentNode:s,s=i.namespaceURI||null,i=i.tagName,s=Ge(s,i)}Ot(Ri),Ut(Ri,s)}function Ys(){Ot(Ri),Ot(ta),Ot(na)}function Gm(i){ts(na.current);var s=ts(Ri.current),a=Ge(s,i.type);s!==a&&(Ut(ta,i),Ut(Ri,a))}function Jc(i){ta.current===i&&(Ot(Ri),Ot(ta))}var Bt=Sr(0);function Cl(i){for(var s=i;s!==null;){if(s.tag===13){var a=s.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return s}else if(s.tag===19&&s.memoizedProps.revealOrder!==void 0){if((s.flags&128)!==0)return s}else if(s.child!==null){s.child.return=s,s=s.child;continue}if(s===i)break;for(;s.sibling===null;){if(s.return===null||s.return===i)return null;s=s.return}s.sibling.return=s.return,s=s.sibling}return null}var ef=[];function tf(){for(var i=0;i<ef.length;i++)ef[i]._workInProgressVersionPrimary=null;ef.length=0}var Rl=A.ReactCurrentDispatcher,nf=A.ReactCurrentBatchConfig,ns=0,zt=null,Jt=null,sn=null,Pl=!1,ia=!1,ra=0,QS=0;function mn(){throw Error(t(321))}function rf(i,s){if(s===null)return!1;for(var a=0;a<s.length&&a<i.length;a++)if(!fi(i[a],s[a]))return!1;return!0}function sf(i,s,a,f,p,_){if(ns=_,zt=s,s.memoizedState=null,s.updateQueue=null,s.lanes=0,Rl.current=i===null||i.memoizedState===null?nM:iM,i=a(f,p),ia){_=0;do{if(ia=!1,ra=0,25<=_)throw Error(t(301));_+=1,sn=Jt=null,s.updateQueue=null,Rl.current=rM,i=a(f,p)}while(ia)}if(Rl.current=Ll,s=Jt!==null&&Jt.next!==null,ns=0,sn=Jt=zt=null,Pl=!1,s)throw Error(t(300));return i}function of(){var i=ra!==0;return ra=0,i}function Pi(){var i={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?zt.memoizedState=sn=i:sn=sn.next=i,sn}function ei(){if(Jt===null){var i=zt.alternate;i=i!==null?i.memoizedState:null}else i=Jt.next;var s=sn===null?zt.memoizedState:sn.next;if(s!==null)sn=s,Jt=i;else{if(i===null)throw Error(t(310));Jt=i,i={memoizedState:Jt.memoizedState,baseState:Jt.baseState,baseQueue:Jt.baseQueue,queue:Jt.queue,next:null},sn===null?zt.memoizedState=sn=i:sn=sn.next=i}return sn}function sa(i,s){return typeof s=="function"?s(i):s}function af(i){var s=ei(),a=s.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=i;var f=Jt,p=f.baseQueue,_=a.pending;if(_!==null){if(p!==null){var T=p.next;p.next=_.next,_.next=T}f.baseQueue=p=_,a.pending=null}if(p!==null){_=p.next,f=f.baseState;var I=T=null,z=null,ee=_;do{var _e=ee.lane;if((ns&_e)===_e)z!==null&&(z=z.next={lane:0,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null}),f=ee.hasEagerState?ee.eagerState:i(f,ee.action);else{var xe={lane:_e,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null};z===null?(I=z=xe,T=f):z=z.next=xe,zt.lanes|=_e,is|=_e}ee=ee.next}while(ee!==null&&ee!==_);z===null?T=f:z.next=I,fi(f,s.memoizedState)||(Ln=!0),s.memoizedState=f,s.baseState=T,s.baseQueue=z,a.lastRenderedState=f}if(i=a.interleaved,i!==null){p=i;do _=p.lane,zt.lanes|=_,is|=_,p=p.next;while(p!==i)}else p===null&&(a.lanes=0);return[s.memoizedState,a.dispatch]}function lf(i){var s=ei(),a=s.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=i;var f=a.dispatch,p=a.pending,_=s.memoizedState;if(p!==null){a.pending=null;var T=p=p.next;do _=i(_,T.action),T=T.next;while(T!==p);fi(_,s.memoizedState)||(Ln=!0),s.memoizedState=_,s.baseQueue===null&&(s.baseState=_),a.lastRenderedState=_}return[_,f]}function Wm(){}function jm(i,s){var a=zt,f=ei(),p=s(),_=!fi(f.memoizedState,p);if(_&&(f.memoizedState=p,Ln=!0),f=f.queue,uf(qm.bind(null,a,f,i),[i]),f.getSnapshot!==s||_||sn!==null&&sn.memoizedState.tag&1){if(a.flags|=2048,oa(9,Ym.bind(null,a,f,p,s),void 0,null),on===null)throw Error(t(349));(ns&30)!==0||Xm(a,s,p)}return p}function Xm(i,s,a){i.flags|=16384,i={getSnapshot:s,value:a},s=zt.updateQueue,s===null?(s={lastEffect:null,stores:null},zt.updateQueue=s,s.stores=[i]):(a=s.stores,a===null?s.stores=[i]:a.push(i))}function Ym(i,s,a,f){s.value=a,s.getSnapshot=f,$m(s)&&Km(i)}function qm(i,s,a){return a(function(){$m(s)&&Km(i)})}function $m(i){var s=i.getSnapshot;i=i.value;try{var a=s();return!fi(i,a)}catch{return!0}}function Km(i){var s=qi(i,1);s!==null&&gi(s,i,1,-1)}function Zm(i){var s=Pi();return typeof i=="function"&&(i=i()),s.memoizedState=s.baseState=i,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:i},s.queue=i,i=i.dispatch=tM.bind(null,zt,i),[s.memoizedState,i]}function oa(i,s,a,f){return i={tag:i,create:s,destroy:a,deps:f,next:null},s=zt.updateQueue,s===null?(s={lastEffect:null,stores:null},zt.updateQueue=s,s.lastEffect=i.next=i):(a=s.lastEffect,a===null?s.lastEffect=i.next=i:(f=a.next,a.next=i,i.next=f,s.lastEffect=i)),i}function Qm(){return ei().memoizedState}function bl(i,s,a,f){var p=Pi();zt.flags|=i,p.memoizedState=oa(1|s,a,void 0,f===void 0?null:f)}function Dl(i,s,a,f){var p=ei();f=f===void 0?null:f;var _=void 0;if(Jt!==null){var T=Jt.memoizedState;if(_=T.destroy,f!==null&&rf(f,T.deps)){p.memoizedState=oa(s,a,_,f);return}}zt.flags|=i,p.memoizedState=oa(1|s,a,_,f)}function Jm(i,s){return bl(8390656,8,i,s)}function uf(i,s){return Dl(2048,8,i,s)}function eg(i,s){return Dl(4,2,i,s)}function tg(i,s){return Dl(4,4,i,s)}function ng(i,s){if(typeof s=="function")return i=i(),s(i),function(){s(null)};if(s!=null)return i=i(),s.current=i,function(){s.current=null}}function ig(i,s,a){return a=a!=null?a.concat([i]):null,Dl(4,4,ng.bind(null,s,i),a)}function cf(){}function rg(i,s){var a=ei();s=s===void 0?null:s;var f=a.memoizedState;return f!==null&&s!==null&&rf(s,f[1])?f[0]:(a.memoizedState=[i,s],i)}function sg(i,s){var a=ei();s=s===void 0?null:s;var f=a.memoizedState;return f!==null&&s!==null&&rf(s,f[1])?f[0]:(i=i(),a.memoizedState=[i,s],i)}function og(i,s,a){return(ns&21)===0?(i.baseState&&(i.baseState=!1,Ln=!0),i.memoizedState=a):(fi(a,s)||(a=En(),zt.lanes|=a,is|=a,i.baseState=!0),s)}function JS(i,s){var a=Pt;Pt=a!==0&&4>a?a:4,i(!0);var f=nf.transition;nf.transition={};try{i(!1),s()}finally{Pt=a,nf.transition=f}}function ag(){return ei().memoizedState}function eM(i,s,a){var f=Pr(i);if(a={lane:f,action:a,hasEagerState:!1,eagerState:null,next:null},lg(i))ug(s,a);else if(a=Bm(i,s,a,f),a!==null){var p=wn();gi(a,i,f,p),cg(a,s,f)}}function tM(i,s,a){var f=Pr(i),p={lane:f,action:a,hasEagerState:!1,eagerState:null,next:null};if(lg(i))ug(s,p);else{var _=i.alternate;if(i.lanes===0&&(_===null||_.lanes===0)&&(_=s.lastRenderedReducer,_!==null))try{var T=s.lastRenderedState,I=_(T,a);if(p.hasEagerState=!0,p.eagerState=I,fi(I,T)){var z=s.interleaved;z===null?(p.next=p,Kc(s)):(p.next=z.next,z.next=p),s.interleaved=p;return}}catch{}finally{}a=Bm(i,s,p,f),a!==null&&(p=wn(),gi(a,i,f,p),cg(a,s,f))}}function lg(i){var s=i.alternate;return i===zt||s!==null&&s===zt}function ug(i,s){ia=Pl=!0;var a=i.pending;a===null?s.next=s:(s.next=a.next,a.next=s),i.pending=s}function cg(i,s,a){if((a&4194240)!==0){var f=s.lanes;f&=i.pendingLanes,a|=f,s.lanes=a,fc(i,a)}}var Ll={readContext:Jn,useCallback:mn,useContext:mn,useEffect:mn,useImperativeHandle:mn,useInsertionEffect:mn,useLayoutEffect:mn,useMemo:mn,useReducer:mn,useRef:mn,useState:mn,useDebugValue:mn,useDeferredValue:mn,useTransition:mn,useMutableSource:mn,useSyncExternalStore:mn,useId:mn,unstable_isNewReconciler:!1},nM={readContext:Jn,useCallback:function(i,s){return Pi().memoizedState=[i,s===void 0?null:s],i},useContext:Jn,useEffect:Jm,useImperativeHandle:function(i,s,a){return a=a!=null?a.concat([i]):null,bl(4194308,4,ng.bind(null,s,i),a)},useLayoutEffect:function(i,s){return bl(4194308,4,i,s)},useInsertionEffect:function(i,s){return bl(4,2,i,s)},useMemo:function(i,s){var a=Pi();return s=s===void 0?null:s,i=i(),a.memoizedState=[i,s],i},useReducer:function(i,s,a){var f=Pi();return s=a!==void 0?a(s):s,f.memoizedState=f.baseState=s,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:i,lastRenderedState:s},f.queue=i,i=i.dispatch=eM.bind(null,zt,i),[f.memoizedState,i]},useRef:function(i){var s=Pi();return i={current:i},s.memoizedState=i},useState:Zm,useDebugValue:cf,useDeferredValue:function(i){return Pi().memoizedState=i},useTransition:function(){var i=Zm(!1),s=i[0];return i=JS.bind(null,i[1]),Pi().memoizedState=i,[s,i]},useMutableSource:function(){},useSyncExternalStore:function(i,s,a){var f=zt,p=Pi();if(kt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=s(),on===null)throw Error(t(349));(ns&30)!==0||Xm(f,s,a)}p.memoizedState=a;var _={value:a,getSnapshot:s};return p.queue=_,Jm(qm.bind(null,f,_,i),[i]),f.flags|=2048,oa(9,Ym.bind(null,f,_,a,s),void 0,null),a},useId:function(){var i=Pi(),s=on.identifierPrefix;if(kt){var a=Yi,f=Xi;a=(f&~(1<<32-at(f)-1)).toString(32)+a,s=":"+s+"R"+a,a=ra++,0<a&&(s+="H"+a.toString(32)),s+=":"}else a=QS++,s=":"+s+"r"+a.toString(32)+":";return i.memoizedState=s},unstable_isNewReconciler:!1},iM={readContext:Jn,useCallback:rg,useContext:Jn,useEffect:uf,useImperativeHandle:ig,useInsertionEffect:eg,useLayoutEffect:tg,useMemo:sg,useReducer:af,useRef:Qm,useState:function(){return af(sa)},useDebugValue:cf,useDeferredValue:function(i){var s=ei();return og(s,Jt.memoizedState,i)},useTransition:function(){var i=af(sa)[0],s=ei().memoizedState;return[i,s]},useMutableSource:Wm,useSyncExternalStore:jm,useId:ag,unstable_isNewReconciler:!1},rM={readContext:Jn,useCallback:rg,useContext:Jn,useEffect:uf,useImperativeHandle:ig,useInsertionEffect:eg,useLayoutEffect:tg,useMemo:sg,useReducer:lf,useRef:Qm,useState:function(){return lf(sa)},useDebugValue:cf,useDeferredValue:function(i){var s=ei();return Jt===null?s.memoizedState=i:og(s,Jt.memoizedState,i)},useTransition:function(){var i=lf(sa)[0],s=ei().memoizedState;return[i,s]},useMutableSource:Wm,useSyncExternalStore:jm,useId:ag,unstable_isNewReconciler:!1};function hi(i,s){if(i&&i.defaultProps){s=oe({},s),i=i.defaultProps;for(var a in i)s[a]===void 0&&(s[a]=i[a]);return s}return s}function ff(i,s,a,f){s=i.memoizedState,a=a(f,s),a=a==null?s:oe({},s,a),i.memoizedState=a,i.lanes===0&&(i.updateQueue.baseState=a)}var Il={isMounted:function(i){return(i=i._reactInternals)?wi(i)===i:!1},enqueueSetState:function(i,s,a){i=i._reactInternals;var f=wn(),p=Pr(i),_=$i(f,p);_.payload=s,a!=null&&(_.callback=a),s=wr(i,_,p),s!==null&&(gi(s,i,p,f),wl(s,i,p))},enqueueReplaceState:function(i,s,a){i=i._reactInternals;var f=wn(),p=Pr(i),_=$i(f,p);_.tag=1,_.payload=s,a!=null&&(_.callback=a),s=wr(i,_,p),s!==null&&(gi(s,i,p,f),wl(s,i,p))},enqueueForceUpdate:function(i,s){i=i._reactInternals;var a=wn(),f=Pr(i),p=$i(a,f);p.tag=2,s!=null&&(p.callback=s),s=wr(i,p,f),s!==null&&(gi(s,i,f,a),wl(s,i,f))}};function fg(i,s,a,f,p,_,T){return i=i.stateNode,typeof i.shouldComponentUpdate=="function"?i.shouldComponentUpdate(f,_,T):s.prototype&&s.prototype.isPureReactComponent?!Xo(a,f)||!Xo(p,_):!0}function dg(i,s,a){var f=!1,p=Mr,_=s.contextType;return typeof _=="object"&&_!==null?_=Jn(_):(p=Dn(s)?Zr:pn.current,f=s.contextTypes,_=(f=f!=null)?zs(i,p):Mr),s=new s(a,_),i.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Il,i.stateNode=s,s._reactInternals=i,f&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=p,i.__reactInternalMemoizedMaskedChildContext=_),s}function hg(i,s,a,f){i=s.state,typeof s.componentWillReceiveProps=="function"&&s.componentWillReceiveProps(a,f),typeof s.UNSAFE_componentWillReceiveProps=="function"&&s.UNSAFE_componentWillReceiveProps(a,f),s.state!==i&&Il.enqueueReplaceState(s,s.state,null)}function df(i,s,a,f){var p=i.stateNode;p.props=a,p.state=i.memoizedState,p.refs={},Zc(i);var _=s.contextType;typeof _=="object"&&_!==null?p.context=Jn(_):(_=Dn(s)?Zr:pn.current,p.context=zs(i,_)),p.state=i.memoizedState,_=s.getDerivedStateFromProps,typeof _=="function"&&(ff(i,s,_,a),p.state=i.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(s=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),s!==p.state&&Il.enqueueReplaceState(p,p.state,null),Al(i,a,p,f),p.state=i.memoizedState),typeof p.componentDidMount=="function"&&(i.flags|=4194308)}function qs(i,s){try{var a="",f=s;do a+=fe(f),f=f.return;while(f);var p=a}catch(_){p=`
Error generating stack: `+_.message+`
`+_.stack}return{value:i,source:s,stack:p,digest:null}}function hf(i,s,a){return{value:i,source:null,stack:a??null,digest:s??null}}function pf(i,s){try{console.error(s.value)}catch(a){setTimeout(function(){throw a})}}var sM=typeof WeakMap=="function"?WeakMap:Map;function pg(i,s,a){a=$i(-1,a),a.tag=3,a.payload={element:null};var f=s.value;return a.callback=function(){zl||(zl=!0,Pf=f),pf(i,s)},a}function mg(i,s,a){a=$i(-1,a),a.tag=3;var f=i.type.getDerivedStateFromError;if(typeof f=="function"){var p=s.value;a.payload=function(){return f(p)},a.callback=function(){pf(i,s)}}var _=i.stateNode;return _!==null&&typeof _.componentDidCatch=="function"&&(a.callback=function(){pf(i,s),typeof f!="function"&&(Cr===null?Cr=new Set([this]):Cr.add(this));var T=s.stack;this.componentDidCatch(s.value,{componentStack:T!==null?T:""})}),a}function gg(i,s,a){var f=i.pingCache;if(f===null){f=i.pingCache=new sM;var p=new Set;f.set(s,p)}else p=f.get(s),p===void 0&&(p=new Set,f.set(s,p));p.has(a)||(p.add(a),i=yM.bind(null,i,s,a),s.then(i,i))}function vg(i){do{var s;if((s=i.tag===13)&&(s=i.memoizedState,s=s!==null?s.dehydrated!==null:!0),s)return i;i=i.return}while(i!==null);return null}function _g(i,s,a,f,p){return(i.mode&1)===0?(i===s?i.flags|=65536:(i.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(s=$i(-1,1),s.tag=2,wr(a,s,1))),a.lanes|=1),i):(i.flags|=65536,i.lanes=p,i)}var oM=A.ReactCurrentOwner,Ln=!1;function Tn(i,s,a,f){s.child=i===null?km(s,null,a,f):Ws(s,i.child,a,f)}function yg(i,s,a,f,p){a=a.render;var _=s.ref;return Xs(s,p),f=sf(i,s,a,f,_,p),a=of(),i!==null&&!Ln?(s.updateQueue=i.updateQueue,s.flags&=-2053,i.lanes&=~p,Ki(i,s,p)):(kt&&a&&Vc(s),s.flags|=1,Tn(i,s,f,p),s.child)}function xg(i,s,a,f,p){if(i===null){var _=a.type;return typeof _=="function"&&!Ff(_)&&_.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(s.tag=15,s.type=_,Sg(i,s,_,f,p)):(i=Xl(a.type,null,f,s,s.mode,p),i.ref=s.ref,i.return=s,s.child=i)}if(_=i.child,(i.lanes&p)===0){var T=_.memoizedProps;if(a=a.compare,a=a!==null?a:Xo,a(T,f)&&i.ref===s.ref)return Ki(i,s,p)}return s.flags|=1,i=Dr(_,f),i.ref=s.ref,i.return=s,s.child=i}function Sg(i,s,a,f,p){if(i!==null){var _=i.memoizedProps;if(Xo(_,f)&&i.ref===s.ref)if(Ln=!1,s.pendingProps=f=_,(i.lanes&p)!==0)(i.flags&131072)!==0&&(Ln=!0);else return s.lanes=i.lanes,Ki(i,s,p)}return mf(i,s,a,f,p)}function Mg(i,s,a){var f=s.pendingProps,p=f.children,_=i!==null?i.memoizedState:null;if(f.mode==="hidden")if((s.mode&1)===0)s.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ut(Ks,Wn),Wn|=a;else{if((a&1073741824)===0)return i=_!==null?_.baseLanes|a:a,s.lanes=s.childLanes=1073741824,s.memoizedState={baseLanes:i,cachePool:null,transitions:null},s.updateQueue=null,Ut(Ks,Wn),Wn|=i,null;s.memoizedState={baseLanes:0,cachePool:null,transitions:null},f=_!==null?_.baseLanes:a,Ut(Ks,Wn),Wn|=f}else _!==null?(f=_.baseLanes|a,s.memoizedState=null):f=a,Ut(Ks,Wn),Wn|=f;return Tn(i,s,p,a),s.child}function Eg(i,s){var a=s.ref;(i===null&&a!==null||i!==null&&i.ref!==a)&&(s.flags|=512,s.flags|=2097152)}function mf(i,s,a,f,p){var _=Dn(a)?Zr:pn.current;return _=zs(s,_),Xs(s,p),a=sf(i,s,a,f,_,p),f=of(),i!==null&&!Ln?(s.updateQueue=i.updateQueue,s.flags&=-2053,i.lanes&=~p,Ki(i,s,p)):(kt&&f&&Vc(s),s.flags|=1,Tn(i,s,a,p),s.child)}function Tg(i,s,a,f,p){if(Dn(a)){var _=!0;vl(s)}else _=!1;if(Xs(s,p),s.stateNode===null)Nl(i,s),dg(s,a,f),df(s,a,f,p),f=!0;else if(i===null){var T=s.stateNode,I=s.memoizedProps;T.props=I;var z=T.context,ee=a.contextType;typeof ee=="object"&&ee!==null?ee=Jn(ee):(ee=Dn(a)?Zr:pn.current,ee=zs(s,ee));var _e=a.getDerivedStateFromProps,xe=typeof _e=="function"||typeof T.getSnapshotBeforeUpdate=="function";xe||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(I!==f||z!==ee)&&hg(s,T,f,ee),Tr=!1;var ge=s.memoizedState;T.state=ge,Al(s,f,T,p),z=s.memoizedState,I!==f||ge!==z||bn.current||Tr?(typeof _e=="function"&&(ff(s,a,_e,f),z=s.memoizedState),(I=Tr||fg(s,a,I,f,ge,z,ee))?(xe||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(s.flags|=4194308)):(typeof T.componentDidMount=="function"&&(s.flags|=4194308),s.memoizedProps=f,s.memoizedState=z),T.props=f,T.state=z,T.context=ee,f=I):(typeof T.componentDidMount=="function"&&(s.flags|=4194308),f=!1)}else{T=s.stateNode,zm(i,s),I=s.memoizedProps,ee=s.type===s.elementType?I:hi(s.type,I),T.props=ee,xe=s.pendingProps,ge=T.context,z=a.contextType,typeof z=="object"&&z!==null?z=Jn(z):(z=Dn(a)?Zr:pn.current,z=zs(s,z));var Ie=a.getDerivedStateFromProps;(_e=typeof Ie=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(I!==xe||ge!==z)&&hg(s,T,f,z),Tr=!1,ge=s.memoizedState,T.state=ge,Al(s,f,T,p);var ze=s.memoizedState;I!==xe||ge!==ze||bn.current||Tr?(typeof Ie=="function"&&(ff(s,a,Ie,f),ze=s.memoizedState),(ee=Tr||fg(s,a,ee,f,ge,ze,z)||!1)?(_e||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(f,ze,z),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(f,ze,z)),typeof T.componentDidUpdate=="function"&&(s.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(s.flags|=1024)):(typeof T.componentDidUpdate!="function"||I===i.memoizedProps&&ge===i.memoizedState||(s.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||I===i.memoizedProps&&ge===i.memoizedState||(s.flags|=1024),s.memoizedProps=f,s.memoizedState=ze),T.props=f,T.state=ze,T.context=z,f=ee):(typeof T.componentDidUpdate!="function"||I===i.memoizedProps&&ge===i.memoizedState||(s.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||I===i.memoizedProps&&ge===i.memoizedState||(s.flags|=1024),f=!1)}return gf(i,s,a,f,_,p)}function gf(i,s,a,f,p,_){Eg(i,s);var T=(s.flags&128)!==0;if(!f&&!T)return p&&Pm(s,a,!1),Ki(i,s,_);f=s.stateNode,oM.current=s;var I=T&&typeof a.getDerivedStateFromError!="function"?null:f.render();return s.flags|=1,i!==null&&T?(s.child=Ws(s,i.child,null,_),s.child=Ws(s,null,I,_)):Tn(i,s,I,_),s.memoizedState=f.state,p&&Pm(s,a,!0),s.child}function wg(i){var s=i.stateNode;s.pendingContext?Cm(i,s.pendingContext,s.pendingContext!==s.context):s.context&&Cm(i,s.context,!1),Qc(i,s.containerInfo)}function Ag(i,s,a,f,p){return Gs(),jc(p),s.flags|=256,Tn(i,s,a,f),s.child}var vf={dehydrated:null,treeContext:null,retryLane:0};function _f(i){return{baseLanes:i,cachePool:null,transitions:null}}function Cg(i,s,a){var f=s.pendingProps,p=Bt.current,_=!1,T=(s.flags&128)!==0,I;if((I=T)||(I=i!==null&&i.memoizedState===null?!1:(p&2)!==0),I?(_=!0,s.flags&=-129):(i===null||i.memoizedState!==null)&&(p|=1),Ut(Bt,p&1),i===null)return Wc(s),i=s.memoizedState,i!==null&&(i=i.dehydrated,i!==null)?((s.mode&1)===0?s.lanes=1:i.data==="$!"?s.lanes=8:s.lanes=1073741824,null):(T=f.children,i=f.fallback,_?(f=s.mode,_=s.child,T={mode:"hidden",children:T},(f&1)===0&&_!==null?(_.childLanes=0,_.pendingProps=T):_=Yl(T,f,0,null),i=as(i,f,a,null),_.return=s,i.return=s,_.sibling=i,s.child=_,s.child.memoizedState=_f(a),s.memoizedState=vf,i):yf(s,T));if(p=i.memoizedState,p!==null&&(I=p.dehydrated,I!==null))return aM(i,s,T,f,I,p,a);if(_){_=f.fallback,T=s.mode,p=i.child,I=p.sibling;var z={mode:"hidden",children:f.children};return(T&1)===0&&s.child!==p?(f=s.child,f.childLanes=0,f.pendingProps=z,s.deletions=null):(f=Dr(p,z),f.subtreeFlags=p.subtreeFlags&14680064),I!==null?_=Dr(I,_):(_=as(_,T,a,null),_.flags|=2),_.return=s,f.return=s,f.sibling=_,s.child=f,f=_,_=s.child,T=i.child.memoizedState,T=T===null?_f(a):{baseLanes:T.baseLanes|a,cachePool:null,transitions:T.transitions},_.memoizedState=T,_.childLanes=i.childLanes&~a,s.memoizedState=vf,f}return _=i.child,i=_.sibling,f=Dr(_,{mode:"visible",children:f.children}),(s.mode&1)===0&&(f.lanes=a),f.return=s,f.sibling=null,i!==null&&(a=s.deletions,a===null?(s.deletions=[i],s.flags|=16):a.push(i)),s.child=f,s.memoizedState=null,f}function yf(i,s){return s=Yl({mode:"visible",children:s},i.mode,0,null),s.return=i,i.child=s}function Ul(i,s,a,f){return f!==null&&jc(f),Ws(s,i.child,null,a),i=yf(s,s.pendingProps.children),i.flags|=2,s.memoizedState=null,i}function aM(i,s,a,f,p,_,T){if(a)return s.flags&256?(s.flags&=-257,f=hf(Error(t(422))),Ul(i,s,T,f)):s.memoizedState!==null?(s.child=i.child,s.flags|=128,null):(_=f.fallback,p=s.mode,f=Yl({mode:"visible",children:f.children},p,0,null),_=as(_,p,T,null),_.flags|=2,f.return=s,_.return=s,f.sibling=_,s.child=f,(s.mode&1)!==0&&Ws(s,i.child,null,T),s.child.memoizedState=_f(T),s.memoizedState=vf,_);if((s.mode&1)===0)return Ul(i,s,T,null);if(p.data==="$!"){if(f=p.nextSibling&&p.nextSibling.dataset,f)var I=f.dgst;return f=I,_=Error(t(419)),f=hf(_,f,void 0),Ul(i,s,T,f)}if(I=(T&i.childLanes)!==0,Ln||I){if(f=on,f!==null){switch(T&-T){case 4:p=2;break;case 16:p=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:p=32;break;case 536870912:p=268435456;break;default:p=0}p=(p&(f.suspendedLanes|T))!==0?0:p,p!==0&&p!==_.retryLane&&(_.retryLane=p,qi(i,p),gi(f,i,p,-1))}return Nf(),f=hf(Error(t(421))),Ul(i,s,T,f)}return p.data==="$?"?(s.flags|=128,s.child=i.child,s=xM.bind(null,i),p._reactRetry=s,null):(i=_.treeContext,Gn=xr(p.nextSibling),Hn=s,kt=!0,di=null,i!==null&&(Zn[Qn++]=Xi,Zn[Qn++]=Yi,Zn[Qn++]=Qr,Xi=i.id,Yi=i.overflow,Qr=s),s=yf(s,f.children),s.flags|=4096,s)}function Rg(i,s,a){i.lanes|=s;var f=i.alternate;f!==null&&(f.lanes|=s),$c(i.return,s,a)}function xf(i,s,a,f,p){var _=i.memoizedState;_===null?i.memoizedState={isBackwards:s,rendering:null,renderingStartTime:0,last:f,tail:a,tailMode:p}:(_.isBackwards=s,_.rendering=null,_.renderingStartTime=0,_.last=f,_.tail=a,_.tailMode=p)}function Pg(i,s,a){var f=s.pendingProps,p=f.revealOrder,_=f.tail;if(Tn(i,s,f.children,a),f=Bt.current,(f&2)!==0)f=f&1|2,s.flags|=128;else{if(i!==null&&(i.flags&128)!==0)e:for(i=s.child;i!==null;){if(i.tag===13)i.memoizedState!==null&&Rg(i,a,s);else if(i.tag===19)Rg(i,a,s);else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===s)break e;for(;i.sibling===null;){if(i.return===null||i.return===s)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}f&=1}if(Ut(Bt,f),(s.mode&1)===0)s.memoizedState=null;else switch(p){case"forwards":for(a=s.child,p=null;a!==null;)i=a.alternate,i!==null&&Cl(i)===null&&(p=a),a=a.sibling;a=p,a===null?(p=s.child,s.child=null):(p=a.sibling,a.sibling=null),xf(s,!1,p,a,_);break;case"backwards":for(a=null,p=s.child,s.child=null;p!==null;){if(i=p.alternate,i!==null&&Cl(i)===null){s.child=p;break}i=p.sibling,p.sibling=a,a=p,p=i}xf(s,!0,a,null,_);break;case"together":xf(s,!1,null,null,void 0);break;default:s.memoizedState=null}return s.child}function Nl(i,s){(s.mode&1)===0&&i!==null&&(i.alternate=null,s.alternate=null,s.flags|=2)}function Ki(i,s,a){if(i!==null&&(s.dependencies=i.dependencies),is|=s.lanes,(a&s.childLanes)===0)return null;if(i!==null&&s.child!==i.child)throw Error(t(153));if(s.child!==null){for(i=s.child,a=Dr(i,i.pendingProps),s.child=a,a.return=s;i.sibling!==null;)i=i.sibling,a=a.sibling=Dr(i,i.pendingProps),a.return=s;a.sibling=null}return s.child}function lM(i,s,a){switch(s.tag){case 3:wg(s),Gs();break;case 5:Gm(s);break;case 1:Dn(s.type)&&vl(s);break;case 4:Qc(s,s.stateNode.containerInfo);break;case 10:var f=s.type._context,p=s.memoizedProps.value;Ut(El,f._currentValue),f._currentValue=p;break;case 13:if(f=s.memoizedState,f!==null)return f.dehydrated!==null?(Ut(Bt,Bt.current&1),s.flags|=128,null):(a&s.child.childLanes)!==0?Cg(i,s,a):(Ut(Bt,Bt.current&1),i=Ki(i,s,a),i!==null?i.sibling:null);Ut(Bt,Bt.current&1);break;case 19:if(f=(a&s.childLanes)!==0,(i.flags&128)!==0){if(f)return Pg(i,s,a);s.flags|=128}if(p=s.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),Ut(Bt,Bt.current),f)break;return null;case 22:case 23:return s.lanes=0,Mg(i,s,a)}return Ki(i,s,a)}var bg,Sf,Dg,Lg;bg=function(i,s){for(var a=s.child;a!==null;){if(a.tag===5||a.tag===6)i.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===s)break;for(;a.sibling===null;){if(a.return===null||a.return===s)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Sf=function(){},Dg=function(i,s,a,f){var p=i.memoizedProps;if(p!==f){i=s.stateNode,ts(Ri.current);var _=null;switch(a){case"input":p=X(i,p),f=X(i,f),_=[];break;case"select":p=oe({},p,{value:void 0}),f=oe({},f,{value:void 0}),_=[];break;case"textarea":p=C(i,p),f=C(i,f),_=[];break;default:typeof p.onClick!="function"&&typeof f.onClick=="function"&&(i.onclick=pl)}dt(a,f);var T;a=null;for(ee in p)if(!f.hasOwnProperty(ee)&&p.hasOwnProperty(ee)&&p[ee]!=null)if(ee==="style"){var I=p[ee];for(T in I)I.hasOwnProperty(T)&&(a||(a={}),a[T]="")}else ee!=="dangerouslySetInnerHTML"&&ee!=="children"&&ee!=="suppressContentEditableWarning"&&ee!=="suppressHydrationWarning"&&ee!=="autoFocus"&&(o.hasOwnProperty(ee)?_||(_=[]):(_=_||[]).push(ee,null));for(ee in f){var z=f[ee];if(I=p!=null?p[ee]:void 0,f.hasOwnProperty(ee)&&z!==I&&(z!=null||I!=null))if(ee==="style")if(I){for(T in I)!I.hasOwnProperty(T)||z&&z.hasOwnProperty(T)||(a||(a={}),a[T]="");for(T in z)z.hasOwnProperty(T)&&I[T]!==z[T]&&(a||(a={}),a[T]=z[T])}else a||(_||(_=[]),_.push(ee,a)),a=z;else ee==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,I=I?I.__html:void 0,z!=null&&I!==z&&(_=_||[]).push(ee,z)):ee==="children"?typeof z!="string"&&typeof z!="number"||(_=_||[]).push(ee,""+z):ee!=="suppressContentEditableWarning"&&ee!=="suppressHydrationWarning"&&(o.hasOwnProperty(ee)?(z!=null&&ee==="onScroll"&&Ft("scroll",i),_||I===z||(_=[])):(_=_||[]).push(ee,z))}a&&(_=_||[]).push("style",a);var ee=_;(s.updateQueue=ee)&&(s.flags|=4)}},Lg=function(i,s,a,f){a!==f&&(s.flags|=4)};function aa(i,s){if(!kt)switch(i.tailMode){case"hidden":s=i.tail;for(var a=null;s!==null;)s.alternate!==null&&(a=s),s=s.sibling;a===null?i.tail=null:a.sibling=null;break;case"collapsed":a=i.tail;for(var f=null;a!==null;)a.alternate!==null&&(f=a),a=a.sibling;f===null?s||i.tail===null?i.tail=null:i.tail.sibling=null:f.sibling=null}}function gn(i){var s=i.alternate!==null&&i.alternate.child===i.child,a=0,f=0;if(s)for(var p=i.child;p!==null;)a|=p.lanes|p.childLanes,f|=p.subtreeFlags&14680064,f|=p.flags&14680064,p.return=i,p=p.sibling;else for(p=i.child;p!==null;)a|=p.lanes|p.childLanes,f|=p.subtreeFlags,f|=p.flags,p.return=i,p=p.sibling;return i.subtreeFlags|=f,i.childLanes=a,s}function uM(i,s,a){var f=s.pendingProps;switch(Hc(s),s.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return gn(s),null;case 1:return Dn(s.type)&&gl(),gn(s),null;case 3:return f=s.stateNode,Ys(),Ot(bn),Ot(pn),tf(),f.pendingContext&&(f.context=f.pendingContext,f.pendingContext=null),(i===null||i.child===null)&&(Sl(s)?s.flags|=4:i===null||i.memoizedState.isDehydrated&&(s.flags&256)===0||(s.flags|=1024,di!==null&&(Lf(di),di=null))),Sf(i,s),gn(s),null;case 5:Jc(s);var p=ts(na.current);if(a=s.type,i!==null&&s.stateNode!=null)Dg(i,s,a,f,p),i.ref!==s.ref&&(s.flags|=512,s.flags|=2097152);else{if(!f){if(s.stateNode===null)throw Error(t(166));return gn(s),null}if(i=ts(Ri.current),Sl(s)){f=s.stateNode,a=s.type;var _=s.memoizedProps;switch(f[Ci]=s,f[Zo]=_,i=(s.mode&1)!==0,a){case"dialog":Ft("cancel",f),Ft("close",f);break;case"iframe":case"object":case"embed":Ft("load",f);break;case"video":case"audio":for(p=0;p<qo.length;p++)Ft(qo[p],f);break;case"source":Ft("error",f);break;case"img":case"image":case"link":Ft("error",f),Ft("load",f);break;case"details":Ft("toggle",f);break;case"input":Sn(f,_),Ft("invalid",f);break;case"select":f._wrapperState={wasMultiple:!!_.multiple},Ft("invalid",f);break;case"textarea":K(f,_),Ft("invalid",f)}dt(a,_),p=null;for(var T in _)if(_.hasOwnProperty(T)){var I=_[T];T==="children"?typeof I=="string"?f.textContent!==I&&(_.suppressHydrationWarning!==!0&&hl(f.textContent,I,i),p=["children",I]):typeof I=="number"&&f.textContent!==""+I&&(_.suppressHydrationWarning!==!0&&hl(f.textContent,I,i),p=["children",""+I]):o.hasOwnProperty(T)&&I!=null&&T==="onScroll"&&Ft("scroll",f)}switch(a){case"input":bt(f),$e(f,_,!0);break;case"textarea":bt(f),ve(f);break;case"select":case"option":break;default:typeof _.onClick=="function"&&(f.onclick=pl)}f=p,s.updateQueue=f,f!==null&&(s.flags|=4)}else{T=p.nodeType===9?p:p.ownerDocument,i==="http://www.w3.org/1999/xhtml"&&(i=de(a)),i==="http://www.w3.org/1999/xhtml"?a==="script"?(i=T.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild)):typeof f.is=="string"?i=T.createElement(a,{is:f.is}):(i=T.createElement(a),a==="select"&&(T=i,f.multiple?T.multiple=!0:f.size&&(T.size=f.size))):i=T.createElementNS(i,a),i[Ci]=s,i[Zo]=f,bg(i,s,!1,!1),s.stateNode=i;e:{switch(T=st(a,f),a){case"dialog":Ft("cancel",i),Ft("close",i),p=f;break;case"iframe":case"object":case"embed":Ft("load",i),p=f;break;case"video":case"audio":for(p=0;p<qo.length;p++)Ft(qo[p],i);p=f;break;case"source":Ft("error",i),p=f;break;case"img":case"image":case"link":Ft("error",i),Ft("load",i),p=f;break;case"details":Ft("toggle",i),p=f;break;case"input":Sn(i,f),p=X(i,f),Ft("invalid",i);break;case"option":p=f;break;case"select":i._wrapperState={wasMultiple:!!f.multiple},p=oe({},f,{value:void 0}),Ft("invalid",i);break;case"textarea":K(i,f),p=C(i,f),Ft("invalid",i);break;default:p=f}dt(a,p),I=p;for(_ in I)if(I.hasOwnProperty(_)){var z=I[_];_==="style"?tt(i,z):_==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,z!=null&&Fe(i,z)):_==="children"?typeof z=="string"?(a!=="textarea"||z!=="")&&ct(i,z):typeof z=="number"&&ct(i,""+z):_!=="suppressContentEditableWarning"&&_!=="suppressHydrationWarning"&&_!=="autoFocus"&&(o.hasOwnProperty(_)?z!=null&&_==="onScroll"&&Ft("scroll",i):z!=null&&b(i,_,z,T))}switch(a){case"input":bt(i),$e(i,f,!1);break;case"textarea":bt(i),ve(i);break;case"option":f.value!=null&&i.setAttribute("value",""+Ce(f.value));break;case"select":i.multiple=!!f.multiple,_=f.value,_!=null?L(i,!!f.multiple,_,!1):f.defaultValue!=null&&L(i,!!f.multiple,f.defaultValue,!0);break;default:typeof p.onClick=="function"&&(i.onclick=pl)}switch(a){case"button":case"input":case"select":case"textarea":f=!!f.autoFocus;break e;case"img":f=!0;break e;default:f=!1}}f&&(s.flags|=4)}s.ref!==null&&(s.flags|=512,s.flags|=2097152)}return gn(s),null;case 6:if(i&&s.stateNode!=null)Lg(i,s,i.memoizedProps,f);else{if(typeof f!="string"&&s.stateNode===null)throw Error(t(166));if(a=ts(na.current),ts(Ri.current),Sl(s)){if(f=s.stateNode,a=s.memoizedProps,f[Ci]=s,(_=f.nodeValue!==a)&&(i=Hn,i!==null))switch(i.tag){case 3:hl(f.nodeValue,a,(i.mode&1)!==0);break;case 5:i.memoizedProps.suppressHydrationWarning!==!0&&hl(f.nodeValue,a,(i.mode&1)!==0)}_&&(s.flags|=4)}else f=(a.nodeType===9?a:a.ownerDocument).createTextNode(f),f[Ci]=s,s.stateNode=f}return gn(s),null;case 13:if(Ot(Bt),f=s.memoizedState,i===null||i.memoizedState!==null&&i.memoizedState.dehydrated!==null){if(kt&&Gn!==null&&(s.mode&1)!==0&&(s.flags&128)===0)Nm(),Gs(),s.flags|=98560,_=!1;else if(_=Sl(s),f!==null&&f.dehydrated!==null){if(i===null){if(!_)throw Error(t(318));if(_=s.memoizedState,_=_!==null?_.dehydrated:null,!_)throw Error(t(317));_[Ci]=s}else Gs(),(s.flags&128)===0&&(s.memoizedState=null),s.flags|=4;gn(s),_=!1}else di!==null&&(Lf(di),di=null),_=!0;if(!_)return s.flags&65536?s:null}return(s.flags&128)!==0?(s.lanes=a,s):(f=f!==null,f!==(i!==null&&i.memoizedState!==null)&&f&&(s.child.flags|=8192,(s.mode&1)!==0&&(i===null||(Bt.current&1)!==0?en===0&&(en=3):Nf())),s.updateQueue!==null&&(s.flags|=4),gn(s),null);case 4:return Ys(),Sf(i,s),i===null&&$o(s.stateNode.containerInfo),gn(s),null;case 10:return qc(s.type._context),gn(s),null;case 17:return Dn(s.type)&&gl(),gn(s),null;case 19:if(Ot(Bt),_=s.memoizedState,_===null)return gn(s),null;if(f=(s.flags&128)!==0,T=_.rendering,T===null)if(f)aa(_,!1);else{if(en!==0||i!==null&&(i.flags&128)!==0)for(i=s.child;i!==null;){if(T=Cl(i),T!==null){for(s.flags|=128,aa(_,!1),f=T.updateQueue,f!==null&&(s.updateQueue=f,s.flags|=4),s.subtreeFlags=0,f=a,a=s.child;a!==null;)_=a,i=f,_.flags&=14680066,T=_.alternate,T===null?(_.childLanes=0,_.lanes=i,_.child=null,_.subtreeFlags=0,_.memoizedProps=null,_.memoizedState=null,_.updateQueue=null,_.dependencies=null,_.stateNode=null):(_.childLanes=T.childLanes,_.lanes=T.lanes,_.child=T.child,_.subtreeFlags=0,_.deletions=null,_.memoizedProps=T.memoizedProps,_.memoizedState=T.memoizedState,_.updateQueue=T.updateQueue,_.type=T.type,i=T.dependencies,_.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),a=a.sibling;return Ut(Bt,Bt.current&1|2),s.child}i=i.sibling}_.tail!==null&&Me()>Zs&&(s.flags|=128,f=!0,aa(_,!1),s.lanes=4194304)}else{if(!f)if(i=Cl(T),i!==null){if(s.flags|=128,f=!0,a=i.updateQueue,a!==null&&(s.updateQueue=a,s.flags|=4),aa(_,!0),_.tail===null&&_.tailMode==="hidden"&&!T.alternate&&!kt)return gn(s),null}else 2*Me()-_.renderingStartTime>Zs&&a!==1073741824&&(s.flags|=128,f=!0,aa(_,!1),s.lanes=4194304);_.isBackwards?(T.sibling=s.child,s.child=T):(a=_.last,a!==null?a.sibling=T:s.child=T,_.last=T)}return _.tail!==null?(s=_.tail,_.rendering=s,_.tail=s.sibling,_.renderingStartTime=Me(),s.sibling=null,a=Bt.current,Ut(Bt,f?a&1|2:a&1),s):(gn(s),null);case 22:case 23:return Uf(),f=s.memoizedState!==null,i!==null&&i.memoizedState!==null!==f&&(s.flags|=8192),f&&(s.mode&1)!==0?(Wn&1073741824)!==0&&(gn(s),s.subtreeFlags&6&&(s.flags|=8192)):gn(s),null;case 24:return null;case 25:return null}throw Error(t(156,s.tag))}function cM(i,s){switch(Hc(s),s.tag){case 1:return Dn(s.type)&&gl(),i=s.flags,i&65536?(s.flags=i&-65537|128,s):null;case 3:return Ys(),Ot(bn),Ot(pn),tf(),i=s.flags,(i&65536)!==0&&(i&128)===0?(s.flags=i&-65537|128,s):null;case 5:return Jc(s),null;case 13:if(Ot(Bt),i=s.memoizedState,i!==null&&i.dehydrated!==null){if(s.alternate===null)throw Error(t(340));Gs()}return i=s.flags,i&65536?(s.flags=i&-65537|128,s):null;case 19:return Ot(Bt),null;case 4:return Ys(),null;case 10:return qc(s.type._context),null;case 22:case 23:return Uf(),null;case 24:return null;default:return null}}var Fl=!1,vn=!1,fM=typeof WeakSet=="function"?WeakSet:Set,Oe=null;function $s(i,s){var a=i.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(f){Ht(i,s,f)}else a.current=null}function Mf(i,s,a){try{a()}catch(f){Ht(i,s,f)}}var Ig=!1;function dM(i,s){if(Ic=nl,i=fm(),wc(i)){if("selectionStart"in i)var a={start:i.selectionStart,end:i.selectionEnd};else e:{a=(a=i.ownerDocument)&&a.defaultView||window;var f=a.getSelection&&a.getSelection();if(f&&f.rangeCount!==0){a=f.anchorNode;var p=f.anchorOffset,_=f.focusNode;f=f.focusOffset;try{a.nodeType,_.nodeType}catch{a=null;break e}var T=0,I=-1,z=-1,ee=0,_e=0,xe=i,ge=null;t:for(;;){for(var Ie;xe!==a||p!==0&&xe.nodeType!==3||(I=T+p),xe!==_||f!==0&&xe.nodeType!==3||(z=T+f),xe.nodeType===3&&(T+=xe.nodeValue.length),(Ie=xe.firstChild)!==null;)ge=xe,xe=Ie;for(;;){if(xe===i)break t;if(ge===a&&++ee===p&&(I=T),ge===_&&++_e===f&&(z=T),(Ie=xe.nextSibling)!==null)break;xe=ge,ge=xe.parentNode}xe=Ie}a=I===-1||z===-1?null:{start:I,end:z}}else a=null}a=a||{start:0,end:0}}else a=null;for(Uc={focusedElem:i,selectionRange:a},nl=!1,Oe=s;Oe!==null;)if(s=Oe,i=s.child,(s.subtreeFlags&1028)!==0&&i!==null)i.return=s,Oe=i;else for(;Oe!==null;){s=Oe;try{var ze=s.alternate;if((s.flags&1024)!==0)switch(s.tag){case 0:case 11:case 15:break;case 1:if(ze!==null){var He=ze.memoizedProps,Wt=ze.memoizedState,Y=s.stateNode,H=Y.getSnapshotBeforeUpdate(s.elementType===s.type?He:hi(s.type,He),Wt);Y.__reactInternalSnapshotBeforeUpdate=H}break;case 3:var $=s.stateNode.containerInfo;$.nodeType===1?$.textContent="":$.nodeType===9&&$.documentElement&&$.removeChild($.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Te){Ht(s,s.return,Te)}if(i=s.sibling,i!==null){i.return=s.return,Oe=i;break}Oe=s.return}return ze=Ig,Ig=!1,ze}function la(i,s,a){var f=s.updateQueue;if(f=f!==null?f.lastEffect:null,f!==null){var p=f=f.next;do{if((p.tag&i)===i){var _=p.destroy;p.destroy=void 0,_!==void 0&&Mf(s,a,_)}p=p.next}while(p!==f)}}function Ol(i,s){if(s=s.updateQueue,s=s!==null?s.lastEffect:null,s!==null){var a=s=s.next;do{if((a.tag&i)===i){var f=a.create;a.destroy=f()}a=a.next}while(a!==s)}}function Ef(i){var s=i.ref;if(s!==null){var a=i.stateNode;switch(i.tag){case 5:i=a;break;default:i=a}typeof s=="function"?s(i):s.current=i}}function Ug(i){var s=i.alternate;s!==null&&(i.alternate=null,Ug(s)),i.child=null,i.deletions=null,i.sibling=null,i.tag===5&&(s=i.stateNode,s!==null&&(delete s[Ci],delete s[Zo],delete s[kc],delete s[qS],delete s[$S])),i.stateNode=null,i.return=null,i.dependencies=null,i.memoizedProps=null,i.memoizedState=null,i.pendingProps=null,i.stateNode=null,i.updateQueue=null}function Ng(i){return i.tag===5||i.tag===3||i.tag===4}function Fg(i){e:for(;;){for(;i.sibling===null;){if(i.return===null||Ng(i.return))return null;i=i.return}for(i.sibling.return=i.return,i=i.sibling;i.tag!==5&&i.tag!==6&&i.tag!==18;){if(i.flags&2||i.child===null||i.tag===4)continue e;i.child.return=i,i=i.child}if(!(i.flags&2))return i.stateNode}}function Tf(i,s,a){var f=i.tag;if(f===5||f===6)i=i.stateNode,s?a.nodeType===8?a.parentNode.insertBefore(i,s):a.insertBefore(i,s):(a.nodeType===8?(s=a.parentNode,s.insertBefore(i,a)):(s=a,s.appendChild(i)),a=a._reactRootContainer,a!=null||s.onclick!==null||(s.onclick=pl));else if(f!==4&&(i=i.child,i!==null))for(Tf(i,s,a),i=i.sibling;i!==null;)Tf(i,s,a),i=i.sibling}function wf(i,s,a){var f=i.tag;if(f===5||f===6)i=i.stateNode,s?a.insertBefore(i,s):a.appendChild(i);else if(f!==4&&(i=i.child,i!==null))for(wf(i,s,a),i=i.sibling;i!==null;)wf(i,s,a),i=i.sibling}var cn=null,pi=!1;function Ar(i,s,a){for(a=a.child;a!==null;)Og(i,s,a),a=a.sibling}function Og(i,s,a){if(gt&&typeof gt.onCommitFiberUnmount=="function")try{gt.onCommitFiberUnmount(Et,a)}catch{}switch(a.tag){case 5:vn||$s(a,s);case 6:var f=cn,p=pi;cn=null,Ar(i,s,a),cn=f,pi=p,cn!==null&&(pi?(i=cn,a=a.stateNode,i.nodeType===8?i.parentNode.removeChild(a):i.removeChild(a)):cn.removeChild(a.stateNode));break;case 18:cn!==null&&(pi?(i=cn,a=a.stateNode,i.nodeType===8?Oc(i.parentNode,a):i.nodeType===1&&Oc(i,a),zo(i)):Oc(cn,a.stateNode));break;case 4:f=cn,p=pi,cn=a.stateNode.containerInfo,pi=!0,Ar(i,s,a),cn=f,pi=p;break;case 0:case 11:case 14:case 15:if(!vn&&(f=a.updateQueue,f!==null&&(f=f.lastEffect,f!==null))){p=f=f.next;do{var _=p,T=_.destroy;_=_.tag,T!==void 0&&((_&2)!==0||(_&4)!==0)&&Mf(a,s,T),p=p.next}while(p!==f)}Ar(i,s,a);break;case 1:if(!vn&&($s(a,s),f=a.stateNode,typeof f.componentWillUnmount=="function"))try{f.props=a.memoizedProps,f.state=a.memoizedState,f.componentWillUnmount()}catch(I){Ht(a,s,I)}Ar(i,s,a);break;case 21:Ar(i,s,a);break;case 22:a.mode&1?(vn=(f=vn)||a.memoizedState!==null,Ar(i,s,a),vn=f):Ar(i,s,a);break;default:Ar(i,s,a)}}function kg(i){var s=i.updateQueue;if(s!==null){i.updateQueue=null;var a=i.stateNode;a===null&&(a=i.stateNode=new fM),s.forEach(function(f){var p=SM.bind(null,i,f);a.has(f)||(a.add(f),f.then(p,p))})}}function mi(i,s){var a=s.deletions;if(a!==null)for(var f=0;f<a.length;f++){var p=a[f];try{var _=i,T=s,I=T;e:for(;I!==null;){switch(I.tag){case 5:cn=I.stateNode,pi=!1;break e;case 3:cn=I.stateNode.containerInfo,pi=!0;break e;case 4:cn=I.stateNode.containerInfo,pi=!0;break e}I=I.return}if(cn===null)throw Error(t(160));Og(_,T,p),cn=null,pi=!1;var z=p.alternate;z!==null&&(z.return=null),p.return=null}catch(ee){Ht(p,s,ee)}}if(s.subtreeFlags&12854)for(s=s.child;s!==null;)Bg(s,i),s=s.sibling}function Bg(i,s){var a=i.alternate,f=i.flags;switch(i.tag){case 0:case 11:case 14:case 15:if(mi(s,i),bi(i),f&4){try{la(3,i,i.return),Ol(3,i)}catch(He){Ht(i,i.return,He)}try{la(5,i,i.return)}catch(He){Ht(i,i.return,He)}}break;case 1:mi(s,i),bi(i),f&512&&a!==null&&$s(a,a.return);break;case 5:if(mi(s,i),bi(i),f&512&&a!==null&&$s(a,a.return),i.flags&32){var p=i.stateNode;try{ct(p,"")}catch(He){Ht(i,i.return,He)}}if(f&4&&(p=i.stateNode,p!=null)){var _=i.memoizedProps,T=a!==null?a.memoizedProps:_,I=i.type,z=i.updateQueue;if(i.updateQueue=null,z!==null)try{I==="input"&&_.type==="radio"&&_.name!=null&&pt(p,_),st(I,T);var ee=st(I,_);for(T=0;T<z.length;T+=2){var _e=z[T],xe=z[T+1];_e==="style"?tt(p,xe):_e==="dangerouslySetInnerHTML"?Fe(p,xe):_e==="children"?ct(p,xe):b(p,_e,xe,ee)}switch(I){case"input":ft(p,_);break;case"textarea":me(p,_);break;case"select":var ge=p._wrapperState.wasMultiple;p._wrapperState.wasMultiple=!!_.multiple;var Ie=_.value;Ie!=null?L(p,!!_.multiple,Ie,!1):ge!==!!_.multiple&&(_.defaultValue!=null?L(p,!!_.multiple,_.defaultValue,!0):L(p,!!_.multiple,_.multiple?[]:"",!1))}p[Zo]=_}catch(He){Ht(i,i.return,He)}}break;case 6:if(mi(s,i),bi(i),f&4){if(i.stateNode===null)throw Error(t(162));p=i.stateNode,_=i.memoizedProps;try{p.nodeValue=_}catch(He){Ht(i,i.return,He)}}break;case 3:if(mi(s,i),bi(i),f&4&&a!==null&&a.memoizedState.isDehydrated)try{zo(s.containerInfo)}catch(He){Ht(i,i.return,He)}break;case 4:mi(s,i),bi(i);break;case 13:mi(s,i),bi(i),p=i.child,p.flags&8192&&(_=p.memoizedState!==null,p.stateNode.isHidden=_,!_||p.alternate!==null&&p.alternate.memoizedState!==null||(Rf=Me())),f&4&&kg(i);break;case 22:if(_e=a!==null&&a.memoizedState!==null,i.mode&1?(vn=(ee=vn)||_e,mi(s,i),vn=ee):mi(s,i),bi(i),f&8192){if(ee=i.memoizedState!==null,(i.stateNode.isHidden=ee)&&!_e&&(i.mode&1)!==0)for(Oe=i,_e=i.child;_e!==null;){for(xe=Oe=_e;Oe!==null;){switch(ge=Oe,Ie=ge.child,ge.tag){case 0:case 11:case 14:case 15:la(4,ge,ge.return);break;case 1:$s(ge,ge.return);var ze=ge.stateNode;if(typeof ze.componentWillUnmount=="function"){f=ge,a=ge.return;try{s=f,ze.props=s.memoizedProps,ze.state=s.memoizedState,ze.componentWillUnmount()}catch(He){Ht(f,a,He)}}break;case 5:$s(ge,ge.return);break;case 22:if(ge.memoizedState!==null){Hg(xe);continue}}Ie!==null?(Ie.return=ge,Oe=Ie):Hg(xe)}_e=_e.sibling}e:for(_e=null,xe=i;;){if(xe.tag===5){if(_e===null){_e=xe;try{p=xe.stateNode,ee?(_=p.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none"):(I=xe.stateNode,z=xe.memoizedProps.style,T=z!=null&&z.hasOwnProperty("display")?z.display:null,I.style.display=Je("display",T))}catch(He){Ht(i,i.return,He)}}}else if(xe.tag===6){if(_e===null)try{xe.stateNode.nodeValue=ee?"":xe.memoizedProps}catch(He){Ht(i,i.return,He)}}else if((xe.tag!==22&&xe.tag!==23||xe.memoizedState===null||xe===i)&&xe.child!==null){xe.child.return=xe,xe=xe.child;continue}if(xe===i)break e;for(;xe.sibling===null;){if(xe.return===null||xe.return===i)break e;_e===xe&&(_e=null),xe=xe.return}_e===xe&&(_e=null),xe.sibling.return=xe.return,xe=xe.sibling}}break;case 19:mi(s,i),bi(i),f&4&&kg(i);break;case 21:break;default:mi(s,i),bi(i)}}function bi(i){var s=i.flags;if(s&2){try{e:{for(var a=i.return;a!==null;){if(Ng(a)){var f=a;break e}a=a.return}throw Error(t(160))}switch(f.tag){case 5:var p=f.stateNode;f.flags&32&&(ct(p,""),f.flags&=-33);var _=Fg(i);wf(i,_,p);break;case 3:case 4:var T=f.stateNode.containerInfo,I=Fg(i);Tf(i,I,T);break;default:throw Error(t(161))}}catch(z){Ht(i,i.return,z)}i.flags&=-3}s&4096&&(i.flags&=-4097)}function hM(i,s,a){Oe=i,zg(i)}function zg(i,s,a){for(var f=(i.mode&1)!==0;Oe!==null;){var p=Oe,_=p.child;if(p.tag===22&&f){var T=p.memoizedState!==null||Fl;if(!T){var I=p.alternate,z=I!==null&&I.memoizedState!==null||vn;I=Fl;var ee=vn;if(Fl=T,(vn=z)&&!ee)for(Oe=p;Oe!==null;)T=Oe,z=T.child,T.tag===22&&T.memoizedState!==null?Gg(p):z!==null?(z.return=T,Oe=z):Gg(p);for(;_!==null;)Oe=_,zg(_),_=_.sibling;Oe=p,Fl=I,vn=ee}Vg(i)}else(p.subtreeFlags&8772)!==0&&_!==null?(_.return=p,Oe=_):Vg(i)}}function Vg(i){for(;Oe!==null;){var s=Oe;if((s.flags&8772)!==0){var a=s.alternate;try{if((s.flags&8772)!==0)switch(s.tag){case 0:case 11:case 15:vn||Ol(5,s);break;case 1:var f=s.stateNode;if(s.flags&4&&!vn)if(a===null)f.componentDidMount();else{var p=s.elementType===s.type?a.memoizedProps:hi(s.type,a.memoizedProps);f.componentDidUpdate(p,a.memoizedState,f.__reactInternalSnapshotBeforeUpdate)}var _=s.updateQueue;_!==null&&Hm(s,_,f);break;case 3:var T=s.updateQueue;if(T!==null){if(a=null,s.child!==null)switch(s.child.tag){case 5:a=s.child.stateNode;break;case 1:a=s.child.stateNode}Hm(s,T,a)}break;case 5:var I=s.stateNode;if(a===null&&s.flags&4){a=I;var z=s.memoizedProps;switch(s.type){case"button":case"input":case"select":case"textarea":z.autoFocus&&a.focus();break;case"img":z.src&&(a.src=z.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(s.memoizedState===null){var ee=s.alternate;if(ee!==null){var _e=ee.memoizedState;if(_e!==null){var xe=_e.dehydrated;xe!==null&&zo(xe)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}vn||s.flags&512&&Ef(s)}catch(ge){Ht(s,s.return,ge)}}if(s===i){Oe=null;break}if(a=s.sibling,a!==null){a.return=s.return,Oe=a;break}Oe=s.return}}function Hg(i){for(;Oe!==null;){var s=Oe;if(s===i){Oe=null;break}var a=s.sibling;if(a!==null){a.return=s.return,Oe=a;break}Oe=s.return}}function Gg(i){for(;Oe!==null;){var s=Oe;try{switch(s.tag){case 0:case 11:case 15:var a=s.return;try{Ol(4,s)}catch(z){Ht(s,a,z)}break;case 1:var f=s.stateNode;if(typeof f.componentDidMount=="function"){var p=s.return;try{f.componentDidMount()}catch(z){Ht(s,p,z)}}var _=s.return;try{Ef(s)}catch(z){Ht(s,_,z)}break;case 5:var T=s.return;try{Ef(s)}catch(z){Ht(s,T,z)}}}catch(z){Ht(s,s.return,z)}if(s===i){Oe=null;break}var I=s.sibling;if(I!==null){I.return=s.return,Oe=I;break}Oe=s.return}}var pM=Math.ceil,kl=A.ReactCurrentDispatcher,Af=A.ReactCurrentOwner,ti=A.ReactCurrentBatchConfig,yt=0,on=null,qt=null,fn=0,Wn=0,Ks=Sr(0),en=0,ua=null,is=0,Bl=0,Cf=0,ca=null,In=null,Rf=0,Zs=1/0,Zi=null,zl=!1,Pf=null,Cr=null,Vl=!1,Rr=null,Hl=0,fa=0,bf=null,Gl=-1,Wl=0;function wn(){return(yt&6)!==0?Me():Gl!==-1?Gl:Gl=Me()}function Pr(i){return(i.mode&1)===0?1:(yt&2)!==0&&fn!==0?fn&-fn:ZS.transition!==null?(Wl===0&&(Wl=En()),Wl):(i=Pt,i!==0||(i=window.event,i=i===void 0?16:jp(i.type)),i)}function gi(i,s,a,f){if(50<fa)throw fa=0,bf=null,Error(t(185));Pn(i,a,f),((yt&2)===0||i!==on)&&(i===on&&((yt&2)===0&&(Bl|=a),en===4&&br(i,fn)),Un(i,f),a===1&&yt===0&&(s.mode&1)===0&&(Zs=Me()+500,_l&&Er()))}function Un(i,s){var a=i.callbackNode;$n(i,s);var f=Ai(i,i===on?fn:0);if(f===0)a!==null&&ne(a),i.callbackNode=null,i.callbackPriority=0;else if(s=f&-f,i.callbackPriority!==s){if(a!=null&&ne(a),s===1)i.tag===0?KS(jg.bind(null,i)):bm(jg.bind(null,i)),XS(function(){(yt&6)===0&&Er()}),a=null;else{switch(Op(f)){case 1:a=Ve;break;case 4:a=nt;break;case 16:a=rt;break;case 536870912:a=vt;break;default:a=rt}a=Jg(a,Wg.bind(null,i))}i.callbackPriority=s,i.callbackNode=a}}function Wg(i,s){if(Gl=-1,Wl=0,(yt&6)!==0)throw Error(t(327));var a=i.callbackNode;if(Qs()&&i.callbackNode!==a)return null;var f=Ai(i,i===on?fn:0);if(f===0)return null;if((f&30)!==0||(f&i.expiredLanes)!==0||s)s=jl(i,f);else{s=f;var p=yt;yt|=2;var _=Yg();(on!==i||fn!==s)&&(Zi=null,Zs=Me()+500,ss(i,s));do try{vM();break}catch(I){Xg(i,I)}while(!0);Yc(),kl.current=_,yt=p,qt!==null?s=0:(on=null,fn=0,s=en)}if(s!==0){if(s===2&&(p=Gi(i),p!==0&&(f=p,s=Df(i,p))),s===1)throw a=ua,ss(i,0),br(i,f),Un(i,Me()),a;if(s===6)br(i,f);else{if(p=i.current.alternate,(f&30)===0&&!mM(p)&&(s=jl(i,f),s===2&&(_=Gi(i),_!==0&&(f=_,s=Df(i,_))),s===1))throw a=ua,ss(i,0),br(i,f),Un(i,Me()),a;switch(i.finishedWork=p,i.finishedLanes=f,s){case 0:case 1:throw Error(t(345));case 2:os(i,In,Zi);break;case 3:if(br(i,f),(f&130023424)===f&&(s=Rf+500-Me(),10<s)){if(Ai(i,0)!==0)break;if(p=i.suspendedLanes,(p&f)!==f){wn(),i.pingedLanes|=i.suspendedLanes&p;break}i.timeoutHandle=Fc(os.bind(null,i,In,Zi),s);break}os(i,In,Zi);break;case 4:if(br(i,f),(f&4194240)===f)break;for(s=i.eventTimes,p=-1;0<f;){var T=31-at(f);_=1<<T,T=s[T],T>p&&(p=T),f&=~_}if(f=p,f=Me()-f,f=(120>f?120:480>f?480:1080>f?1080:1920>f?1920:3e3>f?3e3:4320>f?4320:1960*pM(f/1960))-f,10<f){i.timeoutHandle=Fc(os.bind(null,i,In,Zi),f);break}os(i,In,Zi);break;case 5:os(i,In,Zi);break;default:throw Error(t(329))}}}return Un(i,Me()),i.callbackNode===a?Wg.bind(null,i):null}function Df(i,s){var a=ca;return i.current.memoizedState.isDehydrated&&(ss(i,s).flags|=256),i=jl(i,s),i!==2&&(s=In,In=a,s!==null&&Lf(s)),i}function Lf(i){In===null?In=i:In.push.apply(In,i)}function mM(i){for(var s=i;;){if(s.flags&16384){var a=s.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var f=0;f<a.length;f++){var p=a[f],_=p.getSnapshot;p=p.value;try{if(!fi(_(),p))return!1}catch{return!1}}}if(a=s.child,s.subtreeFlags&16384&&a!==null)a.return=s,s=a;else{if(s===i)break;for(;s.sibling===null;){if(s.return===null||s.return===i)return!0;s=s.return}s.sibling.return=s.return,s=s.sibling}}return!0}function br(i,s){for(s&=~Cf,s&=~Bl,i.suspendedLanes|=s,i.pingedLanes&=~s,i=i.expirationTimes;0<s;){var a=31-at(s),f=1<<a;i[a]=-1,s&=~f}}function jg(i){if((yt&6)!==0)throw Error(t(327));Qs();var s=Ai(i,0);if((s&1)===0)return Un(i,Me()),null;var a=jl(i,s);if(i.tag!==0&&a===2){var f=Gi(i);f!==0&&(s=f,a=Df(i,f))}if(a===1)throw a=ua,ss(i,0),br(i,s),Un(i,Me()),a;if(a===6)throw Error(t(345));return i.finishedWork=i.current.alternate,i.finishedLanes=s,os(i,In,Zi),Un(i,Me()),null}function If(i,s){var a=yt;yt|=1;try{return i(s)}finally{yt=a,yt===0&&(Zs=Me()+500,_l&&Er())}}function rs(i){Rr!==null&&Rr.tag===0&&(yt&6)===0&&Qs();var s=yt;yt|=1;var a=ti.transition,f=Pt;try{if(ti.transition=null,Pt=1,i)return i()}finally{Pt=f,ti.transition=a,yt=s,(yt&6)===0&&Er()}}function Uf(){Wn=Ks.current,Ot(Ks)}function ss(i,s){i.finishedWork=null,i.finishedLanes=0;var a=i.timeoutHandle;if(a!==-1&&(i.timeoutHandle=-1,jS(a)),qt!==null)for(a=qt.return;a!==null;){var f=a;switch(Hc(f),f.tag){case 1:f=f.type.childContextTypes,f!=null&&gl();break;case 3:Ys(),Ot(bn),Ot(pn),tf();break;case 5:Jc(f);break;case 4:Ys();break;case 13:Ot(Bt);break;case 19:Ot(Bt);break;case 10:qc(f.type._context);break;case 22:case 23:Uf()}a=a.return}if(on=i,qt=i=Dr(i.current,null),fn=Wn=s,en=0,ua=null,Cf=Bl=is=0,In=ca=null,es!==null){for(s=0;s<es.length;s++)if(a=es[s],f=a.interleaved,f!==null){a.interleaved=null;var p=f.next,_=a.pending;if(_!==null){var T=_.next;_.next=p,f.next=T}a.pending=f}es=null}return i}function Xg(i,s){do{var a=qt;try{if(Yc(),Rl.current=Ll,Pl){for(var f=zt.memoizedState;f!==null;){var p=f.queue;p!==null&&(p.pending=null),f=f.next}Pl=!1}if(ns=0,sn=Jt=zt=null,ia=!1,ra=0,Af.current=null,a===null||a.return===null){en=1,ua=s,qt=null;break}e:{var _=i,T=a.return,I=a,z=s;if(s=fn,I.flags|=32768,z!==null&&typeof z=="object"&&typeof z.then=="function"){var ee=z,_e=I,xe=_e.tag;if((_e.mode&1)===0&&(xe===0||xe===11||xe===15)){var ge=_e.alternate;ge?(_e.updateQueue=ge.updateQueue,_e.memoizedState=ge.memoizedState,_e.lanes=ge.lanes):(_e.updateQueue=null,_e.memoizedState=null)}var Ie=vg(T);if(Ie!==null){Ie.flags&=-257,_g(Ie,T,I,_,s),Ie.mode&1&&gg(_,ee,s),s=Ie,z=ee;var ze=s.updateQueue;if(ze===null){var He=new Set;He.add(z),s.updateQueue=He}else ze.add(z);break e}else{if((s&1)===0){gg(_,ee,s),Nf();break e}z=Error(t(426))}}else if(kt&&I.mode&1){var Wt=vg(T);if(Wt!==null){(Wt.flags&65536)===0&&(Wt.flags|=256),_g(Wt,T,I,_,s),jc(qs(z,I));break e}}_=z=qs(z,I),en!==4&&(en=2),ca===null?ca=[_]:ca.push(_),_=T;do{switch(_.tag){case 3:_.flags|=65536,s&=-s,_.lanes|=s;var Y=pg(_,z,s);Vm(_,Y);break e;case 1:I=z;var H=_.type,$=_.stateNode;if((_.flags&128)===0&&(typeof H.getDerivedStateFromError=="function"||$!==null&&typeof $.componentDidCatch=="function"&&(Cr===null||!Cr.has($)))){_.flags|=65536,s&=-s,_.lanes|=s;var Te=mg(_,I,s);Vm(_,Te);break e}}_=_.return}while(_!==null)}$g(a)}catch(Xe){s=Xe,qt===a&&a!==null&&(qt=a=a.return);continue}break}while(!0)}function Yg(){var i=kl.current;return kl.current=Ll,i===null?Ll:i}function Nf(){(en===0||en===3||en===2)&&(en=4),on===null||(is&268435455)===0&&(Bl&268435455)===0||br(on,fn)}function jl(i,s){var a=yt;yt|=2;var f=Yg();(on!==i||fn!==s)&&(Zi=null,ss(i,s));do try{gM();break}catch(p){Xg(i,p)}while(!0);if(Yc(),yt=a,kl.current=f,qt!==null)throw Error(t(261));return on=null,fn=0,en}function gM(){for(;qt!==null;)qg(qt)}function vM(){for(;qt!==null&&!j();)qg(qt)}function qg(i){var s=Qg(i.alternate,i,Wn);i.memoizedProps=i.pendingProps,s===null?$g(i):qt=s,Af.current=null}function $g(i){var s=i;do{var a=s.alternate;if(i=s.return,(s.flags&32768)===0){if(a=uM(a,s,Wn),a!==null){qt=a;return}}else{if(a=cM(a,s),a!==null){a.flags&=32767,qt=a;return}if(i!==null)i.flags|=32768,i.subtreeFlags=0,i.deletions=null;else{en=6,qt=null;return}}if(s=s.sibling,s!==null){qt=s;return}qt=s=i}while(s!==null);en===0&&(en=5)}function os(i,s,a){var f=Pt,p=ti.transition;try{ti.transition=null,Pt=1,_M(i,s,a,f)}finally{ti.transition=p,Pt=f}return null}function _M(i,s,a,f){do Qs();while(Rr!==null);if((yt&6)!==0)throw Error(t(327));a=i.finishedWork;var p=i.finishedLanes;if(a===null)return null;if(i.finishedWork=null,i.finishedLanes=0,a===i.current)throw Error(t(177));i.callbackNode=null,i.callbackPriority=0;var _=a.lanes|a.childLanes;if(Ja(i,_),i===on&&(qt=on=null,fn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||Vl||(Vl=!0,Jg(rt,function(){return Qs(),null})),_=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||_){_=ti.transition,ti.transition=null;var T=Pt;Pt=1;var I=yt;yt|=4,Af.current=null,dM(i,a),Bg(a,i),kS(Uc),nl=!!Ic,Uc=Ic=null,i.current=a,hM(a),we(),yt=I,Pt=T,ti.transition=_}else i.current=a;if(Vl&&(Vl=!1,Rr=i,Hl=p),_=i.pendingLanes,_===0&&(Cr=null),dn(a.stateNode),Un(i,Me()),s!==null)for(f=i.onRecoverableError,a=0;a<s.length;a++)p=s[a],f(p.value,{componentStack:p.stack,digest:p.digest});if(zl)throw zl=!1,i=Pf,Pf=null,i;return(Hl&1)!==0&&i.tag!==0&&Qs(),_=i.pendingLanes,(_&1)!==0?i===bf?fa++:(fa=0,bf=i):fa=0,Er(),null}function Qs(){if(Rr!==null){var i=Op(Hl),s=ti.transition,a=Pt;try{if(ti.transition=null,Pt=16>i?16:i,Rr===null)var f=!1;else{if(i=Rr,Rr=null,Hl=0,(yt&6)!==0)throw Error(t(331));var p=yt;for(yt|=4,Oe=i.current;Oe!==null;){var _=Oe,T=_.child;if((Oe.flags&16)!==0){var I=_.deletions;if(I!==null){for(var z=0;z<I.length;z++){var ee=I[z];for(Oe=ee;Oe!==null;){var _e=Oe;switch(_e.tag){case 0:case 11:case 15:la(8,_e,_)}var xe=_e.child;if(xe!==null)xe.return=_e,Oe=xe;else for(;Oe!==null;){_e=Oe;var ge=_e.sibling,Ie=_e.return;if(Ug(_e),_e===ee){Oe=null;break}if(ge!==null){ge.return=Ie,Oe=ge;break}Oe=Ie}}}var ze=_.alternate;if(ze!==null){var He=ze.child;if(He!==null){ze.child=null;do{var Wt=He.sibling;He.sibling=null,He=Wt}while(He!==null)}}Oe=_}}if((_.subtreeFlags&2064)!==0&&T!==null)T.return=_,Oe=T;else e:for(;Oe!==null;){if(_=Oe,(_.flags&2048)!==0)switch(_.tag){case 0:case 11:case 15:la(9,_,_.return)}var Y=_.sibling;if(Y!==null){Y.return=_.return,Oe=Y;break e}Oe=_.return}}var H=i.current;for(Oe=H;Oe!==null;){T=Oe;var $=T.child;if((T.subtreeFlags&2064)!==0&&$!==null)$.return=T,Oe=$;else e:for(T=H;Oe!==null;){if(I=Oe,(I.flags&2048)!==0)try{switch(I.tag){case 0:case 11:case 15:Ol(9,I)}}catch(Xe){Ht(I,I.return,Xe)}if(I===T){Oe=null;break e}var Te=I.sibling;if(Te!==null){Te.return=I.return,Oe=Te;break e}Oe=I.return}}if(yt=p,Er(),gt&&typeof gt.onPostCommitFiberRoot=="function")try{gt.onPostCommitFiberRoot(Et,i)}catch{}f=!0}return f}finally{Pt=a,ti.transition=s}}return!1}function Kg(i,s,a){s=qs(a,s),s=pg(i,s,1),i=wr(i,s,1),s=wn(),i!==null&&(Pn(i,1,s),Un(i,s))}function Ht(i,s,a){if(i.tag===3)Kg(i,i,a);else for(;s!==null;){if(s.tag===3){Kg(s,i,a);break}else if(s.tag===1){var f=s.stateNode;if(typeof s.type.getDerivedStateFromError=="function"||typeof f.componentDidCatch=="function"&&(Cr===null||!Cr.has(f))){i=qs(a,i),i=mg(s,i,1),s=wr(s,i,1),i=wn(),s!==null&&(Pn(s,1,i),Un(s,i));break}}s=s.return}}function yM(i,s,a){var f=i.pingCache;f!==null&&f.delete(s),s=wn(),i.pingedLanes|=i.suspendedLanes&a,on===i&&(fn&a)===a&&(en===4||en===3&&(fn&130023424)===fn&&500>Me()-Rf?ss(i,0):Cf|=a),Un(i,s)}function Zg(i,s){s===0&&((i.mode&1)===0?s=1:(s=ci,ci<<=1,(ci&130023424)===0&&(ci=4194304)));var a=wn();i=qi(i,s),i!==null&&(Pn(i,s,a),Un(i,a))}function xM(i){var s=i.memoizedState,a=0;s!==null&&(a=s.retryLane),Zg(i,a)}function SM(i,s){var a=0;switch(i.tag){case 13:var f=i.stateNode,p=i.memoizedState;p!==null&&(a=p.retryLane);break;case 19:f=i.stateNode;break;default:throw Error(t(314))}f!==null&&f.delete(s),Zg(i,a)}var Qg;Qg=function(i,s,a){if(i!==null)if(i.memoizedProps!==s.pendingProps||bn.current)Ln=!0;else{if((i.lanes&a)===0&&(s.flags&128)===0)return Ln=!1,lM(i,s,a);Ln=(i.flags&131072)!==0}else Ln=!1,kt&&(s.flags&1048576)!==0&&Dm(s,xl,s.index);switch(s.lanes=0,s.tag){case 2:var f=s.type;Nl(i,s),i=s.pendingProps;var p=zs(s,pn.current);Xs(s,a),p=sf(null,s,f,i,p,a);var _=of();return s.flags|=1,typeof p=="object"&&p!==null&&typeof p.render=="function"&&p.$$typeof===void 0?(s.tag=1,s.memoizedState=null,s.updateQueue=null,Dn(f)?(_=!0,vl(s)):_=!1,s.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,Zc(s),p.updater=Il,s.stateNode=p,p._reactInternals=s,df(s,f,i,a),s=gf(null,s,f,!0,_,a)):(s.tag=0,kt&&_&&Vc(s),Tn(null,s,p,a),s=s.child),s;case 16:f=s.elementType;e:{switch(Nl(i,s),i=s.pendingProps,p=f._init,f=p(f._payload),s.type=f,p=s.tag=EM(f),i=hi(f,i),p){case 0:s=mf(null,s,f,i,a);break e;case 1:s=Tg(null,s,f,i,a);break e;case 11:s=yg(null,s,f,i,a);break e;case 14:s=xg(null,s,f,hi(f.type,i),a);break e}throw Error(t(306,f,""))}return s;case 0:return f=s.type,p=s.pendingProps,p=s.elementType===f?p:hi(f,p),mf(i,s,f,p,a);case 1:return f=s.type,p=s.pendingProps,p=s.elementType===f?p:hi(f,p),Tg(i,s,f,p,a);case 3:e:{if(wg(s),i===null)throw Error(t(387));f=s.pendingProps,_=s.memoizedState,p=_.element,zm(i,s),Al(s,f,null,a);var T=s.memoizedState;if(f=T.element,_.isDehydrated)if(_={element:f,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},s.updateQueue.baseState=_,s.memoizedState=_,s.flags&256){p=qs(Error(t(423)),s),s=Ag(i,s,f,a,p);break e}else if(f!==p){p=qs(Error(t(424)),s),s=Ag(i,s,f,a,p);break e}else for(Gn=xr(s.stateNode.containerInfo.firstChild),Hn=s,kt=!0,di=null,a=km(s,null,f,a),s.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Gs(),f===p){s=Ki(i,s,a);break e}Tn(i,s,f,a)}s=s.child}return s;case 5:return Gm(s),i===null&&Wc(s),f=s.type,p=s.pendingProps,_=i!==null?i.memoizedProps:null,T=p.children,Nc(f,p)?T=null:_!==null&&Nc(f,_)&&(s.flags|=32),Eg(i,s),Tn(i,s,T,a),s.child;case 6:return i===null&&Wc(s),null;case 13:return Cg(i,s,a);case 4:return Qc(s,s.stateNode.containerInfo),f=s.pendingProps,i===null?s.child=Ws(s,null,f,a):Tn(i,s,f,a),s.child;case 11:return f=s.type,p=s.pendingProps,p=s.elementType===f?p:hi(f,p),yg(i,s,f,p,a);case 7:return Tn(i,s,s.pendingProps,a),s.child;case 8:return Tn(i,s,s.pendingProps.children,a),s.child;case 12:return Tn(i,s,s.pendingProps.children,a),s.child;case 10:e:{if(f=s.type._context,p=s.pendingProps,_=s.memoizedProps,T=p.value,Ut(El,f._currentValue),f._currentValue=T,_!==null)if(fi(_.value,T)){if(_.children===p.children&&!bn.current){s=Ki(i,s,a);break e}}else for(_=s.child,_!==null&&(_.return=s);_!==null;){var I=_.dependencies;if(I!==null){T=_.child;for(var z=I.firstContext;z!==null;){if(z.context===f){if(_.tag===1){z=$i(-1,a&-a),z.tag=2;var ee=_.updateQueue;if(ee!==null){ee=ee.shared;var _e=ee.pending;_e===null?z.next=z:(z.next=_e.next,_e.next=z),ee.pending=z}}_.lanes|=a,z=_.alternate,z!==null&&(z.lanes|=a),$c(_.return,a,s),I.lanes|=a;break}z=z.next}}else if(_.tag===10)T=_.type===s.type?null:_.child;else if(_.tag===18){if(T=_.return,T===null)throw Error(t(341));T.lanes|=a,I=T.alternate,I!==null&&(I.lanes|=a),$c(T,a,s),T=_.sibling}else T=_.child;if(T!==null)T.return=_;else for(T=_;T!==null;){if(T===s){T=null;break}if(_=T.sibling,_!==null){_.return=T.return,T=_;break}T=T.return}_=T}Tn(i,s,p.children,a),s=s.child}return s;case 9:return p=s.type,f=s.pendingProps.children,Xs(s,a),p=Jn(p),f=f(p),s.flags|=1,Tn(i,s,f,a),s.child;case 14:return f=s.type,p=hi(f,s.pendingProps),p=hi(f.type,p),xg(i,s,f,p,a);case 15:return Sg(i,s,s.type,s.pendingProps,a);case 17:return f=s.type,p=s.pendingProps,p=s.elementType===f?p:hi(f,p),Nl(i,s),s.tag=1,Dn(f)?(i=!0,vl(s)):i=!1,Xs(s,a),dg(s,f,p),df(s,f,p,a),gf(null,s,f,!0,i,a);case 19:return Pg(i,s,a);case 22:return Mg(i,s,a)}throw Error(t(156,s.tag))};function Jg(i,s){return te(i,s)}function MM(i,s,a,f){this.tag=i,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=s,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=f,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ni(i,s,a,f){return new MM(i,s,a,f)}function Ff(i){return i=i.prototype,!(!i||!i.isReactComponent)}function EM(i){if(typeof i=="function")return Ff(i)?1:0;if(i!=null){if(i=i.$$typeof,i===Q)return 11;if(i===pe)return 14}return 2}function Dr(i,s){var a=i.alternate;return a===null?(a=ni(i.tag,s,i.key,i.mode),a.elementType=i.elementType,a.type=i.type,a.stateNode=i.stateNode,a.alternate=i,i.alternate=a):(a.pendingProps=s,a.type=i.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=i.flags&14680064,a.childLanes=i.childLanes,a.lanes=i.lanes,a.child=i.child,a.memoizedProps=i.memoizedProps,a.memoizedState=i.memoizedState,a.updateQueue=i.updateQueue,s=i.dependencies,a.dependencies=s===null?null:{lanes:s.lanes,firstContext:s.firstContext},a.sibling=i.sibling,a.index=i.index,a.ref=i.ref,a}function Xl(i,s,a,f,p,_){var T=2;if(f=i,typeof i=="function")Ff(i)&&(T=1);else if(typeof i=="string")T=5;else e:switch(i){case N:return as(a.children,p,_,s);case F:T=8,p|=8;break;case D:return i=ni(12,a,s,p|2),i.elementType=D,i.lanes=_,i;case q:return i=ni(13,a,s,p),i.elementType=q,i.lanes=_,i;case ce:return i=ni(19,a,s,p),i.elementType=ce,i.lanes=_,i;case se:return Yl(a,p,_,s);default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case w:T=10;break e;case B:T=9;break e;case Q:T=11;break e;case pe:T=14;break e;case ue:T=16,f=null;break e}throw Error(t(130,i==null?i:typeof i,""))}return s=ni(T,a,s,p),s.elementType=i,s.type=f,s.lanes=_,s}function as(i,s,a,f){return i=ni(7,i,f,s),i.lanes=a,i}function Yl(i,s,a,f){return i=ni(22,i,f,s),i.elementType=se,i.lanes=a,i.stateNode={isHidden:!1},i}function Of(i,s,a){return i=ni(6,i,null,s),i.lanes=a,i}function kf(i,s,a){return s=ni(4,i.children!==null?i.children:[],i.key,s),s.lanes=a,s.stateNode={containerInfo:i.containerInfo,pendingChildren:null,implementation:i.implementation},s}function TM(i,s,a,f,p){this.tag=s,this.containerInfo=i,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Kn(0),this.expirationTimes=Kn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Kn(0),this.identifierPrefix=f,this.onRecoverableError=p,this.mutableSourceEagerHydrationData=null}function Bf(i,s,a,f,p,_,T,I,z){return i=new TM(i,s,a,I,z),s===1?(s=1,_===!0&&(s|=8)):s=0,_=ni(3,null,null,s),i.current=_,_.stateNode=i,_.memoizedState={element:f,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Zc(_),i}function wM(i,s,a){var f=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:U,key:f==null?null:""+f,children:i,containerInfo:s,implementation:a}}function ev(i){if(!i)return Mr;i=i._reactInternals;e:{if(wi(i)!==i||i.tag!==1)throw Error(t(170));var s=i;do{switch(s.tag){case 3:s=s.stateNode.context;break e;case 1:if(Dn(s.type)){s=s.stateNode.__reactInternalMemoizedMergedChildContext;break e}}s=s.return}while(s!==null);throw Error(t(171))}if(i.tag===1){var a=i.type;if(Dn(a))return Rm(i,a,s)}return s}function tv(i,s,a,f,p,_,T,I,z){return i=Bf(a,f,!0,i,p,_,T,I,z),i.context=ev(null),a=i.current,f=wn(),p=Pr(a),_=$i(f,p),_.callback=s??null,wr(a,_,p),i.current.lanes=p,Pn(i,p,f),Un(i,f),i}function ql(i,s,a,f){var p=s.current,_=wn(),T=Pr(p);return a=ev(a),s.context===null?s.context=a:s.pendingContext=a,s=$i(_,T),s.payload={element:i},f=f===void 0?null:f,f!==null&&(s.callback=f),i=wr(p,s,T),i!==null&&(gi(i,p,T,_),wl(i,p,T)),T}function $l(i){if(i=i.current,!i.child)return null;switch(i.child.tag){case 5:return i.child.stateNode;default:return i.child.stateNode}}function nv(i,s){if(i=i.memoizedState,i!==null&&i.dehydrated!==null){var a=i.retryLane;i.retryLane=a!==0&&a<s?a:s}}function zf(i,s){nv(i,s),(i=i.alternate)&&nv(i,s)}function AM(){return null}var iv=typeof reportError=="function"?reportError:function(i){console.error(i)};function Vf(i){this._internalRoot=i}Kl.prototype.render=Vf.prototype.render=function(i){var s=this._internalRoot;if(s===null)throw Error(t(409));ql(i,s,null,null)},Kl.prototype.unmount=Vf.prototype.unmount=function(){var i=this._internalRoot;if(i!==null){this._internalRoot=null;var s=i.containerInfo;rs(function(){ql(null,i,null,null)}),s[Wi]=null}};function Kl(i){this._internalRoot=i}Kl.prototype.unstable_scheduleHydration=function(i){if(i){var s=zp();i={blockedOn:null,target:i,priority:s};for(var a=0;a<vr.length&&s!==0&&s<vr[a].priority;a++);vr.splice(a,0,i),a===0&&Gp(i)}};function Hf(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11)}function Zl(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11&&(i.nodeType!==8||i.nodeValue!==" react-mount-point-unstable "))}function rv(){}function CM(i,s,a,f,p){if(p){if(typeof f=="function"){var _=f;f=function(){var ee=$l(T);_.call(ee)}}var T=tv(s,f,i,0,null,!1,!1,"",rv);return i._reactRootContainer=T,i[Wi]=T.current,$o(i.nodeType===8?i.parentNode:i),rs(),T}for(;p=i.lastChild;)i.removeChild(p);if(typeof f=="function"){var I=f;f=function(){var ee=$l(z);I.call(ee)}}var z=Bf(i,0,!1,null,null,!1,!1,"",rv);return i._reactRootContainer=z,i[Wi]=z.current,$o(i.nodeType===8?i.parentNode:i),rs(function(){ql(s,z,a,f)}),z}function Ql(i,s,a,f,p){var _=a._reactRootContainer;if(_){var T=_;if(typeof p=="function"){var I=p;p=function(){var z=$l(T);I.call(z)}}ql(s,T,i,p)}else T=CM(a,s,i,p,f);return $l(T)}kp=function(i){switch(i.tag){case 3:var s=i.stateNode;if(s.current.memoizedState.isDehydrated){var a=Qt(s.pendingLanes);a!==0&&(fc(s,a|1),Un(s,Me()),(yt&6)===0&&(Zs=Me()+500,Er()))}break;case 13:rs(function(){var f=qi(i,1);if(f!==null){var p=wn();gi(f,i,1,p)}}),zf(i,1)}},dc=function(i){if(i.tag===13){var s=qi(i,134217728);if(s!==null){var a=wn();gi(s,i,134217728,a)}zf(i,134217728)}},Bp=function(i){if(i.tag===13){var s=Pr(i),a=qi(i,s);if(a!==null){var f=wn();gi(a,i,s,f)}zf(i,s)}},zp=function(){return Pt},Vp=function(i,s){var a=Pt;try{return Pt=i,s()}finally{Pt=a}},Pe=function(i,s,a){switch(s){case"input":if(ft(i,a),s=a.name,a.type==="radio"&&s!=null){for(a=i;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+s)+'][type="radio"]'),s=0;s<a.length;s++){var f=a[s];if(f!==i&&f.form===i.form){var p=ml(f);if(!p)throw Error(t(90));mt(f),ft(f,p)}}}break;case"textarea":me(i,a);break;case"select":s=a.value,s!=null&&L(i,!!a.multiple,s,!1)}},Nt=If,Zt=rs;var RM={usingClientEntryPoint:!1,Events:[Qo,ks,ml,De,ot,If]},da={findFiberByHostInstance:Kr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},PM={bundleType:da.bundleType,version:da.version,rendererPackageName:da.rendererPackageName,rendererConfig:da.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:A.ReactCurrentDispatcher,findHostInstanceByFiber:function(i){return i=P(i),i===null?null:i.stateNode},findFiberByHostInstance:da.findFiberByHostInstance||AM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Jl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jl.isDisabled&&Jl.supportsFiber)try{Et=Jl.inject(PM),gt=Jl}catch{}}return Nn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=RM,Nn.createPortal=function(i,s){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Hf(s))throw Error(t(200));return wM(i,s,null,a)},Nn.createRoot=function(i,s){if(!Hf(i))throw Error(t(299));var a=!1,f="",p=iv;return s!=null&&(s.unstable_strictMode===!0&&(a=!0),s.identifierPrefix!==void 0&&(f=s.identifierPrefix),s.onRecoverableError!==void 0&&(p=s.onRecoverableError)),s=Bf(i,1,!1,null,null,a,!1,f,p),i[Wi]=s.current,$o(i.nodeType===8?i.parentNode:i),new Vf(s)},Nn.findDOMNode=function(i){if(i==null)return null;if(i.nodeType===1)return i;var s=i._reactInternals;if(s===void 0)throw typeof i.render=="function"?Error(t(188)):(i=Object.keys(i).join(","),Error(t(268,i)));return i=P(s),i=i===null?null:i.stateNode,i},Nn.flushSync=function(i){return rs(i)},Nn.hydrate=function(i,s,a){if(!Zl(s))throw Error(t(200));return Ql(null,i,s,!0,a)},Nn.hydrateRoot=function(i,s,a){if(!Hf(i))throw Error(t(405));var f=a!=null&&a.hydratedSources||null,p=!1,_="",T=iv;if(a!=null&&(a.unstable_strictMode===!0&&(p=!0),a.identifierPrefix!==void 0&&(_=a.identifierPrefix),a.onRecoverableError!==void 0&&(T=a.onRecoverableError)),s=tv(s,null,i,1,a??null,p,!1,_,T),i[Wi]=s.current,$o(i),f)for(i=0;i<f.length;i++)a=f[i],p=a._getVersion,p=p(a._source),s.mutableSourceEagerHydrationData==null?s.mutableSourceEagerHydrationData=[a,p]:s.mutableSourceEagerHydrationData.push(a,p);return new Kl(s)},Nn.render=function(i,s,a){if(!Zl(s))throw Error(t(200));return Ql(null,i,s,!1,a)},Nn.unmountComponentAtNode=function(i){if(!Zl(i))throw Error(t(40));return i._reactRootContainer?(rs(function(){Ql(null,null,i,!1,function(){i._reactRootContainer=null,i[Wi]=null})}),!0):!1},Nn.unstable_batchedUpdates=If,Nn.unstable_renderSubtreeIntoContainer=function(i,s,a,f){if(!Zl(a))throw Error(t(200));if(i==null||i._reactInternals===void 0)throw Error(t(38));return Ql(i,s,a,!1,f)},Nn.version="18.3.1-next-f1338f8080-20240426",Nn}var dv;function kM(){if(dv)return jf.exports;dv=1;function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}return n(),jf.exports=OM(),jf.exports}var hv;function BM(){if(hv)return eu;hv=1;var n=kM();return eu.createRoot=n.createRoot,eu.hydrateRoot=n.hydrateRoot,eu}var zM=BM();const VM=z_(zM),jh=Ae.createContext({});function Oa(n){const e=Ae.useRef(null);return e.current===null&&(e.current=n()),e.current}const Ku=Ae.createContext(null),ka=Ae.createContext({transformPagePoint:n=>n,isStatic:!1,reducedMotion:"never"});class HM extends Ae.Component{getSnapshotBeforeUpdate(e){const t=this.props.childRef.current;if(t&&e.isPresent&&!this.props.isPresent){const r=this.props.sizeRef.current;r.height=t.offsetHeight||0,r.width=t.offsetWidth||0,r.top=t.offsetTop,r.left=t.offsetLeft}return null}componentDidUpdate(){}render(){return this.props.children}}function GM({children:n,isPresent:e}){const t=Ae.useId(),r=Ae.useRef(null),o=Ae.useRef({width:0,height:0,top:0,left:0}),{nonce:l}=Ae.useContext(ka);return Ae.useInsertionEffect(()=>{const{width:u,height:c,top:d,left:h}=o.current;if(e||!r.current||!u||!c)return;r.current.dataset.motionPopId=t;const m=document.createElement("style");return l&&(m.nonce=l),document.head.appendChild(m),m.sheet&&m.sheet.insertRule(`
          [data-motion-pop-id="${t}"] {
            position: absolute !important;
            width: ${u}px !important;
            height: ${c}px !important;
            top: ${d}px !important;
            left: ${h}px !important;
          }
        `),()=>{document.head.removeChild(m)}},[e]),re.jsx(HM,{isPresent:e,childRef:r,sizeRef:o,children:Ae.cloneElement(n,{ref:r})})}const WM=({children:n,initial:e,isPresent:t,onExitComplete:r,custom:o,presenceAffectsLayout:l,mode:u})=>{const c=Oa(jM),d=Ae.useId(),h=Ae.useCallback(g=>{c.set(g,!0);for(const v of c.values())if(!v)return;r&&r()},[c,r]),m=Ae.useMemo(()=>({id:d,initial:e,isPresent:t,custom:o,onExitComplete:h,register:g=>(c.set(g,!1),()=>c.delete(g))}),l?[Math.random(),h]:[t,h]);return Ae.useMemo(()=>{c.forEach((g,v)=>c.set(v,!1))},[t]),Ae.useEffect(()=>{!t&&!c.size&&r&&r()},[t]),u==="popLayout"&&(n=re.jsx(GM,{isPresent:t,children:n})),re.jsx(Ku.Provider,{value:m,children:n})};function jM(){return new Map}function V_(n=!0){const e=Ae.useContext(Ku);if(e===null)return[!0,null];const{isPresent:t,onExitComplete:r,register:o}=e,l=Ae.useId();Ae.useEffect(()=>{n&&o(l)},[n]);const u=Ae.useCallback(()=>n&&r&&r(l),[l,r,n]);return!t&&r?[!1,u]:[!0]}const tu=n=>n.key||"";function pv(n){const e=[];return Ae.Children.forEach(n,t=>{Ae.isValidElement(t)&&e.push(t)}),e}const Xh=typeof window<"u",Zu=Xh?Ae.useLayoutEffect:Ae.useEffect,XM=({children:n,custom:e,initial:t=!0,onExitComplete:r,presenceAffectsLayout:o=!0,mode:l="sync",propagate:u=!1})=>{const[c,d]=V_(u),h=Ae.useMemo(()=>pv(n),[n]),m=u&&!c?[]:h.map(tu),g=Ae.useRef(!0),v=Ae.useRef(h),S=Oa(()=>new Map),[M,E]=Ae.useState(h),[x,y]=Ae.useState(h);Zu(()=>{g.current=!1,v.current=h;for(let A=0;A<x.length;A++){const k=tu(x[A]);m.includes(k)?S.delete(k):S.get(k)!==!0&&S.set(k,!1)}},[x,m.length,m.join("-")]);const R=[];if(h!==M){let A=[...h];for(let k=0;k<x.length;k++){const U=x[k],N=tu(U);m.includes(N)||(A.splice(k,0,U),R.push(U))}l==="wait"&&R.length&&(A=R),y(pv(A)),E(h);return}const{forceRender:b}=Ae.useContext(jh);return re.jsx(re.Fragment,{children:x.map(A=>{const k=tu(A),U=u&&!c?!1:h===x||m.includes(k),N=()=>{if(S.has(k))S.set(k,!0);else return;let F=!0;S.forEach(D=>{D||(F=!1)}),F&&(b==null||b(),y(v.current),u&&(d==null||d()),r&&r())};return re.jsx(WM,{isPresent:U,initial:!g.current||t?void 0:!1,custom:U?void 0:e,presenceAffectsLayout:o,mode:l,onExitComplete:U?void 0:N,children:A},k)})})},Cn=n=>n;let YM=Cn,H_=Cn;function Yh(n){let e;return()=>(e===void 0&&(e=n()),e)}const ws=(n,e,t)=>{const r=e-n;return r===0?1:(t-n)/r},ar=n=>n*1e3,lr=n=>n/1e3,qM={useManualTiming:!1};function $M(n){let e=new Set,t=new Set,r=!1,o=!1;const l=new WeakSet;let u={delta:0,timestamp:0,isProcessing:!1};function c(h){l.has(h)&&(d.schedule(h),n()),h(u)}const d={schedule:(h,m=!1,g=!1)=>{const S=g&&r?e:t;return m&&l.add(h),S.has(h)||S.add(h),h},cancel:h=>{t.delete(h),l.delete(h)},process:h=>{if(u=h,r){o=!0;return}r=!0,[e,t]=[t,e],e.forEach(c),e.clear(),r=!1,o&&(o=!1,d.process(h))}};return d}const nu=["read","resolveKeyframes","update","preRender","render","postRender"],KM=40;function G_(n,e){let t=!1,r=!0;const o={delta:0,timestamp:0,isProcessing:!1},l=()=>t=!0,u=nu.reduce((y,R)=>(y[R]=$M(l),y),{}),{read:c,resolveKeyframes:d,update:h,preRender:m,render:g,postRender:v}=u,S=()=>{const y=performance.now();t=!1,o.delta=r?1e3/60:Math.max(Math.min(y-o.timestamp,KM),1),o.timestamp=y,o.isProcessing=!0,c.process(o),d.process(o),h.process(o),m.process(o),g.process(o),v.process(o),o.isProcessing=!1,t&&e&&(r=!1,n(S))},M=()=>{t=!0,r=!0,o.isProcessing||n(S)};return{schedule:nu.reduce((y,R)=>{const b=u[R];return y[R]=(A,k=!1,U=!1)=>(t||M(),b.schedule(A,k,U)),y},{}),cancel:y=>{for(let R=0;R<nu.length;R++)u[nu[R]].cancel(y)},state:o,steps:u}}const{schedule:wt,cancel:Bi,state:tn,steps:qf}=G_(typeof requestAnimationFrame<"u"?requestAnimationFrame:Cn,!0),W_=Ae.createContext({strict:!1}),mv={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]},Eo={};for(const n in mv)Eo[n]={isEnabled:e=>mv[n].some(t=>!!e[t])};function ZM(n){for(const e in n)Eo[e]={...Eo[e],...n[e]}}const QM=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","ignoreStrict","viewport"]);function Vu(n){return n.startsWith("while")||n.startsWith("drag")&&n!=="draggable"||n.startsWith("layout")||n.startsWith("onTap")||n.startsWith("onPan")||n.startsWith("onLayout")||QM.has(n)}let j_=n=>!Vu(n);function JM(n){n&&(j_=e=>e.startsWith("on")?!Vu(e):n(e))}try{JM(require("@emotion/is-prop-valid").default)}catch{}function eE(n,e,t){const r={};for(const o in n)o==="values"&&typeof n.values=="object"||(j_(o)||t===!0&&Vu(o)||!e&&!Vu(o)||n.draggable&&o.startsWith("onDrag"))&&(r[o]=n[o]);return r}function tE(n){if(typeof Proxy>"u")return n;const e=new Map,t=(...r)=>n(...r);return new Proxy(t,{get:(r,o)=>o==="create"?n:(e.has(o)||e.set(o,n(o)),e.get(o))})}const Qu=Ae.createContext({});function La(n){return typeof n=="string"||Array.isArray(n)}function Ju(n){return n!==null&&typeof n=="object"&&typeof n.start=="function"}const qh=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],$h=["initial",...qh];function ec(n){return Ju(n.animate)||$h.some(e=>La(n[e]))}function X_(n){return!!(ec(n)||n.variants)}function nE(n,e){if(ec(n)){const{initial:t,animate:r}=n;return{initial:t===!1||La(t)?t:void 0,animate:La(r)?r:void 0}}return n.inherit!==!1?e:{}}function iE(n){const{initial:e,animate:t}=nE(n,Ae.useContext(Qu));return Ae.useMemo(()=>({initial:e,animate:t}),[gv(e),gv(t)])}function gv(n){return Array.isArray(n)?n.join(" "):n}const rE=Symbol.for("motionComponentSymbol");function po(n){return n&&typeof n=="object"&&Object.prototype.hasOwnProperty.call(n,"current")}function sE(n,e,t){return Ae.useCallback(r=>{r&&n.onMount&&n.onMount(r),e&&(r?e.mount(r):e.unmount()),t&&(typeof t=="function"?t(r):po(t)&&(t.current=r))},[e])}const Kh=n=>n.replace(/([a-z])([A-Z])/gu,"$1-$2").toLowerCase(),oE="framerAppearId",Y_="data-"+Kh(oE),{schedule:Zh}=G_(queueMicrotask,!1),q_=Ae.createContext({});function aE(n,e,t,r,o){var l,u;const{visualElement:c}=Ae.useContext(Qu),d=Ae.useContext(W_),h=Ae.useContext(Ku),m=Ae.useContext(ka).reducedMotion,g=Ae.useRef(null);r=r||d.renderer,!g.current&&r&&(g.current=r(n,{visualState:e,parent:c,props:t,presenceContext:h,blockInitialAnimation:h?h.initial===!1:!1,reducedMotionConfig:m}));const v=g.current,S=Ae.useContext(q_);v&&!v.projection&&o&&(v.type==="html"||v.type==="svg")&&lE(g.current,t,o,S);const M=Ae.useRef(!1);Ae.useInsertionEffect(()=>{v&&M.current&&v.update(t,h)});const E=t[Y_],x=Ae.useRef(!!E&&!(!((l=window.MotionHandoffIsComplete)===null||l===void 0)&&l.call(window,E))&&((u=window.MotionHasOptimisedAnimation)===null||u===void 0?void 0:u.call(window,E)));return Zu(()=>{v&&(M.current=!0,window.MotionIsMounted=!0,v.updateFeatures(),Zh.render(v.render),x.current&&v.animationState&&v.animationState.animateChanges())}),Ae.useEffect(()=>{v&&(!x.current&&v.animationState&&v.animationState.animateChanges(),x.current&&(queueMicrotask(()=>{var y;(y=window.MotionHandoffMarkAsComplete)===null||y===void 0||y.call(window,E)}),x.current=!1))}),v}function lE(n,e,t,r){const{layoutId:o,layout:l,drag:u,dragConstraints:c,layoutScroll:d,layoutRoot:h}=e;n.projection=new t(n.latestValues,e["data-framer-portal-id"]?void 0:$_(n.parent)),n.projection.setOptions({layoutId:o,layout:l,alwaysMeasureLayout:!!u||c&&po(c),visualElement:n,animationType:typeof l=="string"?l:"both",initialPromotionConfig:r,layoutScroll:d,layoutRoot:h})}function $_(n){if(n)return n.options.allowProjection!==!1?n.projection:$_(n.parent)}function uE({preloadedFeatures:n,createVisualElement:e,useRender:t,useVisualState:r,Component:o}){var l,u;n&&ZM(n);function c(h,m){let g;const v={...Ae.useContext(ka),...h,layoutId:cE(h)},{isStatic:S}=v,M=iE(h),E=r(h,S);if(!S&&Xh){fE();const x=dE(v);g=x.MeasureLayout,M.visualElement=aE(o,E,v,e,x.ProjectionNode)}return re.jsxs(Qu.Provider,{value:M,children:[g&&M.visualElement?re.jsx(g,{visualElement:M.visualElement,...v}):null,t(o,h,sE(E,M.visualElement,m),E,S,M.visualElement)]})}c.displayName=`motion.${typeof o=="string"?o:`create(${(u=(l=o.displayName)!==null&&l!==void 0?l:o.name)!==null&&u!==void 0?u:""})`}`;const d=Ae.forwardRef(c);return d[rE]=o,d}function cE({layoutId:n}){const e=Ae.useContext(jh).id;return e&&n!==void 0?e+"-"+n:n}function fE(n,e){Ae.useContext(W_).strict}function dE(n){const{drag:e,layout:t}=Eo;if(!e&&!t)return{};const r={...e,...t};return{MeasureLayout:e!=null&&e.isEnabled(n)||t!=null&&t.isEnabled(n)?r.MeasureLayout:void 0,ProjectionNode:r.ProjectionNode}}const hE=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function Qh(n){return typeof n!="string"||n.includes("-")?!1:!!(hE.indexOf(n)>-1||/[A-Z]/u.test(n))}function vv(n){const e=[{},{}];return n==null||n.values.forEach((t,r)=>{e[0][r]=t.get(),e[1][r]=t.getVelocity()}),e}function Jh(n,e,t,r){if(typeof e=="function"){const[o,l]=vv(r);e=e(t!==void 0?t:n.custom,o,l)}if(typeof e=="string"&&(e=n.variants&&n.variants[e]),typeof e=="function"){const[o,l]=vv(r);e=e(t!==void 0?t:n.custom,o,l)}return e}const Bd=n=>Array.isArray(n),pE=n=>!!(n&&typeof n=="object"&&n.mix&&n.toValue),mE=n=>Bd(n)?n[n.length-1]||0:n,un=n=>!!(n&&n.getVelocity);function bu(n){const e=un(n)?n.get():n;return pE(e)?e.toValue():e}function gE({scrapeMotionValuesFromProps:n,createRenderState:e,onUpdate:t},r,o,l){const u={latestValues:vE(r,o,l,n),renderState:e()};return t&&(u.onMount=c=>t({props:r,current:c,...u}),u.onUpdate=c=>t(c)),u}const K_=n=>(e,t)=>{const r=Ae.useContext(Qu),o=Ae.useContext(Ku),l=()=>gE(n,e,r,o);return t?l():Oa(l)};function vE(n,e,t,r){const o={},l=r(n,{});for(const v in l)o[v]=bu(l[v]);let{initial:u,animate:c}=n;const d=ec(n),h=X_(n);e&&h&&!d&&n.inherit!==!1&&(u===void 0&&(u=e.initial),c===void 0&&(c=e.animate));let m=t?t.initial===!1:!1;m=m||u===!1;const g=m?c:u;if(g&&typeof g!="boolean"&&!Ju(g)){const v=Array.isArray(g)?g:[g];for(let S=0;S<v.length;S++){const M=Jh(n,v[S]);if(M){const{transitionEnd:E,transition:x,...y}=M;for(const R in y){let b=y[R];if(Array.isArray(b)){const A=m?b.length-1:0;b=b[A]}b!==null&&(o[R]=b)}for(const R in E)o[R]=E[R]}}}return o}const Do=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],Rs=new Set(Do),Z_=n=>e=>typeof e=="string"&&e.startsWith(n),Q_=Z_("--"),_E=Z_("var(--"),ep=n=>_E(n)?yE.test(n.split("/*")[0].trim()):!1,yE=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu,J_=(n,e)=>e&&typeof n=="number"?e.transform(n):n,zi=(n,e,t)=>t>e?e:t<n?n:t,Lo={test:n=>typeof n=="number",parse:parseFloat,transform:n=>n},Ia={...Lo,transform:n=>zi(0,1,n)},iu={...Lo,default:1},Ba=n=>({test:e=>typeof e=="string"&&e.endsWith(n)&&e.split(" ").length===1,parse:parseFloat,transform:e=>`${e}${n}`}),Br=Ba("deg"),Oi=Ba("%"),et=Ba("px"),xE=Ba("vh"),SE=Ba("vw"),_v={...Oi,parse:n=>Oi.parse(n)/100,transform:n=>Oi.transform(n*100)},ME={borderWidth:et,borderTopWidth:et,borderRightWidth:et,borderBottomWidth:et,borderLeftWidth:et,borderRadius:et,radius:et,borderTopLeftRadius:et,borderTopRightRadius:et,borderBottomRightRadius:et,borderBottomLeftRadius:et,width:et,maxWidth:et,height:et,maxHeight:et,top:et,right:et,bottom:et,left:et,padding:et,paddingTop:et,paddingRight:et,paddingBottom:et,paddingLeft:et,margin:et,marginTop:et,marginRight:et,marginBottom:et,marginLeft:et,backgroundPositionX:et,backgroundPositionY:et},EE={rotate:Br,rotateX:Br,rotateY:Br,rotateZ:Br,scale:iu,scaleX:iu,scaleY:iu,scaleZ:iu,skew:Br,skewX:Br,skewY:Br,distance:et,translateX:et,translateY:et,translateZ:et,x:et,y:et,z:et,perspective:et,transformPerspective:et,opacity:Ia,originX:_v,originY:_v,originZ:et},yv={...Lo,transform:Math.round},tp={...ME,...EE,zIndex:yv,size:et,fillOpacity:Ia,strokeOpacity:Ia,numOctaves:yv},TE={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},wE=Do.length;function AE(n,e,t){let r="",o=!0;for(let l=0;l<wE;l++){const u=Do[l],c=n[u];if(c===void 0)continue;let d=!0;if(typeof c=="number"?d=c===(u.startsWith("scale")?1:0):d=parseFloat(c)===0,!d||t){const h=J_(c,tp[u]);if(!d){o=!1;const m=TE[u]||u;r+=`${m}(${h}) `}t&&(e[u]=h)}}return r=r.trim(),t?r=t(e,o?"":r):o&&(r="none"),r}function np(n,e,t){const{style:r,vars:o,transformOrigin:l}=n;let u=!1,c=!1;for(const d in e){const h=e[d];if(Rs.has(d)){u=!0;continue}else if(Q_(d)){o[d]=h;continue}else{const m=J_(h,tp[d]);d.startsWith("origin")?(c=!0,l[d]=m):r[d]=m}}if(e.transform||(u||t?r.transform=AE(e,n.transform,t):r.transform&&(r.transform="none")),c){const{originX:d="50%",originY:h="50%",originZ:m=0}=l;r.transformOrigin=`${d} ${h} ${m}`}}const CE={offset:"stroke-dashoffset",array:"stroke-dasharray"},RE={offset:"strokeDashoffset",array:"strokeDasharray"};function PE(n,e,t=1,r=0,o=!0){n.pathLength=1;const l=o?CE:RE;n[l.offset]=et.transform(-r);const u=et.transform(e),c=et.transform(t);n[l.array]=`${u} ${c}`}function xv(n,e,t){return typeof n=="string"?n:et.transform(e+t*n)}function bE(n,e,t){const r=xv(e,n.x,n.width),o=xv(t,n.y,n.height);return`${r} ${o}`}function ip(n,{attrX:e,attrY:t,attrScale:r,originX:o,originY:l,pathLength:u,pathSpacing:c=1,pathOffset:d=0,...h},m,g){if(np(n,h,g),m){n.style.viewBox&&(n.attrs.viewBox=n.style.viewBox);return}n.attrs=n.style,n.style={};const{attrs:v,style:S,dimensions:M}=n;v.transform&&(M&&(S.transform=v.transform),delete v.transform),M&&(o!==void 0||l!==void 0||S.transform)&&(S.transformOrigin=bE(M,o!==void 0?o:.5,l!==void 0?l:.5)),e!==void 0&&(v.x=e),t!==void 0&&(v.y=t),r!==void 0&&(v.scale=r),u!==void 0&&PE(v,u,c,d,!1)}const rp=()=>({style:{},transform:{},transformOrigin:{},vars:{}}),ey=()=>({...rp(),attrs:{}}),sp=n=>typeof n=="string"&&n.toLowerCase()==="svg";function ty(n,{style:e,vars:t},r,o){Object.assign(n.style,e,o&&o.getProjectionStyles(r));for(const l in t)n.style.setProperty(l,t[l])}const ny=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]);function iy(n,e,t,r){ty(n,e,void 0,r);for(const o in e.attrs)n.setAttribute(ny.has(o)?o:Kh(o),e.attrs[o])}const Hu={};function DE(n){Object.assign(Hu,n)}function ry(n,{layout:e,layoutId:t}){return Rs.has(n)||n.startsWith("origin")||(e||t!==void 0)&&(!!Hu[n]||n==="opacity")}function op(n,e,t){var r;const{style:o}=n,l={};for(const u in o)(un(o[u])||e.style&&un(e.style[u])||ry(u,n)||((r=t==null?void 0:t.getValue(u))===null||r===void 0?void 0:r.liveStyle)!==void 0)&&(l[u]=o[u]);return l}function sy(n,e,t){const r=op(n,e,t);for(const o in n)if(un(n[o])||un(e[o])){const l=Do.indexOf(o)!==-1?"attr"+o.charAt(0).toUpperCase()+o.substring(1):o;r[l]=n[o]}return r}function LE(n,e){try{e.dimensions=typeof n.getBBox=="function"?n.getBBox():n.getBoundingClientRect()}catch{e.dimensions={x:0,y:0,width:0,height:0}}}const Sv=["x","y","width","height","cx","cy","r"],IE={useVisualState:K_({scrapeMotionValuesFromProps:sy,createRenderState:ey,onUpdate:({props:n,prevProps:e,current:t,renderState:r,latestValues:o})=>{if(!t)return;let l=!!n.drag;if(!l){for(const c in o)if(Rs.has(c)){l=!0;break}}if(!l)return;let u=!e;if(e)for(let c=0;c<Sv.length;c++){const d=Sv[c];n[d]!==e[d]&&(u=!0)}u&&wt.read(()=>{LE(t,r),wt.render(()=>{ip(r,o,sp(t.tagName),n.transformTemplate),iy(t,r)})})}})},UE={useVisualState:K_({scrapeMotionValuesFromProps:op,createRenderState:rp})};function oy(n,e,t){for(const r in e)!un(e[r])&&!ry(r,t)&&(n[r]=e[r])}function NE({transformTemplate:n},e){return Ae.useMemo(()=>{const t=rp();return np(t,e,n),Object.assign({},t.vars,t.style)},[e])}function FE(n,e){const t=n.style||{},r={};return oy(r,t,n),Object.assign(r,NE(n,e)),r}function OE(n,e){const t={},r=FE(n,e);return n.drag&&n.dragListener!==!1&&(t.draggable=!1,r.userSelect=r.WebkitUserSelect=r.WebkitTouchCallout="none",r.touchAction=n.drag===!0?"none":`pan-${n.drag==="x"?"y":"x"}`),n.tabIndex===void 0&&(n.onTap||n.onTapStart||n.whileTap)&&(t.tabIndex=0),t.style=r,t}function kE(n,e,t,r){const o=Ae.useMemo(()=>{const l=ey();return ip(l,e,sp(r),n.transformTemplate),{...l.attrs,style:{...l.style}}},[e]);if(n.style){const l={};oy(l,n.style,n),o.style={...l,...o.style}}return o}function BE(n=!1){return(t,r,o,{latestValues:l},u)=>{const d=(Qh(t)?kE:OE)(r,l,u,t),h=eE(r,typeof t=="string",n),m=t!==Ae.Fragment?{...h,...d,ref:o}:{},{children:g}=r,v=Ae.useMemo(()=>un(g)?g.get():g,[g]);return Ae.createElement(t,{...m,children:v})}}function zE(n,e){return function(r,{forwardMotionProps:o}={forwardMotionProps:!1}){const u={...Qh(r)?IE:UE,preloadedFeatures:n,useRender:BE(o),createVisualElement:e,Component:r};return uE(u)}}function ay(n,e){if(!Array.isArray(e))return!1;const t=e.length;if(t!==n.length)return!1;for(let r=0;r<t;r++)if(e[r]!==n[r])return!1;return!0}function tc(n,e,t){const r=n.getProps();return Jh(r,e,t!==void 0?t:r.custom,n)}const ly=Yh(()=>window.ScrollTimeline!==void 0);class VE{constructor(e){this.stop=()=>this.runAll("stop"),this.animations=e.filter(Boolean)}get finished(){return Promise.all(this.animations.map(e=>"finished"in e?e.finished:e))}getAll(e){return this.animations[0][e]}setAll(e,t){for(let r=0;r<this.animations.length;r++)this.animations[r][e]=t}attachTimeline(e,t){const r=this.animations.map(o=>{if(ly()&&o.attachTimeline)return o.attachTimeline(e);if(typeof t=="function")return t(o)});return()=>{r.forEach((o,l)=>{o&&o(),this.animations[l].stop()})}}get time(){return this.getAll("time")}set time(e){this.setAll("time",e)}get speed(){return this.getAll("speed")}set speed(e){this.setAll("speed",e)}get startTime(){return this.getAll("startTime")}get duration(){let e=0;for(let t=0;t<this.animations.length;t++)e=Math.max(e,this.animations[t].duration);return e}runAll(e){this.animations.forEach(t=>t[e]())}flatten(){this.runAll("flatten")}play(){this.runAll("play")}pause(){this.runAll("pause")}cancel(){this.runAll("cancel")}complete(){this.runAll("complete")}}class HE extends VE{then(e,t){return Promise.all(this.animations).then(e).catch(t)}}function ap(n,e){return n?n[e]||n.default||n:void 0}const zd=2e4;function uy(n){let e=0;const t=50;let r=n.next(e);for(;!r.done&&e<zd;)e+=t,r=n.next(e);return e>=zd?1/0:e}function lp(n){return typeof n=="function"}function Mv(n,e){n.timeline=e,n.onfinish=null}const up=n=>Array.isArray(n)&&typeof n[0]=="number",GE={linearEasing:void 0};function WE(n,e){const t=Yh(n);return()=>{var r;return(r=GE[e])!==null&&r!==void 0?r:t()}}const Gu=WE(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),cy=(n,e,t=10)=>{let r="";const o=Math.max(Math.round(e/t),2);for(let l=0;l<o;l++)r+=n(ws(0,o-1,l))+", ";return`linear(${r.substring(0,r.length-2)})`};function fy(n){return!!(typeof n=="function"&&Gu()||!n||typeof n=="string"&&(n in Vd||Gu())||up(n)||Array.isArray(n)&&n.every(fy))}const Sa=([n,e,t,r])=>`cubic-bezier(${n}, ${e}, ${t}, ${r})`,Vd={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:Sa([0,.65,.55,1]),circOut:Sa([.55,0,1,.45]),backIn:Sa([.31,.01,.66,-.59]),backOut:Sa([.33,1.53,.69,.99])};function dy(n,e){if(n)return typeof n=="function"&&Gu()?cy(n,e):up(n)?Sa(n):Array.isArray(n)?n.map(t=>dy(t,e)||Vd.easeOut):Vd[n]}const xi={x:!1,y:!1};function hy(){return xi.x||xi.y}function cp(n,e,t){var r;if(n instanceof Element)return[n];if(typeof n=="string"){let o=document;const l=(r=void 0)!==null&&r!==void 0?r:o.querySelectorAll(n);return l?Array.from(l):[]}return Array.from(n)}function py(n,e){const t=cp(n),r=new AbortController,o={passive:!0,...e,signal:r.signal};return[t,o,()=>r.abort()]}function Ev(n){return e=>{e.pointerType==="touch"||hy()||n(e)}}function jE(n,e,t={}){const[r,o,l]=py(n,t),u=Ev(c=>{const{target:d}=c,h=e(c);if(typeof h!="function"||!d)return;const m=Ev(g=>{h(g),d.removeEventListener("pointerleave",m)});d.addEventListener("pointerleave",m,o)});return r.forEach(c=>{c.addEventListener("pointerenter",u,o)}),l}const my=(n,e)=>e?n===e?!0:my(n,e.parentElement):!1,fp=n=>n.pointerType==="mouse"?typeof n.button!="number"||n.button<=0:n.isPrimary!==!1,XE=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function YE(n){return XE.has(n.tagName)||n.tabIndex!==-1}const Ma=new WeakSet;function Tv(n){return e=>{e.key==="Enter"&&n(e)}}function $f(n,e){n.dispatchEvent(new PointerEvent("pointer"+e,{isPrimary:!0,bubbles:!0}))}const qE=(n,e)=>{const t=n.currentTarget;if(!t)return;const r=Tv(()=>{if(Ma.has(t))return;$f(t,"down");const o=Tv(()=>{$f(t,"up")}),l=()=>$f(t,"cancel");t.addEventListener("keyup",o,e),t.addEventListener("blur",l,e)});t.addEventListener("keydown",r,e),t.addEventListener("blur",()=>t.removeEventListener("keydown",r),e)};function wv(n){return fp(n)&&!hy()}function $E(n,e,t={}){const[r,o,l]=py(n,t),u=c=>{const d=c.currentTarget;if(!wv(c)||Ma.has(d))return;Ma.add(d);const h=e(c),m=(S,M)=>{window.removeEventListener("pointerup",g),window.removeEventListener("pointercancel",v),!(!wv(S)||!Ma.has(d))&&(Ma.delete(d),typeof h=="function"&&h(S,{success:M}))},g=S=>{m(S,t.useGlobalTarget||my(d,S.target))},v=S=>{m(S,!1)};window.addEventListener("pointerup",g,o),window.addEventListener("pointercancel",v,o)};return r.forEach(c=>{!YE(c)&&c.getAttribute("tabindex")===null&&(c.tabIndex=0),(t.useGlobalTarget?window:c).addEventListener("pointerdown",u,o),c.addEventListener("focus",h=>qE(h,o),o)}),l}function KE(n){return n==="x"||n==="y"?xi[n]?null:(xi[n]=!0,()=>{xi[n]=!1}):xi.x||xi.y?null:(xi.x=xi.y=!0,()=>{xi.x=xi.y=!1})}const gy=new Set(["width","height","top","left","right","bottom",...Do]);let Du;function ZE(){Du=void 0}const ki={now:()=>(Du===void 0&&ki.set(tn.isProcessing||qM.useManualTiming?tn.timestamp:performance.now()),Du),set:n=>{Du=n,queueMicrotask(ZE)}};function dp(n,e){n.indexOf(e)===-1&&n.push(e)}function hp(n,e){const t=n.indexOf(e);t>-1&&n.splice(t,1)}class pp{constructor(){this.subscriptions=[]}add(e){return dp(this.subscriptions,e),()=>hp(this.subscriptions,e)}notify(e,t,r){const o=this.subscriptions.length;if(o)if(o===1)this.subscriptions[0](e,t,r);else for(let l=0;l<o;l++){const u=this.subscriptions[l];u&&u(e,t,r)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}function mp(n,e){return e?n*(1e3/e):0}const Av=30,QE=n=>!isNaN(parseFloat(n));class JE{constructor(e,t={}){this.version="11.18.2",this.canTrackVelocity=null,this.events={},this.updateAndNotify=(r,o=!0)=>{const l=ki.now();this.updatedAt!==l&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(r),this.current!==this.prev&&this.events.change&&this.events.change.notify(this.current),o&&this.events.renderRequest&&this.events.renderRequest.notify(this.current)},this.hasAnimated=!1,this.setCurrent(e),this.owner=t.owner}setCurrent(e){this.current=e,this.updatedAt=ki.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=QE(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on("change",e)}on(e,t){this.events[e]||(this.events[e]=new pp);const r=this.events[e].add(t);return e==="change"?()=>{r(),wt.read(()=>{this.events.change.getSize()||this.stop()})}:r}clearListeners(){for(const e in this.events)this.events[e].clear()}attach(e,t){this.passiveEffect=e,this.stopPassiveEffect=t}set(e,t=!0){!t||!this.passiveEffect?this.updateAndNotify(e,t):this.passiveEffect(e,this.updateAndNotify)}setWithVelocity(e,t,r){this.set(t),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-r}jump(e,t=!0){this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,t&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}get(){return this.current}getPrevious(){return this.prev}getVelocity(){const e=ki.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>Av)return 0;const t=Math.min(this.updatedAt-this.prevUpdatedAt,Av);return mp(parseFloat(this.current)-parseFloat(this.prevFrameValue),t)}start(e){return this.stop(),new Promise(t=>{this.hasAnimated=!0,this.animation=e(t),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function Ui(n,e){return new JE(n,e)}function eT(n,e,t){n.hasValue(e)?n.getValue(e).set(t):n.addValue(e,Ui(t))}function tT(n,e){const t=tc(n,e);let{transitionEnd:r={},transition:o={},...l}=t||{};l={...l,...r};for(const u in l){const c=mE(l[u]);eT(n,u,c)}}function nT(n){return!!(un(n)&&n.add)}function Hd(n,e){const t=n.getValue("willChange");if(nT(t))return t.add(e)}function vy(n){return n.props[Y_]}const _y=(n,e,t)=>(((1-3*t+3*e)*n+(3*t-6*e))*n+3*e)*n,iT=1e-7,rT=12;function sT(n,e,t,r,o){let l,u,c=0;do u=e+(t-e)/2,l=_y(u,r,o)-n,l>0?t=u:e=u;while(Math.abs(l)>iT&&++c<rT);return u}function za(n,e,t,r){if(n===e&&t===r)return Cn;const o=l=>sT(l,0,1,n,t);return l=>l===0||l===1?l:_y(o(l),e,r)}const yy=n=>e=>e<=.5?n(2*e)/2:(2-n(2*(1-e)))/2,xy=n=>e=>1-n(1-e),Sy=za(.33,1.53,.69,.99),gp=xy(Sy),My=yy(gp),Ey=n=>(n*=2)<1?.5*gp(n):.5*(2-Math.pow(2,-10*(n-1))),vp=n=>1-Math.sin(Math.acos(n)),Ty=xy(vp),wy=yy(vp),Ay=n=>/^0[^.\s]+$/u.test(n);function oT(n){return typeof n=="number"?n===0:n!==null?n==="none"||n==="0"||Ay(n):!0}const Ca=n=>Math.round(n*1e5)/1e5,_p=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function aT(n){return n==null}const lT=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,yp=(n,e)=>t=>!!(typeof t=="string"&&lT.test(t)&&t.startsWith(n)||e&&!aT(t)&&Object.prototype.hasOwnProperty.call(t,e)),Cy=(n,e,t)=>r=>{if(typeof r!="string")return r;const[o,l,u,c]=r.match(_p);return{[n]:parseFloat(o),[e]:parseFloat(l),[t]:parseFloat(u),alpha:c!==void 0?parseFloat(c):1}},uT=n=>zi(0,255,n),Kf={...Lo,transform:n=>Math.round(uT(n))},Ss={test:yp("rgb","red"),parse:Cy("red","green","blue"),transform:({red:n,green:e,blue:t,alpha:r=1})=>"rgba("+Kf.transform(n)+", "+Kf.transform(e)+", "+Kf.transform(t)+", "+Ca(Ia.transform(r))+")"};function cT(n){let e="",t="",r="",o="";return n.length>5?(e=n.substring(1,3),t=n.substring(3,5),r=n.substring(5,7),o=n.substring(7,9)):(e=n.substring(1,2),t=n.substring(2,3),r=n.substring(3,4),o=n.substring(4,5),e+=e,t+=t,r+=r,o+=o),{red:parseInt(e,16),green:parseInt(t,16),blue:parseInt(r,16),alpha:o?parseInt(o,16)/255:1}}const Gd={test:yp("#"),parse:cT,transform:Ss.transform},mo={test:yp("hsl","hue"),parse:Cy("hue","saturation","lightness"),transform:({hue:n,saturation:e,lightness:t,alpha:r=1})=>"hsla("+Math.round(n)+", "+Oi.transform(Ca(e))+", "+Oi.transform(Ca(t))+", "+Ca(Ia.transform(r))+")"},xn={test:n=>Ss.test(n)||Gd.test(n)||mo.test(n),parse:n=>Ss.test(n)?Ss.parse(n):mo.test(n)?mo.parse(n):Gd.parse(n),transform:n=>typeof n=="string"?n:n.hasOwnProperty("red")?Ss.transform(n):mo.transform(n)},fT=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function dT(n){var e,t;return isNaN(n)&&typeof n=="string"&&(((e=n.match(_p))===null||e===void 0?void 0:e.length)||0)+(((t=n.match(fT))===null||t===void 0?void 0:t.length)||0)>0}const Ry="number",Py="color",hT="var",pT="var(",Cv="${}",mT=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function Ua(n){const e=n.toString(),t=[],r={color:[],number:[],var:[]},o=[];let l=0;const c=e.replace(mT,d=>(xn.test(d)?(r.color.push(l),o.push(Py),t.push(xn.parse(d))):d.startsWith(pT)?(r.var.push(l),o.push(hT),t.push(d)):(r.number.push(l),o.push(Ry),t.push(parseFloat(d))),++l,Cv)).split(Cv);return{values:t,split:c,indexes:r,types:o}}function by(n){return Ua(n).values}function Dy(n){const{split:e,types:t}=Ua(n),r=e.length;return o=>{let l="";for(let u=0;u<r;u++)if(l+=e[u],o[u]!==void 0){const c=t[u];c===Ry?l+=Ca(o[u]):c===Py?l+=xn.transform(o[u]):l+=o[u]}return l}}const gT=n=>typeof n=="number"?0:n;function vT(n){const e=by(n);return Dy(n)(e.map(gT))}const Wr={test:dT,parse:by,createTransformer:Dy,getAnimatableNone:vT},_T=new Set(["brightness","contrast","saturate","opacity"]);function yT(n){const[e,t]=n.slice(0,-1).split("(");if(e==="drop-shadow")return n;const[r]=t.match(_p)||[];if(!r)return n;const o=t.replace(r,"");let l=_T.has(e)?1:0;return r!==t&&(l*=100),e+"("+l+o+")"}const xT=/\b([a-z-]*)\(.*?\)/gu,Wd={...Wr,getAnimatableNone:n=>{const e=n.match(xT);return e?e.map(yT).join(" "):n}},ST={...tp,color:xn,backgroundColor:xn,outlineColor:xn,fill:xn,stroke:xn,borderColor:xn,borderTopColor:xn,borderRightColor:xn,borderBottomColor:xn,borderLeftColor:xn,filter:Wd,WebkitFilter:Wd},xp=n=>ST[n];function Ly(n,e){let t=xp(n);return t!==Wd&&(t=Wr),t.getAnimatableNone?t.getAnimatableNone(e):void 0}const MT=new Set(["auto","none","0"]);function ET(n,e,t){let r=0,o;for(;r<n.length&&!o;){const l=n[r];typeof l=="string"&&!MT.has(l)&&Ua(l).values.length&&(o=n[r]),r++}if(o&&t)for(const l of e)n[l]=Ly(t,o)}const Rv=n=>n===Lo||n===et,Pv=(n,e)=>parseFloat(n.split(", ")[e]),bv=(n,e)=>(t,{transform:r})=>{if(r==="none"||!r)return 0;const o=r.match(/^matrix3d\((.+)\)$/u);if(o)return Pv(o[1],e);{const l=r.match(/^matrix\((.+)\)$/u);return l?Pv(l[1],n):0}},TT=new Set(["x","y","z"]),wT=Do.filter(n=>!TT.has(n));function AT(n){const e=[];return wT.forEach(t=>{const r=n.getValue(t);r!==void 0&&(e.push([t,r.get()]),r.set(t.startsWith("scale")?1:0))}),e}const To={width:({x:n},{paddingLeft:e="0",paddingRight:t="0"})=>n.max-n.min-parseFloat(e)-parseFloat(t),height:({y:n},{paddingTop:e="0",paddingBottom:t="0"})=>n.max-n.min-parseFloat(e)-parseFloat(t),top:(n,{top:e})=>parseFloat(e),left:(n,{left:e})=>parseFloat(e),bottom:({y:n},{top:e})=>parseFloat(e)+(n.max-n.min),right:({x:n},{left:e})=>parseFloat(e)+(n.max-n.min),x:bv(4,13),y:bv(5,14)};To.translateX=To.x;To.translateY=To.y;const Ts=new Set;let jd=!1,Xd=!1;function Iy(){if(Xd){const n=Array.from(Ts).filter(r=>r.needsMeasurement),e=new Set(n.map(r=>r.element)),t=new Map;e.forEach(r=>{const o=AT(r);o.length&&(t.set(r,o),r.render())}),n.forEach(r=>r.measureInitialState()),e.forEach(r=>{r.render();const o=t.get(r);o&&o.forEach(([l,u])=>{var c;(c=r.getValue(l))===null||c===void 0||c.set(u)})}),n.forEach(r=>r.measureEndState()),n.forEach(r=>{r.suspendedScrollY!==void 0&&window.scrollTo(0,r.suspendedScrollY)})}Xd=!1,jd=!1,Ts.forEach(n=>n.complete()),Ts.clear()}function Uy(){Ts.forEach(n=>{n.readKeyframes(),n.needsMeasurement&&(Xd=!0)})}function CT(){Uy(),Iy()}class Sp{constructor(e,t,r,o,l,u=!1){this.isComplete=!1,this.isAsync=!1,this.needsMeasurement=!1,this.isScheduled=!1,this.unresolvedKeyframes=[...e],this.onComplete=t,this.name=r,this.motionValue=o,this.element=l,this.isAsync=u}scheduleResolve(){this.isScheduled=!0,this.isAsync?(Ts.add(this),jd||(jd=!0,wt.read(Uy),wt.resolveKeyframes(Iy))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:e,name:t,element:r,motionValue:o}=this;for(let l=0;l<e.length;l++)if(e[l]===null)if(l===0){const u=o==null?void 0:o.get(),c=e[e.length-1];if(u!==void 0)e[0]=u;else if(r&&t){const d=r.readValue(t,c);d!=null&&(e[0]=d)}e[0]===void 0&&(e[0]=c),o&&u===void 0&&o.set(e[0])}else e[l]=e[l-1]}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(){this.isComplete=!0,this.onComplete(this.unresolvedKeyframes,this.finalKeyframe),Ts.delete(this)}cancel(){this.isComplete||(this.isScheduled=!1,Ts.delete(this))}resume(){this.isComplete||this.scheduleResolve()}}const Ny=n=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(n),RT=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function PT(n){const e=RT.exec(n);if(!e)return[,];const[,t,r,o]=e;return[`--${t??r}`,o]}function Fy(n,e,t=1){const[r,o]=PT(n);if(!r)return;const l=window.getComputedStyle(e).getPropertyValue(r);if(l){const u=l.trim();return Ny(u)?parseFloat(u):u}return ep(o)?Fy(o,e,t+1):o}const Oy=n=>e=>e.test(n),bT={test:n=>n==="auto",parse:n=>n},ky=[Lo,et,Oi,Br,SE,xE,bT],Dv=n=>ky.find(Oy(n));class By extends Sp{constructor(e,t,r,o,l){super(e,t,r,o,l,!0)}readKeyframes(){const{unresolvedKeyframes:e,element:t,name:r}=this;if(!t||!t.current)return;super.readKeyframes();for(let d=0;d<e.length;d++){let h=e[d];if(typeof h=="string"&&(h=h.trim(),ep(h))){const m=Fy(h,t.current);m!==void 0&&(e[d]=m),d===e.length-1&&(this.finalKeyframe=h)}}if(this.resolveNoneKeyframes(),!gy.has(r)||e.length!==2)return;const[o,l]=e,u=Dv(o),c=Dv(l);if(u!==c)if(Rv(u)&&Rv(c))for(let d=0;d<e.length;d++){const h=e[d];typeof h=="string"&&(e[d]=parseFloat(h))}else this.needsMeasurement=!0}resolveNoneKeyframes(){const{unresolvedKeyframes:e,name:t}=this,r=[];for(let o=0;o<e.length;o++)oT(e[o])&&r.push(o);r.length&&ET(e,r,t)}measureInitialState(){const{element:e,unresolvedKeyframes:t,name:r}=this;if(!e||!e.current)return;r==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=To[r](e.measureViewportBox(),window.getComputedStyle(e.current)),t[0]=this.measuredOrigin;const o=t[t.length-1];o!==void 0&&e.getValue(r,o).jump(o,!1)}measureEndState(){var e;const{element:t,name:r,unresolvedKeyframes:o}=this;if(!t||!t.current)return;const l=t.getValue(r);l&&l.jump(this.measuredOrigin,!1);const u=o.length-1,c=o[u];o[u]=To[r](t.measureViewportBox(),window.getComputedStyle(t.current)),c!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=c),!((e=this.removedTransforms)===null||e===void 0)&&e.length&&this.removedTransforms.forEach(([d,h])=>{t.getValue(d).set(h)}),this.resolveNoneKeyframes()}}const Lv=(n,e)=>e==="zIndex"?!1:!!(typeof n=="number"||Array.isArray(n)||typeof n=="string"&&(Wr.test(n)||n==="0")&&!n.startsWith("url("));function DT(n){const e=n[0];if(n.length===1)return!0;for(let t=0;t<n.length;t++)if(n[t]!==e)return!0}function LT(n,e,t,r){const o=n[0];if(o===null)return!1;if(e==="display"||e==="visibility")return!0;const l=n[n.length-1],u=Lv(o,e),c=Lv(l,e);return!u||!c?!1:DT(n)||(t==="spring"||lp(t))&&r}const IT=n=>n!==null;function nc(n,{repeat:e,repeatType:t="loop"},r){const o=n.filter(IT),l=e&&t!=="loop"&&e%2===1?0:o.length-1;return!l||r===void 0?o[l]:r}const UT=40;class zy{constructor({autoplay:e=!0,delay:t=0,type:r="keyframes",repeat:o=0,repeatDelay:l=0,repeatType:u="loop",...c}){this.isStopped=!1,this.hasAttemptedResolve=!1,this.createdAt=ki.now(),this.options={autoplay:e,delay:t,type:r,repeat:o,repeatDelay:l,repeatType:u,...c},this.updateFinishedPromise()}calcStartTime(){return this.resolvedAt?this.resolvedAt-this.createdAt>UT?this.resolvedAt:this.createdAt:this.createdAt}get resolved(){return!this._resolved&&!this.hasAttemptedResolve&&CT(),this._resolved}onKeyframesResolved(e,t){this.resolvedAt=ki.now(),this.hasAttemptedResolve=!0;const{name:r,type:o,velocity:l,delay:u,onComplete:c,onUpdate:d,isGenerator:h}=this.options;if(!h&&!LT(e,r,o,l))if(u)this.options.duration=0;else{d&&d(nc(e,this.options,t)),c&&c(),this.resolveFinishedPromise();return}const m=this.initPlayback(e,t);m!==!1&&(this._resolved={keyframes:e,finalKeyframe:t,...m},this.onPostResolved())}onPostResolved(){}then(e,t){return this.currentFinishedPromise.then(e,t)}flatten(){this.options.type="keyframes",this.options.ease="linear"}updateFinishedPromise(){this.currentFinishedPromise=new Promise(e=>{this.resolveFinishedPromise=e})}}const Vt=(n,e,t)=>n+(e-n)*t;function Zf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*(2/3-t)*6:n}function NT({hue:n,saturation:e,lightness:t,alpha:r}){n/=360,e/=100,t/=100;let o=0,l=0,u=0;if(!e)o=l=u=t;else{const c=t<.5?t*(1+e):t+e-t*e,d=2*t-c;o=Zf(d,c,n+1/3),l=Zf(d,c,n),u=Zf(d,c,n-1/3)}return{red:Math.round(o*255),green:Math.round(l*255),blue:Math.round(u*255),alpha:r}}function Wu(n,e){return t=>t>0?e:n}const Qf=(n,e,t)=>{const r=n*n,o=t*(e*e-r)+r;return o<0?0:Math.sqrt(o)},FT=[Gd,Ss,mo],OT=n=>FT.find(e=>e.test(n));function Iv(n){const e=OT(n);if(!e)return!1;let t=e.parse(n);return e===mo&&(t=NT(t)),t}const Uv=(n,e)=>{const t=Iv(n),r=Iv(e);if(!t||!r)return Wu(n,e);const o={...t};return l=>(o.red=Qf(t.red,r.red,l),o.green=Qf(t.green,r.green,l),o.blue=Qf(t.blue,r.blue,l),o.alpha=Vt(t.alpha,r.alpha,l),Ss.transform(o))},kT=(n,e)=>t=>e(n(t)),Va=(...n)=>n.reduce(kT),Yd=new Set(["none","hidden"]);function BT(n,e){return Yd.has(n)?t=>t<=0?n:e:t=>t>=1?e:n}function zT(n,e){return t=>Vt(n,e,t)}function Mp(n){return typeof n=="number"?zT:typeof n=="string"?ep(n)?Wu:xn.test(n)?Uv:GT:Array.isArray(n)?Vy:typeof n=="object"?xn.test(n)?Uv:VT:Wu}function Vy(n,e){const t=[...n],r=t.length,o=n.map((l,u)=>Mp(l)(l,e[u]));return l=>{for(let u=0;u<r;u++)t[u]=o[u](l);return t}}function VT(n,e){const t={...n,...e},r={};for(const o in t)n[o]!==void 0&&e[o]!==void 0&&(r[o]=Mp(n[o])(n[o],e[o]));return o=>{for(const l in r)t[l]=r[l](o);return t}}function HT(n,e){var t;const r=[],o={color:0,var:0,number:0};for(let l=0;l<e.values.length;l++){const u=e.types[l],c=n.indexes[u][o[u]],d=(t=n.values[c])!==null&&t!==void 0?t:0;r[l]=d,o[u]++}return r}const GT=(n,e)=>{const t=Wr.createTransformer(e),r=Ua(n),o=Ua(e);return r.indexes.var.length===o.indexes.var.length&&r.indexes.color.length===o.indexes.color.length&&r.indexes.number.length>=o.indexes.number.length?Yd.has(n)&&!o.values.length||Yd.has(e)&&!r.values.length?BT(n,e):Va(Vy(HT(r,o),o.values),t):Wu(n,e)};function Hy(n,e,t){return typeof n=="number"&&typeof e=="number"&&typeof t=="number"?Vt(n,e,t):Mp(n)(n,e)}const WT=5;function Gy(n,e,t){const r=Math.max(e-WT,0);return mp(t-n(r),e-r)}const Gt={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1},Jf=.001;function jT({duration:n=Gt.duration,bounce:e=Gt.bounce,velocity:t=Gt.velocity,mass:r=Gt.mass}){let o,l,u=1-e;u=zi(Gt.minDamping,Gt.maxDamping,u),n=zi(Gt.minDuration,Gt.maxDuration,lr(n)),u<1?(o=h=>{const m=h*u,g=m*n,v=m-t,S=qd(h,u),M=Math.exp(-g);return Jf-v/S*M},l=h=>{const g=h*u*n,v=g*t+t,S=Math.pow(u,2)*Math.pow(h,2)*n,M=Math.exp(-g),E=qd(Math.pow(h,2),u);return(-o(h)+Jf>0?-1:1)*((v-S)*M)/E}):(o=h=>{const m=Math.exp(-h*n),g=(h-t)*n+1;return-Jf+m*g},l=h=>{const m=Math.exp(-h*n),g=(t-h)*(n*n);return m*g});const c=5/n,d=YT(o,l,c);if(n=ar(n),isNaN(d))return{stiffness:Gt.stiffness,damping:Gt.damping,duration:n};{const h=Math.pow(d,2)*r;return{stiffness:h,damping:u*2*Math.sqrt(r*h),duration:n}}}const XT=12;function YT(n,e,t){let r=t;for(let o=1;o<XT;o++)r=r-n(r)/e(r);return r}function qd(n,e){return n*Math.sqrt(1-e*e)}const qT=["duration","bounce"],$T=["stiffness","damping","mass"];function Nv(n,e){return e.some(t=>n[t]!==void 0)}function KT(n){let e={velocity:Gt.velocity,stiffness:Gt.stiffness,damping:Gt.damping,mass:Gt.mass,isResolvedFromDuration:!1,...n};if(!Nv(n,$T)&&Nv(n,qT))if(n.visualDuration){const t=n.visualDuration,r=2*Math.PI/(t*1.2),o=r*r,l=2*zi(.05,1,1-(n.bounce||0))*Math.sqrt(o);e={...e,mass:Gt.mass,stiffness:o,damping:l}}else{const t=jT(n);e={...e,...t,mass:Gt.mass},e.isResolvedFromDuration=!0}return e}function Wy(n=Gt.visualDuration,e=Gt.bounce){const t=typeof n!="object"?{visualDuration:n,keyframes:[0,1],bounce:e}:n;let{restSpeed:r,restDelta:o}=t;const l=t.keyframes[0],u=t.keyframes[t.keyframes.length-1],c={done:!1,value:l},{stiffness:d,damping:h,mass:m,duration:g,velocity:v,isResolvedFromDuration:S}=KT({...t,velocity:-lr(t.velocity||0)}),M=v||0,E=h/(2*Math.sqrt(d*m)),x=u-l,y=lr(Math.sqrt(d/m)),R=Math.abs(x)<5;r||(r=R?Gt.restSpeed.granular:Gt.restSpeed.default),o||(o=R?Gt.restDelta.granular:Gt.restDelta.default);let b;if(E<1){const k=qd(y,E);b=U=>{const N=Math.exp(-E*y*U);return u-N*((M+E*y*x)/k*Math.sin(k*U)+x*Math.cos(k*U))}}else if(E===1)b=k=>u-Math.exp(-y*k)*(x+(M+y*x)*k);else{const k=y*Math.sqrt(E*E-1);b=U=>{const N=Math.exp(-E*y*U),F=Math.min(k*U,300);return u-N*((M+E*y*x)*Math.sinh(F)+k*x*Math.cosh(F))/k}}const A={calculatedDuration:S&&g||null,next:k=>{const U=b(k);if(S)c.done=k>=g;else{let N=0;E<1&&(N=k===0?ar(M):Gy(b,k,U));const F=Math.abs(N)<=r,D=Math.abs(u-U)<=o;c.done=F&&D}return c.value=c.done?u:U,c},toString:()=>{const k=Math.min(uy(A),zd),U=cy(N=>A.next(k*N).value,k,30);return k+"ms "+U}};return A}function Fv({keyframes:n,velocity:e=0,power:t=.8,timeConstant:r=325,bounceDamping:o=10,bounceStiffness:l=500,modifyTarget:u,min:c,max:d,restDelta:h=.5,restSpeed:m}){const g=n[0],v={done:!1,value:g},S=F=>c!==void 0&&F<c||d!==void 0&&F>d,M=F=>c===void 0?d:d===void 0||Math.abs(c-F)<Math.abs(d-F)?c:d;let E=t*e;const x=g+E,y=u===void 0?x:u(x);y!==x&&(E=y-g);const R=F=>-E*Math.exp(-F/r),b=F=>y+R(F),A=F=>{const D=R(F),w=b(F);v.done=Math.abs(D)<=h,v.value=v.done?y:w};let k,U;const N=F=>{S(v.value)&&(k=F,U=Wy({keyframes:[v.value,M(v.value)],velocity:Gy(b,F,v.value),damping:o,stiffness:l,restDelta:h,restSpeed:m}))};return N(0),{calculatedDuration:null,next:F=>{let D=!1;return!U&&k===void 0&&(D=!0,A(F),N(F)),k!==void 0&&F>=k?U.next(F-k):(!D&&A(F),v)}}}const ZT=za(.42,0,1,1),QT=za(0,0,.58,1),jy=za(.42,0,.58,1),JT=n=>Array.isArray(n)&&typeof n[0]!="number",ew={linear:Cn,easeIn:ZT,easeInOut:jy,easeOut:QT,circIn:vp,circInOut:wy,circOut:Ty,backIn:gp,backInOut:My,backOut:Sy,anticipate:Ey},Ov=n=>{if(up(n)){H_(n.length===4);const[e,t,r,o]=n;return za(e,t,r,o)}else if(typeof n=="string")return ew[n];return n};function tw(n,e,t){const r=[],o=t||Hy,l=n.length-1;for(let u=0;u<l;u++){let c=o(n[u],n[u+1]);if(e){const d=Array.isArray(e)?e[u]||Cn:e;c=Va(d,c)}r.push(c)}return r}function Xy(n,e,{clamp:t=!0,ease:r,mixer:o}={}){const l=n.length;if(H_(l===e.length),l===1)return()=>e[0];if(l===2&&e[0]===e[1])return()=>e[1];const u=n[0]===n[1];n[0]>n[l-1]&&(n=[...n].reverse(),e=[...e].reverse());const c=tw(e,r,o),d=c.length,h=m=>{if(u&&m<n[0])return e[0];let g=0;if(d>1)for(;g<n.length-2&&!(m<n[g+1]);g++);const v=ws(n[g],n[g+1],m);return c[g](v)};return t?m=>h(zi(n[0],n[l-1],m)):h}function nw(n,e){const t=n[n.length-1];for(let r=1;r<=e;r++){const o=ws(0,e,r);n.push(Vt(t,1,o))}}function Yy(n){const e=[0];return nw(e,n.length-1),e}function iw(n,e){return n.map(t=>t*e)}function rw(n,e){return n.map(()=>e||jy).splice(0,n.length-1)}function ju({duration:n=300,keyframes:e,times:t,ease:r="easeInOut"}){const o=JT(r)?r.map(Ov):Ov(r),l={done:!1,value:e[0]},u=iw(t&&t.length===e.length?t:Yy(e),n),c=Xy(u,e,{ease:Array.isArray(o)?o:rw(e,o)});return{calculatedDuration:n,next:d=>(l.value=c(d),l.done=d>=n,l)}}const sw=n=>{const e=({timestamp:t})=>n(t);return{start:()=>wt.update(e,!0),stop:()=>Bi(e),now:()=>tn.isProcessing?tn.timestamp:ki.now()}},ow={decay:Fv,inertia:Fv,tween:ju,keyframes:ju,spring:Wy},aw=n=>n/100;class ic extends zy{constructor(e){super(e),this.holdTime=null,this.cancelTime=null,this.currentTime=0,this.playbackSpeed=1,this.pendingPlayState="running",this.startTime=null,this.state="idle",this.stop=()=>{if(this.resolver.cancel(),this.isStopped=!0,this.state==="idle")return;this.teardown();const{onStop:d}=this.options;d&&d()};const{name:t,motionValue:r,element:o,keyframes:l}=this.options,u=(o==null?void 0:o.KeyframeResolver)||Sp,c=(d,h)=>this.onKeyframesResolved(d,h);this.resolver=new u(l,c,t,r,o),this.resolver.scheduleResolve()}flatten(){super.flatten(),this._resolved&&Object.assign(this._resolved,this.initPlayback(this._resolved.keyframes))}initPlayback(e){const{type:t="keyframes",repeat:r=0,repeatDelay:o=0,repeatType:l,velocity:u=0}=this.options,c=lp(t)?t:ow[t]||ju;let d,h;c!==ju&&typeof e[0]!="number"&&(d=Va(aw,Hy(e[0],e[1])),e=[0,100]);const m=c({...this.options,keyframes:e});l==="mirror"&&(h=c({...this.options,keyframes:[...e].reverse(),velocity:-u})),m.calculatedDuration===null&&(m.calculatedDuration=uy(m));const{calculatedDuration:g}=m,v=g+o,S=v*(r+1)-o;return{generator:m,mirroredGenerator:h,mapPercentToKeyframes:d,calculatedDuration:g,resolvedDuration:v,totalDuration:S}}onPostResolved(){const{autoplay:e=!0}=this.options;this.play(),this.pendingPlayState==="paused"||!e?this.pause():this.state=this.pendingPlayState}tick(e,t=!1){const{resolved:r}=this;if(!r){const{keyframes:F}=this.options;return{done:!0,value:F[F.length-1]}}const{finalKeyframe:o,generator:l,mirroredGenerator:u,mapPercentToKeyframes:c,keyframes:d,calculatedDuration:h,totalDuration:m,resolvedDuration:g}=r;if(this.startTime===null)return l.next(0);const{delay:v,repeat:S,repeatType:M,repeatDelay:E,onUpdate:x}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,e):this.speed<0&&(this.startTime=Math.min(e-m/this.speed,this.startTime)),t?this.currentTime=e:this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=Math.round(e-this.startTime)*this.speed;const y=this.currentTime-v*(this.speed>=0?1:-1),R=this.speed>=0?y<0:y>m;this.currentTime=Math.max(y,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=m);let b=this.currentTime,A=l;if(S){const F=Math.min(this.currentTime,m)/g;let D=Math.floor(F),w=F%1;!w&&F>=1&&(w=1),w===1&&D--,D=Math.min(D,S+1),!!(D%2)&&(M==="reverse"?(w=1-w,E&&(w-=E/g)):M==="mirror"&&(A=u)),b=zi(0,1,w)*g}const k=R?{done:!1,value:d[0]}:A.next(b);c&&(k.value=c(k.value));let{done:U}=k;!R&&h!==null&&(U=this.speed>=0?this.currentTime>=m:this.currentTime<=0);const N=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&U);return N&&o!==void 0&&(k.value=nc(d,this.options,o)),x&&x(k.value),N&&this.finish(),k}get duration(){const{resolved:e}=this;return e?lr(e.calculatedDuration):0}get time(){return lr(this.currentTime)}set time(e){e=ar(e),this.currentTime=e,this.holdTime!==null||this.speed===0?this.holdTime=e:this.driver&&(this.startTime=this.driver.now()-e/this.speed)}get speed(){return this.playbackSpeed}set speed(e){const t=this.playbackSpeed!==e;this.playbackSpeed=e,t&&(this.time=lr(this.currentTime))}play(){if(this.resolver.isScheduled||this.resolver.resume(),!this._resolved){this.pendingPlayState="running";return}if(this.isStopped)return;const{driver:e=sw,onPlay:t,startTime:r}=this.options;this.driver||(this.driver=e(l=>this.tick(l))),t&&t();const o=this.driver.now();this.holdTime!==null?this.startTime=o-this.holdTime:this.startTime?this.state==="finished"&&(this.startTime=o):this.startTime=r??this.calcStartTime(),this.state==="finished"&&this.updateFinishedPromise(),this.cancelTime=this.startTime,this.holdTime=null,this.state="running",this.driver.start()}pause(){var e;if(!this._resolved){this.pendingPlayState="paused";return}this.state="paused",this.holdTime=(e=this.currentTime)!==null&&e!==void 0?e:0}complete(){this.state!=="running"&&this.play(),this.pendingPlayState=this.state="finished",this.holdTime=null}finish(){this.teardown(),this.state="finished";const{onComplete:e}=this.options;e&&e()}cancel(){this.cancelTime!==null&&this.tick(this.cancelTime),this.teardown(),this.updateFinishedPromise()}teardown(){this.state="idle",this.stopDriver(),this.resolveFinishedPromise(),this.updateFinishedPromise(),this.startTime=this.cancelTime=null,this.resolver.cancel()}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(e){return this.startTime=0,this.tick(e,!0)}}function lw(n){return new ic(n)}const uw=new Set(["opacity","clipPath","filter","transform"]);function cw(n,e,t,{delay:r=0,duration:o=300,repeat:l=0,repeatType:u="loop",ease:c="easeInOut",times:d}={}){const h={[e]:t};d&&(h.offset=d);const m=dy(c,o);return Array.isArray(m)&&(h.easing=m),n.animate(h,{delay:r,duration:o,easing:Array.isArray(m)?"linear":m,fill:"both",iterations:l+1,direction:u==="reverse"?"alternate":"normal"})}const fw=Yh(()=>Object.hasOwnProperty.call(Element.prototype,"animate")),Xu=10,dw=2e4;function hw(n){return lp(n.type)||n.type==="spring"||!fy(n.ease)}function pw(n,e){const t=new ic({...e,keyframes:n,repeat:0,delay:0,isGenerator:!0});let r={done:!1,value:n[0]};const o=[];let l=0;for(;!r.done&&l<dw;)r=t.sample(l),o.push(r.value),l+=Xu;return{times:void 0,keyframes:o,duration:l-Xu,ease:"linear"}}const qy={anticipate:Ey,backInOut:My,circInOut:wy};function mw(n){return n in qy}class kv extends zy{constructor(e){super(e);const{name:t,motionValue:r,element:o,keyframes:l}=this.options;this.resolver=new By(l,(u,c)=>this.onKeyframesResolved(u,c),t,r,o),this.resolver.scheduleResolve()}initPlayback(e,t){let{duration:r=300,times:o,ease:l,type:u,motionValue:c,name:d,startTime:h}=this.options;if(!c.owner||!c.owner.current)return!1;if(typeof l=="string"&&Gu()&&mw(l)&&(l=qy[l]),hw(this.options)){const{onComplete:g,onUpdate:v,motionValue:S,element:M,...E}=this.options,x=pw(e,E);e=x.keyframes,e.length===1&&(e[1]=e[0]),r=x.duration,o=x.times,l=x.ease,u="keyframes"}const m=cw(c.owner.current,d,e,{...this.options,duration:r,times:o,ease:l});return m.startTime=h??this.calcStartTime(),this.pendingTimeline?(Mv(m,this.pendingTimeline),this.pendingTimeline=void 0):m.onfinish=()=>{const{onComplete:g}=this.options;c.set(nc(e,this.options,t)),g&&g(),this.cancel(),this.resolveFinishedPromise()},{animation:m,duration:r,times:o,type:u,ease:l,keyframes:e}}get duration(){const{resolved:e}=this;if(!e)return 0;const{duration:t}=e;return lr(t)}get time(){const{resolved:e}=this;if(!e)return 0;const{animation:t}=e;return lr(t.currentTime||0)}set time(e){const{resolved:t}=this;if(!t)return;const{animation:r}=t;r.currentTime=ar(e)}get speed(){const{resolved:e}=this;if(!e)return 1;const{animation:t}=e;return t.playbackRate}set speed(e){const{resolved:t}=this;if(!t)return;const{animation:r}=t;r.playbackRate=e}get state(){const{resolved:e}=this;if(!e)return"idle";const{animation:t}=e;return t.playState}get startTime(){const{resolved:e}=this;if(!e)return null;const{animation:t}=e;return t.startTime}attachTimeline(e){if(!this._resolved)this.pendingTimeline=e;else{const{resolved:t}=this;if(!t)return Cn;const{animation:r}=t;Mv(r,e)}return Cn}play(){if(this.isStopped)return;const{resolved:e}=this;if(!e)return;const{animation:t}=e;t.playState==="finished"&&this.updateFinishedPromise(),t.play()}pause(){const{resolved:e}=this;if(!e)return;const{animation:t}=e;t.pause()}stop(){if(this.resolver.cancel(),this.isStopped=!0,this.state==="idle")return;this.resolveFinishedPromise(),this.updateFinishedPromise();const{resolved:e}=this;if(!e)return;const{animation:t,keyframes:r,duration:o,type:l,ease:u,times:c}=e;if(t.playState==="idle"||t.playState==="finished")return;if(this.time){const{motionValue:h,onUpdate:m,onComplete:g,element:v,...S}=this.options,M=new ic({...S,keyframes:r,duration:o,type:l,ease:u,times:c,isGenerator:!0}),E=ar(this.time);h.setWithVelocity(M.sample(E-Xu).value,M.sample(E).value,Xu)}const{onStop:d}=this.options;d&&d(),this.cancel()}complete(){const{resolved:e}=this;e&&e.animation.finish()}cancel(){const{resolved:e}=this;e&&e.animation.cancel()}static supports(e){const{motionValue:t,name:r,repeatDelay:o,repeatType:l,damping:u,type:c}=e;if(!t||!t.owner||!(t.owner.current instanceof HTMLElement))return!1;const{onUpdate:d,transformTemplate:h}=t.owner.getProps();return fw()&&r&&uw.has(r)&&!d&&!h&&!o&&l!=="mirror"&&u!==0&&c!=="inertia"}}const gw={type:"spring",stiffness:500,damping:25,restSpeed:10},vw=n=>({type:"spring",stiffness:550,damping:n===0?2*Math.sqrt(550):30,restSpeed:10}),_w={type:"keyframes",duration:.8},yw={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},xw=(n,{keyframes:e})=>e.length>2?_w:Rs.has(n)?n.startsWith("scale")?vw(e[1]):gw:yw;function Sw({when:n,delay:e,delayChildren:t,staggerChildren:r,staggerDirection:o,repeat:l,repeatType:u,repeatDelay:c,from:d,elapsed:h,...m}){return!!Object.keys(m).length}const Ep=(n,e,t,r={},o,l)=>u=>{const c=ap(r,n)||{},d=c.delay||r.delay||0;let{elapsed:h=0}=r;h=h-ar(d);let m={keyframes:Array.isArray(t)?t:[null,t],ease:"easeOut",velocity:e.getVelocity(),...c,delay:-h,onUpdate:v=>{e.set(v),c.onUpdate&&c.onUpdate(v)},onComplete:()=>{u(),c.onComplete&&c.onComplete()},name:n,motionValue:e,element:l?void 0:o};Sw(c)||(m={...m,...xw(n,m)}),m.duration&&(m.duration=ar(m.duration)),m.repeatDelay&&(m.repeatDelay=ar(m.repeatDelay)),m.from!==void 0&&(m.keyframes[0]=m.from);let g=!1;if((m.type===!1||m.duration===0&&!m.repeatDelay)&&(m.duration=0,m.delay===0&&(g=!0)),g&&!l&&e.get()!==void 0){const v=nc(m.keyframes,c);if(v!==void 0)return wt.update(()=>{m.onUpdate(v),m.onComplete()}),new HE([])}return!l&&kv.supports(m)?new kv(m):new ic(m)};function Mw({protectedKeys:n,needsAnimating:e},t){const r=n.hasOwnProperty(t)&&e[t]!==!0;return e[t]=!1,r}function $y(n,e,{delay:t=0,transitionOverride:r,type:o}={}){var l;let{transition:u=n.getDefaultTransition(),transitionEnd:c,...d}=e;r&&(u=r);const h=[],m=o&&n.animationState&&n.animationState.getState()[o];for(const g in d){const v=n.getValue(g,(l=n.latestValues[g])!==null&&l!==void 0?l:null),S=d[g];if(S===void 0||m&&Mw(m,g))continue;const M={delay:t,...ap(u||{},g)};let E=!1;if(window.MotionHandoffAnimation){const y=vy(n);if(y){const R=window.MotionHandoffAnimation(y,g,wt);R!==null&&(M.startTime=R,E=!0)}}Hd(n,g),v.start(Ep(g,v,S,n.shouldReduceMotion&&gy.has(g)?{type:!1}:M,n,E));const x=v.animation;x&&h.push(x)}return c&&Promise.all(h).then(()=>{wt.update(()=>{c&&tT(n,c)})}),h}function $d(n,e,t={}){var r;const o=tc(n,e,t.type==="exit"?(r=n.presenceContext)===null||r===void 0?void 0:r.custom:void 0);let{transition:l=n.getDefaultTransition()||{}}=o||{};t.transitionOverride&&(l=t.transitionOverride);const u=o?()=>Promise.all($y(n,o,t)):()=>Promise.resolve(),c=n.variantChildren&&n.variantChildren.size?(h=0)=>{const{delayChildren:m=0,staggerChildren:g,staggerDirection:v}=l;return Ew(n,e,m+h,g,v,t)}:()=>Promise.resolve(),{when:d}=l;if(d){const[h,m]=d==="beforeChildren"?[u,c]:[c,u];return h().then(()=>m())}else return Promise.all([u(),c(t.delay)])}function Ew(n,e,t=0,r=0,o=1,l){const u=[],c=(n.variantChildren.size-1)*r,d=o===1?(h=0)=>h*r:(h=0)=>c-h*r;return Array.from(n.variantChildren).sort(Tw).forEach((h,m)=>{h.notify("AnimationStart",e),u.push($d(h,e,{...l,delay:t+d(m)}).then(()=>h.notify("AnimationComplete",e)))}),Promise.all(u)}function Tw(n,e){return n.sortNodePosition(e)}function ww(n,e,t={}){n.notify("AnimationStart",e);let r;if(Array.isArray(e)){const o=e.map(l=>$d(n,l,t));r=Promise.all(o)}else if(typeof e=="string")r=$d(n,e,t);else{const o=typeof e=="function"?tc(n,e,t.custom):e;r=Promise.all($y(n,o,t))}return r.then(()=>{n.notify("AnimationComplete",e)})}const Aw=$h.length;function Ky(n){if(!n)return;if(!n.isControllingVariants){const t=n.parent?Ky(n.parent)||{}:{};return n.props.initial!==void 0&&(t.initial=n.props.initial),t}const e={};for(let t=0;t<Aw;t++){const r=$h[t],o=n.props[r];(La(o)||o===!1)&&(e[r]=o)}return e}const Cw=[...qh].reverse(),Rw=qh.length;function Pw(n){return e=>Promise.all(e.map(({animation:t,options:r})=>ww(n,t,r)))}function bw(n){let e=Pw(n),t=Bv(),r=!0;const o=d=>(h,m)=>{var g;const v=tc(n,m,d==="exit"?(g=n.presenceContext)===null||g===void 0?void 0:g.custom:void 0);if(v){const{transition:S,transitionEnd:M,...E}=v;h={...h,...E,...M}}return h};function l(d){e=d(n)}function u(d){const{props:h}=n,m=Ky(n.parent)||{},g=[],v=new Set;let S={},M=1/0;for(let x=0;x<Rw;x++){const y=Cw[x],R=t[y],b=h[y]!==void 0?h[y]:m[y],A=La(b),k=y===d?R.isActive:null;k===!1&&(M=x);let U=b===m[y]&&b!==h[y]&&A;if(U&&r&&n.manuallyAnimateOnMount&&(U=!1),R.protectedKeys={...S},!R.isActive&&k===null||!b&&!R.prevProp||Ju(b)||typeof b=="boolean")continue;const N=Dw(R.prevProp,b);let F=N||y===d&&R.isActive&&!U&&A||x>M&&A,D=!1;const w=Array.isArray(b)?b:[b];let B=w.reduce(o(y),{});k===!1&&(B={});const{prevResolvedValues:Q={}}=R,q={...Q,...B},ce=se=>{F=!0,v.has(se)&&(D=!0,v.delete(se)),R.needsAnimating[se]=!0;const V=n.getValue(se);V&&(V.liveStyle=!1)};for(const se in q){const V=B[se],le=Q[se];if(S.hasOwnProperty(se))continue;let oe=!1;Bd(V)&&Bd(le)?oe=!ay(V,le):oe=V!==le,oe?V!=null?ce(se):v.add(se):V!==void 0&&v.has(se)?ce(se):R.protectedKeys[se]=!0}R.prevProp=b,R.prevResolvedValues=B,R.isActive&&(S={...S,...B}),r&&n.blockInitialAnimation&&(F=!1),F&&(!(U&&N)||D)&&g.push(...w.map(se=>({animation:se,options:{type:y}})))}if(v.size){const x={};v.forEach(y=>{const R=n.getBaseTarget(y),b=n.getValue(y);b&&(b.liveStyle=!0),x[y]=R??null}),g.push({animation:x})}let E=!!g.length;return r&&(h.initial===!1||h.initial===h.animate)&&!n.manuallyAnimateOnMount&&(E=!1),r=!1,E?e(g):Promise.resolve()}function c(d,h){var m;if(t[d].isActive===h)return Promise.resolve();(m=n.variantChildren)===null||m===void 0||m.forEach(v=>{var S;return(S=v.animationState)===null||S===void 0?void 0:S.setActive(d,h)}),t[d].isActive=h;const g=u(d);for(const v in t)t[v].protectedKeys={};return g}return{animateChanges:u,setActive:c,setAnimateFunction:l,getState:()=>t,reset:()=>{t=Bv(),r=!0}}}function Dw(n,e){return typeof e=="string"?e!==n:Array.isArray(e)?!ay(e,n):!1}function ls(n=!1){return{isActive:n,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function Bv(){return{animate:ls(!0),whileInView:ls(),whileHover:ls(),whileTap:ls(),whileDrag:ls(),whileFocus:ls(),exit:ls()}}class Yr{constructor(e){this.isMounted=!1,this.node=e}update(){}}class Lw extends Yr{constructor(e){super(e),e.animationState||(e.animationState=bw(e))}updateAnimationControlsSubscription(){const{animate:e}=this.node.getProps();Ju(e)&&(this.unmountControls=e.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:e}=this.node.getProps(),{animate:t}=this.node.prevProps||{};e!==t&&this.updateAnimationControlsSubscription()}unmount(){var e;this.node.animationState.reset(),(e=this.unmountControls)===null||e===void 0||e.call(this)}}let Iw=0;class Uw extends Yr{constructor(){super(...arguments),this.id=Iw++}update(){if(!this.node.presenceContext)return;const{isPresent:e,onExitComplete:t}=this.node.presenceContext,{isPresent:r}=this.node.prevPresenceContext||{};if(!this.node.animationState||e===r)return;const o=this.node.animationState.setActive("exit",!e);t&&!e&&o.then(()=>t(this.id))}mount(){const{register:e}=this.node.presenceContext||{};e&&(this.unmount=e(this.id))}unmount(){}}const Nw={animation:{Feature:Lw},exit:{Feature:Uw}};function Na(n,e,t,r={passive:!0}){return n.addEventListener(e,t,r),()=>n.removeEventListener(e,t)}function Ha(n){return{point:{x:n.pageX,y:n.pageY}}}const Fw=n=>e=>fp(e)&&n(e,Ha(e));function Ra(n,e,t,r){return Na(n,e,Fw(t),r)}const zv=(n,e)=>Math.abs(n-e);function Ow(n,e){const t=zv(n.x,e.x),r=zv(n.y,e.y);return Math.sqrt(t**2+r**2)}class Zy{constructor(e,t,{transformPagePoint:r,contextWindow:o,dragSnapToOrigin:l=!1}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const g=td(this.lastMoveEventInfo,this.history),v=this.startEvent!==null,S=Ow(g.offset,{x:0,y:0})>=3;if(!v&&!S)return;const{point:M}=g,{timestamp:E}=tn;this.history.push({...M,timestamp:E});const{onStart:x,onMove:y}=this.handlers;v||(x&&x(this.lastMoveEvent,g),this.startEvent=this.lastMoveEvent),y&&y(this.lastMoveEvent,g)},this.handlePointerMove=(g,v)=>{this.lastMoveEvent=g,this.lastMoveEventInfo=ed(v,this.transformPagePoint),wt.update(this.updatePoint,!0)},this.handlePointerUp=(g,v)=>{this.end();const{onEnd:S,onSessionEnd:M,resumeAnimation:E}=this.handlers;if(this.dragSnapToOrigin&&E&&E(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const x=td(g.type==="pointercancel"?this.lastMoveEventInfo:ed(v,this.transformPagePoint),this.history);this.startEvent&&S&&S(g,x),M&&M(g,x)},!fp(e))return;this.dragSnapToOrigin=l,this.handlers=t,this.transformPagePoint=r,this.contextWindow=o||window;const u=Ha(e),c=ed(u,this.transformPagePoint),{point:d}=c,{timestamp:h}=tn;this.history=[{...d,timestamp:h}];const{onSessionStart:m}=t;m&&m(e,td(c,this.history)),this.removeListeners=Va(Ra(this.contextWindow,"pointermove",this.handlePointerMove),Ra(this.contextWindow,"pointerup",this.handlePointerUp),Ra(this.contextWindow,"pointercancel",this.handlePointerUp))}updateHandlers(e){this.handlers=e}end(){this.removeListeners&&this.removeListeners(),Bi(this.updatePoint)}}function ed(n,e){return e?{point:e(n.point)}:n}function Vv(n,e){return{x:n.x-e.x,y:n.y-e.y}}function td({point:n},e){return{point:n,delta:Vv(n,Qy(e)),offset:Vv(n,kw(e)),velocity:Bw(e,.1)}}function kw(n){return n[0]}function Qy(n){return n[n.length-1]}function Bw(n,e){if(n.length<2)return{x:0,y:0};let t=n.length-1,r=null;const o=Qy(n);for(;t>=0&&(r=n[t],!(o.timestamp-r.timestamp>ar(e)));)t--;if(!r)return{x:0,y:0};const l=lr(o.timestamp-r.timestamp);if(l===0)return{x:0,y:0};const u={x:(o.x-r.x)/l,y:(o.y-r.y)/l};return u.x===1/0&&(u.x=0),u.y===1/0&&(u.y=0),u}const Jy=1e-4,zw=1-Jy,Vw=1+Jy,ex=.01,Hw=0-ex,Gw=0+ex;function qn(n){return n.max-n.min}function Ww(n,e,t){return Math.abs(n-e)<=t}function Hv(n,e,t,r=.5){n.origin=r,n.originPoint=Vt(e.min,e.max,n.origin),n.scale=qn(t)/qn(e),n.translate=Vt(t.min,t.max,n.origin)-n.originPoint,(n.scale>=zw&&n.scale<=Vw||isNaN(n.scale))&&(n.scale=1),(n.translate>=Hw&&n.translate<=Gw||isNaN(n.translate))&&(n.translate=0)}function Pa(n,e,t,r){Hv(n.x,e.x,t.x,r?r.originX:void 0),Hv(n.y,e.y,t.y,r?r.originY:void 0)}function Gv(n,e,t){n.min=t.min+e.min,n.max=n.min+qn(e)}function jw(n,e,t){Gv(n.x,e.x,t.x),Gv(n.y,e.y,t.y)}function Wv(n,e,t){n.min=e.min-t.min,n.max=n.min+qn(e)}function ba(n,e,t){Wv(n.x,e.x,t.x),Wv(n.y,e.y,t.y)}function Xw(n,{min:e,max:t},r){return e!==void 0&&n<e?n=r?Vt(e,n,r.min):Math.max(n,e):t!==void 0&&n>t&&(n=r?Vt(t,n,r.max):Math.min(n,t)),n}function jv(n,e,t){return{min:e!==void 0?n.min+e:void 0,max:t!==void 0?n.max+t-(n.max-n.min):void 0}}function Yw(n,{top:e,left:t,bottom:r,right:o}){return{x:jv(n.x,t,o),y:jv(n.y,e,r)}}function Xv(n,e){let t=e.min-n.min,r=e.max-n.max;return e.max-e.min<n.max-n.min&&([t,r]=[r,t]),{min:t,max:r}}function qw(n,e){return{x:Xv(n.x,e.x),y:Xv(n.y,e.y)}}function $w(n,e){let t=.5;const r=qn(n),o=qn(e);return o>r?t=ws(e.min,e.max-r,n.min):r>o&&(t=ws(n.min,n.max-o,e.min)),zi(0,1,t)}function Kw(n,e){const t={};return e.min!==void 0&&(t.min=e.min-n.min),e.max!==void 0&&(t.max=e.max-n.min),t}const Kd=.35;function Zw(n=Kd){return n===!1?n=0:n===!0&&(n=Kd),{x:Yv(n,"left","right"),y:Yv(n,"top","bottom")}}function Yv(n,e,t){return{min:qv(n,e),max:qv(n,t)}}function qv(n,e){return typeof n=="number"?n:n[e]||0}const $v=()=>({translate:0,scale:1,origin:0,originPoint:0}),go=()=>({x:$v(),y:$v()}),Kv=()=>({min:0,max:0}),jt=()=>({x:Kv(),y:Kv()});function si(n){return[n("x"),n("y")]}function tx({top:n,left:e,right:t,bottom:r}){return{x:{min:e,max:t},y:{min:n,max:r}}}function Qw({x:n,y:e}){return{top:e.min,right:n.max,bottom:e.max,left:n.min}}function Jw(n,e){if(!e)return n;const t=e({x:n.left,y:n.top}),r=e({x:n.right,y:n.bottom});return{top:t.y,left:t.x,bottom:r.y,right:r.x}}function nd(n){return n===void 0||n===1}function Zd({scale:n,scaleX:e,scaleY:t}){return!nd(n)||!nd(e)||!nd(t)}function ms(n){return Zd(n)||nx(n)||n.z||n.rotate||n.rotateX||n.rotateY||n.skewX||n.skewY}function nx(n){return Zv(n.x)||Zv(n.y)}function Zv(n){return n&&n!=="0%"}function Yu(n,e,t){const r=n-t,o=e*r;return t+o}function Qv(n,e,t,r,o){return o!==void 0&&(n=Yu(n,o,r)),Yu(n,t,r)+e}function Qd(n,e=0,t=1,r,o){n.min=Qv(n.min,e,t,r,o),n.max=Qv(n.max,e,t,r,o)}function ix(n,{x:e,y:t}){Qd(n.x,e.translate,e.scale,e.originPoint),Qd(n.y,t.translate,t.scale,t.originPoint)}const Jv=.999999999999,e0=1.0000000000001;function e1(n,e,t,r=!1){const o=t.length;if(!o)return;e.x=e.y=1;let l,u;for(let c=0;c<o;c++){l=t[c],u=l.projectionDelta;const{visualElement:d}=l.options;d&&d.props.style&&d.props.style.display==="contents"||(r&&l.options.layoutScroll&&l.scroll&&l!==l.root&&_o(n,{x:-l.scroll.offset.x,y:-l.scroll.offset.y}),u&&(e.x*=u.x.scale,e.y*=u.y.scale,ix(n,u)),r&&ms(l.latestValues)&&_o(n,l.latestValues))}e.x<e0&&e.x>Jv&&(e.x=1),e.y<e0&&e.y>Jv&&(e.y=1)}function vo(n,e){n.min=n.min+e,n.max=n.max+e}function t0(n,e,t,r,o=.5){const l=Vt(n.min,n.max,o);Qd(n,e,t,l,r)}function _o(n,e){t0(n.x,e.x,e.scaleX,e.scale,e.originX),t0(n.y,e.y,e.scaleY,e.scale,e.originY)}function rx(n,e){return tx(Jw(n.getBoundingClientRect(),e))}function t1(n,e,t){const r=rx(n,t),{scroll:o}=e;return o&&(vo(r.x,o.offset.x),vo(r.y,o.offset.y)),r}const sx=({current:n})=>n?n.ownerDocument.defaultView:null,n1=new WeakMap;class i1{constructor(e){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=jt(),this.visualElement=e}start(e,{snapToCursor:t=!1}={}){const{presenceContext:r}=this.visualElement;if(r&&r.isPresent===!1)return;const o=m=>{const{dragSnapToOrigin:g}=this.getProps();g?this.pauseAnimation():this.stopAnimation(),t&&this.snapToCursor(Ha(m).point)},l=(m,g)=>{const{drag:v,dragPropagation:S,onDragStart:M}=this.getProps();if(v&&!S&&(this.openDragLock&&this.openDragLock(),this.openDragLock=KE(v),!this.openDragLock))return;this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),si(x=>{let y=this.getAxisMotionValue(x).get()||0;if(Oi.test(y)){const{projection:R}=this.visualElement;if(R&&R.layout){const b=R.layout.layoutBox[x];b&&(y=qn(b)*(parseFloat(y)/100))}}this.originPoint[x]=y}),M&&wt.postRender(()=>M(m,g)),Hd(this.visualElement,"transform");const{animationState:E}=this.visualElement;E&&E.setActive("whileDrag",!0)},u=(m,g)=>{const{dragPropagation:v,dragDirectionLock:S,onDirectionLock:M,onDrag:E}=this.getProps();if(!v&&!this.openDragLock)return;const{offset:x}=g;if(S&&this.currentDirection===null){this.currentDirection=r1(x),this.currentDirection!==null&&M&&M(this.currentDirection);return}this.updateAxis("x",g.point,x),this.updateAxis("y",g.point,x),this.visualElement.render(),E&&E(m,g)},c=(m,g)=>this.stop(m,g),d=()=>si(m=>{var g;return this.getAnimationState(m)==="paused"&&((g=this.getAxisMotionValue(m).animation)===null||g===void 0?void 0:g.play())}),{dragSnapToOrigin:h}=this.getProps();this.panSession=new Zy(e,{onSessionStart:o,onStart:l,onMove:u,onSessionEnd:c,resumeAnimation:d},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:h,contextWindow:sx(this.visualElement)})}stop(e,t){const r=this.isDragging;if(this.cancel(),!r)return;const{velocity:o}=t;this.startAnimation(o);const{onDragEnd:l}=this.getProps();l&&wt.postRender(()=>l(e,t))}cancel(){this.isDragging=!1;const{projection:e,animationState:t}=this.visualElement;e&&(e.isAnimationBlocked=!1),this.panSession&&this.panSession.end(),this.panSession=void 0;const{dragPropagation:r}=this.getProps();!r&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),t&&t.setActive("whileDrag",!1)}updateAxis(e,t,r){const{drag:o}=this.getProps();if(!r||!ru(e,o,this.currentDirection))return;const l=this.getAxisMotionValue(e);let u=this.originPoint[e]+r[e];this.constraints&&this.constraints[e]&&(u=Xw(u,this.constraints[e],this.elastic[e])),l.set(u)}resolveConstraints(){var e;const{dragConstraints:t,dragElastic:r}=this.getProps(),o=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):(e=this.visualElement.projection)===null||e===void 0?void 0:e.layout,l=this.constraints;t&&po(t)?this.constraints||(this.constraints=this.resolveRefConstraints()):t&&o?this.constraints=Yw(o.layoutBox,t):this.constraints=!1,this.elastic=Zw(r),l!==this.constraints&&o&&this.constraints&&!this.hasMutatedConstraints&&si(u=>{this.constraints!==!1&&this.getAxisMotionValue(u)&&(this.constraints[u]=Kw(o.layoutBox[u],this.constraints[u]))})}resolveRefConstraints(){const{dragConstraints:e,onMeasureDragConstraints:t}=this.getProps();if(!e||!po(e))return!1;const r=e.current,{projection:o}=this.visualElement;if(!o||!o.layout)return!1;const l=t1(r,o.root,this.visualElement.getTransformPagePoint());let u=qw(o.layout.layoutBox,l);if(t){const c=t(Qw(u));this.hasMutatedConstraints=!!c,c&&(u=tx(c))}return u}startAnimation(e){const{drag:t,dragMomentum:r,dragElastic:o,dragTransition:l,dragSnapToOrigin:u,onDragTransitionEnd:c}=this.getProps(),d=this.constraints||{},h=si(m=>{if(!ru(m,t,this.currentDirection))return;let g=d&&d[m]||{};u&&(g={min:0,max:0});const v=o?200:1e6,S=o?40:1e7,M={type:"inertia",velocity:r?e[m]:0,bounceStiffness:v,bounceDamping:S,timeConstant:750,restDelta:1,restSpeed:10,...l,...g};return this.startAxisValueAnimation(m,M)});return Promise.all(h).then(c)}startAxisValueAnimation(e,t){const r=this.getAxisMotionValue(e);return Hd(this.visualElement,e),r.start(Ep(e,r,0,t,this.visualElement,!1))}stopAnimation(){si(e=>this.getAxisMotionValue(e).stop())}pauseAnimation(){si(e=>{var t;return(t=this.getAxisMotionValue(e).animation)===null||t===void 0?void 0:t.pause()})}getAnimationState(e){var t;return(t=this.getAxisMotionValue(e).animation)===null||t===void 0?void 0:t.state}getAxisMotionValue(e){const t=`_drag${e.toUpperCase()}`,r=this.visualElement.getProps(),o=r[t];return o||this.visualElement.getValue(e,(r.initial?r.initial[e]:void 0)||0)}snapToCursor(e){si(t=>{const{drag:r}=this.getProps();if(!ru(t,r,this.currentDirection))return;const{projection:o}=this.visualElement,l=this.getAxisMotionValue(t);if(o&&o.layout){const{min:u,max:c}=o.layout.layoutBox[t];l.set(e[t]-Vt(u,c,.5))}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:e,dragConstraints:t}=this.getProps(),{projection:r}=this.visualElement;if(!po(t)||!r||!this.constraints)return;this.stopAnimation();const o={x:0,y:0};si(u=>{const c=this.getAxisMotionValue(u);if(c&&this.constraints!==!1){const d=c.get();o[u]=$w({min:d,max:d},this.constraints[u])}});const{transformTemplate:l}=this.visualElement.getProps();this.visualElement.current.style.transform=l?l({},""):"none",r.root&&r.root.updateScroll(),r.updateLayout(),this.resolveConstraints(),si(u=>{if(!ru(u,e,null))return;const c=this.getAxisMotionValue(u),{min:d,max:h}=this.constraints[u];c.set(Vt(d,h,o[u]))})}addListeners(){if(!this.visualElement.current)return;n1.set(this.visualElement,this);const e=this.visualElement.current,t=Ra(e,"pointerdown",d=>{const{drag:h,dragListener:m=!0}=this.getProps();h&&m&&this.start(d)}),r=()=>{const{dragConstraints:d}=this.getProps();po(d)&&d.current&&(this.constraints=this.resolveRefConstraints())},{projection:o}=this.visualElement,l=o.addEventListener("measure",r);o&&!o.layout&&(o.root&&o.root.updateScroll(),o.updateLayout()),wt.read(r);const u=Na(window,"resize",()=>this.scalePositionWithinConstraints()),c=o.addEventListener("didUpdate",(({delta:d,hasLayoutChanged:h})=>{this.isDragging&&h&&(si(m=>{const g=this.getAxisMotionValue(m);g&&(this.originPoint[m]+=d[m].translate,g.set(g.get()+d[m].translate))}),this.visualElement.render())}));return()=>{u(),t(),l(),c&&c()}}getProps(){const e=this.visualElement.getProps(),{drag:t=!1,dragDirectionLock:r=!1,dragPropagation:o=!1,dragConstraints:l=!1,dragElastic:u=Kd,dragMomentum:c=!0}=e;return{...e,drag:t,dragDirectionLock:r,dragPropagation:o,dragConstraints:l,dragElastic:u,dragMomentum:c}}}function ru(n,e,t){return(e===!0||e===n)&&(t===null||t===n)}function r1(n,e=10){let t=null;return Math.abs(n.y)>e?t="y":Math.abs(n.x)>e&&(t="x"),t}class s1 extends Yr{constructor(e){super(e),this.removeGroupControls=Cn,this.removeListeners=Cn,this.controls=new i1(e)}mount(){const{dragControls:e}=this.node.getProps();e&&(this.removeGroupControls=e.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||Cn}unmount(){this.removeGroupControls(),this.removeListeners()}}const n0=n=>(e,t)=>{n&&wt.postRender(()=>n(e,t))};class o1 extends Yr{constructor(){super(...arguments),this.removePointerDownListener=Cn}onPointerDown(e){this.session=new Zy(e,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:sx(this.node)})}createPanHandlers(){const{onPanSessionStart:e,onPanStart:t,onPan:r,onPanEnd:o}=this.node.getProps();return{onSessionStart:n0(e),onStart:n0(t),onMove:r,onEnd:(l,u)=>{delete this.session,o&&wt.postRender(()=>o(l,u))}}}mount(){this.removePointerDownListener=Ra(this.node.current,"pointerdown",e=>this.onPointerDown(e))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}const Lu={hasAnimatedSinceResize:!0,hasEverUpdated:!1};function i0(n,e){return e.max===e.min?0:n/(e.max-e.min)*100}const pa={correct:(n,e)=>{if(!e.target)return n;if(typeof n=="string")if(et.test(n))n=parseFloat(n);else return n;const t=i0(n,e.target.x),r=i0(n,e.target.y);return`${t}% ${r}%`}},a1={correct:(n,{treeScale:e,projectionDelta:t})=>{const r=n,o=Wr.parse(n);if(o.length>5)return r;const l=Wr.createTransformer(n),u=typeof o[0]!="number"?1:0,c=t.x.scale*e.x,d=t.y.scale*e.y;o[0+u]/=c,o[1+u]/=d;const h=Vt(c,d,.5);return typeof o[2+u]=="number"&&(o[2+u]/=h),typeof o[3+u]=="number"&&(o[3+u]/=h),l(o)}};class l1 extends Ae.Component{componentDidMount(){const{visualElement:e,layoutGroup:t,switchLayoutGroup:r,layoutId:o}=this.props,{projection:l}=e;DE(u1),l&&(t.group&&t.group.add(l),r&&r.register&&o&&r.register(l),l.root.didUpdate(),l.addEventListener("animationComplete",()=>{this.safeToRemove()}),l.setOptions({...l.options,onExitComplete:()=>this.safeToRemove()})),Lu.hasEverUpdated=!0}getSnapshotBeforeUpdate(e){const{layoutDependency:t,visualElement:r,drag:o,isPresent:l}=this.props,u=r.projection;return u&&(u.isPresent=l,o||e.layoutDependency!==t||t===void 0?u.willUpdate():this.safeToRemove(),e.isPresent!==l&&(l?u.promote():u.relegate()||wt.postRender(()=>{const c=u.getStack();(!c||!c.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{projection:e}=this.props.visualElement;e&&(e.root.didUpdate(),Zh.postRender(()=>{!e.currentAnimation&&e.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:e,layoutGroup:t,switchLayoutGroup:r}=this.props,{projection:o}=e;o&&(o.scheduleCheckAfterUnmount(),t&&t.group&&t.group.remove(o),r&&r.deregister&&r.deregister(o))}safeToRemove(){const{safeToRemove:e}=this.props;e&&e()}render(){return null}}function ox(n){const[e,t]=V_(),r=Ae.useContext(jh);return re.jsx(l1,{...n,layoutGroup:r,switchLayoutGroup:Ae.useContext(q_),isPresent:e,safeToRemove:t})}const u1={borderRadius:{...pa,applyTo:["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"]},borderTopLeftRadius:pa,borderTopRightRadius:pa,borderBottomLeftRadius:pa,borderBottomRightRadius:pa,boxShadow:a1};function c1(n,e,t){const r=un(n)?n:Ui(n);return r.start(Ep("",r,e,t)),r.animation}function f1(n){return n instanceof SVGElement&&n.tagName!=="svg"}const d1=(n,e)=>n.depth-e.depth;class h1{constructor(){this.children=[],this.isDirty=!1}add(e){dp(this.children,e),this.isDirty=!0}remove(e){hp(this.children,e),this.isDirty=!0}forEach(e){this.isDirty&&this.children.sort(d1),this.isDirty=!1,this.children.forEach(e)}}function p1(n,e){const t=ki.now(),r=({timestamp:o})=>{const l=o-t;l>=e&&(Bi(r),n(l-e))};return wt.read(r,!0),()=>Bi(r)}const ax=["TopLeft","TopRight","BottomLeft","BottomRight"],m1=ax.length,r0=n=>typeof n=="string"?parseFloat(n):n,s0=n=>typeof n=="number"||et.test(n);function g1(n,e,t,r,o,l){o?(n.opacity=Vt(0,t.opacity!==void 0?t.opacity:1,v1(r)),n.opacityExit=Vt(e.opacity!==void 0?e.opacity:1,0,_1(r))):l&&(n.opacity=Vt(e.opacity!==void 0?e.opacity:1,t.opacity!==void 0?t.opacity:1,r));for(let u=0;u<m1;u++){const c=`border${ax[u]}Radius`;let d=o0(e,c),h=o0(t,c);if(d===void 0&&h===void 0)continue;d||(d=0),h||(h=0),d===0||h===0||s0(d)===s0(h)?(n[c]=Math.max(Vt(r0(d),r0(h),r),0),(Oi.test(h)||Oi.test(d))&&(n[c]+="%")):n[c]=h}(e.rotate||t.rotate)&&(n.rotate=Vt(e.rotate||0,t.rotate||0,r))}function o0(n,e){return n[e]!==void 0?n[e]:n.borderRadius}const v1=lx(0,.5,Ty),_1=lx(.5,.95,Cn);function lx(n,e,t){return r=>r<n?0:r>e?1:t(ws(n,e,r))}function a0(n,e){n.min=e.min,n.max=e.max}function ii(n,e){a0(n.x,e.x),a0(n.y,e.y)}function l0(n,e){n.translate=e.translate,n.scale=e.scale,n.originPoint=e.originPoint,n.origin=e.origin}function u0(n,e,t,r,o){return n-=e,n=Yu(n,1/t,r),o!==void 0&&(n=Yu(n,1/o,r)),n}function y1(n,e=0,t=1,r=.5,o,l=n,u=n){if(Oi.test(e)&&(e=parseFloat(e),e=Vt(u.min,u.max,e/100)-u.min),typeof e!="number")return;let c=Vt(l.min,l.max,r);n===l&&(c-=e),n.min=u0(n.min,e,t,c,o),n.max=u0(n.max,e,t,c,o)}function c0(n,e,[t,r,o],l,u){y1(n,e[t],e[r],e[o],e.scale,l,u)}const x1=["x","scaleX","originX"],S1=["y","scaleY","originY"];function f0(n,e,t,r){c0(n.x,e,x1,t?t.x:void 0,r?r.x:void 0),c0(n.y,e,S1,t?t.y:void 0,r?r.y:void 0)}function d0(n){return n.translate===0&&n.scale===1}function ux(n){return d0(n.x)&&d0(n.y)}function h0(n,e){return n.min===e.min&&n.max===e.max}function M1(n,e){return h0(n.x,e.x)&&h0(n.y,e.y)}function p0(n,e){return Math.round(n.min)===Math.round(e.min)&&Math.round(n.max)===Math.round(e.max)}function cx(n,e){return p0(n.x,e.x)&&p0(n.y,e.y)}function m0(n){return qn(n.x)/qn(n.y)}function g0(n,e){return n.translate===e.translate&&n.scale===e.scale&&n.originPoint===e.originPoint}class E1{constructor(){this.members=[]}add(e){dp(this.members,e),e.scheduleRender()}remove(e){if(hp(this.members,e),e===this.prevLead&&(this.prevLead=void 0),e===this.lead){const t=this.members[this.members.length-1];t&&this.promote(t)}}relegate(e){const t=this.members.findIndex(o=>e===o);if(t===0)return!1;let r;for(let o=t;o>=0;o--){const l=this.members[o];if(l.isPresent!==!1){r=l;break}}return r?(this.promote(r),!0):!1}promote(e,t){const r=this.lead;if(e!==r&&(this.prevLead=r,this.lead=e,e.show(),r)){r.instance&&r.scheduleRender(),e.scheduleRender(),e.resumeFrom=r,t&&(e.resumeFrom.preserveOpacity=!0),r.snapshot&&(e.snapshot=r.snapshot,e.snapshot.latestValues=r.animationValues||r.latestValues),e.root&&e.root.isUpdating&&(e.isLayoutDirty=!0);const{crossfade:o}=e.options;o===!1&&r.hide()}}exitAnimationComplete(){this.members.forEach(e=>{const{options:t,resumingFrom:r}=e;t.onExitComplete&&t.onExitComplete(),r&&r.options.onExitComplete&&r.options.onExitComplete()})}scheduleRender(){this.members.forEach(e=>{e.instance&&e.scheduleRender(!1)})}removeLeadSnapshot(){this.lead&&this.lead.snapshot&&(this.lead.snapshot=void 0)}}function T1(n,e,t){let r="";const o=n.x.translate/e.x,l=n.y.translate/e.y,u=(t==null?void 0:t.z)||0;if((o||l||u)&&(r=`translate3d(${o}px, ${l}px, ${u}px) `),(e.x!==1||e.y!==1)&&(r+=`scale(${1/e.x}, ${1/e.y}) `),t){const{transformPerspective:h,rotate:m,rotateX:g,rotateY:v,skewX:S,skewY:M}=t;h&&(r=`perspective(${h}px) ${r}`),m&&(r+=`rotate(${m}deg) `),g&&(r+=`rotateX(${g}deg) `),v&&(r+=`rotateY(${v}deg) `),S&&(r+=`skewX(${S}deg) `),M&&(r+=`skewY(${M}deg) `)}const c=n.x.scale*e.x,d=n.y.scale*e.y;return(c!==1||d!==1)&&(r+=`scale(${c}, ${d})`),r||"none"}const gs={type:"projectionFrame",totalNodes:0,resolvedTargetDeltas:0,recalculatedProjection:0},Ea=typeof window<"u"&&window.MotionDebug!==void 0,id=["","X","Y","Z"],w1={visibility:"hidden"},v0=1e3;let A1=0;function rd(n,e,t,r){const{latestValues:o}=e;o[n]&&(t[n]=o[n],e.setStaticValue(n,0),r&&(r[n]=0))}function fx(n){if(n.hasCheckedOptimisedAppear=!0,n.root===n)return;const{visualElement:e}=n.options;if(!e)return;const t=vy(e);if(window.MotionHasOptimisedAnimation(t,"transform")){const{layout:o,layoutId:l}=n.options;window.MotionCancelOptimisedAnimation(t,"transform",wt,!(o||l))}const{parent:r}=n;r&&!r.hasCheckedOptimisedAppear&&fx(r)}function dx({attachResizeListener:n,defaultParent:e,measureScroll:t,checkIsScrollRoot:r,resetTransform:o}){return class{constructor(u={},c=e==null?void 0:e()){this.id=A1++,this.animationId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,Ea&&(gs.totalNodes=gs.resolvedTargetDeltas=gs.recalculatedProjection=0),this.nodes.forEach(P1),this.nodes.forEach(U1),this.nodes.forEach(N1),this.nodes.forEach(b1),Ea&&window.MotionDebug.record(gs)},this.resolvedRelativeTargetAt=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=u,this.root=c?c.root||c:this,this.path=c?[...c.path,c]:[],this.parent=c,this.depth=c?c.depth+1:0;for(let d=0;d<this.path.length;d++)this.path[d].shouldResetTransform=!0;this.root===this&&(this.nodes=new h1)}addEventListener(u,c){return this.eventHandlers.has(u)||this.eventHandlers.set(u,new pp),this.eventHandlers.get(u).add(c)}notifyListeners(u,...c){const d=this.eventHandlers.get(u);d&&d.notify(...c)}hasListeners(u){return this.eventHandlers.has(u)}mount(u,c=this.root.hasTreeAnimated){if(this.instance)return;this.isSVG=f1(u),this.instance=u;const{layoutId:d,layout:h,visualElement:m}=this.options;if(m&&!m.current&&m.mount(u),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),c&&(h||d)&&(this.isLayoutDirty=!0),n){let g;const v=()=>this.root.updateBlockedByResize=!1;n(u,()=>{this.root.updateBlockedByResize=!0,g&&g(),g=p1(v,250),Lu.hasAnimatedSinceResize&&(Lu.hasAnimatedSinceResize=!1,this.nodes.forEach(y0))})}d&&this.root.registerSharedNode(d,this),this.options.animate!==!1&&m&&(d||h)&&this.addEventListener("didUpdate",({delta:g,hasLayoutChanged:v,hasRelativeTargetChanged:S,layout:M})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const E=this.options.transition||m.getDefaultTransition()||z1,{onLayoutAnimationStart:x,onLayoutAnimationComplete:y}=m.getProps(),R=!this.targetLayout||!cx(this.targetLayout,M)||S,b=!v&&S;if(this.options.layoutRoot||this.resumeFrom&&this.resumeFrom.instance||b||v&&(R||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0),this.setAnimationOrigin(g,b);const A={...ap(E,"layout"),onPlay:x,onComplete:y};(m.shouldReduceMotion||this.options.layoutRoot)&&(A.delay=0,A.type=!1),this.startAnimation(A)}else v||y0(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=M})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const u=this.getStack();u&&u.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,Bi(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(F1),this.animationId++)}getTransformTemplate(){const{visualElement:u}=this.options;return u&&u.getProps().transformTemplate}willUpdate(u=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&fx(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let m=0;m<this.path.length;m++){const g=this.path[m];g.shouldResetTransform=!0,g.updateScroll("snapshot"),g.options.layoutRoot&&g.willUpdate(!1)}const{layoutId:c,layout:d}=this.options;if(c===void 0&&!d)return;const h=this.getTransformTemplate();this.prevTransformTemplateValue=h?h(this.latestValues,""):void 0,this.updateSnapshot(),u&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){this.unblockUpdate(),this.clearAllSnapshots(),this.nodes.forEach(_0);return}this.isUpdating||this.nodes.forEach(L1),this.isUpdating=!1,this.nodes.forEach(I1),this.nodes.forEach(C1),this.nodes.forEach(R1),this.clearAllSnapshots();const c=ki.now();tn.delta=zi(0,1e3/60,c-tn.timestamp),tn.timestamp=c,tn.isProcessing=!0,qf.update.process(tn),qf.preRender.process(tn),qf.render.process(tn),tn.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,Zh.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(D1),this.sharedNodes.forEach(O1)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,wt.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){wt.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure())}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let d=0;d<this.path.length;d++)this.path[d].updateScroll();const u=this.layout;this.layout=this.measure(!1),this.layoutCorrected=jt(),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:c}=this.options;c&&c.notify("LayoutMeasure",this.layout.layoutBox,u?u.layoutBox:void 0)}updateScroll(u="measure"){let c=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===u&&(c=!1),c){const d=r(this.instance);this.scroll={animationId:this.root.animationId,phase:u,isRoot:d,offset:t(this.instance),wasRoot:this.scroll?this.scroll.isRoot:d}}}resetTransform(){if(!o)return;const u=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,c=this.projectionDelta&&!ux(this.projectionDelta),d=this.getTransformTemplate(),h=d?d(this.latestValues,""):void 0,m=h!==this.prevTransformTemplateValue;u&&(c||ms(this.latestValues)||m)&&(o(this.instance,h),this.shouldResetTransform=!1,this.scheduleRender())}measure(u=!0){const c=this.measurePageBox();let d=this.removeElementScroll(c);return u&&(d=this.removeTransform(d)),V1(d),{animationId:this.root.animationId,measuredBox:c,layoutBox:d,latestValues:{},source:this.id}}measurePageBox(){var u;const{visualElement:c}=this.options;if(!c)return jt();const d=c.measureViewportBox();if(!(((u=this.scroll)===null||u===void 0?void 0:u.wasRoot)||this.path.some(H1))){const{scroll:m}=this.root;m&&(vo(d.x,m.offset.x),vo(d.y,m.offset.y))}return d}removeElementScroll(u){var c;const d=jt();if(ii(d,u),!((c=this.scroll)===null||c===void 0)&&c.wasRoot)return d;for(let h=0;h<this.path.length;h++){const m=this.path[h],{scroll:g,options:v}=m;m!==this.root&&g&&v.layoutScroll&&(g.wasRoot&&ii(d,u),vo(d.x,g.offset.x),vo(d.y,g.offset.y))}return d}applyTransform(u,c=!1){const d=jt();ii(d,u);for(let h=0;h<this.path.length;h++){const m=this.path[h];!c&&m.options.layoutScroll&&m.scroll&&m!==m.root&&_o(d,{x:-m.scroll.offset.x,y:-m.scroll.offset.y}),ms(m.latestValues)&&_o(d,m.latestValues)}return ms(this.latestValues)&&_o(d,this.latestValues),d}removeTransform(u){const c=jt();ii(c,u);for(let d=0;d<this.path.length;d++){const h=this.path[d];if(!h.instance||!ms(h.latestValues))continue;Zd(h.latestValues)&&h.updateSnapshot();const m=jt(),g=h.measurePageBox();ii(m,g),f0(c,h.latestValues,h.snapshot?h.snapshot.layoutBox:void 0,m)}return ms(this.latestValues)&&f0(c,this.latestValues),c}setTargetDelta(u){this.targetDelta=u,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(u){this.options={...this.options,...u,crossfade:u.crossfade!==void 0?u.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==tn.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(u=!1){var c;const d=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=d.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=d.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=d.isSharedProjectionDirty);const h=!!this.resumingFrom||this!==d;if(!(u||h&&this.isSharedProjectionDirty||this.isProjectionDirty||!((c=this.parent)===null||c===void 0)&&c.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;const{layout:g,layoutId:v}=this.options;if(!(!this.layout||!(g||v))){if(this.resolvedRelativeTargetAt=tn.timestamp,!this.targetDelta&&!this.relativeTarget){const S=this.getClosestProjectingParent();S&&S.layout&&this.animationProgress!==1?(this.relativeParent=S,this.forceRelativeParentToResolveTarget(),this.relativeTarget=jt(),this.relativeTargetOrigin=jt(),ba(this.relativeTargetOrigin,this.layout.layoutBox,S.layout.layoutBox),ii(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}if(!(!this.relativeTarget&&!this.targetDelta)){if(this.target||(this.target=jt(),this.targetWithTransforms=jt()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),jw(this.target,this.relativeTarget,this.relativeParent.target)):this.targetDelta?(this.resumingFrom?this.target=this.applyTransform(this.layout.layoutBox):ii(this.target,this.layout.layoutBox),ix(this.target,this.targetDelta)):ii(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget){this.attemptToResolveRelativeTarget=!1;const S=this.getClosestProjectingParent();S&&!!S.resumingFrom==!!this.resumingFrom&&!S.options.layoutScroll&&S.target&&this.animationProgress!==1?(this.relativeParent=S,this.forceRelativeParentToResolveTarget(),this.relativeTarget=jt(),this.relativeTargetOrigin=jt(),ba(this.relativeTargetOrigin,this.target,S.target),ii(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}Ea&&gs.resolvedTargetDeltas++}}}getClosestProjectingParent(){if(!(!this.parent||Zd(this.parent.latestValues)||nx(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}calcProjection(){var u;const c=this.getLead(),d=!!this.resumingFrom||this!==c;let h=!0;if((this.isProjectionDirty||!((u=this.parent)===null||u===void 0)&&u.isProjectionDirty)&&(h=!1),d&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(h=!1),this.resolvedRelativeTargetAt===tn.timestamp&&(h=!1),h)return;const{layout:m,layoutId:g}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(m||g))return;ii(this.layoutCorrected,this.layout.layoutBox);const v=this.treeScale.x,S=this.treeScale.y;e1(this.layoutCorrected,this.treeScale,this.path,d),c.layout&&!c.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(c.target=c.layout.layoutBox,c.targetWithTransforms=jt());const{target:M}=c;if(!M){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(l0(this.prevProjectionDelta.x,this.projectionDelta.x),l0(this.prevProjectionDelta.y,this.projectionDelta.y)),Pa(this.projectionDelta,this.layoutCorrected,M,this.latestValues),(this.treeScale.x!==v||this.treeScale.y!==S||!g0(this.projectionDelta.x,this.prevProjectionDelta.x)||!g0(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",M)),Ea&&gs.recalculatedProjection++}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(u=!0){var c;if((c=this.options.visualElement)===null||c===void 0||c.scheduleRender(),u){const d=this.getStack();d&&d.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=go(),this.projectionDelta=go(),this.projectionDeltaWithTransform=go()}setAnimationOrigin(u,c=!1){const d=this.snapshot,h=d?d.latestValues:{},m={...this.latestValues},g=go();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!c;const v=jt(),S=d?d.source:void 0,M=this.layout?this.layout.source:void 0,E=S!==M,x=this.getStack(),y=!x||x.members.length<=1,R=!!(E&&!y&&this.options.crossfade===!0&&!this.path.some(B1));this.animationProgress=0;let b;this.mixTargetDelta=A=>{const k=A/1e3;x0(g.x,u.x,k),x0(g.y,u.y,k),this.setTargetDelta(g),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(ba(v,this.layout.layoutBox,this.relativeParent.layout.layoutBox),k1(this.relativeTarget,this.relativeTargetOrigin,v,k),b&&M1(this.relativeTarget,b)&&(this.isProjectionDirty=!1),b||(b=jt()),ii(b,this.relativeTarget)),E&&(this.animationValues=m,g1(m,h,this.latestValues,k,R,y)),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=k},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(u){this.notifyListeners("animationStart"),this.currentAnimation&&this.currentAnimation.stop(),this.resumingFrom&&this.resumingFrom.currentAnimation&&this.resumingFrom.currentAnimation.stop(),this.pendingAnimation&&(Bi(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=wt.update(()=>{Lu.hasAnimatedSinceResize=!0,this.currentAnimation=c1(0,v0,{...u,onUpdate:c=>{this.mixTargetDelta(c),u.onUpdate&&u.onUpdate(c)},onComplete:()=>{u.onComplete&&u.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const u=this.getStack();u&&u.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(v0),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const u=this.getLead();let{targetWithTransforms:c,target:d,layout:h,latestValues:m}=u;if(!(!c||!d||!h)){if(this!==u&&this.layout&&h&&hx(this.options.animationType,this.layout.layoutBox,h.layoutBox)){d=this.target||jt();const g=qn(this.layout.layoutBox.x);d.x.min=u.target.x.min,d.x.max=d.x.min+g;const v=qn(this.layout.layoutBox.y);d.y.min=u.target.y.min,d.y.max=d.y.min+v}ii(c,d),_o(c,m),Pa(this.projectionDeltaWithTransform,this.layoutCorrected,c,m)}}registerSharedNode(u,c){this.sharedNodes.has(u)||this.sharedNodes.set(u,new E1),this.sharedNodes.get(u).add(c);const h=c.options.initialPromotionConfig;c.promote({transition:h?h.transition:void 0,preserveFollowOpacity:h&&h.shouldPreserveFollowOpacity?h.shouldPreserveFollowOpacity(c):void 0})}isLead(){const u=this.getStack();return u?u.lead===this:!0}getLead(){var u;const{layoutId:c}=this.options;return c?((u=this.getStack())===null||u===void 0?void 0:u.lead)||this:this}getPrevLead(){var u;const{layoutId:c}=this.options;return c?(u=this.getStack())===null||u===void 0?void 0:u.prevLead:void 0}getStack(){const{layoutId:u}=this.options;if(u)return this.root.sharedNodes.get(u)}promote({needsReset:u,transition:c,preserveFollowOpacity:d}={}){const h=this.getStack();h&&h.promote(this,d),u&&(this.projectionDelta=void 0,this.needsReset=!0),c&&this.setOptions({transition:c})}relegate(){const u=this.getStack();return u?u.relegate(this):!1}resetSkewAndRotation(){const{visualElement:u}=this.options;if(!u)return;let c=!1;const{latestValues:d}=u;if((d.z||d.rotate||d.rotateX||d.rotateY||d.rotateZ||d.skewX||d.skewY)&&(c=!0),!c)return;const h={};d.z&&rd("z",u,h,this.animationValues);for(let m=0;m<id.length;m++)rd(`rotate${id[m]}`,u,h,this.animationValues),rd(`skew${id[m]}`,u,h,this.animationValues);u.render();for(const m in h)u.setStaticValue(m,h[m]),this.animationValues&&(this.animationValues[m]=h[m]);u.scheduleRender()}getProjectionStyles(u){var c,d;if(!this.instance||this.isSVG)return;if(!this.isVisible)return w1;const h={visibility:""},m=this.getTransformTemplate();if(this.needsReset)return this.needsReset=!1,h.opacity="",h.pointerEvents=bu(u==null?void 0:u.pointerEvents)||"",h.transform=m?m(this.latestValues,""):"none",h;const g=this.getLead();if(!this.projectionDelta||!this.layout||!g.target){const E={};return this.options.layoutId&&(E.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,E.pointerEvents=bu(u==null?void 0:u.pointerEvents)||""),this.hasProjected&&!ms(this.latestValues)&&(E.transform=m?m({},""):"none",this.hasProjected=!1),E}const v=g.animationValues||g.latestValues;this.applyTransformsToTarget(),h.transform=T1(this.projectionDeltaWithTransform,this.treeScale,v),m&&(h.transform=m(v,h.transform));const{x:S,y:M}=this.projectionDelta;h.transformOrigin=`${S.origin*100}% ${M.origin*100}% 0`,g.animationValues?h.opacity=g===this?(d=(c=v.opacity)!==null&&c!==void 0?c:this.latestValues.opacity)!==null&&d!==void 0?d:1:this.preserveOpacity?this.latestValues.opacity:v.opacityExit:h.opacity=g===this?v.opacity!==void 0?v.opacity:"":v.opacityExit!==void 0?v.opacityExit:0;for(const E in Hu){if(v[E]===void 0)continue;const{correct:x,applyTo:y}=Hu[E],R=h.transform==="none"?v[E]:x(v[E],g);if(y){const b=y.length;for(let A=0;A<b;A++)h[y[A]]=R}else h[E]=R}return this.options.layoutId&&(h.pointerEvents=g===this?bu(u==null?void 0:u.pointerEvents)||"":"none"),h}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(u=>{var c;return(c=u.currentAnimation)===null||c===void 0?void 0:c.stop()}),this.root.nodes.forEach(_0),this.root.sharedNodes.clear()}}}function C1(n){n.updateLayout()}function R1(n){var e;const t=((e=n.resumeFrom)===null||e===void 0?void 0:e.snapshot)||n.snapshot;if(n.isLead()&&n.layout&&t&&n.hasListeners("didUpdate")){const{layoutBox:r,measuredBox:o}=n.layout,{animationType:l}=n.options,u=t.source!==n.layout.source;l==="size"?si(g=>{const v=u?t.measuredBox[g]:t.layoutBox[g],S=qn(v);v.min=r[g].min,v.max=v.min+S}):hx(l,t.layoutBox,r)&&si(g=>{const v=u?t.measuredBox[g]:t.layoutBox[g],S=qn(r[g]);v.max=v.min+S,n.relativeTarget&&!n.currentAnimation&&(n.isProjectionDirty=!0,n.relativeTarget[g].max=n.relativeTarget[g].min+S)});const c=go();Pa(c,r,t.layoutBox);const d=go();u?Pa(d,n.applyTransform(o,!0),t.measuredBox):Pa(d,r,t.layoutBox);const h=!ux(c);let m=!1;if(!n.resumeFrom){const g=n.getClosestProjectingParent();if(g&&!g.resumeFrom){const{snapshot:v,layout:S}=g;if(v&&S){const M=jt();ba(M,t.layoutBox,v.layoutBox);const E=jt();ba(E,r,S.layoutBox),cx(M,E)||(m=!0),g.options.layoutRoot&&(n.relativeTarget=E,n.relativeTargetOrigin=M,n.relativeParent=g)}}}n.notifyListeners("didUpdate",{layout:r,snapshot:t,delta:d,layoutDelta:c,hasLayoutChanged:h,hasRelativeTargetChanged:m})}else if(n.isLead()){const{onExitComplete:r}=n.options;r&&r()}n.options.transition=void 0}function P1(n){Ea&&gs.totalNodes++,n.parent&&(n.isProjecting()||(n.isProjectionDirty=n.parent.isProjectionDirty),n.isSharedProjectionDirty||(n.isSharedProjectionDirty=!!(n.isProjectionDirty||n.parent.isProjectionDirty||n.parent.isSharedProjectionDirty)),n.isTransformDirty||(n.isTransformDirty=n.parent.isTransformDirty))}function b1(n){n.isProjectionDirty=n.isSharedProjectionDirty=n.isTransformDirty=!1}function D1(n){n.clearSnapshot()}function _0(n){n.clearMeasurements()}function L1(n){n.isLayoutDirty=!1}function I1(n){const{visualElement:e}=n.options;e&&e.getProps().onBeforeLayoutMeasure&&e.notify("BeforeLayoutMeasure"),n.resetTransform()}function y0(n){n.finishAnimation(),n.targetDelta=n.relativeTarget=n.target=void 0,n.isProjectionDirty=!0}function U1(n){n.resolveTargetDelta()}function N1(n){n.calcProjection()}function F1(n){n.resetSkewAndRotation()}function O1(n){n.removeLeadSnapshot()}function x0(n,e,t){n.translate=Vt(e.translate,0,t),n.scale=Vt(e.scale,1,t),n.origin=e.origin,n.originPoint=e.originPoint}function S0(n,e,t,r){n.min=Vt(e.min,t.min,r),n.max=Vt(e.max,t.max,r)}function k1(n,e,t,r){S0(n.x,e.x,t.x,r),S0(n.y,e.y,t.y,r)}function B1(n){return n.animationValues&&n.animationValues.opacityExit!==void 0}const z1={duration:.45,ease:[.4,0,.1,1]},M0=n=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(n),E0=M0("applewebkit/")&&!M0("chrome/")?Math.round:Cn;function T0(n){n.min=E0(n.min),n.max=E0(n.max)}function V1(n){T0(n.x),T0(n.y)}function hx(n,e,t){return n==="position"||n==="preserve-aspect"&&!Ww(m0(e),m0(t),.2)}function H1(n){var e;return n!==n.root&&((e=n.scroll)===null||e===void 0?void 0:e.wasRoot)}const G1=dx({attachResizeListener:(n,e)=>Na(n,"resize",e),measureScroll:()=>({x:document.documentElement.scrollLeft||document.body.scrollLeft,y:document.documentElement.scrollTop||document.body.scrollTop}),checkIsScrollRoot:()=>!0}),sd={current:void 0},px=dx({measureScroll:n=>({x:n.scrollLeft,y:n.scrollTop}),defaultParent:()=>{if(!sd.current){const n=new G1({});n.mount(window),n.setOptions({layoutScroll:!0}),sd.current=n}return sd.current},resetTransform:(n,e)=>{n.style.transform=e!==void 0?e:"none"},checkIsScrollRoot:n=>window.getComputedStyle(n).position==="fixed"}),W1={pan:{Feature:o1},drag:{Feature:s1,ProjectionNode:px,MeasureLayout:ox}};function w0(n,e,t){const{props:r}=n;n.animationState&&r.whileHover&&n.animationState.setActive("whileHover",t==="Start");const o="onHover"+t,l=r[o];l&&wt.postRender(()=>l(e,Ha(e)))}class j1 extends Yr{mount(){const{current:e}=this.node;e&&(this.unmount=jE(e,t=>(w0(this.node,t,"Start"),r=>w0(this.node,r,"End"))))}unmount(){}}class X1 extends Yr{constructor(){super(...arguments),this.isActive=!1}onFocus(){let e=!1;try{e=this.node.current.matches(":focus-visible")}catch{e=!0}!e||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=Va(Na(this.node.current,"focus",()=>this.onFocus()),Na(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function A0(n,e,t){const{props:r}=n;n.animationState&&r.whileTap&&n.animationState.setActive("whileTap",t==="Start");const o="onTap"+(t==="End"?"":t),l=r[o];l&&wt.postRender(()=>l(e,Ha(e)))}class Y1 extends Yr{mount(){const{current:e}=this.node;e&&(this.unmount=$E(e,t=>(A0(this.node,t,"Start"),(r,{success:o})=>A0(this.node,r,o?"End":"Cancel")),{useGlobalTarget:this.node.props.globalTapTarget}))}unmount(){}}const Jd=new WeakMap,od=new WeakMap,q1=n=>{const e=Jd.get(n.target);e&&e(n)},$1=n=>{n.forEach(q1)};function K1({root:n,...e}){const t=n||document;od.has(t)||od.set(t,{});const r=od.get(t),o=JSON.stringify(e);return r[o]||(r[o]=new IntersectionObserver($1,{root:n,...e})),r[o]}function Z1(n,e,t){const r=K1(e);return Jd.set(n,t),r.observe(n),()=>{Jd.delete(n),r.unobserve(n)}}const Q1={some:0,all:1};class J1 extends Yr{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.unmount();const{viewport:e={}}=this.node.getProps(),{root:t,margin:r,amount:o="some",once:l}=e,u={root:t?t.current:void 0,rootMargin:r,threshold:typeof o=="number"?o:Q1[o]},c=d=>{const{isIntersecting:h}=d;if(this.isInView===h||(this.isInView=h,l&&!h&&this.hasEnteredView))return;h&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",h);const{onViewportEnter:m,onViewportLeave:g}=this.node.getProps(),v=h?m:g;v&&v(d)};return Z1(this.node.current,u,c)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:e,prevProps:t}=this.node;["amount","margin","root"].some(eA(e,t))&&this.startObserver()}unmount(){}}function eA({viewport:n={}},{viewport:e={}}={}){return t=>n[t]!==e[t]}const tA={inView:{Feature:J1},tap:{Feature:Y1},focus:{Feature:X1},hover:{Feature:j1}},nA={layout:{ProjectionNode:px,MeasureLayout:ox}},eh={current:null},mx={current:!1};function iA(){if(mx.current=!0,!!Xh)if(window.matchMedia){const n=window.matchMedia("(prefers-reduced-motion)"),e=()=>eh.current=n.matches;n.addListener(e),e()}else eh.current=!1}const rA=[...ky,xn,Wr],sA=n=>rA.find(Oy(n)),C0=new WeakMap;function oA(n,e,t){for(const r in e){const o=e[r],l=t[r];if(un(o))n.addValue(r,o);else if(un(l))n.addValue(r,Ui(o,{owner:n}));else if(l!==o)if(n.hasValue(r)){const u=n.getValue(r);u.liveStyle===!0?u.jump(o):u.hasAnimated||u.set(o)}else{const u=n.getStaticValue(r);n.addValue(r,Ui(u!==void 0?u:o,{owner:n}))}}for(const r in t)e[r]===void 0&&n.removeValue(r);return e}const R0=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];class aA{scrapeMotionValuesFromProps(e,t,r){return{}}constructor({parent:e,props:t,presenceContext:r,reducedMotionConfig:o,blockInitialAnimation:l,visualState:u},c={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.values=new Map,this.KeyframeResolver=Sp,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const S=ki.now();this.renderScheduledAt<S&&(this.renderScheduledAt=S,wt.render(this.render,!1,!0))};const{latestValues:d,renderState:h,onUpdate:m}=u;this.onUpdate=m,this.latestValues=d,this.baseTarget={...d},this.initialValues=t.initial?{...d}:{},this.renderState=h,this.parent=e,this.props=t,this.presenceContext=r,this.depth=e?e.depth+1:0,this.reducedMotionConfig=o,this.options=c,this.blockInitialAnimation=!!l,this.isControllingVariants=ec(t),this.isVariantNode=X_(t),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(e&&e.current);const{willChange:g,...v}=this.scrapeMotionValuesFromProps(t,{},this);for(const S in v){const M=v[S];d[S]!==void 0&&un(M)&&M.set(d[S],!1)}}mount(e){this.current=e,C0.set(e,this),this.projection&&!this.projection.instance&&this.projection.mount(e),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((t,r)=>this.bindToMotionValue(r,t)),mx.current||iA(),this.shouldReduceMotion=this.reducedMotionConfig==="never"?!1:this.reducedMotionConfig==="always"?!0:eh.current,this.parent&&this.parent.children.add(this),this.update(this.props,this.presenceContext)}unmount(){C0.delete(this.current),this.projection&&this.projection.unmount(),Bi(this.notifyUpdate),Bi(this.render),this.valueSubscriptions.forEach(e=>e()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent&&this.parent.children.delete(this);for(const e in this.events)this.events[e].clear();for(const e in this.features){const t=this.features[e];t&&(t.unmount(),t.isMounted=!1)}this.current=null}bindToMotionValue(e,t){this.valueSubscriptions.has(e)&&this.valueSubscriptions.get(e)();const r=Rs.has(e),o=t.on("change",c=>{this.latestValues[e]=c,this.props.onUpdate&&wt.preRender(this.notifyUpdate),r&&this.projection&&(this.projection.isTransformDirty=!0)}),l=t.on("renderRequest",this.scheduleRender);let u;window.MotionCheckAppearSync&&(u=window.MotionCheckAppearSync(this,e,t)),this.valueSubscriptions.set(e,()=>{o(),l(),u&&u(),t.owner&&t.stop()})}sortNodePosition(e){return!this.current||!this.sortInstanceNodePosition||this.type!==e.type?0:this.sortInstanceNodePosition(this.current,e.current)}updateFeatures(){let e="animation";for(e in Eo){const t=Eo[e];if(!t)continue;const{isEnabled:r,Feature:o}=t;if(!this.features[e]&&o&&r(this.props)&&(this.features[e]=new o(this)),this.features[e]){const l=this.features[e];l.isMounted?l.update():(l.mount(),l.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):jt()}getStaticValue(e){return this.latestValues[e]}setStaticValue(e,t){this.latestValues[e]=t}update(e,t){(e.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=e,this.prevPresenceContext=this.presenceContext,this.presenceContext=t;for(let r=0;r<R0.length;r++){const o=R0[r];this.propEventSubscriptions[o]&&(this.propEventSubscriptions[o](),delete this.propEventSubscriptions[o]);const l="on"+o,u=e[l];u&&(this.propEventSubscriptions[o]=this.on(o,u))}this.prevMotionValues=oA(this,this.scrapeMotionValuesFromProps(e,this.prevProps,this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue(),this.onUpdate&&this.onUpdate(this)}getProps(){return this.props}getVariant(e){return this.props.variants?this.props.variants[e]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(e){const t=this.getClosestVariantNode();if(t)return t.variantChildren&&t.variantChildren.add(e),()=>t.variantChildren.delete(e)}addValue(e,t){const r=this.values.get(e);t!==r&&(r&&this.removeValue(e),this.bindToMotionValue(e,t),this.values.set(e,t),this.latestValues[e]=t.get())}removeValue(e){this.values.delete(e);const t=this.valueSubscriptions.get(e);t&&(t(),this.valueSubscriptions.delete(e)),delete this.latestValues[e],this.removeValueFromRenderState(e,this.renderState)}hasValue(e){return this.values.has(e)}getValue(e,t){if(this.props.values&&this.props.values[e])return this.props.values[e];let r=this.values.get(e);return r===void 0&&t!==void 0&&(r=Ui(t===null?void 0:t,{owner:this}),this.addValue(e,r)),r}readValue(e,t){var r;let o=this.latestValues[e]!==void 0||!this.current?this.latestValues[e]:(r=this.getBaseTargetFromProps(this.props,e))!==null&&r!==void 0?r:this.readValueFromInstance(this.current,e,this.options);return o!=null&&(typeof o=="string"&&(Ny(o)||Ay(o))?o=parseFloat(o):!sA(o)&&Wr.test(t)&&(o=Ly(e,t)),this.setBaseTarget(e,un(o)?o.get():o)),un(o)?o.get():o}setBaseTarget(e,t){this.baseTarget[e]=t}getBaseTarget(e){var t;const{initial:r}=this.props;let o;if(typeof r=="string"||typeof r=="object"){const u=Jh(this.props,r,(t=this.presenceContext)===null||t===void 0?void 0:t.custom);u&&(o=u[e])}if(r&&o!==void 0)return o;const l=this.getBaseTargetFromProps(this.props,e);return l!==void 0&&!un(l)?l:this.initialValues[e]!==void 0&&o===void 0?void 0:this.baseTarget[e]}on(e,t){return this.events[e]||(this.events[e]=new pp),this.events[e].add(t)}notify(e,...t){this.events[e]&&this.events[e].notify(...t)}}class gx extends aA{constructor(){super(...arguments),this.KeyframeResolver=By}sortInstanceNodePosition(e,t){return e.compareDocumentPosition(t)&2?1:-1}getBaseTargetFromProps(e,t){return e.style?e.style[t]:void 0}removeValueFromRenderState(e,{vars:t,style:r}){delete t[e],delete r[e]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:e}=this.props;un(e)&&(this.childSubscription=e.on("change",t=>{this.current&&(this.current.textContent=`${t}`)}))}}function lA(n){return window.getComputedStyle(n)}class uA extends gx{constructor(){super(...arguments),this.type="html",this.renderInstance=ty}readValueFromInstance(e,t){if(Rs.has(t)){const r=xp(t);return r&&r.default||0}else{const r=lA(e),o=(Q_(t)?r.getPropertyValue(t):r[t])||0;return typeof o=="string"?o.trim():o}}measureInstanceViewportBox(e,{transformPagePoint:t}){return rx(e,t)}build(e,t,r){np(e,t,r.transformTemplate)}scrapeMotionValuesFromProps(e,t,r){return op(e,t,r)}}class cA extends gx{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=jt}getBaseTargetFromProps(e,t){return e[t]}readValueFromInstance(e,t){if(Rs.has(t)){const r=xp(t);return r&&r.default||0}return t=ny.has(t)?t:Kh(t),e.getAttribute(t)}scrapeMotionValuesFromProps(e,t,r){return sy(e,t,r)}build(e,t,r){ip(e,t,this.isSVGTag,r.transformTemplate)}renderInstance(e,t,r,o){iy(e,t,r,o)}mount(e){this.isSVGTag=sp(e.tagName),super.mount(e)}}const fA=(n,e)=>Qh(n)?new cA(e):new uA(e,{allowProjection:n!==Ae.Fragment}),dA=zE({...Nw,...tA,...W1,...nA},fA),Di=tE(dA);function vx(n,e){let t;const r=()=>{const{currentTime:o}=e,u=(o===null?0:o.value)/100;t!==u&&n(u),t=u};return wt.update(r,!0),()=>Bi(r)}const Iu=new WeakMap;let zr;function hA(n,e){if(e){const{inlineSize:t,blockSize:r}=e[0];return{width:t,height:r}}else return n instanceof SVGElement&&"getBBox"in n?n.getBBox():{width:n.offsetWidth,height:n.offsetHeight}}function pA({target:n,contentRect:e,borderBoxSize:t}){var r;(r=Iu.get(n))===null||r===void 0||r.forEach(o=>{o({target:n,contentSize:e,get size(){return hA(n,t)}})})}function mA(n){n.forEach(pA)}function gA(){typeof ResizeObserver>"u"||(zr=new ResizeObserver(mA))}function vA(n,e){zr||gA();const t=cp(n);return t.forEach(r=>{let o=Iu.get(r);o||(o=new Set,Iu.set(r,o)),o.add(e),zr==null||zr.observe(r)}),()=>{t.forEach(r=>{const o=Iu.get(r);o==null||o.delete(e),o!=null&&o.size||zr==null||zr.unobserve(r)})}}const Uu=new Set;let Da;function _A(){Da=()=>{const n={width:window.innerWidth,height:window.innerHeight},e={target:window,size:n,contentSize:n};Uu.forEach(t=>t(e))},window.addEventListener("resize",Da)}function yA(n){return Uu.add(n),Da||_A(),()=>{Uu.delete(n),!Uu.size&&Da&&(Da=void 0)}}function xA(n,e){return typeof n=="function"?yA(n):vA(n,e)}const SA=50,P0=()=>({current:0,offset:[],progress:0,scrollLength:0,targetOffset:0,targetLength:0,containerLength:0,velocity:0}),MA=()=>({time:0,x:P0(),y:P0()}),EA={x:{length:"Width",position:"Left"},y:{length:"Height",position:"Top"}};function b0(n,e,t,r){const o=t[e],{length:l,position:u}=EA[e],c=o.current,d=t.time;o.current=n[`scroll${u}`],o.scrollLength=n[`scroll${l}`]-n[`client${l}`],o.offset.length=0,o.offset[0]=0,o.offset[1]=o.scrollLength,o.progress=ws(0,o.scrollLength,o.current);const h=r-d;o.velocity=h>SA?0:mp(o.current-c,h)}function TA(n,e,t){b0(n,"x",e,t),b0(n,"y",e,t),e.time=t}function wA(n,e){const t={x:0,y:0};let r=n;for(;r&&r!==e;)if(r instanceof HTMLElement)t.x+=r.offsetLeft,t.y+=r.offsetTop,r=r.offsetParent;else if(r.tagName==="svg"){const o=r.getBoundingClientRect();r=r.parentElement;const l=r.getBoundingClientRect();t.x+=o.left-l.left,t.y+=o.top-l.top}else if(r instanceof SVGGraphicsElement){const{x:o,y:l}=r.getBBox();t.x+=o,t.y+=l;let u=null,c=r.parentNode;for(;!u;)c.tagName==="svg"&&(u=c),c=r.parentNode;r=u}else break;return t}const th={start:0,center:.5,end:1};function D0(n,e,t=0){let r=0;if(n in th&&(n=th[n]),typeof n=="string"){const o=parseFloat(n);n.endsWith("px")?r=o:n.endsWith("%")?n=o/100:n.endsWith("vw")?r=o/100*document.documentElement.clientWidth:n.endsWith("vh")?r=o/100*document.documentElement.clientHeight:n=o}return typeof n=="number"&&(r=e*n),t+r}const AA=[0,0];function CA(n,e,t,r){let o=Array.isArray(n)?n:AA,l=0,u=0;return typeof n=="number"?o=[n,n]:typeof n=="string"&&(n=n.trim(),n.includes(" ")?o=n.split(" "):o=[n,th[n]?n:"0"]),l=D0(o[0],t,r),u=D0(o[1],e),l-u}const RA={All:[[0,0],[1,1]]},PA={x:0,y:0};function bA(n){return"getBBox"in n&&n.tagName!=="svg"?n.getBBox():{width:n.clientWidth,height:n.clientHeight}}function DA(n,e,t){const{offset:r=RA.All}=t,{target:o=n,axis:l="y"}=t,u=l==="y"?"height":"width",c=o!==n?wA(o,n):PA,d=o===n?{width:n.scrollWidth,height:n.scrollHeight}:bA(o),h={width:n.clientWidth,height:n.clientHeight};e[l].offset.length=0;let m=!e[l].interpolate;const g=r.length;for(let v=0;v<g;v++){const S=CA(r[v],h[u],d[u],c[l]);!m&&S!==e[l].interpolatorOffsets[v]&&(m=!0),e[l].offset[v]=S}m&&(e[l].interpolate=Xy(e[l].offset,Yy(r),{clamp:!1}),e[l].interpolatorOffsets=[...e[l].offset]),e[l].progress=zi(0,1,e[l].interpolate(e[l].current))}function LA(n,e=n,t){if(t.x.targetOffset=0,t.y.targetOffset=0,e!==n){let r=e;for(;r&&r!==n;)t.x.targetOffset+=r.offsetLeft,t.y.targetOffset+=r.offsetTop,r=r.offsetParent}t.x.targetLength=e===n?e.scrollWidth:e.clientWidth,t.y.targetLength=e===n?e.scrollHeight:e.clientHeight,t.x.containerLength=n.clientWidth,t.y.containerLength=n.clientHeight}function IA(n,e,t,r={}){return{measure:()=>LA(n,r.target,t),update:o=>{TA(n,t,o),(r.offset||r.target)&&DA(n,t,r)},notify:()=>e(t)}}const ma=new WeakMap,L0=new WeakMap,ad=new WeakMap,I0=n=>n===document.documentElement?window:n;function Tp(n,{container:e=document.documentElement,...t}={}){let r=ad.get(e);r||(r=new Set,ad.set(e,r));const o=MA(),l=IA(e,n,o,t);if(r.add(l),!ma.has(e)){const c=()=>{for(const v of r)v.measure()},d=()=>{for(const v of r)v.update(tn.timestamp)},h=()=>{for(const v of r)v.notify()},m=()=>{wt.read(c,!1,!0),wt.read(d,!1,!0),wt.update(h,!1,!0)};ma.set(e,m);const g=I0(e);window.addEventListener("resize",m,{passive:!0}),e!==document.documentElement&&L0.set(e,xA(e,m)),g.addEventListener("scroll",m,{passive:!0})}const u=ma.get(e);return wt.read(u,!1,!0),()=>{var c;Bi(u);const d=ad.get(e);if(!d||(d.delete(l),d.size))return;const h=ma.get(e);ma.delete(e),h&&(I0(e).removeEventListener("scroll",h),(c=L0.get(e))===null||c===void 0||c(),window.removeEventListener("resize",h))}}function UA({source:n,container:e,axis:t="y"}){n&&(e=n);const r={value:0},o=Tp(l=>{r.value=l[t].progress*100},{container:e,axis:t});return{currentTime:r,cancel:o}}const ld=new Map;function _x({source:n,container:e=document.documentElement,axis:t="y"}={}){n&&(e=n),ld.has(e)||ld.set(e,{});const r=ld.get(e);return r[t]||(r[t]=ly()?new ScrollTimeline({source:e,axis:t}):UA({source:e,axis:t})),r[t]}function NA(n){return n.length===2}function yx(n){return n&&(n.target||n.offset)}function FA(n,e){return NA(n)||yx(e)?Tp(t=>{n(t[e.axis].progress,t)},e):vx(n,_x(e))}function OA(n,e){if(n.flatten(),yx(e))return n.pause(),Tp(t=>{n.time=n.duration*t[e.axis].progress},e);{const t=_x(e);return n.attachTimeline?n.attachTimeline(t,r=>(r.pause(),vx(o=>{r.time=r.duration*o},t))):Cn}}function kA(n,{axis:e="y",...t}={}){const r={axis:e,...t};return typeof n=="function"?FA(n,r):OA(n,r)}function U0(n,e){YM(!!(!e||e.current))}const BA=()=>({scrollX:Ui(0),scrollY:Ui(0),scrollXProgress:Ui(0),scrollYProgress:Ui(0)});function zA({container:n,target:e,layoutEffect:t=!0,...r}={}){const o=Oa(BA);return(t?Zu:Ae.useEffect)(()=>(U0("target",e),U0("container",n),kA((u,{x:c,y:d})=>{o.scrollX.set(c.current),o.scrollXProgress.set(c.progress),o.scrollY.set(d.current),o.scrollYProgress.set(d.progress)},{...r,container:(n==null?void 0:n.current)||void 0,target:(e==null?void 0:e.current)||void 0})),[n,e,JSON.stringify(r.offset)]),o}function VA(n){const e=Oa(()=>Ui(n)),{isStatic:t}=Ae.useContext(ka);if(t){const[,r]=Ae.useState(n);Ae.useEffect(()=>e.on("change",r),[])}return e}function N0(n){return typeof n=="number"?n:parseFloat(n)}function HA(n,e={}){const{isStatic:t}=Ae.useContext(ka),r=Ae.useRef(null),o=VA(un(n)?N0(n.get()):n),l=Ae.useRef(o.get()),u=Ae.useRef(()=>{}),c=()=>{const h=r.current;h&&h.time===0&&h.sample(tn.delta),d(),r.current=lw({keyframes:[o.get(),l.current],velocity:o.getVelocity(),type:"spring",restDelta:.001,restSpeed:.01,...e,onUpdate:u.current})},d=()=>{r.current&&r.current.stop()};return Ae.useInsertionEffect(()=>o.attach((h,m)=>t?m(h):(l.current=h,u.current=m,wt.update(c),o.get()),d),[JSON.stringify(e)]),Zu(()=>{if(un(n))return n.on("change",h=>o.set(N0(h)))},[o]),o}const GA={some:0,all:1};function WA(n,e,{root:t,margin:r,amount:o="some"}={}){const l=cp(n),u=new WeakMap,c=h=>{h.forEach(m=>{const g=u.get(m.target);if(m.isIntersecting!==!!g)if(m.isIntersecting){const v=e(m);typeof v=="function"?u.set(m.target,v):d.unobserve(m.target)}else typeof g=="function"&&(g(m),u.delete(m.target))})},d=new IntersectionObserver(c,{root:t,rootMargin:r,threshold:typeof o=="number"?o:GA[o]});return l.forEach(h=>d.observe(h)),()=>d.disconnect()}function jA(n,{root:e,margin:t,amount:r,once:o=!1}={}){const[l,u]=Ae.useState(!1);return Ae.useEffect(()=>{if(!n.current||o&&l)return;const c=()=>(u(!0),o?void 0:()=>u(!1)),d={root:e&&e.current||void 0,margin:t,amount:r};return WA(n.current,c,d)},[e,n,t,o,r]),l}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wp="170",XA=0,F0=1,YA=2,xx=1,qA=2,ir=3,jr=0,kn=1,rr=2,Hr=0,xo=1,O0=2,k0=3,B0=4,$A=5,ys=100,KA=101,ZA=102,QA=103,JA=104,eC=200,tC=201,nC=202,iC=203,nh=204,ih=205,rC=206,sC=207,oC=208,aC=209,lC=210,uC=211,cC=212,fC=213,dC=214,rh=0,sh=1,oh=2,wo=3,ah=4,lh=5,uh=6,ch=7,Sx=0,hC=1,pC=2,Gr=0,mC=1,gC=2,vC=3,_C=4,yC=5,xC=6,SC=7,Mx=300,Ao=301,Co=302,fh=303,dh=304,rc=306,hh=1e3,Ms=1001,ph=1002,Ei=1003,MC=1004,su=1005,Ni=1006,ud=1007,Es=1008,cr=1009,Ex=1010,Tx=1011,Fa=1012,Ap=1013,As=1014,sr=1015,Ga=1016,Cp=1017,Rp=1018,Ro=1020,wx=35902,Ax=1021,Cx=1022,Mi=1023,Rx=1024,Px=1025,So=1026,Po=1027,bx=1028,Pp=1029,Dx=1030,bp=1031,Dp=1033,Nu=33776,Fu=33777,Ou=33778,ku=33779,mh=35840,gh=35841,vh=35842,_h=35843,yh=36196,xh=37492,Sh=37496,Mh=37808,Eh=37809,Th=37810,wh=37811,Ah=37812,Ch=37813,Rh=37814,Ph=37815,bh=37816,Dh=37817,Lh=37818,Ih=37819,Uh=37820,Nh=37821,Bu=36492,Fh=36494,Oh=36495,Lx=36283,kh=36284,Bh=36285,zh=36286,EC=3200,TC=3201,wC=0,AC=1,Vr="",oi="srgb",Io="srgb-linear",sc="linear",Dt="srgb",Js=7680,z0=519,CC=512,RC=513,PC=514,Ix=515,bC=516,DC=517,LC=518,IC=519,V0=35044,H0="300 es",or=2e3,qu=2001;class Uo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cd=Math.PI/180,Vh=180/Math.PI;function Wa(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[r&255]+_n[r>>8&255]+_n[r>>16&255]+_n[r>>24&255]).toLowerCase()}function On(n,e,t){return Math.max(e,Math.min(t,n))}function UC(n,e){return(n%e+e)%e}function fd(n,e,t){return(1-t)*n+t*e}function ga(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Fn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Ct{constructor(e=0,t=0){Ct.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(On(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*o+e.x,this.y=l*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class lt{constructor(e,t,r,o,l,u,c,d,h){lt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,c,d,h)}set(e,t,r,o,l,u,c,d,h){const m=this.elements;return m[0]=e,m[1]=o,m[2]=c,m[3]=t,m[4]=l,m[5]=d,m[6]=r,m[7]=u,m[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],c=r[3],d=r[6],h=r[1],m=r[4],g=r[7],v=r[2],S=r[5],M=r[8],E=o[0],x=o[3],y=o[6],R=o[1],b=o[4],A=o[7],k=o[2],U=o[5],N=o[8];return l[0]=u*E+c*R+d*k,l[3]=u*x+c*b+d*U,l[6]=u*y+c*A+d*N,l[1]=h*E+m*R+g*k,l[4]=h*x+m*b+g*U,l[7]=h*y+m*A+g*N,l[2]=v*E+S*R+M*k,l[5]=v*x+S*b+M*U,l[8]=v*y+S*A+M*N,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],c=e[5],d=e[6],h=e[7],m=e[8];return t*u*m-t*c*h-r*l*m+r*c*d+o*l*h-o*u*d}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],c=e[5],d=e[6],h=e[7],m=e[8],g=m*u-c*h,v=c*d-m*l,S=h*l-u*d,M=t*g+r*v+o*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/M;return e[0]=g*E,e[1]=(o*h-m*r)*E,e[2]=(c*r-o*u)*E,e[3]=v*E,e[4]=(m*t-o*d)*E,e[5]=(o*l-c*t)*E,e[6]=S*E,e[7]=(r*d-h*t)*E,e[8]=(u*t-r*l)*E,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,u,c){const d=Math.cos(l),h=Math.sin(l);return this.set(r*d,r*h,-r*(d*u+h*c)+u+e,-o*h,o*d,-o*(-h*u+d*c)+c+t,0,0,1),this}scale(e,t){return this.premultiply(dd.makeScale(e,t)),this}rotate(e){return this.premultiply(dd.makeRotation(-e)),this}translate(e,t){return this.premultiply(dd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const dd=new lt;function Ux(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $u(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function NC(){const n=$u("canvas");return n.style.display="block",n}const G0={};function Ta(n){n in G0||(G0[n]=!0,console.warn(n))}function FC(n,e,t){return new Promise(function(r,o){function l(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function OC(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function kC(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const xt={enabled:!0,workingColorSpace:Io,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Dt&&(n.r=ur(n.r),n.g=ur(n.g),n.b=ur(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Dt&&(n.r=Mo(n.r),n.g=Mo(n.g),n.b=Mo(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Vr?sc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ur(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Mo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const W0=[.64,.33,.3,.6,.15,.06],j0=[.2126,.7152,.0722],X0=[.3127,.329],Y0=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),q0=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);xt.define({[Io]:{primaries:W0,whitePoint:X0,transfer:sc,toXYZ:Y0,fromXYZ:q0,luminanceCoefficients:j0,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:W0,whitePoint:X0,transfer:Dt,toXYZ:Y0,fromXYZ:q0,luminanceCoefficients:j0,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}});let eo;class BC{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{eo===void 0&&(eo=$u("canvas")),eo.width=e.width,eo.height=e.height;const r=eo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=eo}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=$u("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=ur(l[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(ur(t[r]/255)*255):t[r]=ur(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let zC=0;class Nx{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zC++}),this.uuid=Wa(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,c=o.length;u<c;u++)o[u].isDataTexture?l.push(hd(o[u].image)):l.push(hd(o[u]))}else l=hd(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function hd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?BC.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let VC=0;class Bn extends Uo{constructor(e=Bn.DEFAULT_IMAGE,t=Bn.DEFAULT_MAPPING,r=Ms,o=Ms,l=Ni,u=Es,c=Mi,d=cr,h=Bn.DEFAULT_ANISOTROPY,m=Vr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:VC++}),this.uuid=Wa(),this.name="",this.source=new Nx(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=d,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hh:e.x=e.x-Math.floor(e.x);break;case Ms:e.x=e.x<0?0:1;break;case ph:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hh:e.y=e.y-Math.floor(e.y);break;case Ms:e.y=e.y<0?0:1;break;case ph:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=Mx;Bn.DEFAULT_ANISOTROPY=1;class Xt{constructor(e=0,t=0,r=0,o=1){Xt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const d=e.elements,h=d[0],m=d[4],g=d[8],v=d[1],S=d[5],M=d[9],E=d[2],x=d[6],y=d[10];if(Math.abs(m-v)<.01&&Math.abs(g-E)<.01&&Math.abs(M-x)<.01){if(Math.abs(m+v)<.1&&Math.abs(g+E)<.1&&Math.abs(M+x)<.1&&Math.abs(h+S+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(h+1)/2,A=(S+1)/2,k=(y+1)/2,U=(m+v)/4,N=(g+E)/4,F=(M+x)/4;return b>A&&b>k?b<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(b),o=U/r,l=N/r):A>k?A<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(A),r=U/o,l=F/o):k<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(k),r=N/l,o=F/l),this.set(r,o,l,t),this}let R=Math.sqrt((x-M)*(x-M)+(g-E)*(g-E)+(v-m)*(v-m));return Math.abs(R)<.001&&(R=1),this.x=(x-M)/R,this.y=(g-E)/R,this.z=(v-m)/R,this.w=Math.acos((h+S+y-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class HC extends Uo{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t);const o={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new Bn(o,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const u=r.count;for(let c=0;c<u;c++)this.textures[c]=l.clone(),this.textures[c].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,o=e.textures.length;r<o;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Nx(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Cs extends HC{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class Fx extends Bn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Ei,this.minFilter=Ei,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class GC extends Bn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Ei,this.minFilter=Ei,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ja{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,u,c){let d=r[o+0],h=r[o+1],m=r[o+2],g=r[o+3];const v=l[u+0],S=l[u+1],M=l[u+2],E=l[u+3];if(c===0){e[t+0]=d,e[t+1]=h,e[t+2]=m,e[t+3]=g;return}if(c===1){e[t+0]=v,e[t+1]=S,e[t+2]=M,e[t+3]=E;return}if(g!==E||d!==v||h!==S||m!==M){let x=1-c;const y=d*v+h*S+m*M+g*E,R=y>=0?1:-1,b=1-y*y;if(b>Number.EPSILON){const k=Math.sqrt(b),U=Math.atan2(k,y*R);x=Math.sin(x*U)/k,c=Math.sin(c*U)/k}const A=c*R;if(d=d*x+v*A,h=h*x+S*A,m=m*x+M*A,g=g*x+E*A,x===1-c){const k=1/Math.sqrt(d*d+h*h+m*m+g*g);d*=k,h*=k,m*=k,g*=k}}e[t]=d,e[t+1]=h,e[t+2]=m,e[t+3]=g}static multiplyQuaternionsFlat(e,t,r,o,l,u){const c=r[o],d=r[o+1],h=r[o+2],m=r[o+3],g=l[u],v=l[u+1],S=l[u+2],M=l[u+3];return e[t]=c*M+m*g+d*S-h*v,e[t+1]=d*M+m*v+h*g-c*S,e[t+2]=h*M+m*S+c*v-d*g,e[t+3]=m*M-c*g-d*v-h*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,u=e._order,c=Math.cos,d=Math.sin,h=c(r/2),m=c(o/2),g=c(l/2),v=d(r/2),S=d(o/2),M=d(l/2);switch(u){case"XYZ":this._x=v*m*g+h*S*M,this._y=h*S*g-v*m*M,this._z=h*m*M+v*S*g,this._w=h*m*g-v*S*M;break;case"YXZ":this._x=v*m*g+h*S*M,this._y=h*S*g-v*m*M,this._z=h*m*M-v*S*g,this._w=h*m*g+v*S*M;break;case"ZXY":this._x=v*m*g-h*S*M,this._y=h*S*g+v*m*M,this._z=h*m*M+v*S*g,this._w=h*m*g-v*S*M;break;case"ZYX":this._x=v*m*g-h*S*M,this._y=h*S*g+v*m*M,this._z=h*m*M-v*S*g,this._w=h*m*g+v*S*M;break;case"YZX":this._x=v*m*g+h*S*M,this._y=h*S*g+v*m*M,this._z=h*m*M-v*S*g,this._w=h*m*g-v*S*M;break;case"XZY":this._x=v*m*g-h*S*M,this._y=h*S*g-v*m*M,this._z=h*m*M+v*S*g,this._w=h*m*g+v*S*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],u=t[1],c=t[5],d=t[9],h=t[2],m=t[6],g=t[10],v=r+c+g;if(v>0){const S=.5/Math.sqrt(v+1);this._w=.25/S,this._x=(m-d)*S,this._y=(l-h)*S,this._z=(u-o)*S}else if(r>c&&r>g){const S=2*Math.sqrt(1+r-c-g);this._w=(m-d)/S,this._x=.25*S,this._y=(o+u)/S,this._z=(l+h)/S}else if(c>g){const S=2*Math.sqrt(1+c-r-g);this._w=(l-h)/S,this._x=(o+u)/S,this._y=.25*S,this._z=(d+m)/S}else{const S=2*Math.sqrt(1+g-r-c);this._w=(u-o)/S,this._x=(l+h)/S,this._y=(d+m)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(On(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,u=e._w,c=t._x,d=t._y,h=t._z,m=t._w;return this._x=r*m+u*c+o*h-l*d,this._y=o*m+u*d+l*c-r*h,this._z=l*m+u*h+r*d-o*c,this._w=u*m-r*c-o*d-l*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,o=this._y,l=this._z,u=this._w;let c=u*e._w+r*e._x+o*e._y+l*e._z;if(c<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,c=-c):this.copy(e),c>=1)return this._w=u,this._x=r,this._y=o,this._z=l,this;const d=1-c*c;if(d<=Number.EPSILON){const S=1-t;return this._w=S*u+t*this._w,this._x=S*r+t*this._x,this._y=S*o+t*this._y,this._z=S*l+t*this._z,this.normalize(),this}const h=Math.sqrt(d),m=Math.atan2(h,c),g=Math.sin((1-t)*m)/h,v=Math.sin(t*m)/h;return this._w=u*g+this._w*v,this._x=r*g+this._x*v,this._y=o*g+this._y*v,this._z=l*g+this._z*v,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Z{constructor(e=0,t=0,r=0){Z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,u=e.y,c=e.z,d=e.w,h=2*(u*o-c*r),m=2*(c*t-l*o),g=2*(l*r-u*t);return this.x=t+d*h+u*g-c*m,this.y=r+d*m+c*h-l*g,this.z=o+d*g+l*m-u*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,u=t.x,c=t.y,d=t.z;return this.x=o*d-l*c,this.y=l*u-r*d,this.z=r*c-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return pd.copy(this).projectOnVector(e),this.sub(pd)}reflect(e){return this.sub(pd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(On(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const pd=new Z,$0=new ja;class Xa{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,c=l.count;u<c;u++)e.isMesh===!0?e.getVertexPosition(u,vi):vi.fromBufferAttribute(l,u),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ou.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),ou.copy(r.boundingBox)),ou.applyMatrix4(e.matrixWorld),this.union(ou)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(va),au.subVectors(this.max,va),to.subVectors(e.a,va),no.subVectors(e.b,va),io.subVectors(e.c,va),Ir.subVectors(no,to),Ur.subVectors(io,no),us.subVectors(to,io);let t=[0,-Ir.z,Ir.y,0,-Ur.z,Ur.y,0,-us.z,us.y,Ir.z,0,-Ir.x,Ur.z,0,-Ur.x,us.z,0,-us.x,-Ir.y,Ir.x,0,-Ur.y,Ur.x,0,-us.y,us.x,0];return!md(t,to,no,io,au)||(t=[1,0,0,0,1,0,0,0,1],!md(t,to,no,io,au))?!1:(lu.crossVectors(Ir,Ur),t=[lu.x,lu.y,lu.z],md(t,to,no,io,au))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Qi=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],vi=new Z,ou=new Xa,to=new Z,no=new Z,io=new Z,Ir=new Z,Ur=new Z,us=new Z,va=new Z,au=new Z,lu=new Z,cs=new Z;function md(n,e,t,r,o){for(let l=0,u=n.length-3;l<=u;l+=3){cs.fromArray(n,l);const c=o.x*Math.abs(cs.x)+o.y*Math.abs(cs.y)+o.z*Math.abs(cs.z),d=e.dot(cs),h=t.dot(cs),m=r.dot(cs);if(Math.max(-Math.max(d,h,m),Math.min(d,h,m))>c)return!1}return!0}const WC=new Xa,_a=new Z,gd=new Z;class oc{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):WC.setFromPoints(e).getCenter(r);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_a.subVectors(e,this.center);const t=_a.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(_a,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_a.copy(e.center).add(gd)),this.expandByPoint(_a.copy(e.center).sub(gd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ji=new Z,vd=new Z,uu=new Z,Nr=new Z,_d=new Z,cu=new Z,yd=new Z;class Ox{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){vd.copy(e).add(t).multiplyScalar(.5),uu.copy(t).sub(e).normalize(),Nr.copy(this.origin).sub(vd);const l=e.distanceTo(t)*.5,u=-this.direction.dot(uu),c=Nr.dot(this.direction),d=-Nr.dot(uu),h=Nr.lengthSq(),m=Math.abs(1-u*u);let g,v,S,M;if(m>0)if(g=u*d-c,v=u*c-d,M=l*m,g>=0)if(v>=-M)if(v<=M){const E=1/m;g*=E,v*=E,S=g*(g+u*v+2*c)+v*(u*g+v+2*d)+h}else v=l,g=Math.max(0,-(u*v+c)),S=-g*g+v*(v+2*d)+h;else v=-l,g=Math.max(0,-(u*v+c)),S=-g*g+v*(v+2*d)+h;else v<=-M?(g=Math.max(0,-(-u*l+c)),v=g>0?-l:Math.min(Math.max(-l,-d),l),S=-g*g+v*(v+2*d)+h):v<=M?(g=0,v=Math.min(Math.max(-l,-d),l),S=v*(v+2*d)+h):(g=Math.max(0,-(u*l+c)),v=g>0?l:Math.min(Math.max(-l,-d),l),S=-g*g+v*(v+2*d)+h);else v=u>0?-l:l,g=Math.max(0,-(u*v+c)),S=-g*g+v*(v+2*d)+h;return r&&r.copy(this.origin).addScaledVector(this.direction,g),o&&o.copy(vd).addScaledVector(uu,v),S}intersectSphere(e,t){Ji.subVectors(e.center,this.origin);const r=Ji.dot(this.direction),o=Ji.dot(Ji)-r*r,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),c=r-u,d=r+u;return d<0?null:c<0?this.at(d,t):this.at(c,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,u,c,d;const h=1/this.direction.x,m=1/this.direction.y,g=1/this.direction.z,v=this.origin;return h>=0?(r=(e.min.x-v.x)*h,o=(e.max.x-v.x)*h):(r=(e.max.x-v.x)*h,o=(e.min.x-v.x)*h),m>=0?(l=(e.min.y-v.y)*m,u=(e.max.y-v.y)*m):(l=(e.max.y-v.y)*m,u=(e.min.y-v.y)*m),r>u||l>o||((l>r||isNaN(r))&&(r=l),(u<o||isNaN(o))&&(o=u),g>=0?(c=(e.min.z-v.z)*g,d=(e.max.z-v.z)*g):(c=(e.max.z-v.z)*g,d=(e.min.z-v.z)*g),r>d||c>o)||((c>r||r!==r)&&(r=c),(d<o||o!==o)&&(o=d),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,r,o,l){_d.subVectors(t,e),cu.subVectors(r,e),yd.crossVectors(_d,cu);let u=this.direction.dot(yd),c;if(u>0){if(o)return null;c=1}else if(u<0)c=-1,u=-u;else return null;Nr.subVectors(this.origin,e);const d=c*this.direction.dot(cu.crossVectors(Nr,cu));if(d<0)return null;const h=c*this.direction.dot(_d.cross(Nr));if(h<0||d+h>u)return null;const m=-c*Nr.dot(yd);return m<0?null:this.at(m/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Yt{constructor(e,t,r,o,l,u,c,d,h,m,g,v,S,M,E,x){Yt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,c,d,h,m,g,v,S,M,E,x)}set(e,t,r,o,l,u,c,d,h,m,g,v,S,M,E,x){const y=this.elements;return y[0]=e,y[4]=t,y[8]=r,y[12]=o,y[1]=l,y[5]=u,y[9]=c,y[13]=d,y[2]=h,y[6]=m,y[10]=g,y[14]=v,y[3]=S,y[7]=M,y[11]=E,y[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,o=1/ro.setFromMatrixColumn(e,0).length(),l=1/ro.setFromMatrixColumn(e,1).length(),u=1/ro.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,u=Math.cos(r),c=Math.sin(r),d=Math.cos(o),h=Math.sin(o),m=Math.cos(l),g=Math.sin(l);if(e.order==="XYZ"){const v=u*m,S=u*g,M=c*m,E=c*g;t[0]=d*m,t[4]=-d*g,t[8]=h,t[1]=S+M*h,t[5]=v-E*h,t[9]=-c*d,t[2]=E-v*h,t[6]=M+S*h,t[10]=u*d}else if(e.order==="YXZ"){const v=d*m,S=d*g,M=h*m,E=h*g;t[0]=v+E*c,t[4]=M*c-S,t[8]=u*h,t[1]=u*g,t[5]=u*m,t[9]=-c,t[2]=S*c-M,t[6]=E+v*c,t[10]=u*d}else if(e.order==="ZXY"){const v=d*m,S=d*g,M=h*m,E=h*g;t[0]=v-E*c,t[4]=-u*g,t[8]=M+S*c,t[1]=S+M*c,t[5]=u*m,t[9]=E-v*c,t[2]=-u*h,t[6]=c,t[10]=u*d}else if(e.order==="ZYX"){const v=u*m,S=u*g,M=c*m,E=c*g;t[0]=d*m,t[4]=M*h-S,t[8]=v*h+E,t[1]=d*g,t[5]=E*h+v,t[9]=S*h-M,t[2]=-h,t[6]=c*d,t[10]=u*d}else if(e.order==="YZX"){const v=u*d,S=u*h,M=c*d,E=c*h;t[0]=d*m,t[4]=E-v*g,t[8]=M*g+S,t[1]=g,t[5]=u*m,t[9]=-c*m,t[2]=-h*m,t[6]=S*g+M,t[10]=v-E*g}else if(e.order==="XZY"){const v=u*d,S=u*h,M=c*d,E=c*h;t[0]=d*m,t[4]=-g,t[8]=h*m,t[1]=v*g+E,t[5]=u*m,t[9]=S*g-M,t[2]=M*g-S,t[6]=c*m,t[10]=E*g+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jC,e,XC)}lookAt(e,t,r){const o=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),Fr.crossVectors(r,jn),Fr.lengthSq()===0&&(Math.abs(r.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),Fr.crossVectors(r,jn)),Fr.normalize(),fu.crossVectors(jn,Fr),o[0]=Fr.x,o[4]=fu.x,o[8]=jn.x,o[1]=Fr.y,o[5]=fu.y,o[9]=jn.y,o[2]=Fr.z,o[6]=fu.z,o[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],c=r[4],d=r[8],h=r[12],m=r[1],g=r[5],v=r[9],S=r[13],M=r[2],E=r[6],x=r[10],y=r[14],R=r[3],b=r[7],A=r[11],k=r[15],U=o[0],N=o[4],F=o[8],D=o[12],w=o[1],B=o[5],Q=o[9],q=o[13],ce=o[2],pe=o[6],ue=o[10],se=o[14],V=o[3],le=o[7],oe=o[11],O=o[15];return l[0]=u*U+c*w+d*ce+h*V,l[4]=u*N+c*B+d*pe+h*le,l[8]=u*F+c*Q+d*ue+h*oe,l[12]=u*D+c*q+d*se+h*O,l[1]=m*U+g*w+v*ce+S*V,l[5]=m*N+g*B+v*pe+S*le,l[9]=m*F+g*Q+v*ue+S*oe,l[13]=m*D+g*q+v*se+S*O,l[2]=M*U+E*w+x*ce+y*V,l[6]=M*N+E*B+x*pe+y*le,l[10]=M*F+E*Q+x*ue+y*oe,l[14]=M*D+E*q+x*se+y*O,l[3]=R*U+b*w+A*ce+k*V,l[7]=R*N+b*B+A*pe+k*le,l[11]=R*F+b*Q+A*ue+k*oe,l[15]=R*D+b*q+A*se+k*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],u=e[1],c=e[5],d=e[9],h=e[13],m=e[2],g=e[6],v=e[10],S=e[14],M=e[3],E=e[7],x=e[11],y=e[15];return M*(+l*d*g-o*h*g-l*c*v+r*h*v+o*c*S-r*d*S)+E*(+t*d*S-t*h*v+l*u*v-o*u*S+o*h*m-l*d*m)+x*(+t*h*g-t*c*S-l*u*g+r*u*S+l*c*m-r*h*m)+y*(-o*c*m-t*d*g+t*c*v+o*u*g-r*u*v+r*d*m)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],c=e[5],d=e[6],h=e[7],m=e[8],g=e[9],v=e[10],S=e[11],M=e[12],E=e[13],x=e[14],y=e[15],R=g*x*h-E*v*h+E*d*S-c*x*S-g*d*y+c*v*y,b=M*v*h-m*x*h-M*d*S+u*x*S+m*d*y-u*v*y,A=m*E*h-M*g*h+M*c*S-u*E*S-m*c*y+u*g*y,k=M*g*d-m*E*d-M*c*v+u*E*v+m*c*x-u*g*x,U=t*R+r*b+o*A+l*k;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/U;return e[0]=R*N,e[1]=(E*v*l-g*x*l-E*o*S+r*x*S+g*o*y-r*v*y)*N,e[2]=(c*x*l-E*d*l+E*o*h-r*x*h-c*o*y+r*d*y)*N,e[3]=(g*d*l-c*v*l-g*o*h+r*v*h+c*o*S-r*d*S)*N,e[4]=b*N,e[5]=(m*x*l-M*v*l+M*o*S-t*x*S-m*o*y+t*v*y)*N,e[6]=(M*d*l-u*x*l-M*o*h+t*x*h+u*o*y-t*d*y)*N,e[7]=(u*v*l-m*d*l+m*o*h-t*v*h-u*o*S+t*d*S)*N,e[8]=A*N,e[9]=(M*g*l-m*E*l-M*r*S+t*E*S+m*r*y-t*g*y)*N,e[10]=(u*E*l-M*c*l+M*r*h-t*E*h-u*r*y+t*c*y)*N,e[11]=(m*c*l-u*g*l-m*r*h+t*g*h+u*r*S-t*c*S)*N,e[12]=k*N,e[13]=(m*E*o-M*g*o+M*r*v-t*E*v-m*r*x+t*g*x)*N,e[14]=(M*c*o-u*E*o-M*r*d+t*E*d+u*r*x-t*c*x)*N,e[15]=(u*g*o-m*c*o+m*r*d-t*g*d-u*r*v+t*c*v)*N,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,u=e.x,c=e.y,d=e.z,h=l*u,m=l*c;return this.set(h*u+r,h*c-o*d,h*d+o*c,0,h*c+o*d,m*c+r,m*d-o*u,0,h*d-o*c,m*d+o*u,l*d*d+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,u){return this.set(1,r,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,u=t._y,c=t._z,d=t._w,h=l+l,m=u+u,g=c+c,v=l*h,S=l*m,M=l*g,E=u*m,x=u*g,y=c*g,R=d*h,b=d*m,A=d*g,k=r.x,U=r.y,N=r.z;return o[0]=(1-(E+y))*k,o[1]=(S+A)*k,o[2]=(M-b)*k,o[3]=0,o[4]=(S-A)*U,o[5]=(1-(v+y))*U,o[6]=(x+R)*U,o[7]=0,o[8]=(M+b)*N,o[9]=(x-R)*N,o[10]=(1-(v+E))*N,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;let l=ro.set(o[0],o[1],o[2]).length();const u=ro.set(o[4],o[5],o[6]).length(),c=ro.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],_i.copy(this);const h=1/l,m=1/u,g=1/c;return _i.elements[0]*=h,_i.elements[1]*=h,_i.elements[2]*=h,_i.elements[4]*=m,_i.elements[5]*=m,_i.elements[6]*=m,_i.elements[8]*=g,_i.elements[9]*=g,_i.elements[10]*=g,t.setFromRotationMatrix(_i),r.x=l,r.y=u,r.z=c,this}makePerspective(e,t,r,o,l,u,c=or){const d=this.elements,h=2*l/(t-e),m=2*l/(r-o),g=(t+e)/(t-e),v=(r+o)/(r-o);let S,M;if(c===or)S=-(u+l)/(u-l),M=-2*u*l/(u-l);else if(c===qu)S=-u/(u-l),M=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return d[0]=h,d[4]=0,d[8]=g,d[12]=0,d[1]=0,d[5]=m,d[9]=v,d[13]=0,d[2]=0,d[6]=0,d[10]=S,d[14]=M,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,r,o,l,u,c=or){const d=this.elements,h=1/(t-e),m=1/(r-o),g=1/(u-l),v=(t+e)*h,S=(r+o)*m;let M,E;if(c===or)M=(u+l)*g,E=-2*g;else if(c===qu)M=l*g,E=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return d[0]=2*h,d[4]=0,d[8]=0,d[12]=-v,d[1]=0,d[5]=2*m,d[9]=0,d[13]=-S,d[2]=0,d[6]=0,d[10]=E,d[14]=-M,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const ro=new Z,_i=new Yt,jC=new Z(0,0,0),XC=new Z(1,1,1),Fr=new Z,fu=new Z,jn=new Z,K0=new Yt,Z0=new ja;class fr{constructor(e=0,t=0,r=0,o=fr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],u=o[4],c=o[8],d=o[1],h=o[5],m=o[9],g=o[2],v=o[6],S=o[10];switch(t){case"XYZ":this._y=Math.asin(On(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-m,S),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(v,h),this._z=0);break;case"YXZ":this._x=Math.asin(-On(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(c,S),this._z=Math.atan2(d,h)):(this._y=Math.atan2(-g,l),this._z=0);break;case"ZXY":this._x=Math.asin(On(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-g,S),this._z=Math.atan2(-u,h)):(this._y=0,this._z=Math.atan2(d,l));break;case"ZYX":this._y=Math.asin(-On(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(v,S),this._z=Math.atan2(d,l)):(this._x=0,this._z=Math.atan2(-u,h));break;case"YZX":this._z=Math.asin(On(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-m,h),this._y=Math.atan2(-g,l)):(this._x=0,this._y=Math.atan2(c,S));break;case"XZY":this._z=Math.asin(-On(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(v,h),this._y=Math.atan2(c,l)):(this._x=Math.atan2(-m,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return K0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(K0,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Z0.setFromEuler(this),this.setFromQuaternion(Z0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fr.DEFAULT_ORDER="XYZ";class kx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let YC=0;const Q0=new Z,so=new ja,er=new Yt,du=new Z,ya=new Z,qC=new Z,$C=new ja,J0=new Z(1,0,0),e_=new Z(0,1,0),t_=new Z(0,0,1),n_={type:"added"},KC={type:"removed"},oo={type:"childadded",child:null},xd={type:"childremoved",child:null};class zn extends Uo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:YC++}),this.uuid=Wa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zn.DEFAULT_UP.clone();const e=new Z,t=new fr,r=new ja,o=new Z(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Yt},normalMatrix:{value:new lt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=zn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.multiply(so),this}rotateOnWorldAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.premultiply(so),this}rotateX(e){return this.rotateOnAxis(J0,e)}rotateY(e){return this.rotateOnAxis(e_,e)}rotateZ(e){return this.rotateOnAxis(t_,e)}translateOnAxis(e,t){return Q0.copy(e).applyQuaternion(this.quaternion),this.position.add(Q0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(J0,e)}translateY(e){return this.translateOnAxis(e_,e)}translateZ(e){return this.translateOnAxis(t_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(er.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?du.copy(e):du.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?er.lookAt(ya,du,this.up):er.lookAt(du,ya,this.up),this.quaternion.setFromRotationMatrix(er),o&&(er.extractRotation(o.matrixWorld),so.setFromRotationMatrix(er),this.quaternion.premultiply(so.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(n_),oo.child=e,this.dispatchEvent(oo),oo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(KC),xd.child=e,this.dispatchEvent(xd),xd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),er.multiply(e.parent.matrixWorld)),e.applyMatrix4(er),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(n_),oo.child=e,this.dispatchEvent(oo),oo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,e,qC),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,$C,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(c=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(c,d){return c[d.uuid]===void 0&&(c[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const d=c.shapes;if(Array.isArray(d))for(let h=0,m=d.length;h<m;h++){const g=d[h];l(e.shapes,g)}else l(e.shapes,d)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let d=0,h=this.material.length;d<h;d++)c.push(l(e.materials,this.material[d]));o.material=c}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let c=0;c<this.children.length;c++)o.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let c=0;c<this.animations.length;c++){const d=this.animations[c];o.animations.push(l(e.animations,d))}}if(t){const c=u(e.geometries),d=u(e.materials),h=u(e.textures),m=u(e.images),g=u(e.shapes),v=u(e.skeletons),S=u(e.animations),M=u(e.nodes);c.length>0&&(r.geometries=c),d.length>0&&(r.materials=d),h.length>0&&(r.textures=h),m.length>0&&(r.images=m),g.length>0&&(r.shapes=g),v.length>0&&(r.skeletons=v),S.length>0&&(r.animations=S),M.length>0&&(r.nodes=M)}return r.object=o,r;function u(c){const d=[];for(const h in c){const m=c[h];delete m.metadata,d.push(m)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}zn.DEFAULT_UP=new Z(0,1,0);zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yi=new Z,tr=new Z,Sd=new Z,nr=new Z,ao=new Z,lo=new Z,i_=new Z,Md=new Z,Ed=new Z,Td=new Z,wd=new Xt,Ad=new Xt,Cd=new Xt;class Si{constructor(e=new Z,t=new Z,r=new Z){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),yi.subVectors(e,t),o.cross(yi);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){yi.subVectors(o,t),tr.subVectors(r,t),Sd.subVectors(e,t);const u=yi.dot(yi),c=yi.dot(tr),d=yi.dot(Sd),h=tr.dot(tr),m=tr.dot(Sd),g=u*h-c*c;if(g===0)return l.set(0,0,0),null;const v=1/g,S=(h*d-c*m)*v,M=(u*m-c*d)*v;return l.set(1-S-M,M,S)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,nr)===null?!1:nr.x>=0&&nr.y>=0&&nr.x+nr.y<=1}static getInterpolation(e,t,r,o,l,u,c,d){return this.getBarycoord(e,t,r,o,nr)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(l,nr.x),d.addScaledVector(u,nr.y),d.addScaledVector(c,nr.z),d)}static getInterpolatedAttribute(e,t,r,o,l,u){return wd.setScalar(0),Ad.setScalar(0),Cd.setScalar(0),wd.fromBufferAttribute(e,t),Ad.fromBufferAttribute(e,r),Cd.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(wd,l.x),u.addScaledVector(Ad,l.y),u.addScaledVector(Cd,l.z),u}static isFrontFacing(e,t,r,o){return yi.subVectors(r,t),tr.subVectors(e,t),yi.cross(tr).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),tr.subVectors(this.a,this.b),yi.cross(tr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Si.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return Si.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return Si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let u,c;ao.subVectors(o,r),lo.subVectors(l,r),Md.subVectors(e,r);const d=ao.dot(Md),h=lo.dot(Md);if(d<=0&&h<=0)return t.copy(r);Ed.subVectors(e,o);const m=ao.dot(Ed),g=lo.dot(Ed);if(m>=0&&g<=m)return t.copy(o);const v=d*g-m*h;if(v<=0&&d>=0&&m<=0)return u=d/(d-m),t.copy(r).addScaledVector(ao,u);Td.subVectors(e,l);const S=ao.dot(Td),M=lo.dot(Td);if(M>=0&&S<=M)return t.copy(l);const E=S*h-d*M;if(E<=0&&h>=0&&M<=0)return c=h/(h-M),t.copy(r).addScaledVector(lo,c);const x=m*M-S*g;if(x<=0&&g-m>=0&&S-M>=0)return i_.subVectors(l,o),c=(g-m)/(g-m+(S-M)),t.copy(o).addScaledVector(i_,c);const y=1/(x+E+v);return u=E*y,c=v*y,t.copy(r).addScaledVector(ao,u).addScaledVector(lo,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Bx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Or={h:0,s:0,l:0},hu={h:0,s:0,l:0};function Rd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Tt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=oi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.toWorkingColorSpace(this,t),this}setRGB(e,t,r,o=xt.workingColorSpace){return this.r=e,this.g=t,this.b=r,xt.toWorkingColorSpace(this,o),this}setHSL(e,t,r,o=xt.workingColorSpace){if(e=UC(e,1),t=On(t,0,1),r=On(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=Rd(u,l,e+1/3),this.g=Rd(u,l,e),this.b=Rd(u,l,e-1/3)}return xt.toWorkingColorSpace(this,o),this}setStyle(e,t=oi){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],c=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=oi){const r=Bx[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}copyLinearToSRGB(e){return this.r=Mo(e.r),this.g=Mo(e.g),this.b=Mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=oi){return xt.fromWorkingColorSpace(yn.copy(this),e),Math.round(On(yn.r*255,0,255))*65536+Math.round(On(yn.g*255,0,255))*256+Math.round(On(yn.b*255,0,255))}getHexString(e=oi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.fromWorkingColorSpace(yn.copy(this),t);const r=yn.r,o=yn.g,l=yn.b,u=Math.max(r,o,l),c=Math.min(r,o,l);let d,h;const m=(c+u)/2;if(c===u)d=0,h=0;else{const g=u-c;switch(h=m<=.5?g/(u+c):g/(2-u-c),u){case r:d=(o-l)/g+(o<l?6:0);break;case o:d=(l-r)/g+2;break;case l:d=(r-o)/g+4;break}d/=6}return e.h=d,e.s=h,e.l=m,e}getRGB(e,t=xt.workingColorSpace){return xt.fromWorkingColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=oi){xt.fromWorkingColorSpace(yn.copy(this),e);const t=yn.r,r=yn.g,o=yn.b;return e!==oi?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Or),this.setHSL(Or.h+e,Or.s+t,Or.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Or),e.getHSL(hu);const r=fd(Or.h,hu.h,t),o=fd(Or.s,hu.s,t),l=fd(Or.l,hu.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new Tt;Tt.NAMES=Bx;let ZC=0;class Ya extends Uo{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ZC++}),this.uuid=Wa(),this.name="",this.blending=xo,this.side=jr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nh,this.blendDst=ih,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=wo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=z0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Js,this.stencilZFail=Js,this.stencilZPass=Js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==xo&&(r.blending=this.blending),this.side!==jr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==nh&&(r.blendSrc=this.blendSrc),this.blendDst!==ih&&(r.blendDst=this.blendDst),this.blendEquation!==ys&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==wo&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==z0&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Js&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Js&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Js&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const u=[];for(const c in l){const d=l[c];delete d.metadata,u.push(d)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Lp extends Ya{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fr,this.combine=Sx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const $t=new Z,pu=new Ct;class li{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=V0,this.updateRanges=[],this.gpuType=sr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)pu.fromBufferAttribute(this,t),pu.applyMatrix3(e),this.setXY(t,pu.x,pu.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=ga(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Fn(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ga(t,this.array)),t}setX(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ga(t,this.array)),t}setY(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ga(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ga(t,this.array)),t}setW(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),r=Fn(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),r=Fn(r,this.array),o=Fn(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),r=Fn(r,this.array),o=Fn(o,this.array),l=Fn(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==V0&&(e.usage=this.usage),e}}class zx extends li{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class Vx extends li{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Yn extends li{constructor(e,t,r){super(new Float32Array(e),t,r)}}let QC=0;const ri=new Yt,Pd=new zn,uo=new Z,Xn=new Xa,xa=new Xa,ln=new Z;class Ti extends Uo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:QC++}),this.uuid=Wa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ux(e)?Vx:zx)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new lt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,r){return ri.makeTranslation(e,t,r),this.applyMatrix4(ri),this}scale(e,t,r){return ri.makeScale(e,t,r),this.applyMatrix4(ri),this}lookAt(e){return Pd.lookAt(e),Pd.updateMatrix(),this.applyMatrix4(Pd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Yn(r,3))}else{for(let r=0,o=t.count;r<o;r++){const l=e[r];t.setXYZ(r,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];Xn.setFromBufferAttribute(l),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){const r=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const c=t[l];xa.setFromBufferAttribute(c),this.morphTargetsRelative?(ln.addVectors(Xn.min,xa.min),Xn.expandByPoint(ln),ln.addVectors(Xn.max,xa.max),Xn.expandByPoint(ln)):(Xn.expandByPoint(xa.min),Xn.expandByPoint(xa.max))}Xn.getCenter(r);let o=0;for(let l=0,u=e.count;l<u;l++)ln.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(ln));if(t)for(let l=0,u=t.length;l<u;l++){const c=t[l],d=this.morphTargetsRelative;for(let h=0,m=c.count;h<m;h++)ln.fromBufferAttribute(c,h),d&&(uo.fromBufferAttribute(e,h),ln.add(uo)),o=Math.max(o,r.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new li(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),c=[],d=[];for(let F=0;F<r.count;F++)c[F]=new Z,d[F]=new Z;const h=new Z,m=new Z,g=new Z,v=new Ct,S=new Ct,M=new Ct,E=new Z,x=new Z;function y(F,D,w){h.fromBufferAttribute(r,F),m.fromBufferAttribute(r,D),g.fromBufferAttribute(r,w),v.fromBufferAttribute(l,F),S.fromBufferAttribute(l,D),M.fromBufferAttribute(l,w),m.sub(h),g.sub(h),S.sub(v),M.sub(v);const B=1/(S.x*M.y-M.x*S.y);isFinite(B)&&(E.copy(m).multiplyScalar(M.y).addScaledVector(g,-S.y).multiplyScalar(B),x.copy(g).multiplyScalar(S.x).addScaledVector(m,-M.x).multiplyScalar(B),c[F].add(E),c[D].add(E),c[w].add(E),d[F].add(x),d[D].add(x),d[w].add(x))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let F=0,D=R.length;F<D;++F){const w=R[F],B=w.start,Q=w.count;for(let q=B,ce=B+Q;q<ce;q+=3)y(e.getX(q+0),e.getX(q+1),e.getX(q+2))}const b=new Z,A=new Z,k=new Z,U=new Z;function N(F){k.fromBufferAttribute(o,F),U.copy(k);const D=c[F];b.copy(D),b.sub(k.multiplyScalar(k.dot(D))).normalize(),A.crossVectors(U,D);const B=A.dot(d[F])<0?-1:1;u.setXYZW(F,b.x,b.y,b.z,B)}for(let F=0,D=R.length;F<D;++F){const w=R[F],B=w.start,Q=w.count;for(let q=B,ce=B+Q;q<ce;q+=3)N(e.getX(q+0)),N(e.getX(q+1)),N(e.getX(q+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new li(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let v=0,S=r.count;v<S;v++)r.setXYZ(v,0,0,0);const o=new Z,l=new Z,u=new Z,c=new Z,d=new Z,h=new Z,m=new Z,g=new Z;if(e)for(let v=0,S=e.count;v<S;v+=3){const M=e.getX(v+0),E=e.getX(v+1),x=e.getX(v+2);o.fromBufferAttribute(t,M),l.fromBufferAttribute(t,E),u.fromBufferAttribute(t,x),m.subVectors(u,l),g.subVectors(o,l),m.cross(g),c.fromBufferAttribute(r,M),d.fromBufferAttribute(r,E),h.fromBufferAttribute(r,x),c.add(m),d.add(m),h.add(m),r.setXYZ(M,c.x,c.y,c.z),r.setXYZ(E,d.x,d.y,d.z),r.setXYZ(x,h.x,h.y,h.z)}else for(let v=0,S=t.count;v<S;v+=3)o.fromBufferAttribute(t,v+0),l.fromBufferAttribute(t,v+1),u.fromBufferAttribute(t,v+2),m.subVectors(u,l),g.subVectors(o,l),m.cross(g),r.setXYZ(v+0,m.x,m.y,m.z),r.setXYZ(v+1,m.x,m.y,m.z),r.setXYZ(v+2,m.x,m.y,m.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(c,d){const h=c.array,m=c.itemSize,g=c.normalized,v=new h.constructor(d.length*m);let S=0,M=0;for(let E=0,x=d.length;E<x;E++){c.isInterleavedBufferAttribute?S=d[E]*c.data.stride+c.offset:S=d[E]*m;for(let y=0;y<m;y++)v[M++]=h[S++]}return new li(v,m,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ti,r=this.index.array,o=this.attributes;for(const c in o){const d=o[c],h=e(d,r);t.setAttribute(c,h)}const l=this.morphAttributes;for(const c in l){const d=[],h=l[c];for(let m=0,g=h.length;m<g;m++){const v=h[m],S=e(v,r);d.push(S)}t.morphAttributes[c]=d}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let c=0,d=u.length;c<d;c++){const h=u[c];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const d=this.parameters;for(const h in d)d[h]!==void 0&&(e[h]=d[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const d in r){const h=r[d];e.data.attributes[d]=h.toJSON(e.data)}const o={};let l=!1;for(const d in this.morphAttributes){const h=this.morphAttributes[d],m=[];for(let g=0,v=h.length;g<v;g++){const S=h[g];m.push(S.toJSON(e.data))}m.length>0&&(o[d]=m,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const c=this.boundingSphere;return c!==null&&(e.data.boundingSphere={center:c.center.toArray(),radius:c.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const o=e.attributes;for(const h in o){const m=o[h];this.setAttribute(h,m.clone(t))}const l=e.morphAttributes;for(const h in l){const m=[],g=l[h];for(let v=0,S=g.length;v<S;v++)m.push(g[v].clone(t));this.morphAttributes[h]=m}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let h=0,m=u.length;h<m;h++){const g=u[h];this.addGroup(g.start,g.count,g.materialIndex)}const c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const r_=new Yt,fs=new Ox,mu=new oc,s_=new Z,gu=new Z,vu=new Z,_u=new Z,bd=new Z,yu=new Z,o_=new Z,xu=new Z;class Fi extends zn{constructor(e=new Ti,t=new Lp){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const c=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const c=this.morphTargetInfluences;if(l&&c){yu.set(0,0,0);for(let d=0,h=l.length;d<h;d++){const m=c[d],g=l[d];m!==0&&(bd.fromBufferAttribute(g,e),u?yu.addScaledVector(bd,m):yu.addScaledVector(bd.sub(t),m))}t.add(yu)}return t}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),mu.copy(r.boundingSphere),mu.applyMatrix4(l),fs.copy(e.ray).recast(e.near),!(mu.containsPoint(fs.origin)===!1&&(fs.intersectSphere(mu,s_)===null||fs.origin.distanceToSquared(s_)>(e.far-e.near)**2))&&(r_.copy(l).invert(),fs.copy(e.ray).applyMatrix4(r_),!(r.boundingBox!==null&&fs.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,r){let o;const l=this.geometry,u=this.material,c=l.index,d=l.attributes.position,h=l.attributes.uv,m=l.attributes.uv1,g=l.attributes.normal,v=l.groups,S=l.drawRange;if(c!==null)if(Array.isArray(u))for(let M=0,E=v.length;M<E;M++){const x=v[M],y=u[x.materialIndex],R=Math.max(x.start,S.start),b=Math.min(c.count,Math.min(x.start+x.count,S.start+S.count));for(let A=R,k=b;A<k;A+=3){const U=c.getX(A),N=c.getX(A+1),F=c.getX(A+2);o=Su(this,y,e,r,h,m,g,U,N,F),o&&(o.faceIndex=Math.floor(A/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{const M=Math.max(0,S.start),E=Math.min(c.count,S.start+S.count);for(let x=M,y=E;x<y;x+=3){const R=c.getX(x),b=c.getX(x+1),A=c.getX(x+2);o=Su(this,u,e,r,h,m,g,R,b,A),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}else if(d!==void 0)if(Array.isArray(u))for(let M=0,E=v.length;M<E;M++){const x=v[M],y=u[x.materialIndex],R=Math.max(x.start,S.start),b=Math.min(d.count,Math.min(x.start+x.count,S.start+S.count));for(let A=R,k=b;A<k;A+=3){const U=A,N=A+1,F=A+2;o=Su(this,y,e,r,h,m,g,U,N,F),o&&(o.faceIndex=Math.floor(A/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{const M=Math.max(0,S.start),E=Math.min(d.count,S.start+S.count);for(let x=M,y=E;x<y;x+=3){const R=x,b=x+1,A=x+2;o=Su(this,u,e,r,h,m,g,R,b,A),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}}}function JC(n,e,t,r,o,l,u,c){let d;if(e.side===kn?d=r.intersectTriangle(u,l,o,!0,c):d=r.intersectTriangle(o,l,u,e.side===jr,c),d===null)return null;xu.copy(c),xu.applyMatrix4(n.matrixWorld);const h=t.ray.origin.distanceTo(xu);return h<t.near||h>t.far?null:{distance:h,point:xu.clone(),object:n}}function Su(n,e,t,r,o,l,u,c,d,h){n.getVertexPosition(c,gu),n.getVertexPosition(d,vu),n.getVertexPosition(h,_u);const m=JC(n,e,t,r,gu,vu,_u,o_);if(m){const g=new Z;Si.getBarycoord(o_,gu,vu,_u,g),o&&(m.uv=Si.getInterpolatedAttribute(o,c,d,h,g,new Ct)),l&&(m.uv1=Si.getInterpolatedAttribute(l,c,d,h,g,new Ct)),u&&(m.normal=Si.getInterpolatedAttribute(u,c,d,h,g,new Z),m.normal.dot(r.direction)>0&&m.normal.multiplyScalar(-1));const v={a:c,b:d,c:h,normal:new Z,materialIndex:0};Si.getNormal(gu,vu,_u,v.normal),m.face=v,m.barycoord=g}return m}class qa extends Ti{constructor(e=1,t=1,r=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:u};const c=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const d=[],h=[],m=[],g=[];let v=0,S=0;M("z","y","x",-1,-1,r,t,e,u,l,0),M("z","y","x",1,-1,r,t,-e,u,l,1),M("x","z","y",1,1,e,r,t,o,u,2),M("x","z","y",1,-1,e,r,-t,o,u,3),M("x","y","z",1,-1,e,t,r,o,l,4),M("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(d),this.setAttribute("position",new Yn(h,3)),this.setAttribute("normal",new Yn(m,3)),this.setAttribute("uv",new Yn(g,2));function M(E,x,y,R,b,A,k,U,N,F,D){const w=A/N,B=k/F,Q=A/2,q=k/2,ce=U/2,pe=N+1,ue=F+1;let se=0,V=0;const le=new Z;for(let oe=0;oe<ue;oe++){const O=oe*B-q;for(let ie=0;ie<pe;ie++){const Ue=ie*w-Q;le[E]=Ue*R,le[x]=O*b,le[y]=ce,h.push(le.x,le.y,le.z),le[E]=0,le[x]=0,le[y]=U>0?1:-1,m.push(le.x,le.y,le.z),g.push(ie/N),g.push(1-oe/F),se+=1}}for(let oe=0;oe<F;oe++)for(let O=0;O<N;O++){const ie=v+O+pe*oe,Ue=v+O+pe*(oe+1),J=v+(O+1)+pe*(oe+1),fe=v+(O+1)+pe*oe;d.push(ie,Ue,fe),d.push(Ue,J,fe),V+=6}c.addGroup(S,V,D),S+=V,v+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qa(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function bo(n){const e={};for(const t in n){e[t]={};for(const r in n[t]){const o=n[t][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone():Array.isArray(o)?e[t][r]=o.slice():e[t][r]=o}}return e}function An(n){const e={};for(let t=0;t<n.length;t++){const r=bo(n[t]);for(const o in r)e[o]=r[o]}return e}function eR(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Hx(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}const tR={clone:bo,merge:An};var nR=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,iR=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xr extends Ya{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nR,this.fragmentShader=iR,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bo(e.uniforms),this.uniformsGroups=eR(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class Gx extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=or}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const kr=new Z,a_=new Ct,l_=new Ct;class ai extends Gx{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Vh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(cd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vh*2*Math.atan(Math.tan(cd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){kr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(kr.x,kr.y).multiplyScalar(-e/kr.z),kr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(kr.x,kr.y).multiplyScalar(-e/kr.z)}getViewSize(e,t){return this.getViewBounds(e,a_,l_),t.subVectors(l_,a_)}setViewOffset(e,t,r,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(cd*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const d=u.fullWidth,h=u.fullHeight;l+=u.offsetX*o/d,t-=u.offsetY*r/h,o*=u.width/d,r*=u.height/h}const c=this.filmOffset;c!==0&&(l+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const co=-90,fo=1;class rR extends zn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new ai(co,fo,e,t);o.layers=this.layers,this.add(o);const l=new ai(co,fo,e,t);l.layers=this.layers,this.add(l);const u=new ai(co,fo,e,t);u.layers=this.layers,this.add(u);const c=new ai(co,fo,e,t);c.layers=this.layers,this.add(c);const d=new ai(co,fo,e,t);d.layers=this.layers,this.add(d);const h=new ai(co,fo,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,u,c,d]=t;for(const h of t)this.remove(h);if(e===or)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===qu)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,c,d,h,m]=this.children,g=e.getRenderTarget(),v=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const E=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(t,l),e.setRenderTarget(r,1,o),e.render(t,u),e.setRenderTarget(r,2,o),e.render(t,c),e.setRenderTarget(r,3,o),e.render(t,d),e.setRenderTarget(r,4,o),e.render(t,h),r.texture.generateMipmaps=E,e.setRenderTarget(r,5,o),e.render(t,m),e.setRenderTarget(g,v,S),e.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class Wx extends Bn{constructor(e,t,r,o,l,u,c,d,h,m){e=e!==void 0?e:[],t=t!==void 0?t:Ao,super(e,t,r,o,l,u,c,d,h,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class sR extends Cs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new Wx(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ni}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new qa(5,5,5),l=new Xr({name:"CubemapFromEquirect",uniforms:bo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:kn,blending:Hr});l.uniforms.tEquirect.value=t;const u=new Fi(o,l),c=t.minFilter;return t.minFilter===Es&&(t.minFilter=Ni),new rR(1,10,this).update(e,u),t.minFilter=c,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,r,o){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(l)}}const Dd=new Z,oR=new Z,aR=new lt;class vs{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=Dd.subVectors(r,t).cross(oR.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(Dd),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||aR.getNormalMatrix(e),o=this.coplanarPoint(Dd).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ds=new oc,Mu=new Z;class jx{constructor(e=new vs,t=new vs,r=new vs,o=new vs,l=new vs,u=new vs){this.planes=[e,t,r,o,l,u]}set(e,t,r,o,l,u){const c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(r),c[3].copy(o),c[4].copy(l),c[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=or){const r=this.planes,o=e.elements,l=o[0],u=o[1],c=o[2],d=o[3],h=o[4],m=o[5],g=o[6],v=o[7],S=o[8],M=o[9],E=o[10],x=o[11],y=o[12],R=o[13],b=o[14],A=o[15];if(r[0].setComponents(d-l,v-h,x-S,A-y).normalize(),r[1].setComponents(d+l,v+h,x+S,A+y).normalize(),r[2].setComponents(d+u,v+m,x+M,A+R).normalize(),r[3].setComponents(d-u,v-m,x-M,A-R).normalize(),r[4].setComponents(d-c,v-g,x-E,A-b).normalize(),t===or)r[5].setComponents(d+c,v+g,x+E,A+b).normalize();else if(t===qu)r[5].setComponents(c,g,E,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){return ds.center.set(0,0,0),ds.radius=.7071067811865476,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(Mu.x=o.normal.x>0?e.max.x:e.min.x,Mu.y=o.normal.y>0?e.max.y:e.min.y,Mu.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Mu)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Xx(){let n=null,e=!1,t=null,r=null;function o(l,u){t(l,u),r=n.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(r=n.requestAnimationFrame(o),e=!0)},stop:function(){n.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){n=l}}}function lR(n){const e=new WeakMap;function t(c,d){const h=c.array,m=c.usage,g=h.byteLength,v=n.createBuffer();n.bindBuffer(d,v),n.bufferData(d,h,m),c.onUploadCallback();let S;if(h instanceof Float32Array)S=n.FLOAT;else if(h instanceof Uint16Array)c.isFloat16BufferAttribute?S=n.HALF_FLOAT:S=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)S=n.SHORT;else if(h instanceof Uint32Array)S=n.UNSIGNED_INT;else if(h instanceof Int32Array)S=n.INT;else if(h instanceof Int8Array)S=n.BYTE;else if(h instanceof Uint8Array)S=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)S=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:v,type:S,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:g}}function r(c,d,h){const m=d.array,g=d.updateRanges;if(n.bindBuffer(h,c),g.length===0)n.bufferSubData(h,0,m);else{g.sort((S,M)=>S.start-M.start);let v=0;for(let S=1;S<g.length;S++){const M=g[v],E=g[S];E.start<=M.start+M.count+1?M.count=Math.max(M.count,E.start+E.count-M.start):(++v,g[v]=E)}g.length=v+1;for(let S=0,M=g.length;S<M;S++){const E=g[S];n.bufferSubData(h,E.start*m.BYTES_PER_ELEMENT,m,E.start,E.count)}d.clearUpdateRanges()}d.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function l(c){c.isInterleavedBufferAttribute&&(c=c.data);const d=e.get(c);d&&(n.deleteBuffer(d.buffer),e.delete(c))}function u(c,d){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const m=e.get(c);(!m||m.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const h=e.get(c);if(h===void 0)e.set(c,t(c,d));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,c,d),h.version=c.version}}return{get:o,remove:l,update:u}}class ac extends Ti{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,u=t/2,c=Math.floor(r),d=Math.floor(o),h=c+1,m=d+1,g=e/c,v=t/d,S=[],M=[],E=[],x=[];for(let y=0;y<m;y++){const R=y*v-u;for(let b=0;b<h;b++){const A=b*g-l;M.push(A,-R,0),E.push(0,0,1),x.push(b/c),x.push(1-y/d)}}for(let y=0;y<d;y++)for(let R=0;R<c;R++){const b=R+h*y,A=R+h*(y+1),k=R+1+h*(y+1),U=R+1+h*y;S.push(b,A,U),S.push(A,k,U)}this.setIndex(S),this.setAttribute("position",new Yn(M,3)),this.setAttribute("normal",new Yn(E,3)),this.setAttribute("uv",new Yn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ac(e.width,e.height,e.widthSegments,e.heightSegments)}}var uR=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cR=`#ifdef USE_ALPHAHASH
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
#endif`,fR=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dR=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hR=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pR=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mR=`#ifdef USE_AOMAP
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
#endif`,gR=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vR=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,_R=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yR=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xR=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,SR=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,MR=`#ifdef USE_IRIDESCENCE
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
#endif`,ER=`#ifdef USE_BUMPMAP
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
#endif`,TR=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,AR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,CR=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,RR=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,PR=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bR=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,DR=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,LR=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,IR=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,UR=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,NR=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,FR=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,OR=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kR=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,BR="gl_FragColor = linearToOutputTexel( gl_FragColor );",zR=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,VR=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,HR=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,GR=`#ifdef USE_ENVMAP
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
#endif`,WR=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jR=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,XR=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,YR=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qR=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$R=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,KR=`#ifdef USE_GRADIENTMAP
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
}`,ZR=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,QR=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,JR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eP=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,tP=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,nP=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iP=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rP=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sP=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,oP=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,aP=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lP=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,uP=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cP=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fP=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dP=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hP=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pP=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mP=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gP=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vP=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_P=`#if defined( USE_POINTS_UV )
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
#endif`,yP=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xP=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,SP=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,MP=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,EP=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,TP=`#ifdef USE_MORPHTARGETS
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
#endif`,wP=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,AP=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,CP=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,RP=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,PP=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bP=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,DP=`#ifdef USE_NORMALMAP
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
#endif`,LP=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,IP=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,UP=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,NP=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,FP=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,OP=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,kP=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,BP=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zP=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,VP=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,HP=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,GP=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,WP=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,jP=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,XP=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,YP=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,qP=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$P=`#ifdef USE_SKINNING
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
#endif`,KP=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ZP=`#ifdef USE_SKINNING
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
#endif`,QP=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,JP=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nb=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ib=`#ifdef USE_TRANSMISSION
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
#endif`,rb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ob=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ab=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const lb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ub=`uniform sampler2D t2D;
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
}`,cb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,db=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pb=`#include <common>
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
}`,mb=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,gb=`#define DISTANCE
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
}`,vb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,_b=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xb=`uniform float scale;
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
}`,Sb=`uniform vec3 diffuse;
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
}`,Mb=`#include <common>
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
}`,Eb=`uniform vec3 diffuse;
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
}`,Tb=`#define LAMBERT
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
}`,wb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ab=`#define MATCAP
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
}`,Cb=`#define MATCAP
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
}`,Rb=`#define NORMAL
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
}`,Pb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bb=`#define PHONG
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
}`,Db=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Lb=`#define STANDARD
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
}`,Ib=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Ub=`#define TOON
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
}`,Nb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Fb=`uniform float size;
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
}`,Ob=`uniform vec3 diffuse;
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
}`,kb=`#include <common>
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
}`,Bb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,zb=`uniform float rotation;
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
}`,Vb=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:uR,alphahash_pars_fragment:cR,alphamap_fragment:fR,alphamap_pars_fragment:dR,alphatest_fragment:hR,alphatest_pars_fragment:pR,aomap_fragment:mR,aomap_pars_fragment:gR,batching_pars_vertex:vR,batching_vertex:_R,begin_vertex:yR,beginnormal_vertex:xR,bsdfs:SR,iridescence_fragment:MR,bumpmap_pars_fragment:ER,clipping_planes_fragment:TR,clipping_planes_pars_fragment:wR,clipping_planes_pars_vertex:AR,clipping_planes_vertex:CR,color_fragment:RR,color_pars_fragment:PR,color_pars_vertex:bR,color_vertex:DR,common:LR,cube_uv_reflection_fragment:IR,defaultnormal_vertex:UR,displacementmap_pars_vertex:NR,displacementmap_vertex:FR,emissivemap_fragment:OR,emissivemap_pars_fragment:kR,colorspace_fragment:BR,colorspace_pars_fragment:zR,envmap_fragment:VR,envmap_common_pars_fragment:HR,envmap_pars_fragment:GR,envmap_pars_vertex:WR,envmap_physical_pars_fragment:tP,envmap_vertex:jR,fog_vertex:XR,fog_pars_vertex:YR,fog_fragment:qR,fog_pars_fragment:$R,gradientmap_pars_fragment:KR,lightmap_pars_fragment:ZR,lights_lambert_fragment:QR,lights_lambert_pars_fragment:JR,lights_pars_begin:eP,lights_toon_fragment:nP,lights_toon_pars_fragment:iP,lights_phong_fragment:rP,lights_phong_pars_fragment:sP,lights_physical_fragment:oP,lights_physical_pars_fragment:aP,lights_fragment_begin:lP,lights_fragment_maps:uP,lights_fragment_end:cP,logdepthbuf_fragment:fP,logdepthbuf_pars_fragment:dP,logdepthbuf_pars_vertex:hP,logdepthbuf_vertex:pP,map_fragment:mP,map_pars_fragment:gP,map_particle_fragment:vP,map_particle_pars_fragment:_P,metalnessmap_fragment:yP,metalnessmap_pars_fragment:xP,morphinstance_vertex:SP,morphcolor_vertex:MP,morphnormal_vertex:EP,morphtarget_pars_vertex:TP,morphtarget_vertex:wP,normal_fragment_begin:AP,normal_fragment_maps:CP,normal_pars_fragment:RP,normal_pars_vertex:PP,normal_vertex:bP,normalmap_pars_fragment:DP,clearcoat_normal_fragment_begin:LP,clearcoat_normal_fragment_maps:IP,clearcoat_pars_fragment:UP,iridescence_pars_fragment:NP,opaque_fragment:FP,packing:OP,premultiplied_alpha_fragment:kP,project_vertex:BP,dithering_fragment:zP,dithering_pars_fragment:VP,roughnessmap_fragment:HP,roughnessmap_pars_fragment:GP,shadowmap_pars_fragment:WP,shadowmap_pars_vertex:jP,shadowmap_vertex:XP,shadowmask_pars_fragment:YP,skinbase_vertex:qP,skinning_pars_vertex:$P,skinning_vertex:KP,skinnormal_vertex:ZP,specularmap_fragment:QP,specularmap_pars_fragment:JP,tonemapping_fragment:eb,tonemapping_pars_fragment:tb,transmission_fragment:nb,transmission_pars_fragment:ib,uv_pars_fragment:rb,uv_pars_vertex:sb,uv_vertex:ob,worldpos_vertex:ab,background_vert:lb,background_frag:ub,backgroundCube_vert:cb,backgroundCube_frag:fb,cube_vert:db,cube_frag:hb,depth_vert:pb,depth_frag:mb,distanceRGBA_vert:gb,distanceRGBA_frag:vb,equirect_vert:_b,equirect_frag:yb,linedashed_vert:xb,linedashed_frag:Sb,meshbasic_vert:Mb,meshbasic_frag:Eb,meshlambert_vert:Tb,meshlambert_frag:wb,meshmatcap_vert:Ab,meshmatcap_frag:Cb,meshnormal_vert:Rb,meshnormal_frag:Pb,meshphong_vert:bb,meshphong_frag:Db,meshphysical_vert:Lb,meshphysical_frag:Ib,meshtoon_vert:Ub,meshtoon_frag:Nb,points_vert:Fb,points_frag:Ob,shadow_vert:kb,shadow_frag:Bb,sprite_vert:zb,sprite_frag:Vb},be={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Ii={basic:{uniforms:An([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:An([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Tt(0)}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:An([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:An([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:An([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Tt(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:An([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:An([be.points,be.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:An([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:An([be.common,be.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:An([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:An([be.sprite,be.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distanceRGBA:{uniforms:An([be.common,be.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distanceRGBA_vert,fragmentShader:ut.distanceRGBA_frag},shadow:{uniforms:An([be.lights,be.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Ii.physical={uniforms:An([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};const Eu={r:0,b:0,g:0},hs=new fr,Hb=new Yt;function Gb(n,e,t,r,o,l,u){const c=new Tt(0);let d=l===!0?0:1,h,m,g=null,v=0,S=null;function M(R){let b=R.isScene===!0?R.background:null;return b&&b.isTexture&&(b=(R.backgroundBlurriness>0?t:e).get(b)),b}function E(R){let b=!1;const A=M(R);A===null?y(c,d):A&&A.isColor&&(y(A,1),b=!0);const k=n.xr.getEnvironmentBlendMode();k==="additive"?r.buffers.color.setClear(0,0,0,1,u):k==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(n.autoClear||b)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(R,b){const A=M(b);A&&(A.isCubeTexture||A.mapping===rc)?(m===void 0&&(m=new Fi(new qa(1,1,1),new Xr({name:"BackgroundCubeMaterial",uniforms:bo(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(k,U,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(m)),hs.copy(b.backgroundRotation),hs.x*=-1,hs.y*=-1,hs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),m.material.uniforms.envMap.value=A,m.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(Hb.makeRotationFromEuler(hs)),m.material.toneMapped=xt.getTransfer(A.colorSpace)!==Dt,(g!==A||v!==A.version||S!==n.toneMapping)&&(m.material.needsUpdate=!0,g=A,v=A.version,S=n.toneMapping),m.layers.enableAll(),R.unshift(m,m.geometry,m.material,0,0,null)):A&&A.isTexture&&(h===void 0&&(h=new Fi(new ac(2,2),new Xr({name:"BackgroundMaterial",uniforms:bo(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:jr,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(h)),h.material.uniforms.t2D.value=A,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.toneMapped=xt.getTransfer(A.colorSpace)!==Dt,A.matrixAutoUpdate===!0&&A.updateMatrix(),h.material.uniforms.uvTransform.value.copy(A.matrix),(g!==A||v!==A.version||S!==n.toneMapping)&&(h.material.needsUpdate=!0,g=A,v=A.version,S=n.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null))}function y(R,b){R.getRGB(Eu,Hx(n)),r.buffers.color.setClear(Eu.r,Eu.g,Eu.b,b,u)}return{getClearColor:function(){return c},setClearColor:function(R,b=1){c.set(R),d=b,y(c,d)},getClearAlpha:function(){return d},setClearAlpha:function(R){d=R,y(c,d)},render:E,addToRenderList:x}}function Wb(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),r={},o=v(null);let l=o,u=!1;function c(w,B,Q,q,ce){let pe=!1;const ue=g(q,Q,B);l!==ue&&(l=ue,h(l.object)),pe=S(w,q,Q,ce),pe&&M(w,q,Q,ce),ce!==null&&e.update(ce,n.ELEMENT_ARRAY_BUFFER),(pe||u)&&(u=!1,A(w,B,Q,q),ce!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(ce).buffer))}function d(){return n.createVertexArray()}function h(w){return n.bindVertexArray(w)}function m(w){return n.deleteVertexArray(w)}function g(w,B,Q){const q=Q.wireframe===!0;let ce=r[w.id];ce===void 0&&(ce={},r[w.id]=ce);let pe=ce[B.id];pe===void 0&&(pe={},ce[B.id]=pe);let ue=pe[q];return ue===void 0&&(ue=v(d()),pe[q]=ue),ue}function v(w){const B=[],Q=[],q=[];for(let ce=0;ce<t;ce++)B[ce]=0,Q[ce]=0,q[ce]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:Q,attributeDivisors:q,object:w,attributes:{},index:null}}function S(w,B,Q,q){const ce=l.attributes,pe=B.attributes;let ue=0;const se=Q.getAttributes();for(const V in se)if(se[V].location>=0){const oe=ce[V];let O=pe[V];if(O===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(O=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(O=w.instanceColor)),oe===void 0||oe.attribute!==O||O&&oe.data!==O.data)return!0;ue++}return l.attributesNum!==ue||l.index!==q}function M(w,B,Q,q){const ce={},pe=B.attributes;let ue=0;const se=Q.getAttributes();for(const V in se)if(se[V].location>=0){let oe=pe[V];oe===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(oe=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(oe=w.instanceColor));const O={};O.attribute=oe,oe&&oe.data&&(O.data=oe.data),ce[V]=O,ue++}l.attributes=ce,l.attributesNum=ue,l.index=q}function E(){const w=l.newAttributes;for(let B=0,Q=w.length;B<Q;B++)w[B]=0}function x(w){y(w,0)}function y(w,B){const Q=l.newAttributes,q=l.enabledAttributes,ce=l.attributeDivisors;Q[w]=1,q[w]===0&&(n.enableVertexAttribArray(w),q[w]=1),ce[w]!==B&&(n.vertexAttribDivisor(w,B),ce[w]=B)}function R(){const w=l.newAttributes,B=l.enabledAttributes;for(let Q=0,q=B.length;Q<q;Q++)B[Q]!==w[Q]&&(n.disableVertexAttribArray(Q),B[Q]=0)}function b(w,B,Q,q,ce,pe,ue){ue===!0?n.vertexAttribIPointer(w,B,Q,ce,pe):n.vertexAttribPointer(w,B,Q,q,ce,pe)}function A(w,B,Q,q){E();const ce=q.attributes,pe=Q.getAttributes(),ue=B.defaultAttributeValues;for(const se in pe){const V=pe[se];if(V.location>=0){let le=ce[se];if(le===void 0&&(se==="instanceMatrix"&&w.instanceMatrix&&(le=w.instanceMatrix),se==="instanceColor"&&w.instanceColor&&(le=w.instanceColor)),le!==void 0){const oe=le.normalized,O=le.itemSize,ie=e.get(le);if(ie===void 0)continue;const Ue=ie.buffer,J=ie.type,fe=ie.bytesPerElement,Ee=J===n.INT||J===n.UNSIGNED_INT||le.gpuType===Ap;if(le.isInterleavedBufferAttribute){const ye=le.data,Ce=ye.stride,Ne=le.offset;if(ye.isInstancedInterleavedBuffer){for(let Qe=0;Qe<V.locationSize;Qe++)y(V.location+Qe,ye.meshPerAttribute);w.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Qe=0;Qe<V.locationSize;Qe++)x(V.location+Qe);n.bindBuffer(n.ARRAY_BUFFER,Ue);for(let Qe=0;Qe<V.locationSize;Qe++)b(V.location+Qe,O/V.locationSize,J,oe,Ce*fe,(Ne+O/V.locationSize*Qe)*fe,Ee)}else{if(le.isInstancedBufferAttribute){for(let ye=0;ye<V.locationSize;ye++)y(V.location+ye,le.meshPerAttribute);w.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ye=0;ye<V.locationSize;ye++)x(V.location+ye);n.bindBuffer(n.ARRAY_BUFFER,Ue);for(let ye=0;ye<V.locationSize;ye++)b(V.location+ye,O/V.locationSize,J,oe,O*fe,O/V.locationSize*ye*fe,Ee)}}else if(ue!==void 0){const oe=ue[se];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(V.location,oe);break;case 3:n.vertexAttrib3fv(V.location,oe);break;case 4:n.vertexAttrib4fv(V.location,oe);break;default:n.vertexAttrib1fv(V.location,oe)}}}}R()}function k(){F();for(const w in r){const B=r[w];for(const Q in B){const q=B[Q];for(const ce in q)m(q[ce].object),delete q[ce];delete B[Q]}delete r[w]}}function U(w){if(r[w.id]===void 0)return;const B=r[w.id];for(const Q in B){const q=B[Q];for(const ce in q)m(q[ce].object),delete q[ce];delete B[Q]}delete r[w.id]}function N(w){for(const B in r){const Q=r[B];if(Q[w.id]===void 0)continue;const q=Q[w.id];for(const ce in q)m(q[ce].object),delete q[ce];delete Q[w.id]}}function F(){D(),u=!0,l!==o&&(l=o,h(l.object))}function D(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:c,reset:F,resetDefaultState:D,dispose:k,releaseStatesOfGeometry:U,releaseStatesOfProgram:N,initAttributes:E,enableAttribute:x,disableUnusedAttributes:R}}function jb(n,e,t){let r;function o(h){r=h}function l(h,m){n.drawArrays(r,h,m),t.update(m,r,1)}function u(h,m,g){g!==0&&(n.drawArraysInstanced(r,h,m,g),t.update(m,r,g))}function c(h,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,h,0,m,0,g);let S=0;for(let M=0;M<g;M++)S+=m[M];t.update(S,r,1)}function d(h,m,g,v){if(g===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let M=0;M<h.length;M++)u(h[M],m[M],v[M]);else{S.multiDrawArraysInstancedWEBGL(r,h,0,m,0,v,0,g);let M=0;for(let E=0;E<g;E++)M+=m[E]*v[E];t.update(M,r,1)}}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function Xb(n,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const N=e.get("EXT_texture_filter_anisotropic");o=n.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(N){return!(N!==Mi&&r.convert(N)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(N){const F=N===Ga&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==cr&&r.convert(N)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==sr&&!F)}function d(N){if(N==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const m=d(h);m!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",m,"instead."),h=m);const g=t.logarithmicDepthBuffer===!0,v=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),S=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),R=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),k=M>0,U=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:d,textureFormatReadable:u,textureTypeReadable:c,precision:h,logarithmicDepthBuffer:g,reverseDepthBuffer:v,maxTextures:S,maxVertexTextures:M,maxTextureSize:E,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:R,maxVaryings:b,maxFragmentUniforms:A,vertexTextures:k,maxSamples:U}}function Yb(n){const e=this;let t=null,r=0,o=!1,l=!1;const u=new vs,c=new lt,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(g,v){const S=g.length!==0||v||r!==0||o;return o=v,r=g.length,S},this.beginShadows=function(){l=!0,m(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(g,v){t=m(g,v,0)},this.setState=function(g,v,S){const M=g.clippingPlanes,E=g.clipIntersection,x=g.clipShadows,y=n.get(g);if(!o||M===null||M.length===0||l&&!x)l?m(null):h();else{const R=l?0:r,b=R*4;let A=y.clippingState||null;d.value=A,A=m(M,v,b,S);for(let k=0;k!==b;++k)A[k]=t[k];y.clippingState=A,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=R}};function h(){d.value!==t&&(d.value=t,d.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function m(g,v,S,M){const E=g!==null?g.length:0;let x=null;if(E!==0){if(x=d.value,M!==!0||x===null){const y=S+E*4,R=v.matrixWorldInverse;c.getNormalMatrix(R),(x===null||x.length<y)&&(x=new Float32Array(y));for(let b=0,A=S;b!==E;++b,A+=4)u.copy(g[b]).applyMatrix4(R,c),u.normal.toArray(x,A),x[A+3]=u.constant}d.value=x,d.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,x}}function qb(n){let e=new WeakMap;function t(u,c){return c===fh?u.mapping=Ao:c===dh&&(u.mapping=Co),u}function r(u){if(u&&u.isTexture){const c=u.mapping;if(c===fh||c===dh)if(e.has(u)){const d=e.get(u).texture;return t(d,u.mapping)}else{const d=u.image;if(d&&d.height>0){const h=new sR(d.height);return h.fromEquirectangularTexture(n,u),e.set(u,h),u.addEventListener("dispose",o),t(h.texture,u.mapping)}else return null}}return u}function o(u){const c=u.target;c.removeEventListener("dispose",o);const d=e.get(c);d!==void 0&&(e.delete(c),d.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class $b extends Gx{constructor(e=-1,t=1,r=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,u=r+e,c=o+t,d=o-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=h*this.view.offsetX,u=l+h*this.view.width,c-=m*this.view.offsetY,d=c-m*this.view.height}this.projectionMatrix.makeOrthographic(l,u,c,d,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const yo=4,u_=[.125,.215,.35,.446,.526,.582],xs=20,Ld=new $b,c_=new Tt;let Id=null,Ud=0,Nd=0,Fd=!1;const _s=(1+Math.sqrt(5))/2,ho=1/_s,f_=[new Z(-_s,ho,0),new Z(_s,ho,0),new Z(-ho,0,_s),new Z(ho,0,_s),new Z(0,_s,-ho),new Z(0,_s,ho),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)];class d_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,o=100){Id=this._renderer.getRenderTarget(),Ud=this._renderer.getActiveCubeFace(),Nd=this._renderer.getActiveMipmapLevel(),Fd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=m_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=p_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Id,Ud,Nd),this._renderer.xr.enabled=Fd,e.scissorTest=!1,Tu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ao||e.mapping===Co?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Id=this._renderer.getRenderTarget(),Ud=this._renderer.getActiveCubeFace(),Nd=this._renderer.getActiveMipmapLevel(),Fd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Ni,minFilter:Ni,generateMipmaps:!1,type:Ga,format:Mi,colorSpace:Io,depthBuffer:!1},o=h_(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=h_(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kb(l)),this._blurMaterial=Zb(l,e,t)}return o}_compileMaterial(e){const t=new Fi(this._lodPlanes[0],e);this._renderer.compile(t,Ld)}_sceneToCubeUV(e,t,r,o){const c=new ai(90,1,t,r),d=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],m=this._renderer,g=m.autoClear,v=m.toneMapping;m.getClearColor(c_),m.toneMapping=Gr,m.autoClear=!1;const S=new Lp({name:"PMREM.Background",side:kn,depthWrite:!1,depthTest:!1}),M=new Fi(new qa,S);let E=!1;const x=e.background;x?x.isColor&&(S.color.copy(x),e.background=null,E=!0):(S.color.copy(c_),E=!0);for(let y=0;y<6;y++){const R=y%3;R===0?(c.up.set(0,d[y],0),c.lookAt(h[y],0,0)):R===1?(c.up.set(0,0,d[y]),c.lookAt(0,h[y],0)):(c.up.set(0,d[y],0),c.lookAt(0,0,h[y]));const b=this._cubeSize;Tu(o,R*b,y>2?b:0,b,b),m.setRenderTarget(o),E&&m.render(M,c),m.render(e,c)}M.geometry.dispose(),M.material.dispose(),m.toneMapping=v,m.autoClear=g,e.background=x}_textureToCubeUV(e,t){const r=this._renderer,o=e.mapping===Ao||e.mapping===Co;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=m_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=p_());const l=o?this._cubemapMaterial:this._equirectMaterial,u=new Fi(this._lodPlanes[0],l),c=l.uniforms;c.envMap.value=e;const d=this._cubeSize;Tu(t,0,0,3*d,2*d),r.setRenderTarget(t),r.render(u,Ld)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let l=1;l<o;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),c=f_[(o-l-1)%f_.length];this._blur(e,l-1,l,u,c)}t.autoClear=r}_blur(e,t,r,o,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,r,o,"latitudinal",l),this._halfBlur(u,e,r,r,o,"longitudinal",l)}_halfBlur(e,t,r,o,l,u,c){const d=this._renderer,h=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,g=new Fi(this._lodPlanes[o],h),v=h.uniforms,S=this._sizeLods[r]-1,M=isFinite(l)?Math.PI/(2*S):2*Math.PI/(2*xs-1),E=l/M,x=isFinite(l)?1+Math.floor(m*E):xs;x>xs&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${xs}`);const y=[];let R=0;for(let N=0;N<xs;++N){const F=N/E,D=Math.exp(-F*F/2);y.push(D),N===0?R+=D:N<x&&(R+=2*D)}for(let N=0;N<y.length;N++)y[N]=y[N]/R;v.envMap.value=e.texture,v.samples.value=x,v.weights.value=y,v.latitudinal.value=u==="latitudinal",c&&(v.poleAxis.value=c);const{_lodMax:b}=this;v.dTheta.value=M,v.mipInt.value=b-r;const A=this._sizeLods[o],k=3*A*(o>b-yo?o-b+yo:0),U=4*(this._cubeSize-A);Tu(t,k,U,3*A,2*A),d.setRenderTarget(t),d.render(g,Ld)}}function Kb(n){const e=[],t=[],r=[];let o=n;const l=n-yo+1+u_.length;for(let u=0;u<l;u++){const c=Math.pow(2,o);t.push(c);let d=1/c;u>n-yo?d=u_[u-n+yo-1]:u===0&&(d=0),r.push(d);const h=1/(c-2),m=-h,g=1+h,v=[m,m,g,m,g,g,m,m,g,g,m,g],S=6,M=6,E=3,x=2,y=1,R=new Float32Array(E*M*S),b=new Float32Array(x*M*S),A=new Float32Array(y*M*S);for(let U=0;U<S;U++){const N=U%3*2/3-1,F=U>2?0:-1,D=[N,F,0,N+2/3,F,0,N+2/3,F+1,0,N,F,0,N+2/3,F+1,0,N,F+1,0];R.set(D,E*M*U),b.set(v,x*M*U);const w=[U,U,U,U,U,U];A.set(w,y*M*U)}const k=new Ti;k.setAttribute("position",new li(R,E)),k.setAttribute("uv",new li(b,x)),k.setAttribute("faceIndex",new li(A,y)),e.push(k),o>yo&&o--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function h_(n,e,t){const r=new Cs(n,e,t);return r.texture.mapping=rc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Tu(n,e,t,r,o){n.viewport.set(e,t,r,o),n.scissor.set(e,t,r,o)}function Zb(n,e,t){const r=new Float32Array(xs),o=new Z(0,1,0);return new Xr({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Ip(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Hr,depthTest:!1,depthWrite:!1})}function p_(){return new Xr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ip(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Hr,depthTest:!1,depthWrite:!1})}function m_(){return new Xr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ip(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hr,depthTest:!1,depthWrite:!1})}function Ip(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Qb(n){let e=new WeakMap,t=null;function r(c){if(c&&c.isTexture){const d=c.mapping,h=d===fh||d===dh,m=d===Ao||d===Co;if(h||m){let g=e.get(c);const v=g!==void 0?g.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==v)return t===null&&(t=new d_(n)),g=h?t.fromEquirectangular(c,g):t.fromCubemap(c,g),g.texture.pmremVersion=c.pmremVersion,e.set(c,g),g.texture;if(g!==void 0)return g.texture;{const S=c.image;return h&&S&&S.height>0||m&&S&&o(S)?(t===null&&(t=new d_(n)),g=h?t.fromEquirectangular(c):t.fromCubemap(c),g.texture.pmremVersion=c.pmremVersion,e.set(c,g),c.addEventListener("dispose",l),g.texture):null}}}return c}function o(c){let d=0;const h=6;for(let m=0;m<h;m++)c[m]!==void 0&&d++;return d===h}function l(c){const d=c.target;d.removeEventListener("dispose",l);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:u}}function Jb(n){const e={};function t(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=n.getExtension(r)}return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&Ta("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function eD(n,e,t,r){const o={},l=new WeakMap;function u(g){const v=g.target;v.index!==null&&e.remove(v.index);for(const M in v.attributes)e.remove(v.attributes[M]);for(const M in v.morphAttributes){const E=v.morphAttributes[M];for(let x=0,y=E.length;x<y;x++)e.remove(E[x])}v.removeEventListener("dispose",u),delete o[v.id];const S=l.get(v);S&&(e.remove(S),l.delete(v)),r.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(g,v){return o[v.id]===!0||(v.addEventListener("dispose",u),o[v.id]=!0,t.memory.geometries++),v}function d(g){const v=g.attributes;for(const M in v)e.update(v[M],n.ARRAY_BUFFER);const S=g.morphAttributes;for(const M in S){const E=S[M];for(let x=0,y=E.length;x<y;x++)e.update(E[x],n.ARRAY_BUFFER)}}function h(g){const v=[],S=g.index,M=g.attributes.position;let E=0;if(S!==null){const R=S.array;E=S.version;for(let b=0,A=R.length;b<A;b+=3){const k=R[b+0],U=R[b+1],N=R[b+2];v.push(k,U,U,N,N,k)}}else if(M!==void 0){const R=M.array;E=M.version;for(let b=0,A=R.length/3-1;b<A;b+=3){const k=b+0,U=b+1,N=b+2;v.push(k,U,U,N,N,k)}}else return;const x=new(Ux(v)?Vx:zx)(v,1);x.version=E;const y=l.get(g);y&&e.remove(y),l.set(g,x)}function m(g){const v=l.get(g);if(v){const S=g.index;S!==null&&v.version<S.version&&h(g)}else h(g);return l.get(g)}return{get:c,update:d,getWireframeAttribute:m}}function tD(n,e,t){let r;function o(v){r=v}let l,u;function c(v){l=v.type,u=v.bytesPerElement}function d(v,S){n.drawElements(r,S,l,v*u),t.update(S,r,1)}function h(v,S,M){M!==0&&(n.drawElementsInstanced(r,S,l,v*u,M),t.update(S,r,M))}function m(v,S,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,S,0,l,v,0,M);let x=0;for(let y=0;y<M;y++)x+=S[y];t.update(x,r,1)}function g(v,S,M,E){if(M===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let y=0;y<v.length;y++)h(v[y]/u,S[y],E[y]);else{x.multiDrawElementsInstancedWEBGL(r,S,0,l,v,0,E,0,M);let y=0;for(let R=0;R<M;R++)y+=S[R]*E[R];t.update(y,r,1)}}this.setMode=o,this.setIndex=c,this.render=d,this.renderInstances=h,this.renderMultiDraw=m,this.renderMultiDrawInstances=g}function nD(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,c){switch(t.calls++,u){case n.TRIANGLES:t.triangles+=c*(l/3);break;case n.LINES:t.lines+=c*(l/2);break;case n.LINE_STRIP:t.lines+=c*(l-1);break;case n.LINE_LOOP:t.lines+=c*l;break;case n.POINTS:t.points+=c*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function iD(n,e,t){const r=new WeakMap,o=new Xt;function l(u,c,d){const h=u.morphTargetInfluences,m=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,g=m!==void 0?m.length:0;let v=r.get(c);if(v===void 0||v.count!==g){let w=function(){F.dispose(),r.delete(c),c.removeEventListener("dispose",w)};var S=w;v!==void 0&&v.texture.dispose();const M=c.morphAttributes.position!==void 0,E=c.morphAttributes.normal!==void 0,x=c.morphAttributes.color!==void 0,y=c.morphAttributes.position||[],R=c.morphAttributes.normal||[],b=c.morphAttributes.color||[];let A=0;M===!0&&(A=1),E===!0&&(A=2),x===!0&&(A=3);let k=c.attributes.position.count*A,U=1;k>e.maxTextureSize&&(U=Math.ceil(k/e.maxTextureSize),k=e.maxTextureSize);const N=new Float32Array(k*U*4*g),F=new Fx(N,k,U,g);F.type=sr,F.needsUpdate=!0;const D=A*4;for(let B=0;B<g;B++){const Q=y[B],q=R[B],ce=b[B],pe=k*U*4*B;for(let ue=0;ue<Q.count;ue++){const se=ue*D;M===!0&&(o.fromBufferAttribute(Q,ue),N[pe+se+0]=o.x,N[pe+se+1]=o.y,N[pe+se+2]=o.z,N[pe+se+3]=0),E===!0&&(o.fromBufferAttribute(q,ue),N[pe+se+4]=o.x,N[pe+se+5]=o.y,N[pe+se+6]=o.z,N[pe+se+7]=0),x===!0&&(o.fromBufferAttribute(ce,ue),N[pe+se+8]=o.x,N[pe+se+9]=o.y,N[pe+se+10]=o.z,N[pe+se+11]=ce.itemSize===4?o.w:1)}}v={count:g,texture:F,size:new Ct(k,U)},r.set(c,v),c.addEventListener("dispose",w)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)d.getUniforms().setValue(n,"morphTexture",u.morphTexture,t);else{let M=0;for(let x=0;x<h.length;x++)M+=h[x];const E=c.morphTargetsRelative?1:1-M;d.getUniforms().setValue(n,"morphTargetBaseInfluence",E),d.getUniforms().setValue(n,"morphTargetInfluences",h)}d.getUniforms().setValue(n,"morphTargetsTexture",v.texture,t),d.getUniforms().setValue(n,"morphTargetsTextureSize",v.size)}return{update:l}}function rD(n,e,t,r){let o=new WeakMap;function l(d){const h=r.render.frame,m=d.geometry,g=e.get(d,m);if(o.get(g)!==h&&(e.update(g),o.set(g,h)),d.isInstancedMesh&&(d.hasEventListener("dispose",c)===!1&&d.addEventListener("dispose",c),o.get(d)!==h&&(t.update(d.instanceMatrix,n.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,n.ARRAY_BUFFER),o.set(d,h))),d.isSkinnedMesh){const v=d.skeleton;o.get(v)!==h&&(v.update(),o.set(v,h))}return g}function u(){o=new WeakMap}function c(d){const h=d.target;h.removeEventListener("dispose",c),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:l,dispose:u}}class Yx extends Bn{constructor(e,t,r,o,l,u,c,d,h,m=So){if(m!==So&&m!==Po)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&m===So&&(r=As),r===void 0&&m===Po&&(r=Ro),super(null,o,l,u,c,d,m,r,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=c!==void 0?c:Ei,this.minFilter=d!==void 0?d:Ei,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const qx=new Bn,g_=new Yx(1,1),$x=new Fx,Kx=new GC,Zx=new Wx,v_=[],__=[],y_=new Float32Array(16),x_=new Float32Array(9),S_=new Float32Array(4);function No(n,e,t){const r=n[0];if(r<=0||r>0)return n;const o=e*t;let l=v_[o];if(l===void 0&&(l=new Float32Array(o),v_[o]=l),e!==0){r.toArray(l,0);for(let u=1,c=0;u!==e;++u)c+=t,n[u].toArray(l,c)}return l}function nn(n,e){if(n.length!==e.length)return!1;for(let t=0,r=n.length;t<r;t++)if(n[t]!==e[t])return!1;return!0}function rn(n,e){for(let t=0,r=e.length;t<r;t++)n[t]=e[t]}function lc(n,e){let t=__[e];t===void 0&&(t=new Int32Array(e),__[e]=t);for(let r=0;r!==e;++r)t[r]=n.allocateTextureUnit();return t}function sD(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function oD(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2fv(this.addr,e),rn(t,e)}}function aD(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;n.uniform3fv(this.addr,e),rn(t,e)}}function lD(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4fv(this.addr,e),rn(t,e)}}function uD(n,e){const t=this.cache,r=e.elements;if(r===void 0){if(nn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,r))return;S_.set(r),n.uniformMatrix2fv(this.addr,!1,S_),rn(t,r)}}function cD(n,e){const t=this.cache,r=e.elements;if(r===void 0){if(nn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,r))return;x_.set(r),n.uniformMatrix3fv(this.addr,!1,x_),rn(t,r)}}function fD(n,e){const t=this.cache,r=e.elements;if(r===void 0){if(nn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,r))return;y_.set(r),n.uniformMatrix4fv(this.addr,!1,y_),rn(t,r)}}function dD(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function hD(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2iv(this.addr,e),rn(t,e)}}function pD(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3iv(this.addr,e),rn(t,e)}}function mD(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4iv(this.addr,e),rn(t,e)}}function gD(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function vD(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2uiv(this.addr,e),rn(t,e)}}function _D(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3uiv(this.addr,e),rn(t,e)}}function yD(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4uiv(this.addr,e),rn(t,e)}}function xD(n,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o);let l;this.type===n.SAMPLER_2D_SHADOW?(g_.compareFunction=Ix,l=g_):l=qx,t.setTexture2D(e||l,o)}function SD(n,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||Kx,o)}function MD(n,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(e||Zx,o)}function ED(n,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(n.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||$x,o)}function TD(n){switch(n){case 5126:return sD;case 35664:return oD;case 35665:return aD;case 35666:return lD;case 35674:return uD;case 35675:return cD;case 35676:return fD;case 5124:case 35670:return dD;case 35667:case 35671:return hD;case 35668:case 35672:return pD;case 35669:case 35673:return mD;case 5125:return gD;case 36294:return vD;case 36295:return _D;case 36296:return yD;case 35678:case 36198:case 36298:case 36306:case 35682:return xD;case 35679:case 36299:case 36307:return SD;case 35680:case 36300:case 36308:case 36293:return MD;case 36289:case 36303:case 36311:case 36292:return ED}}function wD(n,e){n.uniform1fv(this.addr,e)}function AD(n,e){const t=No(e,this.size,2);n.uniform2fv(this.addr,t)}function CD(n,e){const t=No(e,this.size,3);n.uniform3fv(this.addr,t)}function RD(n,e){const t=No(e,this.size,4);n.uniform4fv(this.addr,t)}function PD(n,e){const t=No(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function bD(n,e){const t=No(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function DD(n,e){const t=No(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function LD(n,e){n.uniform1iv(this.addr,e)}function ID(n,e){n.uniform2iv(this.addr,e)}function UD(n,e){n.uniform3iv(this.addr,e)}function ND(n,e){n.uniform4iv(this.addr,e)}function FD(n,e){n.uniform1uiv(this.addr,e)}function OD(n,e){n.uniform2uiv(this.addr,e)}function kD(n,e){n.uniform3uiv(this.addr,e)}function BD(n,e){n.uniform4uiv(this.addr,e)}function zD(n,e,t){const r=this.cache,o=e.length,l=lc(t,o);nn(r,l)||(n.uniform1iv(this.addr,l),rn(r,l));for(let u=0;u!==o;++u)t.setTexture2D(e[u]||qx,l[u])}function VD(n,e,t){const r=this.cache,o=e.length,l=lc(t,o);nn(r,l)||(n.uniform1iv(this.addr,l),rn(r,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||Kx,l[u])}function HD(n,e,t){const r=this.cache,o=e.length,l=lc(t,o);nn(r,l)||(n.uniform1iv(this.addr,l),rn(r,l));for(let u=0;u!==o;++u)t.setTextureCube(e[u]||Zx,l[u])}function GD(n,e,t){const r=this.cache,o=e.length,l=lc(t,o);nn(r,l)||(n.uniform1iv(this.addr,l),rn(r,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||$x,l[u])}function WD(n){switch(n){case 5126:return wD;case 35664:return AD;case 35665:return CD;case 35666:return RD;case 35674:return PD;case 35675:return bD;case 35676:return DD;case 5124:case 35670:return LD;case 35667:case 35671:return ID;case 35668:case 35672:return UD;case 35669:case 35673:return ND;case 5125:return FD;case 36294:return OD;case 36295:return kD;case 36296:return BD;case 35678:case 36198:case 36298:case 36306:case 35682:return zD;case 35679:case 36299:case 36307:return VD;case 35680:case 36300:case 36308:case 36293:return HD;case 36289:case 36303:case 36311:case 36292:return GD}}class jD{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=TD(t.type)}}class XD{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=WD(t.type)}}class YD{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const c=o[l];c.setValue(e,t[c.id],r)}}}const Od=/(\w+)(\])?(\[|\.)?/g;function M_(n,e){n.seq.push(e),n.map[e.id]=e}function qD(n,e,t){const r=n.name,o=r.length;for(Od.lastIndex=0;;){const l=Od.exec(r),u=Od.lastIndex;let c=l[1];const d=l[2]==="]",h=l[3];if(d&&(c=c|0),h===void 0||h==="["&&u+2===o){M_(t,h===void 0?new jD(c,n,e):new XD(c,n,e));break}else{let g=t.map[c];g===void 0&&(g=new YD(c),M_(t,g)),t=g}}}class zu{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const l=e.getActiveUniform(t,o),u=e.getUniformLocation(t,l.name);qD(l,u,this)}}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,u=t.length;l!==u;++l){const c=t[l],d=r[c.id];d.needsUpdate!==!1&&c.setValue(e,d.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function E_(n,e,t){const r=n.createShader(e);return n.shaderSource(r,t),n.compileShader(r),r}const $D=37297;let KD=0;function ZD(n,e){const t=n.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const c=u+1;r.push(`${c===e?">":" "} ${c}: ${t[u]}`)}return r.join(`
`)}const T_=new lt;function QD(n){xt._getMatrix(T_,xt.workingColorSpace,n);const e=`mat3( ${T_.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(n)){case sc:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function w_(n,e,t){const r=n.getShaderParameter(e,n.COMPILE_STATUS),o=n.getShaderInfoLog(e).trim();if(r&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+ZD(n.getShaderSource(e),u)}else return o}function JD(n,e){const t=QD(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function e2(n,e){let t;switch(e){case mC:t="Linear";break;case gC:t="Reinhard";break;case vC:t="Cineon";break;case _C:t="ACESFilmic";break;case xC:t="AgX";break;case SC:t="Neutral";break;case yC:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const wu=new Z;function t2(){xt.getLuminanceCoefficients(wu);const n=wu.x.toFixed(4),e=wu.y.toFixed(4),t=wu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wa).join(`
`)}function i2(n){const e=[];for(const t in n){const r=n[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function r2(n,e){const t={},r=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=n.getActiveAttrib(e,o),u=l.name;let c=1;l.type===n.FLOAT_MAT2&&(c=2),l.type===n.FLOAT_MAT3&&(c=3),l.type===n.FLOAT_MAT4&&(c=4),t[u]={type:l.type,location:n.getAttribLocation(e,u),locationSize:c}}return t}function wa(n){return n!==""}function A_(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function C_(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const s2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(n){return n.replace(s2,a2)}const o2=new Map;function a2(n,e){let t=ut[e];if(t===void 0){const r=o2.get(e);if(r!==void 0)t=ut[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Hh(t)}const l2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function R_(n){return n.replace(l2,u2)}function u2(n,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function P_(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function c2(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===xx?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===qA?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ir&&(e="SHADOWMAP_TYPE_VSM"),e}function f2(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ao:case Co:e="ENVMAP_TYPE_CUBE";break;case rc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function d2(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Co:e="ENVMAP_MODE_REFRACTION";break}return e}function h2(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Sx:e="ENVMAP_BLENDING_MULTIPLY";break;case hC:e="ENVMAP_BLENDING_MIX";break;case pC:e="ENVMAP_BLENDING_ADD";break}return e}function p2(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function m2(n,e,t,r){const o=n.getContext(),l=t.defines;let u=t.vertexShader,c=t.fragmentShader;const d=c2(t),h=f2(t),m=d2(t),g=h2(t),v=p2(t),S=n2(t),M=i2(l),E=o.createProgram();let x,y,R=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(wa).join(`
`),x.length>0&&(x+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(wa).join(`
`),y.length>0&&(y+=`
`)):(x=[P_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wa).join(`
`),y=[P_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",t.envMap?"#define "+g:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gr?"#define TONE_MAPPING":"",t.toneMapping!==Gr?ut.tonemapping_pars_fragment:"",t.toneMapping!==Gr?e2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,JD("linearToOutputTexel",t.outputColorSpace),t2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wa).join(`
`)),u=Hh(u),u=A_(u,t),u=C_(u,t),c=Hh(c),c=A_(c,t),c=C_(c,t),u=R_(u),c=R_(c),t.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,x=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,y=["#define varying in",t.glslVersion===H0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===H0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const b=R+x+u,A=R+y+c,k=E_(o,o.VERTEX_SHADER,b),U=E_(o,o.FRAGMENT_SHADER,A);o.attachShader(E,k),o.attachShader(E,U),t.index0AttributeName!==void 0?o.bindAttribLocation(E,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(E,0,"position"),o.linkProgram(E);function N(B){if(n.debug.checkShaderErrors){const Q=o.getProgramInfoLog(E).trim(),q=o.getShaderInfoLog(k).trim(),ce=o.getShaderInfoLog(U).trim();let pe=!0,ue=!0;if(o.getProgramParameter(E,o.LINK_STATUS)===!1)if(pe=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,E,k,U);else{const se=w_(o,k,"vertex"),V=w_(o,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(E,o.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+Q+`
`+se+`
`+V)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):(q===""||ce==="")&&(ue=!1);ue&&(B.diagnostics={runnable:pe,programLog:Q,vertexShader:{log:q,prefix:x},fragmentShader:{log:ce,prefix:y}})}o.deleteShader(k),o.deleteShader(U),F=new zu(o,E),D=r2(o,E)}let F;this.getUniforms=function(){return F===void 0&&N(this),F};let D;this.getAttributes=function(){return D===void 0&&N(this),D};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=o.getProgramParameter(E,$D)),w},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=KD++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=k,this.fragmentShader=U,this}let g2=0;class v2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new _2(e),t.set(e,r)),r}}class _2{constructor(e){this.id=g2++,this.code=e,this.usedTimes=0}}function y2(n,e,t,r,o,l,u){const c=new kx,d=new v2,h=new Set,m=[],g=o.logarithmicDepthBuffer,v=o.vertexTextures;let S=o.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(D){return h.add(D),D===0?"uv":`uv${D}`}function x(D,w,B,Q,q){const ce=Q.fog,pe=q.geometry,ue=D.isMeshStandardMaterial?Q.environment:null,se=(D.isMeshStandardMaterial?t:e).get(D.envMap||ue),V=se&&se.mapping===rc?se.image.height:null,le=M[D.type];D.precision!==null&&(S=o.getMaxPrecision(D.precision),S!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",S,"instead."));const oe=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,O=oe!==void 0?oe.length:0;let ie=0;pe.morphAttributes.position!==void 0&&(ie=1),pe.morphAttributes.normal!==void 0&&(ie=2),pe.morphAttributes.color!==void 0&&(ie=3);let Ue,J,fe,Ee;if(le){const _t=Ii[le];Ue=_t.vertexShader,J=_t.fragmentShader}else Ue=D.vertexShader,J=D.fragmentShader,d.update(D),fe=d.getVertexShaderID(D),Ee=d.getFragmentShaderID(D);const ye=n.getRenderTarget(),Ce=n.state.buffers.depth.getReversed(),Ne=q.isInstancedMesh===!0,Qe=q.isBatchedMesh===!0,bt=!!D.map,mt=!!D.matcap,It=!!se,X=!!D.aoMap,Sn=!!D.lightMap,pt=!!D.bumpMap,ft=!!D.normalMap,$e=!!D.displacementMap,Rt=!!D.emissiveMap,qe=!!D.metalnessMap,L=!!D.roughnessMap,C=D.anisotropy>0,K=D.clearcoat>0,me=D.dispersion>0,ve=D.iridescence>0,de=D.sheen>0,Ge=D.transmission>0,Re=C&&!!D.anisotropyMap,Fe=K&&!!D.clearcoatMap,ct=K&&!!D.clearcoatNormalMap,Se=K&&!!D.clearcoatRoughnessMap,ke=ve&&!!D.iridescenceMap,Je=ve&&!!D.iridescenceThicknessMap,tt=de&&!!D.sheenColorMap,Be=de&&!!D.sheenRoughnessMap,dt=!!D.specularMap,st=!!D.specularColorMap,At=!!D.specularIntensityMap,G=Ge&&!!D.transmissionMap,Pe=Ge&&!!D.thicknessMap,ae=!!D.gradientMap,he=!!D.alphaMap,Le=D.alphaTest>0,De=!!D.alphaHash,ot=!!D.extensions;let Nt=Gr;D.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(Nt=n.toneMapping);const Zt={shaderID:le,shaderType:D.type,shaderName:D.name,vertexShader:Ue,fragmentShader:J,defines:D.defines,customVertexShaderID:fe,customFragmentShaderID:Ee,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:S,batching:Qe,batchingColor:Qe&&q._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&q.instanceColor!==null,instancingMorph:Ne&&q.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:ye===null?n.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Io,alphaToCoverage:!!D.alphaToCoverage,map:bt,matcap:mt,envMap:It,envMapMode:It&&se.mapping,envMapCubeUVHeight:V,aoMap:X,lightMap:Sn,bumpMap:pt,normalMap:ft,displacementMap:v&&$e,emissiveMap:Rt,normalMapObjectSpace:ft&&D.normalMapType===AC,normalMapTangentSpace:ft&&D.normalMapType===wC,metalnessMap:qe,roughnessMap:L,anisotropy:C,anisotropyMap:Re,clearcoat:K,clearcoatMap:Fe,clearcoatNormalMap:ct,clearcoatRoughnessMap:Se,dispersion:me,iridescence:ve,iridescenceMap:ke,iridescenceThicknessMap:Je,sheen:de,sheenColorMap:tt,sheenRoughnessMap:Be,specularMap:dt,specularColorMap:st,specularIntensityMap:At,transmission:Ge,transmissionMap:G,thicknessMap:Pe,gradientMap:ae,opaque:D.transparent===!1&&D.blending===xo&&D.alphaToCoverage===!1,alphaMap:he,alphaTest:Le,alphaHash:De,combine:D.combine,mapUv:bt&&E(D.map.channel),aoMapUv:X&&E(D.aoMap.channel),lightMapUv:Sn&&E(D.lightMap.channel),bumpMapUv:pt&&E(D.bumpMap.channel),normalMapUv:ft&&E(D.normalMap.channel),displacementMapUv:$e&&E(D.displacementMap.channel),emissiveMapUv:Rt&&E(D.emissiveMap.channel),metalnessMapUv:qe&&E(D.metalnessMap.channel),roughnessMapUv:L&&E(D.roughnessMap.channel),anisotropyMapUv:Re&&E(D.anisotropyMap.channel),clearcoatMapUv:Fe&&E(D.clearcoatMap.channel),clearcoatNormalMapUv:ct&&E(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&E(D.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&E(D.iridescenceMap.channel),iridescenceThicknessMapUv:Je&&E(D.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&E(D.sheenColorMap.channel),sheenRoughnessMapUv:Be&&E(D.sheenRoughnessMap.channel),specularMapUv:dt&&E(D.specularMap.channel),specularColorMapUv:st&&E(D.specularColorMap.channel),specularIntensityMapUv:At&&E(D.specularIntensityMap.channel),transmissionMapUv:G&&E(D.transmissionMap.channel),thicknessMapUv:Pe&&E(D.thicknessMap.channel),alphaMapUv:he&&E(D.alphaMap.channel),vertexTangents:!!pe.attributes.tangent&&(ft||C),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!pe.attributes.uv&&(bt||he),fog:!!ce,useFog:D.fog===!0,fogExp2:!!ce&&ce.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:Ce,skinning:q.isSkinnedMesh===!0,morphTargets:pe.morphAttributes.position!==void 0,morphNormals:pe.morphAttributes.normal!==void 0,morphColors:pe.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:ie,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:D.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:Nt,decodeVideoTexture:bt&&D.map.isVideoTexture===!0&&xt.getTransfer(D.map.colorSpace)===Dt,decodeVideoTextureEmissive:Rt&&D.emissiveMap.isVideoTexture===!0&&xt.getTransfer(D.emissiveMap.colorSpace)===Dt,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===rr,flipSided:D.side===kn,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:ot&&D.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&D.extensions.multiDraw===!0||Qe)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return Zt.vertexUv1s=h.has(1),Zt.vertexUv2s=h.has(2),Zt.vertexUv3s=h.has(3),h.clear(),Zt}function y(D){const w=[];if(D.shaderID?w.push(D.shaderID):(w.push(D.customVertexShaderID),w.push(D.customFragmentShaderID)),D.defines!==void 0)for(const B in D.defines)w.push(B),w.push(D.defines[B]);return D.isRawShaderMaterial===!1&&(R(w,D),b(w,D),w.push(n.outputColorSpace)),w.push(D.customProgramCacheKey),w.join()}function R(D,w){D.push(w.precision),D.push(w.outputColorSpace),D.push(w.envMapMode),D.push(w.envMapCubeUVHeight),D.push(w.mapUv),D.push(w.alphaMapUv),D.push(w.lightMapUv),D.push(w.aoMapUv),D.push(w.bumpMapUv),D.push(w.normalMapUv),D.push(w.displacementMapUv),D.push(w.emissiveMapUv),D.push(w.metalnessMapUv),D.push(w.roughnessMapUv),D.push(w.anisotropyMapUv),D.push(w.clearcoatMapUv),D.push(w.clearcoatNormalMapUv),D.push(w.clearcoatRoughnessMapUv),D.push(w.iridescenceMapUv),D.push(w.iridescenceThicknessMapUv),D.push(w.sheenColorMapUv),D.push(w.sheenRoughnessMapUv),D.push(w.specularMapUv),D.push(w.specularColorMapUv),D.push(w.specularIntensityMapUv),D.push(w.transmissionMapUv),D.push(w.thicknessMapUv),D.push(w.combine),D.push(w.fogExp2),D.push(w.sizeAttenuation),D.push(w.morphTargetsCount),D.push(w.morphAttributeCount),D.push(w.numDirLights),D.push(w.numPointLights),D.push(w.numSpotLights),D.push(w.numSpotLightMaps),D.push(w.numHemiLights),D.push(w.numRectAreaLights),D.push(w.numDirLightShadows),D.push(w.numPointLightShadows),D.push(w.numSpotLightShadows),D.push(w.numSpotLightShadowsWithMaps),D.push(w.numLightProbes),D.push(w.shadowMapType),D.push(w.toneMapping),D.push(w.numClippingPlanes),D.push(w.numClipIntersection),D.push(w.depthPacking)}function b(D,w){c.disableAll(),w.supportsVertexTextures&&c.enable(0),w.instancing&&c.enable(1),w.instancingColor&&c.enable(2),w.instancingMorph&&c.enable(3),w.matcap&&c.enable(4),w.envMap&&c.enable(5),w.normalMapObjectSpace&&c.enable(6),w.normalMapTangentSpace&&c.enable(7),w.clearcoat&&c.enable(8),w.iridescence&&c.enable(9),w.alphaTest&&c.enable(10),w.vertexColors&&c.enable(11),w.vertexAlphas&&c.enable(12),w.vertexUv1s&&c.enable(13),w.vertexUv2s&&c.enable(14),w.vertexUv3s&&c.enable(15),w.vertexTangents&&c.enable(16),w.anisotropy&&c.enable(17),w.alphaHash&&c.enable(18),w.batching&&c.enable(19),w.dispersion&&c.enable(20),w.batchingColor&&c.enable(21),D.push(c.mask),c.disableAll(),w.fog&&c.enable(0),w.useFog&&c.enable(1),w.flatShading&&c.enable(2),w.logarithmicDepthBuffer&&c.enable(3),w.reverseDepthBuffer&&c.enable(4),w.skinning&&c.enable(5),w.morphTargets&&c.enable(6),w.morphNormals&&c.enable(7),w.morphColors&&c.enable(8),w.premultipliedAlpha&&c.enable(9),w.shadowMapEnabled&&c.enable(10),w.doubleSided&&c.enable(11),w.flipSided&&c.enable(12),w.useDepthPacking&&c.enable(13),w.dithering&&c.enable(14),w.transmission&&c.enable(15),w.sheen&&c.enable(16),w.opaque&&c.enable(17),w.pointsUvs&&c.enable(18),w.decodeVideoTexture&&c.enable(19),w.decodeVideoTextureEmissive&&c.enable(20),w.alphaToCoverage&&c.enable(21),D.push(c.mask)}function A(D){const w=M[D.type];let B;if(w){const Q=Ii[w];B=tR.clone(Q.uniforms)}else B=D.uniforms;return B}function k(D,w){let B;for(let Q=0,q=m.length;Q<q;Q++){const ce=m[Q];if(ce.cacheKey===w){B=ce,++B.usedTimes;break}}return B===void 0&&(B=new m2(n,w,D,l),m.push(B)),B}function U(D){if(--D.usedTimes===0){const w=m.indexOf(D);m[w]=m[m.length-1],m.pop(),D.destroy()}}function N(D){d.remove(D)}function F(){d.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:A,acquireProgram:k,releaseProgram:U,releaseShaderCache:N,programs:m,dispose:F}}function x2(){let n=new WeakMap;function e(u){return n.has(u)}function t(u){let c=n.get(u);return c===void 0&&(c={},n.set(u,c)),c}function r(u){n.delete(u)}function o(u,c,d){n.get(u)[c]=d}function l(){n=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function S2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function b_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function D_(){const n=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function u(g,v,S,M,E,x){let y=n[e];return y===void 0?(y={id:g.id,object:g,geometry:v,material:S,groupOrder:M,renderOrder:g.renderOrder,z:E,group:x},n[e]=y):(y.id=g.id,y.object=g,y.geometry=v,y.material=S,y.groupOrder=M,y.renderOrder=g.renderOrder,y.z=E,y.group=x),e++,y}function c(g,v,S,M,E,x){const y=u(g,v,S,M,E,x);S.transmission>0?r.push(y):S.transparent===!0?o.push(y):t.push(y)}function d(g,v,S,M,E,x){const y=u(g,v,S,M,E,x);S.transmission>0?r.unshift(y):S.transparent===!0?o.unshift(y):t.unshift(y)}function h(g,v){t.length>1&&t.sort(g||S2),r.length>1&&r.sort(v||b_),o.length>1&&o.sort(v||b_)}function m(){for(let g=e,v=n.length;g<v;g++){const S=n[g];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:c,unshift:d,finish:m,sort:h}}function M2(){let n=new WeakMap;function e(r,o){const l=n.get(r);let u;return l===void 0?(u=new D_,n.set(r,[u])):o>=l.length?(u=new D_,l.push(u)):u=l[o],u}function t(){n=new WeakMap}return{get:e,dispose:t}}function E2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Z,color:new Tt};break;case"SpotLight":t={position:new Z,direction:new Z,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":t={color:new Tt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return n[e.id]=t,t}}}function T2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let w2=0;function A2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function C2(n){const e=new E2,t=T2(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new Z);const o=new Z,l=new Yt,u=new Yt;function c(h){let m=0,g=0,v=0;for(let D=0;D<9;D++)r.probe[D].set(0,0,0);let S=0,M=0,E=0,x=0,y=0,R=0,b=0,A=0,k=0,U=0,N=0;h.sort(A2);for(let D=0,w=h.length;D<w;D++){const B=h[D],Q=B.color,q=B.intensity,ce=B.distance,pe=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)m+=Q.r*q,g+=Q.g*q,v+=Q.b*q;else if(B.isLightProbe){for(let ue=0;ue<9;ue++)r.probe[ue].addScaledVector(B.sh.coefficients[ue],q);N++}else if(B.isDirectionalLight){const ue=e.get(B);if(ue.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const se=B.shadow,V=t.get(B);V.shadowIntensity=se.intensity,V.shadowBias=se.bias,V.shadowNormalBias=se.normalBias,V.shadowRadius=se.radius,V.shadowMapSize=se.mapSize,r.directionalShadow[S]=V,r.directionalShadowMap[S]=pe,r.directionalShadowMatrix[S]=B.shadow.matrix,R++}r.directional[S]=ue,S++}else if(B.isSpotLight){const ue=e.get(B);ue.position.setFromMatrixPosition(B.matrixWorld),ue.color.copy(Q).multiplyScalar(q),ue.distance=ce,ue.coneCos=Math.cos(B.angle),ue.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),ue.decay=B.decay,r.spot[E]=ue;const se=B.shadow;if(B.map&&(r.spotLightMap[k]=B.map,k++,se.updateMatrices(B),B.castShadow&&U++),r.spotLightMatrix[E]=se.matrix,B.castShadow){const V=t.get(B);V.shadowIntensity=se.intensity,V.shadowBias=se.bias,V.shadowNormalBias=se.normalBias,V.shadowRadius=se.radius,V.shadowMapSize=se.mapSize,r.spotShadow[E]=V,r.spotShadowMap[E]=pe,A++}E++}else if(B.isRectAreaLight){const ue=e.get(B);ue.color.copy(Q).multiplyScalar(q),ue.halfWidth.set(B.width*.5,0,0),ue.halfHeight.set(0,B.height*.5,0),r.rectArea[x]=ue,x++}else if(B.isPointLight){const ue=e.get(B);if(ue.color.copy(B.color).multiplyScalar(B.intensity),ue.distance=B.distance,ue.decay=B.decay,B.castShadow){const se=B.shadow,V=t.get(B);V.shadowIntensity=se.intensity,V.shadowBias=se.bias,V.shadowNormalBias=se.normalBias,V.shadowRadius=se.radius,V.shadowMapSize=se.mapSize,V.shadowCameraNear=se.camera.near,V.shadowCameraFar=se.camera.far,r.pointShadow[M]=V,r.pointShadowMap[M]=pe,r.pointShadowMatrix[M]=B.shadow.matrix,b++}r.point[M]=ue,M++}else if(B.isHemisphereLight){const ue=e.get(B);ue.skyColor.copy(B.color).multiplyScalar(q),ue.groundColor.copy(B.groundColor).multiplyScalar(q),r.hemi[y]=ue,y++}}x>0&&(n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=be.LTC_FLOAT_1,r.rectAreaLTC2=be.LTC_FLOAT_2):(r.rectAreaLTC1=be.LTC_HALF_1,r.rectAreaLTC2=be.LTC_HALF_2)),r.ambient[0]=m,r.ambient[1]=g,r.ambient[2]=v;const F=r.hash;(F.directionalLength!==S||F.pointLength!==M||F.spotLength!==E||F.rectAreaLength!==x||F.hemiLength!==y||F.numDirectionalShadows!==R||F.numPointShadows!==b||F.numSpotShadows!==A||F.numSpotMaps!==k||F.numLightProbes!==N)&&(r.directional.length=S,r.spot.length=E,r.rectArea.length=x,r.point.length=M,r.hemi.length=y,r.directionalShadow.length=R,r.directionalShadowMap.length=R,r.pointShadow.length=b,r.pointShadowMap.length=b,r.spotShadow.length=A,r.spotShadowMap.length=A,r.directionalShadowMatrix.length=R,r.pointShadowMatrix.length=b,r.spotLightMatrix.length=A+k-U,r.spotLightMap.length=k,r.numSpotLightShadowsWithMaps=U,r.numLightProbes=N,F.directionalLength=S,F.pointLength=M,F.spotLength=E,F.rectAreaLength=x,F.hemiLength=y,F.numDirectionalShadows=R,F.numPointShadows=b,F.numSpotShadows=A,F.numSpotMaps=k,F.numLightProbes=N,r.version=w2++)}function d(h,m){let g=0,v=0,S=0,M=0,E=0;const x=m.matrixWorldInverse;for(let y=0,R=h.length;y<R;y++){const b=h[y];if(b.isDirectionalLight){const A=r.directional[g];A.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(o),A.direction.transformDirection(x),g++}else if(b.isSpotLight){const A=r.spot[S];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(x),A.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(o),A.direction.transformDirection(x),S++}else if(b.isRectAreaLight){const A=r.rectArea[M];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(x),u.identity(),l.copy(b.matrixWorld),l.premultiply(x),u.extractRotation(l),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(u),A.halfHeight.applyMatrix4(u),M++}else if(b.isPointLight){const A=r.point[v];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(x),v++}else if(b.isHemisphereLight){const A=r.hemi[E];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(x),E++}}}return{setup:c,setupView:d,state:r}}function L_(n){const e=new C2(n),t=[],r=[];function o(m){h.camera=m,t.length=0,r.length=0}function l(m){t.push(m)}function u(m){r.push(m)}function c(){e.setup(t)}function d(m){e.setupView(t,m)}const h={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:h,setupLights:c,setupLightsView:d,pushLight:l,pushShadow:u}}function R2(n){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let c;return u===void 0?(c=new L_(n),e.set(o,[c])):l>=u.length?(c=new L_(n),u.push(c)):c=u[l],c}function r(){e=new WeakMap}return{get:t,dispose:r}}class P2 extends Ya{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=EC,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class b2 extends Ya{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const D2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function I2(n,e,t){let r=new jx;const o=new Ct,l=new Ct,u=new Xt,c=new P2({depthPacking:TC}),d=new b2,h={},m=t.maxTextureSize,g={[jr]:kn,[kn]:jr,[rr]:rr},v=new Xr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:D2,fragmentShader:L2}),S=v.clone();S.defines.HORIZONTAL_PASS=1;const M=new Ti;M.setAttribute("position",new li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new Fi(M,v),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xx;let y=this.type;this.render=function(U,N,F){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||U.length===0)return;const D=n.getRenderTarget(),w=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),Q=n.state;Q.setBlending(Hr),Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);const q=y!==ir&&this.type===ir,ce=y===ir&&this.type!==ir;for(let pe=0,ue=U.length;pe<ue;pe++){const se=U[pe],V=se.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;o.copy(V.mapSize);const le=V.getFrameExtents();if(o.multiply(le),l.copy(V.mapSize),(o.x>m||o.y>m)&&(o.x>m&&(l.x=Math.floor(m/le.x),o.x=l.x*le.x,V.mapSize.x=l.x),o.y>m&&(l.y=Math.floor(m/le.y),o.y=l.y*le.y,V.mapSize.y=l.y)),V.map===null||q===!0||ce===!0){const O=this.type!==ir?{minFilter:Ei,magFilter:Ei}:{};V.map!==null&&V.map.dispose(),V.map=new Cs(o.x,o.y,O),V.map.texture.name=se.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();const oe=V.getViewportCount();for(let O=0;O<oe;O++){const ie=V.getViewport(O);u.set(l.x*ie.x,l.y*ie.y,l.x*ie.z,l.y*ie.w),Q.viewport(u),V.updateMatrices(se,O),r=V.getFrustum(),A(N,F,V.camera,se,this.type)}V.isPointLightShadow!==!0&&this.type===ir&&R(V,F),V.needsUpdate=!1}y=this.type,x.needsUpdate=!1,n.setRenderTarget(D,w,B)};function R(U,N){const F=e.update(E);v.defines.VSM_SAMPLES!==U.blurSamples&&(v.defines.VSM_SAMPLES=U.blurSamples,S.defines.VSM_SAMPLES=U.blurSamples,v.needsUpdate=!0,S.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new Cs(o.x,o.y)),v.uniforms.shadow_pass.value=U.map.texture,v.uniforms.resolution.value=U.mapSize,v.uniforms.radius.value=U.radius,n.setRenderTarget(U.mapPass),n.clear(),n.renderBufferDirect(N,null,F,v,E,null),S.uniforms.shadow_pass.value=U.mapPass.texture,S.uniforms.resolution.value=U.mapSize,S.uniforms.radius.value=U.radius,n.setRenderTarget(U.map),n.clear(),n.renderBufferDirect(N,null,F,S,E,null)}function b(U,N,F,D){let w=null;const B=F.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(B!==void 0)w=B;else if(w=F.isPointLight===!0?d:c,n.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){const Q=w.uuid,q=N.uuid;let ce=h[Q];ce===void 0&&(ce={},h[Q]=ce);let pe=ce[q];pe===void 0&&(pe=w.clone(),ce[q]=pe,N.addEventListener("dispose",k)),w=pe}if(w.visible=N.visible,w.wireframe=N.wireframe,D===ir?w.side=N.shadowSide!==null?N.shadowSide:N.side:w.side=N.shadowSide!==null?N.shadowSide:g[N.side],w.alphaMap=N.alphaMap,w.alphaTest=N.alphaTest,w.map=N.map,w.clipShadows=N.clipShadows,w.clippingPlanes=N.clippingPlanes,w.clipIntersection=N.clipIntersection,w.displacementMap=N.displacementMap,w.displacementScale=N.displacementScale,w.displacementBias=N.displacementBias,w.wireframeLinewidth=N.wireframeLinewidth,w.linewidth=N.linewidth,F.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const Q=n.properties.get(w);Q.light=F}return w}function A(U,N,F,D,w){if(U.visible===!1)return;if(U.layers.test(N.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&w===ir)&&(!U.frustumCulled||r.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,U.matrixWorld);const q=e.update(U),ce=U.material;if(Array.isArray(ce)){const pe=q.groups;for(let ue=0,se=pe.length;ue<se;ue++){const V=pe[ue],le=ce[V.materialIndex];if(le&&le.visible){const oe=b(U,le,D,w);U.onBeforeShadow(n,U,N,F,q,oe,V),n.renderBufferDirect(F,null,q,oe,U,V),U.onAfterShadow(n,U,N,F,q,oe,V)}}}else if(ce.visible){const pe=b(U,ce,D,w);U.onBeforeShadow(n,U,N,F,q,pe,null),n.renderBufferDirect(F,null,q,pe,U,null),U.onAfterShadow(n,U,N,F,q,pe,null)}}const Q=U.children;for(let q=0,ce=Q.length;q<ce;q++)A(Q[q],N,F,D,w)}function k(U){U.target.removeEventListener("dispose",k);for(const F in h){const D=h[F],w=U.target.uuid;w in D&&(D[w].dispose(),delete D[w])}}}const U2={[rh]:sh,[oh]:uh,[ah]:ch,[wo]:lh,[sh]:rh,[uh]:oh,[ch]:ah,[lh]:wo};function N2(n,e){function t(){let G=!1;const Pe=new Xt;let ae=null;const he=new Xt(0,0,0,0);return{setMask:function(Le){ae!==Le&&!G&&(n.colorMask(Le,Le,Le,Le),ae=Le)},setLocked:function(Le){G=Le},setClear:function(Le,De,ot,Nt,Zt){Zt===!0&&(Le*=Nt,De*=Nt,ot*=Nt),Pe.set(Le,De,ot,Nt),he.equals(Pe)===!1&&(n.clearColor(Le,De,ot,Nt),he.copy(Pe))},reset:function(){G=!1,ae=null,he.set(-1,0,0,0)}}}function r(){let G=!1,Pe=!1,ae=null,he=null,Le=null;return{setReversed:function(De){if(Pe!==De){const ot=e.get("EXT_clip_control");Pe?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT);const Nt=Le;Le=null,this.setClear(Nt)}Pe=De},getReversed:function(){return Pe},setTest:function(De){De?ye(n.DEPTH_TEST):Ce(n.DEPTH_TEST)},setMask:function(De){ae!==De&&!G&&(n.depthMask(De),ae=De)},setFunc:function(De){if(Pe&&(De=U2[De]),he!==De){switch(De){case rh:n.depthFunc(n.NEVER);break;case sh:n.depthFunc(n.ALWAYS);break;case oh:n.depthFunc(n.LESS);break;case wo:n.depthFunc(n.LEQUAL);break;case ah:n.depthFunc(n.EQUAL);break;case lh:n.depthFunc(n.GEQUAL);break;case uh:n.depthFunc(n.GREATER);break;case ch:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=De}},setLocked:function(De){G=De},setClear:function(De){Le!==De&&(Pe&&(De=1-De),n.clearDepth(De),Le=De)},reset:function(){G=!1,ae=null,he=null,Le=null,Pe=!1}}}function o(){let G=!1,Pe=null,ae=null,he=null,Le=null,De=null,ot=null,Nt=null,Zt=null;return{setTest:function(_t){G||(_t?ye(n.STENCIL_TEST):Ce(n.STENCIL_TEST))},setMask:function(_t){Pe!==_t&&!G&&(n.stencilMask(_t),Pe=_t)},setFunc:function(_t,Rn,Mn){(ae!==_t||he!==Rn||Le!==Mn)&&(n.stencilFunc(_t,Rn,Mn),ae=_t,he=Rn,Le=Mn)},setOp:function(_t,Rn,Mn){(De!==_t||ot!==Rn||Nt!==Mn)&&(n.stencilOp(_t,Rn,Mn),De=_t,ot=Rn,Nt=Mn)},setLocked:function(_t){G=_t},setClear:function(_t){Zt!==_t&&(n.clearStencil(_t),Zt=_t)},reset:function(){G=!1,Pe=null,ae=null,he=null,Le=null,De=null,ot=null,Nt=null,Zt=null}}}const l=new t,u=new r,c=new o,d=new WeakMap,h=new WeakMap;let m={},g={},v=new WeakMap,S=[],M=null,E=!1,x=null,y=null,R=null,b=null,A=null,k=null,U=null,N=new Tt(0,0,0),F=0,D=!1,w=null,B=null,Q=null,q=null,ce=null;const pe=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ue=!1,se=0;const V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(V)[1]),ue=se>=1):V.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),ue=se>=2);let le=null,oe={};const O=n.getParameter(n.SCISSOR_BOX),ie=n.getParameter(n.VIEWPORT),Ue=new Xt().fromArray(O),J=new Xt().fromArray(ie);function fe(G,Pe,ae,he){const Le=new Uint8Array(4),De=n.createTexture();n.bindTexture(G,De),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ot=0;ot<ae;ot++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(Pe,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,Le):n.texImage2D(Pe+ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Le);return De}const Ee={};Ee[n.TEXTURE_2D]=fe(n.TEXTURE_2D,n.TEXTURE_2D,1),Ee[n.TEXTURE_CUBE_MAP]=fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[n.TEXTURE_2D_ARRAY]=fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ee[n.TEXTURE_3D]=fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),c.setClear(0),ye(n.DEPTH_TEST),u.setFunc(wo),pt(!1),ft(F0),ye(n.CULL_FACE),X(Hr);function ye(G){m[G]!==!0&&(n.enable(G),m[G]=!0)}function Ce(G){m[G]!==!1&&(n.disable(G),m[G]=!1)}function Ne(G,Pe){return g[G]!==Pe?(n.bindFramebuffer(G,Pe),g[G]=Pe,G===n.DRAW_FRAMEBUFFER&&(g[n.FRAMEBUFFER]=Pe),G===n.FRAMEBUFFER&&(g[n.DRAW_FRAMEBUFFER]=Pe),!0):!1}function Qe(G,Pe){let ae=S,he=!1;if(G){ae=v.get(Pe),ae===void 0&&(ae=[],v.set(Pe,ae));const Le=G.textures;if(ae.length!==Le.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let De=0,ot=Le.length;De<ot;De++)ae[De]=n.COLOR_ATTACHMENT0+De;ae.length=Le.length,he=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,he=!0);he&&n.drawBuffers(ae)}function bt(G){return M!==G?(n.useProgram(G),M=G,!0):!1}const mt={[ys]:n.FUNC_ADD,[KA]:n.FUNC_SUBTRACT,[ZA]:n.FUNC_REVERSE_SUBTRACT};mt[QA]=n.MIN,mt[JA]=n.MAX;const It={[eC]:n.ZERO,[tC]:n.ONE,[nC]:n.SRC_COLOR,[nh]:n.SRC_ALPHA,[lC]:n.SRC_ALPHA_SATURATE,[oC]:n.DST_COLOR,[rC]:n.DST_ALPHA,[iC]:n.ONE_MINUS_SRC_COLOR,[ih]:n.ONE_MINUS_SRC_ALPHA,[aC]:n.ONE_MINUS_DST_COLOR,[sC]:n.ONE_MINUS_DST_ALPHA,[uC]:n.CONSTANT_COLOR,[cC]:n.ONE_MINUS_CONSTANT_COLOR,[fC]:n.CONSTANT_ALPHA,[dC]:n.ONE_MINUS_CONSTANT_ALPHA};function X(G,Pe,ae,he,Le,De,ot,Nt,Zt,_t){if(G===Hr){E===!0&&(Ce(n.BLEND),E=!1);return}if(E===!1&&(ye(n.BLEND),E=!0),G!==$A){if(G!==x||_t!==D){if((y!==ys||A!==ys)&&(n.blendEquation(n.FUNC_ADD),y=ys,A=ys),_t)switch(G){case xo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case O0:n.blendFunc(n.ONE,n.ONE);break;case k0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case B0:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case xo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case O0:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case k0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case B0:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}R=null,b=null,k=null,U=null,N.set(0,0,0),F=0,x=G,D=_t}return}Le=Le||Pe,De=De||ae,ot=ot||he,(Pe!==y||Le!==A)&&(n.blendEquationSeparate(mt[Pe],mt[Le]),y=Pe,A=Le),(ae!==R||he!==b||De!==k||ot!==U)&&(n.blendFuncSeparate(It[ae],It[he],It[De],It[ot]),R=ae,b=he,k=De,U=ot),(Nt.equals(N)===!1||Zt!==F)&&(n.blendColor(Nt.r,Nt.g,Nt.b,Zt),N.copy(Nt),F=Zt),x=G,D=!1}function Sn(G,Pe){G.side===rr?Ce(n.CULL_FACE):ye(n.CULL_FACE);let ae=G.side===kn;Pe&&(ae=!ae),pt(ae),G.blending===xo&&G.transparent===!1?X(Hr):X(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),u.setFunc(G.depthFunc),u.setTest(G.depthTest),u.setMask(G.depthWrite),l.setMask(G.colorWrite);const he=G.stencilWrite;c.setTest(he),he&&(c.setMask(G.stencilWriteMask),c.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),c.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Rt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ye(n.SAMPLE_ALPHA_TO_COVERAGE):Ce(n.SAMPLE_ALPHA_TO_COVERAGE)}function pt(G){w!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),w=G)}function ft(G){G!==XA?(ye(n.CULL_FACE),G!==B&&(G===F0?n.cullFace(n.BACK):G===YA?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ce(n.CULL_FACE),B=G}function $e(G){G!==Q&&(ue&&n.lineWidth(G),Q=G)}function Rt(G,Pe,ae){G?(ye(n.POLYGON_OFFSET_FILL),(q!==Pe||ce!==ae)&&(n.polygonOffset(Pe,ae),q=Pe,ce=ae)):Ce(n.POLYGON_OFFSET_FILL)}function qe(G){G?ye(n.SCISSOR_TEST):Ce(n.SCISSOR_TEST)}function L(G){G===void 0&&(G=n.TEXTURE0+pe-1),le!==G&&(n.activeTexture(G),le=G)}function C(G,Pe,ae){ae===void 0&&(le===null?ae=n.TEXTURE0+pe-1:ae=le);let he=oe[ae];he===void 0&&(he={type:void 0,texture:void 0},oe[ae]=he),(he.type!==G||he.texture!==Pe)&&(le!==ae&&(n.activeTexture(ae),le=ae),n.bindTexture(G,Pe||Ee[G]),he.type=G,he.texture=Pe)}function K(){const G=oe[le];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function me(){try{n.compressedTexImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ve(){try{n.compressedTexImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function de(){try{n.texSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ge(){try{n.texSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Re(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Fe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ct(){try{n.texStorage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Se(){try{n.texStorage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ke(){try{n.texImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Je(){try{n.texImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function tt(G){Ue.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),Ue.copy(G))}function Be(G){J.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),J.copy(G))}function dt(G,Pe){let ae=h.get(Pe);ae===void 0&&(ae=new WeakMap,h.set(Pe,ae));let he=ae.get(G);he===void 0&&(he=n.getUniformBlockIndex(Pe,G.name),ae.set(G,he))}function st(G,Pe){const he=h.get(Pe).get(G);d.get(Pe)!==he&&(n.uniformBlockBinding(Pe,he,G.__bindingPointIndex),d.set(Pe,he))}function At(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),u.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),m={},le=null,oe={},g={},v=new WeakMap,S=[],M=null,E=!1,x=null,y=null,R=null,b=null,A=null,k=null,U=null,N=new Tt(0,0,0),F=0,D=!1,w=null,B=null,Q=null,q=null,ce=null,Ue.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),l.reset(),u.reset(),c.reset()}return{buffers:{color:l,depth:u,stencil:c},enable:ye,disable:Ce,bindFramebuffer:Ne,drawBuffers:Qe,useProgram:bt,setBlending:X,setMaterial:Sn,setFlipSided:pt,setCullFace:ft,setLineWidth:$e,setPolygonOffset:Rt,setScissorTest:qe,activeTexture:L,bindTexture:C,unbindTexture:K,compressedTexImage2D:me,compressedTexImage3D:ve,texImage2D:ke,texImage3D:Je,updateUBOMapping:dt,uniformBlockBinding:st,texStorage2D:ct,texStorage3D:Se,texSubImage2D:de,texSubImage3D:Ge,compressedTexSubImage2D:Re,compressedTexSubImage3D:Fe,scissor:tt,viewport:Be,reset:At}}function I_(n,e,t,r){const o=F2(r);switch(t){case Ax:return n*e;case Rx:return n*e;case Px:return n*e*2;case bx:return n*e/o.components*o.byteLength;case Pp:return n*e/o.components*o.byteLength;case Dx:return n*e*2/o.components*o.byteLength;case bp:return n*e*2/o.components*o.byteLength;case Cx:return n*e*3/o.components*o.byteLength;case Mi:return n*e*4/o.components*o.byteLength;case Dp:return n*e*4/o.components*o.byteLength;case Nu:case Fu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ou:case ku:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gh:case _h:return Math.max(n,16)*Math.max(e,8)/4;case mh:case vh:return Math.max(n,8)*Math.max(e,8)/2;case yh:case xh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Sh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Eh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Th:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case wh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ah:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ch:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Rh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ph:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case bh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Dh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Lh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ih:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Uh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Nh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Bu:case Fh:case Oh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Lx:case kh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Bh:case zh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function F2(n){switch(n){case cr:case Ex:return{byteLength:1,components:1};case Fa:case Tx:case Ga:return{byteLength:2,components:1};case Cp:case Rp:return{byteLength:2,components:4};case As:case Ap:case sr:return{byteLength:4,components:1};case wx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function O2(n,e,t,r,o,l,u){const c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ct,m=new WeakMap;let g;const v=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(L,C){return S?new OffscreenCanvas(L,C):$u("canvas")}function E(L,C,K){let me=1;const ve=qe(L);if((ve.width>K||ve.height>K)&&(me=K/Math.max(ve.width,ve.height)),me<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const de=Math.floor(me*ve.width),Ge=Math.floor(me*ve.height);g===void 0&&(g=M(de,Ge));const Re=C?M(de,Ge):g;return Re.width=de,Re.height=Ge,Re.getContext("2d").drawImage(L,0,0,de,Ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+de+"x"+Ge+")."),Re}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),L;return L}function x(L){return L.generateMipmaps}function y(L){n.generateMipmap(L)}function R(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(L,C,K,me,ve=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let de=C;if(C===n.RED&&(K===n.FLOAT&&(de=n.R32F),K===n.HALF_FLOAT&&(de=n.R16F),K===n.UNSIGNED_BYTE&&(de=n.R8)),C===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(de=n.R8UI),K===n.UNSIGNED_SHORT&&(de=n.R16UI),K===n.UNSIGNED_INT&&(de=n.R32UI),K===n.BYTE&&(de=n.R8I),K===n.SHORT&&(de=n.R16I),K===n.INT&&(de=n.R32I)),C===n.RG&&(K===n.FLOAT&&(de=n.RG32F),K===n.HALF_FLOAT&&(de=n.RG16F),K===n.UNSIGNED_BYTE&&(de=n.RG8)),C===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(de=n.RG8UI),K===n.UNSIGNED_SHORT&&(de=n.RG16UI),K===n.UNSIGNED_INT&&(de=n.RG32UI),K===n.BYTE&&(de=n.RG8I),K===n.SHORT&&(de=n.RG16I),K===n.INT&&(de=n.RG32I)),C===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(de=n.RGB8UI),K===n.UNSIGNED_SHORT&&(de=n.RGB16UI),K===n.UNSIGNED_INT&&(de=n.RGB32UI),K===n.BYTE&&(de=n.RGB8I),K===n.SHORT&&(de=n.RGB16I),K===n.INT&&(de=n.RGB32I)),C===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(de=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(de=n.RGBA16UI),K===n.UNSIGNED_INT&&(de=n.RGBA32UI),K===n.BYTE&&(de=n.RGBA8I),K===n.SHORT&&(de=n.RGBA16I),K===n.INT&&(de=n.RGBA32I)),C===n.RGB&&K===n.UNSIGNED_INT_5_9_9_9_REV&&(de=n.RGB9_E5),C===n.RGBA){const Ge=ve?sc:xt.getTransfer(me);K===n.FLOAT&&(de=n.RGBA32F),K===n.HALF_FLOAT&&(de=n.RGBA16F),K===n.UNSIGNED_BYTE&&(de=Ge===Dt?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT_4_4_4_4&&(de=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(de=n.RGB5_A1)}return(de===n.R16F||de===n.R32F||de===n.RG16F||de===n.RG32F||de===n.RGBA16F||de===n.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function A(L,C){let K;return L?C===null||C===As||C===Ro?K=n.DEPTH24_STENCIL8:C===sr?K=n.DEPTH32F_STENCIL8:C===Fa&&(K=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===As||C===Ro?K=n.DEPTH_COMPONENT24:C===sr?K=n.DEPTH_COMPONENT32F:C===Fa&&(K=n.DEPTH_COMPONENT16),K}function k(L,C){return x(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ei&&L.minFilter!==Ni?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function U(L){const C=L.target;C.removeEventListener("dispose",U),F(C),C.isVideoTexture&&m.delete(C)}function N(L){const C=L.target;C.removeEventListener("dispose",N),w(C)}function F(L){const C=r.get(L);if(C.__webglInit===void 0)return;const K=L.source,me=v.get(K);if(me){const ve=me[C.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&D(L),Object.keys(me).length===0&&v.delete(K)}r.remove(L)}function D(L){const C=r.get(L);n.deleteTexture(C.__webglTexture);const K=L.source,me=v.get(K);delete me[C.__cacheKey],u.memory.textures--}function w(L){const C=r.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),r.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(C.__webglFramebuffer[me]))for(let ve=0;ve<C.__webglFramebuffer[me].length;ve++)n.deleteFramebuffer(C.__webglFramebuffer[me][ve]);else n.deleteFramebuffer(C.__webglFramebuffer[me]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[me])}else{if(Array.isArray(C.__webglFramebuffer))for(let me=0;me<C.__webglFramebuffer.length;me++)n.deleteFramebuffer(C.__webglFramebuffer[me]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let me=0;me<C.__webglColorRenderbuffer.length;me++)C.__webglColorRenderbuffer[me]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[me]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const K=L.textures;for(let me=0,ve=K.length;me<ve;me++){const de=r.get(K[me]);de.__webglTexture&&(n.deleteTexture(de.__webglTexture),u.memory.textures--),r.remove(K[me])}r.remove(L)}let B=0;function Q(){B=0}function q(){const L=B;return L>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+o.maxTextures),B+=1,L}function ce(L){const C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.colorSpace),C.join()}function pe(L,C){const K=r.get(L);if(L.isVideoTexture&&$e(L),L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){const me=L.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(K,L,C);return}}t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+C)}function ue(L,C){const K=r.get(L);if(L.version>0&&K.__version!==L.version){J(K,L,C);return}t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+C)}function se(L,C){const K=r.get(L);if(L.version>0&&K.__version!==L.version){J(K,L,C);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+C)}function V(L,C){const K=r.get(L);if(L.version>0&&K.__version!==L.version){fe(K,L,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+C)}const le={[hh]:n.REPEAT,[Ms]:n.CLAMP_TO_EDGE,[ph]:n.MIRRORED_REPEAT},oe={[Ei]:n.NEAREST,[MC]:n.NEAREST_MIPMAP_NEAREST,[su]:n.NEAREST_MIPMAP_LINEAR,[Ni]:n.LINEAR,[ud]:n.LINEAR_MIPMAP_NEAREST,[Es]:n.LINEAR_MIPMAP_LINEAR},O={[CC]:n.NEVER,[IC]:n.ALWAYS,[RC]:n.LESS,[Ix]:n.LEQUAL,[PC]:n.EQUAL,[LC]:n.GEQUAL,[bC]:n.GREATER,[DC]:n.NOTEQUAL};function ie(L,C){if(C.type===sr&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Ni||C.magFilter===ud||C.magFilter===su||C.magFilter===Es||C.minFilter===Ni||C.minFilter===ud||C.minFilter===su||C.minFilter===Es)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,le[C.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,le[C.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,le[C.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,oe[C.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,oe[C.minFilter]),C.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,O[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Ei||C.minFilter!==su&&C.minFilter!==Es||C.type===sr&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||r.get(C).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,o.getMaxAnisotropy())),r.get(C).__currentAnisotropy=C.anisotropy}}}function Ue(L,C){let K=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",U));const me=C.source;let ve=v.get(me);ve===void 0&&(ve={},v.set(me,ve));const de=ce(C);if(de!==L.__cacheKey){ve[de]===void 0&&(ve[de]={texture:n.createTexture(),usedTimes:0},u.memory.textures++,K=!0),ve[de].usedTimes++;const Ge=ve[L.__cacheKey];Ge!==void 0&&(ve[L.__cacheKey].usedTimes--,Ge.usedTimes===0&&D(C)),L.__cacheKey=de,L.__webglTexture=ve[de].texture}return K}function J(L,C,K){let me=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(me=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(me=n.TEXTURE_3D);const ve=Ue(L,C),de=C.source;t.bindTexture(me,L.__webglTexture,n.TEXTURE0+K);const Ge=r.get(de);if(de.version!==Ge.__version||ve===!0){t.activeTexture(n.TEXTURE0+K);const Re=xt.getPrimaries(xt.workingColorSpace),Fe=C.colorSpace===Vr?null:xt.getPrimaries(C.colorSpace),ct=C.colorSpace===Vr||Re===Fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Se=E(C.image,!1,o.maxTextureSize);Se=Rt(C,Se);const ke=l.convert(C.format,C.colorSpace),Je=l.convert(C.type);let tt=b(C.internalFormat,ke,Je,C.colorSpace,C.isVideoTexture);ie(me,C);let Be;const dt=C.mipmaps,st=C.isVideoTexture!==!0,At=Ge.__version===void 0||ve===!0,G=de.dataReady,Pe=k(C,Se);if(C.isDepthTexture)tt=A(C.format===Po,C.type),At&&(st?t.texStorage2D(n.TEXTURE_2D,1,tt,Se.width,Se.height):t.texImage2D(n.TEXTURE_2D,0,tt,Se.width,Se.height,0,ke,Je,null));else if(C.isDataTexture)if(dt.length>0){st&&At&&t.texStorage2D(n.TEXTURE_2D,Pe,tt,dt[0].width,dt[0].height);for(let ae=0,he=dt.length;ae<he;ae++)Be=dt[ae],st?G&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Be.width,Be.height,ke,Je,Be.data):t.texImage2D(n.TEXTURE_2D,ae,tt,Be.width,Be.height,0,ke,Je,Be.data);C.generateMipmaps=!1}else st?(At&&t.texStorage2D(n.TEXTURE_2D,Pe,tt,Se.width,Se.height),G&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se.width,Se.height,ke,Je,Se.data)):t.texImage2D(n.TEXTURE_2D,0,tt,Se.width,Se.height,0,ke,Je,Se.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){st&&At&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,tt,dt[0].width,dt[0].height,Se.depth);for(let ae=0,he=dt.length;ae<he;ae++)if(Be=dt[ae],C.format!==Mi)if(ke!==null)if(st){if(G)if(C.layerUpdates.size>0){const Le=I_(Be.width,Be.height,C.format,C.type);for(const De of C.layerUpdates){const ot=Be.data.subarray(De*Le/Be.data.BYTES_PER_ELEMENT,(De+1)*Le/Be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,De,Be.width,Be.height,1,ke,ot)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Be.width,Be.height,Se.depth,ke,Be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,tt,Be.width,Be.height,Se.depth,0,Be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?G&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Be.width,Be.height,Se.depth,ke,Je,Be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,tt,Be.width,Be.height,Se.depth,0,ke,Je,Be.data)}else{st&&At&&t.texStorage2D(n.TEXTURE_2D,Pe,tt,dt[0].width,dt[0].height);for(let ae=0,he=dt.length;ae<he;ae++)Be=dt[ae],C.format!==Mi?ke!==null?st?G&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,Be.width,Be.height,ke,Be.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,tt,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?G&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Be.width,Be.height,ke,Je,Be.data):t.texImage2D(n.TEXTURE_2D,ae,tt,Be.width,Be.height,0,ke,Je,Be.data)}else if(C.isDataArrayTexture)if(st){if(At&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,tt,Se.width,Se.height,Se.depth),G)if(C.layerUpdates.size>0){const ae=I_(Se.width,Se.height,C.format,C.type);for(const he of C.layerUpdates){const Le=Se.data.subarray(he*ae/Se.data.BYTES_PER_ELEMENT,(he+1)*ae/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,he,Se.width,Se.height,1,ke,Je,Le)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,ke,Je,Se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,tt,Se.width,Se.height,Se.depth,0,ke,Je,Se.data);else if(C.isData3DTexture)st?(At&&t.texStorage3D(n.TEXTURE_3D,Pe,tt,Se.width,Se.height,Se.depth),G&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,ke,Je,Se.data)):t.texImage3D(n.TEXTURE_3D,0,tt,Se.width,Se.height,Se.depth,0,ke,Je,Se.data);else if(C.isFramebufferTexture){if(At)if(st)t.texStorage2D(n.TEXTURE_2D,Pe,tt,Se.width,Se.height);else{let ae=Se.width,he=Se.height;for(let Le=0;Le<Pe;Le++)t.texImage2D(n.TEXTURE_2D,Le,tt,ae,he,0,ke,Je,null),ae>>=1,he>>=1}}else if(dt.length>0){if(st&&At){const ae=qe(dt[0]);t.texStorage2D(n.TEXTURE_2D,Pe,tt,ae.width,ae.height)}for(let ae=0,he=dt.length;ae<he;ae++)Be=dt[ae],st?G&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,ke,Je,Be):t.texImage2D(n.TEXTURE_2D,ae,tt,ke,Je,Be);C.generateMipmaps=!1}else if(st){if(At){const ae=qe(Se);t.texStorage2D(n.TEXTURE_2D,Pe,tt,ae.width,ae.height)}G&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ke,Je,Se)}else t.texImage2D(n.TEXTURE_2D,0,tt,ke,Je,Se);x(C)&&y(me),Ge.__version=de.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function fe(L,C,K){if(C.image.length!==6)return;const me=Ue(L,C),ve=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+K);const de=r.get(ve);if(ve.version!==de.__version||me===!0){t.activeTexture(n.TEXTURE0+K);const Ge=xt.getPrimaries(xt.workingColorSpace),Re=C.colorSpace===Vr?null:xt.getPrimaries(C.colorSpace),Fe=C.colorSpace===Vr||Ge===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);const ct=C.isCompressedTexture||C.image[0].isCompressedTexture,Se=C.image[0]&&C.image[0].isDataTexture,ke=[];for(let he=0;he<6;he++)!ct&&!Se?ke[he]=E(C.image[he],!0,o.maxCubemapSize):ke[he]=Se?C.image[he].image:C.image[he],ke[he]=Rt(C,ke[he]);const Je=ke[0],tt=l.convert(C.format,C.colorSpace),Be=l.convert(C.type),dt=b(C.internalFormat,tt,Be,C.colorSpace),st=C.isVideoTexture!==!0,At=de.__version===void 0||me===!0,G=ve.dataReady;let Pe=k(C,Je);ie(n.TEXTURE_CUBE_MAP,C);let ae;if(ct){st&&At&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,dt,Je.width,Je.height);for(let he=0;he<6;he++){ae=ke[he].mipmaps;for(let Le=0;Le<ae.length;Le++){const De=ae[Le];C.format!==Mi?tt!==null?st?G&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le,0,0,De.width,De.height,tt,De.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le,dt,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):st?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le,0,0,De.width,De.height,tt,Be,De.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le,dt,De.width,De.height,0,tt,Be,De.data)}}}else{if(ae=C.mipmaps,st&&At){ae.length>0&&Pe++;const he=qe(ke[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,dt,he.width,he.height)}for(let he=0;he<6;he++)if(Se){st?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ke[he].width,ke[he].height,tt,Be,ke[he].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,dt,ke[he].width,ke[he].height,0,tt,Be,ke[he].data);for(let Le=0;Le<ae.length;Le++){const ot=ae[Le].image[he].image;st?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le+1,0,0,ot.width,ot.height,tt,Be,ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le+1,dt,ot.width,ot.height,0,tt,Be,ot.data)}}else{st?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,tt,Be,ke[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,dt,tt,Be,ke[he]);for(let Le=0;Le<ae.length;Le++){const De=ae[Le];st?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le+1,0,0,tt,Be,De.image[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Le+1,dt,tt,Be,De.image[he])}}}x(C)&&y(n.TEXTURE_CUBE_MAP),de.__version=ve.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function Ee(L,C,K,me,ve,de){const Ge=l.convert(K.format,K.colorSpace),Re=l.convert(K.type),Fe=b(K.internalFormat,Ge,Re,K.colorSpace),ct=r.get(C),Se=r.get(K);if(Se.__renderTarget=C,!ct.__hasExternalTextures){const ke=Math.max(1,C.width>>de),Je=Math.max(1,C.height>>de);ve===n.TEXTURE_3D||ve===n.TEXTURE_2D_ARRAY?t.texImage3D(ve,de,Fe,ke,Je,C.depth,0,Ge,Re,null):t.texImage2D(ve,de,Fe,ke,Je,0,Ge,Re,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),ft(C)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,ve,Se.__webglTexture,0,pt(C)):(ve===n.TEXTURE_2D||ve>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,me,ve,Se.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(L,C,K){if(n.bindRenderbuffer(n.RENDERBUFFER,L),C.depthBuffer){const me=C.depthTexture,ve=me&&me.isDepthTexture?me.type:null,de=A(C.stencilBuffer,ve),Ge=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=pt(C);ft(C)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re,de,C.width,C.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,de,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,de,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ge,n.RENDERBUFFER,L)}else{const me=C.textures;for(let ve=0;ve<me.length;ve++){const de=me[ve],Ge=l.convert(de.format,de.colorSpace),Re=l.convert(de.type),Fe=b(de.internalFormat,Ge,Re,de.colorSpace),ct=pt(C);K&&ft(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,Fe,C.width,C.height):ft(C)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct,Fe,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Fe,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(L,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const me=r.get(C.depthTexture);me.__renderTarget=C,(!me.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),pe(C.depthTexture,0);const ve=me.__webglTexture,de=pt(C);if(C.depthTexture.format===So)ft(C)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ve,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ve,0);else if(C.depthTexture.format===Po)ft(C)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ve,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ve,0);else throw new Error("Unknown depthTexture format")}function Ne(L){const C=r.get(L),K=L.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==L.depthTexture){const me=L.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),me){const ve=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,me.removeEventListener("dispose",ve)};me.addEventListener("dispose",ve),C.__depthDisposeCallback=ve}C.__boundDepthTexture=me}if(L.depthTexture&&!C.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");Ce(C.__webglFramebuffer,L)}else if(K){C.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[me]),C.__webglDepthbuffer[me]===void 0)C.__webglDepthbuffer[me]=n.createRenderbuffer(),ye(C.__webglDepthbuffer[me],L,!1);else{const ve=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=C.__webglDepthbuffer[me];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,de)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),ye(C.__webglDepthbuffer,L,!1);else{const me=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,ve)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qe(L,C,K){const me=r.get(L);C!==void 0&&Ee(me.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&Ne(L)}function bt(L){const C=L.texture,K=r.get(L),me=r.get(C);L.addEventListener("dispose",N);const ve=L.textures,de=L.isWebGLCubeRenderTarget===!0,Ge=ve.length>1;if(Ge||(me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture()),me.__version=C.version,u.memory.textures++),de){K.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(C.mipmaps&&C.mipmaps.length>0){K.__webglFramebuffer[Re]=[];for(let Fe=0;Fe<C.mipmaps.length;Fe++)K.__webglFramebuffer[Re][Fe]=n.createFramebuffer()}else K.__webglFramebuffer[Re]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){K.__webglFramebuffer=[];for(let Re=0;Re<C.mipmaps.length;Re++)K.__webglFramebuffer[Re]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(Ge)for(let Re=0,Fe=ve.length;Re<Fe;Re++){const ct=r.get(ve[Re]);ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture(),u.memory.textures++)}if(L.samples>0&&ft(L)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Re=0;Re<ve.length;Re++){const Fe=ve[Re];K.__webglColorRenderbuffer[Re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[Re]);const ct=l.convert(Fe.format,Fe.colorSpace),Se=l.convert(Fe.type),ke=b(Fe.internalFormat,ct,Se,Fe.colorSpace,L.isXRRenderTarget===!0),Je=pt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Je,ke,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,K.__webglColorRenderbuffer[Re])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),ye(K.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,me.__webglTexture),ie(n.TEXTURE_CUBE_MAP,C);for(let Re=0;Re<6;Re++)if(C.mipmaps&&C.mipmaps.length>0)for(let Fe=0;Fe<C.mipmaps.length;Fe++)Ee(K.__webglFramebuffer[Re][Fe],L,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Fe);else Ee(K.__webglFramebuffer[Re],L,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);x(C)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ge){for(let Re=0,Fe=ve.length;Re<Fe;Re++){const ct=ve[Re],Se=r.get(ct);t.bindTexture(n.TEXTURE_2D,Se.__webglTexture),ie(n.TEXTURE_2D,ct),Ee(K.__webglFramebuffer,L,ct,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,0),x(ct)&&y(n.TEXTURE_2D)}t.unbindTexture()}else{let Re=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Re=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Re,me.__webglTexture),ie(Re,C),C.mipmaps&&C.mipmaps.length>0)for(let Fe=0;Fe<C.mipmaps.length;Fe++)Ee(K.__webglFramebuffer[Fe],L,C,n.COLOR_ATTACHMENT0,Re,Fe);else Ee(K.__webglFramebuffer,L,C,n.COLOR_ATTACHMENT0,Re,0);x(C)&&y(Re),t.unbindTexture()}L.depthBuffer&&Ne(L)}function mt(L){const C=L.textures;for(let K=0,me=C.length;K<me;K++){const ve=C[K];if(x(ve)){const de=R(L),Ge=r.get(ve).__webglTexture;t.bindTexture(de,Ge),y(de),t.unbindTexture()}}}const It=[],X=[];function Sn(L){if(L.samples>0){if(ft(L)===!1){const C=L.textures,K=L.width,me=L.height;let ve=n.COLOR_BUFFER_BIT;const de=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ge=r.get(L),Re=C.length>1;if(Re)for(let Fe=0;Fe<C.length;Fe++)t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let Fe=0;Fe<C.length;Fe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ve|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ve|=n.STENCIL_BUFFER_BIT)),Re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ge.__webglColorRenderbuffer[Fe]);const ct=r.get(C[Fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ct,0)}n.blitFramebuffer(0,0,K,me,0,0,K,me,ve,n.NEAREST),d===!0&&(It.length=0,X.length=0,It.push(n.COLOR_ATTACHMENT0+Fe),L.depthBuffer&&L.resolveDepthBuffer===!1&&(It.push(de),X.push(de),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,X)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,It))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Re)for(let Fe=0;Fe<C.length;Fe++){t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,Ge.__webglColorRenderbuffer[Fe]);const ct=r.get(C[Fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,ct,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&d){const C=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function pt(L){return Math.min(o.maxSamples,L.samples)}function ft(L){const C=r.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function $e(L){const C=u.render.frame;m.get(L)!==C&&(m.set(L,C),L.update())}function Rt(L,C){const K=L.colorSpace,me=L.format,ve=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||K!==Io&&K!==Vr&&(xt.getTransfer(K)===Dt?(me!==Mi||ve!==cr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),C}function qe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=q,this.resetTextureUnits=Q,this.setTexture2D=pe,this.setTexture2DArray=ue,this.setTexture3D=se,this.setTextureCube=V,this.rebindTextures=Qe,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=Sn,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=ft}function k2(n,e){function t(r,o=Vr){let l;const u=xt.getTransfer(o);if(r===cr)return n.UNSIGNED_BYTE;if(r===Cp)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Rp)return n.UNSIGNED_SHORT_5_5_5_1;if(r===wx)return n.UNSIGNED_INT_5_9_9_9_REV;if(r===Ex)return n.BYTE;if(r===Tx)return n.SHORT;if(r===Fa)return n.UNSIGNED_SHORT;if(r===Ap)return n.INT;if(r===As)return n.UNSIGNED_INT;if(r===sr)return n.FLOAT;if(r===Ga)return n.HALF_FLOAT;if(r===Ax)return n.ALPHA;if(r===Cx)return n.RGB;if(r===Mi)return n.RGBA;if(r===Rx)return n.LUMINANCE;if(r===Px)return n.LUMINANCE_ALPHA;if(r===So)return n.DEPTH_COMPONENT;if(r===Po)return n.DEPTH_STENCIL;if(r===bx)return n.RED;if(r===Pp)return n.RED_INTEGER;if(r===Dx)return n.RG;if(r===bp)return n.RG_INTEGER;if(r===Dp)return n.RGBA_INTEGER;if(r===Nu||r===Fu||r===Ou||r===ku)if(u===Dt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Nu)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Fu)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ou)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ku)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Nu)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Fu)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ou)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ku)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===mh||r===gh||r===vh||r===_h)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===mh)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===gh)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===vh)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===_h)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===yh||r===xh||r===Sh)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===yh||r===xh)return u===Dt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===Sh)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Mh||r===Eh||r===Th||r===wh||r===Ah||r===Ch||r===Rh||r===Ph||r===bh||r===Dh||r===Lh||r===Ih||r===Uh||r===Nh)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===Mh)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Eh)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Th)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===wh)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ah)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ch)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Rh)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ph)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===bh)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Dh)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Lh)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ih)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Uh)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Nh)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Bu||r===Fh||r===Oh)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===Bu)return u===Dt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Fh)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Oh)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Lx||r===kh||r===Bh||r===zh)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===Bu)return l.COMPRESSED_RED_RGTC1_EXT;if(r===kh)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Bh)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===zh)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ro?n.UNSIGNED_INT_24_8:n[r]!==void 0?n[r]:null}return{convert:t}}class B2 extends ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Au extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const z2={type:"move"};class kd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Au,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Au,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Au,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,u=null;const c=this._targetRay,d=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){u=!0;for(const E of e.hand.values()){const x=t.getJointPose(E,r),y=this._getHandJoint(h,E);x!==null&&(y.matrix.fromArray(x.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=x.radius),y.visible=x!==null}const m=h.joints["index-finger-tip"],g=h.joints["thumb-tip"],v=m.position.distanceTo(g.position),S=.02,M=.005;h.inputState.pinching&&v>S+M?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&v<=S-M&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1));c!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(z2)))}return c!==null&&(c.visible=o!==null),d!==null&&(d.visible=l!==null),h!==null&&(h.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new Au;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const V2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H2=`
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

}`;class G2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const o=new Bn,l=e.properties.get(o);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Xr({vertexShader:V2,fragmentShader:H2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fi(new ac(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class W2 extends Uo{constructor(e,t){super();const r=this;let o=null,l=1,u=null,c="local-floor",d=1,h=null,m=null,g=null,v=null,S=null,M=null;const E=new G2,x=t.getContextAttributes();let y=null,R=null;const b=[],A=[],k=new Ct;let U=null;const N=new ai;N.viewport=new Xt;const F=new ai;F.viewport=new Xt;const D=[N,F],w=new B2;let B=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let fe=b[J];return fe===void 0&&(fe=new kd,b[J]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(J){let fe=b[J];return fe===void 0&&(fe=new kd,b[J]=fe),fe.getGripSpace()},this.getHand=function(J){let fe=b[J];return fe===void 0&&(fe=new kd,b[J]=fe),fe.getHandSpace()};function q(J){const fe=A.indexOf(J.inputSource);if(fe===-1)return;const Ee=b[fe];Ee!==void 0&&(Ee.update(J.inputSource,J.frame,h||u),Ee.dispatchEvent({type:J.type,data:J.inputSource}))}function ce(){o.removeEventListener("select",q),o.removeEventListener("selectstart",q),o.removeEventListener("selectend",q),o.removeEventListener("squeeze",q),o.removeEventListener("squeezestart",q),o.removeEventListener("squeezeend",q),o.removeEventListener("end",ce),o.removeEventListener("inputsourceschange",pe);for(let J=0;J<b.length;J++){const fe=A[J];fe!==null&&(A[J]=null,b[J].disconnect(fe))}B=null,Q=null,E.reset(),e.setRenderTarget(y),S=null,v=null,g=null,o=null,R=null,Ue.stop(),r.isPresenting=!1,e.setPixelRatio(U),e.setSize(k.width,k.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){l=J,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){c=J,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||u},this.setReferenceSpace=function(J){h=J},this.getBaseLayer=function(){return v!==null?v:S},this.getBinding=function(){return g},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(J){if(o=J,o!==null){if(y=e.getRenderTarget(),o.addEventListener("select",q),o.addEventListener("selectstart",q),o.addEventListener("selectend",q),o.addEventListener("squeeze",q),o.addEventListener("squeezestart",q),o.addEventListener("squeezeend",q),o.addEventListener("end",ce),o.addEventListener("inputsourceschange",pe),x.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(k),o.renderState.layers===void 0){const fe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:l};S=new XRWebGLLayer(o,t,fe),o.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),R=new Cs(S.framebufferWidth,S.framebufferHeight,{format:Mi,type:cr,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let fe=null,Ee=null,ye=null;x.depth&&(ye=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=x.stencil?Po:So,Ee=x.stencil?Ro:As);const Ce={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:l};g=new XRWebGLBinding(o,t),v=g.createProjectionLayer(Ce),o.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),R=new Cs(v.textureWidth,v.textureHeight,{format:Mi,type:cr,depthTexture:new Yx(v.textureWidth,v.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(d),h=null,u=await o.requestReferenceSpace(c),Ue.setContext(o),Ue.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function pe(J){for(let fe=0;fe<J.removed.length;fe++){const Ee=J.removed[fe],ye=A.indexOf(Ee);ye>=0&&(A[ye]=null,b[ye].disconnect(Ee))}for(let fe=0;fe<J.added.length;fe++){const Ee=J.added[fe];let ye=A.indexOf(Ee);if(ye===-1){for(let Ne=0;Ne<b.length;Ne++)if(Ne>=A.length){A.push(Ee),ye=Ne;break}else if(A[Ne]===null){A[Ne]=Ee,ye=Ne;break}if(ye===-1)break}const Ce=b[ye];Ce&&Ce.connect(Ee)}}const ue=new Z,se=new Z;function V(J,fe,Ee){ue.setFromMatrixPosition(fe.matrixWorld),se.setFromMatrixPosition(Ee.matrixWorld);const ye=ue.distanceTo(se),Ce=fe.projectionMatrix.elements,Ne=Ee.projectionMatrix.elements,Qe=Ce[14]/(Ce[10]-1),bt=Ce[14]/(Ce[10]+1),mt=(Ce[9]+1)/Ce[5],It=(Ce[9]-1)/Ce[5],X=(Ce[8]-1)/Ce[0],Sn=(Ne[8]+1)/Ne[0],pt=Qe*X,ft=Qe*Sn,$e=ye/(-X+Sn),Rt=$e*-X;if(fe.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Rt),J.translateZ($e),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ce[10]===-1)J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const qe=Qe+$e,L=bt+$e,C=pt-Rt,K=ft+(ye-Rt),me=mt*bt/L*qe,ve=It*bt/L*qe;J.projectionMatrix.makePerspective(C,K,me,ve,qe,L),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function le(J,fe){fe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(fe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(o===null)return;let fe=J.near,Ee=J.far;E.texture!==null&&(E.depthNear>0&&(fe=E.depthNear),E.depthFar>0&&(Ee=E.depthFar)),w.near=F.near=N.near=fe,w.far=F.far=N.far=Ee,(B!==w.near||Q!==w.far)&&(o.updateRenderState({depthNear:w.near,depthFar:w.far}),B=w.near,Q=w.far),N.layers.mask=J.layers.mask|2,F.layers.mask=J.layers.mask|4,w.layers.mask=N.layers.mask|F.layers.mask;const ye=J.parent,Ce=w.cameras;le(w,ye);for(let Ne=0;Ne<Ce.length;Ne++)le(Ce[Ne],ye);Ce.length===2?V(w,N,F):w.projectionMatrix.copy(N.projectionMatrix),oe(J,w,ye)};function oe(J,fe,Ee){Ee===null?J.matrix.copy(fe.matrixWorld):(J.matrix.copy(Ee.matrixWorld),J.matrix.invert(),J.matrix.multiply(fe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Vh*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(v===null&&S===null))return d},this.setFoveation=function(J){d=J,v!==null&&(v.fixedFoveation=J),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=J)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(w)};let O=null;function ie(J,fe){if(m=fe.getViewerPose(h||u),M=fe,m!==null){const Ee=m.views;S!==null&&(e.setRenderTargetFramebuffer(R,S.framebuffer),e.setRenderTarget(R));let ye=!1;Ee.length!==w.cameras.length&&(w.cameras.length=0,ye=!0);for(let Ne=0;Ne<Ee.length;Ne++){const Qe=Ee[Ne];let bt=null;if(S!==null)bt=S.getViewport(Qe);else{const It=g.getViewSubImage(v,Qe);bt=It.viewport,Ne===0&&(e.setRenderTargetTextures(R,It.colorTexture,v.ignoreDepthValues?void 0:It.depthStencilTexture),e.setRenderTarget(R))}let mt=D[Ne];mt===void 0&&(mt=new ai,mt.layers.enable(Ne),mt.viewport=new Xt,D[Ne]=mt),mt.matrix.fromArray(Qe.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(Qe.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(bt.x,bt.y,bt.width,bt.height),Ne===0&&(w.matrix.copy(mt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ye===!0&&w.cameras.push(mt)}const Ce=o.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){const Ne=g.getDepthInformation(Ee[0]);Ne&&Ne.isValid&&Ne.texture&&E.init(e,Ne,o.renderState)}}for(let Ee=0;Ee<b.length;Ee++){const ye=A[Ee],Ce=b[Ee];ye!==null&&Ce!==void 0&&Ce.update(ye,fe,h||u)}O&&O(J,fe),fe.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:fe}),M=null}const Ue=new Xx;Ue.setAnimationLoop(ie),this.setAnimationLoop=function(J){O=J},this.dispose=function(){}}}const ps=new fr,j2=new Yt;function X2(n,e){function t(x,y){x.matrixAutoUpdate===!0&&x.updateMatrix(),y.value.copy(x.matrix)}function r(x,y){y.color.getRGB(x.fogColor.value,Hx(n)),y.isFog?(x.fogNear.value=y.near,x.fogFar.value=y.far):y.isFogExp2&&(x.fogDensity.value=y.density)}function o(x,y,R,b,A){y.isMeshBasicMaterial||y.isMeshLambertMaterial?l(x,y):y.isMeshToonMaterial?(l(x,y),g(x,y)):y.isMeshPhongMaterial?(l(x,y),m(x,y)):y.isMeshStandardMaterial?(l(x,y),v(x,y),y.isMeshPhysicalMaterial&&S(x,y,A)):y.isMeshMatcapMaterial?(l(x,y),M(x,y)):y.isMeshDepthMaterial?l(x,y):y.isMeshDistanceMaterial?(l(x,y),E(x,y)):y.isMeshNormalMaterial?l(x,y):y.isLineBasicMaterial?(u(x,y),y.isLineDashedMaterial&&c(x,y)):y.isPointsMaterial?d(x,y,R,b):y.isSpriteMaterial?h(x,y):y.isShadowMaterial?(x.color.value.copy(y.color),x.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function l(x,y){x.opacity.value=y.opacity,y.color&&x.diffuse.value.copy(y.color),y.emissive&&x.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(x.map.value=y.map,t(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.bumpMap&&(x.bumpMap.value=y.bumpMap,t(y.bumpMap,x.bumpMapTransform),x.bumpScale.value=y.bumpScale,y.side===kn&&(x.bumpScale.value*=-1)),y.normalMap&&(x.normalMap.value=y.normalMap,t(y.normalMap,x.normalMapTransform),x.normalScale.value.copy(y.normalScale),y.side===kn&&x.normalScale.value.negate()),y.displacementMap&&(x.displacementMap.value=y.displacementMap,t(y.displacementMap,x.displacementMapTransform),x.displacementScale.value=y.displacementScale,x.displacementBias.value=y.displacementBias),y.emissiveMap&&(x.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,x.emissiveMapTransform)),y.specularMap&&(x.specularMap.value=y.specularMap,t(y.specularMap,x.specularMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest);const R=e.get(y),b=R.envMap,A=R.envMapRotation;b&&(x.envMap.value=b,ps.copy(A),ps.x*=-1,ps.y*=-1,ps.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),x.envMapRotation.value.setFromMatrix4(j2.makeRotationFromEuler(ps)),x.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=y.reflectivity,x.ior.value=y.ior,x.refractionRatio.value=y.refractionRatio),y.lightMap&&(x.lightMap.value=y.lightMap,x.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,x.lightMapTransform)),y.aoMap&&(x.aoMap.value=y.aoMap,x.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,x.aoMapTransform))}function u(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,y.map&&(x.map.value=y.map,t(y.map,x.mapTransform))}function c(x,y){x.dashSize.value=y.dashSize,x.totalSize.value=y.dashSize+y.gapSize,x.scale.value=y.scale}function d(x,y,R,b){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.size.value=y.size*R,x.scale.value=b*.5,y.map&&(x.map.value=y.map,t(y.map,x.uvTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function h(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.rotation.value=y.rotation,y.map&&(x.map.value=y.map,t(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function m(x,y){x.specular.value.copy(y.specular),x.shininess.value=Math.max(y.shininess,1e-4)}function g(x,y){y.gradientMap&&(x.gradientMap.value=y.gradientMap)}function v(x,y){x.metalness.value=y.metalness,y.metalnessMap&&(x.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,x.metalnessMapTransform)),x.roughness.value=y.roughness,y.roughnessMap&&(x.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,x.roughnessMapTransform)),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)}function S(x,y,R){x.ior.value=y.ior,y.sheen>0&&(x.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),x.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(x.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,x.sheenColorMapTransform)),y.sheenRoughnessMap&&(x.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,x.sheenRoughnessMapTransform))),y.clearcoat>0&&(x.clearcoat.value=y.clearcoat,x.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(x.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,x.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(x.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===kn&&x.clearcoatNormalScale.value.negate())),y.dispersion>0&&(x.dispersion.value=y.dispersion),y.iridescence>0&&(x.iridescence.value=y.iridescence,x.iridescenceIOR.value=y.iridescenceIOR,x.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(x.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,x.iridescenceMapTransform)),y.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),y.transmission>0&&(x.transmission.value=y.transmission,x.transmissionSamplerMap.value=R.texture,x.transmissionSamplerSize.value.set(R.width,R.height),y.transmissionMap&&(x.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,x.transmissionMapTransform)),x.thickness.value=y.thickness,y.thicknessMap&&(x.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=y.attenuationDistance,x.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(x.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(x.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=y.specularIntensity,x.specularColor.value.copy(y.specularColor),y.specularColorMap&&(x.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,x.specularColorMapTransform)),y.specularIntensityMap&&(x.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,x.specularIntensityMapTransform))}function M(x,y){y.matcap&&(x.matcap.value=y.matcap)}function E(x,y){const R=e.get(y).light;x.referencePosition.value.setFromMatrixPosition(R.matrixWorld),x.nearDistance.value=R.shadow.camera.near,x.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function Y2(n,e,t,r){let o={},l={},u=[];const c=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function d(R,b){const A=b.program;r.uniformBlockBinding(R,A)}function h(R,b){let A=o[R.id];A===void 0&&(M(R),A=m(R),o[R.id]=A,R.addEventListener("dispose",x));const k=b.program;r.updateUBOMapping(R,k);const U=e.render.frame;l[R.id]!==U&&(v(R),l[R.id]=U)}function m(R){const b=g();R.__bindingPointIndex=b;const A=n.createBuffer(),k=R.__size,U=R.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,k,U),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,A),A}function g(){for(let R=0;R<c;R++)if(u.indexOf(R)===-1)return u.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(R){const b=o[R.id],A=R.uniforms,k=R.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let U=0,N=A.length;U<N;U++){const F=Array.isArray(A[U])?A[U]:[A[U]];for(let D=0,w=F.length;D<w;D++){const B=F[D];if(S(B,U,D,k)===!0){const Q=B.__offset,q=Array.isArray(B.value)?B.value:[B.value];let ce=0;for(let pe=0;pe<q.length;pe++){const ue=q[pe],se=E(ue);typeof ue=="number"||typeof ue=="boolean"?(B.__data[0]=ue,n.bufferSubData(n.UNIFORM_BUFFER,Q+ce,B.__data)):ue.isMatrix3?(B.__data[0]=ue.elements[0],B.__data[1]=ue.elements[1],B.__data[2]=ue.elements[2],B.__data[3]=0,B.__data[4]=ue.elements[3],B.__data[5]=ue.elements[4],B.__data[6]=ue.elements[5],B.__data[7]=0,B.__data[8]=ue.elements[6],B.__data[9]=ue.elements[7],B.__data[10]=ue.elements[8],B.__data[11]=0):(ue.toArray(B.__data,ce),ce+=se.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Q,B.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function S(R,b,A,k){const U=R.value,N=b+"_"+A;if(k[N]===void 0)return typeof U=="number"||typeof U=="boolean"?k[N]=U:k[N]=U.clone(),!0;{const F=k[N];if(typeof U=="number"||typeof U=="boolean"){if(F!==U)return k[N]=U,!0}else if(F.equals(U)===!1)return F.copy(U),!0}return!1}function M(R){const b=R.uniforms;let A=0;const k=16;for(let N=0,F=b.length;N<F;N++){const D=Array.isArray(b[N])?b[N]:[b[N]];for(let w=0,B=D.length;w<B;w++){const Q=D[w],q=Array.isArray(Q.value)?Q.value:[Q.value];for(let ce=0,pe=q.length;ce<pe;ce++){const ue=q[ce],se=E(ue),V=A%k,le=V%se.boundary,oe=V+le;A+=le,oe!==0&&k-oe<se.storage&&(A+=k-oe),Q.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=A,A+=se.storage}}}const U=A%k;return U>0&&(A+=k-U),R.__size=A,R.__cache={},this}function E(R){const b={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(b.boundary=4,b.storage=4):R.isVector2?(b.boundary=8,b.storage=8):R.isVector3||R.isColor?(b.boundary=16,b.storage=12):R.isVector4?(b.boundary=16,b.storage=16):R.isMatrix3?(b.boundary=48,b.storage=48):R.isMatrix4?(b.boundary=64,b.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),b}function x(R){const b=R.target;b.removeEventListener("dispose",x);const A=u.indexOf(b.__bindingPointIndex);u.splice(A,1),n.deleteBuffer(o[b.id]),delete o[b.id],delete l[b.id]}function y(){for(const R in o)n.deleteBuffer(o[R]);u=[],o={},l={}}return{bind:d,update:h,dispose:y}}class q2{constructor(e={}){const{canvas:t=NC(),context:r=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:c=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:h=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:v=!1}=e;this.isWebGLRenderer=!0;let S;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=r.getContextAttributes().alpha}else S=u;const M=new Uint32Array(4),E=new Int32Array(4);let x=null,y=null;const R=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=oi,this.toneMapping=Gr,this.toneMappingExposure=1;const A=this;let k=!1,U=0,N=0,F=null,D=-1,w=null;const B=new Xt,Q=new Xt;let q=null;const ce=new Tt(0);let pe=0,ue=t.width,se=t.height,V=1,le=null,oe=null;const O=new Xt(0,0,ue,se),ie=new Xt(0,0,ue,se);let Ue=!1;const J=new jx;let fe=!1,Ee=!1;const ye=new Yt,Ce=new Yt,Ne=new Z,Qe=new Xt,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let mt=!1;function It(){return F===null?V:1}let X=r;function Sn(P,W){return t.getContext(P,W)}try{const P={alpha:!0,depth:o,stencil:l,antialias:c,premultipliedAlpha:d,preserveDrawingBuffer:h,powerPreference:m,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${wp}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",De,!1),X===null){const W="webgl2";if(X=Sn(W,P),X===null)throw Sn(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let pt,ft,$e,Rt,qe,L,C,K,me,ve,de,Ge,Re,Fe,ct,Se,ke,Je,tt,Be,dt,st,At,G;function Pe(){pt=new Jb(X),pt.init(),st=new k2(X,pt),ft=new Xb(X,pt,e,st),$e=new N2(X,pt),ft.reverseDepthBuffer&&v&&$e.buffers.depth.setReversed(!0),Rt=new nD(X),qe=new x2,L=new O2(X,pt,$e,qe,ft,st,Rt),C=new qb(A),K=new Qb(A),me=new lR(X),At=new Wb(X,me),ve=new eD(X,me,Rt,At),de=new rD(X,ve,me,Rt),tt=new iD(X,ft,L),Se=new Yb(qe),Ge=new y2(A,C,K,pt,ft,At,Se),Re=new X2(A,qe),Fe=new M2,ct=new R2(pt),Je=new Gb(A,C,K,$e,de,S,d),ke=new I2(A,de,ft),G=new Y2(X,Rt,ft,$e),Be=new jb(X,pt,Rt),dt=new tD(X,pt,Rt),Rt.programs=Ge.programs,A.capabilities=ft,A.extensions=pt,A.properties=qe,A.renderLists=Fe,A.shadowMap=ke,A.state=$e,A.info=Rt}Pe();const ae=new W2(A,X);this.xr=ae,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const P=pt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=pt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(P){P!==void 0&&(V=P,this.setSize(ue,se,!1))},this.getSize=function(P){return P.set(ue,se)},this.setSize=function(P,W,te=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ue=P,se=W,t.width=Math.floor(P*V),t.height=Math.floor(W*V),te===!0&&(t.style.width=P+"px",t.style.height=W+"px"),this.setViewport(0,0,P,W)},this.getDrawingBufferSize=function(P){return P.set(ue*V,se*V).floor()},this.setDrawingBufferSize=function(P,W,te){ue=P,se=W,V=te,t.width=Math.floor(P*te),t.height=Math.floor(W*te),this.setViewport(0,0,P,W)},this.getCurrentViewport=function(P){return P.copy(B)},this.getViewport=function(P){return P.copy(O)},this.setViewport=function(P,W,te,ne){P.isVector4?O.set(P.x,P.y,P.z,P.w):O.set(P,W,te,ne),$e.viewport(B.copy(O).multiplyScalar(V).round())},this.getScissor=function(P){return P.copy(ie)},this.setScissor=function(P,W,te,ne){P.isVector4?ie.set(P.x,P.y,P.z,P.w):ie.set(P,W,te,ne),$e.scissor(Q.copy(ie).multiplyScalar(V).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(P){$e.setScissorTest(Ue=P)},this.setOpaqueSort=function(P){le=P},this.setTransparentSort=function(P){oe=P},this.getClearColor=function(P){return P.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor.apply(Je,arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha.apply(Je,arguments)},this.clear=function(P=!0,W=!0,te=!0){let ne=0;if(P){let j=!1;if(F!==null){const we=F.texture.format;j=we===Dp||we===bp||we===Pp}if(j){const we=F.texture.type,Me=we===cr||we===As||we===Fa||we===Ro||we===Cp||we===Rp,We=Je.getClearColor(),Ve=Je.getClearAlpha(),nt=We.r,rt=We.g,je=We.b;Me?(M[0]=nt,M[1]=rt,M[2]=je,M[3]=Ve,X.clearBufferuiv(X.COLOR,0,M)):(E[0]=nt,E[1]=rt,E[2]=je,E[3]=Ve,X.clearBufferiv(X.COLOR,0,E))}else ne|=X.COLOR_BUFFER_BIT}W&&(ne|=X.DEPTH_BUFFER_BIT),te&&(ne|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",De,!1),Fe.dispose(),ct.dispose(),qe.dispose(),C.dispose(),K.dispose(),de.dispose(),At.dispose(),G.dispose(),Ge.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Ps),ae.removeEventListener("sessionend",dr),Vi.stop()};function he(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;const P=Rt.autoReset,W=ke.enabled,te=ke.autoUpdate,ne=ke.needsUpdate,j=ke.type;Pe(),Rt.autoReset=P,ke.enabled=W,ke.autoUpdate=te,ke.needsUpdate=ne,ke.type=j}function De(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ot(P){const W=P.target;W.removeEventListener("dispose",ot),Nt(W)}function Nt(P){Zt(P),qe.remove(P)}function Zt(P){const W=qe.get(P).programs;W!==void 0&&(W.forEach(function(te){Ge.releaseProgram(te)}),P.isShaderMaterial&&Ge.releaseShaderCache(P))}this.renderBufferDirect=function(P,W,te,ne,j,we){W===null&&(W=bt);const Me=j.isMesh&&j.matrixWorld.determinant()<0,We=Za(P,W,te,ne,j);$e.setMaterial(ne,Me);let Ve=te.index,nt=1;if(ne.wireframe===!0){if(Ve=ve.getWireframeAttribute(te),Ve===void 0)return;nt=2}const rt=te.drawRange,je=te.attributes.position;let vt=rt.start*nt,Et=(rt.start+rt.count)*nt;we!==null&&(vt=Math.max(vt,we.start*nt),Et=Math.min(Et,(we.start+we.count)*nt)),Ve!==null?(vt=Math.max(vt,0),Et=Math.min(Et,Ve.count)):je!=null&&(vt=Math.max(vt,0),Et=Math.min(Et,je.count));const gt=Et-vt;if(gt<0||gt===1/0)return;At.setup(j,ne,We,te,Ve);let dn,at=Be;if(Ve!==null&&(dn=me.get(Ve),at=dt,at.setIndex(dn)),j.isMesh)ne.wireframe===!0?($e.setLineWidth(ne.wireframeLinewidth*It()),at.setMode(X.LINES)):at.setMode(X.TRIANGLES);else if(j.isLine){let Ye=ne.linewidth;Ye===void 0&&(Ye=1),$e.setLineWidth(Ye*It()),j.isLineSegments?at.setMode(X.LINES):j.isLineLoop?at.setMode(X.LINE_LOOP):at.setMode(X.LINE_STRIP)}else j.isPoints?at.setMode(X.POINTS):j.isSprite&&at.setMode(X.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)at.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))at.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Ye=j._multiDrawStarts,ui=j._multiDrawCounts,St=j._multiDrawCount,hn=Ve?me.get(Ve).bytesPerElement:1,ci=qe.get(ne).currentProgram.getUniforms();for(let Qt=0;Qt<St;Qt++)ci.setValue(X,"_gl_DrawID",Qt),at.render(Ye[Qt]/hn,ui[Qt])}else if(j.isInstancedMesh)at.renderInstances(vt,gt,j.count);else if(te.isInstancedBufferGeometry){const Ye=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,ui=Math.min(te.instanceCount,Ye);at.renderInstances(vt,gt,ui)}else at.render(vt,gt)};function _t(P,W,te){P.transparent===!0&&P.side===rr&&P.forceSinglePass===!1?(P.side=kn,P.needsUpdate=!0,bs(P,W,te),P.side=jr,P.needsUpdate=!0,bs(P,W,te),P.side=rr):bs(P,W,te)}this.compile=function(P,W,te=null){te===null&&(te=P),y=ct.get(te),y.init(W),b.push(y),te.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(y.pushLight(j),j.castShadow&&y.pushShadow(j))}),P!==te&&P.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(y.pushLight(j),j.castShadow&&y.pushShadow(j))}),y.setupLights();const ne=new Set;return P.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const we=j.material;if(we)if(Array.isArray(we))for(let Me=0;Me<we.length;Me++){const We=we[Me];_t(We,te,j),ne.add(We)}else _t(we,te,j),ne.add(we)}),b.pop(),y=null,ne},this.compileAsync=function(P,W,te=null){const ne=this.compile(P,W,te);return new Promise(j=>{function we(){if(ne.forEach(function(Me){qe.get(Me).currentProgram.isReady()&&ne.delete(Me)}),ne.size===0){j(P);return}setTimeout(we,10)}pt.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Rn=null;function Mn(P){Rn&&Rn(P)}function Ps(){Vi.stop()}function dr(){Vi.start()}const Vi=new Xx;Vi.setAnimationLoop(Mn),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(P){Rn=P,ae.setAnimationLoop(P),P===null?Vi.stop():Vi.start()},ae.addEventListener("sessionstart",Ps),ae.addEventListener("sessionend",dr),this.render=function(P,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(W),W=ae.getCamera()),P.isScene===!0&&P.onBeforeRender(A,P,W,F),y=ct.get(P,b.length),y.init(W),b.push(y),Ce.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),J.setFromProjectionMatrix(Ce),Ee=this.localClippingEnabled,fe=Se.init(this.clippingPlanes,Ee),x=Fe.get(P,R.length),x.init(),R.push(x),ae.enabled===!0&&ae.isPresenting===!0){const we=A.xr.getDepthSensingMesh();we!==null&&Hi(we,W,-1/0,A.sortObjects)}Hi(P,W,0,A.sortObjects),x.finish(),A.sortObjects===!0&&x.sort(le,oe),mt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,mt&&Je.addToRenderList(x,P),this.info.render.frame++,fe===!0&&Se.beginShadows();const te=y.state.shadowsArray;ke.render(te,P,W),fe===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();const ne=x.opaque,j=x.transmissive;if(y.setupLights(),W.isArrayCamera){const we=W.cameras;if(j.length>0)for(let Me=0,We=we.length;Me<We;Me++){const Ve=we[Me];$r(ne,j,P,Ve)}mt&&Je.render(P);for(let Me=0,We=we.length;Me<We;Me++){const Ve=we[Me];qr(x,P,Ve,Ve.viewport)}}else j.length>0&&$r(ne,j,P,W),mt&&Je.render(P),qr(x,P,W);F!==null&&(L.updateMultisampleRenderTarget(F),L.updateRenderTargetMipmap(F)),P.isScene===!0&&P.onAfterRender(A,P,W),At.resetDefaultState(),D=-1,w=null,b.pop(),b.length>0?(y=b[b.length-1],fe===!0&&Se.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,R.pop(),R.length>0?x=R[R.length-1]:x=null};function Hi(P,W,te,ne){if(P.visible===!1)return;if(P.layers.test(W.layers)){if(P.isGroup)te=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(W);else if(P.isLight)y.pushLight(P),P.castShadow&&y.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||J.intersectsSprite(P)){ne&&Qe.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Ce);const Me=de.update(P),We=P.material;We.visible&&x.push(P,Me,We,te,Qe.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||J.intersectsObject(P))){const Me=de.update(P),We=P.material;if(ne&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Qe.copy(P.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Qe.copy(Me.boundingSphere.center)),Qe.applyMatrix4(P.matrixWorld).applyMatrix4(Ce)),Array.isArray(We)){const Ve=Me.groups;for(let nt=0,rt=Ve.length;nt<rt;nt++){const je=Ve[nt],vt=We[je.materialIndex];vt&&vt.visible&&x.push(P,Me,vt,te,Qe.z,je)}}else We.visible&&x.push(P,Me,We,te,Qe.z,null)}}const we=P.children;for(let Me=0,We=we.length;Me<We;Me++)Hi(we[Me],W,te,ne)}function qr(P,W,te,ne){const j=P.opaque,we=P.transmissive,Me=P.transparent;y.setupLightsView(te),fe===!0&&Se.setGlobalState(A.clippingPlanes,te),ne&&$e.viewport(B.copy(ne)),j.length>0&&hr(j,W,te),we.length>0&&hr(we,W,te),Me.length>0&&hr(Me,W,te),$e.buffers.depth.setTest(!0),$e.buffers.depth.setMask(!0),$e.buffers.color.setMask(!0),$e.setPolygonOffset(!1)}function $r(P,W,te,ne){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ne.id]===void 0&&(y.state.transmissionRenderTarget[ne.id]=new Cs(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?Ga:cr,minFilter:Es,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace}));const we=y.state.transmissionRenderTarget[ne.id],Me=ne.viewport||B;we.setSize(Me.z,Me.w);const We=A.getRenderTarget();A.setRenderTarget(we),A.getClearColor(ce),pe=A.getClearAlpha(),pe<1&&A.setClearColor(16777215,.5),A.clear(),mt&&Je.render(te);const Ve=A.toneMapping;A.toneMapping=Gr;const nt=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),y.setupLightsView(ne),fe===!0&&Se.setGlobalState(A.clippingPlanes,ne),hr(P,te,ne),L.updateMultisampleRenderTarget(we),L.updateRenderTargetMipmap(we),pt.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let je=0,vt=W.length;je<vt;je++){const Et=W[je],gt=Et.object,dn=Et.geometry,at=Et.material,Ye=Et.group;if(at.side===rr&&gt.layers.test(ne.layers)){const ui=at.side;at.side=kn,at.needsUpdate=!0,$a(gt,te,ne,dn,at,Ye),at.side=ui,at.needsUpdate=!0,rt=!0}}rt===!0&&(L.updateMultisampleRenderTarget(we),L.updateRenderTargetMipmap(we))}A.setRenderTarget(We),A.setClearColor(ce,pe),nt!==void 0&&(ne.viewport=nt),A.toneMapping=Ve}function hr(P,W,te){const ne=W.isScene===!0?W.overrideMaterial:null;for(let j=0,we=P.length;j<we;j++){const Me=P[j],We=Me.object,Ve=Me.geometry,nt=ne===null?Me.material:ne,rt=Me.group;We.layers.test(te.layers)&&$a(We,W,te,Ve,nt,rt)}}function $a(P,W,te,ne,j,we){P.onBeforeRender(A,W,te,ne,j,we),P.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),j.onBeforeRender(A,W,te,ne,P,we),j.transparent===!0&&j.side===rr&&j.forceSinglePass===!1?(j.side=kn,j.needsUpdate=!0,A.renderBufferDirect(te,W,ne,j,P,we),j.side=jr,j.needsUpdate=!0,A.renderBufferDirect(te,W,ne,j,P,we),j.side=rr):A.renderBufferDirect(te,W,ne,j,P,we),P.onAfterRender(A,W,te,ne,j,we)}function bs(P,W,te){W.isScene!==!0&&(W=bt);const ne=qe.get(P),j=y.state.lights,we=y.state.shadowsArray,Me=j.state.version,We=Ge.getParameters(P,j.state,we,W,te),Ve=Ge.getProgramCacheKey(We);let nt=ne.programs;ne.environment=P.isMeshStandardMaterial?W.environment:null,ne.fog=W.fog,ne.envMap=(P.isMeshStandardMaterial?K:C).get(P.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&P.envMap===null?W.environmentRotation:P.envMapRotation,nt===void 0&&(P.addEventListener("dispose",ot),nt=new Map,ne.programs=nt);let rt=nt.get(Ve);if(rt!==void 0){if(ne.currentProgram===rt&&ne.lightsStateVersion===Me)return wi(P,We),rt}else We.uniforms=Ge.getUniforms(P),P.onBeforeCompile(We,A),rt=Ge.acquireProgram(We,Ve),nt.set(Ve,rt),ne.uniforms=We.uniforms;const je=ne.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(je.clippingPlanes=Se.uniform),wi(P,We),ne.needsLights=cc(P),ne.lightsStateVersion=Me,ne.needsLights&&(je.ambientLightColor.value=j.state.ambient,je.lightProbe.value=j.state.probe,je.directionalLights.value=j.state.directional,je.directionalLightShadows.value=j.state.directionalShadow,je.spotLights.value=j.state.spot,je.spotLightShadows.value=j.state.spotShadow,je.rectAreaLights.value=j.state.rectArea,je.ltc_1.value=j.state.rectAreaLTC1,je.ltc_2.value=j.state.rectAreaLTC2,je.pointLights.value=j.state.point,je.pointLightShadows.value=j.state.pointShadow,je.hemisphereLights.value=j.state.hemi,je.directionalShadowMap.value=j.state.directionalShadowMap,je.directionalShadowMatrix.value=j.state.directionalShadowMatrix,je.spotShadowMap.value=j.state.spotShadowMap,je.spotLightMatrix.value=j.state.spotLightMatrix,je.spotLightMap.value=j.state.spotLightMap,je.pointShadowMap.value=j.state.pointShadowMap,je.pointShadowMatrix.value=j.state.pointShadowMatrix),ne.currentProgram=rt,ne.uniformsList=null,rt}function Ka(P){if(P.uniformsList===null){const W=P.currentProgram.getUniforms();P.uniformsList=zu.seqWithValue(W.seq,P.uniforms)}return P.uniformsList}function wi(P,W){const te=qe.get(P);te.outputColorSpace=W.outputColorSpace,te.batching=W.batching,te.batchingColor=W.batchingColor,te.instancing=W.instancing,te.instancingColor=W.instancingColor,te.instancingMorph=W.instancingMorph,te.skinning=W.skinning,te.morphTargets=W.morphTargets,te.morphNormals=W.morphNormals,te.morphColors=W.morphColors,te.morphTargetsCount=W.morphTargetsCount,te.numClippingPlanes=W.numClippingPlanes,te.numIntersection=W.numClipIntersection,te.vertexAlphas=W.vertexAlphas,te.vertexTangents=W.vertexTangents,te.toneMapping=W.toneMapping}function Za(P,W,te,ne,j){W.isScene!==!0&&(W=bt),L.resetTextureUnits();const we=W.fog,Me=ne.isMeshStandardMaterial?W.environment:null,We=F===null?A.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Io,Ve=(ne.isMeshStandardMaterial?K:C).get(ne.envMap||Me),nt=ne.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,rt=!!te.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),je=!!te.morphAttributes.position,vt=!!te.morphAttributes.normal,Et=!!te.morphAttributes.color;let gt=Gr;ne.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(gt=A.toneMapping);const dn=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,at=dn!==void 0?dn.length:0,Ye=qe.get(ne),ui=y.state.lights;if(fe===!0&&(Ee===!0||P!==w)){const En=P===w&&ne.id===D;Se.setState(ne,P,En)}let St=!1;ne.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==ui.state.version||Ye.outputColorSpace!==We||j.isBatchedMesh&&Ye.batching===!1||!j.isBatchedMesh&&Ye.batching===!0||j.isBatchedMesh&&Ye.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Ye.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Ye.instancing===!1||!j.isInstancedMesh&&Ye.instancing===!0||j.isSkinnedMesh&&Ye.skinning===!1||!j.isSkinnedMesh&&Ye.skinning===!0||j.isInstancedMesh&&Ye.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ye.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ye.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ye.instancingMorph===!1&&j.morphTexture!==null||Ye.envMap!==Ve||ne.fog===!0&&Ye.fog!==we||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Se.numPlanes||Ye.numIntersection!==Se.numIntersection)||Ye.vertexAlphas!==nt||Ye.vertexTangents!==rt||Ye.morphTargets!==je||Ye.morphNormals!==vt||Ye.morphColors!==Et||Ye.toneMapping!==gt||Ye.morphTargetsCount!==at)&&(St=!0):(St=!0,Ye.__version=ne.version);let hn=Ye.currentProgram;St===!0&&(hn=bs(ne,W,j));let ci=!1,Qt=!1,Ai=!1;const Lt=hn.getUniforms(),$n=Ye.uniforms;if($e.useProgram(hn.program)&&(ci=!0,Qt=!0,Ai=!0),ne.id!==D&&(D=ne.id,Qt=!0),ci||w!==P){$e.buffers.depth.getReversed()?(ye.copy(P.projectionMatrix),OC(ye),kC(ye),Lt.setValue(X,"projectionMatrix",ye)):Lt.setValue(X,"projectionMatrix",P.projectionMatrix),Lt.setValue(X,"viewMatrix",P.matrixWorldInverse);const Kn=Lt.map.cameraPosition;Kn!==void 0&&Kn.setValue(X,Ne.setFromMatrixPosition(P.matrixWorld)),ft.logarithmicDepthBuffer&&Lt.setValue(X,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Lt.setValue(X,"isOrthographic",P.isOrthographicCamera===!0),w!==P&&(w=P,Qt=!0,Ai=!0)}if(j.isSkinnedMesh){Lt.setOptional(X,j,"bindMatrix"),Lt.setOptional(X,j,"bindMatrixInverse");const En=j.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),Lt.setValue(X,"boneTexture",En.boneTexture,L))}j.isBatchedMesh&&(Lt.setOptional(X,j,"batchingTexture"),Lt.setValue(X,"batchingTexture",j._matricesTexture,L),Lt.setOptional(X,j,"batchingIdTexture"),Lt.setValue(X,"batchingIdTexture",j._indirectTexture,L),Lt.setOptional(X,j,"batchingColorTexture"),j._colorsTexture!==null&&Lt.setValue(X,"batchingColorTexture",j._colorsTexture,L));const Gi=te.morphAttributes;if((Gi.position!==void 0||Gi.normal!==void 0||Gi.color!==void 0)&&tt.update(j,te,hn),(Qt||Ye.receiveShadow!==j.receiveShadow)&&(Ye.receiveShadow=j.receiveShadow,Lt.setValue(X,"receiveShadow",j.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&($n.envMap.value=Ve,$n.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&W.environment!==null&&($n.envMapIntensity.value=W.environmentIntensity),Qt&&(Lt.setValue(X,"toneMappingExposure",A.toneMappingExposure),Ye.needsLights&&Qa($n,Ai),we&&ne.fog===!0&&Re.refreshFogUniforms($n,we),Re.refreshMaterialUniforms($n,ne,V,se,y.state.transmissionRenderTarget[P.id]),zu.upload(X,Ka(Ye),$n,L)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(zu.upload(X,Ka(Ye),$n,L),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Lt.setValue(X,"center",j.center),Lt.setValue(X,"modelViewMatrix",j.modelViewMatrix),Lt.setValue(X,"normalMatrix",j.normalMatrix),Lt.setValue(X,"modelMatrix",j.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){const En=ne.uniformsGroups;for(let Kn=0,Pn=En.length;Kn<Pn;Kn++){const Ja=En[Kn];G.update(Ja,hn),G.bind(Ja,hn)}}return hn}function Qa(P,W){P.ambientLightColor.needsUpdate=W,P.lightProbe.needsUpdate=W,P.directionalLights.needsUpdate=W,P.directionalLightShadows.needsUpdate=W,P.pointLights.needsUpdate=W,P.pointLightShadows.needsUpdate=W,P.spotLights.needsUpdate=W,P.spotLightShadows.needsUpdate=W,P.rectAreaLights.needsUpdate=W,P.hemisphereLights.needsUpdate=W}function cc(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(P,W,te){qe.get(P.texture).__webglTexture=W,qe.get(P.depthTexture).__webglTexture=te;const ne=qe.get(P);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=te===void 0,ne.__autoAllocateDepthBuffer||pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,W){const te=qe.get(P);te.__webglFramebuffer=W,te.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(P,W=0,te=0){F=P,U=W,N=te;let ne=!0,j=null,we=!1,Me=!1;if(P){const Ve=qe.get(P);if(Ve.__useDefaultFramebuffer!==void 0)$e.bindFramebuffer(X.FRAMEBUFFER,null),ne=!1;else if(Ve.__webglFramebuffer===void 0)L.setupRenderTarget(P);else if(Ve.__hasExternalTextures)L.rebindTextures(P,qe.get(P.texture).__webglTexture,qe.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const je=P.depthTexture;if(Ve.__boundDepthTexture!==je){if(je!==null&&qe.has(je)&&(P.width!==je.image.width||P.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(P)}}const nt=P.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(Me=!0);const rt=qe.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(rt[W])?j=rt[W][te]:j=rt[W],we=!0):P.samples>0&&L.useMultisampledRTT(P)===!1?j=qe.get(P).__webglMultisampledFramebuffer:Array.isArray(rt)?j=rt[te]:j=rt,B.copy(P.viewport),Q.copy(P.scissor),q=P.scissorTest}else B.copy(O).multiplyScalar(V).floor(),Q.copy(ie).multiplyScalar(V).floor(),q=Ue;if($e.bindFramebuffer(X.FRAMEBUFFER,j)&&ne&&$e.drawBuffers(P,j),$e.viewport(B),$e.scissor(Q),$e.setScissorTest(q),we){const Ve=qe.get(P.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ve.__webglTexture,te)}else if(Me){const Ve=qe.get(P.texture),nt=W||0;X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ve.__webglTexture,te||0,nt)}D=-1},this.readRenderTargetPixels=function(P,W,te,ne,j,we,Me){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=qe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Me!==void 0&&(We=We[Me]),We){$e.bindFramebuffer(X.FRAMEBUFFER,We);try{const Ve=P.texture,nt=Ve.format,rt=Ve.type;if(!ft.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ft.textureTypeReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=P.width-ne&&te>=0&&te<=P.height-j&&X.readPixels(W,te,ne,j,st.convert(nt),st.convert(rt),we)}finally{const Ve=F!==null?qe.get(F).__webglFramebuffer:null;$e.bindFramebuffer(X.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(P,W,te,ne,j,we,Me){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=qe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Me!==void 0&&(We=We[Me]),We){const Ve=P.texture,nt=Ve.format,rt=Ve.type;if(!ft.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ft.textureTypeReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=P.width-ne&&te>=0&&te<=P.height-j){$e.bindFramebuffer(X.FRAMEBUFFER,We);const je=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,je),X.bufferData(X.PIXEL_PACK_BUFFER,we.byteLength,X.STREAM_READ),X.readPixels(W,te,ne,j,st.convert(nt),st.convert(rt),0);const vt=F!==null?qe.get(F).__webglFramebuffer:null;$e.bindFramebuffer(X.FRAMEBUFFER,vt);const Et=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await FC(X,Et,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,je),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,we),X.deleteBuffer(je),X.deleteSync(Et),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,W=null,te=0){P.isTexture!==!0&&(Ta("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,P=arguments[1]);const ne=Math.pow(2,-te),j=Math.floor(P.image.width*ne),we=Math.floor(P.image.height*ne),Me=W!==null?W.x:0,We=W!==null?W.y:0;L.setTexture2D(P,0),X.copyTexSubImage2D(X.TEXTURE_2D,te,0,0,Me,We,j,we),$e.unbindTexture()},this.copyTextureToTexture=function(P,W,te=null,ne=null,j=0){P.isTexture!==!0&&(Ta("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,P=arguments[1],W=arguments[2],j=arguments[3]||0,te=null);let we,Me,We,Ve,nt,rt,je,vt,Et;const gt=P.isCompressedTexture?P.mipmaps[j]:P.image;te!==null?(we=te.max.x-te.min.x,Me=te.max.y-te.min.y,We=te.isBox3?te.max.z-te.min.z:1,Ve=te.min.x,nt=te.min.y,rt=te.isBox3?te.min.z:0):(we=gt.width,Me=gt.height,We=gt.depth||1,Ve=0,nt=0,rt=0),ne!==null?(je=ne.x,vt=ne.y,Et=ne.z):(je=0,vt=0,Et=0);const dn=st.convert(W.format),at=st.convert(W.type);let Ye;W.isData3DTexture?(L.setTexture3D(W,0),Ye=X.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(L.setTexture2DArray(W,0),Ye=X.TEXTURE_2D_ARRAY):(L.setTexture2D(W,0),Ye=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,W.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,W.unpackAlignment);const ui=X.getParameter(X.UNPACK_ROW_LENGTH),St=X.getParameter(X.UNPACK_IMAGE_HEIGHT),hn=X.getParameter(X.UNPACK_SKIP_PIXELS),ci=X.getParameter(X.UNPACK_SKIP_ROWS),Qt=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,gt.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,gt.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Ve),X.pixelStorei(X.UNPACK_SKIP_ROWS,nt),X.pixelStorei(X.UNPACK_SKIP_IMAGES,rt);const Ai=P.isDataArrayTexture||P.isData3DTexture,Lt=W.isDataArrayTexture||W.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const $n=qe.get(P),Gi=qe.get(W),En=qe.get($n.__renderTarget),Kn=qe.get(Gi.__renderTarget);$e.bindFramebuffer(X.READ_FRAMEBUFFER,En.__webglFramebuffer),$e.bindFramebuffer(X.DRAW_FRAMEBUFFER,Kn.__webglFramebuffer);for(let Pn=0;Pn<We;Pn++)Ai&&X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,qe.get(P).__webglTexture,j,rt+Pn),P.isDepthTexture?(Lt&&X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,qe.get(W).__webglTexture,j,Et+Pn),X.blitFramebuffer(Ve,nt,we,Me,je,vt,we,Me,X.DEPTH_BUFFER_BIT,X.NEAREST)):Lt?X.copyTexSubImage3D(Ye,j,je,vt,Et+Pn,Ve,nt,we,Me):X.copyTexSubImage2D(Ye,j,je,vt,Et+Pn,Ve,nt,we,Me);$e.bindFramebuffer(X.READ_FRAMEBUFFER,null),$e.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Lt?P.isDataTexture||P.isData3DTexture?X.texSubImage3D(Ye,j,je,vt,Et,we,Me,We,dn,at,gt.data):W.isCompressedArrayTexture?X.compressedTexSubImage3D(Ye,j,je,vt,Et,we,Me,We,dn,gt.data):X.texSubImage3D(Ye,j,je,vt,Et,we,Me,We,dn,at,gt):P.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,j,je,vt,we,Me,dn,at,gt.data):P.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,j,je,vt,gt.width,gt.height,dn,gt.data):X.texSubImage2D(X.TEXTURE_2D,j,je,vt,we,Me,dn,at,gt);X.pixelStorei(X.UNPACK_ROW_LENGTH,ui),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,St),X.pixelStorei(X.UNPACK_SKIP_PIXELS,hn),X.pixelStorei(X.UNPACK_SKIP_ROWS,ci),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Qt),j===0&&W.generateMipmaps&&X.generateMipmap(Ye),$e.unbindTexture()},this.copyTextureToTexture3D=function(P,W,te=null,ne=null,j=0){return P.isTexture!==!0&&(Ta("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,ne=arguments[1]||null,P=arguments[2],W=arguments[3],j=arguments[4]||0),Ta('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,W,te,ne,j)},this.initRenderTarget=function(P){qe.get(P).__webglFramebuffer===void 0&&L.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?L.setTextureCube(P,0):P.isData3DTexture?L.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?L.setTexture2DArray(P,0):L.setTexture2D(P,0),$e.unbindTexture()},this.resetState=function(){U=0,N=0,F=null,$e.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return or}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}}class $2 extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fr,this.environmentIntensity=1,this.environmentRotation=new fr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Qx extends Ya{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const U_=new Yt,Gh=new Ox,Cu=new oc,Ru=new Z;class K2 extends zn{constructor(e=new Ti,t=new Qx){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Points.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Cu.copy(r.boundingSphere),Cu.applyMatrix4(o),Cu.radius+=l,e.ray.intersectsSphere(Cu)===!1)return;U_.copy(o).invert(),Gh.copy(e.ray).applyMatrix4(U_);const c=l/((this.scale.x+this.scale.y+this.scale.z)/3),d=c*c,h=r.index,g=r.attributes.position;if(h!==null){const v=Math.max(0,u.start),S=Math.min(h.count,u.start+u.count);for(let M=v,E=S;M<E;M++){const x=h.getX(M);Ru.fromBufferAttribute(g,x),N_(Ru,x,d,o,e,t,this)}}else{const v=Math.max(0,u.start),S=Math.min(g.count,u.start+u.count);for(let M=v,E=S;M<E;M++)Ru.fromBufferAttribute(g,M),N_(Ru,M,d,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const c=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=l}}}}}function N_(n,e,t,r,o,l,u){const c=Gh.distanceSqToPoint(n);if(c<t){const d=new Z;Gh.closestPointToPoint(n,d),d.applyMatrix4(r);const h=o.ray.origin.distanceTo(d);if(h<o.near||h>o.far)return;l.push({distance:h,distanceToRay:Math.sqrt(c),point:d,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}class uc extends Ti{constructor(e=[],t=[],r=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:r,detail:o};const l=[],u=[];c(o),h(r),m(),this.setAttribute("position",new Yn(l,3)),this.setAttribute("normal",new Yn(l.slice(),3)),this.setAttribute("uv",new Yn(u,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function c(R){const b=new Z,A=new Z,k=new Z;for(let U=0;U<t.length;U+=3)S(t[U+0],b),S(t[U+1],A),S(t[U+2],k),d(b,A,k,R)}function d(R,b,A,k){const U=k+1,N=[];for(let F=0;F<=U;F++){N[F]=[];const D=R.clone().lerp(A,F/U),w=b.clone().lerp(A,F/U),B=U-F;for(let Q=0;Q<=B;Q++)Q===0&&F===U?N[F][Q]=D:N[F][Q]=D.clone().lerp(w,Q/B)}for(let F=0;F<U;F++)for(let D=0;D<2*(U-F)-1;D++){const w=Math.floor(D/2);D%2===0?(v(N[F][w+1]),v(N[F+1][w]),v(N[F][w])):(v(N[F][w+1]),v(N[F+1][w+1]),v(N[F+1][w]))}}function h(R){const b=new Z;for(let A=0;A<l.length;A+=3)b.x=l[A+0],b.y=l[A+1],b.z=l[A+2],b.normalize().multiplyScalar(R),l[A+0]=b.x,l[A+1]=b.y,l[A+2]=b.z}function m(){const R=new Z;for(let b=0;b<l.length;b+=3){R.x=l[b+0],R.y=l[b+1],R.z=l[b+2];const A=x(R)/2/Math.PI+.5,k=y(R)/Math.PI+.5;u.push(A,1-k)}M(),g()}function g(){for(let R=0;R<u.length;R+=6){const b=u[R+0],A=u[R+2],k=u[R+4],U=Math.max(b,A,k),N=Math.min(b,A,k);U>.9&&N<.1&&(b<.2&&(u[R+0]+=1),A<.2&&(u[R+2]+=1),k<.2&&(u[R+4]+=1))}}function v(R){l.push(R.x,R.y,R.z)}function S(R,b){const A=R*3;b.x=e[A+0],b.y=e[A+1],b.z=e[A+2]}function M(){const R=new Z,b=new Z,A=new Z,k=new Z,U=new Ct,N=new Ct,F=new Ct;for(let D=0,w=0;D<l.length;D+=9,w+=6){R.set(l[D+0],l[D+1],l[D+2]),b.set(l[D+3],l[D+4],l[D+5]),A.set(l[D+6],l[D+7],l[D+8]),U.set(u[w+0],u[w+1]),N.set(u[w+2],u[w+3]),F.set(u[w+4],u[w+5]),k.copy(R).add(b).add(A).divideScalar(3);const B=x(k);E(U,w+0,R,B),E(N,w+2,b,B),E(F,w+4,A,B)}}function E(R,b,A,k){k<0&&R.x===1&&(u[b]=R.x-1),A.x===0&&A.z===0&&(u[b]=k/2/Math.PI+.5)}function x(R){return Math.atan2(R.z,-R.x)}function y(R){return Math.atan2(-R.y,Math.sqrt(R.x*R.x+R.z*R.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uc(e.vertices,e.indices,e.radius,e.details)}}class Up extends uc{constructor(e=1,t=0){const r=(1+Math.sqrt(5))/2,o=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],l=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,l,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Up(e.radius,e.detail)}}class Np extends uc{constructor(e=1,t=0){const r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],o=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,o,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Np(e.radius,e.detail)}}class Fp extends Ti{constructor(e=1,t=.4,r=12,o=48,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:o,arc:l},r=Math.floor(r),o=Math.floor(o);const u=[],c=[],d=[],h=[],m=new Z,g=new Z,v=new Z;for(let S=0;S<=r;S++)for(let M=0;M<=o;M++){const E=M/o*l,x=S/r*Math.PI*2;g.x=(e+t*Math.cos(x))*Math.cos(E),g.y=(e+t*Math.cos(x))*Math.sin(E),g.z=t*Math.sin(x),c.push(g.x,g.y,g.z),m.x=e*Math.cos(E),m.y=e*Math.sin(E),v.subVectors(g,m).normalize(),d.push(v.x,v.y,v.z),h.push(M/o),h.push(S/r)}for(let S=1;S<=r;S++)for(let M=1;M<=o;M++){const E=(o+1)*S+M-1,x=(o+1)*(S-1)+M-1,y=(o+1)*(S-1)+M,R=(o+1)*S+M;u.push(E,x,R),u.push(x,y,R)}this.setIndex(u),this.setAttribute("position",new Yn(c,3)),this.setAttribute("normal",new Yn(d,3)),this.setAttribute("uv",new Yn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fp(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Z2{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=F_(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=F_();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function F_(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wp);function Q2(){const n=Ae.useRef(null);return Ae.useEffect(()=>{const e=n.current,t=window.matchMedia("(prefers-reduced-motion: reduce)").matches,r=new $2,o=new ai(55,e.clientWidth/e.clientHeight,.1,100);o.position.set(0,3.2,9),o.lookAt(0,0,0);const l=new q2({antialias:!0,alpha:!0});l.setPixelRatio(Math.min(window.devicePixelRatio,2)),l.setSize(e.clientWidth,e.clientHeight),e.appendChild(l.domElement);const u=70,c=40,d=.32,h=u*c,m=new Float32Array(h*3),g=new Float32Array(h*3),v=new Tt("#1f3a5f"),S=new Tt("#3aa39a");let M=0;for(let w=0;w<u;w++)for(let B=0;B<c;B++){m[M*3]=(w-u/2)*d,m[M*3+1]=0,m[M*3+2]=(B-c/2)*d;const Q=v.clone().lerp(S,w/u);g[M*3]=Q.r,g[M*3+1]=Q.g,g[M*3+2]=Q.b,M++}const E=new Ti;E.setAttribute("position",new li(m,3)),E.setAttribute("color",new li(g,3));const x=new Qx({size:.045,vertexColors:!0,transparent:!0,opacity:.85}),y=new K2(E,x);y.position.y=-1.4,r.add(y);const R=[];[{g:new Up(.55,0),p:[.7,-1.3,3.5],c:"#1f3a5f"},{g:new Np(.4,0),p:[4.4,2.1,-2],c:"#3aa39a"},{g:new Fp(.35,.1,8,24),p:[2.8,.6,1],c:"#c98b5b"}].forEach(({g:w,p:B,c:Q})=>{const q=new Fi(w,new Lp({color:Q,wireframe:!0,transparent:!0,opacity:.55}));q.position.set(...B),q.userData.base=B[1],r.add(q),R.push(q)});const A={x:0,y:0},k=w=>{A.x=w.clientX/window.innerWidth*2-1,A.y=w.clientY/window.innerHeight*2-1};window.addEventListener("pointermove",k);const U=()=>{o.aspect=e.clientWidth/e.clientHeight,o.updateProjectionMatrix(),l.setSize(e.clientWidth,e.clientHeight)};window.addEventListener("resize",U);const N=new Z2;let F;const D=()=>{const w=t?0:N.getElapsedTime(),B=E.attributes.position.array;for(let Q=0;Q<h;Q++){const q=B[Q*3],ce=B[Q*3+2];B[Q*3+1]=Math.sin(q*.6+w*.9)*.35+Math.cos(ce*.8+w*.6)*.25}E.attributes.position.needsUpdate=!0,R.forEach((Q,q)=>{Q.rotation.x=w*(.2+q*.1),Q.rotation.y=w*(.25+q*.05),Q.position.y=Q.userData.base+Math.sin(w+q*2)*.2}),o.position.x+=(A.x*1.2-o.position.x)*.03,o.position.y+=(3.2-A.y*.6-o.position.y)*.03,o.lookAt(0,0,0),l.render(r,o),F=requestAnimationFrame(D)};return D(),()=>{cancelAnimationFrame(F),window.removeEventListener("pointermove",k),window.removeEventListener("resize",U),E.dispose(),x.dispose(),R.forEach(w=>{w.geometry.dispose(),w.material.dispose()}),l.dispose(),e.removeChild(l.domElement)}},[]),re.jsx("div",{ref:n,className:"hero-canvas","aria-hidden":"true"})}const Kt={name:"Priyadharshini Manickam",firstName:"Priyadharshini",role:"Recruitment & Data Analyst",tagline:"Turning people and business data into clear decisions.",location:"Dubai, UAE",phone:"+971 58 939 1038",email:"priyadharshini.m2k3@gmail.com",linkedin:"https://www.linkedin.com/in/priyadharshini-manickam/",photo:"/profile.jpg",cv:"/Priyadharshini_Manickam_CV.pdf",summary:"Data Analyst with 3+ years of experience across FMCG, real estate, retail and HR, backed by a BSc in Statistics and an MSc in Data Analytics. I build SQL and Python data pipelines, ETL workflows and Power BI / Tableau dashboards that track sales performance, marketing ROI, profitability, workforce metrics and hiring KPIs. Currently at Masafi, I bring the same rigour to recruitment — giving leadership a live, accurate view of hiring across every division."},J2=[{value:3,suffix:"+",label:"Years in analytics"},{value:60,suffix:"%",label:"Manual effort cut by automation"},{value:4,suffix:"",label:"Industries: FMCG, real estate, retail, HR"},{value:20,suffix:"%",label:"Fewer reporting errors"}],O_=[{role:"Recruitment Analyst",company:"Masafi (Hatan Group of Companies)",place:"Dubai, UAE",period:"Mar 2026 — Present",current:!0,points:["Build and automate weekly executive dashboards in Power BI and Excel tracking fulfilment rate, time-to-hire and weekly hiring progress for senior leadership.","Maintain daily master data trackers and synchronise Darwinbox requisitions, giving full, accurate pipeline visibility across Sales, Logistics, Factory and Corporate divisions.","Deliver hiring pipeline and workforce reporting for Logistics and Factory operations alongside Sales and Corporate divisions."]},{role:"Data Analyst",company:"Our Nest Real Estate LLC",place:"Dubai, UAE",period:"Sep 2025 — Feb 2026",points:["Built Power BI and Tableau dashboards tracking sales performance, marketing ROI and profitability.","Developed predictive models to forecast property demand, supporting sales and business planning.","Analysed customer acquisition trends to improve lead-to-sale conversion rates.","Automated recurring reports, reducing manual effort by 40%."]},{role:"HR Data Analyst",company:"Fourth Technologies",place:"USA",period:"Apr 2023 — Sep 2023",points:["Designed HR dashboards covering turnover, headcount and core workforce metrics.","Performed statistical analysis to support workforce planning and employee retention.","Automated recurring HR reporting using Excel and Power BI; ran data audits and cleansing."]},{role:"Data Analyst",company:"PA Footwear Pvt Ltd",place:"India",period:"May 2021 — Apr 2023",points:["Designed and maintained SQL and Python data pipelines, improving reporting efficiency by 30%.","Built ETL workflows and PostgreSQL views to feed Power BI reporting.","Created automation tools that cut manual processes by 60% and reduced reporting errors by 20%."]}],eL=[{group:"Data & BI Tools",items:["SQL (PostgreSQL)","Python","Power BI","Tableau","Advanced Excel","Microsoft Azure","Darwinbox (HRIS / ATS)","Jira","MS Office"]},{group:"Analytics",items:["Dashboard Development","KPI Reporting","ETL & Data Pipelines","Data Cleansing & Validation","Statistical Analysis","Demand Forecasting","Report Automation"]},{group:"HR & Business",items:["Recruitment Analytics","Time-to-Hire","Headcount & Turnover","Workforce Planning","Sales & Revenue Analytics","Marketing ROI","Customer Conversion"]},{group:"Professional",items:["Stakeholder Communication","Cross-functional Collaboration","Agile Methodology"]}],tL=[{degree:"Master of Science — Data Analytics",school:"De Montfort University, Dubai",year:"2025"},{degree:"Bachelor of Science — Statistics",school:"University of Madras, India",year:"2023"}],nL=["Microsoft Certified: Azure Data Engineer Associate (DP-203)","Data Analysis with Python — CognitiveClass","Data Science with Python — Great Learning","SQL & Relational Databases"],iL=[{slug:"time-to-hire-dashboard",title:"What a good time-to-hire dashboard actually shows",date:"2026-12-10",tag:"Recruitment Analytics",readTime:"4 min read",excerpt:"Leaders rarely need more charts — they need the three numbers that tell them where hiring is stuck. Here is how I structure a weekly hiring view.",body:["A weekly hiring dashboard has one job: show senior leadership, in under a minute, where the pipeline is healthy and where it is stuck.","I start with three headline measures — fulfilment rate, average time-to-hire, and open requisitions by division. Everything else is a drill-down.","The second layer breaks the pipeline into stages (sourced, screened, interviewed, offered, joined) so a bottleneck is visible as a gap, not a feeling.","Finally, the data has to be trusted. A daily master tracker synchronised with the ATS keeps every number on the dashboard reconcilable to a real requisition."]},{slug:"clean-hr-data",title:"Clean HR data is a hiring advantage",date:"2026-11-22",tag:"Data Quality",readTime:"3 min read",excerpt:"Duplicate requisitions, inconsistent job titles and missing dates quietly distort every HR metric. A few validation rules fix most of it.",body:["Most HR reporting problems are data problems in disguise: the same role logged twice, a division spelled three ways, or a joining date that never got entered.","Simple validation checks — unique requisition IDs, controlled lists for departments and titles, and mandatory stage dates — remove the majority of errors.","In past roles, automated validation like this reduced reporting errors by around 20% and freed hours every week that used to go into manual fixes."]},{slug:"statistics-to-people",title:"From statistics to people analytics",date:"2026-10-30",tag:"Career",readTime:"3 min read",excerpt:"A BSc in Statistics, an MSc in Data Analytics and roles across four industries — and why HR turned out to be the most interesting data of all.",body:["I began with sales and operations data in manufacturing, moved through HR analytics and real-estate forecasting, and now work in recruitment at Masafi.","The tools stayed similar — SQL, Python, Power BI — but people data is different. Every row is a person, and every metric changes a real decision about a team.","That is what keeps me curious: using sound statistics to make hiring faster, fairer and easier to understand."]}],Aa={hidden:{opacity:0,y:28},show:(n=0)=>({opacity:1,y:0,transition:{duration:.7,delay:n*.08,ease:[.22,1,.36,1]}})};function Li({children:n,i:e=0,className:t,as:r="div"}){const o=Di[r];return re.jsx(o,{className:t,variants:Aa,initial:"hidden",whileInView:"show",viewport:{once:!0,margin:"-60px"},custom:e,children:n})}function rL({value:n,suffix:e}){const t=Ae.useRef(null),r=jA(t,{once:!0}),[o,l]=Ae.useState(0);return Ae.useEffect(()=>{if(!r)return;let u;const c=d=>{u||(u=d);const h=Math.min((d-u)/1400,1);l(Math.round(n*(1-Math.pow(1-h,3)))),h<1&&requestAnimationFrame(c)};requestAnimationFrame(c)},[r,n]),re.jsxs("span",{ref:t,children:[o,e]})}function k_(){return re.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:re.jsx("path",{d:"M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"})})}function Pu({kicker:n,title:e}){return re.jsxs(Li,{className:"section-head",children:[re.jsx("span",{className:"kicker",children:n}),re.jsx("h2",{children:e})]})}const sL=[["about","About"],["experience","Experience"],["skills","Skills"],["journal","Journal"],["contact","Contact"]];function B_(n){return new Date(n).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})}function oL(){const[n,e]=Ae.useState(null),[t,r]=Ae.useState(!1),{scrollYProgress:o}=zA(),l=HA(o,{stiffness:120,damping:30});return Ae.useEffect(()=>{document.body.style.overflow=n?"hidden":"";const u=c=>c.key==="Escape"&&e(null);return window.addEventListener("keydown",u),()=>window.removeEventListener("keydown",u)},[n]),re.jsxs(re.Fragment,{children:[re.jsx(Di.div,{className:"progress",style:{scaleX:l}}),re.jsxs("header",{className:"topbar",children:[re.jsxs("a",{href:"#top",className:"brand",children:["P",re.jsx("span",{children:"."}),"M"]}),re.jsxs("nav",{className:t?"open":"",children:[sL.map(([u,c])=>re.jsx("a",{href:`#${u}`,onClick:()=>r(!1),children:c},u)),re.jsx("a",{className:"nav-icon",href:Kt.linkedin,target:"_blank",rel:"noreferrer","aria-label":"LinkedIn profile",title:"LinkedIn",children:re.jsx(k_,{})}),re.jsx("a",{className:"btn btn-small",href:Kt.cv,download:!0,children:"Download CV"})]}),re.jsxs("button",{className:"menu-btn","aria-label":"Menu",onClick:()=>r(u=>!u),children:[re.jsx("span",{}),re.jsx("span",{})]})]}),re.jsxs("section",{className:"hero",id:"top",children:[re.jsx(Q2,{}),re.jsxs("div",{className:"hero-inner container",children:[re.jsxs(Di.div,{className:"hero-text",initial:"hidden",animate:"show",children:[re.jsxs(Di.span,{className:"kicker",variants:Aa,custom:0,children:[re.jsx("span",{className:"dot"})," Currently ",O_[0].role," at Masafi"]}),re.jsxs(Di.h1,{variants:Aa,custom:1,children:["Hi, I'm ",Kt.firstName,".",re.jsxs("em",{children:[" ",Kt.tagline]})]}),re.jsxs(Di.p,{className:"lead",variants:Aa,custom:2,children:[Kt.role," · HR & Recruitment Analytics · Business Intelligence · ",Kt.location]}),re.jsxs(Di.div,{className:"hero-cta",variants:Aa,custom:3,children:[re.jsx("a",{className:"btn",href:"#experience",children:"View my work"}),re.jsxs("a",{className:"btn btn-ghost",href:Kt.linkedin,target:"_blank",rel:"noreferrer",children:[re.jsx(k_,{})," Connect on LinkedIn"]})]})]}),re.jsxs(Di.div,{className:"portrait",initial:{opacity:0,scale:.92,rotate:-3},animate:{opacity:1,scale:1,rotate:0},transition:{duration:1,delay:.3,ease:[.22,1,.36,1]},children:[re.jsx("div",{className:"portrait-ring"}),re.jsx("img",{src:Kt.photo,alt:Kt.name}),re.jsxs("div",{className:"portrait-badge",children:[re.jsx("strong",{children:"DP-203"}),re.jsx("span",{children:"Azure Data Engineer"})]})]})]}),re.jsx("a",{href:"#about",className:"scroll-cue","aria-label":"Scroll down",children:re.jsx("span",{})})]}),re.jsxs("main",{children:[re.jsxs("section",{id:"about",className:"section container",children:[re.jsx(Pu,{kicker:"01 — About",title:"People, numbers and the story between them."}),re.jsxs("div",{className:"about-grid",children:[re.jsx(Li,{className:"about-text",i:1,children:re.jsx("p",{children:Kt.summary})}),re.jsx("div",{className:"stats",children:J2.map((u,c)=>re.jsxs(Li,{className:"stat",i:c+1,children:[re.jsx("strong",{children:re.jsx(rL,{value:u.value,suffix:u.suffix})}),re.jsx("span",{children:u.label})]},u.label))})]})]}),re.jsxs("section",{id:"experience",className:"section container",children:[re.jsx(Pu,{kicker:"02 — Experience",title:"Where I've worked."}),re.jsx("div",{className:"timeline",children:O_.map((u,c)=>re.jsxs(Li,{className:`job ${u.current?"current":""}`,i:c,children:[re.jsxs("div",{className:"job-meta",children:[re.jsx("span",{className:"period",children:u.period}),re.jsx("span",{className:"place",children:u.place})]}),re.jsxs("div",{className:"job-body",children:[re.jsxs("h3",{children:[u.role," ",u.current&&re.jsx("span",{className:"now",children:"Now"})]}),re.jsx("p",{className:"company",children:u.company}),re.jsx("ul",{children:u.points.map(d=>re.jsx("li",{children:d},d))})]})]},u.company))})]}),re.jsxs("section",{id:"skills",className:"section container",children:[re.jsx(Pu,{kicker:"03 — Skills",title:"Tools and strengths."}),re.jsx("div",{className:"skills-grid",children:eL.map((u,c)=>re.jsxs(Li,{className:"skill-card",i:c,children:[re.jsx("h3",{children:u.group}),re.jsx("div",{className:"chips",children:u.items.map(d=>re.jsx("span",{className:"chip",children:d},d))})]},u.group))}),re.jsxs("div",{className:"edu-grid",children:[re.jsxs(Li,{className:"edu-card",i:0,children:[re.jsx("h3",{children:"Education"}),tL.map(u=>re.jsxs("div",{className:"edu-row",children:[re.jsxs("div",{children:[re.jsx("strong",{children:u.degree}),re.jsx("span",{children:u.school})]}),re.jsx("em",{children:u.year})]},u.degree))]}),re.jsxs(Li,{className:"edu-card",i:1,children:[re.jsx("h3",{children:"Certifications"}),re.jsx("ul",{className:"cert-list",children:nL.map(u=>re.jsx("li",{children:u},u))})]})]})]}),re.jsxs("section",{id:"journal",className:"section container",children:[re.jsx(Pu,{kicker:"04 — Journal",title:"Notes on HR and data."}),re.jsx("div",{className:"posts",children:iL.map((u,c)=>re.jsx(Li,{as:"article",className:"post-card",i:c,children:re.jsxs("button",{onClick:()=>e(u),children:[re.jsxs("div",{className:"post-meta",children:[re.jsx("span",{className:"tag",children:u.tag}),re.jsxs("span",{children:[B_(u.date)," · ",u.readTime]})]}),re.jsx("h3",{children:u.title}),re.jsx("p",{children:u.excerpt}),re.jsx("span",{className:"read-more",children:"Read article →"})]})},u.slug))})]}),re.jsxs("section",{id:"contact",className:"section container contact",children:[re.jsxs(Li,{children:[re.jsx("span",{className:"kicker",children:"05 — Contact"}),re.jsxs("h2",{className:"contact-title",children:["Let's talk about data,",re.jsx("br",{})," people or a new opportunity."]})]}),re.jsxs(Li,{className:"contact-links",i:1,children:[re.jsxs("a",{href:`mailto:${Kt.email}`,children:[re.jsx("span",{children:"Email"}),Kt.email]}),re.jsxs("a",{href:Kt.linkedin,target:"_blank",rel:"noreferrer",children:[re.jsx("span",{children:"LinkedIn"}),"priyadharshini-manickam"]}),re.jsxs("a",{href:`tel:${Kt.phone.replace(/\s/g,"")}`,children:[re.jsx("span",{children:"Phone"}),Kt.phone]}),re.jsxs("a",{href:Kt.cv,download:!0,children:[re.jsx("span",{children:"Resume"}),"Download PDF"]})]})]})]}),re.jsxs("footer",{className:"footer container",children:[re.jsxs("span",{children:["© ",new Date().getFullYear()," ",Kt.name]}),re.jsx("span",{children:Kt.location})]}),re.jsx(XM,{children:n&&re.jsx(Di.div,{className:"modal-backdrop",onClick:()=>e(null),initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},children:re.jsxs(Di.article,{className:"modal",onClick:u=>u.stopPropagation(),initial:{y:40,opacity:0},animate:{y:0,opacity:1},exit:{y:40,opacity:0},transition:{duration:.4,ease:[.22,1,.36,1]},role:"dialog","aria-modal":"true",children:[re.jsx("button",{className:"close",onClick:()=>e(null),"aria-label":"Close",children:"×"}),re.jsxs("div",{className:"post-meta",children:[re.jsx("span",{className:"tag",children:n.tag}),re.jsxs("span",{children:[B_(n.date)," · ",n.readTime]})]}),re.jsx("h2",{children:n.title}),re.jsxs("div",{className:"author",children:[re.jsx("img",{src:Kt.photo,alt:""}),re.jsx("span",{children:Kt.name})]}),n.body.map((u,c)=>re.jsx("p",{children:u},c))]})})})]})}VM.createRoot(document.getElementById("root")).render(re.jsx(UM.StrictMode,{children:re.jsx(oL,{})}));
