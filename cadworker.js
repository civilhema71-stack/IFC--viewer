(()=>{var Ml=Object.create;var Gi=Object.defineProperty;var Sl=Object.getOwnPropertyDescriptor;var Al=Object.getOwnPropertyNames;var Tl=Object.getPrototypeOf,wl=Object.prototype.hasOwnProperty;var bl=(i,t,e)=>t in i?Gi(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Cl=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var Pl=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Al(t))!wl.call(i,r)&&r!==e&&Gi(i,r,{get:()=>t[r],enumerable:!(n=Sl(t,r))||n.enumerable});return i};var Il=(i,t,e)=>(e=i!=null?Ml(Tl(i)):{},Pl(t||!i||!i.__esModule?Gi(e,"default",{value:i,enumerable:!0}):e,i));var Qt=(i,t,e)=>bl(i,typeof t!="symbol"?t+"":t,e);async function Rl(i={}){var t,e=i,n=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,a=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(a){let{createRequire:s}=await import("node:module");var l=s(self.location.href)}var d=[],h="./this.program",u=(s,o)=>{throw o},p=self.location.href,y="";function m(s){return e.locateFile?e.locateFile(s,y):y+s}var g,E;if(a){var M=l("node:fs");p.startsWith("file:")&&(y=l("node:path").dirname(l("node:url").fileURLToPath(p))+"/"),E=s=>{s=I(s)?new URL(s):s;var o=M.readFileSync(s);return o},g=async(s,o=!0)=>{s=I(s)?new URL(s):s;var c=M.readFileSync(s,o?void 0:"utf8");return c},process.argv.length>1&&(h=process.argv[1].replace(/\\/g,"/")),d=process.argv.slice(2),u=(s,o)=>{throw process.exitCode=s,o}}else if(n||r){try{y=new URL(".",p).href}catch{}r&&(E=s=>{var o=new XMLHttpRequest;return o.open("GET",s,!1),o.responseType="arraybuffer",o.send(null),new Uint8Array(o.response)}),g=async s=>{if(I(s))return new Promise((c,f)=>{var v=new XMLHttpRequest;v.open("GET",s,!0),v.responseType="arraybuffer",v.onload=()=>{if(v.status==200||v.status==0&&v.response){c(v.response);return}f(v.status)},v.onerror=f,v.send(null)});var o=await fetch(s,{credentials:"same-origin"});if(o.ok)return o.arrayBuffer();throw new Error(o.status+" : "+o.url)}}var A=console.log.bind(console),b=console.error.bind(console),R,T=!1,I=s=>s.startsWith("file://");class L{}class O extends L{}var k,D,et=!1;function st(){var s=jn.buffer;B=new Int8Array(s),Y=new Int16Array(s),At=new Uint8Array(s),ft=new Uint16Array(s),U=new Int32Array(s),q=new Uint32Array(s),H=new Float32Array(s),ot=new Float64Array(s),X=new BigInt64Array(s),zt=new BigUint64Array(s)}function _t(){if(e.preRun)for(typeof e.preRun=="function"&&(e.preRun=[e.preRun]);e.preRun.length;)ae(e.preRun.shift());Et(Ce)}function ht(){et=!0,!e.noFSInit&&!_.initialized&&_.init(),Yt.init(),Oe.__wasm_call_ctors(),_.ignorePermissions=!1}function yt(){if(e.postRun)for(typeof e.postRun=="function"&&(e.postRun=[e.postRun]);e.postRun.length;)_e(e.postRun.shift());Et(ct)}function P(s){e.onAbort?.(s),s=`Aborted(${s})`,b(s),T=!0,s+=". Build with -sASSERTIONS for more info.";var o=new WebAssembly.RuntimeError(s);throw D?.(o),o}var $;function ut(){return e.locateFile?m("libredwg-web.wasm"):new URL("libredwg-web.wasm",self.location.href).href}function J(s){if(s==$&&R)return new Uint8Array(R);if(E)return E(s);throw"both async and sync fetching of the wasm failed"}async function at(s){if(!R)try{var o=await g(s);return new Uint8Array(o)}catch{}return J(s)}async function it(s,o){try{var c=await at(s),f=await WebAssembly.instantiate(c,o);return f}catch(v){b(`failed to asynchronously prepare wasm: ${v}`),P(v)}}async function nt(s,o,c){if(!s&&!I(o)&&!a)try{var f=fetch(o,{credentials:"same-origin"}),v=await WebAssembly.instantiateStreaming(f,c);return v}catch(x){b(`wasm streaming compile failed: ${x}`),b("falling back to ArrayBuffer instantiation")}return it(o,c)}function j(){var s={env:as,wasi_snapshot_preview1:as};return s}async function Mt(){function s(x,S){return Oe=x.exports,Oe=xl(Oe),El(Oe),st(),Oe}function o(x){return s(x.instance)}var c=j();if(e.instantiateWasm)return new Promise((x,S)=>{e.instantiateWasm(c,(w,C)=>{x(s(w,C))})});$??($=ut());var f=await nt(R,$,c),v=o(f);return v}class V{constructor(o){Qt(this,"name","ExitStatus");this.message=`Program terminated with exit(${o})`,this.status=o}}var Y,U,X,B,H,ot,ft,q,zt,At,Et=s=>{for(;s.length>0;)s.shift()(e)},ct=[],_e=s=>ct.push(s),Ce=[],ae=s=>Ce.push(s),ln=!0;function cn(s,o,c="i8"){switch(c.endsWith("*")&&(c="*"),c){case"i1":B[s>>>0]=o;break;case"i8":B[s>>>0]=o;break;case"i16":Y[s>>>1>>>0]=o;break;case"i32":U[s>>>2>>>0]=o;break;case"i64":X[s>>>3>>>0]=BigInt(o);break;case"float":H[s>>>2>>>0]=o;break;case"double":ot[s>>>3>>>0]=o;break;case"*":q[s>>>2>>>0]=o;break;default:P(`invalid type for setValue: ${c}`)}}var dn=s=>ns(s),hn=()=>rs();class un{constructor(o){this.excPtr=o,this.ptr=o-24}set_type(o){q[this.ptr+4>>>2>>>0]=o}get_type(){return q[this.ptr+4>>>2>>>0]}set_destructor(o){q[this.ptr+8>>>2>>>0]=o}get_destructor(){return q[this.ptr+8>>>2>>>0]}set_caught(o){o=o?1:0,B[this.ptr+12>>>0]=o}get_caught(){return B[this.ptr+12>>>0]!=0}set_rethrown(o){o=o?1:0,B[this.ptr+13>>>0]=o}get_rethrown(){return B[this.ptr+13>>>0]!=0}init(o,c){this.set_adjusted_ptr(0),this.set_type(o),this.set_destructor(c)}set_adjusted_ptr(o){q[this.ptr+16>>>2>>>0]=o}get_adjusted_ptr(){return q[this.ptr+16>>>2>>>0]}}var fn=0,pn=9007199254740992,Ve=-9007199254740992,Pe=s=>s<Ve||s>pn?NaN:Number(s);function _n(s,o,c){s>>>=0,o>>>=0,c>>>=0;var f=new un(s);f.init(o,c),fn++,P()}var me=()=>{var s=U[+vt.varargs>>>2>>>0];return vt.varargs+=4,s},ne=me,gt={isAbs:s=>s.charAt(0)==="/",splitPath:s=>{var o=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return o.exec(s).slice(1)},normalizeArray:(s,o)=>{for(var c=0,f=s.length-1;f>=0;f--){var v=s[f];v==="."?s.splice(f,1):v===".."?(s.splice(f,1),c++):c&&(s.splice(f,1),c--)}if(o)for(;c;c--)s.unshift("..");return s},normalize:s=>{var o=gt.isAbs(s),c=s.slice(-1)==="/";return s=gt.normalizeArray(s.split("/").filter(f=>!!f),!o).join("/"),!s&&!o&&(s="."),s&&c&&(s+="/"),(o?"/":"")+s},dirname:s=>{var o=gt.splitPath(s),c=o[0],f=o[1];return!c&&!f?".":(f&&(f=f.slice(0,-1)),c+f)},basename:s=>s&&s.match(/([^\/]+|\/)\/*$/)[1],join:(...s)=>gt.normalize(s.join("/")),join2:(s,o)=>gt.normalize(s+"/"+o)},He=()=>{if(a){var s=l("node:crypto");return o=>s.randomFillSync(o)}return o=>(crypto.getRandomValues(o),0)},ge=s=>(ge=He())(s),Zt={resolve:(...s)=>{for(var o="",c=!1,f=s.length-1;f>=-1&&!c;f--){var v=f>=0?s[f]:_.cwd();if(typeof v!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!v)return"";o=v+"/"+o,c=gt.isAbs(v)}return o=gt.normalizeArray(o.split("/").filter(x=>!!x),!c).join("/"),(c?"/":"")+o||"."},relative:(s,o)=>{s=Zt.resolve(s).slice(1),o=Zt.resolve(o).slice(1);function c(N){for(var G=0;G<N.length&&N[G]==="";G++);for(var Q=N.length-1;Q>=0&&N[Q]==="";Q--);return G>Q?[]:N.slice(G,Q-G+1)}for(var f=c(s.split("/")),v=c(o.split("/")),x=Math.min(f.length,v.length),S=x,w=0;w<x;w++)if(f[w]!==v[w]){S=w;break}for(var C=[],w=S;w<f.length;w++)C.push("..");return C=C.concat(v.slice(S)),C.join("/")}},Ie=globalThis.TextDecoder&&new TextDecoder,Re=(s,o,c,f)=>{var v=o+c;if(f)return v;for(;s[o]&&!(o>=v);)++o;return o},Jt=(s,o=0,c,f)=>{o>>>=0;var v=Re(s,o,c,f);if(v-o>16&&s.buffer&&Ie)return Ie.decode(s.subarray(o,v));for(var x="";o<v;){var S=s[o++];if(!(S&128)){x+=String.fromCharCode(S);continue}var w=s[o++]&63;if((S&224)==192){x+=String.fromCharCode((S&31)<<6|w);continue}var C=s[o++]&63;if((S&240)==224?S=(S&15)<<12|w<<6|C:S=(S&7)<<18|w<<12|C<<6|s[o++]&63,S<65536)x+=String.fromCharCode(S);else{var N=S-65536;x+=String.fromCharCode(55296|N>>10,56320|N&1023)}}return x},ye=[],ie=s=>{for(var o=0,c=0;c<s.length;++c){var f=s.charCodeAt(c);f<=127?o++:f<=2047?o+=2:f>=55296&&f<=57343?(o+=4,++c):o+=3}return o},Le=(s,o,c,f)=>{if(c>>>=0,!(f>0))return 0;for(var v=c,x=c+f-1,S=0;S<s.length;++S){var w=s.codePointAt(S);if(w<=127){if(c>=x)break;o[c++>>>0]=w}else if(w<=2047){if(c+1>=x)break;o[c++>>>0]=192|w>>6,o[c++>>>0]=128|w&63}else if(w<=65535){if(c+2>=x)break;o[c++>>>0]=224|w>>12,o[c++>>>0]=128|w>>6&63,o[c++>>>0]=128|w&63}else{if(c+3>=x)break;o[c++>>>0]=240|w>>18,o[c++>>>0]=128|w>>12&63,o[c++>>>0]=128|w>>6&63,o[c++>>>0]=128|w&63,S++}}return o[c>>>0]=0,c-v},ve=(s,o,c)=>{var f=c>0?c:ie(s)+1,v=new Array(f),x=Le(s,v,0,v.length);return o&&(v.length=x),v},Xe=()=>{if(!ye.length){var s=null;if(a){var o=256,c=Buffer.alloc(o),f=0,v=process.stdin.fd;try{f=M.readSync(v,c,0,o)}catch(x){if(x.toString().includes("EOF"))f=0;else throw x}f>0&&(s=c.slice(0,f).toString("utf-8"))}else globalThis.window?.prompt&&(s=window.prompt("Input: "),s!==null&&(s+=`
`));if(!s)return null;ye=ve(s,!0)}return ye.shift()},Yt={ttys:[],init(){},shutdown(){},register(s,o){Yt.ttys[s]={input:[],output:[],ops:o},_.registerDevice(s,Yt.stream_ops)},stream_ops:{open(s){var o=Yt.ttys[s.node.rdev];if(!o)throw new _.ErrnoError(43);s.tty=o,s.seekable=!1},close(s){s.tty.ops.fsync(s.tty)},fsync(s){s.tty.ops.fsync(s.tty)},read(s,o,c,f,v){if(!s.tty||!s.tty.ops.get_char)throw new _.ErrnoError(60);for(var x=0,S=0;S<f;S++){var w;try{w=s.tty.ops.get_char(s.tty)}catch{throw new _.ErrnoError(29)}if(w===void 0&&x===0)throw new _.ErrnoError(6);if(w==null)break;x++,o[c+S]=w}return x&&(s.node.atime=Date.now()),x},write(s,o,c,f,v){if(!s.tty||!s.tty.ops.put_char)throw new _.ErrnoError(60);try{for(var x=0;x<f;x++)s.tty.ops.put_char(s.tty,o[c+x])}catch{throw new _.ErrnoError(29)}return f&&(s.node.mtime=s.node.ctime=Date.now()),x}},default_tty_ops:{get_char(s){return Xe()},put_char(s,o){o===null||o===10?(A(Jt(s.output)),s.output=[]):o!=0&&s.output.push(o)},fsync(s){s.output?.length>0&&(A(Jt(s.output)),s.output=[])},ioctl_tcgets(s){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(s,o,c){return 0},ioctl_tiocgwinsz(s){return[24,80]}},default_tty1_ops:{put_char(s,o){o===null||o===10?(b(Jt(s.output)),s.output=[]):o!=0&&s.output.push(o)},fsync(s){s.output?.length>0&&(b(Jt(s.output)),s.output=[])}}},De=s=>{P()},tt={ops_table:null,mount(s){return tt.createNode(null,"/",16895,0)},createNode(s,o,c,f){if(_.isBlkdev(c)||_.isFIFO(c))throw new _.ErrnoError(63);tt.ops_table||(tt.ops_table={dir:{node:{getattr:tt.node_ops.getattr,setattr:tt.node_ops.setattr,lookup:tt.node_ops.lookup,mknod:tt.node_ops.mknod,rename:tt.node_ops.rename,unlink:tt.node_ops.unlink,rmdir:tt.node_ops.rmdir,readdir:tt.node_ops.readdir,symlink:tt.node_ops.symlink},stream:{llseek:tt.stream_ops.llseek}},file:{node:{getattr:tt.node_ops.getattr,setattr:tt.node_ops.setattr},stream:{llseek:tt.stream_ops.llseek,read:tt.stream_ops.read,write:tt.stream_ops.write,mmap:tt.stream_ops.mmap,msync:tt.stream_ops.msync}},link:{node:{getattr:tt.node_ops.getattr,setattr:tt.node_ops.setattr,readlink:tt.node_ops.readlink},stream:{}},chrdev:{node:{getattr:tt.node_ops.getattr,setattr:tt.node_ops.setattr},stream:_.chrdev_stream_ops}});var v=_.createNode(s,o,c,f);return _.isDir(v.mode)?(v.node_ops=tt.ops_table.dir.node,v.stream_ops=tt.ops_table.dir.stream,v.contents={}):_.isFile(v.mode)?(v.node_ops=tt.ops_table.file.node,v.stream_ops=tt.ops_table.file.stream,v.usedBytes=0,v.contents=tt.emptyFileContents??(tt.emptyFileContents=new Uint8Array(0))):_.isLink(v.mode)?(v.node_ops=tt.ops_table.link.node,v.stream_ops=tt.ops_table.link.stream):_.isChrdev(v.mode)&&(v.node_ops=tt.ops_table.chrdev.node,v.stream_ops=tt.ops_table.chrdev.stream),v.atime=v.mtime=v.ctime=Date.now(),s&&(s.contents[o]=v,s.atime=s.mtime=s.ctime=v.atime),v},getFileDataAsTypedArray(s){return s.contents.subarray(0,s.usedBytes)},expandFileStorage(s,o){var c=s.contents.length;if(!(c>=o)){var f=1024*1024;o=Math.max(o,c*(c<f?2:1.125)>>>0),c&&(o=Math.max(o,256));var v=tt.getFileDataAsTypedArray(s);s.contents=new Uint8Array(o),s.contents.set(v)}},resizeFileStorage(s,o){if(s.usedBytes!=o){var c=s.contents;s.contents=new Uint8Array(o),s.contents.set(c.subarray(0,Math.min(o,s.usedBytes))),s.usedBytes=o}},node_ops:{getattr(s){var o={};return o.dev=_.isChrdev(s.mode)?s.id:1,o.ino=s.id,o.mode=s.mode,o.nlink=1,o.uid=0,o.gid=0,o.rdev=s.rdev,_.isDir(s.mode)?o.size=4096:_.isFile(s.mode)?o.size=s.usedBytes:_.isLink(s.mode)?o.size=s.link.length:o.size=0,o.atime=new Date(s.atime),o.mtime=new Date(s.mtime),o.ctime=new Date(s.ctime),o.blksize=4096,o.blocks=Math.ceil(o.size/o.blksize),o},setattr(s,o){for(let c of["mode","atime","mtime","ctime"])o[c]!=null&&(s[c]=o[c]);o.size!==void 0&&tt.resizeFileStorage(s,o.size)},lookup(s,o){throw tt.doesNotExistError||(tt.doesNotExistError=new _.ErrnoError(44),tt.doesNotExistError.stack="<generic error, no stack>"),tt.doesNotExistError},mknod(s,o,c,f){return tt.createNode(s,o,c,f)},rename(s,o,c){var f;try{f=_.lookupNode(o,c)}catch{}if(f){if(_.isDir(s.mode))for(var v in f.contents)throw new _.ErrnoError(55);_.hashRemoveNode(f)}delete s.parent.contents[s.name],o.contents[c]=s,s.name=c,o.ctime=o.mtime=s.parent.ctime=s.parent.mtime=Date.now()},unlink(s,o){delete s.contents[o],s.ctime=s.mtime=Date.now()},rmdir(s,o){var c=_.lookupNode(s,o);for(var f in c.contents)throw new _.ErrnoError(55);delete s.contents[o],s.ctime=s.mtime=Date.now()},readdir(s){return[".","..",...Object.keys(s.contents)]},symlink(s,o,c){var f=tt.createNode(s,o,41471,0);return f.link=c,f},readlink(s){if(!_.isLink(s.mode))throw new _.ErrnoError(28);return s.link}},stream_ops:{read(s,o,c,f,v){var x=s.node.contents;if(v>=s.node.usedBytes)return 0;var S=Math.min(s.node.usedBytes-v,f);return o.set(x.subarray(v,v+S),c),S},write(s,o,c,f,v,x){if(o.buffer===B.buffer&&(x=!1),!f)return 0;var S=s.node;return S.mtime=S.ctime=Date.now(),x?(S.contents=o.subarray(c,c+f),S.usedBytes=f):S.usedBytes===0&&v===0?(S.contents=o.slice(c,c+f),S.usedBytes=f):(tt.expandFileStorage(S,v+f),S.contents.set(o.subarray(c,c+f),v),S.usedBytes=Math.max(S.usedBytes,v+f)),f},llseek(s,o,c){var f=o;if(c===1?f+=s.position:c===2&&_.isFile(s.node.mode)&&(f+=s.node.usedBytes),f<0)throw new _.ErrnoError(28);return f},mmap(s,o,c,f,v){if(!_.isFile(s.node.mode))throw new _.ErrnoError(43);var x,S,w=s.node.contents;if(!(v&2)&&w.buffer===B.buffer)S=!1,x=w.byteOffset;else{if(S=!0,x=De(o),!x)throw new _.ErrnoError(48);w&&((c>0||c+o<w.length)&&(w.subarray?w=w.subarray(c,c+o):w=Array.prototype.slice.call(w,c,c+o)),B.set(w,x>>>0))}return{ptr:x,allocated:S}},msync(s,o,c,f,v){return tt.stream_ops.write(s,o,0,f,c,!1),0}}},$e=s=>{if(typeof s!="string")return s;var o={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},c=o[s];if(typeof c>"u")throw new Error(`Unknown file open mode: ${s}`);return c},Ne=s=>(typeof s=="string"&&(s=ve(s,!0)),s.subarray||(s=new Uint8Array(s)),s),Ee=(s,o)=>{var c=0;return s&&(c|=365),o&&(c|=146),c},qe=async s=>{var o=await g(s);return new Uint8Array(o)},Ke=(...s)=>_.createDataFile(...s),Fn=s=>s,re=0,xe=null,Mi=s=>{if(re--,e.monitorRunDependencies?.(re),re==0&&xe){var o=xe;xe=null,o()}},Si=s=>{re++,e.monitorRunDependencies?.(re)},Bn=[],Ai=async(s,o)=>{typeof Browser<"u"&&Browser.init();for(var c of Bn)if(c.canHandle(o))return c.handle(s,o);return s},mn=async(s,o,c,f,v,x,S,w)=>{var C=o?Zt.resolve(gt.join2(s,o)):s,N=Fn(`cp ${C}`);Si(N);try{var G=c;typeof c=="string"&&(G=await qe(c)),G=await Ai(G,C),w?.(),x||Ke(s,o,G,f,v,S)}finally{Mi(N)}},gn=(s,o,c,f,v,x,S,w,C,N)=>{mn(s,o,c,f,v,w,C,N).then(x).catch(S)},_={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,filesystems:null,syncFSRequests:0,ErrnoError:class{constructor(s){Qt(this,"name","ErrnoError");this.errno=s}},FSStream:class{constructor(){Qt(this,"shared",{})}get object(){return this.node}set object(s){this.node=s}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(s){this.shared.flags=s}get position(){return this.shared.position}set position(s){this.shared.position=s}},FSNode:class{constructor(s,o,c,f){Qt(this,"node_ops",{});Qt(this,"stream_ops",{});Qt(this,"readMode",365);Qt(this,"writeMode",146);Qt(this,"mounted",null);s||(s=this),this.parent=s,this.mount=s.mount,this.id=_.nextInode++,this.name=o,this.mode=c,this.rdev=f,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(s){s?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(s){s?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return _.isDir(this.mode)}get isDevice(){return _.isChrdev(this.mode)}},lookupPath(s,o={}){if(!s)throw new _.ErrnoError(44);o.follow_mount??(o.follow_mount=!0),gt.isAbs(s)||(s=_.cwd()+"/"+s);t:for(var c=0;c<40;c++){for(var f=s.split("/").filter(N=>!!N),v=_.root,x="/",S=0;S<f.length;S++){var w=S===f.length-1;if(w&&o.parent)break;if(f[S]!=="."){if(f[S]===".."){if(x=gt.dirname(x),_.isRoot(v)){s=x+"/"+f.slice(S+1).join("/"),c--;continue t}else v=v.parent;continue}x=gt.join2(x,f[S]);try{v=_.lookupNode(v,f[S])}catch(N){if(N?.errno===44&&w&&o.noent_okay)return{path:x};throw N}if(_.isMountpoint(v)&&(!w||o.follow_mount)&&(v=v.mounted.root),_.isLink(v.mode)&&(!w||o.follow)){if(!v.node_ops.readlink)throw new _.ErrnoError(52);var C=v.node_ops.readlink(v);gt.isAbs(C)||(C=gt.dirname(x)+"/"+C),s=C+"/"+f.slice(S+1).join("/");continue t}}}return{path:x,node:v}}throw new _.ErrnoError(32)},getPath(s){for(var o;;){if(_.isRoot(s)){var c=s.mount.mountpoint;return o?c[c.length-1]!=="/"?`${c}/${o}`:c+o:c}o=o?`${s.name}/${o}`:s.name,s=s.parent}},hashName(s,o){for(var c=0,f=0;f<o.length;f++)c=(c<<5)-c+o.charCodeAt(f)|0;return(s+c>>>0)%_.nameTable.length},hashAddNode(s){var o=_.hashName(s.parent.id,s.name);s.name_next=_.nameTable[o],_.nameTable[o]=s},hashRemoveNode(s){var o=_.hashName(s.parent.id,s.name);if(_.nameTable[o]===s)_.nameTable[o]=s.name_next;else for(var c=_.nameTable[o];c;){if(c.name_next===s){c.name_next=s.name_next;break}c=c.name_next}},lookupNode(s,o){var c=_.mayLookup(s);if(c)throw new _.ErrnoError(c);for(var f=_.hashName(s.id,o),v=_.nameTable[f];v;v=v.name_next){var x=v.name;if(v.parent.id===s.id&&x===o)return v}return _.lookup(s,o)},createNode(s,o,c,f){var v=new _.FSNode(s,o,c,f);return _.hashAddNode(v),v},destroyNode(s){_.hashRemoveNode(s)},isRoot(s){return s===s.parent},isMountpoint(s){return!!s.mounted},isFile(s){return(s&61440)===32768},isDir(s){return(s&61440)===16384},isLink(s){return(s&61440)===40960},isChrdev(s){return(s&61440)===8192},isBlkdev(s){return(s&61440)===24576},isFIFO(s){return(s&61440)===4096},isSocket(s){return(s&49152)===49152},flagsToPermissionString(s){var o=["r","w","rw"][s&3];return s&512&&(o+="w"),o},nodePermissions(s,o){return _.ignorePermissions?0:o.includes("r")&&!(s.mode&292)||o.includes("w")&&!(s.mode&146)||o.includes("x")&&!(s.mode&73)?2:0},mayLookup(s){if(!_.isDir(s.mode))return 54;var o=_.nodePermissions(s,"x");return o||(s.node_ops.lookup?0:2)},mayCreate(s,o){if(!_.isDir(s.mode))return 54;try{var c=_.lookupNode(s,o);return 20}catch{}return _.nodePermissions(s,"wx")},mayDelete(s,o,c){var f;try{f=_.lookupNode(s,o)}catch(x){return x.errno}var v=_.nodePermissions(s,"wx");if(v)return v;if(c){if(!_.isDir(f.mode))return 54;if(_.isRoot(f)||_.getPath(f)===_.cwd())return 10}else if(_.isDir(f.mode))return 31;return 0},mayOpen(s,o){if(!s)return 44;if(_.isLink(s.mode))return 32;var c=_.flagsToPermissionString(o);return _.isDir(s.mode)&&(c!=="r"||o&576)?31:_.nodePermissions(s,c)},checkOpExists(s,o){if(!s)throw new _.ErrnoError(o);return s},MAX_OPEN_FDS:4096,nextfd(){for(var s=0;s<=_.MAX_OPEN_FDS;s++)if(!_.streams[s])return s;throw new _.ErrnoError(33)},getStreamChecked(s){var o=_.getStream(s);if(!o)throw new _.ErrnoError(8);return o},getStream:s=>_.streams[s],createStream(s,o=-1){return s=Object.assign(new _.FSStream,s),o==-1&&(o=_.nextfd()),s.fd=o,_.streams[o]=s,s},closeStream(s){_.streams[s]=null},dupStream(s,o=-1){var c=_.createStream(s,o);return c.stream_ops?.dup?.(c),c},doSetAttr(s,o,c){var f=s?.stream_ops.setattr,v=f?s:o;f??(f=o.node_ops.setattr),_.checkOpExists(f,63);try{f(v,c)}catch(x){throw x instanceof RangeError?new _.ErrnoError(22):x}},chrdev_stream_ops:{open(s){var o=_.getDevice(s.node.rdev);s.stream_ops=o.stream_ops,s.stream_ops.open?.(s)},llseek(){throw new _.ErrnoError(70)}},major:s=>s>>8,minor:s=>s&255,makedev:(s,o)=>s<<8|o,registerDevice(s,o){_.devices[s]={stream_ops:o}},getDevice:s=>_.devices[s],getMounts(s){for(var o=[],c=[s];c.length;){var f=c.pop();o.push(f),c.push(...f.mounts)}return o},syncfs(s,o){typeof s=="function"&&(o=s,s=!1),_.syncFSRequests++,_.syncFSRequests>1&&b(`warning: ${_.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var c=_.getMounts(_.root.mount),f=0;function v(w){return _.syncFSRequests--,o(w)}function x(w){if(w)return x.errored?void 0:(x.errored=!0,v(w));++f>=c.length&&v(null)}for(var S of c)S.type.syncfs?S.type.syncfs(S,s,x):x(null)},mount(s,o,c){var f=c==="/",v=!c,x;if(f&&_.root)throw new _.ErrnoError(10);if(!f&&!v){var S=_.lookupPath(c,{follow_mount:!1});if(c=S.path,x=S.node,_.isMountpoint(x))throw new _.ErrnoError(10);if(!_.isDir(x.mode))throw new _.ErrnoError(54)}var w={type:s,opts:o,mountpoint:c,mounts:[]},C=s.mount(w);return C.mount=w,w.root=C,f?_.root=C:x&&(x.mounted=w,x.mount&&x.mount.mounts.push(w)),C},unmount(s){var o=_.lookupPath(s,{follow_mount:!1});if(!_.isMountpoint(o.node))throw new _.ErrnoError(28);var c=o.node,f=c.mounted,v=_.getMounts(f);for(var[x,S]of Object.entries(_.nameTable))for(;S;){var w=S.name_next;v.includes(S.mount)&&_.destroyNode(S),S=w}c.mounted=null;var C=c.mount.mounts.indexOf(f);c.mount.mounts.splice(C,1)},lookup(s,o){return s.node_ops.lookup(s,o)},mknod(s,o,c){var f=_.lookupPath(s,{parent:!0}),v=f.node,x=gt.basename(s);if(!x)throw new _.ErrnoError(28);if(x==="."||x==="..")throw new _.ErrnoError(20);var S=_.mayCreate(v,x);if(S)throw new _.ErrnoError(S);if(!v.node_ops.mknod)throw new _.ErrnoError(63);return v.node_ops.mknod(v,x,o,c)},statfs(s){return _.statfsNode(_.lookupPath(s,{follow:!0}).node)},statfsStream(s){return _.statfsNode(s.node)},statfsNode(s){var o={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:_.nextInode,ffree:_.nextInode-1,fsid:42,flags:2,namelen:255};return s.node_ops.statfs&&Object.assign(o,s.node_ops.statfs(s.mount.opts.root)),o},create(s,o=438){return o&=4095,o|=32768,_.mknod(s,o,0)},mkdir(s,o=511){return o&=1023,o|=16384,_.mknod(s,o,0)},mkdirTree(s,o){var c=s.split("/"),f="";for(var v of c)if(v){(f||gt.isAbs(s))&&(f+="/"),f+=v;try{_.mkdir(f,o)}catch(x){if(x.errno!=20)throw x}}},mkdev(s,o,c){return typeof c>"u"&&(c=o,o=438),o|=8192,_.mknod(s,o,c)},symlink(s,o){if(!Zt.resolve(s))throw new _.ErrnoError(44);var c=_.lookupPath(o,{parent:!0}),f=c.node;if(!f)throw new _.ErrnoError(44);var v=gt.basename(o),x=_.mayCreate(f,v);if(x)throw new _.ErrnoError(x);if(!f.node_ops.symlink)throw new _.ErrnoError(63);return f.node_ops.symlink(f,v,s)},rename(s,o){var c=gt.dirname(s),f=gt.dirname(o),v=gt.basename(s),x=gt.basename(o),S,w,C;if(S=_.lookupPath(s,{parent:!0}),w=S.node,S=_.lookupPath(o,{parent:!0}),C=S.node,!w||!C)throw new _.ErrnoError(44);if(w.mount!==C.mount)throw new _.ErrnoError(75);var N=_.lookupNode(w,v),G=Zt.relative(s,f);if(G.charAt(0)!==".")throw new _.ErrnoError(28);if(G=Zt.relative(o,c),G.charAt(0)!==".")throw new _.ErrnoError(55);var Q;try{Q=_.lookupNode(C,x)}catch{}if(N!==Q){var Z=_.isDir(N.mode),W=_.mayDelete(w,v,Z);if(W)throw new _.ErrnoError(W);if(W=Q?_.mayDelete(C,x,Z):_.mayCreate(C,x),W)throw new _.ErrnoError(W);if(!w.node_ops.rename)throw new _.ErrnoError(63);if(_.isMountpoint(N)||Q&&_.isMountpoint(Q))throw new _.ErrnoError(10);if(C!==w&&(W=_.nodePermissions(w,"w"),W))throw new _.ErrnoError(W);_.hashRemoveNode(N);try{w.node_ops.rename(N,C,x),N.parent=C}catch(rt){throw rt}finally{_.hashAddNode(N)}}},rmdir(s){var o=_.lookupPath(s,{parent:!0}),c=o.node,f=gt.basename(s),v=_.lookupNode(c,f),x=_.mayDelete(c,f,!0);if(x)throw new _.ErrnoError(x);if(!c.node_ops.rmdir)throw new _.ErrnoError(63);if(_.isMountpoint(v))throw new _.ErrnoError(10);c.node_ops.rmdir(c,f),_.destroyNode(v)},readdir(s){var o=_.lookupPath(s,{follow:!0}),c=o.node,f=_.checkOpExists(c.node_ops.readdir,54);return f(c)},unlink(s){var o=_.lookupPath(s,{parent:!0}),c=o.node;if(!c)throw new _.ErrnoError(44);var f=gt.basename(s),v=_.lookupNode(c,f),x=_.mayDelete(c,f,!1);if(x)throw new _.ErrnoError(x);if(!c.node_ops.unlink)throw new _.ErrnoError(63);if(_.isMountpoint(v))throw new _.ErrnoError(10);c.node_ops.unlink(c,f),_.destroyNode(v)},readlink(s){var o=_.lookupPath(s),c=o.node;if(!c)throw new _.ErrnoError(44);if(!c.node_ops.readlink)throw new _.ErrnoError(28);return c.node_ops.readlink(c)},stat(s,o){var c=_.lookupPath(s,{follow:!o}),f=c.node,v=_.checkOpExists(f.node_ops.getattr,63);return v(f)},fstat(s){var o=_.getStreamChecked(s),c=o.node,f=o.stream_ops.getattr,v=f?o:c;return f??(f=c.node_ops.getattr),_.checkOpExists(f,63),f(v)},lstat(s){return _.stat(s,!0)},doChmod(s,o,c,f){_.doSetAttr(s,o,{mode:c&4095|o.mode&-4096,ctime:Date.now(),dontFollow:f})},chmod(s,o,c){var f;if(typeof s=="string"){var v=_.lookupPath(s,{follow:!c});f=v.node}else f=s;_.doChmod(null,f,o,c)},lchmod(s,o){_.chmod(s,o,!0)},fchmod(s,o){var c=_.getStreamChecked(s);_.doChmod(c,c.node,o,!1)},doChown(s,o,c){_.doSetAttr(s,o,{timestamp:Date.now(),dontFollow:c})},chown(s,o,c,f){var v;if(typeof s=="string"){var x=_.lookupPath(s,{follow:!f});v=x.node}else v=s;_.doChown(null,v,f)},lchown(s,o,c){_.chown(s,o,c,!0)},fchown(s,o,c){var f=_.getStreamChecked(s);_.doChown(f,f.node,!1)},doTruncate(s,o,c){if(_.isDir(o.mode))throw new _.ErrnoError(31);if(!_.isFile(o.mode))throw new _.ErrnoError(28);var f=_.nodePermissions(o,"w");if(f)throw new _.ErrnoError(f);_.doSetAttr(s,o,{size:c,timestamp:Date.now()})},truncate(s,o){if(o<0)throw new _.ErrnoError(28);var c;if(typeof s=="string"){var f=_.lookupPath(s,{follow:!0});c=f.node}else c=s;_.doTruncate(null,c,o)},ftruncate(s,o){var c=_.getStreamChecked(s);if(o<0||(c.flags&2097155)===0)throw new _.ErrnoError(28);_.doTruncate(c,c.node,o)},utime(s,o,c){var f=_.lookupPath(s,{follow:!0}),v=f.node,x=_.checkOpExists(v.node_ops.setattr,63);x(v,{atime:o,mtime:c})},open(s,o,c=438){if(s==="")throw new _.ErrnoError(44);o=$e(o),o&64?c=c&4095|32768:c=0;var f,v;if(typeof s=="object")f=s;else{v=s.endsWith("/");var x=_.lookupPath(s,{follow:!(o&131072),noent_okay:!0});f=x.node,s=x.path}var S=!1;if(o&64)if(f){if(o&128)throw new _.ErrnoError(20)}else{if(v)throw new _.ErrnoError(31);f=_.mknod(s,c|511,0),S=!0}if(!f)throw new _.ErrnoError(44);if(_.isChrdev(f.mode)&&(o&=-513),o&65536&&!_.isDir(f.mode))throw new _.ErrnoError(54);if(!S){var w=_.mayOpen(f,o);if(w)throw new _.ErrnoError(w)}o&512&&!S&&_.truncate(f,0),o&=-131713;var C=_.createStream({node:f,path:_.getPath(f),flags:o,seekable:!0,position:0,stream_ops:f.stream_ops,ungotten:[],error:!1});return C.stream_ops.open&&C.stream_ops.open(C),S&&_.chmod(f,c&511),C},close(s){if(_.isClosed(s))throw new _.ErrnoError(8);s.getdents&&(s.getdents=null);try{s.stream_ops.close&&s.stream_ops.close(s)}catch(o){throw o}finally{_.closeStream(s.fd)}s.fd=null},isClosed(s){return s.fd===null},llseek(s,o,c){if(_.isClosed(s))throw new _.ErrnoError(8);if(!s.seekable||!s.stream_ops.llseek)throw new _.ErrnoError(70);if(c!=0&&c!=1&&c!=2)throw new _.ErrnoError(28);return s.position=s.stream_ops.llseek(s,o,c),s.ungotten=[],s.position},read(s,o,c,f,v){if(f<0||v<0)throw new _.ErrnoError(28);if(_.isClosed(s))throw new _.ErrnoError(8);if((s.flags&2097155)===1)throw new _.ErrnoError(8);if(_.isDir(s.node.mode))throw new _.ErrnoError(31);if(!s.stream_ops.read)throw new _.ErrnoError(28);var x=typeof v<"u";if(!x)v=s.position;else if(!s.seekable)throw new _.ErrnoError(70);var S=s.stream_ops.read(s,o,c,f,v);return x||(s.position+=S),S},write(s,o,c,f,v,x){if(f<0||v<0)throw new _.ErrnoError(28);if(_.isClosed(s))throw new _.ErrnoError(8);if((s.flags&2097155)===0)throw new _.ErrnoError(8);if(_.isDir(s.node.mode))throw new _.ErrnoError(31);if(!s.stream_ops.write)throw new _.ErrnoError(28);s.seekable&&s.flags&1024&&_.llseek(s,0,2);var S=typeof v<"u";if(!S)v=s.position;else if(!s.seekable)throw new _.ErrnoError(70);var w=s.stream_ops.write(s,o,c,f,v,x);return S||(s.position+=w),w},mmap(s,o,c,f,v){if((f&2)!==0&&(v&2)===0&&(s.flags&2097155)!==2)throw new _.ErrnoError(2);if((s.flags&2097155)===1)throw new _.ErrnoError(2);if(!s.stream_ops.mmap)throw new _.ErrnoError(43);if(!o)throw new _.ErrnoError(28);return s.stream_ops.mmap(s,o,c,f,v)},msync(s,o,c,f,v){return s.stream_ops.msync?s.stream_ops.msync(s,o,c,f,v):0},ioctl(s,o,c){if(!s.stream_ops.ioctl)throw new _.ErrnoError(59);return s.stream_ops.ioctl(s,o,c)},readFile(s,o={}){o.flags=o.flags??0,o.encoding=o.encoding??"binary",o.encoding!=="utf8"&&o.encoding!=="binary"&&P(`Invalid encoding type "${o.encoding}"`);var c=_.open(s,o.flags),f=_.stat(s),v=f.size,x=new Uint8Array(v);return _.read(c,x,0,v,0),o.encoding==="utf8"&&(x=Jt(x)),_.close(c),x},writeFile(s,o,c={}){c.flags=c.flags??577;var f=_.open(s,c.flags,c.mode);o=Ne(o),_.write(f,o,0,o.byteLength,void 0,c.canOwn),_.close(f)},cwd:()=>_.currentPath,chdir(s){var o=_.lookupPath(s,{follow:!0});if(o.node===null)throw new _.ErrnoError(44);if(!_.isDir(o.node.mode))throw new _.ErrnoError(54);var c=_.nodePermissions(o.node,"x");if(c)throw new _.ErrnoError(c);_.currentPath=o.path},createDefaultDirectories(){_.mkdir("/tmp"),_.mkdir("/home"),_.mkdir("/home/web_user")},createDefaultDevices(){_.mkdir("/dev"),_.registerDevice(_.makedev(1,3),{read:()=>0,write:(f,v,x,S,w)=>S,llseek:()=>0}),_.mkdev("/dev/null",_.makedev(1,3)),Yt.register(_.makedev(5,0),Yt.default_tty_ops),Yt.register(_.makedev(6,0),Yt.default_tty1_ops),_.mkdev("/dev/tty",_.makedev(5,0)),_.mkdev("/dev/tty1",_.makedev(6,0));var s=new Uint8Array(1024),o=0,c=()=>(o===0&&(ge(s),o=s.byteLength),s[--o]);_.createDevice("/dev","random",c),_.createDevice("/dev","urandom",c),_.mkdir("/dev/shm"),_.mkdir("/dev/shm/tmp")},createSpecialDirectories(){_.mkdir("/proc");var s=_.mkdir("/proc/self");_.mkdir("/proc/self/fd"),_.mount({mount(){var o=_.createNode(s,"fd",16895,73);return o.stream_ops={llseek:tt.stream_ops.llseek},o.node_ops={lookup(c,f){var v=+f,x=_.getStreamChecked(v),S={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>x.path},id:v+1};return S.parent=S,S},readdir(){return Array.from(_.streams.entries()).filter(([c,f])=>f).map(([c,f])=>c.toString())}},o}},{},"/proc/self/fd")},createStandardStreams(s,o,c){s?_.createDevice("/dev","stdin",s):_.symlink("/dev/tty","/dev/stdin"),o?_.createDevice("/dev","stdout",null,o):_.symlink("/dev/tty","/dev/stdout"),c?_.createDevice("/dev","stderr",null,c):_.symlink("/dev/tty1","/dev/stderr");var f=_.open("/dev/stdin",0),v=_.open("/dev/stdout",1),x=_.open("/dev/stderr",1)},staticInit(){_.nameTable=new Array(4096),_.mount(tt,{},"/"),_.createDefaultDirectories(),_.createDefaultDevices(),_.createSpecialDirectories(),_.filesystems={MEMFS:tt}},init(s,o,c){_.initialized=!0,s??(s=e.stdin),o??(o=e.stdout),c??(c=e.stderr),_.createStandardStreams(s,o,c)},quit(){_.initialized=!1;for(var s of _.streams)s&&_.close(s)},findObject(s,o){var c=_.analyzePath(s,o);return c.exists?c.object:null},analyzePath(s,o){try{var c=_.lookupPath(s,{follow:!o});s=c.path}catch{}var f={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var c=_.lookupPath(s,{parent:!0});f.parentExists=!0,f.parentPath=c.path,f.parentObject=c.node,f.name=gt.basename(s),c=_.lookupPath(s,{follow:!o}),f.exists=!0,f.path=c.path,f.object=c.node,f.name=c.node.name,f.isRoot=c.path==="/"}catch(v){f.error=v.errno}return f},createPath(s,o,c,f){s=typeof s=="string"?s:_.getPath(s);for(var v=o.split("/").reverse();v.length;){var x=v.pop();if(x){var S=gt.join2(s,x);try{_.mkdir(S)}catch(w){if(w.errno!=20)throw w}s=S}}return S},createFile(s,o,c,f,v){var x=gt.join2(typeof s=="string"?s:_.getPath(s),o),S=Ee(f,v);return _.create(x,S)},createDataFile(s,o,c,f,v,x){var S=o;s&&(s=typeof s=="string"?s:_.getPath(s),S=o?gt.join2(s,o):s);var w=Ee(f,v),C=_.create(S,w);if(c){c=Ne(c),_.chmod(C,w|146);var N=_.open(C,577);_.write(N,c,0,c.length,0,x),_.close(N),_.chmod(C,w)}},createDevice(s,o,c,f){var w;var v=gt.join2(typeof s=="string"?s:_.getPath(s),o),x=Ee(!!c,!!f);(w=_.createDevice).major??(w.major=64);var S=_.makedev(_.createDevice.major++,0);return _.registerDevice(S,{open(C){C.seekable=!1},close(C){f?.buffer?.length&&f(10)},read(C,N,G,Q,Z){for(var W=0,rt=0;rt<Q;rt++){var mt;try{mt=c()}catch{throw new _.ErrnoError(29)}if(mt===void 0&&W===0)throw new _.ErrnoError(6);if(mt==null)break;W++,N[G+rt]=mt}return W&&(C.node.atime=Date.now()),W},write(C,N,G,Q,Z){for(var W=0;W<Q;W++)try{f(N[G+W])}catch{throw new _.ErrnoError(29)}return Q&&(C.node.mtime=C.node.ctime=Date.now()),W}}),_.mkdev(v,x,S)},forceLoadFile(s){if(s.isDevice||s.isFolder||s.link||s.contents)return!0;if(globalThis.XMLHttpRequest)P("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");else try{s.contents=E(s.url)}catch{throw new _.ErrnoError(29)}},createLazyFile(s,o,c,f,v){class x{constructor(){Qt(this,"lengthKnown",!1);Qt(this,"chunks",[])}get(Z){if(!(Z>this.length-1||Z<0)){var W=Z%this.chunkSize,rt=Z/this.chunkSize|0;return this.getter(rt)[W]}}setDataGetter(Z){this.getter=Z}cacheLength(){var Z=new XMLHttpRequest;Z.open("HEAD",c,!1),Z.send(null),Z.status>=200&&Z.status<300||Z.status===304||P("Couldn't load "+c+". Status: "+Z.status);var W=Number(Z.getResponseHeader("Content-length")),rt,mt=(rt=Z.getResponseHeader("Accept-Ranges"))&&rt==="bytes",Pt=(rt=Z.getResponseHeader("Content-Encoding"))&&rt==="gzip",It=1024*1024;mt||(It=W);var Ut=(Xt,he)=>{Xt>he&&P(`invalid range (${Xt}, ${he}) or no bytes requested!`),he>W-1&&P(`only ${W} bytes available! programmer error!`);var Rt=new XMLHttpRequest;return Rt.open("GET",c,!1),W!==It&&Rt.setRequestHeader("Range","bytes="+Xt+"-"+he),Rt.responseType="arraybuffer",Rt.overrideMimeType&&Rt.overrideMimeType("text/plain; charset=x-user-defined"),Rt.send(null),Rt.status>=200&&Rt.status<300||Rt.status===304||P("Couldn't load "+c+". Status: "+Rt.status),Rt.response!==void 0?new Uint8Array(Rt.response||[]):ve(Rt.responseText??"",!0)},Lt=this;Lt.setDataGetter(Xt=>{var he=Xt*It,Rt=(Xt+1)*It-1;return Rt=Math.min(Rt,W-1),typeof Lt.chunks[Xt]>"u"&&(Lt.chunks[Xt]=Ut(he,Rt)),typeof Lt.chunks[Xt]>"u"&&P("doXHR failed!"),Lt.chunks[Xt]}),(Pt||!W)&&(It=W=1,W=this.getter(0).length,It=W,A("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=W,this._chunkSize=It,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(globalThis.XMLHttpRequest){r||P("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");var S=new x,w={isDevice:!1,contents:S}}else var w={isDevice:!1,url:c};var C=_.createFile(s,o,w,f,v);w.contents?C.contents=w.contents:w.url&&(C.contents=null,C.url=w.url),Object.defineProperties(C,{usedBytes:{get:function(){return this.contents.length}}});var N={};for(let[Q,Z]of Object.entries(C.stream_ops))N[Q]=(...W)=>(_.forceLoadFile(C),Z(...W));function G(Q,Z,W,rt,mt){var Pt=Q.node.contents;if(mt>=Pt.length)return 0;var It=Math.min(Pt.length-mt,rt);if(Pt.slice)for(var Ut=0;Ut<It;Ut++)Z[W+Ut]=Pt[mt+Ut];else for(var Ut=0;Ut<It;Ut++)Z[W+Ut]=Pt.get(mt+Ut);return It}return N.read=(Q,Z,W,rt,mt)=>(_.forceLoadFile(C),G(Q,Z,W,rt,mt)),N.mmap=(Q,Z,W,rt,mt)=>{_.forceLoadFile(C);var Pt=De(Z);if(!Pt)throw new _.ErrnoError(48);return G(Q,B,Pt,Z,W),{ptr:Pt,allocated:!0}},C.stream_ops=N,C}},xt=(s,o,c)=>(s>>>=0,s?Jt(At,s,o,c):""),vt={currentUmask:18,calculateAt(s,o,c){if(gt.isAbs(o))return o;var f;if(s===-100)f=_.cwd();else{var v=vt.getStreamFromFD(s);f=v.path}if(o.length==0){if(!c)throw new _.ErrnoError(44);return f}return f+"/"+o},writeStat(s,o){q[s>>>2>>>0]=o.dev,q[s+4>>>2>>>0]=o.mode,q[s+8>>>2>>>0]=o.nlink,q[s+12>>>2>>>0]=o.uid,q[s+16>>>2>>>0]=o.gid,q[s+20>>>2>>>0]=o.rdev,X[s+24>>>3>>>0]=BigInt(o.size),U[s+32>>>2>>>0]=4096,U[s+36>>>2>>>0]=o.blocks;var c=o.atime.getTime(),f=o.mtime.getTime(),v=o.ctime.getTime();return X[s+40>>>3>>>0]=BigInt(Math.floor(c/1e3)),q[s+48>>>2>>>0]=c%1e3*1e3*1e3,X[s+56>>>3>>>0]=BigInt(Math.floor(f/1e3)),q[s+64>>>2>>>0]=f%1e3*1e3*1e3,X[s+72>>>3>>>0]=BigInt(Math.floor(v/1e3)),q[s+80>>>2>>>0]=v%1e3*1e3*1e3,X[s+88>>>3>>>0]=BigInt(o.ino),0},writeStatFs(s,o){q[s+4>>>2>>>0]=o.bsize,q[s+60>>>2>>>0]=o.bsize,X[s+8>>>3>>>0]=BigInt(o.blocks),X[s+16>>>3>>>0]=BigInt(o.bfree),X[s+24>>>3>>>0]=BigInt(o.bavail),X[s+32>>>3>>>0]=BigInt(o.files),X[s+40>>>3>>>0]=BigInt(o.ffree),q[s+48>>>2>>>0]=o.fsid,q[s+64>>>2>>>0]=o.flags,q[s+56>>>2>>>0]=o.namelen},doMsync(s,o,c,f,v){if(!_.isFile(o.node.mode))throw new _.ErrnoError(43);if(f&2)return 0;var x=At.slice(s,s+c);_.msync(o,x,v,c,f)},getStreamFromFD(s){var o=_.getStreamChecked(s);return o},varargs:void 0,getStr(s){var o=xt(s);return o}};function Gn(s,o,c){c>>>=0,vt.varargs=c;try{var f=vt.getStreamFromFD(s);switch(o){case 0:{var v=me();if(v<0)return-28;for(;_.streams[v];)v++;var x;return x=_.dupStream(f,v),x.fd}case 1:case 2:return 0;case 3:return f.flags;case 4:{var v=me(),S=289792;return f.flags=f.flags&~S|v&S,0}case 12:{var v=ne(),w=0;return Y[v+w>>>1>>>0]=2,0}case 13:case 14:return 0}return-28}catch(C){if(typeof _>"u"||C.name!=="ErrnoError")throw C;return-C.errno}}function Ti(s,o){o>>>=0;try{return vt.writeStat(o,_.fstat(s))}catch(c){if(typeof _>"u"||c.name!=="ErrnoError")throw c;return-c.errno}}function wi(s,o,c){c>>>=0,vt.varargs=c;try{var f=vt.getStreamFromFD(s);switch(o){case 21509:return f.tty?0:-59;case 21505:{if(!f.tty)return-59;if(f.tty.ops.ioctl_tcgets){var v=f.tty.ops.ioctl_tcgets(f),x=ne();U[x>>>2>>>0]=v.c_iflag||0,U[x+4>>>2>>>0]=v.c_oflag||0,U[x+8>>>2>>>0]=v.c_cflag||0,U[x+12>>>2>>>0]=v.c_lflag||0;for(var S=0;S<32;S++)B[x+S+17>>>0]=v.c_cc[S]||0;return 0}return 0}case 21510:case 21511:case 21512:return f.tty?0:-59;case 21506:case 21507:case 21508:{if(!f.tty)return-59;if(f.tty.ops.ioctl_tcsets){for(var x=ne(),w=U[x>>>2>>>0],C=U[x+4>>>2>>>0],N=U[x+8>>>2>>>0],G=U[x+12>>>2>>>0],Q=[],S=0;S<32;S++)Q.push(B[x+S+17>>>0]);return f.tty.ops.ioctl_tcsets(f.tty,o,{c_iflag:w,c_oflag:C,c_cflag:N,c_lflag:G,c_cc:Q})}return 0}case 21519:{if(!f.tty)return-59;var x=ne();return U[x>>>2>>>0]=0,0}case 21520:return f.tty?-28:-59;case 21537:case 21531:{var x=ne();return _.ioctl(f,o,x)}case 21523:{if(!f.tty)return-59;if(f.tty.ops.ioctl_tiocgwinsz){var Z=f.tty.ops.ioctl_tiocgwinsz(f.tty),x=ne();Y[x>>>1>>>0]=Z[0],Y[x+2>>>1>>>0]=Z[1]}return 0}case 21524:return f.tty?0:-59;case 21515:return f.tty?0:-59;default:return-28}}catch(W){if(typeof _>"u"||W.name!=="ErrnoError")throw W;return-W.errno}}function yn(s,o){s>>>=0,o>>>=0;try{return s=vt.getStr(s),vt.writeStat(o,_.lstat(s))}catch(c){if(typeof _>"u"||c.name!=="ErrnoError")throw c;return-c.errno}}function bi(s,o,c,f){o>>>=0,c>>>=0;try{o=vt.getStr(o);var v=f&256,x=f&4096;return f=f&-6401,o=vt.calculateAt(s,o,x),vt.writeStat(c,v?_.lstat(o):_.stat(o))}catch(S){if(typeof _>"u"||S.name!=="ErrnoError")throw S;return-S.errno}}function Ci(s,o,c,f){o>>>=0,f>>>=0,vt.varargs=f;try{o=vt.getStr(o),o=vt.calculateAt(s,o);var v=f?me():0;return c&64&&(v&=~vt.currentUmask),_.open(o,c,v).fd}catch(x){if(typeof _>"u"||x.name!=="ErrnoError")throw x;return-x.errno}}function kn(s,o){s>>>=0,o>>>=0;try{return s=vt.getStr(s),vt.writeStat(o,_.stat(s))}catch(c){if(typeof _>"u"||c.name!=="ErrnoError")throw c;return-c.errno}}var oe=()=>P(""),Tt=s=>{s>>>=0;for(var o="";;){var c=At[s++>>>0];if(!c)return o;o+=String.fromCharCode(c)}},le={},ce={},Ze={},Je=class extends Error{constructor(o){super(o),this.name="BindingError"}},lt=s=>{throw new Je(s)};function vn(s,o,c={}){var f=o.name;if(s||lt(`type "${f}" must have a positive integer typeid pointer`),ce.hasOwnProperty(s)){if(c.ignoreDuplicateRegistrations)return;lt(`Cannot register type '${f}' twice`)}if(ce[s]=o,delete Ze[s],le.hasOwnProperty(s)){var v=le[s];delete le[s],v.forEach(x=>x())}}function Nt(s,o,c={}){return vn(s,o,c)}var En=(s,o,c)=>{switch(o){case 1:return c?f=>B[f>>>0]:f=>At[f>>>0];case 2:return c?f=>Y[f>>>1>>>0]:f=>ft[f>>>1>>>0];case 4:return c?f=>U[f>>>2>>>0]:f=>q[f>>>2>>>0];case 8:return c?f=>X[f>>>3>>>0]:f=>zt[f>>>3>>>0];default:throw new TypeError(`invalid integer width (${o}): ${s}`)}},pa=function(s,o,c,f,v){s>>>=0,o>>>=0,c>>>=0,o=Tt(o);let x=f===0n,S=w=>w;if(x){let w=c*8;S=C=>BigInt.asUintN(w,C),v=S(v)}Nt(s,{name:o,fromWireType:S,toWireType:(w,C)=>(typeof C=="number"&&(C=BigInt(C)),C),readValueFromPointer:En(o,c,!x),destructorFunction:null})};function _a(s,o,c,f){s>>>=0,o>>>=0,o=Tt(o),Nt(s,{name:o,fromWireType:function(v){return!!v},toWireType:function(v,x){return x?c:f},readValueFromPointer:function(v){return this.fromWireType(At[v>>>0])},destructorFunction:null})}var ma=s=>({count:s.count,deleteScheduled:s.deleteScheduled,preservePointerOnDelete:s.preservePointerOnDelete,ptr:s.ptr,ptrType:s.ptrType,smartPtr:s.smartPtr,smartPtrType:s.smartPtrType}),Pi=s=>{function o(c){return c.$$.ptrType.registeredClass.name}lt(o(s)+" instance already deleted")},Ii=!1,Br=s=>{},ga=s=>{s.smartPtr?s.smartPtrType.rawDestructor(s.smartPtr):s.ptrType.registeredClass.rawDestructor(s.ptr)},Gr=s=>{s.count.value-=1;var o=s.count.value===0;o&&ga(s)},xn=s=>globalThis.FinalizationRegistry?(Ii=new FinalizationRegistry(o=>{Gr(o.$$)}),xn=o=>{var c=o.$$,f=!!c.smartPtr;if(f){var v={$$:c};Ii.register(o,v,o)}return o},Br=o=>Ii.unregister(o),xn(s)):(xn=o=>o,s),Wn=[],ya=()=>{for(;Wn.length;){var s=Wn.pop();s.$$.deleteScheduled=!1,s.delete()}},kr,va=()=>{let s=zn.prototype;Object.assign(s,{isAliasOf(c){if(!(this instanceof zn)||!(c instanceof zn))return!1;var f=this.$$.ptrType.registeredClass,v=this.$$.ptr;c.$$=c.$$;for(var x=c.$$.ptrType.registeredClass,S=c.$$.ptr;f.baseClass;)v=f.upcast(v),f=f.baseClass;for(;x.baseClass;)S=x.upcast(S),x=x.baseClass;return f===x&&v===S},clone(){if(this.$$.ptr||Pi(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var c=xn(Object.create(Object.getPrototypeOf(this),{$$:{value:ma(this.$$)}}));return c.$$.count.value+=1,c.$$.deleteScheduled=!1,c},delete(){this.$$.ptr||Pi(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&lt("Object already scheduled for deletion"),Br(this),Gr(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||Pi(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&lt("Object already scheduled for deletion"),Wn.push(this),Wn.length===1&&kr&&kr(ya),this.$$.deleteScheduled=!0,this}});let o=Symbol.dispose;o&&(s[o]=s.delete)};function zn(){}var Yn=(s,o)=>Object.defineProperty(o,"name",{value:s}),Wr={},Ea=(s,o,c)=>{if(s[o].overloadTable===void 0){var f=s[o];s[o]=function(...v){return s[o].overloadTable.hasOwnProperty(v.length)||lt(`Function '${c}' called with an invalid number of arguments (${v.length}) - expects one of (${s[o].overloadTable})!`),s[o].overloadTable[v.length].apply(this,v)},s[o].overloadTable=[],s[o].overloadTable[f.argCount]=f}},Mn=(s,o,c)=>{e.hasOwnProperty(s)?((c===void 0||e[s].overloadTable!==void 0&&e[s].overloadTable[c]!==void 0)&&lt(`Cannot register public name '${s}' twice`),Ea(e,s,s),e[s].overloadTable.hasOwnProperty(c)&&lt(`Cannot register multiple overloads of a function with the same number of arguments (${c})!`),e[s].overloadTable[c]=o):(e[s]=o,e[s].argCount=c)},xa=48,Ma=57,Sa=s=>{s=s.replace(/[^a-zA-Z0-9_]/g,"$");var o=s.charCodeAt(0);return o>=xa&&o<=Ma?`_${s}`:s};function Aa(s,o,c,f,v,x,S,w){this.name=s,this.constructor=o,this.instancePrototype=c,this.rawDestructor=f,this.baseClass=v,this.getActualType=x,this.upcast=S,this.downcast=w,this.pureVirtualFunctions=[]}var Vn=(s,o,c)=>{for(;o!==c;)o.upcast||lt(`Expected null or instance of ${c.name}, got an instance of ${o.name}`),s=o.upcast(s),o=o.baseClass;return s},Ri=s=>{if(s===null)return"null";var o=typeof s;return o==="object"||o==="array"||o==="function"?s.toString():""+s};function Ta(s,o){if(o===null)return this.isReference&&lt(`null is not a valid ${this.name}`),0;o.$$||lt(`Cannot pass "${Ri(o)}" as a ${this.name}`),o.$$.ptr||lt(`Cannot pass deleted object as a pointer of type ${this.name}`);var c=o.$$.ptrType.registeredClass,f=Vn(o.$$.ptr,c,this.registeredClass);return f}function wa(s,o){var c;if(o===null)return this.isReference&&lt(`null is not a valid ${this.name}`),this.isSmartPointer?(c=this.rawConstructor(),s!==null&&s.push(this.rawDestructor,c),c):0;(!o||!o.$$)&&lt(`Cannot pass "${Ri(o)}" as a ${this.name}`),o.$$.ptr||lt(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&o.$$.ptrType.isConst&&lt(`Cannot convert argument of type ${o.$$.smartPtrType?o.$$.smartPtrType.name:o.$$.ptrType.name} to parameter type ${this.name}`);var f=o.$$.ptrType.registeredClass;if(c=Vn(o.$$.ptr,f,this.registeredClass),this.isSmartPointer)switch(o.$$.smartPtr===void 0&&lt("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:o.$$.smartPtrType===this?c=o.$$.smartPtr:lt(`Cannot convert argument of type ${o.$$.smartPtrType?o.$$.smartPtrType.name:o.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:c=o.$$.smartPtr;break;case 2:if(o.$$.smartPtrType===this)c=o.$$.smartPtr;else{var v=o.clone();c=this.rawShare(c,Gt.toHandle(()=>v.delete())),s!==null&&s.push(this.rawDestructor,c)}break;default:lt("Unsupported sharing policy")}return c}function ba(s,o){if(o===null)return this.isReference&&lt(`null is not a valid ${this.name}`),0;o.$$||lt(`Cannot pass "${Ri(o)}" as a ${this.name}`),o.$$.ptr||lt(`Cannot pass deleted object as a pointer of type ${this.name}`),o.$$.ptrType.isConst&&lt(`Cannot convert argument of type ${o.$$.ptrType.name} to parameter type ${this.name}`);var c=o.$$.ptrType.registeredClass,f=Vn(o.$$.ptr,c,this.registeredClass);return f}function Hn(s){return this.fromWireType(q[s>>>2>>>0])}var zr=(s,o,c)=>{if(o===c)return s;if(c.baseClass===void 0)return null;var f=zr(s,o,c.baseClass);return f===null?null:c.downcast(f)},Ca={},Pa=(s,o)=>{for(o===void 0&&lt("ptr should not be undefined");s.baseClass;)o=s.upcast(o),s=s.baseClass;return o},Ia=(s,o)=>(o=Pa(s,o),Ca[o]),Ra=class extends Error{constructor(o){super(o),this.name="InternalError"}},Xn=s=>{throw new Ra(s)},$n=(s,o)=>{(!o.ptrType||!o.ptr)&&Xn("makeClassHandle requires ptr and ptrType");var c=!!o.smartPtrType,f=!!o.smartPtr;return c!==f&&Xn("Both smartPtrType and smartPtr must be specified"),o.count={value:1},xn(Object.create(s,{$$:{value:o,writable:!0}}))};function La(s){var o=this.getPointee(s);if(!o)return this.destructor(s),null;var c=Ia(this.registeredClass,o);if(c!==void 0){if(c.$$.count.value===0)return c.$$.ptr=o,c.$$.smartPtr=s,c.clone();var f=c.clone();return this.destructor(s),f}function v(){return this.isSmartPointer?$n(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:o,smartPtrType:this,smartPtr:s}):$n(this.registeredClass.instancePrototype,{ptrType:this,ptr:s})}var x=this.registeredClass.getActualType(o),S=Wr[x];if(!S)return v.call(this);var w;this.isConst?w=S.constPointerType:w=S.pointerType;var C=zr(o,this.registeredClass,w.registeredClass);return C===null?v.call(this):this.isSmartPointer?$n(w.registeredClass.instancePrototype,{ptrType:w,ptr:C,smartPtrType:this,smartPtr:s}):$n(w.registeredClass.instancePrototype,{ptrType:w,ptr:C})}var Da=()=>{Object.assign(qn.prototype,{getPointee(s){return this.rawGetPointee&&(s=this.rawGetPointee(s)),s},destructor(s){this.rawDestructor?.(s)},readValueFromPointer:Hn,fromWireType:La})};function qn(s,o,c,f,v,x,S,w,C,N,G){this.name=s,this.registeredClass=o,this.isReference=c,this.isConst=f,this.isSmartPointer=v,this.pointeeType=x,this.sharingPolicy=S,this.rawGetPointee=w,this.rawConstructor=C,this.rawShare=N,this.rawDestructor=G,!v&&o.baseClass===void 0?f?(this.toWireType=Ta,this.destructorFunction=null):(this.toWireType=ba,this.destructorFunction=null):this.toWireType=wa}var Yr=(s,o,c)=>{e.hasOwnProperty(s)||Xn("Replacing nonexistent public symbol"),e[s].overloadTable!==void 0&&c!==void 0?e[s].overloadTable[c]=o:(e[s]=o,e[s].argCount=c)},Vr=[],Hr=s=>{var o=Vr[s];return o||(Vr[s]=o=ss.get(s)),o},Na=(s,o,c=[],f=!1)=>{var v=Hr(o),x=v(...c);function S(w){return s[0]=="p"?w>>>0:w}return S(x)},Ua=(s,o,c=!1)=>(...f)=>Na(s,o,f,c),Ue=(s,o,c=!1)=>{s=Tt(s);function f(){if(s.includes("p"))return Ua(s,o,c);var x=Hr(o);return x}var v=f();return typeof v!="function"&&lt(`unknown function pointer with signature ${s}: ${o}`),v};class Oa extends Error{}var Xr=s=>{var o=es(s),c=Tt(o);return de(o),c},Kn=(s,o)=>{var c=[],f={};function v(x){if(!f[x]&&!ce[x]){if(Ze[x]){Ze[x].forEach(v);return}c.push(x),f[x]=!0}}throw o.forEach(v),new Oa(`${s}: `+c.map(Xr).join([", "]))},Zn=(s,o,c)=>{s.forEach(w=>Ze[w]=o);function f(w){var C=c(w);C.length!==s.length&&Xn("Mismatched type converter count");for(var N=0;N<s.length;++N)Nt(s[N],C[N])}var v=new Array(o.length),x=[],S=0;for(let[w,C]of o.entries())ce.hasOwnProperty(C)?v[w]=ce[C]:(x.push(C),le.hasOwnProperty(C)||(le[C]=[]),le[C].push(()=>{v[w]=ce[C],++S,S===x.length&&f(v)}));x.length===0&&f(v)};function Fa(s,o,c,f,v,x,S,w,C,N,G,Q,Z){s>>>=0,o>>>=0,c>>>=0,f>>>=0,v>>>=0,x>>>=0,S>>>=0,w>>>=0,C>>>=0,N>>>=0,G>>>=0,Q>>>=0,Z>>>=0,G=Tt(G),x=Ue(v,x),w&&(w=Ue(S,w)),N&&(N=Ue(C,N)),Z=Ue(Q,Z);var W=Sa(G);Mn(W,function(){Kn(`Cannot construct ${G} due to unbound types`,[f])}),Zn([s,o,c],f?[f]:[],rt=>{var os;rt=rt[0];var mt,Pt;f?(mt=rt.registeredClass,Pt=mt.instancePrototype):Pt=zn.prototype;var It=Yn(G,function(...Bi){if(Object.getPrototypeOf(this)!==Ut)throw new Je(`Use 'new' to construct ${G}`);if(Lt.constructor_body===void 0)throw new Je(`${G} has no accessible constructor`);var ls=Lt.constructor_body[Bi.length];if(ls===void 0)throw new Je(`Tried to invoke ctor of ${G} with invalid number of parameters (${Bi.length}) - expected (${Object.keys(Lt.constructor_body).toString()}) parameters instead!`);return ls.apply(this,Bi)}),Ut=Object.create(Pt,{constructor:{value:It}});It.prototype=Ut;var Lt=new Aa(G,It,Ut,Z,mt,x,w,N);Lt.baseClass&&((os=Lt.baseClass).__derivedClasses??(os.__derivedClasses=[]),Lt.baseClass.__derivedClasses.push(Lt));var Xt=new qn(G,Lt,!0,!1,!1),he=new qn(G+"*",Lt,!1,!1,!1),Rt=new qn(G+" const*",Lt,!1,!0,!1);return Wr[s]={pointerType:he,constPointerType:Rt},Yr(W,It),[Xt,he,Rt]})}var Li=s=>{for(;s.length;){var o=s.pop(),c=s.pop();c(o)}},$r=(s,o,c)=>(s instanceof Object||lt(`${c} with invalid "this": ${s}`),s instanceof o.registeredClass.constructor||lt(`${c} incompatible with "this" of type ${s.constructor.name}`),s.$$.ptr||lt(`cannot call emscripten binding method ${c} on deleted object`),Vn(s.$$.ptr,s.$$.ptrType.registeredClass,o.registeredClass)),Ba=function(s,o,c,f,v,x,S,w,C,N){s>>>=0,o>>>=0,c>>>=0,f>>>=0,v>>>=0,x>>>=0,S>>>=0,w>>>=0,C>>>=0,N>>>=0,o=Tt(o),v=Ue(f,v),Zn([],[s],G=>{G=G[0];var Q=`${G.name}.${o}`,Z={get(){Kn(`Cannot access ${Q} due to unbound types`,[c,S])},enumerable:!0,configurable:!0};return C?Z.set=()=>Kn(`Cannot access ${Q} due to unbound types`,[c,S]):Z.set=W=>lt(Q+" is a read-only property"),Object.defineProperty(G.registeredClass.instancePrototype,o,Z),Zn([],C?[c,S]:[c],W=>{var rt=W[0],mt={get(){var It=$r(this,G,Q+" getter");return rt.fromWireType(v(x,It))},enumerable:!0};if(C){C=Ue(w,C);var Pt=W[1];mt.set=function(It){var Ut=$r(this,G,Q+" setter"),Lt=[];C(N,Ut,Pt.toWireType(Lt,It)),Li(Lt)}}return Object.defineProperty(G.registeredClass.instancePrototype,o,mt),[]}),[]})},qr=[],Me=[0,1,,1,null,1,!0,1,!1,1];function Di(s){if(s>>>=0,s>9&&--Me[s+1]===0){var o=Me[s];Me[s]=void 0,qr.push(s)}}var Gt={toValue:s=>(s||lt(`Cannot use deleted val. handle = ${s}`),Me[s]),toHandle:s=>{switch(s){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let o=qr.pop()||Me.length;return Me[o]=s,Me[o+1]=1,o}}}},Ga={name:"emscripten::val",fromWireType:s=>{var o=Gt.toValue(s);return Di(s),o},toWireType:(s,o)=>Gt.toHandle(o),readValueFromPointer:Hn,destructorFunction:null};function ka(s){return s>>>=0,Nt(s,Ga)}var Ni=(s,o,c)=>{switch(o){case 1:return c?function(f){return this.fromWireType(B[f>>>0])}:function(f){return this.fromWireType(At[f>>>0])};case 2:return c?function(f){return this.fromWireType(Y[f>>>1>>>0])}:function(f){return this.fromWireType(ft[f>>>1>>>0])};case 4:return c?function(f){return this.fromWireType(U[f>>>2>>>0])}:function(f){return this.fromWireType(q[f>>>2>>>0])};default:throw new TypeError(`invalid integer width (${o}): ${s}`)}};function Wa(s){return s===0?"object":s===1?"number":"string"}function za(s,o,c,f,v){s>>>=0,o>>>=0,c>>>=0,o=Tt(o);let x=Wa(v);switch(x){case"object":{let N=function(){};N.values={},Nt(s,{name:o,constructor:N,valueType:x,fromWireType:function(G){return this.constructor.values[G]},toWireType:(G,Q)=>Q.value,readValueFromPointer:Ni(o,c,f),destructorFunction:null}),Mn(o,N);break}case"number":{var S={};Nt(s,{name:o,keysMap:S,valueType:x,fromWireType:N=>N,toWireType:(N,G)=>G,readValueFromPointer:Ni(o,c,f),destructorFunction:null}),Mn(o,S),delete e[o].argCount;break}case"string":{var w={},C={},S={};Nt(s,{name:o,valuesMap:w,reverseMap:C,keysMap:S,valueType:x,fromWireType:function(G){return this.reverseMap[G]},toWireType:function(G,Q){return this.valuesMap[Q]},readValueFromPointer:Ni(o,c,f),destructorFunction:null}),Mn(o,S),delete e[o].argCount;break}}}var Kr=(s,o)=>{var c=ce[s];return c===void 0&&lt(`${o} has unknown type ${Xr(s)}`),c};function Ya(s,o,c){s>>>=0,o>>>=0;var f=Kr(s,"enum");switch(o=Tt(o),f.valueType){case"object":{var v=f.constructor,x=Object.create(f.constructor.prototype,{value:{value:c},constructor:{value:Yn(`${f.name}_${o}`,function(){})}});v.values[c]=x,v[o]=x;break}case"number":{f.keysMap[o]=c;break}case"string":{f.valuesMap[o]=c,f.reverseMap[c]=o,f.keysMap[o]=o;break}}}var Va=(s,o)=>{switch(o){case 4:return function(c){return this.fromWireType(H[c>>>2>>>0])};case 8:return function(c){return this.fromWireType(ot[c>>>3>>>0])};default:throw new TypeError(`invalid float width (${o}): ${s}`)}},Ha=function(s,o,c){s>>>=0,o>>>=0,c>>>=0,o=Tt(o),Nt(s,{name:o,fromWireType:f=>f,toWireType:(f,v)=>v,readValueFromPointer:Va(o,c),destructorFunction:null})};function Zr(s){for(var o=1;o<s.length;++o)if(s[o]!==null&&s[o].destructorFunction===void 0)return!0;return!1}function Xa(s,o,c,f){var v=Zr(s),x=s.length-2,S=[],w=["fn"];o&&w.push("thisWired");for(var C=0;C<x;++C)S.push(`arg${C}`),w.push(`arg${C}Wired`);S=S.join(","),w=w.join(",");var N=`return function (${S}) {
`;v&&(N+=`var destructors = [];
`);var G=v?"destructors":"null",Q=["humanName","throwBindingError","invoker","fn","runDestructors","fromRetWire","toClassParamWire"];o&&(N+=`var thisWired = toClassParamWire(${G}, this);
`);for(var C=0;C<x;++C){var Z=`toArg${C}Wire`;N+=`var arg${C}Wired = ${Z}(${G}, arg${C});
`,Q.push(Z)}if(N+=(c||f?"var rv = ":"")+`invoker(${w});
`,v)N+=`runDestructors(destructors);
`;else for(var C=o?1:2;C<s.length;++C){var W=C===1?"thisWired":"arg"+(C-2)+"Wired";s[C].destructorFunction!==null&&(N+=`${W}_dtor(${W});
`,Q.push(`${W}_dtor`))}return c&&(N+=`var ret = fromRetWire(rv);
return ret;
`),N+=`}
`,new Function(Q,N)}function $a(s,o,c,f,v,x){var S=o.length;S<2&&lt("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var w=o[1]!==null&&c!==null,C=Zr(o),N=!o[0].isVoid,G=o[0],Q=o[1],Z=[s,lt,f,v,Li,G.fromWireType.bind(G),Q?.toWireType.bind(Q)],W=2;W<S;++W){var rt=o[W];Z.push(rt.toWireType.bind(rt))}if(!C)for(var W=w?1:2;W<o.length;++W)o[W].destructorFunction!==null&&Z.push(o[W].destructorFunction);var Pt=Xa(o,w,N,x)(...Z);return Yn(s,Pt)}var qa=(s,o)=>{for(var c=[],f=0;f<s;f++)c.push(q[o+f*4>>>2>>>0]);return c},Ka=s=>{s=s.trim();let o=s.indexOf("(");return o===-1?s:s.slice(0,o)};function Za(s,o,c,f,v,x,S,w){s>>>=0,c>>>=0,f>>>=0,v>>>=0,x>>>=0;var C=qa(o,c);s=Tt(s),s=Ka(s),v=Ue(f,v,S),Mn(s,function(){Kn(`Cannot call ${s} due to unbound types`,C)},o-1),Zn([],C,N=>{var G=[N[0],null].concat(N.slice(1));return Yr(s,$a(s,G,null,v,x,S),o-1),[]})}var Ja=function(s,o,c,f,v){s>>>=0,o>>>=0,c>>>=0,o=Tt(o);let x=f===0,S=C=>C;if(x){var w=32-8*c;S=C=>C<<w>>>w,v=S(v)}Nt(s,{name:o,fromWireType:S,toWireType:(C,N)=>N,readValueFromPointer:En(o,c,f!==0),destructorFunction:null})};function Qa(s,o,c){s>>>=0,c>>>=0;var f=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],v=f[o];function x(S){var w=q[S>>>2>>>0],C=q[S+4>>>2>>>0];return new v(B.buffer,C,w)}c=Tt(c),Nt(s,{name:c,fromWireType:x,readValueFromPointer:x},{ignoreDuplicateRegistrations:!0})}var Se=(s,o,c)=>Le(s,At,o,c);function ja(s,o){s>>>=0,o>>>=0,o=Tt(o);var c=!0;Nt(s,{name:o,fromWireType(f){var v=q[f>>>2>>>0],x=f+4,S;if(c)S=xt(x,v,!0);else{S="";for(var w=0;w<v;++w)S+=String.fromCharCode(At[x+w>>>0])}return de(f),S},toWireType(f,v){v instanceof ArrayBuffer&&(v=new Uint8Array(v));var x,S=typeof v=="string";S||ArrayBuffer.isView(v)&&v.BYTES_PER_ELEMENT==1||lt("Cannot pass non-string to std::string"),c&&S?x=ie(v):x=v.length;var w=Qn(4+x+1),C=w+4;if(q[w>>>2>>>0]=x,S)if(c)Se(v,C,x+1);else for(var N=0;N<x;++N){var G=v.charCodeAt(N);G>255&&(de(w),lt("String has UTF-16 code units that do not fit in 8 bits")),At[C+N>>>0]=G}else At.set(v,C>>>0);return f!==null&&f.push(de,w),w},readValueFromPointer:Hn,destructorFunction(f){de(f)}})}var Jr=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,to=(s,o,c)=>{var f=s>>>1,v=Re(ft,f,o/2,c);if(v-f>16&&Jr)return Jr.decode(ft.subarray(f>>>0,v>>>0));for(var x="",S=f;S<v;++S){var w=ft[S>>>0];x+=String.fromCharCode(w)}return x},eo=(s,o,c)=>{if(c??(c=2147483647),c<2)return 0;c-=2;for(var f=o,v=c<s.length*2?c/2:s.length,x=0;x<v;++x){var S=s.charCodeAt(x);Y[o>>>1>>>0]=S,o+=2}return Y[o>>>1>>>0]=0,o-f},no=s=>s.length*2,io=(s,o,c)=>{for(var f="",v=s>>>2,x=0;!(x>=o/4);x++){var S=q[v+x>>>0];if(!S&&!c)break;f+=String.fromCodePoint(S)}return f},ro=(s,o,c)=>{if(o>>>=0,c??(c=2147483647),c<4)return 0;for(var f=o,v=f+c-4,x=0;x<s.length;++x){var S=s.codePointAt(x);if(S>65535&&x++,U[o>>>2>>>0]=S,o+=4,o+4>v)break}return U[o>>>2>>>0]=0,o-f},so=s=>{for(var o=0,c=0;c<s.length;++c){var f=s.codePointAt(c);f>65535&&c++,o+=4}return o};function ao(s,o,c){s>>>=0,o>>>=0,c>>>=0,c=Tt(c);var f,v,x;o===2?(f=to,v=eo,x=no):(f=io,v=ro,x=so),Nt(s,{name:c,fromWireType:S=>{var w=q[S>>>2>>>0],C=f(S+4,w*o,!0);return de(S),C},toWireType:(S,w)=>{typeof w!="string"&&lt(`Cannot pass non-string to C++ string type ${c}`);var C=x(w),N=Qn(4+C+o);return q[N>>>2>>>0]=C/o,v(w,N+4,C+o),S!==null&&S.push(de,N),N},readValueFromPointer:Hn,destructorFunction(S){de(S)}})}var oo=function(s,o){s>>>=0,o>>>=0,o=Tt(o),Nt(s,{isVoid:!0,name:o,fromWireType:()=>{},toWireType:(c,f)=>{}})},Ui=[],lo=s=>{var o=Ui.length;return Ui.push(s),o},co=(s,o)=>{for(var c=new Array(s),f=0;f<s;++f)c[f]=Kr(q[o+f*4>>>2>>>0],`parameter ${f}`);return c},ho=(s,o,c)=>{var f=[],v=s(f,c);return f.length&&(q[o>>>2>>>0]=Gt.toHandle(f)),v},uo={},Oi=s=>{var o=uo[s];return o===void 0?Tt(s):o},fo=function(s,o,c){o>>>=0;var f=8,[v,...x]=co(s,o),S=v.toWireType.bind(v),w=x.map(W=>W.readValueFromPointer.bind(W));s--;var C={toValue:Gt.toValue},N=w.map((W,rt)=>{var mt=`argFromPtr${rt}`;return C[mt]=W,`${mt}(args${rt?"+"+rt*f:""})`}),G;switch(c){case 0:G="toValue(handle)";break;case 2:G="new (toValue(handle))";break;case 3:G="";break;case 1:C.getStringOrSymbol=Oi,G="toValue(handle)[getStringOrSymbol(methodName)]";break}G+=`(${N})`,v.isVoid||(C.toReturnWire=S,C.emval_returnValue=ho,G=`return emval_returnValue(toReturnWire, destructorsRef, ${G})`),G=`return function (handle, methodName, destructorsRef, args) {
${G}
}`;var Q=new Function(Object.keys(C),G)(...Object.values(C)),Z=`methodCaller<(${x.map(W=>W.name)}) => ${v.name}>`;return lo(Yn(Z,Q))};function po(s){return s>>>=0,s?(s=Oi(s),Gt.toHandle(globalThis[s])):Gt.toHandle(globalThis)}function _o(s){s>>>=0,s>9&&(Me[s+1]+=1)}function mo(s,o,c,f,v){return s>>>=0,o>>>=0,c>>>=0,f>>>=0,v>>>=0,Ui[s](o,c,f,v)}function go(){return Gt.toHandle([])}function yo(s){return s>>>=0,Gt.toHandle(Oi(s))}function vo(){return Gt.toHandle({})}function Eo(s){s>>>=0;var o=Gt.toValue(s);Li(o),Di(s)}function xo(s,o,c){s>>>=0,o>>>=0,c>>>=0,s=Gt.toValue(s),o=Gt.toValue(o),c=Gt.toValue(c),s[o]=c}function Mo(s,o){s=Pe(s),o>>>=0;var c=new Date(s*1e3);U[o>>>2>>>0]=c.getUTCSeconds(),U[o+4>>>2>>>0]=c.getUTCMinutes(),U[o+8>>>2>>>0]=c.getUTCHours(),U[o+12>>>2>>>0]=c.getUTCDate(),U[o+16>>>2>>>0]=c.getUTCMonth(),U[o+20>>>2>>>0]=c.getUTCFullYear()-1900,U[o+24>>>2>>>0]=c.getUTCDay();var f=Date.UTC(c.getUTCFullYear(),0,1,0,0,0,0),v=(c.getTime()-f)/(1e3*60*60*24)|0;U[o+28>>>2>>>0]=v}var So=s=>s%4===0&&(s%100!==0||s%400===0),Ao=[0,31,60,91,121,152,182,213,244,274,305,335],To=[0,31,59,90,120,151,181,212,243,273,304,334],wo=s=>{var o=So(s.getFullYear()),c=o?Ao:To,f=c[s.getMonth()]+s.getDate()-1;return f},bo=function(s){s>>>=0;var o=(()=>{var c=new Date(U[s+20>>>2>>>0]+1900,U[s+16>>>2>>>0],U[s+12>>>2>>>0],U[s+8>>>2>>>0],U[s+4>>>2>>>0],U[s>>>2>>>0],0);if(isNaN(c.getTime()))return-1;var f=U[s+32>>>2>>>0],v=c.getTimezoneOffset(),x=new Date(c.getFullYear(),0,1),S=new Date(c.getFullYear(),6,1).getTimezoneOffset(),w=x.getTimezoneOffset(),C=Math.min(w,S);if(f<0)U[s+32>>>2>>>0]=+(S!=w&&C==v);else if(f>0!=(C==v)){var N=Math.max(w,S),G=f>0?C:N;c.setTime(c.getTime()+(G-v)*6e4)}U[s+24>>>2>>>0]=c.getDay();var Q=wo(c)|0;return U[s+28>>>2>>>0]=Q,U[s>>>2>>>0]=c.getSeconds(),U[s+4>>>2>>>0]=c.getMinutes(),U[s+8>>>2>>>0]=c.getHours(),U[s+12>>>2>>>0]=c.getDate(),U[s+16>>>2>>>0]=c.getMonth(),U[s+20>>>2>>>0]=c.getYear(),c.getTime()/1e3})();return BigInt(o)},Co=function(s,o,c,f){s>>>=0,o>>>=0,c>>>=0,f>>>=0;var v=new Date().getFullYear(),x=new Date(v,0,1),S=new Date(v,6,1),w=x.getTimezoneOffset(),C=S.getTimezoneOffset(),N=Math.max(w,C);q[s>>>2>>>0]=N*60,U[o>>>2>>>0]=+(w!=C);var G=W=>{var rt=W>=0?"-":"+",mt=Math.abs(W),Pt=String(Math.floor(mt/60)).padStart(2,"0"),It=String(mt%60).padStart(2,"0");return`UTC${rt}${Pt}${It}`},Q=G(w),Z=G(C);C<w?(Se(Q,c,17),Se(Z,f,17)):(Se(Q,f,17),Se(Z,c,17))},Po=()=>Date.now();function Io(s){return s>>>=0,b(xt(s))}var Ro=()=>performance.now(),Lo=()=>4294901760,Do=(s,o)=>Math.ceil(s/o)*o,No=s=>{var o=jn.buffer.byteLength,c=(s-o+65535)/65536|0;try{return jn.grow(c),st(),1}catch{}};function Uo(s){s>>>=0;var o=At.length,c=Lo();if(s>c)return!1;for(var f=1;f<=4;f*=2){var v=o*(1+.2/f);v=Math.min(v,s+100663296);var x=Math.min(c,Do(Math.max(s,v),65536)),S=No(x);if(S)return!0}return!1}var Jn={},Oo=()=>h,Sn=()=>{if(!Sn.strings){var s=(globalThis.navigator?.language??"C").replace("-","_")+".UTF-8",o={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:s,_:Oo()};for(var c in Jn)Jn[c]===void 0?delete o[c]:o[c]=Jn[c];var f=[];for(var c in o)f.push(`${c}=${o[c]}`);Sn.strings=f}return Sn.strings};function Fo(s,o){s>>>=0,o>>>=0;var c=0,f=0;for(var v of Sn()){var x=o+c;q[s+f>>>2>>>0]=x,c+=Se(v,x,1/0)+1,f+=4}return 0}function Bo(s,o){s>>>=0,o>>>=0;var c=Sn();q[s>>>2>>>0]=c.length;var f=0;for(var v of c)f+=ie(v)+1;return q[o>>>2>>>0]=f,0}function Go(s){try{var o=vt.getStreamFromFD(s);return _.close(o),0}catch(c){if(typeof _>"u"||c.name!=="ErrnoError")throw c;return c.errno}}var ko=(s,o,c,f)=>{for(var v=0,x=0;x<c;x++){var S=q[o>>>2>>>0],w=q[o+4>>>2>>>0];o+=8;var C=_.read(s,B,S,w,f);if(C<0)return-1;if(v+=C,C<w)break;typeof f<"u"&&(f+=C)}return v};function Wo(s,o,c,f){o>>>=0,c>>>=0,f>>>=0;try{var v=vt.getStreamFromFD(s),x=ko(v,o,c);return q[f>>>2>>>0]=x,0}catch(S){if(typeof _>"u"||S.name!=="ErrnoError")throw S;return S.errno}}function zo(s,o,c,f){o=Pe(o),f>>>=0;try{if(isNaN(o))return 22;var v=vt.getStreamFromFD(s);return _.llseek(v,o,c),X[f>>>3>>>0]=BigInt(v.position),v.getdents&&o===0&&c===0&&(v.getdents=null),0}catch(x){if(typeof _>"u"||x.name!=="ErrnoError")throw x;return x.errno}}var Yo=(s,o,c,f)=>{for(var v=0,x=0;x<c;x++){var S=q[o>>>2>>>0],w=q[o+4>>>2>>>0];o+=8;var C=_.write(s,B,S,w,f);if(C<0)return-1;if(v+=C,C<w)break;typeof f<"u"&&(f+=C)}return v};function Vo(s,o,c,f){o>>>=0,c>>>=0,f>>>=0;try{var v=vt.getStreamFromFD(s),x=Yo(v,o,c);return q[f>>>2>>>0]=x,0}catch(S){if(typeof _>"u"||S.name!=="ErrnoError")throw S;return S.errno}}function Ho(s,o){return s>>>=0,o>>>=0,ge(At.subarray(s>>>0,s+o>>>0))}var Qr=s=>{var o=e["_"+s];return o},Xo=(s,o)=>{B.set(s,o>>>0)},jr=s=>is(s),$o=s=>{var o=ie(s)+1,c=jr(o);return Se(s,c,o),c},ts=(s,o,c,f,v)=>{var x={string:rt=>{var mt=0;return rt!=null&&rt!==0&&(mt=$o(rt)),mt},array:rt=>{var mt=jr(rt.length);return Xo(rt,mt),mt}};function S(rt){return o==="string"?xt(rt):o==="pointer"?rt>>>0:o==="boolean"?!!rt:rt}var w=Qr(s),C=[],N=0;if(f)for(var G=0;G<f.length;G++){var Q=x[c[G]];Q?(N===0&&(N=hn()),C[G]=Q(f[G])):C[G]=f[G]}var Z=w(...C);function W(rt){return N!==0&&dn(N),S(rt)}return Z=W(Z),Z},qo=(s,o,c,f)=>{var v=!c||c.every(S=>S==="number"||S==="boolean"),x=o!=="string";return x&&v&&!f?Qr(s):(...S)=>ts(s,o,c,S,f)},Ko=s=>{var o=ie(s)+1,c=Qn(o);return c&&Se(s,c,o),c};if(_.createPreloadedFile=gn,_.preloadFile=mn,_.staticInit(),va(),Da(),e.noExitRuntime&&(ln=e.noExitRuntime),e.preloadPlugins&&(Bn=e.preloadPlugins),e.print&&(A=e.print),e.printErr&&(b=e.printErr),e.wasmBinary&&(R=e.wasmBinary),e.arguments&&(d=e.arguments),e.thisProgram&&(h=e.thisProgram),e.preInit)for(typeof e.preInit=="function"&&(e.preInit=[e.preInit]);e.preInit.length>0;)e.preInit.shift()();e.ENV=Jn,e.ccall=ts,e.cwrap=qo,e.setValue=cn,e.UTF8ToString=xt,e.stringToNewUTF8=Ko,e.FS=_;var Zo,Jo,de,Qn,Qo,jo,es,tl,el,nl,il,rl,sl,al,ol,ll,cl,dl,hl,ul,fl,pl,_l,ml,gl,ns,is,rs,yl,vl,jn,ss;function El(s){Zo=e.__Znwm=s._Znwm,Jo=e.__ZdlPvm=s._ZdlPvm,de=s.free,Qn=s.malloc,Qo=s.realloc,jo=s.calloc,es=s.__getTypeName,tl=e._strndup=s.strndup,el=e.__ZdaPv=s._ZdaPv,nl=e.__ZdaPvm=s._ZdaPvm,il=e.__ZdlPv=s._ZdlPv,rl=e._emscripten_builtin_malloc=s.emscripten_builtin_malloc,sl=e.__Znam=s._Znam,al=e.__ZnamSt11align_val_t=s._ZnamSt11align_val_t,ol=e.__ZnwmSt11align_val_t=s._ZnwmSt11align_val_t,ll=e.___libc_calloc=s.__libc_calloc,cl=e.___libc_free=s.__libc_free,dl=e.___libc_malloc=s.__libc_malloc,hl=e.___libc_realloc=s.__libc_realloc,ul=e._emscripten_builtin_calloc=s.emscripten_builtin_calloc,fl=e._emscripten_builtin_free=s.emscripten_builtin_free,pl=e._emscripten_builtin_realloc=s.emscripten_builtin_realloc,_l=e._malloc_size=s.malloc_size,ml=e._malloc_usable_size=s.malloc_usable_size,gl=e._reallocf=s.reallocf,ns=s._emscripten_stack_restore,is=s._emscripten_stack_alloc,rs=s.emscripten_stack_get_current,yl=jn=s.memory,vl=ss=s.__indirect_function_table}var as={__cxa_throw:_n,__syscall_fcntl64:Gn,__syscall_fstat64:Ti,__syscall_ioctl:wi,__syscall_lstat64:yn,__syscall_newfstatat:bi,__syscall_openat:Ci,__syscall_stat64:kn,_abort_js:oe,_embind_register_bigint:pa,_embind_register_bool:_a,_embind_register_class:Fa,_embind_register_class_property:Ba,_embind_register_emval:ka,_embind_register_enum:za,_embind_register_enum_value:Ya,_embind_register_float:Ha,_embind_register_function:Za,_embind_register_integer:Ja,_embind_register_memory_view:Qa,_embind_register_std_string:ja,_embind_register_std_wstring:ao,_embind_register_void:oo,_emval_create_invoker:fo,_emval_decref:Di,_emval_get_global:po,_emval_incref:_o,_emval_invoke:mo,_emval_new_array:go,_emval_new_cstring:yo,_emval_new_object:vo,_emval_run_destructors:Eo,_emval_set_property:xo,_gmtime_js:Mo,_mktime_js:bo,_tzset_js:Co,emscripten_date_now:Po,emscripten_err:Io,emscripten_get_now:Ro,emscripten_resize_heap:Uo,environ_get:Fo,environ_sizes_get:Bo,fd_close:Go,fd_read:Wo,fd_seek:zo,fd_write:Vo,random_get:Ho};function xl(s){s=Object.assign({},s);var o=v=>x=>v(x)>>>0,c=v=>(x,S)=>v(x,S)>>>0,f=v=>()=>v()>>>0;return s.malloc=o(s.malloc),s.realloc=c(s.realloc),s.calloc=c(s.calloc),s.__getTypeName=o(s.__getTypeName),s.emscripten_builtin_malloc=o(s.emscripten_builtin_malloc),s.emscripten_builtin_calloc=c(s.emscripten_builtin_calloc),s._emscripten_stack_alloc=o(s._emscripten_stack_alloc),s.emscripten_stack_get_current=f(s.emscripten_stack_get_current),s}function Fi(){if(re>0){xe=Fi;return}if(_t(),re>0){xe=Fi;return}function s(){e.calledRun=!0,!T&&(ht(),k?.(e),e.onRuntimeInitialized?.(),yt())}e.setStatus?(e.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>e.setStatus(""),1),s()},1)):s()}var Oe;return Oe=await Mt(),Fi(),et?t=e:t=new Promise((s,o)=>{k=s,D=o}),t}var ti=Rl;var Ll=Object.defineProperty,Dl=(i,t,e)=>t in i?Ll(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e,St=(i,t,e)=>Dl(i,typeof t!="symbol"?t+"":t,e);var Nl=["utf-8","utf-8","iso-8859-1","iso-8859-2","iso-8859-3","iso-8859-4","iso-8859-5","iso-8859-6","iso-8859-7","iso-8859-8","iso-8859-9","utf-8","utf-8","utf-8","utf-8","utf-8","utf-8","utf-8","utf-8","utf-8","utf-8","utf-8","shift-jis","macintosh","big5","euc-kr","utf-8","ibm866","windows-1250","windows-1251","windows-1252","gbk","windows-1253","windows-1254","windows-1255","windows-1256","windows-1257","windows-874","shift-jis","gbk","euc-kr","big5","utf-8","utf-16le","windows-1258"],Ul=i=>Nl[i];var Fe=(i=>(i[i.TopLeft=1]="TopLeft",i[i.TopCenter=2]="TopCenter",i[i.TopRight=3]="TopRight",i[i.MiddleLeft=4]="MiddleLeft",i[i.MiddleCenter=5]="MiddleCenter",i[i.MiddleRight=6]="MiddleRight",i[i.BottomLeft=7]="BottomLeft",i[i.BottomCenter=8]="BottomCenter",i[i.BottomRight=9]="BottomRight",i))(Fe||{});var zi=(i=>(i[i.PatternFill=0]="PatternFill",i[i.SolidFill=1]="SolidFill",i))(zi||{}),Yi=(i=>(i[i.NonAssociative=0]="NonAssociative",i[i.Associative=1]="Associative",i))(Yi||{});var ps=(i=>(i[i.Solid=0]="Solid",i[i.Gradient=1]="Gradient",i))(ps||{}),Vi=(i=>(i[i.TwoColor=0]="TwoColor",i[i.OneColor=1]="OneColor",i))(Vi||{});var Tn=(i=>(i[i.Line=1]="Line",i[i.Circular=2]="Circular",i[i.Elliptic=3]="Elliptic",i[i.Spline=4]="Spline",i))(Tn||{});var Hi=(i=>(i[i.LEFT=0]="LEFT",i[i.CENTER=1]="CENTER",i[i.RIGHT=2]="RIGHT",i[i.ALIGNED=3]="ALIGNED",i[i.MIDDLE=4]="MIDDLE",i[i.FIT=5]="FIT",i))(Hi||{});var Ol=Object.freeze(["ACADMAINTVER","ACADVER","ANGBASE","ANGDIR","ATTMODE","AUNITS","AUPREC","CECOLOR","CELTSCALE","CELTYPE","CELWEIGHT","CEPSNID","CEPSNTYPE","CHAMFERA","CHAMFERB","CHAMFERC","CHAMFERD","CLAYER","CMLJUST","CMLSCALE","CMLSTYLE","CSHADOW","DIMADEC","DIMALT","DIMALTD","DIMALTF","DIMALTRND","DIMALTTD","DIMALTTZ","DIMALTU","DIMALTZ","DIMAPOST","DIMASO","DIMASSOC","DIMASZ","DIMATFIT","DIMAUNIT","DIMAZIN","DIMBLK","DIMBLK1","DIMBLK2","DIMCEN","DIMCLRD","DIMCLRE","DIMCLRT","DIMDEC","DIMDLE","DIMDLI","DIMDSEP","DIMEXE","DIMEXO","DIMFAC","DIMGAP","DIMJUST","DIMLDRBLK","DIMLFAC","DIMLIM","DIMLUNIT","DIMLWD","DIMLWE","DIMPOST","DIMRND","DIMSAH","DIMSCALE","DIMSD1","DIMSD2","DIMSE1","DIMSE2","DIMSHO","DIMSOXD","DIMSTYLE","DIMTAD","DIMTDEC","DIMTFAC","DIMTIH","DIMTIX","DIMTM","DIMTMOVE","DIMTOFL","DIMTOH","DIMTOL","DIMTOLJ","DIMTP","DIMTSZ","DIMTVP","DIMTXSTY","DIMTXT","DIMTZIN","DIMUPT","DIMZIN","DISPSILH","DRAGVS","DWGCODEPAGE","ELEVATION","ENDCAPS","EXTMAX","EXTMIN","EXTNAMES","FILLETRAD","FILLMODE","FINGERPRINTGUID","HALOGAP","HANDSEED","HIDETEXT","HYPERLINKBASE","INDEXCTL","INSBASE","INSUNITS","INTERFERECOLOR","INTERFEREOBJVS","INTERFEREVPVS","INTERSECTIONCOLOR","INTERSECTIONDISPLAY","JOINSTYLE","LIMCHECK","LIMMAX","LIMMIN","LTSCALE","LUNITS","LUPREC","LWDISPLAY","MAXACTVP","MEASUREMENT","MENU","MIRRTEXT","OBSCOLOR","OBSLTYPE","ORTHOMODE","PDMODE","PDSIZE","PELEVATION","PEXTMAX","PEXTMIN","PINSBASE","PLIMCHECK","PLIMMAX","PLIMMIN","PLINEGEN","PLINEWID","PROJECTNAME","PROXYGRAPHICS","PSLTSCALE","PSTYLEMODE","PSVPSCALE","PUCSBASE","PUCSNAME","PUCSORG","PUCSORGBACK","PUCSORGBOTTOM","PUCSORGFRONT","PUCSORGLEFT","PUCSORGRIGHT","PUCSORGTOP","PUCSORTHOREF","PUCSORTHOVIEW","PUCSXDIR","PUCSYDIR","QTEXTMODE","REGENMODE","SHADEDGE","SHADEDIF","SHADOWPLANELOCATION","SKETCHINC","SKPOLY","SORTENTS","SPLINESEGS","SPLINETYPE","SURFTAB1","SURFTAB2","SURFTYPE","SURFU","SURFV","TDCREATE","TDINDWG","TDUCREATE","TDUPDATE","TDUSRTIMER","TDUUPDATE","TEXTSIZE","TEXTSTYLE","THICKNESS","TILEMODE","TRACEWID","TREEDEPTH","UCSBASE","UCSNAME","UCSORG","UCSORGBACK","UCSORGBOTTOM","UCSORGFRONT","UCSORGLEFT","UCSORGRIGHT","UCSORGTOP","UCSORTHOREF","UCSORTHOVIEW","UCSXDIR","UCSYDIR","UNITMODE","USERI1","USERI2","USERI3","USERI4","USERI5","USERR1","USERR2","USERR3","USERR4","USERR5","USRTIMER","VERSIONGUID","VISRETAIN","WORLDVIEW","XCLIPFRAME","XEDIT"]);var Fl=/\\U\+([0-9A-Fa-f]{4})/g;function cs(i){return!i||!i.includes("\\U+")?i:i.replace(Fl,(t,e)=>String.fromCharCode(parseInt(e,16)))}var _s=[{type:"invalid",hdr:"INVALI",description:"No DWG",version:0},{type:"r1.1",hdr:"MC0.0",description:"MicroCAD Release 1.1",version:0},{type:"r1.2",hdr:"AC1.2",description:"AutoCAD Release 1.2",version:0},{type:"r1.3",hdr:"AC1.3",description:"AutoCAD Release 1.3",version:1},{type:"r1.4",hdr:"AC1.40",description:"AutoCAD Release 1.4",version:2},{type:"r2.0b",hdr:"AC1.50",description:"AutoCAD 2.0 beta",version:3},{type:"r2.0",hdr:"AC1.50",description:"AutoCAD Release 2.0",version:4},{type:"r2.10",hdr:"AC2.10",description:"AutoCAD Release 2.10",version:5},{type:"r2.21",hdr:"AC2.21",description:"AutoCAD Release 2.21",version:6},{type:"r2.22",hdr:"AC2.22",description:"AutoCAD Release 2.22",version:7},{type:"r2.4",hdr:"AC1001",description:"AutoCAD Release 2.4",version:8},{type:"r2.5",hdr:"AC1002",description:"AutoCAD Release 2.5",version:9},{type:"r2.6",hdr:"AC1003",description:"AutoCAD Release 2.6",version:10},{type:"r9",hdr:"AC1004",description:"AutoCAD Release 9",version:11},{type:"r9c1",hdr:"AC1005",description:"AutoCAD Release 9c1",version:12},{type:"r10",hdr:"AC1006",description:"AutoCAD Release 10",version:13},{type:"r11b1",hdr:"AC1007",description:"AutoCAD 11 beta 1",version:14},{type:"r11b2",hdr:"AC1008",description:"AutoCAD 11 beta 2",version:15},{type:"r11",hdr:"AC1009",description:"AutoCAD Release 11/12 (LT R1/R2)",version:16},{type:"r13b1",hdr:"AC1010",description:"AutoCAD pre-R13 a",version:17},{type:"r13b2",hdr:"AC1011",description:"AutoCAD pre-R13 b",version:18},{type:"r13",hdr:"AC1012",description:"AutoCAD Release 13",version:19},{type:"r13c3",hdr:"AC1013",description:"AutoCAD Release 13c3",version:20},{type:"r14",hdr:"AC1014",description:"AutoCAD Release 14",version:21},{type:"r2000b",hdr:"AC1500",description:"AutoCAD 2000 beta",version:22},{type:"r2000",hdr:"AC1015",description:"AutoCAD Release 2000",version:23},{type:"r2000i",hdr:"AC1016",description:"AutoCAD Release 2000i",version:23},{type:"r2002",hdr:"AC1017",description:"AutoCAD Release 2002",version:23},{type:"r2004a",hdr:"AC402a",description:"AutoCAD 2004 alpha a",version:24},{type:"r2004b",hdr:"AC402b",description:"AutoCAD 2004 alpha b",version:24},{type:"r2004c",hdr:"AC1018",description:"AutoCAD 2004 beta",version:24},{type:"r2004",hdr:"AC1018",description:"AutoCAD Release 2004",version:25},{type:"r2007a",hdr:"AC701a",description:"AutoCAD 2007 alpha",version:26},{type:"r2007b",hdr:"AC1021",description:"AutoCAD 2007 beta",version:26},{type:"r2007",hdr:"AC1021",description:"AutoCAD Release 2007",version:27},{type:"r2010b",hdr:"AC1024",description:"AutoCAD 2010 beta",version:28},{type:"r2010",hdr:"AC1024",description:"AutoCAD Release 2010",version:29},{type:"r2013b",hdr:"AC1027",description:"AutoCAD 2013 beta",version:30},{type:"r2013",hdr:"AC1027",description:"AutoCAD Release 2013",version:31},{type:"r2018b",hdr:"AC1032",description:"AutoCAD 2018 beta",version:32},{type:"r2018",hdr:"AC1032",description:"AutoCAD Release 2018",version:33},{type:"r2022b",hdr:"AC103-4",description:"AutoCAD 2022 beta",version:36},{type:"r>2022",hdr:"",description:"AutoCAD Release >2022",version:0}],Xi=(i=>(i[i.DWG_SUPERTYPE_ENTITY=0]="DWG_SUPERTYPE_ENTITY",i[i.DWG_SUPERTYPE_OBJECT=1]="DWG_SUPERTYPE_OBJECT",i))(Xi||{}),$i=(i=>(i[i.WRONGCRC=1]="WRONGCRC",i[i.NOTYETSUPPORTED=2]="NOTYETSUPPORTED",i[i.UNHANDLEDCLASS=4]="UNHANDLEDCLASS",i[i.INVALIDTYPE=8]="INVALIDTYPE",i[i.INVALIDHANDLE=16]="INVALIDHANDLE",i[i.INVALIDEED=32]="INVALIDEED",i[i.VALUEOUTOFBOUNDS=64]="VALUEOUTOFBOUNDS",i[i.CLASSESNOTFOUND=128]="CLASSESNOTFOUND",i[i.SECTIONNOTFOUND=256]="SECTIONNOTFOUND",i[i.PAGENOTFOUND=512]="PAGENOTFOUND",i[i.INTERNALERROR=1024]="INTERNALERROR",i[i.INVALIDDWG=2048]="INVALIDDWG",i[i.IOERROR=4096]="IOERROR",i[i.OUTOFMEM=8192]="OUTOFMEM",i))($i||{}),F=(i=>(i[i.DWG_TYPE_UNUSED=0]="DWG_TYPE_UNUSED",i[i.DWG_TYPE_TEXT=1]="DWG_TYPE_TEXT",i[i.DWG_TYPE_ATTRIB=2]="DWG_TYPE_ATTRIB",i[i.DWG_TYPE_ATTDEF=3]="DWG_TYPE_ATTDEF",i[i.DWG_TYPE_BLOCK=4]="DWG_TYPE_BLOCK",i[i.DWG_TYPE_ENDBLK=5]="DWG_TYPE_ENDBLK",i[i.DWG_TYPE_SEQEND=6]="DWG_TYPE_SEQEND",i[i.DWG_TYPE_INSERT=7]="DWG_TYPE_INSERT",i[i.DWG_TYPE_MINSERT=8]="DWG_TYPE_MINSERT",i[i.DWG_TYPE_VERTEX_2D=10]="DWG_TYPE_VERTEX_2D",i[i.DWG_TYPE_VERTEX_3D=11]="DWG_TYPE_VERTEX_3D",i[i.DWG_TYPE_VERTEX_MESH=12]="DWG_TYPE_VERTEX_MESH",i[i.DWG_TYPE_VERTEX_PFACE=13]="DWG_TYPE_VERTEX_PFACE",i[i.DWG_TYPE_VERTEX_PFACE_FACE=14]="DWG_TYPE_VERTEX_PFACE_FACE",i[i.DWG_TYPE_POLYLINE_2D=15]="DWG_TYPE_POLYLINE_2D",i[i.DWG_TYPE_POLYLINE_3D=16]="DWG_TYPE_POLYLINE_3D",i[i.DWG_TYPE_ARC=17]="DWG_TYPE_ARC",i[i.DWG_TYPE_CIRCLE=18]="DWG_TYPE_CIRCLE",i[i.DWG_TYPE_LINE=19]="DWG_TYPE_LINE",i[i.DWG_TYPE_DIMENSION_ORDINATE=20]="DWG_TYPE_DIMENSION_ORDINATE",i[i.DWG_TYPE_DIMENSION_LINEAR=21]="DWG_TYPE_DIMENSION_LINEAR",i[i.DWG_TYPE_DIMENSION_ALIGNED=22]="DWG_TYPE_DIMENSION_ALIGNED",i[i.DWG_TYPE_DIMENSION_ANG3PT=23]="DWG_TYPE_DIMENSION_ANG3PT",i[i.DWG_TYPE_DIMENSION_ANG2LN=24]="DWG_TYPE_DIMENSION_ANG2LN",i[i.DWG_TYPE_DIMENSION_RADIUS=25]="DWG_TYPE_DIMENSION_RADIUS",i[i.DWG_TYPE_DIMENSION_DIAMETER=26]="DWG_TYPE_DIMENSION_DIAMETER",i[i.DWG_TYPE_POINT=27]="DWG_TYPE_POINT",i[i.DWG_TYPE_3DFACE=28]="DWG_TYPE_3DFACE",i[i.DWG_TYPE_POLYLINE_PFACE=29]="DWG_TYPE_POLYLINE_PFACE",i[i.DWG_TYPE_POLYLINE_MESH=30]="DWG_TYPE_POLYLINE_MESH",i[i.DWG_TYPE_SOLID=31]="DWG_TYPE_SOLID",i[i.DWG_TYPE_TRACE=32]="DWG_TYPE_TRACE",i[i.DWG_TYPE_SHAPE=33]="DWG_TYPE_SHAPE",i[i.DWG_TYPE_VIEWPORT=34]="DWG_TYPE_VIEWPORT",i[i.DWG_TYPE_ELLIPSE=35]="DWG_TYPE_ELLIPSE",i[i.DWG_TYPE_SPLINE=36]="DWG_TYPE_SPLINE",i[i.DWG_TYPE_REGION=37]="DWG_TYPE_REGION",i[i.DWG_TYPE_3DSOLID=38]="DWG_TYPE_3DSOLID",i[i.DWG_TYPE_BODY=39]="DWG_TYPE_BODY",i[i.DWG_TYPE_RAY=40]="DWG_TYPE_RAY",i[i.DWG_TYPE_XLINE=41]="DWG_TYPE_XLINE",i[i.DWG_TYPE_DICTIONARY=42]="DWG_TYPE_DICTIONARY",i[i.DWG_TYPE_OLEFRAME=43]="DWG_TYPE_OLEFRAME",i[i.DWG_TYPE_MTEXT=44]="DWG_TYPE_MTEXT",i[i.DWG_TYPE_LEADER=45]="DWG_TYPE_LEADER",i[i.DWG_TYPE_TOLERANCE=46]="DWG_TYPE_TOLERANCE",i[i.DWG_TYPE_MLINE=47]="DWG_TYPE_MLINE",i[i.DWG_TYPE_BLOCK_CONTROL=48]="DWG_TYPE_BLOCK_CONTROL",i[i.DWG_TYPE_BLOCK_HEADER=49]="DWG_TYPE_BLOCK_HEADER",i[i.DWG_TYPE_LAYER_CONTROL=50]="DWG_TYPE_LAYER_CONTROL",i[i.DWG_TYPE_LAYER=51]="DWG_TYPE_LAYER",i[i.DWG_TYPE_STYLE_CONTROL=52]="DWG_TYPE_STYLE_CONTROL",i[i.DWG_TYPE_STYLE=53]="DWG_TYPE_STYLE",i[i.DWG_TYPE_LTYPE_CONTROL=56]="DWG_TYPE_LTYPE_CONTROL",i[i.DWG_TYPE_LTYPE=57]="DWG_TYPE_LTYPE",i[i.DWG_TYPE_VIEW_CONTROL=60]="DWG_TYPE_VIEW_CONTROL",i[i.DWG_TYPE_VIEW=61]="DWG_TYPE_VIEW",i[i.DWG_TYPE_UCS_CONTROL=62]="DWG_TYPE_UCS_CONTROL",i[i.DWG_TYPE_UCS=63]="DWG_TYPE_UCS",i[i.DWG_TYPE_VPORT_CONTROL=64]="DWG_TYPE_VPORT_CONTROL",i[i.DWG_TYPE_VPORT=65]="DWG_TYPE_VPORT",i[i.DWG_TYPE_APPID_CONTROL=66]="DWG_TYPE_APPID_CONTROL",i[i.DWG_TYPE_APPID=67]="DWG_TYPE_APPID",i[i.DWG_TYPE_DIMSTYLE_CONTROL=68]="DWG_TYPE_DIMSTYLE_CONTROL",i[i.DWG_TYPE_DIMSTYLE=69]="DWG_TYPE_DIMSTYLE",i[i.DWG_TYPE_VX_CONTROL=70]="DWG_TYPE_VX_CONTROL",i[i.DWG_TYPE_VX_TABLE_RECORD=71]="DWG_TYPE_VX_TABLE_RECORD",i[i.DWG_TYPE_GROUP=72]="DWG_TYPE_GROUP",i[i.DWG_TYPE_MLINESTYLE=73]="DWG_TYPE_MLINESTYLE",i[i.DWG_TYPE_OLE2FRAME=74]="DWG_TYPE_OLE2FRAME",i[i.DWG_TYPE_DUMMY=75]="DWG_TYPE_DUMMY",i[i.DWG_TYPE_LONG_TRANSACTION=76]="DWG_TYPE_LONG_TRANSACTION",i[i.DWG_TYPE_LWPOLYLINE=77]="DWG_TYPE_LWPOLYLINE",i[i.DWG_TYPE_HATCH=78]="DWG_TYPE_HATCH",i[i.DWG_TYPE_XRECORD=79]="DWG_TYPE_XRECORD",i[i.DWG_TYPE_PLACEHOLDER=80]="DWG_TYPE_PLACEHOLDER",i[i.DWG_TYPE_VBA_PROJECT=81]="DWG_TYPE_VBA_PROJECT",i[i.DWG_TYPE_LAYOUT=82]="DWG_TYPE_LAYOUT",i[i.DWG_TYPE_PROXY_ENTITY=498]="DWG_TYPE_PROXY_ENTITY",i[i.DWG_TYPE_PROXY_OBJECT=499]="DWG_TYPE_PROXY_OBJECT",i[i.DWG_TYPE_ACDSRECORD=500]="DWG_TYPE_ACDSRECORD",i[i.DWG_TYPE_ACDSSCHEMA=501]="DWG_TYPE_ACDSSCHEMA",i[i.DWG_TYPE_ACIDBLOCKREFERENCE=502]="DWG_TYPE_ACIDBLOCKREFERENCE",i[i.DWG_TYPE_ACMECOMMANDHISTORY=503]="DWG_TYPE_ACMECOMMANDHISTORY",i[i.DWG_TYPE_ACMESCOPE=504]="DWG_TYPE_ACMESCOPE",i[i.DWG_TYPE_ACMESTATEMGR=505]="DWG_TYPE_ACMESTATEMGR",i[i.DWG_TYPE_ACSH_BOOLEAN_CLASS=506]="DWG_TYPE_ACSH_BOOLEAN_CLASS",i[i.DWG_TYPE_ACSH_BOX_CLASS=507]="DWG_TYPE_ACSH_BOX_CLASS",i[i.DWG_TYPE_ACSH_BREP_CLASS=508]="DWG_TYPE_ACSH_BREP_CLASS",i[i.DWG_TYPE_ACSH_CHAMFER_CLASS=509]="DWG_TYPE_ACSH_CHAMFER_CLASS",i[i.DWG_TYPE_ACSH_CONE_CLASS=510]="DWG_TYPE_ACSH_CONE_CLASS",i[i.DWG_TYPE_ACSH_CYLINDER_CLASS=511]="DWG_TYPE_ACSH_CYLINDER_CLASS",i[i.DWG_TYPE_ACSH_EXTRUSION_CLASS=512]="DWG_TYPE_ACSH_EXTRUSION_CLASS",i[i.DWG_TYPE_ACSH_FILLET_CLASS=513]="DWG_TYPE_ACSH_FILLET_CLASS",i[i.DWG_TYPE_ACSH_HISTORY_CLASS=514]="DWG_TYPE_ACSH_HISTORY_CLASS",i[i.DWG_TYPE_ACSH_LOFT_CLASS=515]="DWG_TYPE_ACSH_LOFT_CLASS",i[i.DWG_TYPE_ACSH_PYRAMID_CLASS=516]="DWG_TYPE_ACSH_PYRAMID_CLASS",i[i.DWG_TYPE_ACSH_REVOLVE_CLASS=517]="DWG_TYPE_ACSH_REVOLVE_CLASS",i[i.DWG_TYPE_ACSH_SPHERE_CLASS=518]="DWG_TYPE_ACSH_SPHERE_CLASS",i[i.DWG_TYPE_ACSH_SWEEP_CLASS=519]="DWG_TYPE_ACSH_SWEEP_CLASS",i[i.DWG_TYPE_ACSH_TORUS_CLASS=520]="DWG_TYPE_ACSH_TORUS_CLASS",i[i.DWG_TYPE_ACSH_WEDGE_CLASS=521]="DWG_TYPE_ACSH_WEDGE_CLASS",i[i.DWG_TYPE_ALDIMOBJECTCONTEXTDATA=522]="DWG_TYPE_ALDIMOBJECTCONTEXTDATA",i[i.DWG_TYPE_ALIGNMENTPARAMETERENTITY=523]="DWG_TYPE_ALIGNMENTPARAMETERENTITY",i[i.DWG_TYPE_ANGDIMOBJECTCONTEXTDATA=524]="DWG_TYPE_ANGDIMOBJECTCONTEXTDATA",i[i.DWG_TYPE_ANNOTSCALEOBJECTCONTEXTDATA=525]="DWG_TYPE_ANNOTSCALEOBJECTCONTEXTDATA",i[i.DWG_TYPE_ARCALIGNEDTEXT=526]="DWG_TYPE_ARCALIGNEDTEXT",i[i.DWG_TYPE_ARC_DIMENSION=527]="DWG_TYPE_ARC_DIMENSION",i[i.DWG_TYPE_ASSOC2DCONSTRAINTGROUP=528]="DWG_TYPE_ASSOC2DCONSTRAINTGROUP",i[i.DWG_TYPE_ASSOC3POINTANGULARDIMACTIONBODY=529]="DWG_TYPE_ASSOC3POINTANGULARDIMACTIONBODY",i[i.DWG_TYPE_ASSOCACTION=530]="DWG_TYPE_ASSOCACTION",i[i.DWG_TYPE_ASSOCACTIONPARAM=531]="DWG_TYPE_ASSOCACTIONPARAM",i[i.DWG_TYPE_ASSOCALIGNEDDIMACTIONBODY=532]="DWG_TYPE_ASSOCALIGNEDDIMACTIONBODY",i[i.DWG_TYPE_ASSOCARRAYACTIONBODY=533]="DWG_TYPE_ASSOCARRAYACTIONBODY",i[i.DWG_TYPE_ASSOCARRAYMODIFYACTIONBODY=534]="DWG_TYPE_ASSOCARRAYMODIFYACTIONBODY",i[i.DWG_TYPE_ASSOCARRAYMODIFYPARAMETERS=535]="DWG_TYPE_ASSOCARRAYMODIFYPARAMETERS",i[i.DWG_TYPE_ASSOCARRAYPATHPARAMETERS=536]="DWG_TYPE_ASSOCARRAYPATHPARAMETERS",i[i.DWG_TYPE_ASSOCARRAYPOLARPARAMETERS=537]="DWG_TYPE_ASSOCARRAYPOLARPARAMETERS",i[i.DWG_TYPE_ASSOCARRAYRECTANGULARPARAMETERS=538]="DWG_TYPE_ASSOCARRAYRECTANGULARPARAMETERS",i[i.DWG_TYPE_ASSOCASMBODYACTIONPARAM=539]="DWG_TYPE_ASSOCASMBODYACTIONPARAM",i[i.DWG_TYPE_ASSOCBLENDSURFACEACTIONBODY=540]="DWG_TYPE_ASSOCBLENDSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCCOMPOUNDACTIONPARAM=541]="DWG_TYPE_ASSOCCOMPOUNDACTIONPARAM",i[i.DWG_TYPE_ASSOCDEPENDENCY=542]="DWG_TYPE_ASSOCDEPENDENCY",i[i.DWG_TYPE_ASSOCDIMDEPENDENCYBODY=543]="DWG_TYPE_ASSOCDIMDEPENDENCYBODY",i[i.DWG_TYPE_ASSOCEDGEACTIONPARAM=544]="DWG_TYPE_ASSOCEDGEACTIONPARAM",i[i.DWG_TYPE_ASSOCEDGECHAMFERACTIONBODY=545]="DWG_TYPE_ASSOCEDGECHAMFERACTIONBODY",i[i.DWG_TYPE_ASSOCEDGEFILLETACTIONBODY=546]="DWG_TYPE_ASSOCEDGEFILLETACTIONBODY",i[i.DWG_TYPE_ASSOCEXTENDSURFACEACTIONBODY=547]="DWG_TYPE_ASSOCEXTENDSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCEXTRUDEDSURFACEACTIONBODY=548]="DWG_TYPE_ASSOCEXTRUDEDSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCFACEACTIONPARAM=549]="DWG_TYPE_ASSOCFACEACTIONPARAM",i[i.DWG_TYPE_ASSOCFILLETSURFACEACTIONBODY=550]="DWG_TYPE_ASSOCFILLETSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCGEOMDEPENDENCY=551]="DWG_TYPE_ASSOCGEOMDEPENDENCY",i[i.DWG_TYPE_ASSOCLOFTEDSURFACEACTIONBODY=552]="DWG_TYPE_ASSOCLOFTEDSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCMLEADERACTIONBODY=553]="DWG_TYPE_ASSOCMLEADERACTIONBODY",i[i.DWG_TYPE_ASSOCNETWORK=554]="DWG_TYPE_ASSOCNETWORK",i[i.DWG_TYPE_ASSOCNETWORKSURFACEACTIONBODY=555]="DWG_TYPE_ASSOCNETWORKSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCOBJECTACTIONPARAM=556]="DWG_TYPE_ASSOCOBJECTACTIONPARAM",i[i.DWG_TYPE_ASSOCOFFSETSURFACEACTIONBODY=557]="DWG_TYPE_ASSOCOFFSETSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCORDINATEDIMACTIONBODY=558]="DWG_TYPE_ASSOCORDINATEDIMACTIONBODY",i[i.DWG_TYPE_ASSOCOSNAPPOINTREFACTIONPARAM=559]="DWG_TYPE_ASSOCOSNAPPOINTREFACTIONPARAM",i[i.DWG_TYPE_ASSOCPATCHSURFACEACTIONBODY=560]="DWG_TYPE_ASSOCPATCHSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCPATHACTIONPARAM=561]="DWG_TYPE_ASSOCPATHACTIONPARAM",i[i.DWG_TYPE_ASSOCPERSSUBENTMANAGER=562]="DWG_TYPE_ASSOCPERSSUBENTMANAGER",i[i.DWG_TYPE_ASSOCPLANESURFACEACTIONBODY=563]="DWG_TYPE_ASSOCPLANESURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCPOINTREFACTIONPARAM=564]="DWG_TYPE_ASSOCPOINTREFACTIONPARAM",i[i.DWG_TYPE_ASSOCRESTOREENTITYSTATEACTIONBODY=565]="DWG_TYPE_ASSOCRESTOREENTITYSTATEACTIONBODY",i[i.DWG_TYPE_ASSOCREVOLVEDSURFACEACTIONBODY=566]="DWG_TYPE_ASSOCREVOLVEDSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCROTATEDDIMACTIONBODY=567]="DWG_TYPE_ASSOCROTATEDDIMACTIONBODY",i[i.DWG_TYPE_ASSOCSWEPTSURFACEACTIONBODY=568]="DWG_TYPE_ASSOCSWEPTSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCTRIMSURFACEACTIONBODY=569]="DWG_TYPE_ASSOCTRIMSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCVALUEDEPENDENCY=570]="DWG_TYPE_ASSOCVALUEDEPENDENCY",i[i.DWG_TYPE_ASSOCVARIABLE=571]="DWG_TYPE_ASSOCVARIABLE",i[i.DWG_TYPE_ASSOCVERTEXACTIONPARAM=572]="DWG_TYPE_ASSOCVERTEXACTIONPARAM",i[i.DWG_TYPE_BASEPOINTPARAMETERENTITY=573]="DWG_TYPE_BASEPOINTPARAMETERENTITY",i[i.DWG_TYPE_BLKREFOBJECTCONTEXTDATA=574]="DWG_TYPE_BLKREFOBJECTCONTEXTDATA",i[i.DWG_TYPE_BLOCKALIGNEDCONSTRAINTPARAMETER=575]="DWG_TYPE_BLOCKALIGNEDCONSTRAINTPARAMETER",i[i.DWG_TYPE_BLOCKALIGNMENTGRIP=576]="DWG_TYPE_BLOCKALIGNMENTGRIP",i[i.DWG_TYPE_BLOCKALIGNMENTPARAMETER=577]="DWG_TYPE_BLOCKALIGNMENTPARAMETER",i[i.DWG_TYPE_BLOCKANGULARCONSTRAINTPARAMETER=578]="DWG_TYPE_BLOCKANGULARCONSTRAINTPARAMETER",i[i.DWG_TYPE_BLOCKARRAYACTION=579]="DWG_TYPE_BLOCKARRAYACTION",i[i.DWG_TYPE_BLOCKBASEPOINTPARAMETER=580]="DWG_TYPE_BLOCKBASEPOINTPARAMETER",i[i.DWG_TYPE_BLOCKDIAMETRICCONSTRAINTPARAMETER=581]="DWG_TYPE_BLOCKDIAMETRICCONSTRAINTPARAMETER",i[i.DWG_TYPE_BLOCKFLIPACTION=582]="DWG_TYPE_BLOCKFLIPACTION",i[i.DWG_TYPE_BLOCKFLIPGRIP=583]="DWG_TYPE_BLOCKFLIPGRIP",i[i.DWG_TYPE_BLOCKFLIPPARAMETER=584]="DWG_TYPE_BLOCKFLIPPARAMETER",i[i.DWG_TYPE_BLOCKGRIPLOCATIONCOMPONENT=585]="DWG_TYPE_BLOCKGRIPLOCATIONCOMPONENT",i[i.DWG_TYPE_BLOCKHORIZONTALCONSTRAINTPARAMETER=586]="DWG_TYPE_BLOCKHORIZONTALCONSTRAINTPARAMETER",i[i.DWG_TYPE_BLOCKLINEARCONSTRAINTPARAMETER=587]="DWG_TYPE_BLOCKLINEARCONSTRAINTPARAMETER",i[i.DWG_TYPE_BLOCKLINEARGRIP=588]="DWG_TYPE_BLOCKLINEARGRIP",i[i.DWG_TYPE_BLOCKLINEARPARAMETER=589]="DWG_TYPE_BLOCKLINEARPARAMETER",i[i.DWG_TYPE_BLOCKLOOKUPACTION=590]="DWG_TYPE_BLOCKLOOKUPACTION",i[i.DWG_TYPE_BLOCKLOOKUPGRIP=591]="DWG_TYPE_BLOCKLOOKUPGRIP",i[i.DWG_TYPE_BLOCKLOOKUPPARAMETER=592]="DWG_TYPE_BLOCKLOOKUPPARAMETER",i[i.DWG_TYPE_BLOCKMOVEACTION=593]="DWG_TYPE_BLOCKMOVEACTION",i[i.DWG_TYPE_BLOCKPARAMDEPENDENCYBODY=594]="DWG_TYPE_BLOCKPARAMDEPENDENCYBODY",i[i.DWG_TYPE_BLOCKPOINTPARAMETER=595]="DWG_TYPE_BLOCKPOINTPARAMETER",i[i.DWG_TYPE_BLOCKPOLARGRIP=596]="DWG_TYPE_BLOCKPOLARGRIP",i[i.DWG_TYPE_BLOCKPOLARPARAMETER=597]="DWG_TYPE_BLOCKPOLARPARAMETER",i[i.DWG_TYPE_BLOCKPOLARSTRETCHACTION=598]="DWG_TYPE_BLOCKPOLARSTRETCHACTION",i[i.DWG_TYPE_BLOCKPROPERTIESTABLE=599]="DWG_TYPE_BLOCKPROPERTIESTABLE",i[i.DWG_TYPE_BLOCKPROPERTIESTABLEGRIP=600]="DWG_TYPE_BLOCKPROPERTIESTABLEGRIP",i[i.DWG_TYPE_BLOCKRADIALCONSTRAINTPARAMETER=601]="DWG_TYPE_BLOCKRADIALCONSTRAINTPARAMETER",i[i.DWG_TYPE_BLOCKREPRESENTATION=602]="DWG_TYPE_BLOCKREPRESENTATION",i[i.DWG_TYPE_BLOCKROTATEACTION=603]="DWG_TYPE_BLOCKROTATEACTION",i[i.DWG_TYPE_BLOCKROTATIONGRIP=604]="DWG_TYPE_BLOCKROTATIONGRIP",i[i.DWG_TYPE_BLOCKROTATIONPARAMETER=605]="DWG_TYPE_BLOCKROTATIONPARAMETER",i[i.DWG_TYPE_BLOCKSCALEACTION=606]="DWG_TYPE_BLOCKSCALEACTION",i[i.DWG_TYPE_BLOCKSTRETCHACTION=607]="DWG_TYPE_BLOCKSTRETCHACTION",i[i.DWG_TYPE_BLOCKUSERPARAMETER=608]="DWG_TYPE_BLOCKUSERPARAMETER",i[i.DWG_TYPE_BLOCKVERTICALCONSTRAINTPARAMETER=609]="DWG_TYPE_BLOCKVERTICALCONSTRAINTPARAMETER",i[i.DWG_TYPE_BLOCKVISIBILITYGRIP=610]="DWG_TYPE_BLOCKVISIBILITYGRIP",i[i.DWG_TYPE_BLOCKVISIBILITYPARAMETER=611]="DWG_TYPE_BLOCKVISIBILITYPARAMETER",i[i.DWG_TYPE_BLOCKXYGRIP=612]="DWG_TYPE_BLOCKXYGRIP",i[i.DWG_TYPE_BLOCKXYPARAMETER=613]="DWG_TYPE_BLOCKXYPARAMETER",i[i.DWG_TYPE_CAMERA=614]="DWG_TYPE_CAMERA",i[i.DWG_TYPE_CELLSTYLEMAP=615]="DWG_TYPE_CELLSTYLEMAP",i[i.DWG_TYPE_CONTEXTDATAMANAGER=616]="DWG_TYPE_CONTEXTDATAMANAGER",i[i.DWG_TYPE_CSACDOCUMENTOPTIONS=617]="DWG_TYPE_CSACDOCUMENTOPTIONS",i[i.DWG_TYPE_CURVEPATH=618]="DWG_TYPE_CURVEPATH",i[i.DWG_TYPE_DATALINK=619]="DWG_TYPE_DATALINK",i[i.DWG_TYPE_DATATABLE=620]="DWG_TYPE_DATATABLE",i[i.DWG_TYPE_DBCOLOR=621]="DWG_TYPE_DBCOLOR",i[i.DWG_TYPE_DETAILVIEWSTYLE=622]="DWG_TYPE_DETAILVIEWSTYLE",i[i.DWG_TYPE_DGNDEFINITION=623]="DWG_TYPE_DGNDEFINITION",i[i.DWG_TYPE_DGNUNDERLAY=624]="DWG_TYPE_DGNUNDERLAY",i[i.DWG_TYPE_DICTIONARYVAR=625]="DWG_TYPE_DICTIONARYVAR",i[i.DWG_TYPE_DICTIONARYWDFLT=626]="DWG_TYPE_DICTIONARYWDFLT",i[i.DWG_TYPE_DIMASSOC=627]="DWG_TYPE_DIMASSOC",i[i.DWG_TYPE_DMDIMOBJECTCONTEXTDATA=628]="DWG_TYPE_DMDIMOBJECTCONTEXTDATA",i[i.DWG_TYPE_DWFDEFINITION=629]="DWG_TYPE_DWFDEFINITION",i[i.DWG_TYPE_DWFUNDERLAY=630]="DWG_TYPE_DWFUNDERLAY",i[i.DWG_TYPE_DYNAMICBLOCKPROXYNODE=631]="DWG_TYPE_DYNAMICBLOCKPROXYNODE",i[i.DWG_TYPE_DYNAMICBLOCKPURGEPREVENTER=632]="DWG_TYPE_DYNAMICBLOCKPURGEPREVENTER",i[i.DWG_TYPE_EVALUATION_GRAPH=633]="DWG_TYPE_EVALUATION_GRAPH",i[i.DWG_TYPE_EXTRUDEDSURFACE=634]="DWG_TYPE_EXTRUDEDSURFACE",i[i.DWG_TYPE_FCFOBJECTCONTEXTDATA=635]="DWG_TYPE_FCFOBJECTCONTEXTDATA",i[i.DWG_TYPE_FIELD=636]="DWG_TYPE_FIELD",i[i.DWG_TYPE_FIELDLIST=637]="DWG_TYPE_FIELDLIST",i[i.DWG_TYPE_FLIPPARAMETERENTITY=638]="DWG_TYPE_FLIPPARAMETERENTITY",i[i.DWG_TYPE_FLIPACTIONENTITY=639]="DWG_TYPE_FLIPACTIONENTITY",i[i.DWG_TYPE_GEODATA=640]="DWG_TYPE_GEODATA",i[i.DWG_TYPE_GEOMAPIMAGE=641]="DWG_TYPE_GEOMAPIMAGE",i[i.DWG_TYPE_GEOPOSITIONMARKER=642]="DWG_TYPE_GEOPOSITIONMARKER",i[i.DWG_TYPE_GRADIENT_BACKGROUND=643]="DWG_TYPE_GRADIENT_BACKGROUND",i[i.DWG_TYPE_GROUND_PLANE_BACKGROUND=644]="DWG_TYPE_GROUND_PLANE_BACKGROUND",i[i.DWG_TYPE_HELIX=645]="DWG_TYPE_HELIX",i[i.DWG_TYPE_IBL_BACKGROUND=646]="DWG_TYPE_IBL_BACKGROUND",i[i.DWG_TYPE_IDBUFFER=647]="DWG_TYPE_IDBUFFER",i[i.DWG_TYPE_IMAGE=648]="DWG_TYPE_IMAGE",i[i.DWG_TYPE_IMAGEDEF=649]="DWG_TYPE_IMAGEDEF",i[i.DWG_TYPE_IMAGEDEF_REACTOR=650]="DWG_TYPE_IMAGEDEF_REACTOR",i[i.DWG_TYPE_IMAGE_BACKGROUND=651]="DWG_TYPE_IMAGE_BACKGROUND",i[i.DWG_TYPE_INDEX=652]="DWG_TYPE_INDEX",i[i.DWG_TYPE_LARGE_RADIAL_DIMENSION=653]="DWG_TYPE_LARGE_RADIAL_DIMENSION",i[i.DWG_TYPE_LAYERFILTER=654]="DWG_TYPE_LAYERFILTER",i[i.DWG_TYPE_LAYER_INDEX=655]="DWG_TYPE_LAYER_INDEX",i[i.DWG_TYPE_LAYOUTPRINTCONFIG=656]="DWG_TYPE_LAYOUTPRINTCONFIG",i[i.DWG_TYPE_LEADEROBJECTCONTEXTDATA=657]="DWG_TYPE_LEADEROBJECTCONTEXTDATA",i[i.DWG_TYPE_LIGHT=658]="DWG_TYPE_LIGHT",i[i.DWG_TYPE_LIGHTLIST=659]="DWG_TYPE_LIGHTLIST",i[i.DWG_TYPE_LINEARPARAMETERENTITY=660]="DWG_TYPE_LINEARPARAMETERENTITY",i[i.DWG_TYPE_LOFTEDSURFACE=661]="DWG_TYPE_LOFTEDSURFACE",i[i.DWG_TYPE_MATERIAL=662]="DWG_TYPE_MATERIAL",i[i.DWG_TYPE_MENTALRAYRENDERSETTINGS=663]="DWG_TYPE_MENTALRAYRENDERSETTINGS",i[i.DWG_TYPE_MESH=664]="DWG_TYPE_MESH",i[i.DWG_TYPE_MLEADEROBJECTCONTEXTDATA=665]="DWG_TYPE_MLEADEROBJECTCONTEXTDATA",i[i.DWG_TYPE_MLEADERSTYLE=666]="DWG_TYPE_MLEADERSTYLE",i[i.DWG_TYPE_MOVEACTIONENTITY=667]="DWG_TYPE_MOVEACTIONENTITY",i[i.DWG_TYPE_MOTIONPATH=668]="DWG_TYPE_MOTIONPATH",i[i.DWG_TYPE_MPOLYGON=669]="DWG_TYPE_MPOLYGON",i[i.DWG_TYPE_MTEXTATTRIBUTEOBJECTCONTEXTDATA=670]="DWG_TYPE_MTEXTATTRIBUTEOBJECTCONTEXTDATA",i[i.DWG_TYPE_MTEXTOBJECTCONTEXTDATA=671]="DWG_TYPE_MTEXTOBJECTCONTEXTDATA",i[i.DWG_TYPE_MULTILEADER=672]="DWG_TYPE_MULTILEADER",i[i.DWG_TYPE_NAVISWORKSMODEL=673]="DWG_TYPE_NAVISWORKSMODEL",i[i.DWG_TYPE_NAVISWORKSMODELDEF=674]="DWG_TYPE_NAVISWORKSMODELDEF",i[i.DWG_TYPE_NPOCOLLECTION=675]="DWG_TYPE_NPOCOLLECTION",i[i.DWG_TYPE_NURBSURFACE=676]="DWG_TYPE_NURBSURFACE",i[i.DWG_TYPE_OBJECT_PTR=677]="DWG_TYPE_OBJECT_PTR",i[i.DWG_TYPE_ORDDIMOBJECTCONTEXTDATA=678]="DWG_TYPE_ORDDIMOBJECTCONTEXTDATA",i[i.DWG_TYPE_PARTIAL_VIEWING_INDEX=679]="DWG_TYPE_PARTIAL_VIEWING_INDEX",i[i.DWG_TYPE_PDFDEFINITION=680]="DWG_TYPE_PDFDEFINITION",i[i.DWG_TYPE_PDFUNDERLAY=681]="DWG_TYPE_PDFUNDERLAY",i[i.DWG_TYPE_PERSUBENTMGR=682]="DWG_TYPE_PERSUBENTMGR",i[i.DWG_TYPE_PLANESURFACE=683]="DWG_TYPE_PLANESURFACE",i[i.DWG_TYPE_PLOTSETTINGS=684]="DWG_TYPE_PLOTSETTINGS",i[i.DWG_TYPE_POINTCLOUD=685]="DWG_TYPE_POINTCLOUD",i[i.DWG_TYPE_POINTCLOUDCOLORMAP=686]="DWG_TYPE_POINTCLOUDCOLORMAP",i[i.DWG_TYPE_POINTCLOUDDEF=687]="DWG_TYPE_POINTCLOUDDEF",i[i.DWG_TYPE_POINTCLOUDDEFEX=688]="DWG_TYPE_POINTCLOUDDEFEX",i[i.DWG_TYPE_POINTCLOUDDEF_REACTOR=689]="DWG_TYPE_POINTCLOUDDEF_REACTOR",i[i.DWG_TYPE_POINTCLOUDDEF_REACTOR_EX=690]="DWG_TYPE_POINTCLOUDDEF_REACTOR_EX",i[i.DWG_TYPE_POINTCLOUDEX=691]="DWG_TYPE_POINTCLOUDEX",i[i.DWG_TYPE_POINTPARAMETERENTITY=692]="DWG_TYPE_POINTPARAMETERENTITY",i[i.DWG_TYPE_POINTPATH=693]="DWG_TYPE_POINTPATH",i[i.DWG_TYPE_POLARGRIPENTITY=694]="DWG_TYPE_POLARGRIPENTITY",i[i.DWG_TYPE_RADIMLGOBJECTCONTEXTDATA=695]="DWG_TYPE_RADIMLGOBJECTCONTEXTDATA",i[i.DWG_TYPE_RADIMOBJECTCONTEXTDATA=696]="DWG_TYPE_RADIMOBJECTCONTEXTDATA",i[i.DWG_TYPE_RAPIDRTRENDERSETTINGS=697]="DWG_TYPE_RAPIDRTRENDERSETTINGS",i[i.DWG_TYPE_RASTERVARIABLES=698]="DWG_TYPE_RASTERVARIABLES",i[i.DWG_TYPE_RENDERENTRY=699]="DWG_TYPE_RENDERENTRY",i[i.DWG_TYPE_RENDERENVIRONMENT=700]="DWG_TYPE_RENDERENVIRONMENT",i[i.DWG_TYPE_RENDERGLOBAL=701]="DWG_TYPE_RENDERGLOBAL",i[i.DWG_TYPE_RENDERSETTINGS=702]="DWG_TYPE_RENDERSETTINGS",i[i.DWG_TYPE_REVOLVEDSURFACE=703]="DWG_TYPE_REVOLVEDSURFACE",i[i.DWG_TYPE_ROTATIONPARAMETERENTITY=704]="DWG_TYPE_ROTATIONPARAMETERENTITY",i[i.DWG_TYPE_ROTATEACTIONENTITY=705]="DWG_TYPE_ROTATEACTIONENTITY",i[i.DWG_TYPE_RTEXT=706]="DWG_TYPE_RTEXT",i[i.DWG_TYPE_SCALE=707]="DWG_TYPE_SCALE",i[i.DWG_TYPE_SCALEACTIONENTITY=708]="DWG_TYPE_SCALEACTIONENTITY",i[i.DWG_TYPE_SECTIONOBJECT=709]="DWG_TYPE_SECTIONOBJECT",i[i.DWG_TYPE_SECTIONVIEWSTYLE=710]="DWG_TYPE_SECTIONVIEWSTYLE",i[i.DWG_TYPE_SECTION_MANAGER=711]="DWG_TYPE_SECTION_MANAGER",i[i.DWG_TYPE_SECTION_SETTINGS=712]="DWG_TYPE_SECTION_SETTINGS",i[i.DWG_TYPE_SKYLIGHT_BACKGROUND=713]="DWG_TYPE_SKYLIGHT_BACKGROUND",i[i.DWG_TYPE_SOLID_BACKGROUND=714]="DWG_TYPE_SOLID_BACKGROUND",i[i.DWG_TYPE_SORTENTSTABLE=715]="DWG_TYPE_SORTENTSTABLE",i[i.DWG_TYPE_SPATIAL_FILTER=716]="DWG_TYPE_SPATIAL_FILTER",i[i.DWG_TYPE_SPATIAL_INDEX=717]="DWG_TYPE_SPATIAL_INDEX",i[i.DWG_TYPE_STRETCHACTIONENTITY=718]="DWG_TYPE_STRETCHACTIONENTITY",i[i.DWG_TYPE_SUN=719]="DWG_TYPE_SUN",i[i.DWG_TYPE_SUNSTUDY=720]="DWG_TYPE_SUNSTUDY",i[i.DWG_TYPE_SWEPTSURFACE=721]="DWG_TYPE_SWEPTSURFACE",i[i.DWG_TYPE_TABLE=722]="DWG_TYPE_TABLE",i[i.DWG_TYPE_TABLECONTENT=723]="DWG_TYPE_TABLECONTENT",i[i.DWG_TYPE_TABLEGEOMETRY=724]="DWG_TYPE_TABLEGEOMETRY",i[i.DWG_TYPE_TABLESTYLE=725]="DWG_TYPE_TABLESTYLE",i[i.DWG_TYPE_TEXTOBJECTCONTEXTDATA=726]="DWG_TYPE_TEXTOBJECTCONTEXTDATA",i[i.DWG_TYPE_TVDEVICEPROPERTIES=727]="DWG_TYPE_TVDEVICEPROPERTIES",i[i.DWG_TYPE_VISIBILITYGRIPENTITY=728]="DWG_TYPE_VISIBILITYGRIPENTITY",i[i.DWG_TYPE_VISIBILITYPARAMETERENTITY=729]="DWG_TYPE_VISIBILITYPARAMETERENTITY",i[i.DWG_TYPE_VISUALSTYLE=730]="DWG_TYPE_VISUALSTYLE",i[i.DWG_TYPE_WIPEOUT=731]="DWG_TYPE_WIPEOUT",i[i.DWG_TYPE_WIPEOUTVARIABLES=732]="DWG_TYPE_WIPEOUTVARIABLES",i[i.DWG_TYPE_XREFPANELOBJECT=733]="DWG_TYPE_XREFPANELOBJECT",i[i.DWG_TYPE_XYPARAMETERENTITY=734]="DWG_TYPE_XYPARAMETERENTITY",i[i.DWG_TYPE_BREAKDATA=735]="DWG_TYPE_BREAKDATA",i[i.DWG_TYPE_BREAKPOINTREF=736]="DWG_TYPE_BREAKPOINTREF",i[i.DWG_TYPE_FLIPGRIPENTITY=737]="DWG_TYPE_FLIPGRIPENTITY",i[i.DWG_TYPE_LINEARGRIPENTITY=738]="DWG_TYPE_LINEARGRIPENTITY",i[i.DWG_TYPE_ROTATIONGRIPENTITY=739]="DWG_TYPE_ROTATIONGRIPENTITY",i[i.DWG_TYPE_XYGRIPENTITY=740]="DWG_TYPE_XYGRIPENTITY",i[i.DWG_TYPE__3DLINE=741]="DWG_TYPE__3DLINE",i[i.DWG_TYPE_REPEAT=742]="DWG_TYPE_REPEAT",i[i.DWG_TYPE_ENDREP=743]="DWG_TYPE_ENDREP",i[i.DWG_TYPE_JUMP=744]="DWG_TYPE_JUMP",i[i.DWG_TYPE_LOAD=745]="DWG_TYPE_LOAD",i[i.DWG_TYPE_FREED=65533]="DWG_TYPE_FREED",i[i.DWG_TYPE_UNKNOWN_ENT=65534]="DWG_TYPE_UNKNOWN_ENT",i[i.DWG_TYPE_UNKNOWN_OBJ=65535]="DWG_TYPE_UNKNOWN_OBJ",i))(F||{}),Ou=Object.fromEntries(Object.entries(F).map(([i,t])=>[t,i])),qi=(i=>(i[i.DWG=0]="DWG",i[i.DXF=1]="DXF",i))(qi||{}),wn=(i=>(i[i.Line=1]="Line",i[i.CircularArc=2]="CircularArc",i[i.EllipticArc=3]="EllipticArc",i[i.Spline=4]="Spline",i))(wn||{}),qt=(i=>(i[i.ByLayer=192]="ByLayer",i[i.ByBlock=193]="ByBlock",i[i.Entities=194]="Entities",i[i.TrueColor=195]="TrueColor",i[i.ForegroundColor=197]="ForegroundColor",i[i.None=200]="None",i))(qt||{}),ds=192,hs=193,Bl=194,ki=195,us=200;function ms(i){if(i==null)return;let t=i.method,e=i.method!=null&&t!==0?t:i.rgb>>>24&255,n=i.index;if(i.rgb!=null&&e>=ds&&e<=us&&(i.rgb>>>24&255)===e)return i.rgb>>0;if(e===qt.ByLayer||n===256)return ds<<24>>0;if(e===qt.ByBlock||n===0)return hs<<24>>0;if(e===qt.None)return us<<24>>0;if(e===qt.TrueColor){let r=i.rgb!=null?i.rgb&16777215:void 0;if(r!=null)return(Bl<<24|r)>>0}return e===qt.ForegroundColor?(ki<<24|7)>>0:e===qt.Entities&&n>0&&n<256||n>0&&n<256?(ki<<24|n&255)>>0:hs<<24>>0}function Gl(i){if(i==null)return;let t=i.method,e=i.method!=null&&t!==0?t:i.rgb>>>24&255,n=i.index;if(!(e===qt.ByLayer||e===qt.ByBlock||e===qt.None||n===256)){if(e===qt.ForegroundColor)return 7;if(e===qt.TrueColor)return i.rgb==null?void 0:i.rgb&16777215;if(n>=1&&n<=255)return n;if(n!==0&&i.rgb!=null){let r=i.rgb&16777215;if(r!==0)return r}}}var kl="*MODEL_SPACE",Wl="*PAPER_SPACE",Ki=i=>i&&i.toUpperCase()==kl,zl=i=>i&&i.toUpperCase().startsWith(Wl),kt=i=>i.toString(16).toUpperCase(),bn=i=>{let t=new Array(i.length);for(let e=0;e<i.length;e++)t[e]=i[e].toString(16).toUpperCase().padStart(2,"0");return t.join("")},Yl=i=>{if(!i||i.length<98)return null;let t=new DataView(i.buffer,i.byteOffset,i.byteLength),e=a=>({x:t.getFloat64(a,!0),y:t.getFloat64(a+8,!0),z:t.getFloat64(a+16,!0)}),n=e(2),r=e(50);return[n.x,n.y,n.z,r.x,r.y,r.z].every(Number.isFinite)?{upperLeft:n,lowerRight:r}:null};function Vl(i,t){let e=0;for(;e<i.length;){let n=i[e];if(n<3||e+1+n>i.length)return!1;for(let r=e+1;r<=e+n;r++)if(i[r]>=t)return!1;e+=n+1}return!0}function Hl(i,t){if(i.length%4!==0)return!1;for(let e=0;e<i.length;e++)if(Math.abs(i[e])>t)return!1;return!0}var gs=class ys{constructor(t){St(this,"libredwg"),St(this,"layers",new Map),St(this,"ltypes",new Map),St(this,"classes",[]),St(this,"unknownEntityCount"),St(this,"invalidMeshCount"),this.libredwg=t,this.unknownEntityCount=0,this.invalidMeshCount=0}prepare(t,e=!1){(e||this.layers.size==0)&&(this.layers.clear(),t.tables.LAYER.entries.forEach(n=>{this.layers.set(n.handle,n.name)})),(e||this.ltypes.size==0)&&(this.ltypes.clear(),t.tables.LTYPE.entries.forEach(n=>{this.ltypes.set(n.handle,n.name)})),this.classes=t.classes,this.unknownEntityCount=0,this.invalidMeshCount=0}setClasses(t){this.classes=t}clear(){this.layers.clear(),this.ltypes.clear(),this.classes=[],this.unknownEntityCount=0,this.invalidMeshCount=0}convert(t){let e=this.libredwg,n=e.dwg_object_to_entity(t),r=e.dwg_object_to_entity_tio(t);if(n&&r){let a=this.getCommonAttrs(n),l=e.dwg_object_get_fixedtype(t);if(l==F.DWG_TYPE_3DFACE)return this.convert3dFace(r,a);if(l==F.DWG_TYPE_3DSOLID)return this.convertModelerGeometry(r,a,"3DSOLID");if(l==F.DWG_TYPE_REGION)return this.convertModelerGeometry(r,a,"REGION");if(l==F.DWG_TYPE_PLANESURFACE||l==F.DWG_TYPE_EXTRUDEDSURFACE||l==F.DWG_TYPE_LOFTEDSURFACE||l==F.DWG_TYPE_REVOLVEDSURFACE||l==F.DWG_TYPE_SWEPTSURFACE||l==F.DWG_TYPE_NURBSURFACE)return this.convertSurface(r,a,t);if(l==F.DWG_TYPE_ARC)return this.convertArc(r,a);if(l==F.DWG_TYPE_ARCALIGNEDTEXT)return this.convertArcAlignedText(r,a);if(l==F.DWG_TYPE_ATTDEF)return this.convertAttdef(r,a);if(l==F.DWG_TYPE_CIRCLE)return this.convertCircle(r,a);if(l==F.DWG_TYPE_DIMENSION_ALIGNED)return this.convertAlignedDimension(r,a);if(l==F.DWG_TYPE_DIMENSION_LINEAR)return this.convertRotatedDimension(r,a);if(l==F.DWG_TYPE_DIMENSION_ANG3PT)return this.convert3PointAngularDimension(r,a);if(l==F.DWG_TYPE_DIMENSION_ANG2LN)return this.convert2LineAngularDimension(r,a);if(l==F.DWG_TYPE_DIMENSION_DIAMETER)return this.convertDiameterDimension(r,a);if(l==F.DWG_TYPE_DIMENSION_ORDINATE)return this.convertOrdinateDimension(r,a);if(l==F.DWG_TYPE_DIMENSION_RADIUS)return this.convertRadiusDimension(r,a);if(l==F.DWG_TYPE_ELLIPSE)return this.convertEllise(r,a);if(l==F.DWG_TYPE_HATCH)return this.convertHatch(r,a);if(l==F.DWG_TYPE_IMAGE)return this.convertImage(r,a);if(l==F.DWG_TYPE_INSERT||l==F.DWG_TYPE_MINSERT)return this.convertInsert(r,a);if(l==F.DWG_TYPE_LEADER)return this.convertLeader(r,a);if(l==F.DWG_TYPE_LINE)return this.convertLine(r,a);if(l==F.DWG_TYPE_LWPOLYLINE)return this.convertLWPolyline(r,a);if(l==F.DWG_TYPE_MESH)return this.convertMesh(a,t);if(l==F.DWG_TYPE_MLINE)return this.convertMLine(r,a);if(l==F.DWG_TYPE_MULTILEADER)return this.convertMultiLeader(r,a);if(l==F.DWG_TYPE_MTEXT)return this.convertMText(r,a);if(l==F.DWG_TYPE_OLE2FRAME)return this.convertOle2Frame(r,a);if(l==F.DWG_TYPE_OLEFRAME)return this.convertOleFrame(r,a);if(l==F.DWG_TYPE_POINT)return this.convertPoint(r,a);if(l==F.DWG_TYPE_POLYLINE_2D)return this.convertPolyline2d(r,a,t);if(l==F.DWG_TYPE_POLYLINE_3D)return this.convertPolyline3d(r,a,t);if(l==F.DWG_TYPE_POLYLINE_PFACE)return this.convertPolylinePface(a,t);if(l==F.DWG_TYPE_PROXY_ENTITY)return this.convertProxyEntity(r,a,t);if(l==F.DWG_TYPE_RAY)return this.convertRay(r,a);if(l==F.DWG_TYPE_SECTIONOBJECT)return this.convertSection(r,a);if(l==F.DWG_TYPE_SHAPE)return this.convertShape(r,a);if(l==F.DWG_TYPE_SOLID)return this.convertSolid(r,a);if(l==F.DWG_TYPE_TRACE)return this.convertTrace(r,a);if(l==F.DWG_TYPE_SPLINE)return this.convertSpline(r,a);if(l==F.DWG_TYPE_TABLE)return this.convertTable(r,a);if(l==F.DWG_TYPE_TEXT)return this.convertText(r,a);if(l==F.DWG_TYPE_TOLERANCE)return this.convertTolerance(r,a);if(l==F.DWG_TYPE_VIEWPORT)return this.convertViewport(r,a);if(l==F.DWG_TYPE_WIPEOUT)return this.convertWipeout(r,a);if(l==F.DWG_TYPE_XLINE)return this.convertXline(r,a);if(l===F.DWG_TYPE_UNKNOWN_ENT){let d=e.dwg_object_get_dxfname(t),h=this.getOriginalDxfName(e.dwg_object_get_type(t));if(this.isAcisSurfaceDxfName(d)||this.isAcisSurfaceDxfName(h))return this.convertSurface(r,a,t);this.unknownEntityCount++;try{let u=e.dwg_entity_get_preview(t);if(u&&u.length)return{type:"ACAD_PROXY_ENTITY",...a,originalDxfName:d||h,graphicsBytes:new Uint8Array(u)}}catch{}}}}convert3dFace(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"corner1"),a=n.dwg_dynapi_entity_data(t,"corner2"),l=n.dwg_dynapi_entity_data(t,"corner3"),d=n.dwg_dynapi_entity_data(t,"corner4"),h=n.dwg_dynapi_entity_data(t,"invis_flags");return{type:"3DFACE",...e,corner1:r,corner2:a,corner3:l,corner4:d,flag:h}}isAcisSurfaceDxfName(t){return!!t&&ys.ACIS_SURFACE_DXF_NAMES.has(t)}readIsolineDensity(t,e){let n=this.libredwg.dwg_dynapi_entity_data(t,e);if(typeof n!="number"||!Number.isFinite(n))return;let r=Math.round(n);if(!(r<0||r>64))return r}convertSurface(t,e,n){let r=this.convertModelerGeometry(t,e,"SURFACE");if(!r.sabBytes&&!r.data){let a=this.libredwg.dwg_object_get_acds_sab(n);a?(r.sabBytes=a,r.version||(r.version=2)):console.warn("Missing SURFACE AcDs payload, handle:",e.handle)}return r.uIsolineDensity=this.readIsolineDensity(t,"u_isolines")??6,r.vIsolineDensity=this.readIsolineDensity(t,"v_isolines")??6,r}convertModelerGeometry(t,e,n){let r=this.libredwg,a=r.dwg_dynapi_entity_data(t,"version"),l=r.dwg_dynapi_entity_data(t,"acis_empty"),d=r.dwg_dynapi_entity_data(t,"acis_data"),h=r.dwg_dynapi_entity_data(t,"sab_size"),u=r.dwg_dynapi_entity_data(t,"has_revision_guid"),p=r.dwg_dynapi_entity_data(t,"history_id"),y=r.dwg_ref_get_id(p),m=n==="3DSOLID"?{...e,type:n,subclassMarker:"AcDb3dSolid"}:n==="SURFACE"?{...e,type:n,subclassMarker:"AcDbSurface"}:{...e,type:n,subclassMarker:"AcDbModelerGeometry"};a&&(m.version=a),m.satCache=l;let g=Number.isSafeInteger(h)&&h>0;if((g||(a??0)>=2)&&(d||g))try{if(!d||!g)throw new RangeError(`Invalid ${n} SAB pointer or size`);m.sabBytes=r.dwg_copy_bytes_from_heap(d,h)}catch(M){console.warn(`Malformed ${n} SAB data, handle:`,e.handle,M)}else d&&(m.data=r.UTF8ToString(d));if(u){let M=r.dwg_dynapi_entity_field_offset(t,"revision_guid");if(M>=0){let A=r.UTF8ToString(t+M,38);A&&(m.guid=A)}}return y&&(m.historyObjectSoftId=y),m}convertArc(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"center"),a=n.dwg_dynapi_entity_data(t,"radius"),l=n.dwg_dynapi_entity_data(t,"thickness"),d=n.dwg_dynapi_entity_data(t,"extrusion"),h=n.dwg_dynapi_entity_data(t,"start_angle"),u=n.dwg_dynapi_entity_data(t,"end_angle");return{type:"ARC",...e,thickness:l,center:r,radius:a,startAngle:h,endAngle:u,extrusionDirection:d}}convertArcAlignedText(t,e){let n=this.libredwg,r=(u,p=0)=>{let y=n.dwg_dynapi_entity_data(t,u);if(typeof y=="number"&&Number.isFinite(y))return y;if(typeof y=="string"&&y.trim()!==""){let m=Number(y);if(Number.isFinite(m))return m}return p},a=n.dwg_dynapi_entity_data(t,"center"),l=n.dwg_dynapi_entity_data(t,"extrusion"),d=n.dwg_dynapi_entity_data(t,"arc_handle"),h=r("xscale",1);return{type:"ARCALIGNEDTEXT",...e,text:n.dwg_dynapi_entity_data(t,"text_value")??"",textSize:r("text_size"),xScale:h>0?h:1,characterSpacing:r("char_spacing"),styleName:n.dwg_dynapi_entity_data(t,"style")??"",fontName:n.dwg_dynapi_entity_data(t,"font_name")??"",bigFontName:n.dwg_dynapi_entity_data(t,"bigfont_name")??"",offsetFromArc:r("offset_from_arc"),rightOffset:r("right_offset"),leftOffset:r("left_offset"),center:a??{x:0,y:0,z:0},radius:n.dwg_dynapi_entity_data(t,"radius")??0,startAngle:n.dwg_dynapi_entity_data(t,"start_angle")??0,endAngle:n.dwg_dynapi_entity_data(t,"end_angle")??0,extrusionDirection:l??{x:0,y:0,z:1},rawTextColor:n.dwg_dynapi_entity_data(t,"color")??256,characterSet:n.dwg_dynapi_entity_data(t,"character_set")??0,pitchAndFamily:n.dwg_dynapi_entity_data(t,"pitch_and_family")??0,isShx:(n.dwg_dynapi_entity_data(t,"is_shx")??0)!==0,isBold:(n.dwg_dynapi_entity_data(t,"is_bold")??0)!==0,isItalic:(n.dwg_dynapi_entity_data(t,"is_italic")??0)!==0,isUnderlined:(n.dwg_dynapi_entity_data(t,"is_underlined")??0)!==0,alignment:n.dwg_dynapi_entity_data(t,"alignment")??0,isReverse:(n.dwg_dynapi_entity_data(t,"is_reverse")??0)!==0,wizardFlag:n.dwg_dynapi_entity_data(t,"wizard_flag")??0,textPosition:n.dwg_dynapi_entity_data(t,"text_position")??1,textDirection:n.dwg_dynapi_entity_data(t,"text_direction")??1,arcHandle:d?n.dwg_ref_get_id(d)??"":""}}convertEmbeddedMText(t,e){let n=this.libredwg,r=n.dwg_dynapi_subclass_data(t,e,"attachment"),a=n.dwg_dynapi_subclass_data(t,e,"ins_pt"),l=n.dwg_dynapi_subclass_data(t,e,"x_axis_dir"),d=n.dwg_dynapi_subclass_data(t,e,"rect_height"),h=n.dwg_dynapi_subclass_data(t,e,"rect_width"),u=n.dwg_dynapi_subclass_data(t,e,"extents_height"),p=n.dwg_dynapi_subclass_data(t,e,"extents_width");return{insertionPoint:a,rectHeight:d,rectWidth:h,extentsHeight:u,extentsWidth:p,attachmentPoint:r,direction:l}}convertAttdef(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"default_value"),a=this.convertTextBase(t);a.text=r;let l=n.dwg_dynapi_entity_data(t,"prompt"),d=n.dwg_dynapi_entity_data(t,"tag"),h=n.dwg_dynapi_entity_data(t,"flags"),u=n.dwg_dynapi_entity_data(t,"field_length"),p=n.dwg_dynapi_entity_data(t,"lock_position_flag"),y=n.dwg_dynapi_entity_data(t,"keep_duplicate_records"),m=n.dwg_dynapi_entity_data(t,"is_really_locked"),g=n.dwg_dynapi_entity_data(t,"mtext_type"),E=n.dwg_dynapi_entity_data(t,"alignment_pt");return{type:"ATTDEF",...e,text:this.convertTextBase(t),prompt:l,tag:d,flags:h,fieldLength:u,lockPositionFlag:p>0,duplicateRecordCloningFlag:y>0,mtextFlag:g,isReallyLocked:m>0,alignmentPoint:E,annotationScale:1,attrTag:"",mtext:this.convertEmbeddedMText(t,"ATTDEF_mtext")}}convertAttrib(t,e){let n=this.libredwg,r=this.convertTextBase(t),a=n.dwg_dynapi_entity_data(t,"tag"),l=n.dwg_dynapi_entity_data(t,"flags"),d=n.dwg_dynapi_entity_data(t,"field_length"),h=n.dwg_dynapi_entity_data(t,"lock_position_flag"),u=n.dwg_dynapi_entity_data(t,"keep_duplicate_records"),p=n.dwg_dynapi_entity_data(t,"mtext_type"),y=n.dwg_dynapi_entity_data(t,"is_really_locked"),m=n.dwg_dynapi_entity_data(t,"alignment_pt");return{type:"ATTRIB",...e,text:r,tag:a,flags:l,fieldLength:d,lockPositionFlag:!!h,duplicateRecordCloningFlag:!!u,mtextFlag:p,isReallyLocked:!!y,numberOfSecondaryAttrs:0,secondaryAttrsHardId:"0",alignmentPoint:{...m,z:0},annotationScale:1,attrTag:"",mtext:this.convertEmbeddedMText(t,"ATTDEF_mtext")}}convertCircle(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"center"),a=n.dwg_dynapi_entity_data(t,"radius"),l=n.dwg_dynapi_entity_data(t,"thickness"),d=n.dwg_dynapi_entity_data(t,"extrusion");return{type:"CIRCLE",...e,thickness:l,center:r,radius:a,extrusionDirection:d}}convertAlignedDimension(t,e){return this.convertLinearOrAlignedDimension(t,e,"AcDbAlignedDimension")}convertRotatedDimension(t,e){return this.convertLinearOrAlignedDimension(t,e,"AcDbRotatedDimension")}convertLinearOrAlignedDimension(t,e,n){let r=this.libredwg,a=this.getDimensionCommonAttrs(t),l=r.dwg_dynapi_entity_data(t,"clone_ins_pt"),d=r.dwg_dynapi_entity_data(t,"xline1_pt"),h=r.dwg_dynapi_entity_data(t,"xline2_pt"),u=n==="AcDbRotatedDimension"?r.dwg_dynapi_entity_data(t,"dim_rotation"):0,p=r.dwg_dynapi_entity_data(t,"oblique_angle");return{subclassMarker:n,...e,...a,insertionPoint:l,subDefinitionPoint1:d,subDefinitionPoint2:h,rotationAngle:u??0,obliqueAngle:p}}convert3PointAngularDimension(t,e){let n=this.libredwg,r=this.getDimensionCommonAttrs(t),a=n.dwg_dynapi_entity_data(t,"xline1_pt"),l=n.dwg_dynapi_entity_data(t,"xline2_pt"),d=n.dwg_dynapi_entity_data(t,"center_pt"),h=n.dwg_dynapi_entity_data(t,"xline2end_pt");return{subclassMarker:"AcDb3PointAngularDimension",...e,...r,subDefinitionPoint1:a,subDefinitionPoint2:l,centerPoint:d,arcPoint:h}}convert2LineAngularDimension(t,e){let n=this.libredwg,r=this.getDimensionCommonAttrs(t),a=n.dwg_dynapi_entity_data(t,"xline1start_pt"),l=n.dwg_dynapi_entity_data(t,"xline1end_pt"),d=n.dwg_dynapi_entity_data(t,"xline2start_pt"),h=n.dwg_dynapi_entity_data(t,"xline2end_pt"),u=n.dwg_dynapi_entity_data(t,"def_pt");return h&&(r.definitionPoint=h),{subclassMarker:"AcDb2LineAngularDimension",...e,...r,subDefinitionPoint1:a??l??u??h,subDefinitionPoint2:d??h??u??l,centerPoint:u??d??l??h,arcPoint:h??r.definitionPoint}}convertDiameterDimension(t,e){let n=this.libredwg,r=this.getDimensionCommonAttrs(t),a=n.dwg_dynapi_entity_data(t,"first_arc_pt"),l=n.dwg_dynapi_entity_data(t,"leader_len");return{subclassMarker:"AcDbDiametricDimension",...e,...r,centerPoint:a,leaderLength:l}}convertOrdinateDimension(t,e){let n=this.libredwg,r=this.getDimensionCommonAttrs(t),a=n.dwg_dynapi_entity_data(t,"feature_location_pt"),l=n.dwg_dynapi_entity_data(t,"leader_endpt");return{subclassMarker:"AcDbOrdinateDimension",...e,...r,subDefinitionPoint1:a,subDefinitionPoint2:l}}convertRadiusDimension(t,e){let n=this.libredwg,r=this.getDimensionCommonAttrs(t),a=n.dwg_dynapi_entity_data(t,"first_arc_pt"),l=n.dwg_dynapi_entity_data(t,"leader_len");return{subclassMarker:"AcDbRadialDimension",...e,...r,centerPoint:a,leaderLength:l}}convertEllise(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"center"),a=n.dwg_dynapi_entity_data(t,"sm_axis"),l=n.dwg_dynapi_entity_data(t,"extrusion"),d=n.dwg_dynapi_entity_data(t,"axis_ratio"),h=n.dwg_dynapi_entity_data(t,"start_angle"),u=n.dwg_dynapi_entity_data(t,"end_angle");return{type:"ELLIPSE",...e,center:r,majorAxisEndPoint:a,extrusionDirection:l,axisRatio:d,startAngle:h,endAngle:u}}convertHatch(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"extrusion"),a=n.dwg_dynapi_entity_data(t,"name"),l=n.dwg_dynapi_entity_data(t,"is_solid_fill"),d=n.dwg_dynapi_entity_data(t,"is_associative"),h=n.dwg_dynapi_entity_data(t,"num_paths"),u=n.dwg_dynapi_entity_data(t,"paths"),p=n.dwg_ptr_to_hatch_path_array(u,h),y=n.dwg_dynapi_entity_data(t,"style"),m=n.dwg_dynapi_entity_data(t,"pattern_type"),g=n.dwg_dynapi_entity_data(t,"angle"),E=n.dwg_dynapi_entity_data(t,"scale_spacing"),M=n.dwg_dynapi_entity_data(t,"num_deflines"),A=n.dwg_dynapi_entity_data(t,"deflines"),b=n.dwg_ptr_to_hatch_defline_array(A,M),R=n.dwg_dynapi_entity_data(t,"pixel_size"),T=n.dwg_dynapi_entity_data(t,"num_seeds"),I=n.dwg_dynapi_entity_data(t,"seeds"),L=n.dwg_ptr_to_point2d_array(I,T),O={...e,extrusionDirection:r,patternName:a,solidFill:l?zi.SolidFill:zi.PatternFill,associativity:d?Yi.Associative:Yi.NonAssociative,numberOfBoundaryPaths:h,boundaryPaths:this.convertHatchBoundaryPaths(p),hatchStyle:y,patternType:m,patternAngle:g,patternScale:E,numberOfDefinitionLines:M,definitionLines:b.map(D=>({angle:D.angle,base:D.pt0,offset:D.offset,numberOfDashLengths:D.dashes.length,dashLengths:D.dashes})),pixelSize:R,numberOfSeedPoints:T,seedPoints:L};if(n.dwg_dynapi_entity_data(t,"is_gradient_fill")>0){let D=n.dwg_dynapi_entity_data(t,"gradient_name"),et=n.dwg_dynapi_entity_data(t,"gradient_angle"),st=n.dwg_dynapi_entity_data(t,"gradient_shift"),_t=n.dwg_dynapi_entity_data(t,"gradient_tint"),ht=n.dwg_dynapi_entity_data(t,"single_color_gradient"),yt=n.dwg_dynapi_entity_data(t,"colors"),P=n.dwg_ptr_to_hatch_gradient_color_array(yt,ht==1?1:2);return{type:"HATCH",...O,gradientFlag:ps.Gradient,gradientColorFlag:ht==1?Vi.OneColor:Vi.TwoColor,gradientName:D,gradientRotation:et,gradientDefinition:st,colorTint:_t,gradientColors:P}}else return{type:"HATCH",...O}}convertHatchBoundaryPaths(t){return t.filter(n=>n.num_segs_or_paths>0).map(n=>{let r={boundaryPathTypeFlag:n.flag};if(n.flag&2)return{...r,hasBulge:n.bulges_present,isClosed:n.closed,numberOfVertices:n.num_segs_or_paths,vertices:n.polyline_paths.map(a=>({x:a.point.x,y:a.point.y,bulge:a.bulge}))};{let a=n.segs.map(l=>{if(l.curve_type==wn.Line)return{type:Tn.Line,start:l.first_endpoint,end:l.second_endpoint};if(l.curve_type==wn.CircularArc)return{type:Tn.Circular,center:l.center,radius:l.radius,startAngle:l.start_angle,endAngle:l.end_angle,isCCW:l.is_ccw};if(l.curve_type==wn.EllipticArc)return{type:Tn.Elliptic,center:l.center,end:l.endpoint,lengthOfMinorAxis:l.minor_major_ratio,startAngle:l.start_angle,endAngle:l.end_angle,isCCW:l.is_ccw};if(l.curve_type==wn.Spline)return{type:Tn.Spline,degree:l.degree,isRational:l.is_rational,isPeriodic:l.is_periodic,numberOfKnots:l.num_knots,numberOfControlPoints:l.num_control_points,knots:l.knots,controlPoints:l.control_points,numberOfFitData:l.num_fitpts,fitDatum:l.fitpts,startTangent:l.start_tangent,endTangent:l.end_tangent}}).filter(l=>l!=null);return{...r,numberOfEdges:a.length,edges:a}}})}convertImage(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"class_version"),a=n.dwg_dynapi_entity_data(t,"pt0"),l=n.dwg_dynapi_entity_data(t,"uvec"),d=n.dwg_dynapi_entity_data(t,"vvec"),h=n.dwg_dynapi_entity_data(t,"image_size"),u=n.dwg_dynapi_entity_data(t,"display_props"),p=n.dwg_dynapi_entity_data(t,"clipping"),y=n.dwg_dynapi_entity_data(t,"brightness"),m=n.dwg_dynapi_entity_data(t,"contrast"),g=n.dwg_dynapi_entity_data(t,"fade"),E=n.dwg_dynapi_entity_data(t,"clip_mode"),M=n.dwg_dynapi_entity_data(t,"clip_boundary_type"),A=n.dwg_dynapi_entity_data(t,"num_clip_verts"),b=n.dwg_dynapi_entity_data(t,"clip_verts"),R=n.dwg_ptr_to_point3d_array(b,A),T=n.dwg_dynapi_entity_data(t,"imagedef"),I=n.dwg_ref_get_id(T)??"",L=n.dwg_dynapi_entity_data(t,"imagedefreactor"),O=n.dwg_ref_get_id(L)??"";return{type:"IMAGE",...e,version:r,position:a,uPixel:l,vPixel:d,imageSize:h,imageDefHandle:I,flags:u,clipping:p,brightness:y,contrast:m,fade:g,imageDefReactorHandle:O,clippingBoundaryType:M,countBoundaryPoints:A,clippingBoundaryPath:R,clipMode:E}}convertInsert(t,e){let n=this.libredwg,r="",a=n.dwg_dynapi_entity_data(t,"block_header");if(a){let A=n.dwg_ref_get_object(a);if(A){let b=n.dwg_object_to_object_tio(A);b&&(r=n.dwg_entity_block_header_get_block(b).name)}}r||(r=n.dwg_dynapi_entity_data(t,"block_name"));let l=n.dwg_dynapi_entity_data(t,"ins_pt"),d=n.dwg_dynapi_entity_data(t,"scale"),h=n.dwg_dynapi_entity_data(t,"rotation"),u=n.dwg_dynapi_entity_data(t,"num_cols"),p=n.dwg_dynapi_entity_data(t,"num_rows"),y=n.dwg_dynapi_entity_data(t,"col_spacing"),m=n.dwg_dynapi_entity_data(t,"row_spacing"),g=n.dwg_dynapi_entity_data(t,"extrusion"),E=n.dwg_entity_insert_get_attribs(t),M=[];return E.forEach(A=>{let b=n.dwg_object_to_entity(A),R=n.dwg_object_to_entity_tio(A);if(b&&R){let T=this.getCommonAttrs(b);n.dwg_object_get_fixedtype(A)==F.DWG_TYPE_ATTRIB&&M.push(this.convertAttrib(R,T))}}),{type:"INSERT",...e,name:r,insertionPoint:l,xScale:d?d.x:1,yScale:d?d.y:1,zScale:d?d.z:1,rotation:h,columnCount:u||1,rowCount:p||1,columnSpacing:y||0,rowSpacing:m||0,extrusionDirection:g,attribs:M}}convertLeader(t,e){let n=this.libredwg,r="";try{r=n.dwg_entity_get_dimstyle_name(t)||""}catch{r=""}let l=n.dwg_dynapi_entity_data(t,"arrowhead_on")>0,d=n.dwg_dynapi_entity_data(t,"path_type"),h=n.dwg_dynapi_entity_data(t,"annot_type"),u=n.dwg_dynapi_entity_data(t,"hookline_dir"),p=n.dwg_dynapi_entity_data(t,"hookline_on"),y=n.dwg_dynapi_entity_data(t,"box_height"),m=n.dwg_dynapi_entity_data(t,"box_width"),g=n.dwg_dynapi_entity_data(t,"num_points"),E=n.dwg_dynapi_entity_data(t,"points"),M=g>0?n.dwg_ptr_to_point3d_array(E,g):[],A=n.dwg_dynapi_entity_data(t,"byblock_color"),b=n.dwg_dynapi_entity_data(t,"extrusion"),R=n.dwg_dynapi_entity_data(t,"x_direction"),T=n.dwg_dynapi_entity_data(t,"inspt_offset"),I=n.dwg_dynapi_entity_data(t,"endptproj");return{type:"LEADER",...e,styleName:r,isArrowheadEnabled:l,isSpline:d>0,leaderCreationFlag:h,isHooklineSameDirection:u>0,isHooklineExists:p>0,textHeight:y,textWidth:m,numberOfVertices:g,vertices:M,byBlockColor:A,normal:b,horizontalDirection:R,offsetFromBlock:T,offsetFromAnnotation:I}}convertLine(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"start"),a=n.dwg_dynapi_entity_data(t,"end"),l=n.dwg_dynapi_entity_data(t,"thickness"),d=n.dwg_dynapi_entity_data(t,"extrusion");return{type:"LINE",...e,thickness:l,startPoint:r,endPoint:a,extrusionDirection:d}}convertLWPolyline(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"num_points"),a=n.dwg_dynapi_entity_data(t,"flag"),l=n.dwg_dynapi_entity_data(t,"const_width"),d=n.dwg_dynapi_entity_data(t,"elevation"),h=n.dwg_dynapi_entity_data(t,"thickness"),u=n.dwg_dynapi_entity_data(t,"extrusion"),p=[],y=n.dwg_dynapi_entity_data(t,"num_points"),m=n.dwg_dynapi_entity_data(t,"points"),g=n.dwg_ptr_to_point2d_array(m,y),E=n.dwg_dynapi_entity_data(t,"num_bulges"),M=n.dwg_dynapi_entity_data(t,"bulges"),A=n.dwg_ptr_to_double_array(M,E),b=n.dwg_dynapi_entity_data(t,"num_widths")??0,R=n.dwg_dynapi_entity_data(t,"widths"),T=b>0&&R?n.dwg_ptr_to_double_array(R,b*2):[];return g.forEach((I,L)=>{let O={id:L,x:I.x,y:I.y,bulge:A.length>L?A[L]:0};L<b&&T.length>=(L+1)*2&&(O.startWidth=T[L*2],O.endWidth=T[L*2+1]),p.push(O)}),{type:"LWPOLYLINE",...e,numberOfVertices:r,flag:a,constantWidth:l,elevation:d,thickness:h,extrusionDirection:u,vertices:p}}convertMLine(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"scale"),a=n.dwg_dynapi_entity_data(t,"flags"),l=n.dwg_dynapi_entity_data(t,"justification"),d=n.dwg_dynapi_entity_data(t,"base_point"),h=n.dwg_dynapi_entity_data(t,"extrusion"),u=n.dwg_dynapi_entity_data(t,"num_lines"),p=n.dwg_dynapi_entity_data(t,"num_verts"),y=n.dwg_dynapi_entity_data(t,"verts"),m=n.dwg_ptr_to_mline_vertex_array(y,p),g=[];return m.forEach(E=>{g.push({vertex:E.vertex,vertexDirection:E.vertex_direction,miterDirection:E.miter_direction,numberOfLines:E.num_lines,lines:E.lines.map(M=>({numberOfSegmentParams:M.num_segparms,segmentParams:M.segparms,numberOfAreaFillParams:M.num_areafillparms,areaFillParams:M.areafillparms}))})}),{type:"MLINE",...e,scale:r,flags:a,justification:l,startPoint:d,extrusionDirection:h,numberOfLines:u,numberOfVertices:p,vertices:g,mlineStyle:""}}convertMultiLeader(t,e){let n=this.libredwg,r=_=>n.dwg_dynapi_entity_data(t,_),a=(_,xt,vt)=>n.dwg_dynapi_subclass_data(_,xt,vt),l=_=>n.dwg_ref_get_id(_),d=_=>_>0,h=_=>_!=null?ms(_):void 0,u=r("class_version"),p=l(r("mleaderstyle")),y=r("flags"),m=r("type"),g=h(r("line_color")),E=l(r("line_ltype")),M=r("line_linewt"),A=d(r("has_landing")),b=d(r("has_dogleg")),R=r("landing_dist"),T=l(r("arrow_handle")),I=r("arrow_size"),L=r("style_content"),O=l(r("text_style")),k=r("text_left"),D=r("text_right"),et=r("text_angletype"),st=r("text_alignment"),_t=h(r("text_color")),ht=d(r("has_text_frame")),yt=l(r("block_style")),P=h(r("block_color")),$=r("block_scale"),ut=r("block_rotation"),J=r("style_attachment"),at=d(r("is_annotative")),it=d(r("is_neg_textdir")),nt=r("ipe_alignment"),j=r("justification"),Mt=r("attach_dir"),V=r("attach_bottom"),Y=r("attach_top"),U=r("scale_factor"),X=r("num_arrowheads"),B=r("arrowheads"),H=n.dwg_dynapi_subclass_size("LEADER_ArrowHead"),ot=[];for(let _=0;_<X;_++){let xt=B+_*H;ot.push({index:a(xt,"LEADER_ArrowHead","is_default"),handle:l(a(xt,"LEADER_ArrowHead","arrowhead"))??""})}let ft=r("num_blocklabels"),q=r("blocklabels"),zt=n.dwg_dynapi_subclass_size("LEADER_BlockLabel"),At=[];for(let _=0;_<ft;_++){let xt=q+_*zt;At.push({id:l(a(xt,"LEADER_BlockLabel","attdef")),index:a(xt,"LEADER_BlockLabel","ui_index"),width:a(xt,"LEADER_BlockLabel","width"),text:a(xt,"LEADER_BlockLabel","label_text")})}let Et=t+n.dwg_dynapi_entity_field_offset(t,"ctx"),ct=Et+n.dwg_dynapi_subclass_field_offset("MLEADER_AnnotContext","content"),_e=a(Et,"MLEADER_AnnotContext","scale_factor"),Ce=a(Et,"MLEADER_AnnotContext","content_base"),ae=a(Et,"MLEADER_AnnotContext","landing_gap"),ln=a(Et,"MLEADER_AnnotContext","attach_dir"),cn=a(Et,"MLEADER_AnnotContext","text_height"),dn=a(Et,"MLEADER_AnnotContext","arrow_size"),hn=a(Et,"MLEADER_AnnotContext","text_left"),un=a(Et,"MLEADER_AnnotContext","text_right"),fn=a(Et,"MLEADER_AnnotContext","text_angletype"),pn=a(Et,"MLEADER_AnnotContext","text_alignment"),Ve=d(a(Et,"MLEADER_AnnotContext","has_content_txt")),Pe=d(a(Et,"MLEADER_AnnotContext","has_content_blk")),_n=a(Et,"MLEADER_AnnotContext","base"),me=a(Et,"MLEADER_AnnotContext","base_dir"),ne=a(Et,"MLEADER_AnnotContext","base_vert"),gt=d(a(Et,"MLEADER_AnnotContext","is_normal_reversed")),He,ge,Zt,Ie,Re,Jt,ye,ie,Le,ve,Xe,Yt,De,tt,$e,Ne,Ee,qe,Ke,Fn,re;if(Ve){let _=a(ct,"MLEADER_Content_MText","alignment");_!=null&&_!==0&&(j=_),ge=a(ct,"MLEADER_Content_MText","normal"),ye=a(ct,"MLEADER_Content_MText","location"),Zt=a(ct,"MLEADER_Content_MText","rotation"),ie=a(ct,"MLEADER_Content_MText","direction"),Ie=a(ct,"MLEADER_Content_MText","width"),Re=a(ct,"MLEADER_Content_MText","line_spacing_factor"),Jt=a(ct,"MLEADER_Content_MText","line_spacing_style"),He=a(ct,"MLEADER_Content_MText","flow"),Le=h(a(ct,"MLEADER_Content_MText","bg_color")),ve=a(ct,"MLEADER_Content_MText","bg_scale"),Xe=a(ct,"MLEADER_Content_MText","bg_transparency"),De=d(a(ct,"MLEADER_Content_MText","is_bg_fill")),Yt=d(a(ct,"MLEADER_Content_MText","is_bg_mask_fill")),tt=a(ct,"MLEADER_Content_MText","col_type"),$e=d(a(ct,"MLEADER_Content_MText","is_height_auto")),Ne=a(ct,"MLEADER_Content_MText","col_width"),Ee=a(ct,"MLEADER_Content_MText","col_gutter"),qe=d(a(ct,"MLEADER_Content_MText","is_col_flow_reversed"));let xt=a(ct,"MLEADER_Content_MText","num_col_sizes"),vt=a(ct,"MLEADER_Content_MText","col_sizes");xt>0&&(Ke=n.dwg_ptr_to_double_array(vt,xt)[0]),Fn=d(a(ct,"MLEADER_Content_MText","word_break")),re=a(ct,"MLEADER_Content_MText","default_text")}let xe;if(Pe){let _=a(ct,"MLEADER_Content_Block","transform");xe={blockContentId:l(a(ct,"MLEADER_Content_Block","block_table")),normal:a(ct,"MLEADER_Content_Block","normal"),position:a(ct,"MLEADER_Content_Block","location"),scale:a(ct,"MLEADER_Content_Block","scale"),rotation:a(ct,"MLEADER_Content_Block","rotation"),color:h(a(ct,"MLEADER_Content_Block","color")),transformationMatrix:_?n.dwg_ptr_to_double_array(_,16):void 0}}let Mi=a(Et,"MLEADER_AnnotContext","num_leaders"),Si=a(Et,"MLEADER_AnnotContext","leaders"),Bn=n.dwg_dynapi_subclass_size("LEADER_Node"),Ai=n.dwg_dynapi_subclass_size("LEADER_Line"),mn=n.dwg_dynapi_subclass_size("LEADER_Break"),gn=[];for(let _=0;_<Mi;_++){let xt=Si+_*Bn,vt=d(a(xt,"LEADER_Node","has_lastleaderlinepoint")),Gn=d(a(xt,"LEADER_Node","has_dogleg")),Ti=a(xt,"LEADER_Node","num_breaks"),wi=a(xt,"LEADER_Node","breaks"),yn=[];for(let oe=0;oe<Ti;oe++){let Tt=wi+oe*mn;yn.push({start:a(Tt,"LEADER_Break","start"),end:a(Tt,"LEADER_Break","end")})}let bi=a(xt,"LEADER_Node","num_lines"),Ci=a(xt,"LEADER_Node","lines"),kn=[];for(let oe=0;oe<bi;oe++){let Tt=Ci+oe*Ai,le=a(Tt,"LEADER_Line","num_points"),ce=a(Tt,"LEADER_Line","points"),Ze=le>0?n.dwg_ptr_to_point3d_array(ce,le):[],Je=a(Tt,"LEADER_Line","num_breaks"),lt=a(Tt,"LEADER_Line","breaks"),vn=[];for(let Nt=0;Nt<Je;Nt++){let En=lt+Nt*mn;vn.push({start:a(En,"LEADER_Break","start"),end:a(En,"LEADER_Break","end")})}kn.push({vertices:Ze,leaderLineIndex:a(Tt,"LEADER_Line","line_index"),breaks:vn.length>0?vn:void 0})}gn.push({lastLeaderLinePoint:vt?a(xt,"LEADER_Node","lastleaderlinepoint"):void 0,lastLeaderLinePointSet:vt,doglegVector:Gn?a(xt,"LEADER_Node","dogleg_vector"):void 0,doglegVectorSet:Gn,doglegLength:a(xt,"LEADER_Node","dogleg_length"),breaks:yn.length>0?yn:void 0,leaderBranchIndex:a(xt,"LEADER_Node","branch_index"),leaderLines:kn})}return{type:"MULTILEADER",...e,subclassMarker:"AcDbMLeader",version:u,leaderStyleId:p,propertyOverrideFlag:y,leaderLineType:m,leaderLineColor:g,leaderLineTypeId:E,leaderLineWeight:M,landingEnabled:A,doglegEnabled:b,doglegLength:R,arrowheadId:T,arrowheadSize:I||dn,contentType:L,textStyleId:O,textLeftAttachmentType:k||hn,textRightAttachmentType:D||un,textAngleType:et||fn,textAlignmentType:st||pn,textColor:_t,textFrameEnabled:ht,landingGap:ae,textAttachment:ln,textFlowDirection:He,blockContentId:yt,blockContentColor:P,blockContentScale:$,blockContentRotation:ut,blockContentConnectionType:J,annotativeScaleEnabled:at,arrowheadOverrides:ot.length>0?ot:void 0,blockAttributes:At.length>0?At:void 0,textDirectionNegative:it,textAlignInIPE:nt,textAttachmentPoint:j,textAttachmentDirection:Mt,bottomTextAttachmentDirection:V,topTextAttachmentDirection:Y,contentScale:U||_e,contentBasePosition:Ce,normal:ge,textHeight:cn,textRotation:Zt,textWidth:Ie,textLineSpacingFactor:Re,textLineSpacingStyle:Jt,textAnchor:ye,textDirection:ie,textBackgroundColor:Le,textBackgroundScaleFactor:ve,textBackgroundTransparency:Xe,textBackgroundColorOn:Yt,textFillOn:De,textColumnType:tt,textUseAutoHeight:$e,textColumnWidth:Ne,textColumnGutterWidth:Ee,textColumnFlowReversed:qe,textColumnHeight:Ke,textUseWordBreak:Fn,textContent:re,hasMText:Ve,hasBlock:Pe,blockContent:xe,planeOrigin:_n,planeXAxisDirection:me,planeYAxisDirection:ne,planeNormalReversed:gt,leaderSections:gn.length>0?gn:void 0}}convertOle2Frame(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"oleversion"),a=n.dwg_dynapi_entity_data(t,"oleclient"),l=n.dwg_dynapi_entity_data(t,"data_size"),d=n.dwg_dynapi_entity_data(t,"pt1"),h=n.dwg_dynapi_entity_data(t,"pt2"),u=n.dwg_dynapi_entity_data(t,"lock_aspect"),p=n.dwg_dynapi_entity_data(t,"type"),y=n.dwg_dynapi_entity_data(t,"mode"),m=n.dwg_entity_ole2frame_get_data(t),g=m?bn(m):"";if(m){let E=Yl(m);E&&(d=E.upperLeft,h=E.lowerRight)}return{type:"OLE2FRAME",...e,oleVersion:r,oleClient:a,dataSize:l,leftUpPoint:d,rightDownPoint:h,lockAspect:u,oleObjectType:p,tileModeDescriptor:y,binaryData:g}}convertOleFrame(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"flag"),a=n.dwg_dynapi_entity_data(t,"mode"),l=n.dwg_dynapi_entity_data(t,"data_size"),d=n.dwg_entity_oleframe_get_data(t),h=d?bn(d):"";return{type:"OLEFRAME",...e,flag:r,mode:a,dataSize:l,binaryData:h}}convertMText(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"ins_pt"),a=n.dwg_dynapi_entity_data(t,"text_height"),l=n.dwg_dynapi_entity_data(t,"rect_height"),d=n.dwg_dynapi_entity_data(t,"rect_width"),h=n.dwg_dynapi_entity_data(t,"extents_width"),u=n.dwg_dynapi_entity_data(t,"extents_height"),p=n.dwg_dynapi_entity_data(t,"attachment"),y=n.dwg_dynapi_entity_data(t,"flow_dir"),m=n.dwg_dynapi_entity_data(t,"text"),g=n.dwg_entity_mtext_get_style_name(t),E=n.dwg_dynapi_entity_data(t,"extrusion"),M=n.dwg_dynapi_entity_data(t,"x_axis_dir"),A=n.dwg_dynapi_entity_data(t,"linespace_style"),b=n.dwg_dynapi_entity_data(t,"linespace_factor"),R=n.dwg_dynapi_entity_data(t,"bg_fill_flag"),T=n.dwg_dynapi_entity_data(t,"bg_fill_scale"),I=n.dwg_dynapi_entity_data(t,"bg_fill_color"),L=n.dwg_dynapi_entity_data(t,"bg_fill_trans"),O=R===1?Gl(I):void 0,k=n.dwg_dynapi_entity_data(t,"column_type"),D=n.dwg_dynapi_entity_data(t,"flow_reversed"),et=n.dwg_dynapi_entity_data(t,"auto_height"),st=n.dwg_dynapi_entity_data(t,"column_width"),_t=n.dwg_dynapi_entity_data(t,"gutter"),ht=n.dwg_dynapi_entity_data(t,"num_column_heights"),yt=n.dwg_dynapi_entity_data(t,"column_heights"),P=n.dwg_ptr_to_double_array(yt,ht);return{type:"MTEXT",...e,insertionPoint:r,textHeight:a,rectHeight:l,rectWidth:d,extentsHeight:u,extentsWidth:h,attachmentPoint:p,drawingDirection:y,text:m,styleName:g,extrusionDirection:E,direction:M,rotation:0,lineSpacingStyle:A,lineSpacing:b,backgroundFill:R,fillBoxScale:T,...O!==void 0?{backgroundFillColor:O}:{},backgroundFillTransparency:L,columnType:k,columnFlowReversed:D,columnAutoHeight:et,columnWidth:st,columnGutter:_t,columnHeightCount:ht,columnHeights:P}}convertPoint(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"x"),a=n.dwg_dynapi_entity_data(t,"y"),l=n.dwg_dynapi_entity_data(t,"z"),d=n.dwg_dynapi_entity_data(t,"thickness"),h=n.dwg_dynapi_entity_data(t,"extrusion"),u=n.dwg_dynapi_entity_data(t,"x_ang");return{type:"POINT",...e,position:{x:r,y:a,z:l},thickness:d,extrusionDirection:h,angle:u}}convertMesh(t,e){let{success:n,subdivisionLevel:r,vertices:a,faces:l}=this.libredwg.dwg_entity_mesh_get_data(e);return(!n||!Vl(l,a.length/3))&&(this.invalidMeshCount++,console.warn("Malformed MESH entity, handle:",t.handle)),{type:"MESH",...t,subdivisionLevel:r,vertices:a,faces:l}}convertPolyline2d(t,e,n){let r=this.libredwg,a=r.dwg_dynapi_entity_data(t,"flag"),l=r.dwg_dynapi_entity_data(t,"curve_type"),d=r.dwg_dynapi_entity_data(t,"start_width"),h=r.dwg_dynapi_entity_data(t,"end_width"),u=r.dwg_dynapi_entity_data(t,"elevation"),p=r.dwg_dynapi_entity_data(t,"thickness"),y=r.dwg_dynapi_entity_data(t,"extrusion"),m=r.dwg_entity_polyline_2d_get_vertices(n)??[];return{type:"POLYLINE2D",...e,flag:a,smoothType:l,startWidth:d,endWidth:h,elevation:u,thickness:p,extrusionDirection:y,vertices:m.map(g=>({x:g.point.x,y:g.point.y,z:g.point.z,startWidth:g.start_width,endWidth:g.end_width,bulge:g.bulge,flag:g.flag,tangentDirection:g.tangent_dir})),meshMVertexCount:0,meshNVertexCount:0,surfaceMDensity:0,surfaceNDensity:0}}convertPolyline3d(t,e,n){let r=this.libredwg,a=r.dwg_dynapi_entity_data(t,"flag"),l=r.dwg_dynapi_entity_data(t,"curve_type"),d=r.dwg_dynapi_entity_data(t,"start_width"),h=r.dwg_dynapi_entity_data(t,"end_width"),u=r.dwg_dynapi_entity_data(t,"extrusion"),p=r.dwg_entity_polyline_3d_get_vertices(n)??[];return{type:"POLYLINE3D",...e,flag:a,smoothType:l,startWidth:d,endWidth:h,extrusionDirection:u,vertices:p.map(y=>({x:y.point.x,y:y.point.y,z:y.point.z,flag:y.flag}))}}convertPolylinePface(t,e){let n=this.libredwg,{success:r,points:a,faces:l}=n.dwg_entity_polyline_pface_get_mesh(e);(!r||!Hl(l,a.length/3))&&(this.invalidMeshCount++,console.warn("Malformed polyface mesh, handle:",t.handle));let d=[];for(let h=0;h+2<a.length;h+=3)d.push({x:a[h],y:a[h+1],z:a[h+2],flag:192});for(let h=0;h+3<l.length;h+=4)d.push({x:0,y:0,z:0,flag:128,polyfaceIndex0:l[h],polyfaceIndex1:l[h+1],polyfaceIndex2:l[h+2],polyfaceIndex3:l[h+3]});return{type:"POLYLINE2D",...t,flag:64,smoothType:0,startWidth:0,endWidth:0,elevation:0,vertices:d,meshMVertexCount:0,meshNVertexCount:0,surfaceMDensity:0,surfaceNDensity:0}}convertProxyEntity(t,e,n){let r=this.libredwg,a=r.dwg_dynapi_entity_data(t,"proxy_id"),l=r.dwg_dynapi_entity_data(t,"class_id"),d=r.dwg_dynapi_entity_data(t,"data_numbits"),h=r.dwg_dynapi_entity_data(t,"version"),u=r.dwg_dynapi_entity_data(t,"from_dxf"),p=r.dwg_dynapi_entity_data(t,"num_objids"),y=r.dwg_entity_get_preview(n),m=y?.length??0,g=r.dwg_entity_proxy_entity_get_entity_data(t),E=y?bn(y):void 0,M=g?bn(g):void 0,A;if(p>0){let T=r.dwg_dynapi_entity_data(t,"objids");T&&(A=r.dwg_ptr_to_object_ref_array(T,p).map(L=>kt(L.absolute_ref)))}let b=this.getOriginalDxfName(l),R={type:"ACAD_PROXY_ENTITY",subclassMarker:"AcDbProxyEntity",...e,proxyEntityClassId:a||498,applicationEntityClassId:l};return b&&(R.originalDxfName=b),m>0&&(R.graphicsDataSize=m),E&&(R.graphicsData=E),d>0&&(R.entityDataSize=d),M&&(R.entityData=M),A&&A.length>0&&(R.linkedObjectIds=A),h&&(R.objectDrawingFormat=h),(u===0||u===1)&&(R.originalDataFormat=u),R}getOriginalDxfName(t){if(this.classes.length===0||t<0)return;let e=t>=500?t-500:t;if(e>=0&&e<this.classes.length)return this.classes[e].dxfName}convertRay(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"point"),a=n.dwg_dynapi_entity_data(t,"vector");return{type:"RAY",...e,firstPoint:r,unitDirection:a}}convertSection(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"state"),a=n.dwg_dynapi_entity_data(t,"flag"),l=n.dwg_dynapi_entity_data(t,"name"),d=n.dwg_dynapi_entity_data(t,"vert_dir"),h=n.dwg_dynapi_entity_data(t,"top_height"),u=n.dwg_dynapi_entity_data(t,"bottom_height"),p=n.dwg_dynapi_entity_data(t,"indicator_alpha"),y=n.dwg_dynapi_entity_data(t,"indicator_color"),m=n.dwg_dynapi_entity_data(t,"num_verts"),g=n.dwg_dynapi_entity_data(t,"verts"),E=m>0?n.dwg_ptr_to_point3d_array(g,m):[],M=n.dwg_dynapi_entity_data(t,"num_blverts"),A=n.dwg_dynapi_entity_data(t,"blverts"),b=M>0?n.dwg_ptr_to_point3d_array(A,M):[],R=n.dwg_dynapi_entity_data(t,"geometrySettingHardId"),T=n.dwg_ref_get_handle_absolute_ref(R)??0n;return{type:"SECTION",...e,state:r,flags:a,name:l,verticalDirection:d,topHeight:h,bottomHeight:u,indicatorTransparency:p,indicatorColor:y.rgb,numberOfVertices:m,vertices:E,numberOfBackLineVertices:M,backLineVertices:b,geometrySettingHardId:T}}convertShape(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"ins_pt"),a=n.dwg_dynapi_entity_data(t,"scale"),l=n.dwg_dynapi_entity_data(t,"rotation"),d=n.dwg_dynapi_entity_data(t,"width_factor"),h=n.dwg_dynapi_entity_data(t,"oblique_angle"),u=n.dwg_dynapi_entity_data(t,"thickness"),p=n.dwg_dynapi_entity_data(t,"extrusion"),y=n.dwg_dynapi_entity_data(t,"style_id"),m=n.dwg_entity_text_get_style_name(t);return{type:"SHAPE",subclassMarker:"AcDbShape",...e,thickness:u,insertionPoint:r,size:a,shapeNumber:y,styleName:m,rotation:l,xScale:d,obliqueAngle:h,extrusionDirection:p}}convertSolid(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"corner1"),a=n.dwg_dynapi_entity_data(t,"corner2"),l=n.dwg_dynapi_entity_data(t,"corner3"),d=n.dwg_dynapi_entity_data(t,"corner4"),h=n.dwg_dynapi_entity_data(t,"thickness"),u=n.dwg_dynapi_entity_data(t,"extrusion");return{type:"SOLID",...e,corner1:r,corner2:a,corner3:l,corner4:d,thickness:h,extrusionDirection:u}}convertTrace(t,e){return{...this.convertSolid(t,e),type:"TRACE"}}convertSpline(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"splineflags"),a=n.dwg_dynapi_entity_data(t,"degree"),l=n.dwg_dynapi_entity_data(t,"knot_tol"),d=n.dwg_dynapi_entity_data(t,"num_knots"),h=n.dwg_dynapi_entity_data(t,"knots"),u=n.dwg_ptr_to_double_array(h,d),p=n.dwg_dynapi_entity_data(t,"fit_tol"),y=n.dwg_dynapi_entity_data(t,"num_fit_pts"),m=n.dwg_dynapi_entity_data(t,"fit_pts"),g=n.dwg_ptr_to_point3d_array(m,y),E=n.dwg_dynapi_entity_data(t,"weighted"),M=n.dwg_dynapi_entity_data(t,"ctrl_tol"),A=n.dwg_dynapi_entity_data(t,"num_ctrl_pts"),b=n.dwg_dynapi_entity_data(t,"ctrl_pts"),R=n.dwg_ptr_to_point4d_array(b,A),T=n.dwg_dynapi_entity_data(t,"beg_tan_vec"),I=n.dwg_dynapi_entity_data(t,"end_tan_vec");return{type:"SPLINE",...e,flag:r,degree:a,numberOfKnots:d,numberOfControlPoints:A,numberOfFitPoints:y,knotTolerance:l,controlTolerance:M,fitTolerance:p,startTangent:T,endTangent:I,knots:u,weights:E?R.map(L=>L.w):void 0,controlPoints:R.map(L=>({x:L.x,y:L.y,z:L.z})),fitPoints:g}}convertTable(t,e){let n=this.libredwg,r=n.dwg_dynapi_subclass_data(t,"ldata","name"),a=n.dwg_dynapi_entity_data(t,"ins_pt"),l=n.dwg_dynapi_entity_data(t,"horiz_direction"),d=n.dwg_dynapi_entity_data(t,"flag_for_table_value"),h=n.dwg_dynapi_entity_data(t,"num_rows"),u=n.dwg_dynapi_entity_data(t,"num_cols"),p=n.dwg_dynapi_entity_data(t,"row_heights"),y=n.dwg_ptr_to_double_array(p,h),m=n.dwg_dynapi_entity_data(t,"col_widths"),g=n.dwg_ptr_to_double_array(m,u),E=n.dwg_dynapi_entity_data(t,"tablestyle"),M=n.dwg_ref_get_id(E)??"",A=n.dwg_dynapi_entity_data(t,"block_header"),b=n.dwg_ref_get_id(A)??"",R=n.dwg_dynapi_entity_data(t,"table_flag_override"),T=n.dwg_dynapi_entity_data(t,"border_color_overrides_flag"),I=n.dwg_dynapi_entity_data(t,"border_lineweight_overrides_flag"),L=n.dwg_dynapi_entity_data(t,"border_visibility_overrides_flag"),O=n.dwg_dynapi_entity_data(t,"num_cells"),k=n.dwg_dynapi_entity_data(t,"cells"),D=n.dwg_ptr_to_table_cell_array(k,O);return{type:"ACAD_TABLE",...e,name:r,startPoint:a,directionVector:l,tableValue:d,rowCount:h,columnCount:u,overrideFlag:R,borderColorOverrideFlag:T,borderLineWeightOverrideFlag:I,borderVisibilityOverrideFlag:L,rowHeightArr:y,columnWidthArr:g,tableStyleId:M,blockRecordHandle:b,cells:this.convertTableCells(D),bmpPreview:""}}convertTableCells(t){return t.map(e=>{var n,r;return{text:e.text_value,attachmentPoint:e.cell_alignment,textStyle:e.text_style?String(e.text_style):void 0,rotation:e.rotation,cellType:e.type,flagValue:e.flags,mergedValue:e.is_merged_value,autoFit:e.is_autofit_flag,topBorderVisibility:!!e.top_visibility,bottomBorderVisibility:!!e.bottom_visibility,leftBorderVisibility:!!e.left_visibility,rightBorderVisibility:!!e.right_visibility,overrideFlag:e.cell_flag_override,virtualEdgeFlag:e.virtual_edge_flag,blockTableRecordId:e.block_handle?String(e.block_handle.absolute_ref??""):void 0,blockScale:e.block_scale,blockAttrNum:((n=e.attr_defs)==null?void 0:n.length)??0,attrDefineId:(r=e.attr_defs)==null?void 0:r.map(a=>{var l;return String(((l=a.attdef)==null?void 0:l.absolute_ref)??"")}),textHeight:e.text_height??0,extendedCellFlags:e.additional_data_flag}})}convertTextBase(t){let e=this.libredwg,n=e.dwg_dynapi_entity_data(t,"text_value"),r=e.dwg_dynapi_entity_data(t,"thickness"),a=e.dwg_dynapi_entity_data(t,"ins_pt"),l=e.dwg_dynapi_entity_data(t,"alignment_pt"),d=e.dwg_dynapi_entity_data(t,"rotation"),h=e.dwg_dynapi_entity_data(t,"height"),u=e.dwg_dynapi_entity_data(t,"width_factor"),p=e.dwg_dynapi_entity_data(t,"oblique_angle"),y=e.dwg_entity_text_get_style_name(t),m=e.dwg_dynapi_entity_data(t,"generation"),g=e.dwg_dynapi_entity_data(t,"horiz_alignment"),E=e.dwg_dynapi_entity_data(t,"vert_alignment"),M=e.dwg_dynapi_entity_data(t,"elevation"),A=e.dwg_dynapi_entity_data(t,"extrusion");return{text:n,thickness:r,startPoint:a,endPoint:l,textHeight:h,rotation:d,xScale:u,obliqueAngle:p,styleName:y,generationFlag:m,halign:g,valign:E,elevation:M,extrusionDirection:A}}convertText(t,e){return{type:"TEXT",...e,...this.convertTextBase(t)}}convertTolerance(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"ins_pt"),a=n.dwg_dynapi_entity_data(t,"text_value"),l=n.dwg_dynapi_entity_data(t,"x_direction"),d=n.dwg_dynapi_entity_data(t,"extrusion"),h=n.dwg_entity_get_dimstyle_name(t);return{type:"TOLERANCE",...e,styleName:h,insertionPoint:r,text:a,extrusionDirection:d,xAxisDirection:l}}convertViewport(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"center"),a=n.dwg_dynapi_entity_data(t,"width"),l=n.dwg_dynapi_entity_data(t,"height"),d=n.dwg_dynapi_entity_data(t,"on_off"),h=n.dwg_dynapi_entity_data(t,"VIEWCTR"),u=n.dwg_dynapi_entity_data(t,"SNAPBASE"),p=n.dwg_dynapi_entity_data(t,"SNAPUNIT"),y=n.dwg_dynapi_entity_data(t,"GRIDUNIT"),m=n.dwg_dynapi_entity_data(t,"VIEWDIR"),g=n.dwg_dynapi_entity_data(t,"view_target"),E=n.dwg_dynapi_entity_data(t,"lens_length"),M=n.dwg_dynapi_entity_data(t,"front_clip_z"),A=n.dwg_dynapi_entity_data(t,"back_clip_z"),b=n.dwg_dynapi_entity_data(t,"VIEWSIZE"),R=n.dwg_dynapi_entity_data(t,"SNAPANG"),T=n.dwg_dynapi_entity_data(t,"twist_angle"),I=n.dwg_dynapi_entity_data(t,"circle_zoom"),L=n.dwg_dynapi_entity_data(t,"num_frozen_layers"),O;if(L>0){let _e=n.dwg_dynapi_entity_data(t,"frozen_layers");_e&&(O=n.dwg_ptr_to_object_ref_ptr_array(_e,L).map(ae=>n.dwg_ref_get_id(ae)).filter(ae=>!!ae))}let k=n.dwg_dynapi_entity_data(t,"status_flag"),D=n.dwg_dynapi_entity_data(t,"clip_boundary"),et=n.dwg_ref_get_id(D),st=n.dwg_dynapi_entity_data(t,"style_sheet"),_t=n.dwg_dynapi_entity_data(t,"render_mode"),ht=n.dwg_dynapi_entity_data(t,"UCSVP"),yt=n.dwg_dynapi_entity_data(t,"ucsorg"),P=n.dwg_dynapi_entity_data(t,"ucsxdir"),$=n.dwg_dynapi_entity_data(t,"ucsydir"),ut=n.dwg_dynapi_entity_data(t,"named_ucs"),J=n.dwg_ref_get_id(ut),at=n.dwg_dynapi_entity_data(t,"base_ucs"),it=n.dwg_ref_get_id(at),nt=n.dwg_dynapi_entity_data(t,"UCSORTHOVIEW"),j=n.dwg_dynapi_entity_data(t,"ucs_elevation"),Mt=n.dwg_dynapi_entity_data(t,"shadeplot_mode"),V=n.dwg_dynapi_entity_data(t,"use_default_lights"),Y=n.dwg_dynapi_entity_data(t,"default_lighting_type"),U=n.dwg_dynapi_entity_data(t,"brightness"),X=n.dwg_dynapi_entity_data(t,"contrast"),B=n.dwg_dynapi_entity_data(t,"grid_major"),H=n.dwg_dynapi_entity_data(t,"background"),ot=n.dwg_ref_get_id(H),ft=n.dwg_dynapi_entity_data(t,"shadeplot"),q=n.dwg_ref_get_id(ft),zt=n.dwg_dynapi_entity_data(t,"visualstyle"),At=n.dwg_ref_get_id(zt),Et=n.dwg_dynapi_entity_data(t,"sun"),ct=n.dwg_ref_get_id(Et);return{type:"VIEWPORT",...e,viewportCenter:r,width:a,height:l,status:d,viewportId:0,displayCenter:h,snapBase:u,snapSpacing:p,gridSpacing:y,viewDirection:m,targetPoint:g,perspectiveLensLength:E,frontClipZ:M,backClipZ:A,viewHeight:b,snapAngle:R,viewTwistAngle:T,circleZoomPercent:I,frozenLayerIds:O,statusBitFlags:k,clippingBoundaryId:et,sheetName:st,renderMode:_t,ucsPerViewport:ht,ucsOrigin:yt,ucsXAxis:P,ucsYAxis:$,ucsId:J??"",ucsBaseId:it??"",orthographicType:nt,elevation:j,shadePlotMode:Mt,majorGridFrequency:B,backgroundId:ot??"",shadePlotId:q??"",visualStyleId:At??"",isDefaultLighting:!!V,defaultLightingType:Y,brightness:U,contrast:X,sunId:ct??""}}convertWipeout(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"class_version"),a=n.dwg_dynapi_entity_data(t,"pt0"),l=n.dwg_dynapi_entity_data(t,"uvec"),d=n.dwg_dynapi_entity_data(t,"vvec"),h=n.dwg_dynapi_entity_data(t,"image_size"),u=n.dwg_dynapi_entity_data(t,"display_props"),p=n.dwg_dynapi_entity_data(t,"clipping"),y=n.dwg_dynapi_entity_data(t,"brightness"),m=n.dwg_dynapi_entity_data(t,"contrast"),g=n.dwg_dynapi_entity_data(t,"fade"),E=n.dwg_dynapi_entity_data(t,"clip_mode"),M=n.dwg_dynapi_entity_data(t,"clip_boundary_type"),A=n.dwg_dynapi_entity_data(t,"num_clip_verts"),b=n.dwg_dynapi_entity_data(t,"clip_verts"),R=n.dwg_ptr_to_point2d_array(b,A),T=n.dwg_dynapi_entity_data(t,"imagedef"),I=n.dwg_ref_get_absref(T)??0,L=n.dwg_dynapi_entity_data(t,"imagedefreactor"),O=n.dwg_ref_get_absref(L)??0;return{type:"WIPEOUT",...e,version:r,position:a,uPixel:l,vPixel:d,imageSize:h,imageDefHandle:I,flags:u,clipping:p,brightness:y,contrast:m,fade:g,imageDefReactorHandle:O,clippingBoundaryType:M,countBoundaryPoints:A,clippingBoundaryPath:R,clipMode:E}}convertXline(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"point"),a=n.dwg_dynapi_entity_data(t,"vector");return{type:"XLINE",...e,firstPoint:r,unitDirection:a}}getDimensionCommonAttrs(t){let e=this.libredwg,n=e.dwg_dynapi_entity_data(t,"class_version"),r=e.dwg_entity_get_block_name(t,"block"),a=e.dwg_dynapi_entity_data(t,"def_pt"),l=e.dwg_dynapi_entity_data(t,"text_midpt"),d=e.dwg_dynapi_entity_data(t,"attachmentPoint"),h=e.dwg_dynapi_entity_data(t,"flag"),u=e.dwg_dynapi_entity_data(t,"lspace_factor"),p=e.dwg_dynapi_entity_data(t,"lspace_factor"),y=e.dwg_dynapi_entity_data(t,"act_measurement"),m=e.dwg_dynapi_entity_data(t,"user_text"),g=e.dwg_dynapi_entity_data(t,"text_rotation"),E=e.dwg_dynapi_entity_data(t,"ins_rotation"),M=e.dwg_dynapi_entity_data(t,"extrusion"),A=e.dwg_entity_get_dimstyle_name(t);return{type:"DIMENSION",version:n,name:r,definitionPoint:a,textPoint:l,dimensionType:h,attachmentPoint:d,textLineSpacingStyle:u,textLineSpacingFactor:p||1,measurement:y,text:m,textRotation:g,ocsRotation:E,extrusionDirection:M,styleName:A}}getCommonAttrs(t){let e=this.libredwg,n=e.dwg_object_entity_get_color_object(t),r=n.method,a=n.index,l;(r==194||(n.rgb>>>24&255)===194)&&(l=n.rgb&16777215);let d=this.getLayerName(t),h=e.dwg_object_entity_get_handle_object(t),u=e.dwg_object_entity_get_ownerhandle_object(t),p=e.dwg_object_entity_get_xdicobjhandle_object(t),y=this.getLtypeName(t),m=e.dwg_object_entity_get_line_weight(t),g=e.dwg_object_entity_get_ltype_scale(t),E=!e.dwg_object_entity_get_invisible(t),M=e.dwg_object_entity_get_xdata(t);return{handle:kt(h.value),ownerDictionaryHardId:kt(p.absolute_ref),ownerBlockRecordSoftId:kt(u.absolute_ref),layer:d,color:l,colorIndex:a,colorName:n.name,lineType:y,lineweight:m,lineTypeScale:g,isVisible:E,transparency:n.alpha,transparencyType:n.alpha_type,xdata:M}}getLayerName(t){let n=this.libredwg.dwg_object_entity_get_layer_object_ref(t);return this.layers.get(kt(n.handleref.value))??"0"}getLtypeName(t){let n=this.libredwg.dwg_object_entity_get_ltype_object_ref(t);return this.ltypes.get(kt(n.handleref.value))??""}};St(gs,"ACIS_SURFACE_DXF_NAMES",new Set(["SURFACE","PLANESURFACE","EXTRUDEDSURFACE","LOFTEDSURFACE","REVOLVEDSURFACE","SWEPTSURFACE","NURBSURFACE"]));var Xl=gs,ni=class{constructor(t){St(this,"libredwg"),St(this,"entityConverter"),St(this,"orphanEntitiesByBlock",null),St(this,"ownerlessOrphanIndices",null),St(this,"orphanIndexDataPtr",null),St(this,"layerPlotFlagSupported",!0),this.libredwg=t,this.entityConverter=new Xl(t)}convert(t){var e;this.entityConverter.clear(),this.orphanEntitiesByBlock=null,this.ownerlessOrphanIndices=null,this.orphanIndexDataPtr=t,this.layerPlotFlagSupported=!0;let n={tables:{APPID:{entries:[]},BLOCK_RECORD:{entries:[]},DIMSTYLE:{entries:[]},LAYER:{entries:[]},LTYPE:{entries:[]},STYLE:{entries:[]},VPORT:{entries:[]}},objects:{ASSOCNETWORK:[],ASSOCACTION:[],ASSOCDEPENDENCY:[],ASSOCARRAYACTIONBODY:[],ASSOCVERTEXACTIONPARAM:[],ASSOCEDGEACTIONPARAM:[],DICTIONARY:[],GROUP:[],IMAGEDEF:[],LAYER_FILTER:[],LAYER_INDEX:[],LAYOUT:[],MLEADERSTYLE:[],SPATIAL_FILTER:[],XRECORD:[]},header:{},entities:[],classes:[]},r=this.libredwg;this.convertHeader(t,n.header),this.layerPlotFlagSupported=r.dwg_get_version_type(t).version>=22,this.convertClasses(t,n.classes),this.entityConverter.setClasses(n.classes);let a=r.dwg_get_num_objects(t);for(let h=0;h<a;h++){let u=r.dwg_get_object(t,h);if(u){let p=this.safeObjectTio(u);if(p)switch(r.dwg_object_get_fixedtype(u)){case F.DWG_TYPE_LAYER:{let m=this.convertLayer(p,u);n.tables.LAYER.entries.push(m),this.entityConverter.layers.set(m.handle,m.name)}break;case F.DWG_TYPE_LTYPE:{let m=this.convertLineType(p,u);n.tables.LTYPE.entries.push(m),this.entityConverter.ltypes.set(m.handle,m.name)}break}}}for(let h=0;h<a;h++){let u=r.dwg_get_object(t,h);if(u){let p=this.safeObjectTio(u);if(p)switch(r.dwg_object_get_fixedtype(u)){case F.DWG_TYPE_APPID:n.tables.APPID.entries.push(this.convertAppId(p));break;case F.DWG_TYPE_BLOCK_HEADER:{let m=this.convertBlockRecord(p,u);n.tables.BLOCK_RECORD.entries.push(m),(Ki(m.name)||zl(m.name))&&m.entities.forEach(g=>{n.entities.push(g),g.type==="INSERT"&&g.attribs.forEach(E=>{n.entities.push(E)})})}break;case F.DWG_TYPE_DIMSTYLE:n.tables.DIMSTYLE.entries.push(this.convertDimStyle(p,u));break;case F.DWG_TYPE_STYLE:n.tables.STYLE.entries.push(this.convertStyle(p,u));break;case F.DWG_TYPE_VPORT:n.tables.VPORT.entries.push(this.convertViewport(p,u));break;case F.DWG_TYPE_DICTIONARY:n.objects.DICTIONARY.push(this.convertDictionary(p,u));break;case F.DWG_TYPE_GROUP:n.objects.GROUP.push(this.convertGroup(p,u));break;case F.DWG_TYPE_IMAGEDEF:n.objects.IMAGEDEF.push(this.convertImageDef(p,u));break;case F.DWG_TYPE_LAYERFILTER:n.objects.LAYER_FILTER.push(this.convertLayerFilter(p,u));break;case F.DWG_TYPE_LAYER_INDEX:n.objects.LAYER_INDEX.push(this.convertLayerIndex(p,u));break;case F.DWG_TYPE_LAYOUT:n.objects.LAYOUT.push(this.convertLayout(p,u));break;case F.DWG_TYPE_MLEADERSTYLE:n.objects.MLEADERSTYLE.push(this.convertMLeaderStyle(p,u));break;case F.DWG_TYPE_SPATIAL_FILTER:n.objects.SPATIAL_FILTER.push(this.convertSpatialFilter(p,u));break;case F.DWG_TYPE_XRECORD:n.objects.XRECORD.push(this.convertXRecord(p,u));break;case F.DWG_TYPE_ASSOCNETWORK:n.objects.ASSOCNETWORK.push(this.convertAssocNetwork(p,u));break;case F.DWG_TYPE_ASSOCACTION:n.objects.ASSOCACTION.push(this.convertAssocAction(p,u));break;case F.DWG_TYPE_ASSOCDEPENDENCY:n.objects.ASSOCDEPENDENCY.push(this.convertAssocDependency(p,u));break;case F.DWG_TYPE_ASSOCARRAYACTIONBODY:n.objects.ASSOCARRAYACTIONBODY.push(this.convertAssocArrayActionBody(p,u));break;case F.DWG_TYPE_ASSOCVERTEXACTIONPARAM:n.objects.ASSOCVERTEXACTIONPARAM.push(this.convertAssocVertexActionParam(p,u));break;case F.DWG_TYPE_ASSOCEDGEACTIONPARAM:n.objects.ASSOCEDGEACTIONPARAM.push(this.convertAssocEdgeActionParam(p,u));break}}}let l=n.entities.filter(h=>h.type==="VIEWPORT");l.sort((h,u)=>{let p=parseInt(h.handle,16),y=parseInt(u.handle,16);return p-y}),l.forEach((h,u)=>{h.viewportId=u+1});let d=r.dwg_bmp(t);return(e=d?.data)!=null&&e.length&&(n.thumbnailImage=d.data),n}getConversionStats(){return{unknownEntityCount:this.entityConverter.unknownEntityCount,invalidMeshCount:this.entityConverter.invalidMeshCount}}safeObjectTio(t){let e=this.libredwg;try{if(e.dwg_object_get_supertype(t)!=Xi.DWG_SUPERTYPE_OBJECT)return null;let n=e.dwg_object_to_object_tio(t);return n||null}catch{return null}}convertHeader(t,e){let n=this.libredwg;Ol.forEach(r=>{let a=r;(r=="DIMBLK"||r=="DIMBLK1"||r=="DIMBLK2")&&(a=a+"_T");let l=n.dwg_dynapi_header_data(t,a);r=="CELTYPE"||r=="CLAYER"||r=="CLAYER"||r=="DIMSTYLE"||r=="DIMTXSTY"||r=="TEXTSTYLE"?l=l?n.dwg_ref_get_object_name(l):"":r=="DRAGVS"&&(l=l?n.dwg_ref_get_absref(l)??2:2),e[r]=l})}convertClasses(t,e){let n=this.libredwg,r=n.dwg_get_num_classes(t);for(let a=0;a<r;a++){let l=n.dwg_get_class(t,a);e.push({dxfName:l.dxfname,cppName:l.cppname,appName:l.appname,capabilitiesFlag:l.proxyflag,instanceCount:l.num_instances,wasAProxyFlag:l.s_zombie,isAnEntityFlag:l.item_class_id===498})}}convertAppId(t){let e=this.libredwg,n=e.dwg_dynapi_entity_data(t,"name"),r=e.dwg_dynapi_entity_data(t,"flag");return{name:n,standardFlag:r}}convertBlockRecord(t,e){let n=this.libredwg,r=this.getCommonTableEntryAttrs(t,e),a=n.dwg_entity_block_header_get_block(t);a.name&&(r.name=a.name);let l=n.dwg_dynapi_entity_data(t,"num_owned"),d=n.dwg_dynapi_entity_data(t,"flag"),h=n.dwg_dynapi_entity_data(t,"description"),u=n.dwg_dynapi_entity_data(t,"base_pt"),p=n.dwg_dynapi_entity_data(t,"insert_units"),y=n.dwg_dynapi_entity_data(t,"explodable"),m=n.dwg_dynapi_entity_data(t,"block_scaling"),g=n.dwg_dynapi_entity_data(t,"layout"),E=n.dwg_ref_get_id(g)??"",M,A=n.dwg_entity_block_header_get_preview(t);A&&A.length>0&&(M=bn(A));let b=this.convertEntities(e,r.handle);if(!b||b.length==0){b=[];let R=n.dwg_dynapi_entity_data(t,"entities");if(R){let T=n.dwg_ptr_to_object_ref_ptr_array(R,l),I=this.entityConverter;for(let L=0;L<l;L++){let O=n.dwg_ref_get_object(T[L]),k=I.convert(O);k&&(k.ownerBlockRecordSoftId=r.handle,b.push(k))}}}if(this.orphanIndexDataPtr!=null){let R=this.convertOrphanOwnedEntities(this.orphanIndexDataPtr,e,r.handle,Ki(r.name)===!0);if(R.length)if(b.length===0)b=R;else{let T=new Set(b.map(I=>I.handle));for(let I of R)T.has(I.handle)||b.push(I)}}return{...r,flags:d,description:h,basePoint:u,layout:E,insertionUnits:p,explodability:y,scalability:m,bmpPreview:M,entities:b}}convertEntities(t,e){let n=this.libredwg,r=this.entityConverter,a=[],l=n.get_first_owned_entity(t);for(;l;){let d=r.convert(l);d&&(d.ownerBlockRecordSoftId=e,a.push(d)),l=n.get_next_owned_entity(t,l)}return a}convertOrphanOwnedEntities(t,e,n,r){this.ensureOrphanEntityIndex(t);let l=(this.orphanEntitiesByBlock??new Map).get(e)??[],d=r&&this.ownerlessOrphanIndices?this.ownerlessOrphanIndices:[],h=l.length&&d.length?l.concat(d):l.length?l:d;if(h.length===0)return[];let u=this.libredwg,p=this.entityConverter,y=[];for(let m of h){let g=u.dwg_get_object(t,m),E=p.convert(g);E&&(E.ownerBlockRecordSoftId=n,y.push(E))}return y}isOwnedByMissingBlock(t,e){if(!e)return!1;let n=this.libredwg;try{let r=n.dwg_dynapi_common_value(e,"entmode");if(!r.success||Number(r.data)!==0)return!1;let a=n.dwg_dynapi_common_value(e,"ownerhandle");if(!a.success||!a.data)return!1;let l=n.dwg_ref_get_absref(a.data);return l==null?!1:!n.dwg_resolve_handle_silent(t,BigInt(l))}catch{return!1}}ensureOrphanEntityIndex(t){if(this.orphanEntitiesByBlock)return;let e=this.libredwg,n=e.dwg_get_num_objects(t),r=new Map,a=[],l=[],d=new Map;for(let y=0;y<n;y++){let m=e.dwg_get_object(t,y);if(m){if(e.dwg_object_get_supertype(m)===Xi.DWG_SUPERTYPE_ENTITY)a.push(y),r.set(m,y);else if(e.dwg_object_get_fixedtype(m)===F.DWG_TYPE_BLOCK_HEADER){l.push(m);let g=e.dwg_object_to_object_tio(m);g&&d.set(g,m)}}}let h=new Set;for(let y of l){let m=e.get_first_owned_entity(y),g=0;for(;m&&g++<=a.length;){let E=r.get(m);if(E===void 0||h.has(E))break;h.add(E),m=e.get_next_owned_entity(y,m)}}let u=new Map,p=[];for(let y of a){if(h.has(y))continue;let m=e.dwg_get_object(t,y),g=m?e.dwg_object_to_entity_tio(m):0,E=g?e.dwg_entity_owner(g):0,M=E?d.get(E)??0:0;if(M){let A=u.get(M);A?A.push(y):u.set(M,[y])}else this.isOwnedByMissingBlock(t,g)||p.push(y)}this.orphanEntitiesByBlock=u,this.ownerlessOrphanIndices=p}convertDimStyle(t,e){let n=this.libredwg,r=this.getCommonTableEntryAttrs(t,e),a=n.dwg_dynapi_entity_data(t,"DIMTOL"),l=n.dwg_dynapi_entity_data(t,"DIMLIM"),d=n.dwg_dynapi_entity_data(t,"DIMTIH"),h=n.dwg_dynapi_entity_data(t,"DIMTOH"),u=n.dwg_dynapi_entity_data(t,"DIMSE1"),p=n.dwg_dynapi_entity_data(t,"DIMSE2"),y=n.dwg_dynapi_entity_data(t,"DIMALT"),m=n.dwg_dynapi_entity_data(t,"DIMTOFL"),g=n.dwg_dynapi_entity_data(t,"DIMSAH"),E=n.dwg_dynapi_entity_data(t,"DIMTIX"),M=n.dwg_dynapi_entity_data(t,"DIMSOXD"),A=n.dwg_dynapi_entity_data(t,"DIMALTD"),b=n.dwg_dynapi_entity_data(t,"DIMZIN"),R=n.dwg_dynapi_entity_data(t,"DIMSD1"),T=n.dwg_dynapi_entity_data(t,"DIMSD2"),I=n.dwg_dynapi_entity_data(t,"DIMTOLJ"),L=n.dwg_dynapi_entity_data(t,"DIMJUST"),O=n.dwg_dynapi_entity_data(t,"DIMFIT"),k=n.dwg_dynapi_entity_data(t,"DIMUPT"),D=n.dwg_dynapi_entity_data(t,"DIMTZIN"),et=n.dwg_dynapi_entity_data(t,"DIMALTZ"),st=n.dwg_dynapi_entity_data(t,"DIMALTTZ"),_t=n.dwg_dynapi_entity_data(t,"DIMTAD"),ht=n.dwg_dynapi_entity_data(t,"DIMUNIT"),yt=n.dwg_dynapi_entity_data(t,"DIMAUNIT"),P=n.dwg_dynapi_entity_data(t,"DIMDEC"),$=n.dwg_dynapi_entity_data(t,"DIMTDEC"),ut=n.dwg_dynapi_entity_data(t,"DIMALTU"),J=n.dwg_dynapi_entity_data(t,"DIMALTTD"),at=n.dwg_dynapi_entity_data(t,"DIMSCALE"),it=n.dwg_dynapi_entity_data(t,"DIMASZ"),nt=n.dwg_dynapi_entity_data(t,"DIMEXO"),j=n.dwg_dynapi_entity_data(t,"DIMDLI"),Mt=n.dwg_dynapi_entity_data(t,"DIMEXE"),V=n.dwg_dynapi_entity_data(t,"DIMRND"),Y=n.dwg_dynapi_entity_data(t,"DIMDLE"),U=n.dwg_dynapi_entity_data(t,"DIMTP"),X=n.dwg_dynapi_entity_data(t,"DIMTM"),B=n.dwg_dynapi_entity_data(t,"DIMFXL"),H=n.dwg_dynapi_entity_data(t,"DIMJOGANG"),ot=n.dwg_dynapi_entity_data(t,"DIMTFILL"),ft=n.dwg_dynapi_entity_data(t,"DIMTFILLCLR"),q=n.dwg_dynapi_entity_data(t,"DIMAZIN"),zt=n.dwg_dynapi_entity_data(t,"DIMARCSYM"),At=n.dwg_dynapi_entity_data(t,"DIMTXT"),Et=n.dwg_dynapi_entity_data(t,"DIMCEN"),ct=n.dwg_dynapi_entity_data(t,"DIMTSZ"),_e=n.dwg_dynapi_entity_data(t,"DIMALTF"),Ce=n.dwg_dynapi_entity_data(t,"DIMLFAC"),ae=n.dwg_dynapi_entity_data(t,"DIMTVP"),ln=n.dwg_dynapi_entity_data(t,"DIMTFAC"),cn=n.dwg_dynapi_entity_data(t,"DIMGAP"),dn=n.dwg_dynapi_entity_data(t,"DIMPOST"),hn=n.dwg_dynapi_entity_data(t,"DIMAPOST"),un=n.dwg_dynapi_entity_data(t,"DIMBLK_T"),fn=n.dwg_dynapi_entity_data(t,"DIMBLK1_T"),pn=n.dwg_dynapi_entity_data(t,"DIMBLK2_T"),Ve=n.dwg_dynapi_entity_data(t,"DIMALTRND"),Pe=n.dwg_dynapi_entity_data(t,"DIMCLRD_N"),_n=n.dwg_dynapi_entity_data(t,"DIMCLRE_N"),me=n.dwg_dynapi_entity_data(t,"DIMCLRT_N"),ne=n.dwg_dynapi_entity_data(t,"DIMCLRD"),gt=n.dwg_dynapi_entity_data(t,"DIMCLRE"),He=n.dwg_dynapi_entity_data(t,"DIMCLRT"),ge=n.dwg_dynapi_entity_data(t,"DIMADEC"),Zt=n.dwg_dynapi_entity_data(t,"DIMFRAC"),Ie=n.dwg_dynapi_entity_data(t,"DIMLUNIT"),Re=n.dwg_dynapi_entity_data(t,"DIMDSEP"),Jt=n.dwg_dynapi_entity_data(t,"DIMTMOVE"),ye=n.dwg_dynapi_entity_data(t,"DIMATFIT"),ie=n.dwg_dynapi_entity_data(t,"DIMFXLON"),Le=n.dwg_dynapi_entity_data(t,"DIMTXTDIRECTION"),ve=n.dwg_dynapi_entity_data(t,"DIMALTMZF"),Xe=n.dwg_dynapi_entity_data(t,"DIMALTMZS"),Yt=n.dwg_dynapi_entity_data(t,"DIMMZF"),De=n.dwg_dynapi_entity_data(t,"DIMMZS"),tt=n.dwg_dynapi_entity_data(t,"DIMLWD"),$e=n.dwg_dynapi_entity_data(t,"DIMLWE"),Ne=n.dwg_dynapi_entity_data(t,"DIMTXSTY"),Ee=n.dwg_ref_get_absref(Ne)??void 0,qe=n.dwg_dynapi_entity_data(t,"DIMLDRBLK"),Ke=n.dwg_ref_get_absref(qe)??void 0;return{...r,DIMPOST:dn,DIMAPOST:hn,DIMBLK:un,DIMBLK1:fn,DIMBLK2:pn,DIMSCALE:at,DIMASZ:it,DIMEXO:nt,DIMDLI:j,DIMEXE:Mt,DIMRND:V,DIMDLE:Y,DIMTP:U,DIMTM:X,DIMTXT:At,DIMCEN:Et,DIMTSZ:ct,DIMALTF:_e,DIMLFAC:Ce,DIMTVP:ae,DIMTFAC:ln,DIMGAP:cn,DIMALTRND:Ve,DIMTOL:a,DIMLIM:l,DIMTIH:d,DIMTOH:h,DIMSE1:u,DIMSE2:p,DIMTAD:_t,DIMZIN:b,DIMAZIN:q,DIMALT:y,DIMALTD:A,DIMTOFL:m,DIMSAH:g,DIMTIX:E,DIMSOXD:M,DIMCLRD:ne,DIMCLRE:gt,DIMCLRT:He,DIMADEC:ge,DIMUNIT:ht,DIMDEC:P,DIMTDEC:$,DIMALTU:ut,DIMALTTD:J,DIMAUNIT:yt,DIMFRAC:Zt,DIMLUNIT:Ie,DIMDSEP:String.fromCharCode(Re),DIMTMOVE:Jt,DIMJUST:L,DIMSD1:R,DIMSD2:T,DIMTOLJ:I,DIMTZIN:D,DIMALTZ:et,DIMALTTZ:st,DIMFIT:O,DIMUPT:k,DIMATFIT:ye,DIMTXSTY:Ee,DIMLDRBLK:Ke,DIMLWD:tt,DIMLWE:$e,DIMFXL:B,DIMJOGANG:H,DIMTFILL:ot,DIMTFILLCLR:ft,DIMARCSYM:zt,DIMCLRD_N:Pe,DIMCLRE_N:_n,DIMCLRT_N:me,DIMFXLON:ie,DIMTXTDIRECTION:Le,DIMALTMZF:ve,DIMALTMZS:Xe,DIMMZF:Yt,DIMMZS:De}}convertLayer(t,e){let n=this.libredwg,r=this.getCommonTableEntryAttrs(t,e),a=n.dwg_dynapi_entity_data(t,"flag"),l=n.dwg_dynapi_entity_data(t,"frozen"),d=n.dwg_dynapi_entity_data(t,"off"),h=n.dwg_dynapi_entity_data(t,"frozen_in_new"),u=n.dwg_dynapi_entity_data(t,"locked"),p=n.dwg_dynapi_entity_data(t,"plotflag");this.layerPlotFlagSupported||(p=1);let y=n.dwg_dynapi_entity_data(t,"linewt"),m=n.dwg_dynapi_entity_data(t,"color"),g=n.dwg_dynapi_entity_data(t,"ltype"),E="Continuous";if(g)try{E=n.dwg_ref_get_object_name(g)}catch{}let M=m.method,A=256,b=16777215;return M===195||(m.rgb>>>24&255)===195?A=m.rgb&255:M==194||(m.rgb>>>24&255)===194?b=m.rgb&16777215:m.index>=1&&m.index<=255&&(A=m.index),{...r,standardFlag:a,colorIndex:A,color:b,colorName:m.name,transparency:m.alpha,lineType:E,frozen:l!=0,off:d!=0,frozenInNew:h!=0,locked:u!=0,plotFlag:p,lineweight:y,plotStyleNameObjectId:"",materialObjectId:""}}convertLineType(t,e){let n=this.libredwg,r=this.getCommonTableEntryAttrs(t,e),a=n.dwg_dynapi_entity_data(t,"flag"),l=n.dwg_dynapi_entity_data(t,"description"),d=n.dwg_dynapi_entity_data(t,"numdashes"),h=n.dwg_dynapi_entity_data(t,"pattern_len"),u=n.dwg_dynapi_entity_data(t,"dashes"),p=u?n.dwg_ptr_to_ltype_dash_array(u,d):[];return{...r,description:l,standardFlag:a,numberOfLineTypes:d,totalPatternLength:h,pattern:this.convertLineTypePattern(p)}}convertLineTypePattern(t){let e=[];return t.forEach(n=>{e.push({elementLength:n.length||0,elementTypeFlag:n.shape_flag||0,shapeNumber:n.complex_shapecode,scale:n.scale,rotation:n.rotation,offsetX:n.x_offset,offsetY:n.y_offset,text:n.text})}),e}convertStyle(t,e){let n=this.libredwg,r=this.getCommonTableEntryAttrs(t,e),a=n.dwg_dynapi_entity_data(t,"flag"),l=n.dwg_dynapi_entity_data(t,"width_factor"),d=n.dwg_dynapi_entity_data(t,"oblique_angle"),h=n.dwg_dynapi_entity_data(t,"generation"),u=n.dwg_dynapi_entity_data(t,"last_height"),p=n.dwg_dynapi_entity_data(t,"font_file"),y=n.dwg_dynapi_entity_data(t,"bigfont_file");return{...r,standardFlag:a,fixedTextHeight:0,widthFactor:l,obliqueAngle:d,textGenerationFlag:h,lastHeight:u,font:p,bigFont:y}}convertViewport(t,e){let n=this.libredwg,r=this.getCommonTableEntryAttrs(t,e),a=n.dwg_dynapi_entity_data(t,"flag"),l=n.dwg_dynapi_entity_data(t,"VIEWSIZE"),d=n.dwg_dynapi_entity_data(t,"aspect_ratio"),h=n.dwg_dynapi_entity_data(t,"VIEWCTR"),u=n.dwg_dynapi_entity_data(t,"view_target"),p=n.dwg_dynapi_entity_data(t,"VIEWDIR"),y=n.dwg_dynapi_entity_data(t,"view_twist"),m=n.dwg_dynapi_entity_data(t,"lens_length"),g=n.dwg_dynapi_entity_data(t,"front_clip_z"),E=n.dwg_dynapi_entity_data(t,"back_clip_z"),M=n.dwg_dynapi_entity_data(t,"VIEWMODE"),A=n.dwg_dynapi_entity_data(t,"render_mode"),b=n.dwg_dynapi_entity_data(t,"use_default_lights")!=0,R=n.dwg_dynapi_entity_data(t,"default_lightning_type"),T=n.dwg_dynapi_entity_data(t,"brightness"),I=n.dwg_dynapi_entity_data(t,"contrast"),L=n.dwg_dynapi_entity_data(t,"ambient_color"),O=n.dwg_dynapi_entity_data(t,"lower_left"),k=n.dwg_dynapi_entity_data(t,"upper_right"),D=n.dwg_dynapi_entity_data(t,"circle_zoom"),et=n.dwg_dynapi_entity_data(t,"UCSICON"),st=n.dwg_dynapi_entity_data(t,"GRIDUNIT"),_t=n.dwg_dynapi_entity_data(t,"SNAPANG"),ht=n.dwg_dynapi_entity_data(t,"SNAPBASE"),yt=n.dwg_dynapi_entity_data(t,"SNAPUNIT"),P=n.dwg_dynapi_entity_data(t,"ucsorg"),$=n.dwg_dynapi_entity_data(t,"ucsxdir"),ut=n.dwg_dynapi_entity_data(t,"ucsydir"),J=n.dwg_dynapi_entity_data(t,"ucs_elevation"),at=n.dwg_dynapi_entity_data(t,"grid_major"),it=n.dwg_dynapi_entity_data(t,"background"),nt=it?n.dwg_ref_get_id(it)??"":void 0,j=n.dwg_dynapi_entity_data(t,"visualstyle"),Mt=j?n.dwg_ref_get_id(j)??"":void 0;return{...r,standardFlag:a,lowerLeftCorner:O,upperRightCorner:k,center:h,snapBasePoint:ht,snapSpacing:yt,gridSpacing:st,viewDirectionFromTarget:p,viewTarget:u,lensLength:m,frontClippingPlane:g,backClippingPlane:E,viewHeight:l,aspectRatio:d,snapRotationAngle:_t,viewTwistAngle:y,circleSides:D,frozenLayers:[],styleSheet:"",renderMode:A,viewMode:M,ucsIconSetting:et,ucsOrigin:P,ucsXAxis:$,ucsYAxis:ut,orthographicType:0,elevation:J,shadePlotSetting:0,majorGridLines:at,backgroundObjectId:nt,visualStyleObjectId:Mt,isDefaultLightingOn:b,defaultLightingType:R,brightness:T,contrast:I,ambientColor:L.index}}getCommonTableEntryAttrs(t,e){let n=this.libredwg,r=n.dwg_object_get_tio(e),a=n.dwg_object_object_get_ownerhandle_object(r),l=n.dwg_object_get_handle_object(e);return{handle:kt(l.value),ownerHandle:kt(a.absolute_ref),name:n.dwg_dynapi_entity_data(t,"name")}}convertDictionary(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),a=n.dwg_dynapi_entity_data(t,"is_hardowner"),l=n.dwg_dynapi_entity_data(t,"cloning"),d=n.dwg_dynapi_entity_data(t,"numitems"),h=n.dwg_dynapi_entity_data(t,"itemhandles"),u=n.dwg_ptr_to_object_ref_array(h,d),p=n.dwg_object_dictionary_get_texts(e),y={};return u.forEach((m,g)=>y[p[g]]=kt(m.absolute_ref)),{...r,isHardOwner:!!a,cloningFlag:l,entries:y}}convertImageDef(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),a=n.dwg_dynapi_entity_data(t,"image_size"),l=n.dwg_dynapi_entity_data(t,"file_path"),d=n.dwg_dynapi_entity_data(t,"is_loaded"),h=n.dwg_dynapi_entity_data(t,"pixel_size"),u=n.dwg_dynapi_entity_data(t,"resunits");return{...r,fileName:l,size:a,sizeOfOnePixel:h,isLoaded:d,resolutionUnits:u}}convertLayerFilter(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),a=n.dwg_dynapi_entity_data(t,"num_names")??0,l=n.dwg_dynapi_entity_data(t,"names"),d=l&&a>0?n.dwg_ptr_to_wchar_string_array(l,a).filter(h=>h!=null&&h!==""):[];return{...r,...d.length?{layerNames:d}:{}}}convertLayerIndex(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),a=n.dwg_dynapi_entity_data(t,"last_updated"),l=n.dwg_dynapi_entity_data(t,"num_entries")??0,d=n.dwg_dynapi_entity_data(t,"entries"),h=n.dwg_dynapi_subclass_size("LAYER_entry"),u=[],p=[],y=[];if(d&&h>0)for(let m=0;m<l;m++){let g=d+m*h,E=n.dwg_dynapi_subclass_data(g,"LAYER_entry","name");u.push(E??"");let M=n.dwg_dynapi_subclass_data(g,"LAYER_entry","handle");p.push(M?n.dwg_ref_get_id(M)??"":""),y.push(n.dwg_dynapi_subclass_data(g,"LAYER_entry","numlayers")??0)}return{...r,...a!=null?{timeStamp:a}:{},...u.length?{layerNames:u}:{},...p.length?{idBufferIds:p}:{},...y.length?{idBufferEntryCounts:y}:{}}}convertLayout(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),a=n.dwg_dynapi_entity_data(t,"layout_name"),l=n.dwg_dynapi_entity_data(t,"tab_order"),d=n.dwg_dynapi_entity_data(t,"layout_flags"),h=n.dwg_dynapi_entity_data(t,"INSBASE"),u=n.dwg_dynapi_entity_data(t,"LIMMIN"),p=n.dwg_dynapi_entity_data(t,"LIMMAX"),y=n.dwg_dynapi_entity_data(t,"UCSORG"),m=n.dwg_dynapi_entity_data(t,"UCSXDIR"),g=n.dwg_dynapi_entity_data(t,"UCSYDIR"),E=n.dwg_dynapi_entity_data(t,"UCSORTHOVIEW"),M=n.dwg_dynapi_entity_data(t,"EXTMIN"),A=n.dwg_dynapi_entity_data(t,"EXTMAX"),b=n.dwg_dynapi_entity_data(t,"ucs_elevation"),R=n.dwg_dynapi_entity_data(t,"block_header"),T=n.dwg_ref_get_id(R)??"",I=n.dwg_dynapi_entity_data(t,"active_viewport"),L=n.dwg_ref_get_id(I)??"",O=n.dwg_dynapi_entity_data(t,"named_ucs"),k=O?n.dwg_ref_get_id(O)??"":void 0,D=this.convertLayoutPlotSettings(t);return{...r,layoutName:a,controlFlag:d,tabOrder:l,minLimit:u,maxLimit:p,insertionPoint:h,minExtent:M,maxExtent:A,elevation:b,ucsOrigin:y,ucsXAxis:m,ucsYAxis:g,orthographicType:E,paperSpaceTableId:T,viewportId:L,namedUcsId:k,shadePlotId:D?.shadePlotId??"",...D?{plotSettings:D}:{}}}convertLayoutPlotSettings(t){let e=this.libredwg,n=e.dwg_dynapi_entity_field_offset(t,"plotsettings");if(!(n>0))return;let r=t+n,a=E=>e.dwg_dynapi_subclass_data(r,"Dwg_Object_PLOTSETTINGS",E),l=a("paper_width")??0,d=a("paper_height")??0,h=a("plot_origin"),u=a("plot_window_ll"),p=a("plot_window_ur"),y=a("paper_image_origin"),m=a("shadeplot"),g=a("plot_rotation_mode")??0;return{pageSetupName:a("printer_cfg_file")??"",configName:a("paper_size")??"",paperSize:a("canonical_media_name")??"",plotViewName:a("plotview_name")??"",marginLeft:a("left_margin")??0,marginBottom:a("bottom_margin")??0,marginRight:a("right_margin")??0,marginTop:a("top_margin")??0,paperWidth:l,paperHeight:d,plotOriginX:h?.x??0,plotOriginY:h?.y??0,windowAreaXMin:u?.x??0,windowAreaYMin:u?.y??0,windowAreaXMax:p?.x??0,windowAreaYMax:p?.y??0,printScaleNominator:a("paper_units")??1,printScaleDenominator:a("drawing_units")??1,layoutFlag:a("plot_flags")??0,plotPaperUnit:a("plot_paper_unit")??1,plotRotation:g,plotType:a("plot_type")??5,currentStyleSheet:a("stylesheet")??"",standardScaleType:a("std_scale_type")??0,shadePlotMode:a("shadeplot_type")??0,shadePlotResolution:a("shadeplot_reslevel")??0,shadePlotCustomDPI:a("shadeplot_customdpi")??void 0,scaleFactor:a("std_scale_factor")??1,imageOriginX:y?.x??0,imageOriginY:y?.y??0,shadePlotId:m?e.dwg_ref_get_id(m)??"":""}}convertMLeaderStyle(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),a=u=>n.dwg_dynapi_entity_data(t,u),l=u=>n.dwg_ref_get_id(u),d=u=>u>0,h=u=>u!=null?ms(u):void 0;return{...r,subclassMarker:"AcDbMLeaderStyle",unknown1:a("class_version"),contentType:a("content_type"),drawMLeaderOrderType:a("mleader_order"),drawLeaderOrderType:a("leader_order"),maxLeaderSegmentPoints:a("max_points"),firstSegmentAngleConstraint:a("first_seg_angle"),secondSegmentAngleConstraint:a("second_seg_angle"),leaderLineType:a("type"),leaderLineColor:h(a("line_color")),leaderLineTypeId:l(a("line_type")),leaderLineWeight:a("linewt"),landingEnabled:d(a("has_landing")),landingGap:a("landing_gap"),doglegEnabled:d(a("has_dogleg")),doglegLength:a("landing_dist"),description:a("description"),arrowheadId:l(a("arrow_head")),arrowheadSize:a("arrow_head_size"),defaultMTextContents:a("text_default"),textStyleId:l(a("text_style")),textLeftAttachmentType:a("attach_left"),textAngleType:a("text_angle_type"),textAlignmentType:a("text_align_type"),textRightAttachmentType:a("attach_right"),textColor:h(a("text_color")),textHeight:a("text_height"),textFrameEnabled:d(a("has_text_frame")),textAlignAlwaysLeft:d(a("text_always_left")),alignSpace:a("align_space"),blockContentId:l(a("block")),blockContentColor:h(a("block_color")),blockContentScale:a("block_scale"),blockContentScaleEnabled:d(a("use_block_scale")),blockContentRotation:a("block_rotation"),blockContentRotationEnabled:d(a("use_block_rotation")),blockContentConnectionType:a("block_connection"),scale:a("scale"),overwritePropertyValue:d(a("is_changed")),annotative:d(a("is_annotative")),breakGapSize:a("break_size"),textAttachmentDirection:a("attach_dir"),bottomTextAttachmentDirection:a("attach_bottom"),topTextAttachmentDirection:a("attach_top"),unknown2:d(a("text_extended"))}}convertSpatialFilter(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),a=n.dwg_dynapi_entity_data(t,"origin"),l=n.dwg_dynapi_entity_data(t,"num_clip_verts"),d=n.dwg_dynapi_entity_data(t,"clip_verts"),h=n.dwg_ptr_to_point2d_array(d,l),u=n.dwg_dynapi_entity_data(t,"extrusion"),p=n.dwg_dynapi_entity_data(t,"display_boundary_on"),y=n.dwg_dynapi_entity_data(t,"front_clip_on"),m=n.dwg_dynapi_entity_data(t,"front_clip_z"),g=n.dwg_dynapi_entity_data(t,"back_clip_on"),E=n.dwg_dynapi_entity_data(t,"back_clip_z"),M=n.dwg_dynapi_entity_data(t,"transform"),A=n.dwg_ptr_to_double_array(M,12),b=n.dwg_dynapi_entity_data(t,"inverse_transform"),R=n.dwg_ptr_to_double_array(b,12);return{...r,origin:a,numberOfPointsOnClipBoundary:l,vertices:h,extrusionDirection:u,clipBoundaryVisible:!!p,frontClippingPlaneFlag:!!y,frontClippingPlaneDistance:m,backClippingPlaneFlag:!!g,backClippingPlaneDistance:E,matrix:A,invertBlockMatrix:R}}convertGroup(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),a=n.dwg_dynapi_entity_data(t,"name")??"",l=!!n.dwg_dynapi_entity_data(t,"unnamed"),d=n.dwg_dynapi_entity_data(t,"selectable"),h=d!=null?!!d:!0,u=n.dwg_dynapi_entity_data(t,"num_groups")??0,p=n.dwg_dynapi_entity_data(t,"groups")??0,m=(u>0&&p?n.dwg_ptr_to_object_ref_array(p,u):[]).map(g=>kt(g.absolute_ref));return{...r,description:a,unnamed:l,selectable:h,objectHandles:m}}convertXRecord(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),a=n.dwg_dynapi_entity_data(t,"cloning"),l=n.dwg_object_xrecord_get_xdata(t)??[],d=n.dwg_object_get_tio(e),h=d?n.dwg_object_object_get_xdicobjhandle_object(d):null,u=h&&h.absolute_ref?kt(h.absolute_ref):void 0;return{...r,...a!=null?{cloning:a}:{},...u?{extensionDictionary:u}:{},data:l}}refId(t){return t?this.libredwg.dwg_ref_get_id(t)??"0":"0"}refIds(t,e){return!t||e<=0?[]:this.libredwg.dwg_ptr_to_object_ref_array(t,e).map(n=>kt(n.absolute_ref))}assocHandleRefs(t,e){let n=this.libredwg,r=n.dwg_dynapi_subclass_size("ASSOCACTION_Deps"),a=[];if(!t||r<=0)return a;for(let l=0;l<e;l++){let d=t+l*r;a.push({handle:this.refId(n.dwg_dynapi_subclass_data(d,"ASSOCACTION_Deps","dep")),isOwned:!!n.dwg_dynapi_subclass_data(d,"ASSOCACTION_Deps","is_owned")})}return a}assocVariant(t){let e=this.libredwg,n=e.dwg_dynapi_subclass_data(t,"EvalVariant","code")??0,r=d=>e.dwg_dynapi_subclass_data(t,"EvalVariant",d),a=(d,h)=>n>=d&&n<=h,l=null;return a(38,59)||a(140,149)||a(460,469)||a(1040,1042)?l=r("u.bd"):a(90,99)||a(420,429)||a(440,459)||n===1071?l=r("u.bl")|0:a(60,79)||a(170,179)||a(270,279)||a(370,389)||a(400,409)||n===1070?l=r("u.bs")<<16>>16:a(280,289)?l=r("u.rc"):(a(1,4)||a(6,9)||a(100,102)||a(300,309)||a(410,419)||a(430,439)||a(470,479)||n===999||a(1e3,1009))&&(l=null),{code:n,value:l}}assocValueParams(t,e){let n=this.libredwg,r=n.dwg_dynapi_subclass_size("VALUEPARAM"),a=n.dwg_dynapi_subclass_size("VALUEPARAM_vars"),l=[];if(!t||r<=0)return l;for(let d=0;d<e;d++){let h=t+d*r,u=g=>n.dwg_dynapi_subclass_data(h,"VALUEPARAM",g),p=u("num_vars")??0,y=u("vars"),m=[];for(let g=0;y&&a>0&&g<p;g++){let E=y+g*a;m.push({...this.assocVariant(E),variableHandle:this.refId(n.dwg_dynapi_subclass_data(E,"VALUEPARAM_vars","handle"))})}l.push({classVersion:u("class_version")??0,name:u("name")??"",unitType:u("unit_type")??0,values:m,controlledObjectDependencyHandle:this.refId(u("controlled_objdep"))})}return l}convertAssocAction(t,e){let n=this.libredwg,r=a=>n.dwg_dynapi_entity_data(t,a);return{...this.getCommonObjectAttrs(e),classVersion:r("class_version")??0,status:r("geometry_status")??0,owningNetworkHandle:this.refId(r("owningnetwork")),actionBodyHandle:this.refId(r("actionbody")),actionIndex:r("action_index")??0,maxDependencyIndex:r("max_assoc_dep_index")??0,dependencies:this.assocHandleRefs(r("deps"),r("num_deps")??0),ownedParamHandles:this.refIds(r("owned_params"),r("num_owned_params")??0),valueParams:this.assocValueParams(r("values"),r("num_values")??0)}}convertAssocNetwork(t,e){let n=this.libredwg,r=a=>n.dwg_dynapi_entity_data(t,a);return{...this.convertAssocAction(t,e),networkVersion:r("network_version")??0,maxActionIndex:r("network_action_index")??0,actions:this.assocHandleRefs(r("actions"),r("num_actions")??0),ownedActionHandles:this.refIds(r("owned_actions"),r("num_owned_actions")??0)}}convertAssocDependency(t,e){let n=this.libredwg,r=a=>n.dwg_dynapi_entity_data(t,a);return{...this.getCommonObjectAttrs(e),classVersion:r("class_version")??0,status:r("status")??0,isReadDependency:!!r("is_read_dep"),isWriteDependency:!!r("is_write_dep"),isAttachedToObject:!!r("is_attached_to_object"),isDelegatingToOwningAction:!!r("is_delegating_to_owning_action"),order:(r("order")??0)|0,name:r("has_name")?r("name")??"":"",dependentOnHandle:this.refId(r("dep_on")),prevDependencyHandle:this.refId(r("readdep")),nextDependencyHandle:this.refId(r("node")),dependencyBodyHandle:this.refId(r("dep_body")),dependencyIndex:(r("depbodyid")??0)|0}}convertAssocArrayActionBody(t,e){let n=this.libredwg,r=p=>n.dwg_dynapi_entity_data(t,p),a=p=>p?n.dwg_ptr_to_double_array(p,16):[],l=[],d=r("num_arrayitems")??0,h=r("arrayitems"),u=n.dwg_dynapi_subclass_size("ASSOCARRAYITEM");for(let p=0;h&&u>0&&p<d;p++){let y=h+p*u,m=(A,b=y)=>n.dwg_dynapi_subclass_data(b,"ASSOCARRAYITEM",A),g=m("flags")??0,E;if(g&4)E=a(m("transmatrix"));else{let A=m("x_dir")??{x:0,y:0,z:0};E=[1,0,0,A.x,0,1,0,A.y,0,0,1,A.z,0,0,0,1]}let M=g&2?a(m("rel_transform")):void 0;l.push({...M?{relativeMatrix:M}:{},...g&16?{secondaryEntityHandle:this.refId(m("h2"))}:{},classVersion:m("class_version")??0,itemIndex:m("itemloc")??0,rowIndex:m("itemloc",y+4)??0,levelIndex:m("itemloc",y+8)??0,flags:g,matrix:E,entityHandle:this.refId(m("h1"))})}return{...this.getCommonObjectAttrs(e),actionBodyVersion:r("aab_version")??0,classVersion:r("aaab_version")??0,parametersClassName:r("paramblock")??"",parametersVersion:r("aap_version")??0,items:l,arrayTransform:a(r("transmatrix"))}}convertAssocActionParamBase(t,e){let n=this.libredwg,r=a=>n.dwg_dynapi_entity_data(t,a);return{...this.getCommonObjectAttrs(e),classVersion:r("is_r2013")??0,paramVersion:r("aap_version")??0,name:r("name")??"",singleDependencyVersion:r("asdap_class_version")??0,dependencyHandle:this.refId(r("dep"))}}convertAssocVertexActionParam(t,e){let n=this.libredwg;return{...this.convertAssocActionParamBase(t,e),vertexVersion:n.dwg_dynapi_entity_data(t,"class_version")??0,point:n.dwg_dynapi_entity_data(t,"pt")??{x:0,y:0,z:0}}}convertAssocEdgeActionParam(t,e){let n=this.libredwg,r=a=>n.dwg_dynapi_entity_data(t,a);return{...this.convertAssocActionParamBase(t,e),edgeVersion:r("class_version")??0,hasCachedCurve:!!r("has_action"),curveType:r("action_type")??0}}getCommonObjectAttrs(t){let e=this.libredwg,n=e.dwg_object_get_tio(t),r=e.dwg_object_object_get_ownerhandle_object(n),a=e.dwg_object_get_handle_object(t);return{handle:kt(a.value),ownerHandle:kt(r.absolute_ref)}}},$t=class i{constructor(){St(this,"min"),St(this,"max"),St(this,"valid"),this.min={x:1/0,y:1/0},this.max={x:-1/0,y:-1/0},this.valid=!1}expandByPoint(t){return this.min.x=Math.min(this.min.x,t.x),this.min.y=Math.min(this.min.y,t.y),this.max.x=Math.max(this.max.x,t.x),this.max.y=Math.max(this.max.y,t.y),this.valid=!0,this}transform(t,e){let n=this.getCorners().map(r=>({x:r.x*t.x+e.x,y:r.y*t.y+e.y}));this.reset();for(let r of n)this.expandByPoint(r);return this}rotate(t,e){let n=Math.cos(t),r=Math.sin(t),a=this.getCorners().map(l=>{let d=l.x-e.x,h=l.y-e.y;return{x:e.x+d*n-h*r,y:e.y+d*r+h*n}});this.reset();for(let l of a)this.expandByPoint(l);return this}clone(){let t=new i;return t.min={x:this.min.x,y:this.min.y},t.max={x:this.max.x,y:this.max.y},t.valid=this.valid,t}reset(){this.min={x:1/0,y:1/0},this.max={x:-1/0,y:-1/0},this.valid=!1}getCorners(){return[{x:this.min.x,y:this.min.y},{x:this.min.x,y:this.max.y},{x:this.max.x,y:this.min.y},{x:this.max.x,y:this.max.y}]}};function $l(i,t,e,n,r){let a=e.length;if(a===0)throw new Error("points must not be empty");let l=e[0].length;if(i<0||i>1)throw new Error(`t out of bounds [0,1]: ${i}`);if(t<1)throw new Error("degree must be at least 1 (linear)");if(t>a-1)throw new Error("degree must be less than or equal to point count - 1");let d=r??new Array(a).fill(1),h=n??(()=>{let M=[];for(let A=0;A<a+t+1;A++)M.push(A);return M})();if(h.length!==a+t+1)throw new Error("bad knot vector length");let u=[t,h.length-1-t],p=h[u[0]],y=h[u[1]];i=i*(y-p)+p,i=Math.max(i,p),i=Math.min(i,y);let m=u[0];for(;m<u[1]&&!(i>=h[m]&&i<=h[m+1]);m++);let g=new Array(a);for(let M=0;M<a;M++){g[M]=new Array(l+1);for(let A=0;A<l;A++)g[M][A]=e[M][A]*d[M];g[M][l]=d[M]}for(let M=1;M<=t+1;M++)for(let A=m;A>m-t-1+M;A--){let b=h[A+t+1-M]-h[A],R=b===0?0:(i-h[A])/b;for(let T=0;T<l+1;T++)g[A][T]=(1-R)*g[A-1][T]+R*g[A][T]}let E=new Array(l);for(let M=0;M<l;M++)E[M]=ql(g[m][M]/g[m][l],-9);return E}function ql(i,t){if(isNaN(i)||!Number.isInteger(t))return NaN;let[e,n="0"]=i.toString().split("e"),r=Math.round(+`${e}e${+n-t}`),[a,l="0"]=r.toString().split("e");return+`${a}e${+l+t}`}var ei={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi=[0,16711680,16776960,65280,65535,255,16711935,16777215,8421504,12632256,16711680,16744319,13369344,13395558,10027008,10046540,8323072,8339263,4980736,4990502,16727808,16752511,13382400,13401958,10036736,10051404,8331008,8343359,4985600,4992806,16744192,16760703,13395456,13408614,10046464,10056268,8339200,8347455,4990464,4995366,16760576,16768895,13408512,13415014,10056192,10061132,8347392,8351551,4995328,4997670,16776960,16777087,13421568,13421670,10000384,10000460,8355584,8355647,5000192,5000230,12582656,14679935,10079232,11717734,7510016,8755276,6258432,7307071,3755008,4344870,8388352,12582783,6736896,10079334,5019648,7510092,4161280,6258495,2509824,3755046,4194048,10485631,3394560,8375398,2529280,6264908,2064128,5209919,1264640,3099686,65280,8388479,52224,6736998,38912,5019724,32512,4161343,19456,2509862,65343,8388511,52275,6737023,38950,5019743,32543,4161359,19475,2509871,65407,8388543,52326,6737049,38988,5019762,32575,4161375,19494,2509881,65471,8388575,52377,6737074,39026,5019781,32607,4161391,19513,2509890,65535,8388607,52428,6737100,39064,5019800,32639,4161407,19532,2509900,49151,8380415,39372,6730444,29336,5014936,24447,4157311,14668,2507340,32767,8372223,26316,6724044,19608,5010072,16255,4153215,9804,2505036,16383,8364031,13260,6717388,9880,5005208,8063,4149119,4940,2502476,255,8355839,204,6710988,152,5000344,127,4145023,76,2500172,4129023,10452991,3342540,8349388,2490520,6245528,2031743,5193599,1245260,3089996,8323327,12550143,6684876,10053324,4980888,7490712,4128895,6242175,2490444,3745356,12517631,14647295,10027212,11691724,7471256,8735896,6226047,7290751,3735628,4335180,16711935,16744447,13369548,13395660,9961624,9981080,8323199,8339327,4980812,4990540,16711871,16744415,13369497,13395634,9961586,9981061,8323167,8339311,4980793,4990530,16711807,16744383,13369446,13395609,9961548,9981042,8323135,8339295,4980774,4990521,16711743,16744351,13369395,13395583,9961510,9981023,8323103,8339279,4980755,4990511,3355443,5987163,8684676,11382189,14079702,16777215,0];function An(i,t,e){return Math.max(t,Math.min(e,i))}var vs=class Es{constructor(){St(this,"_colorIndex"),St(this,"_color"),St(this,"_colorName"),this._colorIndex=256,this._color=null,this._colorName=null}get color(){return this._color}set color(t){t==null?this._color=null:(this._color=Math.round(An(t,0,256*256*256-1)),this._colorIndex=this.getColorIndexByValue(this._color),this._colorName=this.getColorNameByValue(this._color))}get hexColor(){if(this._color&&this._color>0&&this._color<=16777215){let t=this._color.toString(16).toUpperCase();for(;t.length<6;)t="0"+t;return`0x${t}`}return""}get cssColor(){return`rgb(${this.red},${this.green},${this.blue})`}get red(){return this.color!=null?this.color>>16&255:null}get green(){return this.color!=null?this.color>>8&255:null}get blue(){return this.color!=null?this.color&255:null}get colorIndex(){return this._colorIndex}set colorIndex(t){t==null?this._colorIndex=null:(this._colorIndex=An(t,0,256),this._color=Wi[t],this._colorName=this.getColorNameByValue(this._color))}get colorName(){return this._colorName}set colorName(t){if(t){let e=ei[t.toLowerCase()];e!==void 0?(this._colorName=t,this._color=e,this._colorIndex=this.getColorIndexByValue(this._color)):console.warn("Unknown color: "+t)}else this._colorName=null}get hasColorName(){return this._colorName==null}get hasColorIndex(){return this._colorIndex==null}get isByLayer(){return this.colorIndex==256}setByLayer(){return this.colorIndex=256,this}get isByBlock(){return this.colorIndex==0}setByBlock(){return this.colorIndex=0,this}setScalar(t){return this.setRGB(t,t,t),this}setRGB(t,e,n){let r=Math.round(An(t,0,255)),a=Math.round(An(e,0,255)),l=Math.round(An(n,0,255));return this.color=(r<<16)+(a<<8)+l,this}setColorName(t){let e=ei[t.toLowerCase()];return e!==void 0?this.color=e:console.warn("Unknown color "+t),this}clone(){let t=new Es;return t.colorIndex=this.colorIndex,t.color=this.color,t._colorName=this._colorName,this}copy(t){return this.colorIndex=t.colorIndex,this.color=t.color,this._colorName=t._colorName,this}equals(t){return t.color==this.color&&t.colorIndex==this.colorIndex&&t._colorName==this._colorName}toString(){return this.isByLayer?"ByLayer":this.isByBlock?"ByBlock":this.colorName?this.colorName:this.hexColor}getColorNameByValue(t){for(let[e,n]of Object.entries(ei))if(n===t)return e;return null}getColorIndexByValue(t){let e=Wi.length-1;for(let n=1;n<e;++n)if(Wi[n]===t)return n;return null}};St(vs,"NAMES",ei);var Kl=vs,Ae=class i{constructor(t,e){St(this,"x"),St(this,"y"),this.x=t,this.y=e}add(t){return new i(this.x+t.x,this.y+t.y)}sub(t){return new i(this.x-t.x,this.y-t.y)}multiply(t){return new i(this.x*t,this.y*t)}length(){return Math.sqrt(this.x**2+this.y**2)}norm(){let t=this.length();return t===0?new i(0,0):new i(this.x/t,this.y/t)}};function Zl(i,t,e,n=5){let r,a,l;e<0?(r=Math.atan(-e)*4,a=new Ae(i.x,i.y),l=new Ae(t.x,t.y)):(r=Math.atan(e)*4,a=new Ae(t.x,t.y),l=new Ae(i.x,i.y));let d=l.sub(a),h=d.length(),u=a.add(d.multiply(.5)),p=Math.abs(h/2/Math.tan(r/2)),y=d.norm(),m=new Ae(y.x*Math.cos(Math.PI/2)-y.y*Math.sin(Math.PI/2),y.y*Math.cos(Math.PI/2)+y.x*Math.sin(Math.PI/2)),g=r<Math.PI?u.add(m.multiply(-p)):u.add(m.multiply(p)),E=Math.atan2(l.y-g.y,l.x-g.x)/Math.PI*180,M=Math.atan2(a.y-g.y,a.x-g.x)/Math.PI*180;M<E&&(M+=360);let A=l.sub(g).length(),b=Math.floor(E/n)*n+n,R=Math.ceil(M/n)*n-n,T=[];for(let I=b;I<=R;I+=n){let L=I/180*Math.PI,O=g.add(new Ae(Math.cos(L)*A,Math.sin(L)*A));T.push(O)}return e<0&&T.reverse(),T}function Jl(i,t=!1){let e=[],n=i.vertices.map(r=>({x:r.x,y:r.y,bulge:r.bulge}));t&&n.push(n[0]);for(let r=0,a=n.length;r<a-1;++r){let l=n[r],d=n[r+1];e.push(l),n[r].bulge&&(e=e.concat(Zl(l,d,i.vertices[r].bulge))),r===a-2&&e.push(d)}return e}var Zi=class{constructor(){St(this,"blockMap",new Map)}rotate(t,e){let n=Math.cos(e),r=Math.sin(e);return{x:t.x*n-t.y*r,y:t.x*r+t.y*n}}interpolateBSpline(t,e,n,r=25,a){let l=[],d=t.map(p=>[p.x,p.y]),h=[n[e]],u=[n[e],n[n.length-1-e]];for(let p=e+1;p<n.length-e;++p)h[h.length-1]!==n[p]&&h.push(n[p]);for(let p=1;p<h.length;++p){let y=h[p-1],m=h[p];for(let g=0;g<=r;++g){let M=(g/r*(m-y)+y-u[0])/(u[1]-u[0]);M=Math.max(0,Math.min(1,M));let A=$l(M,e,d,n,a);l.push({x:A[0],y:A[1]})}}return l}addFlipXIfApplicable(t,{bbox:e,element:n}){return"extrusionDirection"in t&&t.extrusionDirection.z===-1?{bbox:new $t().expandByPoint({x:-e.min.x,y:e.min.y}).expandByPoint({x:-e.max.x,y:e.max.y}),element:`<g transform="matrix(-1 0 0 1 0 0)">${n}</g>`}:{bbox:e,element:n}}line(t){let e=new $t().expandByPoint({x:t.startPoint.x,y:t.startPoint.y}).expandByPoint({x:t.endPoint.x,y:t.endPoint.y}),n=`<line x1="${t.startPoint.x}" y1="${t.startPoint.y}" x2="${t.endPoint.x}" y2="${t.endPoint.y}" />`;return{bbox:e,element:n}}ray(t){let n=t.firstPoint,r={x:n.x+t.unitDirection.x*1e4,y:n.y+t.unitDirection.y*1e4},a=new $t().expandByPoint(n).expandByPoint(r),l=`<line x1="${n.x}" y1="${n.y}" x2="${r.x}" y2="${r.y}" />`;return{bbox:a,element:l}}xline(t){let n={x:t.firstPoint.x-t.unitDirection.x*1e4,y:t.firstPoint.y-t.unitDirection.y*1e4},r={x:t.firstPoint.x+t.unitDirection.x*1e4,y:t.firstPoint.y+t.unitDirection.y*1e4},a=new $t().expandByPoint(n).expandByPoint(r),l=`<line x1="${n.x}" y1="${n.y}" x2="${r.x}" y2="${r.y}" />`;return{bbox:a,element:l}}extractMTextLines(t){return t.replace(/\\U\+([0-9A-Fa-f]{4})/g,(e,n)=>String.fromCharCode(parseInt(n,16))).replace(/\\P/g,`
`).replace(/\\[LOlo]/g,"").replace(/\\[Ff][^;\\]*?(?:\|[^;\\]*)*;/g,"").replace(/\\[KkCcHhWwTtAa][^;\\]*;?/g,"").replace(/\\[a-zA-Z]+;?/g,"").replace(/%%(d|p|c|%)/gi,"").replace(/\\\\/g,"\\").replace(/\\~/g,"\xA0").replace(/[{}]/g,"").split(`
`).map(e=>e.trim()).filter(e=>e.length>0)}lines(t,e,n,r,a="start"){let l=new $t().expandByPoint({x:n.x,y:n.y}).expandByPoint({x:n.x+r,y:n.y-t.length*e*1.5}),d=t.map((h,u)=>{let p=n.x,y=n.y-u*e*1.5,m=`translate(${p},${y}) scale(1,-1) translate(${-p},${-y})`;return`<text x="${p}" y="${y}" font-size="${e}" text-anchor="${a}" transform="${m}">${h}</text>`});return{bbox:l,element:d.join(`
`)}}mtext(t){let e=t.textHeight,n=t.insertionPoint,r=this.extractMTextLines(t.text),a=t.attachmentPoint,l="start";return a==Fe.BottomCenter||a==Fe.MiddleCenter||a==Fe.TopCenter?l="middle":(a==Fe.BottomRight||a==Fe.MiddleRight||a==Fe.TopRight)&&(l="end"),this.lines(r,e,n,t.extentsWidth,l)}table(t){let{rowCount:e,columnCount:n,rowHeightArr:r,columnWidthArr:a,startPoint:l,cells:d}=t,h=l.x,u=l.y,p=[];for(let A=0,b=u;A<e;A++){let R=r[A],T=h;for(let I=0;I<n;I++){let L=A*n+I,O=d[L],k=a[I];p.push({x:T,y:b,width:k,height:R,cell:O,row:A,col:I}),T+=k}b+=R}let y=p.map(({x:A,y:b,width:R,height:T,cell:I})=>{let L=[];I.topBorderVisibility&&L.push(`<line x1="${A}" y1="${b}" x2="${A+R}" y2="${b}" stroke="black" />`),I.bottomBorderVisibility&&L.push(`<line x1="${A}" y1="${b+T}" x2="${A+R}" y2="${b+T}" stroke="black" />`),I.leftBorderVisibility&&L.push(`<line x1="${A}" y1="${b}" x2="${A}" y2="${b+T}" stroke="black" />`),I.rightBorderVisibility&&L.push(`<line x1="${A+R}" y1="${b}" x2="${A+R}" y2="${b+T}" stroke="black" />`);let O=A+R/2,k=b+T/2+I.textHeight/3,D=`<text x="${O}" y="${k}" font-size="${I.textHeight}" text-anchor="middle" dominant-baseline="middle">${I.text}</text>`;return[...L,D].join(`
`)}).join(`
`),m=a.reduce((A,b)=>A+b,0),g=r.reduce((A,b)=>A+b,0),E=new $t().expandByPoint({x:h,y:u}).expandByPoint({x:h+m,y:u+g}),M=`
  <svg xmlns="http://www.w3.org/2000/svg" width="${m}" height="${g}" viewBox="${h} ${u} ${m} ${g}">
  ${y}
  </svg>
    `.trim();return{bbox:E,element:M}}text(t){let e=t.textHeight,n=t.startPoint,r=[t.text],a=t.endPoint.x-t.endPoint.x;t.halign==0&&(a=t.text.length*e+t.startPoint.x);let l="start";return t.halign==Hi.CENTER?l="middle":t.halign==Hi.RIGHT&&(l="end"),this.lines(r,e,n,a,l)}vertices(t,e=!1){let n=t.reduce((a,l)=>a.expandByPoint(l),new $t),r=t.reduce((a,l,d)=>(a+=d===0?"M":"L",a+=l.x+","+l.y,a),"");return e&&(r+="Z"),{bbox:n,element:`<path d="${r}" />`}}circle(t){let e=new $t().expandByPoint({x:t.center.x+t.radius,y:t.center.y+t.radius}).expandByPoint({x:t.center.x-t.radius,y:t.center.y-t.radius}),n=`<circle cx="${t.center.x}" cy="${t.center.y}" r="${t.radius}" />`;return{bbox:e,element:n}}ellipseOrArc(t,e,n,r,a,l,d){let h=Math.sqrt(n*n+r*r),u=a*h,p=-Math.atan2(-r,n),y=this.bboxEllipseOrArc(t,e,n,r,a,l,d);if(Math.abs(l-d)<1e-9||Math.abs(l-d+Math.PI*2)<1e-9){let m=`<g transform="rotate(${p/Math.PI*180} ${t}, ${e})"><ellipse cx="${t}" cy="${e}" rx="${h}" ry="${u}" /></g>`;return{bbox:y,element:m}}else{let m=this.rotate({x:Math.cos(l)*h,y:Math.sin(l)*u},p),g={x:t+m.x,y:e+m.y},E=this.rotate({x:Math.cos(d)*h,y:Math.sin(d)*u},p),M={x:t+E.x,y:e+E.y},b=(d<l?d+Math.PI*2:d)-l<Math.PI?0:1,T=`<path d="${`M ${g.x} ${g.y} A ${h} ${u} ${p/Math.PI*180} ${b} 1 ${M.x} ${M.y}`}" />`;return{bbox:y,element:T}}}bboxEllipseOrArc(t,e,n,r,a,l,d){for(;l<0;)l+=Math.PI*2;for(;d<=l;)d+=Math.PI*2;let h=[];if(Math.abs(n)<1e-12||Math.abs(r)<1e-12)for(let g=0;g<4;g++)h.push(g/2*Math.PI);else h[0]=Math.atan(-r*a/n)-Math.PI,h[1]=Math.atan(n*a/r)-Math.PI,h[2]=h[0]-Math.PI,h[3]=h[1]-Math.PI;for(let g=4;g>=0;g--){for(;h[g]<l;)h[g]+=Math.PI*2;h[g]>d&&h.splice(g,1)}h.push(l),h.push(d);let u=h.map(g=>({x:Math.cos(g),y:Math.sin(g)})),p=[[n,-r*a],[r,n*a]];return u.map(g=>({x:g.x*p[0][0]+g.y*p[0][1]+t,y:g.x*p[1][0]+g.y*p[1][1]+e})).reduce((g,E)=>(g.expandByPoint(E),g),new $t)}ellipse(t){let{bbox:e,element:n}=this.ellipseOrArc(t.center.x,t.center.y,t.majorAxisEndPoint.x,t.majorAxisEndPoint.y,t.axisRatio,t.startAngle,t.endAngle);return{bbox:e,element:n}}arc(t){let{bbox:e,element:n}=this.ellipseOrArc(t.center.x,t.center.y,t.radius,0,1,t.startAngle,t.endAngle);return{bbox:e,element:n}}dimension(t){let e=this.blockMap.get(t.name);return e?{bbox:e.bbox,element:`<use href="#${t.name}" />`}:null}insert(t){let e=this.blockMap.get(t.name);if(e){let n=t.insertionPoint,r=t.rotation*(180/Math.PI),a=`translate(${n.x},${n.y}) rotate(${r}) scale(${t.xScale},${t.yScale})`;return{bbox:e.bbox.clone().transform({x:t.xScale,y:t.yScale},{x:n.x,y:n.y}).rotate(t.rotation,n),element:`<use href="#${t.name}" transform="${a}" />`}}return null}block(t,e){let n=t.entities,{bbox:r,elements:a}=n.reduce((l,d)=>{let h=this.entityToBoundsAndElement(d);if(h){let{bbox:u,element:p}=h;u.valid&&(l.bbox.expandByPoint(u.min),l.bbox.expandByPoint(u.max));let y=this.getEntityColor(e.tables.LAYER.entries,d),m=d.type=="TEXT"||d.type=="MTEXT"?y.cssColor:"none";y.isByBlock?l.elements.push(`<g id="${d.handle}">${p}</g>`):l.elements.push(`<g id="${d.handle}" stroke="${y.cssColor}" fill="${m}">${p}</g>`)}return l},{bbox:new $t,elements:[]});return r.valid?{bbox:r,element:`<g id="${t.name}">${a.join(`
`)}</g>`}:null}entityToBoundsAndElement(t){let e=null;switch(t.type){case"ARC":e=this.arc(t);break;case"CIRCLE":e=this.circle(t);break;case"DIMENSION":e=this.dimension(t);break;case"ELLIPSE":e=this.ellipse(t);break;case"INSERT":e=this.insert(t);break;case"LINE":e=this.line(t);break;case"LWPOLYLINE":{let n=t,r=!!(n.flag&512),a=Jl(n,r);e=this.vertices(a,r);break}case"MTEXT":e=this.mtext(t);break;case"SPLINE":{let n=t;e=this.vertices(this.interpolateBSpline(n.controlPoints,n.degree,n.knots,25,n.weights));break}case"POLYLINE":break;case"RAY":e=this.ray(t);break;case"TABLE":case"ACAD_TABLE":e=this.table(t);break;case"TEXT":e=this.text(t);break;case"XLINE":e=this.xline(t);break;default:e=null;break}return e?this.addFlipXIfApplicable(t,e):null}getEntityColor(t,e){let n=new Kl;if(e.colorIndex!=null?n.colorIndex=e.colorIndex:e.colorName?n.colorName=e.colorName:e.color!=null&&(n.color=e.color),n.colorIndex==7&&(n.colorIndex=256),n.isByLayer){let r=t.find(a=>a.name===e.layer);r!=null&&(n.colorIndex=r.colorIndex)}return n.color==null&&(n.color=16777215),n}convert(t){let e=null;this.blockMap.clear();let n="";t.tables.BLOCK_RECORD.entries.forEach(l=>{if(Ki(l.name))e=l;else{let d=this.block(l,t);d&&(n+=d.element,this.blockMap.set(l.name,d))}});let r=this.block(e,t),a=r&&r.bbox.valid?{x:r.bbox.min.x,y:-r.bbox.max.y,width:r.bbox.max.x-r.bbox.min.x,height:r.bbox.max.y-r.bbox.min.y}:{x:0,y:0,width:0,height:0};return`<?xml version="1.0"?>
<svg
  xmlns="http://www.w3.org/2000/svg"
  xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1"
  preserveAspectRatio="xMinYMin meet"
  viewBox="${a.x} ${a.y} ${a.width} ${a.height}"
  width="100%" height="100%"
>
  <defs>${n}</defs>
  <g stroke="#000000" stroke-width="0.1%" fill="none" transform="matrix(1,0,0,-1,0,0)">
    ${r?r.element:""}
  </g>
</svg>`}},fs=_s.findIndex(i=>i.type==="r2007");var Qi=class Ji{constructor(t){return St(this,"wasmInstance"),St(this,"decoder"),St(this,"activeDwg",0),this.wasmInstance=t,new Proxy(this,{get:(e,n,r)=>n in e?Reflect.get(e,n,r):Reflect.get(e.wasmInstance,n,r)})}dwg_read_data(t,e){let n=typeof t=="string"?new TextEncoder().encode(t):new Uint8Array(t);if(e==qi.DWG){let r="tmp.dwg";try{this.wasmInstance.FS.writeFile(r,n);let a=this.wasmInstance.dwg_read_file(r);if(a.error&$i.OUTOFMEM)throw this.wasmInstance.dwg_abandon(a.data),new Error("Failed to decode DWG: out of WASM memory. Rebuild with pnpm build:wasm (INITIAL_MEMORY=1GB) or use a smaller file.");return a.error!=0&&console.warn("Open dwg file with error code:",a.error),a.data}finally{this.wasmInstance.FS.analyzePath(r,!1).exists&&this.wasmInstance.FS.unlink(r)}}else if(e==qi.DXF){let r="tmp.dxf";try{this.wasmInstance.FS.writeFile(r,n);let a=this.wasmInstance.dxf_read_file(r);if(a.error&$i.OUTOFMEM)throw this.wasmInstance.dwg_abandon(a.data),new Error("Failed to decode DXF: out of WASM memory. Rebuild with pnpm build:wasm (INITIAL_MEMORY=1GB) or use a smaller file.");return a.error!=0&&console.warn("Open dxf file with error code:",a.error),a.data?a.data:void 0}finally{this.wasmInstance.FS.analyzePath(r,!1).exists&&this.wasmInstance.FS.unlink(r)}}}dwg_write_dxf(t){let e="tmp.dwg",n="tmp.dxf";try{this.wasmInstance.FS.writeFile(e,new Uint8Array(t));let r=this.wasmInstance.dwg_write_dxf(e,n);return r!=0?(console.log("Convert dwg to dxf with error code: ",r),null):this.wasmInstance.FS.readFile(n)}finally{this.wasmInstance.FS.analyzePath(e,!1).exists&&this.wasmInstance.FS.unlink(e),this.wasmInstance.FS.analyzePath(n,!1).exists&&this.wasmInstance.FS.unlink(n)}}dwg_get_version_type(t){let e=this.wasmInstance.dwg_get_version_type(t);return _s[e]}dwg_get_codepage(t){return this.wasmInstance.dwg_get_codepage(t)}dwg_bmp(t){return this.wasmInstance.dwg_bmp(t)}dwg_get_num_classes(t){return this.wasmInstance.dwg_get_num_classes(t)}dwg_get_class(t,e){return this.wasmInstance.dwg_get_class(t,e)}convert(t){return this.prepareStringDecoder(t),new ni(this).convert(t)}convertEx(t){this.prepareStringDecoder(t);let e=new ni(this);return{database:e.convert(t),stats:e.getConversionStats()}}prepareStringDecoder(t){this.activeDwg=t;let e=this.wasmInstance.dwg_get_version_type(t),n=fs>=0&&e>=fs?"utf-8":Ul(this.dwg_get_codepage(t));this.decoder=new TextDecoder(n||"utf-8")}dwg_to_svg(t){return new Zi().convert(t)}dwg_free(t){if(t){t===this.activeDwg&&(this.activeDwg=0,this.decoder=void 0);try{this.wasmInstance.dwg_free(t)}catch{try{this.wasmInstance.dwg_abandon(t)}catch{}}}}dwg_free_object(t){this.wasmInstance.dwg_free_object(t)}dwg_ref_object(t,e){return this.wasmInstance.dwg_ref_object(t,e)}dwg_ref_object_silent(t,e){return this.wasmInstance.dwg_ref_object_silent(t,e)}dwg_ref_object_relative(t,e,n){return this.wasmInstance.dwg_ref_object_relative(t,e,n)}dwg_resolve_handle(t,e){return this.wasmInstance.dwg_resolve_handle(t,e)}dwg_resolve_handle_silent(t,e){return this.wasmInstance.dwg_resolve_handle_silent(t,e)}dwg_resolve_handleref(t,e){return this.wasmInstance.dwg_resolve_handleref(t,e)}dwg_ref_get_absref(t){if(!t)return null;let e=this.wasmInstance.dwg_ref_get_absref(t);return e===0?null:e}dwg_ref_get_handle_value(t){if(!t)return null;let e=this.wasmInstance.dwg_ref_get_handle_value(t);return e===0n?null:e}dwg_ref_get_handle_absolute_ref(t){if(!t)return null;let e=this.wasmInstance.dwg_ref_get_handle_absolute_ref(t);return e===0n?null:e}dwg_obj_get_handle_value(t){if(!t)return null;let e=this.wasmInstance.dwg_obj_get_handle_value(t);return e===0n?null:e}dwg_ref_get_id(t){let e=this.dwg_ref_get_absref(t);return e?.toString(16).toUpperCase()}dwg_ref_get_object_name(t){let e=this.wasmInstance,n=e.dwg_ref_get_object(t),r=e.dwg_object_to_object_tio(n);return this.dwg_dynapi_entity_data(r,"name")}dwg_obj_obj_to_object(t){return this.wasmInstance.dwg_obj_obj_to_object(t)}dwg_obj_generic_to_object(t){return this.wasmInstance.dwg_obj_generic_to_object(t)}dwg_object_to_object(t){return this.wasmInstance.dwg_object_to_object(t)}dwg_object_to_object_tio(t){return this.wasmInstance.dwg_object_to_object_tio(t)}dwg_object_to_entity(t){return this.wasmInstance.dwg_object_to_entity(t)}dwg_object_to_entity_tio(t){return this.wasmInstance.dwg_object_to_entity_tio(t)}dwg_getall_entities_in_model_space(t){let e=this.wasmInstance,n=e.dwg_model_space_object(t),r=[],a=e.get_first_owned_entity(n);for(;a;)r.push(a),a=e.get_next_owned_entity(n,a);return r}dwg_getall_object_by_type(t,e){let n=this.wasmInstance,r=n.dwg_get_num_objects(t),a=[];for(let l=0;l<r;l++){let d=n.dwg_get_object(t,l),h=n.dwg_object_to_object_tio(d);h&&n.dwg_object_get_fixedtype(d)==e&&a.push(h)}return a}dwg_getall_entity_by_type(t,e){let n=this.wasmInstance,r=n.dwg_get_num_objects(t),a=[];for(let l=0;l<r;l++){let d=n.dwg_get_object(t,l),h=n.dwg_object_to_entity_tio(d);h&&n.dwg_object_get_fixedtype(d)==e&&a.push(h)}return a}dwg_getall_LAYER(t){return this.dwg_getall_object_by_type(t,F.DWG_TYPE_LAYER)}dwg_getall_LTYPE(t){return this.dwg_getall_object_by_type(t,F.DWG_TYPE_LTYPE)}dwg_getall_STYLE(t){return this.dwg_getall_object_by_type(t,F.DWG_TYPE_STYLE)}dwg_getall_DIMSTYLE(t){return this.dwg_getall_object_by_type(t,F.DWG_TYPE_DIMSTYLE)}dwg_getall_VPORT(t){return this.dwg_getall_object_by_type(t,F.DWG_TYPE_VPORT)}dwg_getall_LAYOUT(t){return this.dwg_getall_object_by_type(t,F.DWG_TYPE_LAYOUT)}dwg_getall_BLOCK(t){return this.dwg_getall_object_by_type(t,F.DWG_TYPE_BLOCK)}dwg_getall_BLOCK_HEADER(t){return this.dwg_getall_object_by_type(t,F.DWG_TYPE_BLOCK_HEADER)}dwg_getall_IMAGEDEF(t){return this.dwg_getall_object_by_type(t,F.DWG_TYPE_IMAGEDEF)}dwg_getall_VERTEX_2D(t){return this.dwg_getall_entity_by_type(t,F.DWG_TYPE_VERTEX_2D)}dwg_getall_VERTEX_3D(t){return this.dwg_getall_entity_by_type(t,F.DWG_TYPE_VERTEX_3D)}dwg_getall_POLYLINE_2D(t){return this.dwg_getall_entity_by_type(t,F.DWG_TYPE_POLYLINE_2D)}dwg_getall_POLYLINE_3D(t){return this.dwg_getall_entity_by_type(t,F.DWG_TYPE_POLYLINE_3D)}dwg_getall_IMAGE(t){return this.dwg_getall_entity_by_type(t,F.DWG_TYPE_IMAGE)}dwg_getall_LWPOLYLINE(t){return this.dwg_getall_entity_by_type(t,F.DWG_TYPE_LWPOLYLINE)}dwg_ptr_to_object_ref_array(t,e){return this.wasmInstance.dwg_ptr_to_object_ref_array(t,e)}dwg_ptr_to_object_ref_ptr_array(t,e){return this.wasmInstance.dwg_ptr_to_object_ref_ptr_array(t,e)}dwg_ptr_to_wchar_string_array(t,e){return this.wasmInstance.dwg_ptr_to_wchar_string_array(t,e)}dwg_ptr_to_unsigned_char_array(t,e){return this.wasmInstance.dwg_ptr_to_unsigned_char_array(t,e)}dwg_ptr_to_signed_char_array(t,e){return this.wasmInstance.dwg_ptr_to_signed_char_array(t,e)}dwg_ptr_to_uint16_t_array(t,e){return this.wasmInstance.dwg_ptr_to_uint16_t_array(t,e)}dwg_ptr_to_int16_t_array(t,e){return this.wasmInstance.dwg_ptr_to_int16_t_array(t,e)}dwg_ptr_to_uint32_t_array(t,e){return this.wasmInstance.dwg_ptr_to_uint32_t_array(t,e)}dwg_ptr_to_int32_t_array(t,e){return this.wasmInstance.dwg_ptr_to_int32_t_array(t,e)}dwg_ptr_to_uint64_t_array(t,e){return this.wasmInstance.dwg_ptr_to_uint64_t_array(t,e)}dwg_ptr_to_int64_t_array(t,e){return this.wasmInstance.dwg_ptr_to_int64_t_array(t,e)}dwg_ptr_to_double_array(t,e){return this.wasmInstance.dwg_ptr_to_double_array(t,e)}dwg_ptr_to_point2d_array(t,e){return this.wasmInstance.dwg_ptr_to_point2d_array(t,e)}dwg_ptr_to_point3d_array(t,e){return this.wasmInstance.dwg_ptr_to_point3d_array(t,e)}dwg_ptr_to_point4d_array(t,e){return this.wasmInstance.dwg_ptr_to_point4d_array(t,e)}dwg_ptr_to_ltype_dash_array(t,e){return this.wasmInstance.dwg_ptr_to_ltype_dash_array(t,e)}dwg_ptr_to_table_cell_array(t,e){return this.wasmInstance.dwg_ptr_to_table_cell_array(t,e)}dwg_ptr_to_hatch_defline_array(t,e){return this.wasmInstance.dwg_ptr_to_hatch_defline_array(t,e)}dwg_ptr_to_hatch_path_array(t,e){return this.wasmInstance.dwg_ptr_to_hatch_path_array(t,e)}dwg_ptr_to_hatch_gradient_color_array(t,e){return this.wasmInstance.dwg_ptr_to_hatch_gradient_color_array(t,e)}dwg_ptr_to_mline_vertex_array(t,e){return this.wasmInstance.dwg_ptr_to_mline_vertex_array(t,e)}dwg_dynapi_entity_value(t,e){let n=this.wasmInstance.dwg_dynapi_entity_value(t,e);return n.bin&&this.decoder&&(n.data=this.decoder.decode(n.bin)),typeof n.data=="string"&&(n.data=cs(n.data)),n}dwg_dynapi_entity_data(t,e){return this.dwg_dynapi_entity_value(t,e).data}dwg_copy_bytes_from_heap(t,e){if(!Number.isSafeInteger(t)||t<=0||!Number.isSafeInteger(e)||e<=0)throw new RangeError("Invalid WASM heap byte range");if(e>Ji.MAX_SAB_BYTES)throw new RangeError("WASM heap byte range exceeds maximum size");let n=this.dwg_ptr_to_unsigned_char_array(t,e);if(!Array.isArray(n)||n.length!==e)throw new RangeError("WASM heap byte range is out of bounds");return Uint8Array.from(n)}dwg_dynapi_header_value(t,e){return this.wasmInstance.dwg_dynapi_header_value(t,e)}dwg_dynapi_header_data(t,e){return this.dwg_dynapi_header_value(t,e).data}dwg_dynapi_common_value(t,e){return this.wasmInstance.dwg_dynapi_common_value(t,e)}dwg_dynapi_common_data(t,e){return this.dwg_dynapi_common_value(t,e).data}dwg_dynapi_subclass_value(t,e,n){let r=this.wasmInstance.dwg_dynapi_subclass_value(t,e,n,this.activeDwg);return r.bin&&this.decoder&&(r.data=this.decoder.decode(r.bin)),typeof r.data=="string"&&(r.data=cs(r.data)),r}dwg_dynapi_subclass_data(t,e,n){return this.dwg_dynapi_subclass_value(t,e,n).data}dwg_dynapi_subclass_size(t){return this.wasmInstance.dwg_dynapi_subclass_size(t)}dwg_dynapi_entity_field_offset(t,e){return this.wasmInstance.dwg_dynapi_entity_field_offset(t,e)}dwg_dynapi_subclass_field_offset(t,e){return this.wasmInstance.dwg_dynapi_subclass_field_offset(t,e)}dwg_object_get_handle_object(t){return this.wasmInstance.dwg_object_get_handle_object(t)}dwg_object_object_get_handle_object(t){return this.wasmInstance.dwg_object_object_get_handle_object(t)}dwg_object_object_get_ownerhandle_object(t){return this.wasmInstance.dwg_object_object_get_ownerhandle_object(t)}dwg_object_entity_get_handle_object(t){return this.wasmInstance.dwg_object_entity_get_handle_object(t)}dwg_object_entity_get_ownerhandle_object(t){return this.wasmInstance.dwg_object_entity_get_ownerhandle_object(t)}dwg_object_entity_get_xdicobjhandle_object(t){return this.wasmInstance.dwg_object_entity_get_xdicobjhandle_object(t)}dwg_object_entity_get_layer_object_ref(t){return this.wasmInstance.dwg_object_entity_get_layer_object_ref(t)}dwg_object_entity_get_ltype_object_ref(t){return this.wasmInstance.dwg_object_entity_get_ltype_object_ref(t)}dwg_object_entity_get_color_object(t){return this.wasmInstance.dwg_object_entity_get_color_object(t)}dwg_object_entity_get_xdata(t){return this.wasmInstance.dwg_object_entity_get_xdata(t)}dwg_object_object_get_xdicobjhandle_object(t){return this.wasmInstance.dwg_object_object_get_xdicobjhandle_object(t)}dwg_object_xrecord_get_xdata(t){return this.wasmInstance.dwg_object_xrecord_get_xdata(t)??[]}dwg_entity_owner(t){return this.wasmInstance.dwg_entity_owner(t)}dwg_entity_get_block_name(t,e){let n=this.wasmInstance,r=this.dwg_dynapi_entity_data(t,e),a=n.dwg_ref_get_object(r),l=n.dwg_object_to_object_tio(a);return this.dwg_entity_block_header_get_block(l).name}dwg_entity_get_dimstyle_name(t,e="dimstyle"){let n=this.wasmInstance,r=this.dwg_dynapi_entity_data(t,e),a=n.dwg_ref_get_object(r),l=n.dwg_object_to_object_tio(a);return this.dwg_dynapi_entity_data(l,"name")}dwg_entity_block_header_get_block(t){let e=this.wasmInstance,n=this.dwg_dynapi_entity_data(t,"block_entity"),r=e.dwg_ref_get_object(n),a=e.dwg_object_to_entity_tio(r),l=this.dwg_dynapi_entity_data(a,"name"),d=this.dwg_dynapi_entity_data(a,"base_pt");return{name:l,base_pt:d}}dwg_entity_block_header_get_preview(t){let e=this.wasmInstance;if(typeof e.dwg_entity_block_header_get_preview!="function")return null;let n=e.dwg_entity_block_header_get_preview(t);return n?.data??null}dwg_entity_get_preview(t){let e=this.wasmInstance;if(typeof e.dwg_entity_get_preview!="function")return null;let n=e.dwg_entity_get_preview(t);return n?.data??null}dwg_entity_proxy_entity_get_entity_data(t){let e=this.wasmInstance;if(typeof e.dwg_entity_proxy_entity_get_entity_data!="function")return null;let n=e.dwg_entity_proxy_entity_get_entity_data(t);return n?.data??null}dwg_entity_ole2frame_get_data(t){let e=this.wasmInstance;if(typeof e.dwg_entity_ole2frame_get_data!="function")return null;let n=e.dwg_entity_ole2frame_get_data(t);return n?.data??null}dwg_entity_oleframe_get_data(t){let e=this.wasmInstance;if(typeof e.dwg_entity_oleframe_get_data!="function")return null;let n=e.dwg_entity_oleframe_get_data(t);return n?.data??null}get_first_owned_entity(t){return this.wasmInstance.get_first_owned_entity(t)}get_next_owned_entity(t,e){return this.wasmInstance.get_next_owned_entity(t,e)}dwg_entity_mtext_get_style_name(t){let e=this.wasmInstance,n=this.dwg_dynapi_entity_data(t,"style"),r=e.dwg_ref_get_object(n),a=e.dwg_object_to_object_tio(r);return this.dwg_dynapi_entity_data(a,"name")}dwg_entity_text_get_style_name(t){return this.dwg_entity_mtext_get_style_name(t)}dwg_entity_polyline_2d_get_numpoints(t){return this.wasmInstance.dwg_entity_polyline_2d_get_numpoints(t).data}dwg_entity_polyline_2d_get_points(t){return this.wasmInstance.dwg_entity_polyline_2d_get_points(t).data}dwg_entity_polyline_2d_get_vertices(t){return this.wasmInstance.dwg_entity_polyline_2d_get_vertices(t).data}dwg_object_get_acds_sab(t){let e=this.wasmInstance.dwg_object_get_acds_sab(t);return e?this.dwg_copy_bytes_from_heap(e.pointer,e.size):null}dwg_entity_mesh_get_data(t){let n=this.wasmInstance.dwg_entity_mesh_get_data(t);return{success:n.success===!0,subdivisionLevel:n.subdivisionLevel??0,vertices:n.vertices??new Float64Array(0),faces:n.faces??new Uint32Array(0)}}dwg_entity_polyline_pface_get_mesh(t){let n=this.wasmInstance.dwg_entity_polyline_pface_get_mesh(t);return{success:n.success===!0,points:n.points??new Float64Array(0),faces:n.faces??new Int32Array(0)}}dwg_entity_polyline_3d_get_numpoints(t){return this.wasmInstance.dwg_entity_polyline_3d_get_numpoints(t).data}dwg_entity_polyline_3d_get_points(t){return this.wasmInstance.dwg_entity_polyline_3d_get_points(t).data}dwg_entity_polyline_3d_get_vertices(t){return this.wasmInstance.dwg_entity_polyline_3d_get_vertices(t).data}dwg_entity_insert_get_attribs(t){return this.wasmInstance.dwg_entity_insert_get_attribs(t).data}dwg_object_dictionary_get_texts(t){return this.wasmInstance.dwg_object_dictionary_get_texts(t).data}static createByWasmInstance(t){return this.instance==null?new Ji(t):this.instance}static async create(t){let e=t==null?await ti():await ti({locateFile:n=>`${t}/${n}`});return this.createByWasmInstance(e)}};St(Qi,"instance");St(Qi,"MAX_SAB_BYTES",64*1024*1024);var xs=Qi;var Ms=0,Ss=1,As=2,Ts=3,ws=4,bs=5,Cs=6,Ps=7;var ta=300;var Is=1e3,ii=1001,Rs=1002;var Ql=1006;var jl=1008;var tc=1009;var ec=1023;var ui=2300,cr=2301,ji=2302,Ls=2400,Ds=2401,Ns=2402;var ea="",te="srgb",na="srgb-linear",ia="linear",dr="srgb";var ri=2e3,Us=2001,fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let r=this._listeners[t];if(r!==void 0){let a=r.indexOf(e);a!==-1&&r.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let a=0,l=r.length;a<l;a++)r[a].call(this,t);t.target=null}}},Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Bu=Math.PI/180,Gu=180/Math.PI;function br(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]+"-"+Ot[t&255]+Ot[t>>8&255]+"-"+Ot[t>>16&15|64]+Ot[t>>24&255]+"-"+Ot[e&63|128]+Ot[e>>8&255]+"-"+Ot[e>>16&255]+Ot[e>>24&255]+Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]).toLowerCase()}function Bt(i,t,e){return Math.max(t,Math.min(e,i))}function nc(i,t){return(i%t+t)%t}function tr(i,t,e){return(1-e)*i+e*t}var Ht=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Bt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),a=this.x-t.x,l=this.y-t.y;return this.x=a*n-l*r+t.x,this.y=a*r+l*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dt=class i{constructor(t,e,n,r,a,l,d,h,u){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,a,l,d,h,u)}set(t,e,n,r,a,l,d,h,u){let p=this.elements;return p[0]=t,p[1]=r,p[2]=d,p[3]=e,p[4]=a,p[5]=h,p[6]=n,p[7]=l,p[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,a=this.elements,l=n[0],d=n[3],h=n[6],u=n[1],p=n[4],y=n[7],m=n[2],g=n[5],E=n[8],M=r[0],A=r[3],b=r[6],R=r[1],T=r[4],I=r[7],L=r[2],O=r[5],k=r[8];return a[0]=l*M+d*R+h*L,a[3]=l*A+d*T+h*O,a[6]=l*b+d*I+h*k,a[1]=u*M+p*R+y*L,a[4]=u*A+p*T+y*O,a[7]=u*b+p*I+y*k,a[2]=m*M+g*R+E*L,a[5]=m*A+g*T+E*O,a[8]=m*b+g*I+E*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],a=t[3],l=t[4],d=t[5],h=t[6],u=t[7],p=t[8];return e*l*p-e*d*u-n*a*p+n*d*h+r*a*u-r*l*h}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],a=t[3],l=t[4],d=t[5],h=t[6],u=t[7],p=t[8],y=p*l-d*u,m=d*h-p*a,g=u*a-l*h,E=e*y+n*m+r*g;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/E;return t[0]=y*M,t[1]=(r*u-p*n)*M,t[2]=(d*n-r*l)*M,t[3]=m*M,t[4]=(p*e-r*h)*M,t[5]=(r*a-d*e)*M,t[6]=g*M,t[7]=(n*h-u*e)*M,t[8]=(l*e-n*a)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,a,l,d){let h=Math.cos(a),u=Math.sin(a);return this.set(n*h,n*u,-n*(h*l+u*d)+l+t,-r*u,r*h,-r*(-u*l+h*d)+d+e,0,0,1),this}scale(t,e){return this.premultiply(er.makeScale(t,e)),this}rotate(t){return this.premultiply(er.makeRotation(-t)),this}translate(t,e){return this.premultiply(er.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},er=new dt;function Os(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}var Kt={enabled:!0,workingColorSpace:na,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===dr&&(i.r=fe(i.r),i.g=fe(i.g),i.b=fe(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===dr&&(i.r=sn(i.r),i.g=sn(i.g),i.b=sn(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ea?ia:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function fe(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sn(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fs=[.64,.33,.3,.6,.15,.06],Bs=[.2126,.7152,.0722],Gs=[.3127,.329],ks=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ws=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Kt.define({[na]:{primaries:Fs,whitePoint:Gs,transfer:ia,toXYZ:ks,fromXYZ:Ws,luminanceCoefficients:Bs,workingColorSpaceConfig:{unpackColorSpace:te},outputColorSpaceConfig:{drawingBufferColorSpace:te}},[te]:{primaries:Fs,whitePoint:Gs,transfer:dr,toXYZ:ks,fromXYZ:Ws,luminanceCoefficients:Bs,outputColorSpaceConfig:{drawingBufferColorSpace:te}}});var Qe,hr=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Qe===void 0&&(Qe=Os("canvas")),Qe.width=t.width,Qe.height=t.height;let n=Qe.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Qe}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Os("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),a=r.data;for(let l=0;l<a.length;l++)a[l]=fe(a[l]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fe(e[n]/255)*255):e[n]=fe(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ic=0,ur=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ic++}),this.uuid=br(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let l=0,d=r.length;l<d;l++)r[l].isDataTexture?a.push(nr(r[l].image)):a.push(nr(r[l]))}else a=nr(r);n.url=a}return e||(t.images[this.uuid]=n),n}};function nr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var rc=0,Pn=class i extends fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ii,r=ii,a=Ql,l=jl,d=ec,h=tc,u=i.DEFAULT_ANISOTROPY,p=ea){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rc++}),this.uuid=br(),this.name="",this.source=new ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=l,this.anisotropy=u,this.format=d,this.internalFormat=null,this.type=h,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ta)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Is:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case Rs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Is:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case Rs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=ta;Pn.DEFAULT_ANISOTROPY=1;var be=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,a,l,d){let h=n[r+0],u=n[r+1],p=n[r+2],y=n[r+3],m=a[l+0],g=a[l+1],E=a[l+2],M=a[l+3];if(d===0){t[e+0]=h,t[e+1]=u,t[e+2]=p,t[e+3]=y;return}if(d===1){t[e+0]=m,t[e+1]=g,t[e+2]=E,t[e+3]=M;return}if(y!==M||h!==m||u!==g||p!==E){let A=1-d,b=h*m+u*g+p*E+y*M,R=b>=0?1:-1,T=1-b*b;if(T>Number.EPSILON){let L=Math.sqrt(T),O=Math.atan2(L,b*R);A=Math.sin(A*O)/L,d=Math.sin(d*O)/L}let I=d*R;if(h=h*A+m*I,u=u*A+g*I,p=p*A+E*I,y=y*A+M*I,A===1-d){let L=1/Math.sqrt(h*h+u*u+p*p+y*y);h*=L,u*=L,p*=L,y*=L}}t[e]=h,t[e+1]=u,t[e+2]=p,t[e+3]=y}static multiplyQuaternionsFlat(t,e,n,r,a,l){let d=n[r],h=n[r+1],u=n[r+2],p=n[r+3],y=a[l],m=a[l+1],g=a[l+2],E=a[l+3];return t[e]=d*E+p*y+h*g-u*m,t[e+1]=h*E+p*m+u*y-d*g,t[e+2]=u*E+p*g+d*m-h*y,t[e+3]=p*E-d*y-h*m-u*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,a=t._z,l=t._order,d=Math.cos,h=Math.sin,u=d(n/2),p=d(r/2),y=d(a/2),m=h(n/2),g=h(r/2),E=h(a/2);switch(l){case"XYZ":this._x=m*p*y+u*g*E,this._y=u*g*y-m*p*E,this._z=u*p*E+m*g*y,this._w=u*p*y-m*g*E;break;case"YXZ":this._x=m*p*y+u*g*E,this._y=u*g*y-m*p*E,this._z=u*p*E-m*g*y,this._w=u*p*y+m*g*E;break;case"ZXY":this._x=m*p*y-u*g*E,this._y=u*g*y+m*p*E,this._z=u*p*E+m*g*y,this._w=u*p*y-m*g*E;break;case"ZYX":this._x=m*p*y-u*g*E,this._y=u*g*y+m*p*E,this._z=u*p*E-m*g*y,this._w=u*p*y+m*g*E;break;case"YZX":this._x=m*p*y+u*g*E,this._y=u*g*y+m*p*E,this._z=u*p*E-m*g*y,this._w=u*p*y-m*g*E;break;case"XZY":this._x=m*p*y-u*g*E,this._y=u*g*y-m*p*E,this._z=u*p*E+m*g*y,this._w=u*p*y+m*g*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],a=e[8],l=e[1],d=e[5],h=e[9],u=e[2],p=e[6],y=e[10],m=n+d+y;if(m>0){let g=.5/Math.sqrt(m+1);this._w=.25/g,this._x=(p-h)*g,this._y=(a-u)*g,this._z=(l-r)*g}else if(n>d&&n>y){let g=2*Math.sqrt(1+n-d-y);this._w=(p-h)/g,this._x=.25*g,this._y=(r+l)/g,this._z=(a+u)/g}else if(d>y){let g=2*Math.sqrt(1+d-n-y);this._w=(a-u)/g,this._x=(r+l)/g,this._y=.25*g,this._z=(h+p)/g}else{let g=2*Math.sqrt(1+y-n-d);this._w=(l-r)/g,this._x=(a+u)/g,this._y=(h+p)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Bt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,a=t._z,l=t._w,d=e._x,h=e._y,u=e._z,p=e._w;return this._x=n*p+l*d+r*u-a*h,this._y=r*p+l*h+a*d-n*u,this._z=a*p+l*u+n*h-r*d,this._w=l*p-n*d-r*h-a*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,r=this._y,a=this._z,l=this._w,d=l*t._w+n*t._x+r*t._y+a*t._z;if(d<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,d=-d):this.copy(t),d>=1)return this._w=l,this._x=n,this._y=r,this._z=a,this;let h=1-d*d;if(h<=Number.EPSILON){let g=1-e;return this._w=g*l+e*this._w,this._x=g*n+e*this._x,this._y=g*r+e*this._y,this._z=g*a+e*this._z,this.normalize(),this}let u=Math.sqrt(h),p=Math.atan2(u,d),y=Math.sin((1-e)*p)/u,m=Math.sin(e*p)/u;return this._w=l*y+this._w*m,this._x=n*y+this._x*m,this._y=r*y+this._y*m,this._z=a*y+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zs.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zs.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*r,this.y=a[1]*e+a[4]*n+a[7]*r,this.z=a[2]*e+a[5]*n+a[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,a=t.elements,l=1/(a[3]*e+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*r+a[12])*l,this.y=(a[1]*e+a[5]*n+a[9]*r+a[13])*l,this.z=(a[2]*e+a[6]*n+a[10]*r+a[14])*l,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,a=t.x,l=t.y,d=t.z,h=t.w,u=2*(l*r-d*n),p=2*(d*e-a*r),y=2*(a*n-l*e);return this.x=e+h*u+l*y-d*p,this.y=n+h*p+d*u-a*y,this.z=r+h*y+a*p-l*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r,this.y=a[1]*e+a[5]*n+a[9]*r,this.z=a[2]*e+a[6]*n+a[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,a=t.z,l=e.x,d=e.y,h=e.z;return this.x=r*h-a*d,this.y=a*l-n*h,this.z=n*d-r*l,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ir.copy(this).projectOnVector(t),this.sub(ir)}reflect(t){return this.sub(ir.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Bt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ir=new K,zs=new be;var wt=class i{constructor(t,e,n,r,a,l,d,h,u,p,y,m,g,E,M,A){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,a,l,d,h,u,p,y,m,g,E,M,A)}set(t,e,n,r,a,l,d,h,u,p,y,m,g,E,M,A){let b=this.elements;return b[0]=t,b[4]=e,b[8]=n,b[12]=r,b[1]=a,b[5]=l,b[9]=d,b[13]=h,b[2]=u,b[6]=p,b[10]=y,b[14]=m,b[3]=g,b[7]=E,b[11]=M,b[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,r=1/je.setFromMatrixColumn(t,0).length(),a=1/je.setFromMatrixColumn(t,1).length(),l=1/je.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*l,e[9]=n[9]*l,e[10]=n[10]*l,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,a=t.z,l=Math.cos(n),d=Math.sin(n),h=Math.cos(r),u=Math.sin(r),p=Math.cos(a),y=Math.sin(a);if(t.order==="XYZ"){let m=l*p,g=l*y,E=d*p,M=d*y;e[0]=h*p,e[4]=-h*y,e[8]=u,e[1]=g+E*u,e[5]=m-M*u,e[9]=-d*h,e[2]=M-m*u,e[6]=E+g*u,e[10]=l*h}else if(t.order==="YXZ"){let m=h*p,g=h*y,E=u*p,M=u*y;e[0]=m+M*d,e[4]=E*d-g,e[8]=l*u,e[1]=l*y,e[5]=l*p,e[9]=-d,e[2]=g*d-E,e[6]=M+m*d,e[10]=l*h}else if(t.order==="ZXY"){let m=h*p,g=h*y,E=u*p,M=u*y;e[0]=m-M*d,e[4]=-l*y,e[8]=E+g*d,e[1]=g+E*d,e[5]=l*p,e[9]=M-m*d,e[2]=-l*u,e[6]=d,e[10]=l*h}else if(t.order==="ZYX"){let m=l*p,g=l*y,E=d*p,M=d*y;e[0]=h*p,e[4]=E*u-g,e[8]=m*u+M,e[1]=h*y,e[5]=M*u+m,e[9]=g*u-E,e[2]=-u,e[6]=d*h,e[10]=l*h}else if(t.order==="YZX"){let m=l*h,g=l*u,E=d*h,M=d*u;e[0]=h*p,e[4]=M-m*y,e[8]=E*y+g,e[1]=y,e[5]=l*p,e[9]=-d*p,e[2]=-u*p,e[6]=g*y+E,e[10]=m-M*y}else if(t.order==="XZY"){let m=l*h,g=l*u,E=d*h,M=d*u;e[0]=h*p,e[4]=-y,e[8]=u*p,e[1]=m*y+M,e[5]=l*p,e[9]=g*y-E,e[2]=E*y-g,e[6]=d*p,e[10]=M*y+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sc,t,ac)}lookAt(t,e,n){let r=this.elements;return Vt.subVectors(t,e),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),Te.crossVectors(n,Vt),Te.lengthSq()===0&&(Math.abs(n.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),Te.crossVectors(n,Vt)),Te.normalize(),si.crossVectors(Vt,Te),r[0]=Te.x,r[4]=si.x,r[8]=Vt.x,r[1]=Te.y,r[5]=si.y,r[9]=Vt.y,r[2]=Te.z,r[6]=si.z,r[10]=Vt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,a=this.elements,l=n[0],d=n[4],h=n[8],u=n[12],p=n[1],y=n[5],m=n[9],g=n[13],E=n[2],M=n[6],A=n[10],b=n[14],R=n[3],T=n[7],I=n[11],L=n[15],O=r[0],k=r[4],D=r[8],et=r[12],st=r[1],_t=r[5],ht=r[9],yt=r[13],P=r[2],$=r[6],ut=r[10],J=r[14],at=r[3],it=r[7],nt=r[11],j=r[15];return a[0]=l*O+d*st+h*P+u*at,a[4]=l*k+d*_t+h*$+u*it,a[8]=l*D+d*ht+h*ut+u*nt,a[12]=l*et+d*yt+h*J+u*j,a[1]=p*O+y*st+m*P+g*at,a[5]=p*k+y*_t+m*$+g*it,a[9]=p*D+y*ht+m*ut+g*nt,a[13]=p*et+y*yt+m*J+g*j,a[2]=E*O+M*st+A*P+b*at,a[6]=E*k+M*_t+A*$+b*it,a[10]=E*D+M*ht+A*ut+b*nt,a[14]=E*et+M*yt+A*J+b*j,a[3]=R*O+T*st+I*P+L*at,a[7]=R*k+T*_t+I*$+L*it,a[11]=R*D+T*ht+I*ut+L*nt,a[15]=R*et+T*yt+I*J+L*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],a=t[12],l=t[1],d=t[5],h=t[9],u=t[13],p=t[2],y=t[6],m=t[10],g=t[14],E=t[3],M=t[7],A=t[11],b=t[15];return E*(+a*h*y-r*u*y-a*d*m+n*u*m+r*d*g-n*h*g)+M*(+e*h*g-e*u*m+a*l*m-r*l*g+r*u*p-a*h*p)+A*(+e*u*y-e*d*g-a*l*y+n*l*g+a*d*p-n*u*p)+b*(-r*d*p-e*h*y+e*d*m+r*l*y-n*l*m+n*h*p)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],a=t[3],l=t[4],d=t[5],h=t[6],u=t[7],p=t[8],y=t[9],m=t[10],g=t[11],E=t[12],M=t[13],A=t[14],b=t[15],R=y*A*u-M*m*u+M*h*g-d*A*g-y*h*b+d*m*b,T=E*m*u-p*A*u-E*h*g+l*A*g+p*h*b-l*m*b,I=p*M*u-E*y*u+E*d*g-l*M*g-p*d*b+l*y*b,L=E*y*h-p*M*h-E*d*m+l*M*m+p*d*A-l*y*A,O=e*R+n*T+r*I+a*L;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return t[0]=R*k,t[1]=(M*m*a-y*A*a-M*r*g+n*A*g+y*r*b-n*m*b)*k,t[2]=(d*A*a-M*h*a+M*r*u-n*A*u-d*r*b+n*h*b)*k,t[3]=(y*h*a-d*m*a-y*r*u+n*m*u+d*r*g-n*h*g)*k,t[4]=T*k,t[5]=(p*A*a-E*m*a+E*r*g-e*A*g-p*r*b+e*m*b)*k,t[6]=(E*h*a-l*A*a-E*r*u+e*A*u+l*r*b-e*h*b)*k,t[7]=(l*m*a-p*h*a+p*r*u-e*m*u-l*r*g+e*h*g)*k,t[8]=I*k,t[9]=(E*y*a-p*M*a-E*n*g+e*M*g+p*n*b-e*y*b)*k,t[10]=(l*M*a-E*d*a+E*n*u-e*M*u-l*n*b+e*d*b)*k,t[11]=(p*d*a-l*y*a-p*n*u+e*y*u+l*n*g-e*d*g)*k,t[12]=L*k,t[13]=(p*M*r-E*y*r+E*n*m-e*M*m-p*n*A+e*y*A)*k,t[14]=(E*d*r-l*M*r-E*n*h+e*M*h+l*n*A-e*d*A)*k,t[15]=(l*y*r-p*d*r+p*n*h-e*y*h-l*n*m+e*d*m)*k,this}scale(t){let e=this.elements,n=t.x,r=t.y,a=t.z;return e[0]*=n,e[4]*=r,e[8]*=a,e[1]*=n,e[5]*=r,e[9]*=a,e[2]*=n,e[6]*=r,e[10]*=a,e[3]*=n,e[7]*=r,e[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),a=1-n,l=t.x,d=t.y,h=t.z,u=a*l,p=a*d;return this.set(u*l+n,u*d-r*h,u*h+r*d,0,u*d+r*h,p*d+n,p*h-r*l,0,u*h-r*d,p*h+r*l,a*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,a,l){return this.set(1,n,a,0,t,1,l,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,a=e._x,l=e._y,d=e._z,h=e._w,u=a+a,p=l+l,y=d+d,m=a*u,g=a*p,E=a*y,M=l*p,A=l*y,b=d*y,R=h*u,T=h*p,I=h*y,L=n.x,O=n.y,k=n.z;return r[0]=(1-(M+b))*L,r[1]=(g+I)*L,r[2]=(E-T)*L,r[3]=0,r[4]=(g-I)*O,r[5]=(1-(m+b))*O,r[6]=(A+R)*O,r[7]=0,r[8]=(E+T)*k,r[9]=(A-R)*k,r[10]=(1-(m+M))*k,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements,a=je.set(r[0],r[1],r[2]).length(),l=je.set(r[4],r[5],r[6]).length(),d=je.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),t.x=r[12],t.y=r[13],t.z=r[14],jt.copy(this);let u=1/a,p=1/l,y=1/d;return jt.elements[0]*=u,jt.elements[1]*=u,jt.elements[2]*=u,jt.elements[4]*=p,jt.elements[5]*=p,jt.elements[6]*=p,jt.elements[8]*=y,jt.elements[9]*=y,jt.elements[10]*=y,e.setFromRotationMatrix(jt),n.x=a,n.y=l,n.z=d,this}makePerspective(t,e,n,r,a,l,d=ri){let h=this.elements,u=2*a/(e-t),p=2*a/(n-r),y=(e+t)/(e-t),m=(n+r)/(n-r),g,E;if(d===ri)g=-(l+a)/(l-a),E=-2*l*a/(l-a);else if(d===Us)g=-l/(l-a),E=-l*a/(l-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return h[0]=u,h[4]=0,h[8]=y,h[12]=0,h[1]=0,h[5]=p,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=E,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,r,a,l,d=ri){let h=this.elements,u=1/(e-t),p=1/(n-r),y=1/(l-a),m=(e+t)*u,g=(n+r)*p,E,M;if(d===ri)E=(l+a)*y,M=-2*y;else if(d===Us)E=a*y,M=-1*y;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return h[0]=2*u,h[4]=0,h[8]=0,h[12]=-m,h[1]=0,h[5]=2*p,h[9]=0,h[13]=-g,h[2]=0,h[6]=0,h[10]=M,h[14]=-E,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},je=new K,jt=new wt,sc=new K(0,0,0),ac=new K(1,1,1),Te=new K,si=new K,Vt=new K,Ys=new wt,Vs=new be,pi=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,a=r[0],l=r[4],d=r[8],h=r[1],u=r[5],p=r[9],y=r[2],m=r[6],g=r[10];switch(e){case"XYZ":this._y=Math.asin(Bt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-p,g),this._z=Math.atan2(-l,a)):(this._x=Math.atan2(m,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(d,g),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-y,a),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-y,g),this._z=Math.atan2(-l,u)):(this._y=0,this._z=Math.atan2(h,a));break;case"ZYX":this._y=Math.asin(-Bt(y,-1,1)),Math.abs(y)<.9999999?(this._x=Math.atan2(m,g),this._z=Math.atan2(h,a)):(this._x=0,this._z=Math.atan2(-l,u));break;case"YZX":this._z=Math.asin(Bt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,u),this._y=Math.atan2(-y,a)):(this._x=0,this._y=Math.atan2(d,g));break;case"XZY":this._z=Math.asin(-Bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(m,u),this._y=Math.atan2(d,a)):(this._x=Math.atan2(-p,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ys.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ys,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vs.setFromEuler(this),this.setFromQuaternion(Vs,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},oc=0,Hs=new K,tn=new be,ue=new wt,ai=new K,Cn=new K,lc=new K,cc=new be,Xs=new K(1,0,0),$s=new K(0,1,0),qs=new K(0,0,1),Ks={type:"added"},dc={type:"removed"},en={type:"childadded",child:null},rr={type:"childremoved",child:null},In=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:oc++}),this.uuid=br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new K,e=new pi,n=new be,r=new K(1,1,1);function a(){n.setFromEuler(e,!1)}function l(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new wt},normalMatrix:{value:new dt}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return tn.setFromAxisAngle(t,e),this.quaternion.multiply(tn),this}rotateOnWorldAxis(t,e){return tn.setFromAxisAngle(t,e),this.quaternion.premultiply(tn),this}rotateX(t){return this.rotateOnAxis(Xs,t)}rotateY(t){return this.rotateOnAxis($s,t)}rotateZ(t){return this.rotateOnAxis(qs,t)}translateOnAxis(t,e){return Hs.copy(t).applyQuaternion(this.quaternion),this.position.add(Hs.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xs,t)}translateY(t){return this.translateOnAxis($s,t)}translateZ(t){return this.translateOnAxis(qs,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ue.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ai.copy(t):ai.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Cn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ue.lookAt(Cn,ai,this.up):ue.lookAt(ai,Cn,this.up),this.quaternion.setFromRotationMatrix(ue),r&&(ue.extractRotation(r.matrixWorld),tn.setFromRotationMatrix(ue),this.quaternion.premultiply(tn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ks),en.child=t,this.dispatchEvent(en),en.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dc),rr.child=t,this.dispatchEvent(rr),rr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ue.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ue.multiply(t.parent.matrixWorld)),t.applyMatrix4(ue),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ks),en.child=t,this.dispatchEvent(en),en.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let l=this.children[n].getObjectByProperty(t,e);if(l!==void 0)return l}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cn,t,lc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cn,cc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function a(d,h){return d[h.uuid]===void 0&&(d[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(t.geometries,this.geometry);let d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){let h=d.shapes;if(Array.isArray(h))for(let u=0,p=h.length;u<p;u++){let y=h[u];a(t.shapes,y)}else a(t.shapes,h)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let d=[];for(let h=0,u=this.material.length;h<u;h++)d.push(a(t.materials,this.material[h]));r.material=d}else r.material=a(t.materials,this.material);if(this.children.length>0){r.children=[];for(let d=0;d<this.children.length;d++)r.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let d=0;d<this.animations.length;d++){let h=this.animations[d];r.animations.push(a(t.animations,h))}}if(e){let d=l(t.geometries),h=l(t.materials),u=l(t.textures),p=l(t.images),y=l(t.shapes),m=l(t.skeletons),g=l(t.animations),E=l(t.nodes);d.length>0&&(n.geometries=d),h.length>0&&(n.materials=h),u.length>0&&(n.textures=u),p.length>0&&(n.images=p),y.length>0&&(n.shapes=y),m.length>0&&(n.skeletons=m),g.length>0&&(n.animations=g),E.length>0&&(n.nodes=E)}return n.object=r,n;function l(d){let h=[];for(let u in d){let p=d[u];delete p.metadata,h.push(p)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};In.DEFAULT_UP=new K(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ra={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},we={h:0,s:0,l:0},oi={h:0,s:0,l:0};function sr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=Kt.workingColorSpace){if(t=nc(t,1),e=Bt(e,0,1),n=Bt(n,0,1),e===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+e):n+e-n*e,l=2*n-a;this.r=sr(l,a,t+1/3),this.g=sr(l,a,t),this.b=sr(l,a,t-1/3)}return Kt.toWorkingColorSpace(this,r),this}setStyle(t,e=te){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,l=r[1],d=r[2];switch(l){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=r[1],l=a.length;if(l===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(l===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=te){let n=ra[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fe(t.r),this.g=fe(t.g),this.b=fe(t.b),this}copyLinearToSRGB(t){return this.r=sn(t.r),this.g=sn(t.g),this.b=sn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=te){return Kt.fromWorkingColorSpace(Ft.copy(this),t),Math.round(Bt(Ft.r*255,0,255))*65536+Math.round(Bt(Ft.g*255,0,255))*256+Math.round(Bt(Ft.b*255,0,255))}getHexString(t=te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(Ft.copy(this),e);let n=Ft.r,r=Ft.g,a=Ft.b,l=Math.max(n,r,a),d=Math.min(n,r,a),h,u,p=(d+l)/2;if(d===l)h=0,u=0;else{let y=l-d;switch(u=p<=.5?y/(l+d):y/(2-l-d),l){case n:h=(r-a)/y+(r<a?6:0);break;case r:h=(a-n)/y+2;break;case a:h=(n-r)/y+4;break}h/=6}return t.h=h,t.s=u,t.l=p,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(Ft.copy(this),e),t.r=Ft.r,t.g=Ft.g,t.b=Ft.b,t}getStyle(t=te){Kt.fromWorkingColorSpace(Ft.copy(this),t);let e=Ft.r,n=Ft.g,r=Ft.b;return t!==te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(we),this.setHSL(we.h+t,we.s+e,we.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(we),t.getHSL(oi);let n=tr(we.h,oi.h,e),r=tr(we.s,oi.s,e),a=tr(we.l,oi.l,e);return this.setHSL(n,r,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*r,this.g=a[1]*e+a[4]*n+a[7]*r,this.b=a[2]*e+a[5]*n+a[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ft=new Dt;Dt.NAMES=ra;function hc(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Wt(i){let t={};for(let e=0;e<i.length;e++){let n=hc(i[e]);for(let r in n)t[r]=n[r]}return t}var uc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fc=`#ifdef USE_ALPHAHASH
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
#endif`,pc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_c=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yc=`#ifdef USE_AOMAP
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
#endif`,vc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ec=`#ifdef USE_BATCHING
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
#endif`,xc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ac=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tc=`#ifdef USE_IRIDESCENCE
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
#endif`,wc=`#ifdef USE_BUMPMAP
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
#endif`,bc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ic=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nc=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Uc=`#define PI 3.141592653589793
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
} // validated`,Oc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fc=`vec3 transformedNormal = objectNormal;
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
#endif`,Bc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zc="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vc=`#ifdef USE_ENVMAP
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
#endif`,Hc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xc=`#ifdef USE_ENVMAP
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
#endif`,$c=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qc=`#ifdef USE_ENVMAP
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
#endif`,Kc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jc=`#ifdef USE_GRADIENTMAP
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
}`,td=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ed=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,id=`uniform bool receiveShadow;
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
#endif`,rd=`#ifdef USE_ENVMAP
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
#endif`,sd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,od=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cd=`PhysicalMaterial material;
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
#endif`,dd=`struct PhysicalMaterial {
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
}`,hd=`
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
#endif`,ud=`#if defined( RE_IndirectDiffuse )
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
#endif`,fd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_d=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,md=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ed=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xd=`#if defined( USE_POINTS_UV )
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
#endif`,Md=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ad=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Td=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bd=`#ifdef USE_MORPHTARGETS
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
#endif`,Cd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Id=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ld=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nd=`#ifdef USE_NORMALMAP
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
#endif`,Ud=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Od=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$d=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zd=`float getShadowMask() {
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
}`,Jd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qd=`#ifdef USE_SKINNING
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
#endif`,jd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,th=`#ifdef USE_SKINNING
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
#endif`,eh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ih=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sh=`#ifdef USE_TRANSMISSION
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
#endif`,ah=`#ifdef USE_TRANSMISSION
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
#endif`,oh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ch=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uh=`uniform sampler2D t2D;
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
}`,fh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ph=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_h=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gh=`#include <common>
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
}`,yh=`#if DEPTH_PACKING == 3200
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
}`,vh=`#define DISTANCE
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
}`,Eh=`#define DISTANCE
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
}`,xh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sh=`uniform float scale;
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
}`,Ah=`uniform vec3 diffuse;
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
}`,Th=`#include <common>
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
}`,wh=`uniform vec3 diffuse;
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
}`,bh=`#define LAMBERT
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
}`,Ch=`#define LAMBERT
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
}`,Ph=`#define MATCAP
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
}`,Ih=`#define MATCAP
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
}`,Rh=`#define NORMAL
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
}`,Lh=`#define NORMAL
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
}`,Dh=`#define PHONG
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
}`,Nh=`#define PHONG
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
}`,Uh=`#define STANDARD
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
}`,Oh=`#define STANDARD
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
}`,Fh=`#define TOON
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
}`,Bh=`#define TOON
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
}`,Gh=`uniform float size;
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
}`,kh=`uniform vec3 diffuse;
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
}`,Wh=`#include <common>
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
}`,zh=`uniform vec3 color;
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
}`,Yh=`uniform float rotation;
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
}`,Vh=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:uc,alphahash_pars_fragment:fc,alphamap_fragment:pc,alphamap_pars_fragment:_c,alphatest_fragment:mc,alphatest_pars_fragment:gc,aomap_fragment:yc,aomap_pars_fragment:vc,batching_pars_vertex:Ec,batching_vertex:xc,begin_vertex:Mc,beginnormal_vertex:Sc,bsdfs:Ac,iridescence_fragment:Tc,bumpmap_pars_fragment:wc,clipping_planes_fragment:bc,clipping_planes_pars_fragment:Cc,clipping_planes_pars_vertex:Pc,clipping_planes_vertex:Ic,color_fragment:Rc,color_pars_fragment:Lc,color_pars_vertex:Dc,color_vertex:Nc,common:Uc,cube_uv_reflection_fragment:Oc,defaultnormal_vertex:Fc,displacementmap_pars_vertex:Bc,displacementmap_vertex:Gc,emissivemap_fragment:kc,emissivemap_pars_fragment:Wc,colorspace_fragment:zc,colorspace_pars_fragment:Yc,envmap_fragment:Vc,envmap_common_pars_fragment:Hc,envmap_pars_fragment:Xc,envmap_pars_vertex:$c,envmap_physical_pars_fragment:rd,envmap_vertex:qc,fog_vertex:Kc,fog_pars_vertex:Zc,fog_fragment:Jc,fog_pars_fragment:Qc,gradientmap_pars_fragment:jc,lightmap_pars_fragment:td,lights_lambert_fragment:ed,lights_lambert_pars_fragment:nd,lights_pars_begin:id,lights_toon_fragment:sd,lights_toon_pars_fragment:ad,lights_phong_fragment:od,lights_phong_pars_fragment:ld,lights_physical_fragment:cd,lights_physical_pars_fragment:dd,lights_fragment_begin:hd,lights_fragment_maps:ud,lights_fragment_end:fd,logdepthbuf_fragment:pd,logdepthbuf_pars_fragment:_d,logdepthbuf_pars_vertex:md,logdepthbuf_vertex:gd,map_fragment:yd,map_pars_fragment:vd,map_particle_fragment:Ed,map_particle_pars_fragment:xd,metalnessmap_fragment:Md,metalnessmap_pars_fragment:Sd,morphinstance_vertex:Ad,morphcolor_vertex:Td,morphnormal_vertex:wd,morphtarget_pars_vertex:bd,morphtarget_vertex:Cd,normal_fragment_begin:Pd,normal_fragment_maps:Id,normal_pars_fragment:Rd,normal_pars_vertex:Ld,normal_vertex:Dd,normalmap_pars_fragment:Nd,clearcoat_normal_fragment_begin:Ud,clearcoat_normal_fragment_maps:Od,clearcoat_pars_fragment:Fd,iridescence_pars_fragment:Bd,opaque_fragment:Gd,packing:kd,premultiplied_alpha_fragment:Wd,project_vertex:zd,dithering_fragment:Yd,dithering_pars_fragment:Vd,roughnessmap_fragment:Hd,roughnessmap_pars_fragment:Xd,shadowmap_pars_fragment:$d,shadowmap_pars_vertex:qd,shadowmap_vertex:Kd,shadowmask_pars_fragment:Zd,skinbase_vertex:Jd,skinning_pars_vertex:Qd,skinning_vertex:jd,skinnormal_vertex:th,specularmap_fragment:eh,specularmap_pars_fragment:nh,tonemapping_fragment:ih,tonemapping_pars_fragment:rh,transmission_fragment:sh,transmission_pars_fragment:ah,uv_pars_fragment:oh,uv_pars_vertex:lh,uv_vertex:ch,worldpos_vertex:dh,background_vert:hh,background_frag:uh,backgroundCube_vert:fh,backgroundCube_frag:ph,cube_vert:_h,cube_frag:mh,depth_vert:gh,depth_frag:yh,distanceRGBA_vert:vh,distanceRGBA_frag:Eh,equirect_vert:xh,equirect_frag:Mh,linedashed_vert:Sh,linedashed_frag:Ah,meshbasic_vert:Th,meshbasic_frag:wh,meshlambert_vert:bh,meshlambert_frag:Ch,meshmatcap_vert:Ph,meshmatcap_frag:Ih,meshnormal_vert:Rh,meshnormal_frag:Lh,meshphong_vert:Dh,meshphong_frag:Nh,meshphysical_vert:Uh,meshphysical_frag:Oh,meshtoon_vert:Fh,meshtoon_frag:Bh,points_vert:Gh,points_frag:kh,shadow_vert:Wh,shadow_frag:zh,sprite_vert:Yh,sprite_frag:Vh},z={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Zs={basic:{uniforms:Wt([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Wt([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.fog,z.lights,{emissive:{value:new Dt(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Wt([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.fog,z.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Wt([z.common,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.roughnessmap,z.metalnessmap,z.fog,z.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Wt([z.common,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.gradientmap,z.fog,z.lights,{emissive:{value:new Dt(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Wt([z.common,z.bumpmap,z.normalmap,z.displacementmap,z.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Wt([z.points,z.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Wt([z.common,z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Wt([z.common,z.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Wt([z.common,z.bumpmap,z.normalmap,z.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Wt([z.sprite,z.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:Wt([z.common,z.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:Wt([z.lights,z.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Zs.physical={uniforms:Wt([Zs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var Be=(1+Math.sqrt(5))/2,nn=1/Be,ku=[new K(-Be,nn,0),new K(Be,nn,0),new K(-nn,0,Be),new K(nn,0,Be),new K(0,Be,-nn),new K(0,Be,nn),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)];var Wu=new Float32Array(16),zu=new Float32Array(9),Yu=new Float32Array(4);var Vu={[Ms]:Ss,[As]:Cs,[ws]:Ps,[Ts]:bs,[Ss]:Ms,[Cs]:As,[Ps]:ws,[bs]:Ts};var pr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),a=0;e.push(0);for(let l=1;l<=t;l++)n=this.getPoint(l/t),a+=n.distanceTo(r),e.push(a),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),r=0,a=n.length,l;e?l=e:l=t*n[a-1];let d=0,h=a-1,u;for(;d<=h;)if(r=Math.floor(d+(h-d)/2),u=n[r]-l,u<0)d=r+1;else if(u>0)h=r-1;else{h=r;break}if(r=h,n[r]===l)return r/(a-1);let p=n[r],m=n[r+1]-p,g=(l-p)/m;return(r+g)/(a-1)}getTangent(t,e){let r=t-1e-4,a=t+1e-4;r<0&&(r=0),a>1&&(a=1);let l=this.getPoint(r),d=this.getPoint(a),h=e||(l.isVector2?new Ht:new K);return h.copy(d).sub(l).normalize(),h}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new K,r=[],a=[],l=[],d=new K,h=new wt;for(let g=0;g<=t;g++){let E=g/t;r[g]=this.getTangentAt(E,new K)}a[0]=new K,l[0]=new K;let u=Number.MAX_VALUE,p=Math.abs(r[0].x),y=Math.abs(r[0].y),m=Math.abs(r[0].z);p<=u&&(u=p,n.set(1,0,0)),y<=u&&(u=y,n.set(0,1,0)),m<=u&&n.set(0,0,1),d.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],d),l[0].crossVectors(r[0],a[0]);for(let g=1;g<=t;g++){if(a[g]=a[g-1].clone(),l[g]=l[g-1].clone(),d.crossVectors(r[g-1],r[g]),d.length()>Number.EPSILON){d.normalize();let E=Math.acos(Bt(r[g-1].dot(r[g]),-1,1));a[g].applyMatrix4(h.makeRotationAxis(d,E))}l[g].crossVectors(r[g],a[g])}if(e===!0){let g=Math.acos(Bt(a[0].dot(a[t]),-1,1));g/=t,r[0].dot(d.crossVectors(a[0],a[t]))>0&&(g=-g);for(let E=1;E<=t;E++)a[E].applyMatrix4(h.makeRotationAxis(r[E],g*E)),l[E].crossVectors(r[E],a[E])}return{tangents:r,normals:a,binormals:l}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Cr(){let i=0,t=0,e=0,n=0;function r(a,l,d,h){i=a,t=d,e=-3*a+3*l-2*d-h,n=2*a-2*l+d+h}return{initCatmullRom:function(a,l,d,h,u){r(l,d,u*(d-a),u*(h-l))},initNonuniformCatmullRom:function(a,l,d,h,u,p,y){let m=(l-a)/u-(d-a)/(u+p)+(d-l)/p,g=(d-l)/p-(h-l)/(p+y)+(h-d)/y;m*=p,g*=p,r(l,d,m,g)},calc:function(a){let l=a*a,d=l*a;return i+t*a+e*l+n*d}}}var li=new K,ar=new Cr,or=new Cr,lr=new Cr,_i=class extends pr{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new K){let n=e,r=this.points,a=r.length,l=(a-(this.closed?0:1))*t,d=Math.floor(l),h=l-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/a)+1)*a:h===0&&d===a-1&&(d=a-2,h=1);let u,p;this.closed||d>0?u=r[(d-1)%a]:(li.subVectors(r[0],r[1]).add(r[0]),u=li);let y=r[d%a],m=r[(d+1)%a];if(this.closed||d+2<a?p=r[(d+2)%a]:(li.subVectors(r[a-1],r[a-2]).add(r[a-1]),p=li),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,E=Math.pow(u.distanceToSquared(y),g),M=Math.pow(y.distanceToSquared(m),g),A=Math.pow(m.distanceToSquared(p),g);M<1e-4&&(M=1),E<1e-4&&(E=M),A<1e-4&&(A=M),ar.initNonuniformCatmullRom(u.x,y.x,m.x,p.x,E,M,A),or.initNonuniformCatmullRom(u.y,y.y,m.y,p.y,E,M,A),lr.initNonuniformCatmullRom(u.z,y.z,m.z,p.z,E,M,A)}else this.curveType==="catmullrom"&&(ar.initCatmullRom(u.x,y.x,m.x,p.x,this.tension),or.initCatmullRom(u.y,y.y,m.y,p.y,this.tension),lr.initCatmullRom(u.z,y.z,m.z,p.z,this.tension));return n.set(ar.calc(h),or.calc(h),lr.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new K().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Hh={triangulate:function(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,a=sa(i,0,r,e,!0),l=[];if(!a||a.next===a.prev)return l;let d,h,u,p,y,m,g;if(n&&(a=Zh(i,t,a,e)),i.length>80*e){d=u=i[0],h=p=i[1];for(let E=e;E<r;E+=e)y=i[E],m=i[E+1],y<d&&(d=y),m<h&&(h=m),y>u&&(u=y),m>p&&(p=m);g=Math.max(u-d,p-h),g=g!==0?32767/g:0}return Rn(a,l,e,d,h,g,0),l}};function sa(i,t,e,n,r){let a,l;if(r===ou(i,t,e,n)>0)for(a=t;a<e;a+=n)l=Js(a,i[a],i[a+1],l);else for(a=e-n;a>=t;a-=n)l=Js(a,i[a],i[a+1],l);return l&&gi(l,l.next)&&(Dn(l),l=l.next),l}function Ge(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(gi(e,e.next)||Ct(e.prev,e,e.next)===0)){if(Dn(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Rn(i,t,e,n,r,a,l){if(!i)return;!l&&a&&eu(i,n,r,a);let d=i,h,u;for(;i.prev!==i.next;){if(h=i.prev,u=i.next,a?$h(i,n,r,a):Xh(i)){t.push(h.i/e|0),t.push(i.i/e|0),t.push(u.i/e|0),Dn(i),i=u.next,d=u.next;continue}if(i=u,i===d){l?l===1?(i=qh(Ge(i),t,e),Rn(i,t,e,n,r,a,2)):l===2&&Kh(i,t,e,n,r,a):Rn(Ge(i),t,e,n,r,a,1);break}}}function Xh(i){let t=i.prev,e=i,n=i.next;if(Ct(t,e,n)>=0)return!1;let r=t.x,a=e.x,l=n.x,d=t.y,h=e.y,u=n.y,p=r<a?r<l?r:l:a<l?a:l,y=d<h?d<u?d:u:h<u?h:u,m=r>a?r>l?r:l:a>l?a:l,g=d>h?d>u?d:u:h>u?h:u,E=n.next;for(;E!==t;){if(E.x>=p&&E.x<=m&&E.y>=y&&E.y<=g&&rn(r,d,a,h,l,u,E.x,E.y)&&Ct(E.prev,E,E.next)>=0)return!1;E=E.next}return!0}function $h(i,t,e,n){let r=i.prev,a=i,l=i.next;if(Ct(r,a,l)>=0)return!1;let d=r.x,h=a.x,u=l.x,p=r.y,y=a.y,m=l.y,g=d<h?d<u?d:u:h<u?h:u,E=p<y?p<m?p:m:y<m?y:m,M=d>h?d>u?d:u:h>u?h:u,A=p>y?p>m?p:m:y>m?y:m,b=_r(g,E,t,e,n),R=_r(M,A,t,e,n),T=i.prevZ,I=i.nextZ;for(;T&&T.z>=b&&I&&I.z<=R;){if(T.x>=g&&T.x<=M&&T.y>=E&&T.y<=A&&T!==r&&T!==l&&rn(d,p,h,y,u,m,T.x,T.y)&&Ct(T.prev,T,T.next)>=0||(T=T.prevZ,I.x>=g&&I.x<=M&&I.y>=E&&I.y<=A&&I!==r&&I!==l&&rn(d,p,h,y,u,m,I.x,I.y)&&Ct(I.prev,I,I.next)>=0))return!1;I=I.nextZ}for(;T&&T.z>=b;){if(T.x>=g&&T.x<=M&&T.y>=E&&T.y<=A&&T!==r&&T!==l&&rn(d,p,h,y,u,m,T.x,T.y)&&Ct(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;I&&I.z<=R;){if(I.x>=g&&I.x<=M&&I.y>=E&&I.y<=A&&I!==r&&I!==l&&rn(d,p,h,y,u,m,I.x,I.y)&&Ct(I.prev,I,I.next)>=0)return!1;I=I.nextZ}return!0}function qh(i,t,e){let n=i;do{let r=n.prev,a=n.next.next;!gi(r,a)&&aa(r,n,n.next,a)&&Ln(r,a)&&Ln(a,r)&&(t.push(r.i/e|0),t.push(n.i/e|0),t.push(a.i/e|0),Dn(n),Dn(n.next),n=i=a),n=n.next}while(n!==i);return Ge(n)}function Kh(i,t,e,n,r,a){let l=i;do{let d=l.next.next;for(;d!==l.prev;){if(l.i!==d.i&&ru(l,d)){let h=oa(l,d);l=Ge(l,l.next),h=Ge(h,h.next),Rn(l,t,e,n,r,a,0),Rn(h,t,e,n,r,a,0);return}d=d.next}l=l.next}while(l!==i)}function Zh(i,t,e,n){let r=[],a,l,d,h,u;for(a=0,l=t.length;a<l;a++)d=t[a]*n,h=a<l-1?t[a+1]*n:i.length,u=sa(i,d,h,n,!1),u===u.next&&(u.steiner=!0),r.push(iu(u));for(r.sort(Jh),a=0;a<r.length;a++)e=Qh(r[a],e);return e}function Jh(i,t){return i.x-t.x}function Qh(i,t){let e=jh(i,t);if(!e)return t;let n=oa(e,i);return Ge(n,n.next),Ge(e,e.next)}function jh(i,t){let e=t,n=-1/0,r,a=i.x,l=i.y;do{if(l<=e.y&&l>=e.next.y&&e.next.y!==e.y){let m=e.x+(l-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=a&&m>n&&(n=m,r=e.x<e.next.x?e:e.next,m===a))return r}e=e.next}while(e!==t);if(!r)return null;let d=r,h=r.x,u=r.y,p=1/0,y;e=r;do a>=e.x&&e.x>=h&&a!==e.x&&rn(l<u?a:n,l,h,u,l<u?n:a,l,e.x,e.y)&&(y=Math.abs(l-e.y)/(a-e.x),Ln(e,i)&&(y<p||y===p&&(e.x>r.x||e.x===r.x&&tu(r,e)))&&(r=e,p=y)),e=e.next;while(e!==d);return r}function tu(i,t){return Ct(i.prev,i,t.prev)<0&&Ct(t.next,i,i.next)<0}function eu(i,t,e,n){let r=i;do r.z===0&&(r.z=_r(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,nu(r)}function nu(i){let t,e,n,r,a,l,d,h,u=1;do{for(e=i,i=null,a=null,l=0;e;){for(l++,n=e,d=0,t=0;t<u&&(d++,n=n.nextZ,!!n);t++);for(h=u;d>0||h>0&&n;)d!==0&&(h===0||!n||e.z<=n.z)?(r=e,e=e.nextZ,d--):(r=n,n=n.nextZ,h--),a?a.nextZ=r:i=r,r.prevZ=a,a=r;e=n}a.nextZ=null,u*=2}while(l>1);return i}function _r(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function iu(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function rn(i,t,e,n,r,a,l,d){return(r-l)*(t-d)>=(i-l)*(a-d)&&(i-l)*(n-d)>=(e-l)*(t-d)&&(e-l)*(a-d)>=(r-l)*(n-d)}function ru(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!su(i,t)&&(Ln(i,t)&&Ln(t,i)&&au(i,t)&&(Ct(i.prev,i,t.prev)||Ct(i,t.prev,t))||gi(i,t)&&Ct(i.prev,i,i.next)>0&&Ct(t.prev,t,t.next)>0)}function Ct(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function gi(i,t){return i.x===t.x&&i.y===t.y}function aa(i,t,e,n){let r=di(Ct(i,t,e)),a=di(Ct(i,t,n)),l=di(Ct(e,n,i)),d=di(Ct(e,n,t));return!!(r!==a&&l!==d||r===0&&ci(i,e,t)||a===0&&ci(i,n,t)||l===0&&ci(e,i,n)||d===0&&ci(e,t,n))}function ci(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function di(i){return i>0?1:i<0?-1:0}function su(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&aa(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ln(i,t){return Ct(i.prev,i,i.next)<0?Ct(i,t,i.next)>=0&&Ct(i,i.prev,t)>=0:Ct(i,t,i.prev)<0||Ct(i,i.next,t)<0}function au(i,t){let e=i,n=!1,r=(i.x+t.x)/2,a=(i.y+t.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&r<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function oa(i,t){let e=new mr(i.i,i.x,i.y),n=new mr(t.i,t.x,t.y),r=i.next,a=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,a.next=n,n.prev=a,n}function Js(i,t,e,n){let r=new mr(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Dn(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function mr(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ou(i,t,e,n){let r=0;for(let a=t,l=e-n;a<e;a+=n)r+=(i[l]-i[a])*(i[a+1]+i[l+1]),l=a;return r}var Nn=class i{static area(t){let e=t.length,n=0;for(let r=e-1,a=0;a<e;r=a++)n+=t[r].x*t[a].y-t[a].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],a=[];Qs(t),js(n,t);let l=t.length;e.forEach(Qs);for(let h=0;h<e.length;h++)r.push(l),l+=e[h].length,js(n,e[h]);let d=Hh.triangulate(n,r);for(let h=0;h<d.length;h+=3)a.push(d.slice(h,h+3));return a}};function Qs(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function js(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function hi(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function lu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var an=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],a=e[n-1];t:{e:{let l;n:{i:if(!(t<r)){for(let d=n+2;;){if(r===void 0){if(t<a)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===d)break;if(a=r,r=e[++n],t<r)break e}l=e.length;break n}if(!(t>=a)){let d=e[1];t<d&&(n=2,a=d);for(let h=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(r=a,a=e[--n-1],t>=a)break e}l=n,n=0;break n}break t}for(;n<l;){let d=n+l>>>1;t<e[d]?l=d:n=d+1}if(r=e[n],a=e[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=t*r;for(let l=0;l!==r;++l)e[l]=n[a+l];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gr=class extends an{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ls,endingEnd:Ls}}intervalChanged_(t,e,n){let r=this.parameterPositions,a=t-2,l=t+1,d=r[a],h=r[l];if(d===void 0)switch(this.getSettings_().endingStart){case Ds:a=t,d=2*e-n;break;case Ns:a=r.length-2,d=e+r[a]-r[a+1];break;default:a=t,d=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Ds:l=t,h=2*n-e;break;case Ns:l=1,h=n+r[1]-r[0];break;default:l=t-1,h=e}let u=(n-e)*.5,p=this.valueSize;this._weightPrev=u/(e-d),this._weightNext=u/(h-n),this._offsetPrev=a*p,this._offsetNext=l*p}interpolate_(t,e,n,r){let a=this.resultBuffer,l=this.sampleValues,d=this.valueSize,h=t*d,u=h-d,p=this._offsetPrev,y=this._offsetNext,m=this._weightPrev,g=this._weightNext,E=(n-e)/(r-e),M=E*E,A=M*E,b=-m*A+2*m*M-m*E,R=(1+m)*A+(-1.5-2*m)*M+(-.5+m)*E+1,T=(-1-g)*A+(1.5+g)*M+.5*E,I=g*A-g*M;for(let L=0;L!==d;++L)a[L]=b*l[p+L]+R*l[u+L]+T*l[h+L]+I*l[y+L];return a}},yr=class extends an{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let a=this.resultBuffer,l=this.sampleValues,d=this.valueSize,h=t*d,u=h-d,p=(n-e)/(r-e),y=1-p;for(let m=0;m!==d;++m)a[m]=l[u+m]*y+l[h+m]*p;return a}},vr=class extends an{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},ee=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=hi(e,this.TimeBufferType),this.values=hi(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:hi(t.times,Array),values:hi(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gr(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ui:e=this.InterpolantFactoryMethodDiscrete;break;case cr:e=this.InterpolantFactoryMethodLinear;break;case ji:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ui;case this.InterpolantFactoryMethodLinear:return cr;case this.InterpolantFactoryMethodSmooth:return ji}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,a=0,l=r-1;for(;a!==r&&n[a]<t;)++a;for(;l!==-1&&n[l]>e;)--l;if(++l,a!==0||l!==r){a>=l&&(l=Math.max(l,1),a=l-1);let d=this.getValueSize();this.times=n.slice(a,l),this.values=this.values.slice(a*d,l*d)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let l=null;for(let d=0;d!==a;d++){let h=n[d];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,d,h),t=!1;break}if(l!==null&&l>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,d,h,l),t=!1;break}l=h}if(r!==void 0&&lu(r))for(let d=0,h=r.length;d!==h;++d){let u=r[d];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,d,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ji,a=t.length-1,l=1;for(let d=1;d<a;++d){let h=!1,u=t[d],p=t[d+1];if(u!==p&&(d!==1||u!==t[0]))if(r)h=!0;else{let y=d*n,m=y-n,g=y+n;for(let E=0;E!==n;++E){let M=e[y+E];if(M!==e[m+E]||M!==e[g+E]){h=!0;break}}}if(h){if(d!==l){t[l]=t[d];let y=d*n,m=l*n;for(let g=0;g!==n;++g)e[m+g]=e[y+g]}++l}}if(a>0){t[l]=t[a];for(let d=a*n,h=l*n,u=0;u!==n;++u)e[h+u]=e[d+u];++l}return l!==t.length?(this.times=t.slice(0,l),this.values=e.slice(0,l*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};ee.prototype.TimeBufferType=Float32Array;ee.prototype.ValueBufferType=Float32Array;ee.prototype.DefaultInterpolation=cr;var ke=class extends ee{constructor(t,e,n){super(t,e,n)}};ke.prototype.ValueTypeName="bool";ke.prototype.ValueBufferType=Array;ke.prototype.DefaultInterpolation=ui;ke.prototype.InterpolantFactoryMethodLinear=void 0;ke.prototype.InterpolantFactoryMethodSmooth=void 0;var Er=class extends ee{};Er.prototype.ValueTypeName="color";var xr=class extends ee{};xr.prototype.ValueTypeName="number";var Mr=class extends an{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let a=this.resultBuffer,l=this.sampleValues,d=this.valueSize,h=(n-e)/(r-e),u=t*d;for(let p=u+d;u!==p;u+=4)be.slerpFlat(a,0,l,u-d,l,u,h);return a}},mi=class extends ee{InterpolantFactoryMethodLinear(t){return new Mr(this.times,this.values,this.getValueSize(),t)}};mi.prototype.ValueTypeName="quaternion";mi.prototype.InterpolantFactoryMethodSmooth=void 0;var We=class extends ee{constructor(t,e,n){super(t,e,n)}};We.prototype.ValueTypeName="string";We.prototype.ValueBufferType=Array;We.prototype.DefaultInterpolation=ui;We.prototype.InterpolantFactoryMethodLinear=void 0;We.prototype.InterpolantFactoryMethodSmooth=void 0;var Sr=class extends ee{};Sr.prototype.ValueTypeName="vector";var Ar=class{constructor(t,e,n){let r=this,a=!1,l=0,d=0,h,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(p){d++,a===!1&&r.onStart!==void 0&&r.onStart(p,l,d),a=!0},this.itemEnd=function(p){l++,r.onProgress!==void 0&&r.onProgress(p,l,d),l===d&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(p){r.onError!==void 0&&r.onError(p)},this.resolveURL=function(p){return h?h(p):p},this.setURLModifier=function(p){return h=p,this},this.addHandler=function(p,y){return u.push(p,y),this},this.removeHandler=function(p){let y=u.indexOf(p);return y!==-1&&u.splice(y,2),this},this.getHandler=function(p){for(let y=0,m=u.length;y<m;y+=2){let g=u[y],E=u[y+1];if(g.global&&(g.lastIndex=0),g.test(p))return E}return null}}},cu=new Ar,Tr=class{constructor(t){this.manager=t!==void 0?t:cu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,a){n.load(t,r,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Tr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pr="\\[\\]\\.:\\/",du=new RegExp("["+Pr+"]","g"),Ir="[^"+Pr+"]",hu="[^"+Pr.replace("\\.","")+"]",uu=/((?:WC+[\/:])*)/.source.replace("WC",Ir),fu=/(WCOD+)?/.source.replace("WCOD",hu),pu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ir),_u=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ir),mu=new RegExp("^"+uu+fu+pu+_u+"$"),gu=["material","materials","bones","map"],wr=class{constructor(t,e,n){let r=n||bt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=n.length;r!==a;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},bt=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(du,"")}static parseTrackName(t){let e=mu.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);gu.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(a){for(let l=0;l<a.length;l++){let d=a[l];if(d.name===e||d.uuid===e)return d;let h=n(d.children);if(h)return h}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,a=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===u){u=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let l=t[r];if(l===void 0){let u=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+r+" but it wasn't found.",t);return}let d=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?d=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(d=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}h=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=a}else l.fromArray!==void 0&&l.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(h=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=r;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][d]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=wr;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hu=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var la={1:["in",.0254],2:["ft",.3048],3:["mi",1609.344],4:["mm",.001],5:["cm",.01],6:["m",1],7:["km",1e3],8:["\xB5in",254e-10],9:["mil",254e-7],10:["yd",.9144],11:["\xC5",1e-10],12:["nm",1e-9],13:["\xB5m",1e-6],14:["dm",.1],15:["dam",10],16:["hm",100],17:["Gm",1e9],21:["ft (US)",1200/3937]},vu=[["mm",.001],["cm",.01],["m",1],["in",.0254],["ft",.3048]],Eu=(()=>{let t=[0,16711680,16776960,65280,65535,255,16711935,16777215,8421504,12632256].slice(),e=[0,15,30,45,60,75,90,105,120,135,150,165,180,195,210,225,240,255,270,285,300,315,330,345],n=[[1,1],[1,.5],[.8,1],[.8,.5],[.6,1],[.6,.5],[.5,1],[.5,.5],[.3,1],[.3,.5]];for(let r of e)for(let[a,l]of n){let d=new Dt().setHSL(r/360,1,.5),h=d.r,u=d.g,p=d.b;h=(h*l+(1-l))*a,u=(u*l+(1-l))*a,p=(p*l+(1-l))*a,t.push(Math.round(h*255)<<16|Math.round(u*255)<<8|Math.round(p*255))}for(let r of[51,80,105,130,190,255])t.push(r<<16|r<<8|r);return t})(),Dr=3358788;function on(i){let t=i>>16&255,e=i>>8&255,n=i&255;return t>235&&e>235&&n>235?Dr:i}function Rr(i){return i>0&&i<256?Eu[i]:Dr}var vi=class{constructor(){this.groups=new Map}group(t,e){let n=this.groups.get(t);return n||(n={key:t,eid:this.groups.size+1,info:e,lines:[],lcol:[],faces:[],fcol:[],count:0,types:{}},this.groups.set(t,n)),n}},se=new K,yi=new K;function Ei(i,t,e,n,r){se.set(e.x,e.y,e.z||0).applyMatrix4(t),yi.set(n.x,n.y,n.z||0).applyMatrix4(t),i.lines.push(se.x,se.y,se.z,yi.x,yi.y,yi.z),i.lcol.push(r,r)}function pe(i,t,e,n,r){for(let a=0;a+1<e.length;a++)Ei(i,t,e[a],e[a+1],r);n&&e.length>2&&Ei(i,t,e[e.length-1],e[0],r)}function ze(i,t,e,n,r,a){for(let l of[e,n,r])se.set(l.x,l.y,l.z||0).applyMatrix4(t),i.faces.push(se.x,se.y,se.z);i.fcol.push(a,a,a)}function Un(i,t,e,n){for(let r=1;r+1<e.length;r++)ze(i,t,e[0],e[r],e[r+1],n)}var xi=5e-4;function Nr(i,t){i=Math.abs(i),t=Math.abs(t);let e=Math.ceil(t/(Math.PI*2)*72),n=0;if(i>xi){let r=2*Math.acos(Math.max(-1,1-xi/i));r>1e-9&&(n=Math.ceil(t/r))}return Math.min(Math.max(e,n,1),Math.max(e,Math.ceil(t/(Math.PI*2)*4096)))}function Ye(i,t,e,n,r,a=0){let l=r-n;for(;l<=0;)l+=Math.PI*2;let d=Math.max(4,Nr(e,l)),h=[];for(let u=0;u<=d;u++){let p=n+l*u/d;h.push({x:i+e*Math.cos(p),y:t+e*Math.sin(p),z:a})}return h}function Lr(i,t,e,n){if(!e||Math.abs(e)<1e-12)return[{x:i.x,y:i.y,z:n},{x:t.x,y:t.y,z:n}];let r=4*Math.atan(e),a=t.x-i.x,l=t.y-i.y,d=Math.hypot(a,l);if(d<1e-12)return[{x:i.x,y:i.y,z:n}];let h=d/(2*Math.sin(r/2)),u=(i.x+t.x)/2,p=(i.y+t.y)/2,y=h*Math.cos(r/2),m=u-l/d*y,g=p+a/d*y,E=Math.atan2(i.y-g,i.x-m),M=Math.max(2,Nr(h,r)),A=[];for(let b=0;b<=M;b++){let R=E+r*b/M;A.push({x:m+Math.abs(h)*Math.cos(R),y:g+Math.abs(h)*Math.sin(R),z:n})}return A[0]={x:i.x,y:i.y,z:n},A[A.length-1]={x:t.x,y:t.y,z:n},A}function ca(i,t,e,n,r){let a=e,l=i,d=t.length;if(!a||a.length!==d+l+1)return t;let h=a[l],u=a[d],p=[],y=(m,g,E)=>{if(g===0)return E>=a[m]&&E<a[m+1]||E===u&&a[m+1]===u&&a[m]<a[m+1]?1:0;let M=0,A=0;return a[m+g]!==a[m]&&(M=(E-a[m])/(a[m+g]-a[m])*y(m,g-1,E)),a[m+g+1]!==a[m+1]&&(A=(a[m+g+1]-E)/(a[m+g+1]-a[m+1])*y(m+1,g-1,E)),M+A};for(let m=0;m<=r;m++){let g=h+(u-h)*m/r,E=0,M=0,A=0,b=0;for(let R=0;R<d;R++){let T=y(R,l,g)*(n&&n[R]?n[R]:1);E+=T*t[R].x,M+=T*t[R].y,A+=T*(t[R].z||0),b+=T}b>0&&p.push({x:E/b,y:M/b,z:A/b})}return p}function xu(i,t){return i.length<3?i:new _i(i.map(n=>new K(n.x,n.y,n.z||0)),t,"centripetal").getPoints(Math.min(2e3,i.length*12))}function Ur(i){if(!i)return null;let t=Math.hypot(i.x,i.y,i.z);if(t<1e-9)return null;let e=new K(i.x/t,i.y/t,i.z/t);if(Math.abs(e.x)<1e-9&&Math.abs(e.y)<1e-9&&e.z>0)return null;let n=Math.abs(e.x)<1/64&&Math.abs(e.y)<1/64?new K(0,1,0).cross(e).normalize():new K(0,0,1).cross(e).normalize(),r=e.clone().cross(n).normalize();return new wt().makeBasis(n,r,e)}function On(i,t){let e=Ur(t.extrusionDirection);return e?i.clone().multiply(e):i}function Mu(i){let t=i.length>>1,e=new Uint8Array(t);for(let n=0;n<t;n++)e[n]=parseInt(i.substr(n*2,2),16);return e}function Su(i,t,e,n){if(!i||i.length<16)return 0;let r=new DataView(i.buffer,i.byteOffset,i.byteLength),a=Math.min(r.getUint32(0,!0),i.length),l=r.getUint32(4,!0);if(a<8||l>1e7)return 0;let d=[new wt],h=8,u=0,p=m=>new K(r.getFloat64(m,!0),r.getFloat64(m+8,!0),r.getFloat64(m+16,!0)).applyMatrix4(d[d.length-1]),y=m=>Number.isFinite(m.x)&&Number.isFinite(m.y)&&Number.isFinite(m.z)&&Math.abs(m.x)<1e12&&Math.abs(m.y)<1e12&&Math.abs(m.z)<1e12;for(let m=0;m<l&&h+8<=a;m++){let g=r.getUint32(h,!0),E=r.getUint32(h+4,!0),M=h+8,A=h+g;if(g<8||A>a)break;try{if((E===6||E===7||E===34)&&M+4<=A){let b=r.getUint32(M,!0);if(b>1e6||M+4+b*24>A){h=A;continue}let R=[];for(let T=0;T<b;T++){let I=p(M+4+T*24);y(I)&&R.push(I)}E===7&&R.length>2?(e(R),t(R,!0)):R.length>1&&t(R,!1),u+=R.length>1?1:0}else if(E===2&&M+56<=A){let b=new K(r.getFloat64(M,!0),r.getFloat64(M+8,!0),r.getFloat64(M+16,!0)),R=r.getFloat64(M+24,!0),T={x:r.getFloat64(M+32,!0),y:r.getFloat64(M+40,!0),z:r.getFloat64(M+48,!0)};if(R>0&&R<1e9){let I=Ur(T)||new wt,L=Ye(0,0,R,0,Math.PI*2).map(O=>new K(O.x,O.y,0).applyMatrix4(I).add(b).applyMatrix4(d[d.length-1]));t(L,!1),u++}}else if(E===4&&M+92<=A){let b=new K(r.getFloat64(M,!0),r.getFloat64(M+8,!0),r.getFloat64(M+16,!0)),R=r.getFloat64(M+24,!0),T=new K(r.getFloat64(M+32,!0),r.getFloat64(M+40,!0),r.getFloat64(M+48,!0)).normalize(),I=new K(r.getFloat64(M+56,!0),r.getFloat64(M+64,!0),r.getFloat64(M+72,!0)).normalize(),L=r.getFloat64(M+80,!0);if(R>0&&R<1e9&&Number.isFinite(L)&&T.lengthSq()>.5){let O=Math.max(4,Math.ceil(Math.abs(L)/(Math.PI*2)*72)),k=[];for(let D=0;D<=O;D++)k.push(I.clone().applyAxisAngle(T,L*D/O).multiplyScalar(R).add(b).applyMatrix4(d[d.length-1]));t(k,!1),u++}}else if(E===3||E===5){let b=p(M),R=p(M+24),T=p(M+48);y(b)&&y(R)&&y(T)&&(t(E===3?[b,R,T,b]:[b,R,T],!1),u++)}else if(E===8&&M+8<=A){let b=r.getUint32(M,!0),R=r.getUint32(M+4,!0);if(b*R<4e6&&M+8+b*R*24<=A){let T=[];for(let I=0;I<b*R;I++)T.push(p(M+8+I*24));for(let I=0;I+1<b;I++)for(let L=0;L+1<R;L++)e([T[I*R+L],T[I*R+L+1],T[(I+1)*R+L+1],T[(I+1)*R+L]]);u++}}else if(E===9&&M+4<=A){let b=r.getUint32(M,!0),R=M+4+b*24;if(b<4e6&&R+4<=A){let T=[];for(let O=0;O<b;O++)T.push(p(M+4+O*24));let I=r.getUint32(R,!0);R+=4;let L=0;for(;L<I&&R+4<=A;){let O=Math.abs(r.getInt32(R,!0)),k=r.getInt32(R,!0)<0;if(R+=4,L++,O>1e5||R+O*4>A)break;let D=[];for(let et=0;et<O;et++){let st=r.getUint32(R,!0);R+=4,st<b&&D.push(T[st])}L+=O,!k&&D.length>2&&e(D)}u++}}else if((E===14||E===24)&&M+4<=A)n(E,r.getUint32(M,!0));else if(E===31&&M+128<=A){let b=[];for(let R=0;R<16;R++)b.push(r.getFloat64(M+R*8,!0));b.every(Number.isFinite)&&d.push(d[d.length-1].clone().multiply(new wt().set(...b)))}else E===33&&d.length>1&&d.pop()}catch{}h=A}return u}async function da(i,t,e,n,r){let{kind:a="dwg",ref:l=null,name:d=""}=e;n({t:"p",p:.03,s:"\u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0645\u0644\u0641"});let h;try{h=i.dwg_read_data(t,a==="dxf"?1:0)}catch{h=null}if(t=null,!h)throw new Error(a==="dxf"?"\u0627\u0644\u0645\u0644\u0641 \u062F\u0647 \u0645\u0634 DXF \u0633\u0644\u064A\u0645":"\u0627\u0644\u0645\u0644\u0641 \u062F\u0647 \u0645\u0634 DWG \u0633\u0644\u064A\u0645\u060C \u0623\u0648 \u0646\u0633\u062E\u062A\u0647 \u0645\u0634 \u0645\u062F\u0639\u0648\u0645\u0629");n({t:"p",p:.25,s:"\u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0631\u0633\u0645"});let u;try{u=i.convert(h)}finally{try{i.dwg_free(h)}catch{}}let p=u.header||{},y=new Map;for(let P of u.tables?.LAYER?.entries||[])y.set(P.name,P);let m=new Map;for(let P of u.tables?.BLOCK_RECORD?.entries||[])m.set(P.name,P);xi=5e-4/(la[p.INSUNITS]||[0,1])[1];let g=new vi,E={},M={},A=0,b=0,R={},T=[],I=(P,$,ut)=>{if(P.color!=null&&P.colorIndex!==256&&P.colorIndex!==0&&P.color>0&&P.color<=16777215&&!(P.colorIndex>0&&P.colorIndex<256))return on(P.color);if(P.colorIndex>0&&P.colorIndex<256)return on(Rr(P.colorIndex));if(P.colorIndex===0&&ut!=null)return ut;let J=y.get($);return J?J.color>0&&!(J.colorIndex>0&&J.colorIndex<256)?on(J.color):on(Rr(Math.abs(J.colorIndex))):Dr},L=P=>{let $=y.get(P);return!!($&&($.off||$.frozen||$.colorIndex<0))},O=(P,$,ut,J,at)=>{if(P.isVisible===!1)return;let it=P.layer||"0";it==="0"&&J&&(it=J);let nt=I(P,it,at),j=g.group(it,{layer:it,off:L(it)}),Mt=P.type;if(M[Mt]=(M[Mt]||0)+1,j.count++,j.types[Mt]=(j.types[Mt]||0)+1,ut===0&&T.length<2e4){let V=P.startPoint||P.center||P.insertionPoint||P.position||P.corner1||P.vertices&&P.vertices[0];V&&Number.isFinite(V.x)&&T.push(new K(V.x,V.y,V.z||0).applyMatrix4($))}switch(Mt){case"LINE":Ei(j,$,P.startPoint,P.endPoint,nt);break;case"LWPOLYLINE":{let V=On($,P),Y=P.elevation||0,U=P.vertices||[],X=!!(P.flag&1),B=[];for(let H=0;H<U.length;H++){let ot=H+1<U.length?H+1:X?0:-1;if(ot<0){B.push({x:U[H].x,y:U[H].y,z:Y});break}let ft=Lr(U[H],U[ot],U[H].bulge,Y);ft.pop(),B.push(...ft),ot===0&&B.push({x:U[0].x,y:U[0].y,z:Y})}pe(j,V,B,!1,nt);break}case"POLYLINE2D":case"POLYLINE3D":{let V=P.vertices||[];if(P.flag&64){let U=V.filter(B=>B.flag&128&&B.flag&64),X=V.filter(B=>B.flag&128&&!(B.flag&64));for(let B of X){let ot=[B.polyfaceIndex0,B.polyfaceIndex1,B.polyfaceIndex2,B.polyfaceIndex3].filter(ft=>ft).map(ft=>Math.abs(ft)-1).map(ft=>U[ft]).filter(Boolean);ot.length>2&&Un(j,$,ot,nt)}break}if(P.flag&16){let U=P.meshMVertexCount,X=P.meshNVertexCount;if(U>1&&X>1&&V.length>=U*X)for(let B=0;B+1<U;B++)for(let H=0;H+1<X;H++)Un(j,$,[V[B*X+H],V[B*X+H+1],V[(B+1)*X+H+1],V[(B+1)*X+H]],nt);break}let Y=!!(P.flag&1);if(Mt==="POLYLINE2D"){let U=On($,P),X=P.elevation||0,B=[],H=V.filter(ot=>!(ot.flag&16));for(let ot=0;ot<H.length;ot++){let ft=ot+1<H.length?ot+1:Y?0:-1;if(ft<0){B.push({x:H[ot].x,y:H[ot].y,z:X||H[ot].z||0});break}let q=Lr(H[ot],H[ft],H[ot].bulge,X||H[ot].z||0);q.pop(),B.push(...q),ft===0&&B.push({x:H[0].x,y:H[0].y,z:X||H[0].z||0})}pe(j,U,B,!1,nt)}else pe(j,$,V.filter(U=>!(U.flag&16)),Y,nt);break}case"ARC":case"CIRCLE":{let V=On($,P),Y=P.center,U=Mt==="CIRCLE"?Ye(Y.x,Y.y,P.radius,0,Math.PI*2,Y.z||0):Ye(Y.x,Y.y,P.radius,P.startAngle,P.endAngle,Y.z||0);pe(j,V,U,!1,nt);break}case"ELLIPSE":{let V=new K(P.center.x,P.center.y,P.center.z||0),Y=new K(P.majorAxisEndPoint.x,P.majorAxisEndPoint.y,P.majorAxisEndPoint.z||0),U=P.extrusionDirection||{x:0,y:0,z:1},X=new K(U.x,U.y,U.z);X.lengthSq()<1e-12&&X.set(0,0,1),X.normalize();let B=X.clone().cross(Y).multiplyScalar(P.axisRatio||1),H=P.startAngle||0,ft=(P.endAngle??Math.PI*2)-H;for(;ft<=0;)ft+=Math.PI*2;let q=Math.max(8,Math.ceil(ft/(Math.PI*2)*96),Nr(Y.length(),ft)),zt=[];for(let At=0;At<=q;At++){let Et=H+ft*At/q;zt.push(V.clone().addScaledVector(Y,Math.cos(Et)).addScaledVector(B,Math.sin(Et)))}pe(j,$,zt,!1,nt);break}case"SPLINE":{let V,Y=P.controlPoints||[],U=P.fitPoints||[];Y.length>1?V=ca(P.degree||3,Y,P.knots,P.weights,Math.min(2e3,Y.length*16)):U.length>1&&(V=xu(U,!!(P.flag&1))),V&&V.length>1&&pe(j,$,V,!1,nt);break}case"3DFACE":{let V=P.corner1,Y=P.corner2,U=P.corner3,X=P.corner4,B=!X||Math.abs(X.x-U.x)<1e-12&&Math.abs(X.y-U.y)<1e-12&&Math.abs((X.z||0)-(U.z||0))<1e-12;ze(j,$,V,Y,U,nt),B||ze(j,$,V,U,X,nt);break}case"SOLID":case"TRACE":{let V=On($,P),Y=P.corner1,U=P.corner2,X=P.corner3,B=P.corner4||X;ze(j,V,Y,U,X,nt),ze(j,V,U,B,X,nt);break}case"MESH":{let V=P.vertices,Y=P.faces;if(V&&Y){let U=[];for(let B=0;B+2<V.length;B+=3)U.push({x:V[B],y:V[B+1],z:V[B+2]});let X=Array.isArray(Y)?Y:Array.from(Y);if(Array.isArray(X[0]))for(let B of X)Un(j,$,B.map(H=>U[H]).filter(Boolean),nt);else for(let B=0;B<X.length;){let H=X[B++];if(!(H>0)||H>1e3)break;Un(j,$,X.slice(B,B+H).map(ot=>U[ot]).filter(Boolean),nt),B+=H}}break}case"POINT":{let V=P.position;se.set(V.x,V.y,V.z||0),j.points=j.points||[];let Y=se.clone().applyMatrix4($);j.points.push(Y.x,Y.y,Y.z,nt);break}case"HATCH":{if(!P.solidFill){E.HATCH=(E.HATCH||0)+1;break}let V=On($,P),Y=P.elevationPoint?.z||0;for(let U of P.boundaryPaths||[]){let X=Au(U,Y);if(X.length<3)continue;let B=X.map(ot=>new Ht(ot.x,ot.y));Nn.isClockWise(B)&&B.reverse();let H;try{H=Nn.triangulateShape(B,[])}catch{H=[]}for(let[ot,ft,q]of H)ze(j,V,{x:B[ot].x,y:B[ot].y,z:Y},{x:B[ft].x,y:B[ft].y,z:Y},{x:B[q].x,y:B[q].y,z:Y},nt)}break}case"INSERT":{let V=m.get(P.name);if(!V||ut>12)break;let Y=V.basePoint||{x:0,y:0,z:0},U=Math.max(1,P.columnCount||1),X=Math.max(1,P.rowCount||1),B=nt;for(let H=0;H<X&&H<100;H++)for(let ot=0;ot<U&&ot<100;ot++){let ft=Ur(P.extrusionDirection)||new wt,q=new wt().makeTranslation(P.insertionPoint.x,P.insertionPoint.y,P.insertionPoint.z||0).multiply(new wt().makeRotationZ(P.rotation||0)).multiply(new wt().makeTranslation(ot*(P.columnSpacing||0),H*(P.rowSpacing||0),0)).multiply(new wt().makeScale(P.xScale||1,P.yScale||1,P.zScale||1)).multiply(new wt().makeTranslation(-Y.x,-Y.y,-(Y.z||0))),zt=$.clone().multiply(ft).multiply(q);for(let At of V.entities||[])O(At,zt,ut+1,it,B)}break}case"DIMENSION":{let V=m.get(P.name);if(!V||ut>12){E.DIMENSION=(E.DIMENSION||0)+1;break}for(let Y of V.entities||[])Y.type!=="TEXT"&&Y.type!=="MTEXT"?O(Y,$,ut+1,it,nt):E.TEXT=(E.TEXT||0)+1;break}case"ACAD_PROXY_ENTITY":{A++;let V=P.originalDxfName||"PROXY";R[V]=(R[V]||0)+1;let Y=P.graphicsBytes||(P.graphicsData?Mu(P.graphicsData):null),U=nt;Su(Y,(B,H)=>pe(j,$,B,H,U),B=>Un(j,$,B,U),(B,H)=>{U=B===14?H>0&&H<256?on(Rr(H)):nt:H>>>24===194?on(H&16777215):U})&&b++;break}default:E[Mt]=(E[Mt]||0)+1,j.count--,j.types[Mt]--,j.types[Mt]||delete j.types[Mt]}};n({t:"p",p:.4,s:"\u0628\u0646\u0627\u0621 \u0627\u0644\u0623\u0634\u0643\u0627\u0644"});let k=u.entities||[],D=new wt;for(let P=0;P<k.length;P++)O(k[P],D,0,null,null),P%5e3===4999&&(n({t:"p",p:.4+.35*P/k.length,s:"\u0628\u0646\u0627\u0621 \u0627\u0644\u0623\u0634\u0643\u0627\u0644"}),await new Promise($=>setTimeout($,0)));let et=la[p.INSUNITS],st=ha(T);if(!et){let P=await r({size:st?Math.max(st.max.x-st.min.x,st.max.y-st.min.y):0}),$=vu.find(ut=>ut[1]===P)||["m",1];et=[$[0],$[1]]}let _t=et[1],yt={schema:(a==="dxf"?"DXF":"DWG")+(u.header?.ACADVER?" "+u.header.ACADVER:""),unit:et[0],f:_t,typeCount:M,skipped:E,proxyCount:A,proxyDrawn:b,proxyNames:R,items:[...g.groups.values()].map(P=>({eid:P.eid,cls:"Layer",name:P.info.layer,off:P.info.off,count:P.count,types:P.types}))};return ua(g,st,_t,l,yt,n,d)}function Au(i,t){let e=[];if(i.vertices&&i.vertices.length){let n=i.vertices,r=!0;for(let a=0;a<n.length;a++){let l=(a+1)%n.length,d=Lr(n[a],n[l],n[a].bulge,t);if(d.pop(),e.push(...d),!r&&l===0)break}return e}for(let n of i.edges||[])if(n.type===1)e.push({x:n.start.x,y:n.start.y,z:t});else if(n.type===2){let r=n.startAngle,a=n.endAngle,d=n.isCCW!==!1&&n.isCCW!==0?Ye(n.center.x,n.center.y,n.radius,r,a,t):Ye(n.center.x,n.center.y,n.radius,-r,-a,t).map(h=>({x:h.x,y:2*n.center.y-h.y,z:t}));d.pop(),e.push(...d)}else if(n.type===3){let r=n.center,a=n.end||n.majorAxisEndPoint;if(!a)continue;let l={x:-a.y*(n.lengthOfMinorAxis||n.axisRatio||1),y:a.x*(n.lengthOfMinorAxis||n.axisRatio||1)},d=n.startAngle,h=n.endAngle-d;for(;h<=0;)h+=Math.PI*2;let u=Math.max(8,Math.ceil(h/(Math.PI*2)*72));for(let p=0;p<u;p++){let y=d+h*p/u;e.push({x:r.x+a.x*Math.cos(y)+l.x*Math.sin(y),y:r.y+a.y*Math.cos(y)+l.y*Math.sin(y),z:t})}}else if(n.type===4){let r=n.controlPoints||[],a=r.length>1?ca(n.degree||3,r,n.knots,n.weights,r.length*12):n.fitDatum||[];a.pop?.(),e.push(...a.map(l=>({x:l.x,y:l.y,z:t})))}return e}function ha(i){if(!i.length)return null;let t=["x","y","z"].map(n=>i.map(r=>r[n]).sort((r,a)=>r-a)),e=(n,r)=>n[Math.min(n.length-1,Math.max(0,Math.floor(n.length*r)))];return{min:{x:e(t[0],.02),y:e(t[1],.02),z:e(t[2],.02)},max:{x:e(t[0],.98),y:e(t[1],.98),z:e(t[2],.98)}}}function ua(i,t,e,n,r,a,l){let d;if(t){let T=(t.min.x+t.max.x)/2*e,I=(t.min.y+t.max.y)/2*e,L=t.min.z*e;d=new wt().makeTranslation(-T,-L,I)}else d=new wt;let h=n?new wt().fromArray(n):d.clone(),u=h.elements,p=(T,I)=>{let L=new Float32Array(I);for(let O=0;O<I;O+=3){let k=T[O]*e,D=T[O+2]*e,et=-T[O+1]*e;L[O]=u[0]*k+u[4]*D+u[8]*et+u[12],L[O+1]=u[1]*k+u[5]*D+u[9]*et+u[13],L[O+2]=u[2]*k+u[6]*D+u[10]*et+u[14]}return L};a({t:"head",schema:r.schema,C:d.toArray(),ref:h.toArray(),units:{LENGTHUNIT:{factor:e,symbol:r.unit},AREAUNIT:{factor:e*e,symbol:r.unit+"\xB2"},VOLUMEUNIT:{factor:e*e*e,symbol:r.unit+"\xB3"},PLANEANGLEUNIT:{factor:1,symbol:"rad"},MASSUNIT:{factor:1,symbol:"kg"}}});let y=[...i.groups.values()],m=1;t&&(m=Math.max(t.max.x-t.min.x,t.max.y-t.min.y,1));let g=m/400;for(let T of y)if(T.points){for(let I=0;I<T.points.length;I+=4){let L=T.points[I],O=T.points[I+1],k=T.points[I+2],D=T.points[I+3];T.lines.push(L-g,O,k,L+g,O,k,L,O-g,k,L,O+g,k),T.lcol.push(D,D,D,D)}T.points=null}let E=0;for(let T of y){let I=[],L=[];if(T.lines.length){let O=p(T.lines,T.lines.length);T.lines=null;let k=new Uint8Array(O.length/3*3);for(let D=0;D<T.lcol.length;D++){let et=T.lcol[D];k[D*3]=et>>16&255,k[D*3+1]=et>>8&255,k[D*3+2]=et&255}T.lcol=null,I.push({eid:T.eid,k:"l",pos:O,lcol:k}),L.push(O.buffer,k.buffer)}if(T.faces.length){let O=p(T.faces,T.faces.length);T.faces=null;let k=6e5;for(let D=0;D<O.length/3;D+=k){let et=Math.min(k,O.length/3-D),st=O.slice(D*3,(D+et)*3),_t=new Int8Array(et*3),ht=new Uint8Array(et*4),yt=et>65535?new Uint32Array(et):new Uint16Array(et),P=new K,$=new K,ut=new K;for(let J=0;J<et;J+=3){P.fromArray(st,J*3),$.fromArray(st,J*3+3),ut.fromArray(st,J*3+6);let at=$.sub(P).cross(ut.sub(P)).normalize();for(let it=0;it<3;it++)_t[(J+it)*3]=Math.round(at.x*127),_t[(J+it)*3+1]=Math.round(at.y*127),_t[(J+it)*3+2]=Math.round(at.z*127)}for(let J=0;J<et;J++){let at=T.fcol[D+J];ht[J*4]=at>>16&255,ht[J*4+1]=at>>8&255,ht[J*4+2]=at&255,ht[J*4+3]=255,yt[J]=J}I.push({eid:T.eid,k:"o",pos:st,nor:_t,col:ht,idx:yt}),L.push(st.buffer,_t.buffer,ht.buffer,yt.buffer)}T.fcol=null}E++,I.length&&a({t:"geo",list:I,p:.78+.15*E/y.length,s:"\u0628\u0646\u0627\u0621 \u0627\u0644\u0623\u0634\u0643\u0627\u0644"},L)}let M=r.items.slice().sort((T,I)=>String(T.name).localeCompare(String(I.name),void 0,{numeric:!0})),A={expressID:0,name:l,cls:r.schema.split(" ")[0],children:M.map(T=>({expressID:T.eid,name:T.name,cls:T.cls,children:[]}))},b=new Set(["Layer","Entities"]),R=r.items.map(T=>({eid:T.eid,cls:T.cls,name:T.name,guid:"",objectType:"",tag:"",typeName:"",mats:[],storey:null,attrs:[["Name",T.name],["Entities",T.count]],cadOff:T.off,psets:[{name:r.schema,props:Object.entries(T.types).sort((I,L)=>L[1]-I[1]).map(([I,L])=>({name:I,v:L,text:String(L),unit:""}))}]}));a({t:"meta",items:R,storeys:[],tree:A,propKeys:b,cad:{unit:r.unit,f:r.f,skipped:r.skipped,proxyCount:r.proxyCount,proxyDrawn:r.proxyDrawn,proxyNames:r.proxyNames}})}var Tu={meter:["m",1],millimeter:["mm",.001],centimeter:["cm",.01],kilometer:["km",1e3],foot:["ft",.3048],USSurveyFoot:["ft (US)",1200/3937],inch:["in",.0254]};async function fa(i,t,e){let{ref:n=null,name:r=""}=t;if(e({t:"p",p:.05,s:"\u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0645\u0644\u0641"}),!/<LandXML[\s>]/.test(i.slice(0,4e3)))throw new Error("\u0627\u0644\u0645\u0644\u0641 \u062F\u0647 \u0645\u0634 LandXML");let a=/<(Metric|Imperial)\b[^>]*\blinearUnit="([^"]+)"/.exec(i),l=a&&Tu[a[2]]||["m",1];xi=5e-4/l[1];let d=new vi,h=[],u=D=>D.trim().split(/[\s,]+/).map(Number),p=(D,et)=>{let st=new RegExp("\\b"+et+'="([^"]*)"').exec(D);return st?st[1]:""},y=D=>D.replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&apos;/g,"'"),m=new wt,g={},E=/<Surface\b([^>]*)>([\s\S]*?)<\/Surface>/g,M,A=0;for(;M=E.exec(i);){let D=y(p(M[1],"name"))||"Surface "+ ++A,et=M[2],st=new Map,_t=/<P\b([^>]*)>([^<]*)<\/P>/g,ht;for(;ht=_t.exec(et);){let at=u(ht[2]);at.length>=2&&st.set(p(ht[1],"id"),{x:at[1],y:at[0],z:at[2]||0})}let yt=d.group("S:"+D,{layer:D,cls:"Surface"}),P=/<F\b([^>]*)>([^<]*)<\/F>/g,$,ut=0;for(;$=P.exec(et);){if(p($[1],"i")==="1")continue;let at=$[2].trim().split(/\s+/),it=st.get(at[0]),nt=st.get(at[1]),j=st.get(at[2]);it&&nt&&j&&(ze(yt,m,it,nt,j,10204570),ut++)}let J=0;for(let at of st.values())J++%50===0&&h.length<2e4&&h.push(at);yt.count=ut,yt.types={Faces:ut,Points:st.size},g.Surface=(g.Surface||0)+1}let b=/<(Alignment|Parcel|PlanFeature)\b([^>]*)>([\s\S]*?)<\/\1>/g;for(;M=b.exec(i);){let D=M[1],et=y(p(M[2],"name"))||D,st=/<CoordGeom\b[^>]*>([\s\S]*?)<\/CoordGeom>/.exec(M[3]);if(!st)continue;let _t=d.group(D[0]+":"+et,{layer:et,cls:D}),ht=D==="Alignment"?13840175:1402304,yt=/<(Line|Curve|Spiral|IrregularLine)\b([^>]*)>([\s\S]*?)<\/\1>/g,P,$=0,ut=(J,at)=>{let it=new RegExp("<"+at+"\\b[^>]*>([^<]*)<\\/"+at+">").exec(J);if(!it)return null;let nt=u(it[1]);return nt.length>=2?{x:nt[1],y:nt[0],z:nt[2]||0}:null};for(;P=yt.exec(st[1]);){let J=ut(P[3],"Start"),at=ut(P[3],"End");if(P[1]==="Curve"){let it=ut(P[3],"Center");if(!J||!at||!it)continue;let nt=Math.hypot(J.x-it.x,J.y-it.y),j=Math.atan2(J.y-it.y,J.x-it.x),Mt=Math.atan2(at.y-it.y,at.x-it.x),Y=p(P[2],"rot")==="cw"?Ye(it.x,it.y,nt,Mt,j).reverse():Ye(it.x,it.y,nt,j,Mt);Y[0]=J,Y[Y.length-1]=at,pe(_t,m,Y,!1,ht)}else if(P[1]==="IrregularLine"){let it=/<PntList[23]D>([^<]*)</.exec(P[3]);if(!it)continue;let nt=u(it[1]),j=/PntList3D/.test(P[3])?3:2,Mt=[];for(let V=0;V+j-1<nt.length;V+=j)Mt.push({x:nt[V+1],y:nt[V],z:j===3?nt[V+2]:0});pe(_t,m,Mt,!1,ht)}else J&&at&&Ei(_t,m,J,at,ht);$++,J&&h.length<2e4&&h.push(J)}_t.count=$,_t.types={[D]:1,Segments:$},g[D]=(g[D]||0)+1}let R=/<CgPoint\b([^>]*)>([^<]*)<\/CgPoint>/g,T=0,I=d.group("P:points",{layer:"CgPoints",cls:"CgPoints"});for(;M=R.exec(i);){let D=u(M[2]);D.length<2||!D.every(Number.isFinite)||(I.points=I.points||[],I.points.push(D[1],D[0],D[2]||0,6953882),T++,h.length<2e4&&h.push({x:D[1],y:D[0],z:D[2]||0}))}if(T?(I.count=T,I.types={CgPoint:T}):d.groups.delete("P:points"),!d.groups.size)throw new Error("\u0627\u0644\u0645\u0644\u0641 \u062F\u0647 \u0645\u0641\u064A\u0647\u0648\u0634 \u0623\u0633\u0637\u062D \u0648\u0644\u0627 \u0645\u062D\u0627\u0630\u0627\u0629 \u0648\u0644\u0627 \u0646\u0642\u0637");e({t:"p",p:.7,s:"\u0628\u0646\u0627\u0621 \u0627\u0644\u0623\u0634\u0643\u0627\u0644"});let L=ha(h.map(D=>new K(D.x,D.y,D.z||0))),O=/<LandXML\b[^>]*\bversion="([^"]+)"/.exec(i),k={schema:"LandXML"+(O?" "+O[1]:""),unit:l[0],f:l[1],typeCount:g,skipped:{},proxyCount:0,proxyDrawn:0,proxyNames:{},items:[...d.groups.values()].map(D=>({eid:D.eid,cls:D.info.cls,name:D.info.layer,count:D.count,types:D.types}))};return i=null,ua(d,L,l[1],n,k,e,r)}var Or=null,Fr=null;self.onmessage=async i=>{let t=i.data;if(t.t==="units"){let r=Fr;Fr=null,r&&r(t.f);return}if(t.t!=="read")return;let e=(r,a)=>self.postMessage(r,a||[]),n=r=>new Promise(a=>{Fr=a,e({t:"ask",q:"units",hint:r})});try{if(t.args.kind==="landxml"){let r=new TextDecoder().decode(t.data);t.data=null,await fa(r,t.args,e)}else{if(e({t:"p",p:.01,s:"\u062A\u062D\u0645\u064A\u0644 \u0642\u0627\u0631\u0626 \u0627\u0644\u0631\u0633\u0648\u0645\u0627\u062A"}),!Or)try{Or=await xs.create(".")}catch{e({t:"err",msg:"\u0642\u0627\u0631\u0626 \u0645\u0644\u0641\u0627\u062A \u0627\u0644\u0643\u0627\u062F \u0645\u0627\u062A\u062D\u0645\u0644\u0634. \u0627\u0641\u062A\u062D \u0627\u0644\u0635\u0641\u062D\u0629 \u0648\u0627\u0646\u062A \u0645\u062A\u0635\u0644 \u0628\u0627\u0644\u0646\u062A \u0645\u0631\u0629\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A."});return}await da(Or,t.data,t.args,e,n)}e({t:"end"})}catch(r){e({t:"err",msg:String(r&&(r.message||r)||"Error")})}};self.postMessage({t:"ready"});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
