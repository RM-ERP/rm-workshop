(()=>{var St=()=>{};var Ot=function(e){let t=[],n=0;for(let s=0;s<e.length;s++){let i=e.charCodeAt(s);i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=i&63|128):(i&64512)===55296&&s+1<e.length&&(e.charCodeAt(s+1)&64512)===56320?(i=65536+((i&1023)<<10)+(e.charCodeAt(++s)&1023),t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=i&63|128):(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=i&63|128)}return t},qn=function(e){let t=[],n=0,s=0;for(;n<e.length;){let i=e[n++];if(i<128)t[s++]=String.fromCharCode(i);else if(i>191&&i<224){let o=e[n++];t[s++]=String.fromCharCode((i&31)<<6|o&63)}else if(i>239&&i<365){let o=e[n++],r=e[n++],a=e[n++],c=((i&7)<<18|(o&63)<<12|(r&63)<<6|a&63)-65536;t[s++]=String.fromCharCode(55296+(c>>10)),t[s++]=String.fromCharCode(56320+(c&1023))}else{let o=e[n++],r=e[n++];t[s++]=String.fromCharCode((i&15)<<12|(o&63)<<6|r&63)}}return t.join("")},ee={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(e,t){if(!Array.isArray(e))throw Error("encodeByteArray takes an array as a parameter");this.init_();let n=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let i=0;i<e.length;i+=3){let o=e[i],r=i+1<e.length,a=r?e[i+1]:0,c=i+2<e.length,l=c?e[i+2]:0,u=o>>2,h=(o&3)<<4|a>>4,p=(a&15)<<2|l>>6,y=l&63;c||(y=64,r||(p=64)),s.push(n[u],n[h],n[p],n[y])}return s.join("")},encodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(e):this.encodeByteArray(Ot(e),t)},decodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(e):qn(this.decodeStringToByteArray(e,t))},decodeStringToByteArray(e,t){this.init_();let n=t?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let i=0;i<e.length;){let o=n[e.charAt(i++)],a=i<e.length?n[e.charAt(i)]:0;++i;let l=i<e.length?n[e.charAt(i)]:64;++i;let h=i<e.length?n[e.charAt(i)]:64;if(++i,o==null||a==null||l==null||h==null)throw new Ie;let p=o<<2|a>>4;if(s.push(p),l!==64){let y=a<<4&240|l>>2;if(s.push(y),h!==64){let V=l<<6&192|h;s.push(V)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let e=0;e<this.ENCODED_VALS.length;e++)this.byteToCharMap_[e]=this.ENCODED_VALS.charAt(e),this.charToByteMap_[this.byteToCharMap_[e]]=e,this.byteToCharMapWebSafe_[e]=this.ENCODED_VALS_WEBSAFE.charAt(e),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[e]]=e,e>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(e)]=e,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(e)]=e)}}},Ie=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},Kn=function(e){let t=Ot(e);return ee.encodeByteArray(t,!0)},ve=function(e){return Kn(e).replace(/\./g,"")},It=function(e){try{return ee.decodeString(e,!0)}catch(t){console.error("base64Decode failed: ",t)}return null};function N(e){return vt(void 0,e)}function vt(e,t){if(!(t instanceof Object))return t;switch(t.constructor){case Date:let n=t;return new Date(n.getTime());case Object:e===void 0&&(e={});break;case Array:e=[];break;default:return t}for(let n in t)!t.hasOwnProperty(n)||!Yn(n)||(e[n]=vt(e[n],t[n]));return e}function Yn(e){return e!=="__proto__"}function j(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var Jn=()=>j().__FIREBASE_DEFAULTS__,Xn=()=>{if(typeof process>"u"||typeof process.env>"u")return;let e=process.env.__FIREBASE_DEFAULTS__;if(e)return JSON.parse(e)},Qn=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,Zn=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,Ct=new Set;function Oe(e){Ct.has(e)||(Ct.add(e),console.warn(`[@firebase/util] ${e}`))}function es(e){if(typeof e!="string")return!1;let t=Zn.exec(e);if(!t)return!1;let n=Number(t[1]);return n>=1&&n<=65535}function ts(e){if(!e||typeof e!="object"||Array.isArray(e))return;let t=e;if("forceEnvironment"in t&&(Oe("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete t.forceEnvironment),"emulatorHosts"in t){let n=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!n||!Qn.test(n))Oe(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${n||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete t.emulatorHosts;else if(!t.emulatorHosts||typeof t.emulatorHosts!="object"||Array.isArray(t.emulatorHosts))delete t.emulatorHosts;else{for(let s of Object.keys(t.emulatorHosts)){let i=t.emulatorHosts[s];es(i)||(Oe(`Ignoring \`emulatorHosts.${s}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(i)}' is not a loopback host, so '${s}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete t.emulatorHosts[s])}Object.keys(t.emulatorHosts).length===0&&delete t.emulatorHosts}}return Object.keys(t).length>0?t:void 0}var ns=()=>{if(typeof document>"u")return;let e;try{e=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let t=e&&It(e[1]);return t?ts(JSON.parse(t)):void 0},ss=()=>{try{return St()||Jn()||Xn()||ns()}catch(e){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${e}`);return}};var ke=()=>ss()?.config;var v=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((t,n)=>{this.resolve=t,this.reject=n})}wrapCallback(t){return(n,s)=>{n?this.reject(n):this.resolve(s),typeof t=="function"&&(this.promise.catch(()=>{}),t.length===1?t(n):t(n,s))}}};function kt(){let e=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof e=="object"&&e.id!==void 0}function z(){try{return typeof indexedDB=="object"}catch{return!1}}function Dt(){return new Promise((e,t)=>{try{let n=!0,s="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(s);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(s),e(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{t(i.error?.message||"")}}catch(n){t(n)}})}var is="FirebaseError",T=class e extends Error{constructor(t,n,s){super(n),this.code=t,this.customData=s,this.name=is,Object.setPrototypeOf(this,e.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,U.prototype.create)}},U=class{constructor(t,n,s){this.service=t,this.serviceName=n,this.errors=s}create(t,...n){let s=n[0]||{},i=`${this.service}/${t}`,o=this.errors[t],r=o?os(o,s):"Error",a=`${this.serviceName}: ${r} (${i}).`;return new T(i,a,s)}};function os(e,t){try{let n=0,s="";for(;n<e.length;){let i=e.indexOf("{$",n);if(i===-1){s+=e.substring(n);break}let o=e.indexOf("}",i+2);if(o===-1){s+=e.substring(n);break}let r=e.substring(i+2,o),a=t[r];s+=e.substring(n,i)+(a!=null?String(a):`<${r}?>`),n=o+1}return s}catch{return e}}function te(e,t){if(e===t)return!0;let n=Object.keys(e),s=Object.keys(t);for(let i of n){if(!s.includes(i))return!1;let o=e[i],r=t[i];if(Rt(o)&&Rt(r)){if(!te(o,r))return!1}else if(o!==r)return!1}for(let i of s)if(!n.includes(i))return!1;return!0}function Rt(e){return e!==null&&typeof e=="object"}var rs=1e3,as=2,cs=14400*1e3,ls=.5;function Lt(e,t=rs,n=as){let s=t*Math.pow(n,e),i=Math.round(ls*s*(Math.random()-.5)*2);return Math.min(cs,s+i)}function ne(e){return e&&e._delegate?e._delegate:e}var A=class{constructor(t,n,s){this.name=t,this.instanceFactory=n,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(t){return this.instantiationMode=t,this}setMultipleInstances(t){return this.multipleInstances=t,this}setServiceProps(t){return this.serviceProps=t,this}setInstanceCreatedCallback(t){return this.onInstanceCreated=t,this}};var H="[DEFAULT]";var De=class{constructor(t,n){this.name=t,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(t){let n=this.normalizeInstanceIdentifier(t);if(!this.instancesDeferred.has(n)){let s=new v;if(this.instancesDeferred.set(n,s),this.isInitialized(n)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:n});i&&s.resolve(i)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(t){let n=this.normalizeInstanceIdentifier(t?.identifier),s=t?.optional??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(i){if(s)return null;throw i}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(t){if(t.name!==this.name)throw Error(`Mismatching Component ${t.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=t,!!this.shouldAutoInitialize()){if(ds(t))try{this.getOrInitializeService({instanceIdentifier:H})}catch{}for(let[n,s]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(n);try{let o=this.getOrInitializeService({instanceIdentifier:i});s.resolve(o)}catch{}}}}clearInstance(t=H){this.instancesDeferred.delete(t),this.instancesOptions.delete(t),this.instances.delete(t)}async delete(){let t=Array.from(this.instances.values());await Promise.all([...t.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...t.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(t=H){return this.instances.has(t)}getOptions(t=H){return this.instancesOptions.get(t)||{}}initialize(t={}){let{options:n={}}=t,s=this.normalizeInstanceIdentifier(t.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:s,options:n});for(let[o,r]of this.instancesDeferred.entries()){let a=this.normalizeInstanceIdentifier(o);s===a&&r.resolve(i)}return i}onInit(t,n){let s=this.normalizeInstanceIdentifier(n),i=this.onInitCallbacks.get(s)??new Set;i.add(t),this.onInitCallbacks.set(s,i);let o=this.instances.get(s);return o&&t(o,s),()=>{i.delete(t)}}invokeOnInitCallbacks(t,n){let s=this.onInitCallbacks.get(n);if(s)for(let i of s)try{i(t,n)}catch{}}getOrInitializeService({instanceIdentifier:t,options:n={}}){let s=this.instances.get(t);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:us(t),options:n}),this.instances.set(t,s),this.instancesOptions.set(t,n),this.invokeOnInitCallbacks(s,t),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,t,s)}catch{}return s||null}normalizeInstanceIdentifier(t=H){return this.component?this.component.multipleInstances?t:H:t}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function us(e){return e===H?void 0:e}function ds(e){return e.instantiationMode==="EAGER"}var se=class{constructor(t){this.name=t,this.providers=new Map}addComponent(t){let n=this.getProvider(t.name);if(n.isComponentSet())throw new Error(`Component ${t.name} has already been registered with ${this.name}`);n.setComponent(t)}addOrOverwriteComponent(t){this.getProvider(t.name).isComponentSet()&&this.providers.delete(t.name),this.addComponent(t)}getProvider(t){if(this.providers.has(t))return this.providers.get(t);let n=new De(t,this);return this.providers.set(t,n),n}getProviders(){return Array.from(this.providers.values())}};var Nt;(function(e){e.LAZY="LAZY",e.EAGER="EAGER",e.EXPLICIT="EXPLICIT"})(Nt||(Nt={}));var Pt;(function(e){e.PUBLIC="PUBLIC",e.PRIVATE="PRIVATE",e.VERSION="VERSION"})(Pt||(Pt={}));var fs=[],g;(function(e){e[e.DEBUG=0]="DEBUG",e[e.VERBOSE=1]="VERBOSE",e[e.INFO=2]="INFO",e[e.WARN=3]="WARN",e[e.ERROR=4]="ERROR",e[e.SILENT=5]="SILENT"})(g||(g={}));var hs={debug:g.DEBUG,verbose:g.VERBOSE,info:g.INFO,warn:g.WARN,error:g.ERROR,silent:g.SILENT},ps=g.INFO,ms={[g.DEBUG]:"log",[g.VERBOSE]:"log",[g.INFO]:"info",[g.WARN]:"warn",[g.ERROR]:"error"},gs=(e,t,...n)=>{if(t<e.logLevel)return;let s=new Date().toISOString(),i=ms[t];if(i)console[i](`[${s}]  ${e.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${t})`)},P=class{constructor(t){this.name=t,this._logLevel=ps,this._logHandler=gs,this._userLogHandler=null,fs.push(this)}get logLevel(){return this._logLevel}set logLevel(t){if(!(t in g))throw new TypeError(`Invalid value "${t}" assigned to \`logLevel\``);this._logLevel=t}setLogLevel(t){this._logLevel=typeof t=="string"?hs[t]:t}get logHandler(){return this._logHandler}set logHandler(t){if(typeof t!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=t}get userLogHandler(){return this._userLogHandler}set userLogHandler(t){this._userLogHandler=t}debug(...t){this._userLogHandler&&this._userLogHandler(this,g.DEBUG,...t),this._logHandler(this,g.DEBUG,...t)}log(...t){this._userLogHandler&&this._userLogHandler(this,g.VERBOSE,...t),this._logHandler(this,g.VERBOSE,...t)}info(...t){this._userLogHandler&&this._userLogHandler(this,g.INFO,...t),this._logHandler(this,g.INFO,...t)}warn(...t){this._userLogHandler&&this._userLogHandler(this,g.WARN,...t),this._logHandler(this,g.WARN,...t)}error(...t){this._userLogHandler&&this._userLogHandler(this,g.ERROR,...t),this._logHandler(this,g.ERROR,...t)}};var Es=(e,t)=>t.some(n=>e instanceof n),Mt,xt;function bs(){return Mt||(Mt=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function _s(){return xt||(xt=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var Ft=new WeakMap,Ne=new WeakMap,Ut=new WeakMap,Le=new WeakMap,Me=new WeakMap;function ys(e){let t=new Promise((n,s)=>{let i=()=>{e.removeEventListener("success",o),e.removeEventListener("error",r)},o=()=>{n(S(e.result)),i()},r=()=>{s(e.error),i()};e.addEventListener("success",o),e.addEventListener("error",r)});return t.then(n=>{n instanceof IDBCursor&&Ft.set(n,e)}).catch(()=>{}),Me.set(t,e),t}function ws(e){if(Ne.has(e))return;let t=new Promise((n,s)=>{let i=()=>{e.removeEventListener("complete",o),e.removeEventListener("error",r),e.removeEventListener("abort",r)},o=()=>{n(),i()},r=()=>{s(e.error||new DOMException("AbortError","AbortError")),i()};e.addEventListener("complete",o),e.addEventListener("error",r),e.addEventListener("abort",r)});Ne.set(e,t)}var Pe={get(e,t,n){if(e instanceof IDBTransaction){if(t==="done")return Ne.get(e);if(t==="objectStoreNames")return e.objectStoreNames||Ut.get(e);if(t==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return S(e[t])},set(e,t,n){return e[t]=n,!0},has(e,t){return e instanceof IDBTransaction&&(t==="done"||t==="store")?!0:t in e}};function Ht(e){Pe=e(Pe)}function As(e){return e===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(t,...n){let s=e.call(ie(this),t,...n);return Ut.set(s,t.sort?t.sort():[t]),S(s)}:_s().includes(e)?function(...t){return e.apply(ie(this),t),S(Ft.get(this))}:function(...t){return S(e.apply(ie(this),t))}}function Ts(e){return typeof e=="function"?As(e):(e instanceof IDBTransaction&&ws(e),Es(e,bs())?new Proxy(e,Pe):e)}function S(e){if(e instanceof IDBRequest)return ys(e);if(Le.has(e))return Le.get(e);let t=Ts(e);return t!==e&&(Le.set(e,t),Me.set(t,e)),t}var ie=e=>Me.get(e);function $t(e,t,{blocked:n,upgrade:s,blocking:i,terminated:o}={}){let r=indexedDB.open(e,t),a=S(r);return s&&r.addEventListener("upgradeneeded",c=>{s(S(r.result),c.oldVersion,c.newVersion,S(r.transaction),c)}),n&&r.addEventListener("blocked",c=>n(c.oldVersion,c.newVersion,c)),a.then(c=>{o&&c.addEventListener("close",()=>o()),i&&c.addEventListener("versionchange",l=>i(l.oldVersion,l.newVersion,l))}).catch(()=>{}),a}var Ss=["get","getKey","getAll","getAllKeys","count"],Cs=["put","add","delete","clear"],xe=new Map;function Bt(e,t){if(!(e instanceof IDBDatabase&&!(t in e)&&typeof t=="string"))return;if(xe.get(t))return xe.get(t);let n=t.replace(/FromIndex$/,""),s=t!==n,i=Cs.includes(n);if(!(n in(s?IDBIndex:IDBObjectStore).prototype)||!(i||Ss.includes(n)))return;let o=async function(r,...a){let c=this.transaction(r,i?"readwrite":"readonly"),l=c.store;return s&&(l=l.index(a.shift())),(await Promise.all([l[n](...a),i&&c.done]))[0]};return xe.set(t,o),o}Ht(e=>({...e,get:(t,n,s)=>Bt(t,n)||e.get(t,n,s),has:(t,n)=>!!Bt(t,n)||e.has(t,n)}));var Ue=class{constructor(t){this.container=t}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(Rs(n)){let s=n.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(n=>n).join(" ")}};function Rs(e){return e.getComponent()?.type==="VERSION"}var He="@firebase/app",Gt="0.16.8";var R=new P("@firebase/app"),Os="@firebase/app-compat",Is="@firebase/analytics-compat",vs="@firebase/analytics",ks="@firebase/app-check-compat",Ds="@firebase/app-check",Ls="@firebase/auth",Ns="@firebase/auth-compat",Ps="@firebase/crashlytics",Ms="@firebase/database",xs="@firebase/data-connect",Fs="@firebase/database-compat",Us="@firebase/functions",Hs="@firebase/functions-compat",Bs="@firebase/installations",$s="@firebase/installations-compat",Gs="@firebase/messaging",Ws="@firebase/messaging-compat",Vs="@firebase/performance",js="@firebase/performance-compat",zs="@firebase/remote-config",qs="@firebase/remote-config-compat",Ks="@firebase/storage",Ys="@firebase/storage-compat",Js="@firebase/firestore",Xs="@firebase/ai",Qs="@firebase/firestore-compat",Zs="firebase";var Be="[DEFAULT]",ei={[He]:"fire-core",[Os]:"fire-core-compat",[vs]:"fire-analytics",[Is]:"fire-analytics-compat",[Ds]:"fire-app-check",[ks]:"fire-app-check-compat",[Ls]:"fire-auth",[Ns]:"fire-auth-compat",[Ps]:"fire-cls",[Ms]:"fire-rtdb",[xs]:"fire-data-connect",[Fs]:"fire-rtdb-compat",[Us]:"fire-fn",[Hs]:"fire-fn-compat",[Bs]:"fire-iid",[$s]:"fire-iid-compat",[Gs]:"fire-fcm",[Ws]:"fire-fcm-compat",[Vs]:"fire-perf",[js]:"fire-perf-compat",[zs]:"fire-rc",[qs]:"fire-rc-compat",[Ks]:"fire-gcs",[Ys]:"fire-gcs-compat",[Js]:"fire-fst",[Qs]:"fire-fst-compat",[Xs]:"fire-vertex","fire-js":"fire-js",[Zs]:"fire-js-all"};var re=new Map,ti=new Map,$e=new Map;function Wt(e,t){try{e.container.addComponent(t)}catch(n){R.debug(`Component ${t.name} failed to register with FirebaseApp ${e.name}`,n)}}function M(e){let t=e.name;if($e.has(t))return R.debug(`There were multiple attempts to register component ${t}.`),!1;$e.set(t,e);for(let n of re.values())Wt(n,e);for(let n of ti.values())Wt(n,e);return!0}function K(e,t){let n=e.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),e.container.getProvider(t)}function qt(e){return e==null?!1:e.settings!==void 0}var ni={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},k=new U("app","Firebase",ni);var Ge=class{constructor(t,n,s){this._isDeleted=!1,this._options={...t},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new A("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(t){this.checkDestroyed(),this._automaticDataCollectionEnabled=t}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(t){this._isDeleted=t}checkDestroyed(){if(this.isDeleted)throw k.create("app-deleted",{appName:this._name})}};function ze(e,t={}){let n=e;typeof t!="object"&&(t={name:t});let s={name:Be,automaticDataCollectionEnabled:!0,...t},i=s.name;if(typeof i!="string"||!i)throw k.create("bad-app-name",{appName:String(i)});if(n||(n=ke()),!n)throw k.create("no-options");let o=re.get(i);if(o)if(te(n,o.options)){if(te(s,o.config))return o;throw k.create("duplicate-app",{appName:i,mismatchedParam:"config",oldValue:JSON.stringify(o.config),newValue:JSON.stringify(s)})}else throw k.create("duplicate-app",{appName:i,mismatchedParam:"options",oldValue:JSON.stringify(o.options),newValue:JSON.stringify(n)});let r=new se(i);for(let c of $e.values())r.addComponent(c);let a=new Ge(n,s,r);return re.set(i,a),a}function ae(e=Be){let t=re.get(e);if(!t&&e===Be&&ke())return ze();if(!t)throw k.create("no-app",{appName:e});return t}function C(e,t,n){let s=ei[e]??e;n&&(s+=`-${n}`);let i=s.match(/\s|\//),o=t.match(/\s|\//);if(i||o){let r=[`Unable to register library "${s}" with version "${t}":`];i&&r.push(`library name "${s}" contains illegal characters (whitespace or "/")`),i&&o&&r.push("and"),o&&r.push(`version name "${t}" contains illegal characters (whitespace or "/")`),R.warn(r.join(" "));return}M(new A(`${s}-version`,()=>({library:s,version:t}),"VERSION"))}var si="firebase-heartbeat-database",ii=1,q="firebase-heartbeat-store",Fe=null;function Kt(){return Fe||(Fe=$t(si,ii,{upgrade:(e,t)=>{switch(t){case 0:try{e.createObjectStore(q)}catch(n){console.warn(n)}}}}).catch(e=>{throw k.create("idb-open",{originalErrorMessage:e.message})})),Fe}async function oi(e){try{let n=(await Kt()).transaction(q),s=await n.objectStore(q).get(Yt(e));return await n.done,s}catch(t){if(t instanceof T)R.warn(t.message);else{let n=k.create("idb-get",{originalErrorMessage:t?.message});R.warn(n.message)}}}async function Vt(e,t){try{let s=(await Kt()).transaction(q,"readwrite");await s.objectStore(q).put(t,Yt(e)),await s.done}catch(n){if(n instanceof T)R.warn(n.message);else{let s=k.create("idb-set",{originalErrorMessage:n?.message});R.warn(s.message)}}}function Yt(e){return`${e.name}!${e.options.appId}`}var ri=1024,ai=30,We=class{constructor(t){this.container=t,this._heartbeatsCache=null;let n=this.container.getProvider("app").getImmediate();this._storage=new Ve(n),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){try{let n=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=jt();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(i=>i.date===s))return;if(this._heartbeatsCache.heartbeats.push({date:s,agent:n}),this._heartbeatsCache.heartbeats.length>ai){let i=li(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(i,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(t){R.warn(t)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let t=jt(),{heartbeatsToSend:n,unsentEntries:s}=ci(this._heartbeatsCache.heartbeats),i=ve(JSON.stringify({version:2,heartbeats:n}));return this._heartbeatsCache.lastSentHeartbeatDate=t,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(t){return R.warn(t),""}}};function jt(){return new Date().toISOString().substring(0,10)}function ci(e,t=ri){let n=[],s=e.slice();for(let i of e){let o=n.find(r=>r.agent===i.agent);if(o){if(o.dates.push(i.date),zt(n)>t){o.dates.pop();break}}else if(n.push({agent:i.agent,dates:[i.date]}),zt(n)>t){n.pop();break}s=s.slice(1)}return{heartbeatsToSend:n,unsentEntries:s}}var Ve=class{constructor(t){this.app=t,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return z()?Dt().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let n=await oi(this.app);return n?.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(t){if(await this._canUseIndexedDBPromise){let s=await this.read();return Vt(this.app,{lastSentHeartbeatDate:t.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:t.heartbeats})}else return}async add(t){if(await this._canUseIndexedDBPromise){let s=await this.read();return Vt(this.app,{lastSentHeartbeatDate:t.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...t.heartbeats]})}else return}};function zt(e){return ve(JSON.stringify({version:2,heartbeats:e})).length}function li(e){if(e.length===0)return-1;let t=0,n=e[0].date;for(let s=1;s<e.length;s++)e[s].date<n&&(n=e[s].date,t=s);return t}function ui(e){M(new A("platform-logger",t=>new Ue(t),"PRIVATE")),M(new A("heartbeat",t=>new We(t),"PRIVATE")),C(He,Gt,e),C(He,Gt,"esm2020"),C("fire-js","")}var je="firebase-js-sdk-policy",di=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"],oe,Jt=!1;function Xt(e){if(!di.some(n=>e.startsWith(n)&&(e.length===n.length||e.charAt(n.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${e}`);return e}function fi(){if(oe===void 0){oe=null;let e=typeof window<"u"?window.trustedTypes:void 0;if(e?.createPolicy)try{oe=e.createPolicy(je,{createScriptURL:Xt})}catch{Jt=!0}}return oe}function Qt(e,t){Xt(t);let n=fi();if(n){e.src=n.createScriptURL(t);return}try{e.src=t}catch(s){throw Jt&&R.error(`Unable to load ${t} because this page requires Trusted Types for scripts but does not allow the "${je}" Trusted Types policy. To fix this, add "${je}" to the trusted-types directive of the page's Content-Security-Policy.`),s}}ui("");var hi="firebase",pi="13.5.1";C(hi,pi,"app");var Ke=new Map,rn={activated:!1,tokenObservers:[]},mi={initialized:!1,enabled:!1};function m(e){return Ke.get(e)||{...rn}}function gi(e,t){return Ke.set(e,t),Ke.get(e)}function he(){return mi}var an="https://content-firebaseappcheck.googleapis.com/v1";var Ei="exchangeRecaptchaEnterpriseToken",bi="exchangeDebugToken",Zt={RETRIAL_MIN_WAIT:30*1e3,RETRIAL_MAX_WAIT:960*1e3},cn=60*1e3,_i=1440*60*1e3;var Ye=class{constructor(t,n,s,i,o){if(this.operation=t,this.retryPolicy=n,this.getWaitDuration=s,this.lowerBound=i,this.upperBound=o,this.generation=0,this.running=!1,this.timeoutId=null,this.dueAt=null,this.nextErrorWaitInterval=i,i>o)throw new Error("Proactive refresh lower bound greater than upper bound!")}start(){this.stop(),this.nextErrorWaitInterval=this.lowerBound,this.running=!0,this.schedule(!0,this.generation)}stop(){this.running=!1,this.generation++,this.timeoutId!==null&&(clearTimeout(this.timeoutId),this.timeoutId=null),this.dueAt=null}isRunning(){return this.running}reschedule(){!this.running||this.timeoutId===null||(clearTimeout(this.timeoutId),this.timeoutId=null,this.dueAt=null,this.schedule(!0,this.generation))}syncTimer(t){if(!this.running||this.timeoutId===null||this.dueAt===null)return;t!==void 0&&t>this.dueAt&&(this.dueAt=t),clearTimeout(this.timeoutId);let n=this.dueAt-Date.now();if(n<=0){this.timeoutId=null,this.dueAt=null,this.run(this.generation);return}let s=this.generation;this.timeoutId=setTimeout(()=>{this.timeoutId=null,this.dueAt=null,this.run(s)},n)}isCurrentRun(t){return this.running&&t===this.generation}schedule(t,n){if(!this.isCurrentRun(n))return;let s=this.getNextRun(t);this.isCurrentRun(n)&&(this.dueAt=Date.now()+s,this.timeoutId=setTimeout(()=>{this.timeoutId=null,this.dueAt=null,this.run(n)},s))}async run(t){if(this.isCurrentRun(t))try{await this.operation(()=>this.isCurrentRun(t)),this.schedule(!0,t)}catch(n){if(!this.isCurrentRun(t))return;this.retryPolicy(n)?this.schedule(!1,t):t===this.generation&&this.stop()}}getNextRun(t){if(t)return this.nextErrorWaitInterval=this.lowerBound,this.getWaitDuration();{let n=this.nextErrorWaitInterval;return this.nextErrorWaitInterval*=2,this.nextErrorWaitInterval>this.upperBound&&(this.nextErrorWaitInterval=this.upperBound),Math.max(n,this.getWaitDuration(n))}}};var yi={"already-initialized":"You have already called initializeAppCheck() for FirebaseApp {$appName} with different options. To avoid this error, call initializeAppCheck() with the same options as when it was originally called. This will return the already initialized instance.","use-before-activation":"App Check is being used before initializeAppCheck() is called for FirebaseApp {$appName}. Call initializeAppCheck() before instantiating other Firebase services.","fetch-network-error":"Fetch failed to connect to a network. Check Internet connection. Original error: {$originalErrorMessage}.","fetch-parse-error":"Fetch client could not parse response. Original error: {$originalErrorMessage}.","fetch-status-error":"Fetch server returned an HTTP error status. HTTP status: {$httpStatus}.","storage-open":"Error thrown when opening storage. Original error: {$originalErrorMessage}.","storage-get":"Error thrown when reading from storage. Original error: {$originalErrorMessage}.","storage-set":"Error thrown when writing to storage. Original error: {$originalErrorMessage}.","recaptcha-error":"ReCAPTCHA error.","initial-throttle":"{$httpStatus} error. Attempts allowed again after {$time}",throttled:"Requests throttled due to previous {$httpStatus} error. Attempts allowed again after {$time}","exchange-timeout":"Timed out after {$timeoutMillis} ms waiting for an App Check token.","app-deleted":"This App Check instance was deleted with deleteApp()."},E=new U("appCheck","AppCheck",yi);function Je(e=!1){let t=e?self.grecaptcha?.enterprise:self.grecaptcha;return typeof t?.ready=="function"?t:void 0}function ue(e){return typeof e?.render=="function"&&typeof e?.execute=="function"}function Ze(e){if(!m(e).activated)throw E.create("use-before-activation",{appName:e.name})}function J(){return E.create("exchange-timeout",{timeoutMillis:cn})}function Y(e){if(e?.aborted)throw J()}function pe(){return{document:typeof document<"u"?document:void 0,navigator:typeof navigator<"u"?navigator:void 0,window:typeof window<"u"?window:void 0,self:typeof self<"u"?self:void 0,location:typeof location<"u"?location:void 0,isBrowserExtension:kt()}}function wi(e){let t=e.location?.protocol;return t==="http:"||t==="https:"||!!e.isBrowserExtension||!!e.navigator&&"connection"in e.navigator}function et(e=pe()){return e.document?.visibilityState==="hidden"}function X(e=pe()){return e.navigator?.onLine===!1&&wi(e)}function en(e=pe()){return et(e)||X(e)}function Ai(e){if(e.window&&typeof e.window.addEventListener=="function"&&typeof e.window.removeEventListener=="function")return e.window;if(e.self&&typeof e.self.addEventListener=="function"&&typeof e.self.removeEventListener=="function")return e.self}function Ti(e,t=pe()){let n=[];if(t.document&&typeof t.document.addEventListener=="function"&&typeof t.document.removeEventListener=="function"){let i=t.document;i.addEventListener("visibilitychange",e),n.push(()=>{i.removeEventListener("visibilitychange",e)})}let s=Ai(t);return s&&(s.addEventListener("online",e),s.addEventListener("offline",e),n.push(()=>{s.removeEventListener("online",e),s.removeEventListener("offline",e)})),()=>{for(let i of n)i()}}function ln(e){let t=Math.round(e/1e3),n=Math.floor(t/(3600*24)),s=Math.floor((t-n*3600*24)/3600),i=Math.floor((t-n*3600*24-s*3600)/60),o=t-n*3600*24-s*3600-i*60,r="";return n&&(r+=ce(n)+"d:"),s&&(r+=ce(s)+"h:"),r+=ce(i)+"m:"+ce(o)+"s",r}function ce(e){return e===0?"00":e>=10?e.toString():"0"+e}async function tt({url:e,body:t},n,s){let i={"Content-Type":"application/json"},o=n.getImmediate({optional:!0});if(o){let p=await o.getHeartbeatsHeader();p&&(i["X-Firebase-Client"]=p)}let r={method:"POST",body:JSON.stringify(t),headers:i,signal:s};Y(s);let a;try{a=await fetch(e,r)}catch(p){throw E.create("fetch-network-error",{originalErrorMessage:p?.message})}if(a.status!==200)throw E.create("fetch-status-error",{httpStatus:a.status});let c;try{c=await a.json()}catch(p){throw E.create("fetch-parse-error",{originalErrorMessage:p?.message})}let l=c.ttl.match(/^([\d.]+)(s)$/);if(!l||!l[2]||isNaN(Number(l[1])))throw E.create("fetch-parse-error",{originalErrorMessage:`ttl field (timeToLive) is not in standard Protobuf Duration format: ${c.ttl}`});let u=Number(l[1])*1e3,h=Date.now();return{token:c.token,expireTimeMillis:h+u,issuedAtTimeMillis:h}}function Si(e,t){let{projectId:n,appId:s,apiKey:i}=e.options;return{url:`${an}/projects/${n}/apps/${s}:${Ei}?key=${i}`,body:{recaptcha_enterprise_token:t}}}function un(e,t){let{projectId:n,appId:s,apiKey:i}=e.options;return{url:`${an}/projects/${n}/apps/${s}:${bi}?key=${i}`,body:{debug_token:t}}}var Ci="firebase-app-check-database",Ri=1,Q="firebase-app-check-store",dn="debug-token",le=null;function fn(){return le||(le=new Promise((e,t)=>{try{let n=indexedDB.open(Ci,Ri);n.onsuccess=s=>{e(s.target.result)},n.onerror=s=>{t(E.create("storage-open",{originalErrorMessage:s.target.error?.message}))},n.onupgradeneeded=s=>{let i=s.target.result;s.oldVersion===0&&i.createObjectStore(Q,{keyPath:"compositeKey"})}}catch(n){t(E.create("storage-open",{originalErrorMessage:n?.message}))}}),le)}function Oi(e){return pn(mn(e))}function Ii(e,t){return hn(mn(e),t)}function vi(e){return hn(dn,e)}function ki(){return pn(dn)}async function hn(e,t){let s=(await fn()).transaction(Q,"readwrite"),o=s.objectStore(Q).put({compositeKey:e,value:t});return new Promise((r,a)=>{o.onsuccess=l=>{r()};let c=l=>{a(E.create("storage-set",{originalErrorMessage:l.target.error?.message}))};s.onerror=c,s.onabort=c})}async function pn(e){let n=(await fn()).transaction(Q,"readonly"),i=n.objectStore(Q).get(e);return new Promise((o,r)=>{i.onsuccess=c=>{let l=c.target.result;o(l?l.value:void 0)};let a=c=>{r(E.create("storage-get",{originalErrorMessage:c.target.error?.message}))};n.onerror=a,n.onabort=a})}function mn(e){return`${e.options.appId}-${e.name}`}var x=new P("@firebase/app-check");async function nt(e){if(z()){let t;try{t=await Oi(e)}catch(n){x.warn(`Failed to read token from IndexedDB. Error: ${n}`)}return t}}function Di(e,t){return z()?Ii(e,t).catch(n=>{x.warn(`Failed to write token to IndexedDB. Error: ${n}`)}):Promise.resolve()}async function Li(e){let t;try{t=await ki()}catch{}if(t)return t;{let n=crypto.randomUUID(),s=`To use this token for app debugging, register it with your project.

Firebase App Check debug token: ${n}

`,i=e?.options.appId,o=e?.options.projectId;return o&&i?s+=`You can do so in the Firebase Console:
https://console.firebase.google.com/project/${o}/appcheck/apps?selectedAppId=${i}

Or using the Firebase CLI:
firebase appcheck:debugtokens:create ${n} --project ${o} --app ${i}

`:s+=`You will need to add it to your app's App Check settings in the Firebase Console for it to work.

`,s+=`Note: To keep your project secure, please revoke and delete this token using the
Firebase Console or the CLI (\`firebase appcheck:debugtokens:delete\`) when you finish debugging.

Warning: This debug token is a secret and should not be shared or uploaded to source code.

Debug Token Guide: https://firebase.google.com/docs/app-check/web/debug-provider
Firebase CLI install instructions: https://firebase.google.com/docs/cli
`,console.log(s),vi(n).catch(r=>x.warn(`Failed to persist debug token to IndexedDB. Error: ${r}`)),n}}function st(){return he().enabled}async function it(){let e=he();if(e.enabled&&e.token)return e.token.promise;throw Error(`
            Can't get debug token in production mode.
        `)}function Ni(e){let t=j(),n=he();if(n.initialized=!0,typeof t.FIREBASE_APPCHECK_DEBUG_TOKEN!="string"&&t.FIREBASE_APPCHECK_DEBUG_TOKEN!==!0)return;n.enabled=!0;let s=new v;n.token=s,typeof t.FIREBASE_APPCHECK_DEBUG_TOKEN=="string"?s.resolve(t.FIREBASE_APPCHECK_DEBUG_TOKEN):s.resolve(Li(e))}var Pi={error:"UNKNOWN_ERROR"};function Mi(e){return ee.encodeString(JSON.stringify(e),!1)}function me(e,t,{fromExchange:n}){let s=m(e);s.deleted||(s.token=t,s.wasLastFailureWhenHiddenOrOffline=!1,n&&(s.allowRequestsAfter=void 0),wn(e,{token:t.token}),s.tokenRefresher?.reschedule())}function gn(e){if(e instanceof T&&(e.code==="appCheck/throttled"||e.code==="appCheck/initial-throttle")){let t=e.customData?.allowRequestsAfter;return{httpStatus:Number(e.customData?.httpStatus),allowRequestsAfter:typeof t=="number"?t:void 0}}}function En(e){let t=gn(e);return t!==void 0&&(t.httpStatus===403||t.httpStatus===404)}function xi(e,t){let{token:n}=m(e);wn(e,n&&w(n)?{token:n.token,internalError:t}:B(t))}function D(){return E.create("app-deleted")}function tn(e,t){let{app:n}=e,s=m(n),i=en(),o=new v,r=new AbortController,a=()=>{clearTimeout(c),s.inFlightExchange===u&&(s.inFlightExchange=void 0)},c=setTimeout(()=>{a(),o.reject(J()),r.abort()},cn),l=()=>{a(),o.reject(D()),r.abort()},u={promise:o.promise.catch(h=>{if(a(),!s.deleted){let p=gn(h);p?.allowRequestsAfter!==void 0&&(s.allowRequestsAfter=p.allowRequestsAfter);let y=En(h);xi(n,h),s.deleted||((u.onlineDuringExchange||i&&!en())&&!y&&!X()&&s.tokenRefresher?.isRunning()?(s.wasLastFailureWhenHiddenOrOffline=!1,s.tokenRefresher.start()):p?.allowRequestsAfter!==void 0&&s.tokenRefresher?.syncTimer(p.allowRequestsAfter+1))}throw h}).finally(a),cancel:l};return s.inFlightExchange=u,(async()=>{try{let h=await t(r.signal);if(r.signal.aborted||s.deleted)return;a();let p=Di(n,h);if(me(n,h,{fromExchange:!0}),s.deleted){o.reject(D());return}let y=s.pendingWriteCancels??(s.pendingWriteCancels=new Set);y.add(l);try{await p}finally{y.delete(l)}if(r.signal.aborted||s.deleted){o.reject(D());return}o.resolve(h)}catch(h){o.reject(h)}})(),u.promise}async function bn(e,t=!1,n=!1){let s=e.app;Ze(s);let i=m(s);if(i.deleted)return B(D());i.tokenRefresher&&de(e);let o=i.token,r;if(o&&!w(o)&&(i.token=void 0,o=void 0),!o&&!t){if(i.cachedTokenPromise)await i.cachedTokenPromise,o=i.token&&w(i.token)?i.token:void 0;else if(!i.inFlightExchange){let c=await nt(s);if(i.deleted)return B(D());i.token&&w(i.token)?o=i.token:c&&w(c)&&(me(s,c,{fromExchange:!1}),o=c)}}if(i.deleted)return B(D());if(!t&&o&&w(o))return{token:o.token};try{let c=i.inFlightExchange?.promise;if(!c)if(st()){let l=await it();if(i.deleted)return B(D());c=i.inFlightExchange?.promise??tn(e,u=>tt(un(s,l),e.heartbeatServiceProvider,u))}else c=tn(e,l=>i.provider.getToken(!1,l));o=await c}catch(c){c.code==="appCheck/throttled"||c.code==="appCheck/initial-throttle"?x.warn(c.message):n&&!i.deleted&&x.error(c),r=c}if(i.deleted)return B(D());if(!r&&o)return{token:o.token};let a=i.token&&w(i.token)?i.token:o;return a&&w(a)?{token:a.token,internalError:r}:B(r)}async function Fi(e){let t=e.app;Ze(t);let{provider:n,deleted:s}=m(t);if(s)throw D();if(st()){let i=await it(),o=un(t,i);o.body.limited_use=!0;let{token:r}=await tt(o,e.heartbeatServiceProvider);return{token:r}}else{let{token:i}=await n.getToken(!0);return{token:i}}}function _n(e,t,n,s){let{app:i}=e,o=m(i);if(o.deleted)return;let r={next:n,error:s,type:t};if(o.tokenObservers=[...o.tokenObservers,r],o.token&&w(o.token)){let a=o.token;Promise.resolve().then(()=>{o.deleted||!o.tokenObservers.includes(r)||(n({token:a.token}),de(e))}).catch(()=>{})}Promise.resolve(o.cachedTokenPromise).then(()=>de(e))}function yn(e,t){let n=m(e),s=n.tokenObservers.filter(i=>i.next!==t);s.length===0&&n.tokenRefresher?.isRunning()&&n.tokenRefresher.stop(),n.tokenObservers=s}function Ui(e){let t=m(e.app);t.deleted||t.eventListenersCleanup||(t.eventListenersCleanup=Ti(n=>{let s=m(e.app),i=n?.type==="online"?"online":n?.type==="visibilitychange"&&!et()?"visible":void 0;i==="online"&&s.inFlightExchange&&(s.inFlightExchange.onlineDuringExchange=!0),s.tokenRefresher&&de(e,{trigger:i})}))}function de(e,{trigger:t}={}){let{app:n}=e,s=m(n);if(s.deleted)return;if(!(!!s.isTokenAutoRefreshEnabled&&s.tokenObservers.length>0)){s.tokenRefresher?.isRunning()&&s.tokenRefresher.stop();return}if(s.tokenRefresher||(s.tokenRefresher=Bi(e)),X()){s.tokenRefresher.isRunning()&&s.tokenRefresher.stop();return}s.tokenRefresher.isRunning()?t&&!s.inFlightExchange&&(t==="online"||s.wasLastFailureWhenHiddenOrOffline?(s.wasLastFailureWhenHiddenOrOffline=!1,s.tokenRefresher.start()):s.tokenRefresher.syncTimer()):(s.wasLastFailureWhenHiddenOrOffline=!1,s.tokenRefresher.start())}function Hi(e){let t=m(e);if(t.deleted=!0,t.token=void 0,t.cachedTokenPromise=void 0,t.eventListenersCleanup?.(),t.eventListenersCleanup=void 0,t.tokenRefresher?.isRunning()&&t.tokenRefresher.stop(),t.tokenRefresher=void 0,t.inFlightExchange?.cancel(),t.pendingWriteCancels){for(let n of[...t.pendingWriteCancels])n();t.pendingWriteCancels.clear()}}function qe(e){let t=e.issuedAtTimeMillis+(e.expireTimeMillis-e.issuedAtTimeMillis)*.5+3e5,n=e.expireTimeMillis-300*1e3;return Math.min(t,n)}function Bi(e){let{app:t}=e;return new Ye(async n=>{let s=m(t),i=()=>s.deleted||!n()?!0:X()?(s.tokenRefresher?.stop(),!0):!!(s.token&&w(s.token)&&qe(s.token)>Date.now());if(i())return;if(!s.inFlightExchange){if(s.cachedTokenPromise){if(await s.cachedTokenPromise,i())return}else{let a=s.token,c=await nt(t);if(i())return;if(c&&w(c)){let l=qe(c)>Date.now();if((!s.token||!w(s.token)||l&&s.token===a&&c.expireTimeMillis>s.token.expireTimeMillis)&&(me(t,c,{fromExchange:!1}),l||i()))return}}if(s.allowRequestsAfter!==void 0&&Date.now()<=s.allowRequestsAfter)return}let o=await bn(e,!0);if(s.deleted||!n())return;let r=o.error??o.internalError;if(r)throw r},n=>{let s=m(t);return X()?(s.wasLastFailureWhenHiddenOrOffline=!1,!1):(s.wasLastFailureWhenHiddenOrOffline=En(n)?!1:et(),!0)},n=>{let s=m(t),i=s.allowRequestsAfter!==void 0?Math.max(0,s.allowRequestsAfter+1-Date.now()):0;if(n!==void 0)return Math.max(n,i);let o=s.token?Math.max(0,qe(s.token)-Date.now()):0;return Math.max(i,o)},Zt.RETRIAL_MIN_WAIT,Zt.RETRIAL_MAX_WAIT)}function wn(e,t){let n=m(e).tokenObservers;for(let s of n)try{if(s.type==="EXTERNAL"&&t.error!=null)s.error(t.error);else{if(s.type==="INTERNAL"&&(t.error!=null||t.internalError!=null))continue;s.next(t)}}catch{}}function w(e){return e.expireTimeMillis-Date.now()>0}function B(e){return{token:Mi(Pi),error:e}}var Xe=class{constructor(t,n){this.app=t,this.heartbeatServiceProvider=n}_delete(){let{tokenObservers:t}=m(this.app);for(let n of t)yn(this.app,n.next);return Hi(this.app),Promise.resolve()}};function $i(e,t){return new Xe(e,t)}function Gi(e){return{getToken:t=>bn(e,t),getLimitedUseToken:()=>Fi(e),addTokenListener:t=>_n(e,"INTERNAL",t),removeTokenListener:t=>yn(e.app,t)}}var Wi="@firebase/app-check",Vi="0.14.0";var ji="https://www.google.com/recaptcha/api.js",zi="https://www.google.com/recaptcha/enterprise.js",qi="https://www.gstatic.com/recaptcha/",Qe=new WeakMap;function Ki(e,t){return An(e,t,!0)}function An(e,t,n,s=!1){let i=new v;i.promise.catch(()=>{});let o=m(e);o.reCAPTCHAState={initialized:i,siteKey:t,isEnterprise:n,successCount:0,errorCount:0,initFailed:!1};let r,a,c,l=()=>{Qe.delete(i),a&&c&&(a.removeEventListener("error",c),c=void 0)},u=V=>{l(),m(e).reCAPTCHAState?.initialized===i&&(V&&r?.remove(),a?.remove()),r=void 0,a=void 0,Yi(e,i)};Qe.set(i,()=>u(!0));let h=Ji(e),p=Je(n);if(s?ue(p):!!p)nn(e,t,n,p,h,i,l,()=>u(!0));else{let V=n?zi+"?render=explicit":ji,zn=new Set(Array.from(document.scripts));r=Zi(V,()=>{if(m(e).reCAPTCHAState?.initialized!==i||m(e).reCAPTCHAState?.initFailed){l();return}let Ce=Je(n);if(!Ce){u(!0);return}ue(Ce)||(a=Array.from(document.scripts).find(Re=>!zn.has(Re)&&Re!==r&&Re.src.startsWith(qi)),a&&(c=()=>{u(!0)},a.addEventListener("error",c,{once:!0}))),nn(e,t,n,Ce,h,i,l,()=>u(!0))},()=>{u(!1)})}return i.promise}function Yi(e,t){let n=m(e).reCAPTCHAState;n?.initialized===t&&(n.initFailed=!0),t.reject(E.create("recaptcha-error"))}function nn(e,t,n,s,i,o,r,a){s.ready(()=>{let c=m(e).reCAPTCHAState;if(c?.initialized!==o||c.initFailed)return;let l=ue(s)?s:Je(n)??s;if(!ue(l)){a();return}try{Qi(e,t,l,i),r(),o.resolve(l)}catch(u){x.warn(`Failed to render reCAPTCHA widget: ${u?.message||u}`),a()}})}function sn(e,t,n){return t?t.aborted?(e.catch(()=>{}),Promise.reject(J())):new Promise((s,i)=>{let o=()=>{i(J()),n?.()};t.addEventListener("abort",o,{once:!0}),e.then(r=>{t.removeEventListener("abort",o),s(r)},r=>{t.removeEventListener("abort",o),i(r)})}):e}function Ji(e){let t=`fire_app_check_${e.name}`;if(!document.getElementById(t)){let n=document.createElement("div");n.id=t,n.style.display="none",(document.body||document.documentElement).appendChild(n)}return t}async function Xi(e,t){Ze(e),Y(t);let n=m(e).reCAPTCHAState;n.initFailed&&n.siteKey&&(An(e,n.siteKey,!!n.isEnterprise,!0).catch(()=>{}),n=m(e).reCAPTCHAState);let s=n.initialized,i=await sn(s.promise,t,()=>{Qe.get(s)?.()});Y(t);let o=m(e).reCAPTCHAState,r=o.successCount??0,a=o.errorCount??0,c=await sn(new Promise((u,h)=>{let p=m(e).reCAPTCHAState;i.ready(()=>{if(t?.aborted){h(J());return}try{i.execute(p.widgetId,{action:"fire_app_check"}).then(u,y=>{h(E.create("recaptcha-error"))})}catch{h(E.create("recaptcha-error"))}})}),t);Y(t);let l=m(e).reCAPTCHAState;if((l?.successCount??0)<=r||(l?.errorCount??0)!==a)throw l&&!l.hasWarnedOnRejectedToken&&(l.hasWarnedOnRejectedToken=!0,x.warn("reCAPTCHA did not report a successful attestation for this request; skipping the App Check token exchange.")),E.create("recaptcha-error");return l&&(l.hasWarnedOnRejectedToken=!1),c}function Qi(e,t,n,s){let i=n.render(s,{sitekey:t,size:"invisible",callback:()=>{let r=m(e).reCAPTCHAState;r&&(r.successCount=(r.successCount??0)+1)},"error-callback":()=>{let r=m(e).reCAPTCHAState;r&&(r.errorCount=(r.errorCount??0)+1)}}),o=m(e);o.reCAPTCHAState={...o.reCAPTCHAState,widgetId:i}}function Zi(e,t,n){let s=document.createElement("script");return Qt(s,e),s.onload=t,s.onerror=()=>{s.remove(),n()},document.head.appendChild(s),s}var fe=class e{constructor(t){this._siteKey=t,this._throttleData=null}async getToken(t=!1,n){to(this._throttleData);let s=await Xi(this._app,n);Y(n);let i;try{let o=Si(this._app,s);t&&(o.body.limited_use=!0),i=await tt(o,this._heartbeatServiceProvider,n)}catch(o){throw!n?.aborted&&o.code?.includes("fetch-status-error")?(this._throttleData=eo(Number(o.customData?.httpStatus),this._throttleData),E.create("initial-throttle",{time:ln(this._throttleData.allowRequestsAfter-Date.now()),httpStatus:this._throttleData.httpStatus,allowRequestsAfter:this._throttleData.allowRequestsAfter})):o}return n?.aborted||(this._throttleData=null),i}initialize(t){this._app=t,this._heartbeatServiceProvider=K(t,"heartbeat"),Ki(t,this._siteKey).catch(()=>{})}isEqual(t){return t instanceof e?this._siteKey===t._siteKey:!1}};function eo(e,t){if(e===404||e===403)return{backoffCount:1,allowRequestsAfter:Date.now()+_i,httpStatus:e};{let n=t?t.backoffCount:0,s=Lt(n,1e3,2);return{backoffCount:n+1,allowRequestsAfter:Date.now()+s,httpStatus:e}}}function to(e){if(e&&Date.now()-e.allowRequestsAfter<=0)throw E.create("throttled",{time:ln(e.allowRequestsAfter-Date.now()),httpStatus:e.httpStatus,allowRequestsAfter:e.allowRequestsAfter})}function Tn(e=ae(),t){e=ne(e);let n=K(e,"app-check");if(he().initialized||Ni(e),st()&&it().then(i=>{console.log(`Firebase App Check debug token: ${i}`)}),n.isInitialized()){let i=n.getImmediate(),o=n.getOptions();if(o&&!!o.isTokenAutoRefreshEnabled==!!t.isTokenAutoRefreshEnabled&&o.provider?.isEqual(t.provider))return i;throw E.create("already-initialized",{appName:e.name})}no(e,t.provider,t.isTokenAutoRefreshEnabled);let s=n.initialize({options:t});return Ui(s),m(e).isTokenAutoRefreshEnabled&&_n(s,"INTERNAL",()=>{}),s}function no(e,t,n=!1){let s=gi(e,{...rn});s.activated=!0,s.provider=t;let i=nt(e).then(o=>(!s.deleted&&!s.token&&o&&w(o)&&me(e,o,{fromExchange:!1}),o)).finally(()=>{s.cachedTokenPromise===i&&(s.cachedTokenPromise=void 0)});s.cachedTokenPromise=i,s.isTokenAutoRefreshEnabled=n&&e.automaticDataCollectionEnabled,!e.automaticDataCollectionEnabled&&n&&x.warn("`isTokenAutoRefreshEnabled` is true but `automaticDataCollectionEnabled` was set to false during `initializeApp()`. This blocks automatic token refresh."),s.provider.initialize(e)}var so="app-check",on="app-check-internal";function io(){M(new A(so,e=>{let t=e.getProvider("app").getImmediate(),n=e.getProvider("heartbeat");return $i(t,n)},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,n)=>{e.getProvider(on).initialize()})),M(new A(on,e=>{let t=e.getProvider("app-check").getImmediate();return Gi(t)},"PUBLIC").setInstantiationMode("EXPLICIT")),C(Wi,Vi)}io();var Sn="@firebase/ai",lt="3.2.0";var W="AI",oo="global",ro="firebasevertexai.googleapis.com",Ee="v1beta",Cn=lt,ao="gl-js",co="hybrid",lo=180*1e3,uo="gemini-3.5-flash-lite";var f=class e extends T{constructor(t,n,s){let i=W,o=`${i}/${t}`,r=`${i}: ${n} (${o})`;super(t,r),this.code=t,this.customErrorData=s,Error.captureStackTrace&&Error.captureStackTrace(this,e),Object.setPrototypeOf(this,e.prototype),this.toString=()=>r}};var Rn=["user","model","function","system"];var Ln={HARM_SEVERITY_NEGLIGIBLE:"HARM_SEVERITY_NEGLIGIBLE",HARM_SEVERITY_LOW:"HARM_SEVERITY_LOW",HARM_SEVERITY_MEDIUM:"HARM_SEVERITY_MEDIUM",HARM_SEVERITY_HIGH:"HARM_SEVERITY_HIGH",HARM_SEVERITY_UNSUPPORTED:"HARM_SEVERITY_UNSUPPORTED"};var _={STOP:"STOP",MAX_TOKENS:"MAX_TOKENS",SAFETY:"SAFETY",RECITATION:"RECITATION",OTHER:"OTHER",BLOCKLIST:"BLOCKLIST",PROHIBITED_CONTENT:"PROHIBITED_CONTENT",SPII:"SPII",MALFORMED_FUNCTION_CALL:"MALFORMED_FUNCTION_CALL",IMAGE_SAFETY:"IMAGE_SAFETY",IMAGE_PROHIBITED_CONTENT:"IMAGE_PROHIBITED_CONTENT",IMAGE_OTHER:"IMAGE_OTHER",NO_IMAGE:"NO_IMAGE",IMAGE_RECITATION:"IMAGE_RECITATION",LANGUAGE:"LANGUAGE",UNEXPECTED_TOOL_CALL:"UNEXPECTED_TOOL_CALL",TOO_MANY_TOOL_CALLS:"TOO_MANY_TOOL_CALLS",MISSING_THOUGHT_SIGNATURE:"MISSING_THOUGHT_SIGNATURE",MALFORMED_RESPONSE:"MALFORMED_RESPONSE"};var O={PREFER_ON_DEVICE:"prefer_on_device",ONLY_ON_DEVICE:"only_on_device",ONLY_IN_CLOUD:"only_in_cloud",PREFER_IN_CLOUD:"prefer_in_cloud"},ut={ON_DEVICE:"on_device",IN_CLOUD:"in_cloud"};var d={ERROR:"error",REQUEST_ERROR:"request-error",RESPONSE_ERROR:"response-error",FETCH_ERROR:"fetch-error",SESSION_CLOSED:"session-closed",INVALID_CONTENT:"invalid-content",API_NOT_ENABLED:"api-not-enabled",ALREADY_INITIALIZED:"already-initialized",INVALID_SCHEMA:"invalid-schema",NO_API_KEY:"no-api-key",NO_APP_ID:"no-app-id",NO_MODEL:"no-model",NO_PROJECT_ID:"no-project-id",PARSE_FAILED:"parse-failed",UNSUPPORTED:"unsupported",DEVICE_MODEL_NOT_INITIALIZED:"device-model-not-initialized"};var L={AGENT_PLATFORM:"AGENT_PLATFORM",GOOGLE_AI:"GOOGLE_AI"};var be=class{constructor(t){this.backendType=t}},G=class extends be{constructor(){super(L.GOOGLE_AI)}_getModelPath(t,n){return`/${Ee}/projects/${t}/${n}`}_getTemplatePath(t,n){return`/${Ee}/projects/${t}/templates/${n}`}},_e=class extends be{constructor(t){super(L.AGENT_PLATFORM),this.location=oo,t&&(this.location=t)}_getModelPath(t,n){return`/${Ee}/projects/${t}/locations/${this.location}/${n}`}_getTemplatePath(t,n){return`/${Ee}/projects/${t}/locations/${this.location}/templates/${n}`}};function fo(e){if(e instanceof G)return`${W}/googleai`;if(e instanceof _e)return`${W}/agentplatform/${e.location}`;throw new f(d.ERROR,`Invalid backend: ${JSON.stringify(e.backendType)}`)}function ho(e){let t=e.split("/");if(t[0]!==W)throw new f(d.ERROR,`Invalid instance identifier, unknown prefix '${t[0]}'`);switch(t[1]){case"agentplatform":let s=t[2];if(!s)throw new f(d.ERROR,`Invalid instance identifier, unknown location '${e}'`);return new _e(s);case"googleai":return new G;default:throw new f(d.ERROR,`Invalid instance identifier string: '${e}'`)}}var b=new P("@firebase/ai"),F;(function(e){e.UNAVAILABLE="unavailable",e.DOWNLOADABLE="downloadable",e.DOWNLOADING="downloading",e.AVAILABLE="available"})(F||(F={}));var Nn={type:"text",languages:["en"]},ot=[Nn,{type:"image"}],rt=[Nn],ye=class e{constructor(t,n,s){this.languageModelProvider=t,this.mode=n,this.downloadPromise=null,this.downloadRequested=!1,this.onDeviceParams={createOptions:{expectedInputs:ot,expectedOutputs:rt}},s&&(this.onDeviceParams=s,this.onDeviceParams.createOptions?(this.onDeviceParams.createOptions.expectedInputs||(this.onDeviceParams.createOptions.expectedInputs=ot),this.onDeviceParams.createOptions.expectedOutputs||(this.onDeviceParams.createOptions.expectedOutputs=rt)):this.onDeviceParams.createOptions={expectedInputs:ot,expectedOutputs:rt})}async isAvailable(t){return await this.getOnDeviceStatus(t)==="available"}async getOnDeviceStatus(t,n={}){let s=await this.languageModelProvider?.availability(this.onDeviceParams.createOptions);if(s===F.DOWNLOADABLE||s===F.DOWNLOADING){if(!this.downloadRequested)return b.debug("On-device model needs to be downloaded, but initializeDeviceModel() has not been called."),"not-initialized";if(this.downloadPromise){if(!n.waitForDownload)return"download-in-progress";b.debug("Waiting for download of LanguageModel to complete.");try{await this.downloadPromise}catch(i){throw new f(d.ERROR,i.message)}}}else if(s!==F.AVAILABLE)return b.debug(`On-device inference unavailable because availability is "${s}".`),"unavailable";return e.isOnDeviceRequest(t)?"available":(b.debug("On-device inference unavailable because request is incompatible."),"request-not-supported")}async generateContent(t){let n=await this.createSession(),s=await Promise.all(t.contents.map(e.toLanguageModelMessage)),i=await n.prompt(s,this.onDeviceParams.promptOptions);return e.toResponse(i)}async generateContentStream(t){let n=await this.createSession(),s=await Promise.all(t.contents.map(e.toLanguageModelMessage)),i=n.promptStreaming(s,this.onDeviceParams.promptOptions);return e.toStreamResponse(i)}async countTokens(t){throw new f(d.REQUEST_ERROR,"Count Tokens is not yet available for on-device model.")}static isOnDeviceRequest(t){if(t.contents.length===0)return b.debug("Empty prompt rejected for on-device inference."),!1;for(let n of t.contents){if(n.parts.some(s=>"functionResponse"in s))return b.debug("Content with a function response part rejected for on-device inference."),!1;for(let s of n.parts)if("inlineData"in s&&s.inlineData&&e.SUPPORTED_MIME_TYPES.indexOf(s.inlineData.mimeType)===-1)return b.debug(`Unsupported mime type "${s.inlineData.mimeType}" rejected for on-device inference.`),!1}return!0}async downloadIfAvailable(t){let n=await this.languageModelProvider?.availability(this.onDeviceParams.createOptions);return(n===F.DOWNLOADABLE||n===F.DOWNLOADING)&&this.download(t),n}download(t){if(this.downloadPromise)return;let n={...this.onDeviceParams.createOptions};n&&!n.monitor&&t&&(n.monitor=i=>{i.addEventListener("downloadprogress",o=>{t(o.loaded)})}),this.downloadRequested=!0;let s=this.languageModelProvider?.create(n);s?.catch(()=>{this.downloadRequested=!1}),this.downloadPromise=s?.finally(()=>{this.downloadPromise=null})??null}static async toLanguageModelMessage(t){let n=await Promise.all(t.parts.map(e.toLanguageModelMessageContent));return{role:e.toLanguageModelMessageRole(t.role),content:n}}static async toLanguageModelMessageContent(t){if("text"in t&&typeof t.text=="string")return{type:"text",value:t.text};if("inlineData"in t&&t.inlineData){let s=await(await fetch(`data:${t.inlineData.mimeType};base64,${t.inlineData.data}`)).blob();return{type:"image",value:await createImageBitmap(s)}}throw new f(d.REQUEST_ERROR,"Processing of this Part type is not currently supported.")}static toLanguageModelMessageRole(t){return t==="model"?"assistant":"user"}async createSession(){if(!this.languageModelProvider)throw new f(d.UNSUPPORTED,"Chrome AI requested for unsupported browser version.");let t=await this.languageModelProvider.create(this.onDeviceParams.createOptions);return this.oldSession&&this.oldSession.destroy(),this.oldSession=t,t}static toResponse(t){return{json:async()=>({candidates:[{content:{parts:[{text:t}]}}]})}}static toStreamResponse(t){let n=new TextEncoder;return{body:t.pipeThrough(new TransformStream({transform(s,i){let o=JSON.stringify({candidates:[{content:{role:"model",parts:[{text:s}]}}]});i.enqueue(n.encode(`data: ${o}

`))}}))}}};ye.SUPPORTED_MIME_TYPES=["image/jpeg","image/png"];function po(e,t,n){let i=(t||j()).LanguageModel;if(i&&e)return new ye(i,e,n)}var dt=class{constructor(t,n,s,i,o){this.app=t,this.backend=n,this._authProvider=s,this._appCheckProvider=i,this.chromeAdapterFactory=o,this._auth=null,this._appCheck=null}get auth(){return!this._auth&&this._authProvider&&(this._auth=this._authProvider.getImmediate({optional:!0})),this._auth}get appCheck(){return!this._appCheck&&this._appCheckProvider&&(this._appCheck=this._appCheckProvider.getImmediate({optional:!0})),this._appCheck}_delete(){return Promise.resolve()}set options(t){this._options=t}get options(){return this._options}};function mo(e,{instanceIdentifier:t}){if(!t)throw new f(d.ERROR,"AIService instance identifier is undefined.");let n=ho(t),s=e.getProvider("app").getImmediate(),i=e.getProvider("auth-internal"),o=e.getProvider("app-check-internal");return new dt(s,n,i,o,po)}function go(e){if(e.app?.options?.apiKey)if(e.app?.options?.projectId){if(!e.app?.options?.appId)throw new f(d.NO_APP_ID,'The "appId" field is empty in the local Firebase config. Firebase AI requires this field to contain a valid app ID.')}else throw new f(d.NO_PROJECT_ID,'The "projectId" field is empty in the local Firebase config. Firebase AI requires this field to contain a valid project ID.');else throw new f(d.NO_API_KEY,'The "apiKey" field is empty in the local Firebase config. Firebase AI requires this field to contain a valid API key.');let t={apiKey:e.app.options.apiKey,project:e.app.options.projectId,appId:e.app.options.appId,automaticDataCollectionEnabled:e.app.automaticDataCollectionEnabled,backend:e.backend};if(qt(e.app)&&e.app.settings.appCheckToken){let n=e.app.settings.appCheckToken;t.getAppCheckToken=()=>Promise.resolve({token:n})}else t.getAppCheckToken=async()=>{let n=e.appCheck;if(n)return e.options?.useLimitedUseAppCheckTokens?n.getLimitedUseToken():n.getToken()};return t.getAuthToken=async()=>{let n=e.auth;return n?n.getToken():null},t}var ft=class e{constructor(t,n){this._apiSettings=go(t),this.model=e.normalizeModelName(n,this._apiSettings.backend.backendType)}static normalizeModelName(t,n){return n===L.GOOGLE_AI?e.normalizeGoogleAIModelName(t):e.normalizeVertexAIModelName(t)}static normalizeGoogleAIModelName(t){return`models/${t}`}static normalizeVertexAIModelName(t){let n;return t.includes("/")?t.startsWith("models/")?n=`publishers/google/${t}`:n=t:n=`publishers/google/models/${t}`,n}};var Eo="Timeout has expired.",at="AbortError",ht=class{constructor(t){this.params=t}toString(){let t=new URL(this.baseUrl);return t.pathname=this.pathname,t.search=this.queryParams.toString(),t.toString()}get pathname(){return this.params.templateId?`${this.params.apiSettings.backend._getTemplatePath(this.params.apiSettings.project,this.params.templateId)}:${this.params.task}`:`${this.params.apiSettings.backend._getModelPath(this.params.apiSettings.project,this.params.model)}:${this.params.task}`}get baseUrl(){return this.params.singleRequestOptions?.baseUrl??`https://${ro}`}get queryParams(){let t=new URLSearchParams;return this.params.stream&&t.set("alt","sse"),t}};function bo(e){let t=[];return t.push(`${ao}/${Cn}`),t.push(`fire/${Cn}`),(e.params.apiSettings.inferenceMode===O.PREFER_ON_DEVICE||e.params.apiSettings.inferenceMode===O.PREFER_IN_CLOUD)&&t.push(co),t.join(" ")}async function _o(e){let t=new Headers;if(t.append("Content-Type","application/json"),t.append("x-goog-api-client",bo(e)),t.append("x-goog-api-key",e.params.apiSettings.apiKey),e.params.apiSettings.automaticDataCollectionEnabled&&t.append("X-Firebase-Appid",e.params.apiSettings.appId),e.params.apiSettings.getAppCheckToken){let n=await e.params.apiSettings.getAppCheckToken();n&&(t.append("X-Firebase-AppCheck",n.token),n.error&&b.warn(`Unable to obtain a valid App Check token: ${n.error.message}`))}if(e.params.apiSettings.getAuthToken){let n=await e.params.apiSettings.getAuthToken();n&&t.append("Authorization",`Firebase ${n.accessToken}`)}return t}async function bt(e,t){let n=new ht(e),s,i=e.singleRequestOptions?.signal,o=e.singleRequestOptions?.timeout!=null&&e.singleRequestOptions.timeout>=0?e.singleRequestOptions.timeout:lo,r=new AbortController,a=setTimeout(()=>{r.abort(new DOMException(Eo,at)),b.debug(`Aborting request to ${n} due to timeout (${o}ms)`)},o),c=AbortSignal.any(i?[i,r.signal]:[r.signal]);if(i&&i.aborted)throw clearTimeout(a),new DOMException(i.reason??"Aborted externally before fetch",at);try{let l={method:"POST",headers:await _o(n),signal:c,body:t};if(s=await fetch(n.toString(),l),!s.ok){let u="",h;try{let p=await s.json();u=p.error.message,p.error.details&&(u+=` ${JSON.stringify(p.error.details)}`,h=p.error.details)}catch{}throw s.status===403&&h&&h.some(p=>p.reason==="SERVICE_DISABLED")&&h.some(p=>p.links?.[0]?.description.includes("Google developers console API activation"))?new f(d.API_NOT_ENABLED,`The Firebase AI SDK requires the Firebase AI API ('firebasevertexai.googleapis.com') to be enabled in your Firebase project. Enable this API by visiting the Firebase Console at https://console.firebase.google.com/project/${n.params.apiSettings.project}/ailogic/ and clicking "Get started". If you enabled this API recently, wait a few minutes for the action to propagate to our systems and then retry.`,{status:s.status,statusText:s.statusText,errorDetails:h}):new f(d.FETCH_ERROR,`Error fetching from ${n}: [${s.status} ${s.statusText}] ${u}`,{status:s.status,statusText:s.statusText,errorDetails:h})}}catch(l){let u=l;throw l.code!==d.FETCH_ERROR&&l.code!==d.API_NOT_ENABLED&&l instanceof Error&&l.name!==at&&(u=new f(d.ERROR,`Error fetching from ${n.toString()}: ${l.message}`),u.stack=l.stack),u}finally{clearTimeout(a)}return s}function ge(e){if(e.candidates&&e.candidates.length>0){if(e.candidates.length>1&&b.warn(`This response had ${e.candidates.length} candidates. Returning text from the first candidate only. Access response.candidates directly to use the other candidates.`),Mn(e.candidates[0]))throw new f(d.RESPONSE_ERROR,`Response error: ${$(e)}. Response body stored in error.response`,{response:e});return!0}else return!1}function I(e){return"type"in e&&e.type?e:e.text!==void 0?{...e,type:"text"}:e.inlineData!==void 0?{...e,type:"inlineData"}:e.functionCall!==void 0?{...e,type:"functionCall"}:e.functionResponse!==void 0?{...e,type:"functionResponse"}:e.fileData!==void 0?{...e,type:"fileData"}:e.executableCode!==void 0?{...e,type:"executableCode"}:e.codeExecutionResult!==void 0?{...e,type:"codeExecutionResult"}:e}function we(e,t=ut.IN_CLOUD){if(e.candidates?.[0]&&!e.candidates[0].hasOwnProperty("index")&&(e.candidates[0].index=0),e.candidates)for(let s of e.candidates)s.content?.parts&&(s.content.parts=s.content.parts.map(I));let n=yo(e);return n.inferenceSource=t,n}function yo(e){return e.text=()=>{if(ge(e))return On(e,t=>!("thought"in t&&t.thought));if(e.promptFeedback)throw new f(d.RESPONSE_ERROR,`Text not available. ${$(e)}`,{response:e});return""},e.thoughtSummary=()=>{if(ge(e)){let t=On(e,n=>!!("thought"in n&&n.thought));return t===""?void 0:t}else if(e.promptFeedback)throw new f(d.RESPONSE_ERROR,`Thought summary not available. ${$(e)}`,{response:e})},e.inlineDataParts=()=>{if(ge(e))return wo(e);if(e.promptFeedback)throw new f(d.RESPONSE_ERROR,`Data not available. ${$(e)}`,{response:e})},e.functionCalls=()=>{if(ge(e))return Pn(e);if(e.promptFeedback)throw new f(d.RESPONSE_ERROR,`Function call not available. ${$(e)}`,{response:e})},e}function On(e,t){let n=[];if(e.candidates?.[0].content?.parts)for(let s of e.candidates?.[0].content?.parts){let i=I(s);i.type==="text"&&t(i)&&n.push(i.text)}return n.length>0?n.join(""):""}function Pn(e){if(!e)return;let t=[];if(e.candidates?.[0].content?.parts)for(let n of e.candidates?.[0].content?.parts){let s=I(n);s.type==="functionCall"&&t.push(s.functionCall)}if(t.length>0)return t}function wo(e){let t=[];if(e.candidates?.[0].content?.parts)for(let n of e.candidates?.[0].content?.parts){let s=I(n);s.type==="inlineData"&&t.push(s)}if(t.length>0)return t}var Ao=[_.RECITATION,_.SAFETY,_.BLOCKLIST,_.PROHIBITED_CONTENT,_.SPII,_.MALFORMED_FUNCTION_CALL,_.IMAGE_SAFETY,_.IMAGE_PROHIBITED_CONTENT,_.IMAGE_OTHER,_.NO_IMAGE,_.IMAGE_RECITATION,_.LANGUAGE,_.UNEXPECTED_TOOL_CALL,_.TOO_MANY_TOOL_CALLS,_.MISSING_THOUGHT_SIGNATURE,_.MALFORMED_RESPONSE];function Mn(e){return!!e.finishReason&&Ao.some(t=>t===e.finishReason)}function $(e){let t="";if((!e.candidates||e.candidates.length===0)&&e.promptFeedback)t+="Response was blocked",e.promptFeedback?.blockReason&&(t+=` due to ${e.promptFeedback.blockReason}`),e.promptFeedback?.blockReasonMessage&&(t+=`: ${e.promptFeedback.blockReasonMessage}`);else if(e.candidates?.[0]){let n=e.candidates[0];Mn(n)&&(t+=`Candidate was blocked due to ${n.finishReason}`,n.finishMessage&&(t+=`: ${n.finishMessage}`))}return t}function _t(e){if(e!=null){if(typeof e=="string")return{role:"system",parts:[{type:"text",text:e}]};if(e.type==="text"||"text"in e&&typeof e.text=="string")return{role:"system",parts:[N(I(e))]};if(e.parts){let t=e.parts.map(n=>N(I(n)));return e.role?{...e,parts:t}:{role:"system",parts:t}}}}function Z(e){let t=[];if(typeof e=="string")t=[{type:"text",text:e}];else for(let n of e)typeof n=="string"?t.push({type:"text",text:n}):t.push(N(I(n)));return To(t)}function To(e){let t={role:"user",parts:[]},n=!1,s=!1;for(let i of e)i.type==="functionResponse"||"functionResponse"in i?s=!0:n=!0,t.parts.push(i);if(n&&s)throw new f(d.INVALID_CONTENT,"Within a single message, FunctionResponse cannot be mixed with other type of Part in the request for sending chat message.");if(!n&&!s)throw new f(d.INVALID_CONTENT,"No Content is provided for sending chat message.");return t}function ct(e){let t;if(e.contents){let n=e;t={...n,contents:n.contents.map(s=>({...s,parts:s.parts?s.parts.map(I):[]}))}}else t={contents:[Z(e)]};return e.systemInstruction&&(t.systemInstruction=_t(e.systemInstruction)),t}function So(e){return e.parts&&Array.isArray(e.parts)?{...e,parts:e.parts.map(yt)}:e}function yt(e){let t;if("type"in e){let{type:n,...s}=e;t=s}else t=e;return t.functionResponse&&(t={...t,functionResponse:So(t.functionResponse)}),t}function wt(e){return e.parts?{...e,parts:e.parts.map(yt)}:e}function xn(e){return e==null||typeof e=="string"?e:"parts"in e&&Array.isArray(e.parts)?wt(e):yt(e)}function Fn(e){let t={...e};return t.contents&&(t.contents=t.contents.map(wt)),t.systemInstruction&&(t.systemInstruction=xn(t.systemInstruction)),t}function Co(e){let t={...e};return t.contents&&(t.contents=t.contents.map(wt)),t.systemInstruction&&(t.systemInstruction=xn(t.systemInstruction)),t}function Un(e){if(e.safetySettings?.forEach(t=>{if(t.method)throw new f(d.UNSUPPORTED,"SafetySetting.method is not supported in the the Gemini Developer API. Please remove this property.")}),e.generationConfig?.topK){let t=Math.round(e.generationConfig.topK);t!==e.generationConfig.topK&&(b.warn("topK in GenerationConfig has been rounded to the nearest integer to match the format for requests to the Gemini Developer API."),e.generationConfig.topK=t)}return e}function At(e){return{candidates:e.candidates?Oo(e.candidates):void 0,promptFeedback:e.promptFeedback?Io(e.promptFeedback):void 0,usageMetadata:e.usageMetadata}}function Ro(e,t){return{generateContentRequest:{model:t,...e}}}function Oo(e){let t=[],n;return t&&e.forEach(s=>{let i;if(s.citationMetadata&&(i={citations:s.citationMetadata.citationSources}),s.safetyRatings&&(n=s.safetyRatings.map(r=>({...r,severity:r.severity??Ln.HARM_SEVERITY_UNSUPPORTED,probabilityScore:r.probabilityScore??0,severityScore:r.severityScore??0}))),s.content?.parts?.some(r=>"videoMetadata"in r&&r.videoMetadata))throw new f(d.UNSUPPORTED,"Part.videoMetadata is not supported in the Gemini Developer API. Please remove this property.");let o={index:s.index,content:s.content,finishReason:s.finishReason,finishMessage:s.finishMessage,safetyRatings:n,citationMetadata:i,groundingMetadata:s.groundingMetadata,urlContextMetadata:s.urlContextMetadata};t.push(o)}),t}function Io(e){let t=[];return(e.safetyRatings??[]).forEach(s=>{t.push({category:s.category,probability:s.probability,severity:s.severity??Ln.HARM_SEVERITY_UNSUPPORTED,probabilityScore:s.probabilityScore??0,severityScore:s.severityScore??0,blocked:s.blocked})}),{blockReason:e.blockReason,safetyRatings:t,blockReasonMessage:e.blockReasonMessage}}var In=/^data\: (.*)(?:\n\n|\r\r|\r\n\r\n)/;async function vo(e,t,n){let s=e.body.pipeThrough(new TextDecoderStream("utf8",{fatal:!0})),i=No(s),[o,r]=i.tee(),{response:a,firstValue:c}=await ko(r,t,n);return{stream:Lo(o,t,n),response:a,firstValue:c}}async function ko(e,t,n){let[s,i]=e.tee(),o=s.getReader(),{value:r}=await o.read();return{firstValue:r,response:Do(i,t,n)}}async function Do(e,t,n){let s=[],i=e.getReader();for(;;){let{done:o,value:r}=await i.read();if(o){let a=Po(s);return t.backend.backendType===L.GOOGLE_AI&&(a=At(a)),we(a,n)}s.push(r)}}async function*Lo(e,t,n){let s=e.getReader();for(;;){let{value:i,done:o}=await s.read();if(o)break;let r;t.backend.backendType===L.GOOGLE_AI?r=we(At(i),n):r=we(i,n);let a=r.candidates?.[0];!a?.content?.parts&&!a?.finishReason&&!a?.citationMetadata&&!a?.urlContextMetadata||(yield r)}}function No(e){let t=e.getReader();return new ReadableStream({start(s){let i="";return o();function o(){return t.read().then(({value:r,done:a})=>{if(a){if(i.trim()){s.error(new f(d.PARSE_FAILED,"Failed to parse stream"));return}s.close();return}i+=r;let c=i.match(In),l;for(;c;){try{l=JSON.parse(c[1])}catch{s.error(new f(d.PARSE_FAILED,`Error parsing JSON response: "${c[1]}`));return}s.enqueue(l),i=i.substring(c[0].length),c=i.match(In)}return o()})}}})}function Po(e){let n={promptFeedback:e[e.length-1]?.promptFeedback};for(let s of e)if(s.usageMetadata&&(n.usageMetadata={...n.usageMetadata,...s.usageMetadata}),s.candidates)for(let i of s.candidates){let o=i.index||0;n.candidates||(n.candidates=[]),n.candidates[o]||(n.candidates[o]={index:i.index}),n.candidates[o].citationMetadata=i.citationMetadata,n.candidates[o].finishReason=i.finishReason,n.candidates[o].finishMessage=i.finishMessage,n.candidates[o].safetyRatings=i.safetyRatings,n.candidates[o].groundingMetadata=i.groundingMetadata;let r=i.urlContextMetadata;if(typeof r=="object"&&r!==null&&Object.keys(r).length>0&&(n.candidates[o].urlContextMetadata=r),i.content){if(!i.content.parts)continue;n.candidates[o].content||(n.candidates[o].content={role:i.content.role||"user",parts:[]});for(let a of i.content.parts){if("text"in a&&a.text==="")continue;if(Object.keys(a).length===0)throw new f(d.INVALID_CONTENT,"Part should have at least one property, but there are none. This is likely caused by a malformed response from the backend.");let c=I({...a});Object.keys(c).length>0&&n.candidates[o].content.parts.push(c)}}}return n}var Mo=[d.FETCH_ERROR,d.ERROR,d.API_NOT_ENABLED];function pt(){return new f(d.API_NOT_ENABLED,"Local LanguageModel API not available in this environment.")}async function Hn(e,t,n,s,i){let o=async()=>({response:await s(),inferenceSource:ut.ON_DEVICE}),r=async()=>({response:await i(),inferenceSource:ut.IN_CLOUD}),a=async()=>n?n.isAvailable(e):!1;switch(t){case void 0:case O.ONLY_IN_CLOUD:return r();case O.ONLY_ON_DEVICE:{let c=n?await n.getOnDeviceStatus(e,{waitForDownload:!0}):"unavailable";switch(c){case"available":case"request-not-supported":return o();case"not-initialized":throw new f(d.DEVICE_MODEL_NOT_INITIALIZED,"The on-device model has not been downloaded. Call initializeDeviceModel() after a user interaction to start the download before making on-device requests.");case"unavailable":throw pt();case"download-in-progress":throw new f(d.ERROR,"On-device model download is still in progress.");default:{let l=c;throw new f(d.ERROR,`Unexpected on-device status: ${l}`)}}}case O.PREFER_ON_DEVICE:return await a()?o():r();case O.PREFER_IN_CLOUD:try{return await r()}catch(c){if(c instanceof f&&Mo.includes(c.code)&&await a())return o();throw c}default:throw new f(d.ERROR,`Unexpected inference mode: ${t}`)}}async function xo(e,t,n,s){return n=Fn(n),e.backend.backendType===L.GOOGLE_AI&&(n=Un(n)),bt({task:"streamGenerateContent",model:t,apiSettings:e,stream:!0,singleRequestOptions:s},JSON.stringify(n))}async function Bn(e,t,n,s,i){let o=await Hn(n,e.inferenceMode,s,()=>s.generateContentStream(n),()=>xo(e,t,n,i));return vo(o.response,e,o.inferenceSource)}async function Fo(e,t,n,s){return n=Fn(n),e.backend.backendType===L.GOOGLE_AI&&(n=Un(n)),bt({model:t,task:"generateContent",apiSettings:e,stream:!1,singleRequestOptions:s},JSON.stringify(n))}async function $n(e,t,n,s,i){let o=await Hn(n,e.inferenceMode,s,()=>s.generateContent(n),()=>Fo(e,t,n,i)),r=await Uo(o.response,e);return{response:we(r,o.inferenceSource)}}async function Uo(e,t){let n=await e.json();return t.backend.backendType===L.GOOGLE_AI?At(n):n}var vn="SILENT_ERROR",kn=10,mt=class{constructor(t,n,s){this.params=n,this.requestOptions=s,this._history=[],this._sendPromise=Promise.resolve(),this._apiSettings=t}async getHistory(){return await this._sendPromise,N(this._history).map(t=>({...t,parts:t.parts?t.parts.map(I):[]}))}async _sendMessage(t,n){let s={};await this._sendPromise;let i=[];return this._sendPromise=this._sendPromise.then(async()=>{let o,r=0,a=this.requestOptions?.maxSequentialFunctionCalls??kn;do{let c;if(o){r++;let h=await this._callFunctionsAsNeeded(o);c=Z(h)}else c=Z(t);let l=this._formatRequest(c,[...i]);i.push(c);let u=await this._callGenerateContent(l,n);if(u)if(s=u,o=this._getCallableFunctionCalls(u.response),u.response.candidates&&u.response.candidates.length>0){let h={parts:u.response.candidates?.[0].content.parts||[],role:u.response.candidates?.[0].content.role||"model"};i.push(N(h))}else{let h=$(u.response);h&&b.warn(`sendMessage() was unsuccessful. ${h}. Inspect response object for details.`)}else o=void 0}while(o&&r<a);o&&r>=a&&b.warn(`Automatic function calling exceeded the limit of ${a} function calls. Returning last model response.`)}),await this._sendPromise,this._history=this._history.concat(i),s}async _sendMessageStream(t,n){await this._sendPromise;let s=[],o=(async()=>{let r,a=0,c=this.requestOptions?.maxSequentialFunctionCalls??kn,l;do{let u;if(r){a++;let p=await this._callFunctionsAsNeeded(r);u=Z(p)}else u=Z(t);let h=this._formatRequest(u,[...s]);if(s.push(u),l=await this._callGenerateContentStream(h,n),r=this._getCallableFunctionCalls(l.firstValue),r&&l.firstValue&&l.firstValue.candidates&&l.firstValue.candidates.length>0){let p={...l.firstValue.candidates[0].content};p.role||(p.role="model"),s.push(p)}}while(r&&a<c);return r&&a>=c&&b.warn(`Automatic function calling exceeded the limit of ${c} function calls. Returning last model response.`),{stream:l.stream,response:l.response}})();return this._sendPromise=this._sendPromise.then(async()=>o).catch(r=>{throw new Error(vn)}).then(r=>r.response).then(r=>{if(r.candidates&&r.candidates.length>0){this._history=this._history.concat(s);let a={...r.candidates[0].content};a.role||(a.role="model"),this._history.push(N(a))}else{let a=$(r);a&&b.warn(`sendMessageStream() was unsuccessful. ${a}. Inspect response object for details.`)}}).catch(r=>{r.message!==vn&&r.name!=="AbortError"&&b.error(r)}),o}_getCallableFunctionCalls(t){let n=this.params?.tools?.find(i=>i.functionDeclarations);if(!n?.functionDeclarations)return;let s=Pn(t);if(s){for(let i of s)if(!n.functionDeclarations?.some(r=>r.name===i.name&&typeof r.functionReference=="function"))return;return s}}async _callFunctionsAsNeeded(t){let n=[],s=[],i=this.params?.tools?.find(o=>o.functionDeclarations);if(i&&i.functionDeclarations){for(let r of t){let a=i.functionDeclarations.find(c=>c.name===r.name);if(a?.functionReference){let c=Promise.resolve(a.functionReference(r.args)).catch(l=>{let u=new f(d.ERROR,`Error in user-defined function "${a.name}": ${l.message}`);throw u.stack=l.stack,u});n.push({name:r.name,id:r.id,results:c}),s.push(c)}}await Promise.all(s);let o=[];for(let{name:r,id:a,results:c}of n){let l={name:r,response:await c};a&&(l.id=a),o.push({type:"functionResponse",functionResponse:l})}return o}else throw new f(d.REQUEST_ERROR,'No function declarations were provided in "tools".')}};var Ho=["text","inlineData","functionCall","functionResponse","thought","thoughtSignature"],Bo={user:["text","inlineData","functionResponse"],function:["functionResponse"],model:["text","functionCall","thought","thoughtSignature"],system:["text"]},Dn={user:["model"],function:["model"],model:["user","function"],system:[]};function $o(e){let t=null;for(let n of e){let{role:s,parts:i}=n;if(!t&&s!=="user")throw new f(d.INVALID_CONTENT,`First Content should be with role 'user', got ${s}`);if(!Rn.includes(s))throw new f(d.INVALID_CONTENT,`Each item should include role field. Got ${s} but valid roles are: ${JSON.stringify(Rn)}`);if(!Array.isArray(i))throw new f(d.INVALID_CONTENT,"Content should have 'parts' property with an array of Parts");if(i.length===0)throw new f(d.INVALID_CONTENT,"Each Content should have at least one part");let o={text:0,inlineData:0,functionCall:0,functionResponse:0,thought:0,thoughtSignature:0,fileData:0,executableCode:0,codeExecutionResult:0};for(let a of i){if(a.type)o[a.type]+=1;else for(let c of["text","inlineData","functionCall","functionResponse","fileData","executableCode","codeExecutionResult"])c in a&&(o[c]+=1);"thought"in a&&a.thought&&(o.thought+=1),"thoughtSignature"in a&&a.thoughtSignature&&(o.thoughtSignature+=1)}let r=Bo[s];for(let a of Ho)if(!r.includes(a)&&o[a]>0)throw new f(d.INVALID_CONTENT,`Content with role '${s}' can't contain '${a}' part`);if(t&&!Dn[s].includes(t.role))throw new f(d.INVALID_CONTENT,`Content with role '${s}' can't follow '${t.role}'. Valid previous roles: ${JSON.stringify(Dn)}`);t=n}}var gt=class extends mt{constructor(t,n,s,i,o){super(t,i,o),this.model=n,this.chromeAdapter=s,this.params=i,this.requestOptions=o,i?.history&&($o(i.history),this._history=N(i.history)),this.params?.systemInstruction!=null&&(this.params={...this.params,systemInstruction:_t(this.params.systemInstruction)})}_formatRequest(t,n){return{safetySettings:this.params?.safetySettings,generationConfig:this.params?.generationConfig,tools:this.params?.tools,toolConfig:this.params?.toolConfig,systemInstruction:this.params?.systemInstruction,contents:[...this._history,...n,t]}}_callGenerateContent(t,n){return $n(this._apiSettings,this.model,t,this.chromeAdapter,{...this.requestOptions,...n})}_callGenerateContentStream(t,n){return Bn(this._apiSettings,this.model,t,this.chromeAdapter,{...this.requestOptions,...n})}async sendMessage(t,n){return this._sendMessage(t,n)}async sendMessageStream(t,n){return this._sendMessageStream(t,n)}};async function Go(e,t,n,s){n=Co(n);let i="";if(e.backend.backendType===L.GOOGLE_AI){let r=Ro(n,t);i=JSON.stringify(r)}else i=JSON.stringify(n);return(await bt({model:t,task:"countTokens",apiSettings:e,stream:!1,singleRequestOptions:s},i)).json()}async function Wo(e,t,n,s){if(e.inferenceMode===O.ONLY_ON_DEVICE)throw new f(d.UNSUPPORTED,"countTokens() is not supported for on-device models.");return Go(e,t,n,s)}var Et=class extends ft{constructor(t,n,s,i){super(t,n.model),this.chromeAdapter=i,this.generationConfig=n.generationConfig||{},Vo(this.generationConfig),this.safetySettings=n.safetySettings||[],this.tools=n.tools,this.toolConfig=n.toolConfig,this.systemInstruction=_t(n.systemInstruction),this.requestOptions=s||{},i&&(this._apiSettings.inferenceMode=i.mode)}async initializeDeviceModel(t){let n=this._apiSettings.inferenceMode;if(!n||n===O.ONLY_IN_CLOUD)return;if(!this.chromeAdapter){if(n===O.ONLY_ON_DEVICE)throw pt();return}if(await this.chromeAdapter.downloadIfAvailable(t)===F.UNAVAILABLE){let i=pt();if(n===O.ONLY_ON_DEVICE)throw i;b.debug(i.message)}await this.chromeAdapter.downloadPromise}async generateContent(t,n){let s=ct(t);return $n(this._apiSettings,this.model,{generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,...s},this.chromeAdapter,{...this.requestOptions,...n})}async generateContentStream(t,n){let s=ct(t),{stream:i,response:o}=await Bn(this._apiSettings,this.model,{generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,...s},this.chromeAdapter,{...this.requestOptions,...n});return{stream:i,response:o}}startChat(t){return new gt(this._apiSettings,this.model,this.chromeAdapter,{tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,generationConfig:this.generationConfig,safetySettings:this.safetySettings,...t},this.requestOptions)}async countTokens(t,n){let s=ct(t);return Wo(this._apiSettings,this.model,s,{...this.requestOptions,...n})}};function Vo(e){if(e.thinkingConfig?.thinkingBudget!=null&&e.thinkingConfig?.thinkingLevel)throw new f(d.UNSUPPORTED,"Cannot set both thinkingBudget and thinkingLevel in a config.");if(e.responseSchema!=null&&e.responseJsonSchema!=null)throw new f(d.UNSUPPORTED,"Cannot set both responseSchema and responseJsonSchema in a config.");if((e.responseSchema!=null||e.responseJsonSchema!=null)&&e.responseMimeType!=="application/json"&&e.responseMimeType!=="text/x.enum")throw new f(d.UNSUPPORTED,'responseMimeType must be set to "application/json" or "text/x.enum" if responseSchema or responseJsonSchema are set.')}var jo="audio-processor",kr=`
  class AudioProcessor extends AudioWorkletProcessor {
    constructor(options) {
      super();
      this.targetSampleRate = options.processorOptions.targetSampleRate;
      // 'sampleRate' is a global variable available inside the AudioWorkletGlobalScope,
      // representing the native sample rate of the AudioContext.
      this.inputSampleRate = sampleRate;
    }

    /**
     * This method is called by the browser's audio engine for each block of audio data.
     * Input is a single input, with a single channel (input[0][0]).
     */
    process(inputs) {
      const input = inputs[0];
      if (input && input.length > 0 && input[0].length > 0) {
        const pcmData = input[0]; // Float32Array of raw audio samples.
        
        // Simple linear interpolation for resampling.
        const resampled = new Float32Array(Math.round(pcmData.length * this.targetSampleRate / this.inputSampleRate));
        const ratio = pcmData.length / resampled.length;
        for (let i = 0; i < resampled.length; i++) {
          resampled[i] = pcmData[Math.floor(i * ratio)];
        }

        // Convert Float32 (-1, 1) samples to Int16 (-32768, 32767)
        const resampledInt16 = new Int16Array(resampled.length);
        for (let i = 0; i < resampled.length; i++) {
          const sample = Math.max(-1, Math.min(1, resampled[i]));
          if (sample < 0) {
            resampledInt16[i] = sample * 32768;
          } else {
            resampledInt16[i] = sample * 32767;
          }
        }
        
        this.port.postMessage(resampledInt16);
      }
      // Return true to keep the processor alive and processing the next audio block.
      return true;
    }
  }

  // Register the processor with a name that can be used to instantiate it from the main thread.
  registerProcessor('${jo}', AudioProcessor);
`;function Gn(e=ae(),t){e=ne(e);let n=K(e,W),s=t?.backend??new G,i=fo(s),o=n.getImmediate({identifier:i}),r=o.options;if(r){let a=t?.useLimitedUseAppCheckTokens,c=!!r.useLimitedUseAppCheckTokens;if(a!=null&&!!a!==c)throw new f(d.ALREADY_INITIALIZED,`getAI() has already been called for app "${e.name}" and this backend with useLimitedUseAppCheckTokens: ${c}. This option cannot be changed after the AI instance has been initialized. Pass the desired options to the first getAI() call for this app and backend, or omit useLimitedUseAppCheckTokens to reuse the existing instance.`);return o}return o.options={useLimitedUseAppCheckTokens:t?.useLimitedUseAppCheckTokens??!1},o}var zo=["mode","onDeviceParams","inCloudParams"];function Tt(e,t,n){let s=t,i;if(s.mode){for(let a of Object.keys(t))zo.includes(a)||b.warn(`When a hybrid inference mode is specified (mode is currently set to ${s.mode}), "${a}" cannot be configured at the top level. Configuration for in-cloud and on-device must be done separately in inCloudParams and onDeviceParams. Configuration values set outside of inCloudParams and onDeviceParams will be ignored.`);i=s.inCloudParams||{model:uo}}else i=t;if(!i.model)throw new f(d.NO_MODEL,"Must provide a model name. Example: getGenerativeModel({ model: 'my-model-name' })");let o=e.chromeAdapterFactory?.(s.mode,typeof window>"u"?void 0:window,s.onDeviceParams),r=new Et(e,i,n,o);return r._apiSettings.inferenceMode=s.mode,r}function qo(){M(new A(W,mo,"PUBLIC").setMultipleInstances(!0)),C(Sn,lt),C(Sn,lt,"esm2020")}qo();var Wn=ze(self.RM_CONFIG,"ai");self.RM_APPCHECK&&Tn(Wn,{provider:new fe(self.RM_APPCHECK),isTokenAutoRefreshEnabled:!0});var Vn=Gn(Wn,{backend:new G}),Ae="",Te=()=>self.RM_WAIT||25e3,Se=(e,t,n)=>{let s;return Promise.race([e,new Promise((i,o)=>s=setTimeout(()=>{n.abort(),o({code:"slow"})},t))]).finally(()=>clearTimeout(s))},jn=0,Ko=async(e,t)=>{for(let n of self.RM_WEB||[]){let s=new AbortController;try{let i=Tt(Vn,{model:n,systemInstruction:e.sysW||e.sys,tools:[{googleSearch:{}}],generationConfig:{maxOutputTokens:8192}}),o=await Se(i.generateContentStream({contents:e.contents},{signal:s.signal,timeout:12e4}),Te(),s),r="",a=o.stream[Symbol.asyncIterator]();for(;;){let l=await Se(a.next(),Te(),s);if(l.done)break;let u=l.value.text();u&&(r+=u,t(r))}if(!r)continue;let c=(await o.response).candidates?.[0]?.groundingMetadata;return e.out={src:(c?.groundingChunks||[]).map(l=>l.web).filter(Boolean).map(l=>({t:l.title||"\u0645\u0635\u062F\u0631",u:l.uri})),sug:c?.searchEntryPoint?.renderedContent||""},r}catch(i){let o=String(i?.message||"")+String(i?.code||"");if(/app-?check/i.test(o))throw i}}return jn=Date.now(),""};self.RM_ASK=async(e,t)=>{let{sys:n,contents:s}=e;if(e.web&&Date.now()-jn>36e5){let r=await Ko(e,t);if(r)return r;t("")}let i,o=[...new Set([Ae,...self.RM_MODELS].filter(Boolean))];for(let r of o){let a=new AbortController;try{let c=Tt(Vn,{model:r,systemInstruction:n,generationConfig:{maxOutputTokens:8192,thinkingConfig:{thinkingLevel:/lite/.test(r)?"HIGH":"LOW"}}}),l=await Se(c.generateContentStream({contents:s},{signal:a.signal,timeout:12e4}),Te(),a),u="",h=l.stream[Symbol.asyncIterator]();for(;;){let p=await Se(h.next(),Te(),a);if(p.done)break;let y=p.value.text();y&&(u+=y,t(u))}if(!u)throw{code:"empty"};return Ae=r,u}catch(c){i=c,Ae===r&&(Ae="");let l=c?.customErrorData?.status;if(l&&![404,429,500,502,503,504].includes(l)||String(c?.message||c?.code).includes("app-check")||String(c?.code).includes("appCheck"))throw c}}throw i};})();
/*! Bundled license information:

@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/util/dist/index.esm.js:
@firebase/logger/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm.js:
@firebase/ai/dist/esm/index.esm.js:
@firebase/ai/dist/esm/index.esm.js:
@firebase/ai/dist/esm/index.esm.js:
@firebase/ai/dist/esm/index.esm.js:
@firebase/ai/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/component/dist/esm/index.esm.js:
@firebase/app/dist/esm/index.esm.js:
@firebase/app/dist/esm/index.esm.js:
@firebase/app/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2026 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

firebase/app/dist/esm/index.esm.js:
@firebase/app-check/dist/esm/index.esm.js:
@firebase/app-check/dist/esm/index.esm.js:
@firebase/app-check/dist/esm/index.esm.js:
@firebase/app-check/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app-check/dist/esm/index.esm.js:
@firebase/app-check/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/ai/dist/esm/index.esm.js:
@firebase/ai/dist/esm/index.esm.js:
@firebase/ai/dist/esm/index.esm.js:
@firebase/ai/dist/esm/index.esm.js:
@firebase/ai/dist/esm/index.esm.js:
@firebase/ai/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/ai/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/ai/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/ai/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2026 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/ai/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2026 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
*/
