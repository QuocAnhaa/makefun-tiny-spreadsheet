import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),X=v=>v&&v.e,T=Math.trunc,N=v=>typeof v==='number',Y=v=>typeof v==='string',U=v=>typeof v==='boolean';
const K=(c,r)=>r*32+c,at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(s){const t=[];let m;TOK.lastIndex=0;while(TOK.lastIndex<s.length&&(m=TOK.exec(s)))t.push(m);let i=0;const o=v=>t[i]?.[5]===v;
const bin=(n,a)=>()=>{let x=n();while(t[i]&&a.includes(t[i][5]))x=['b',t[i++][5],x,n()];return x};
const prim=()=>{const g=t[i++];if(g[1])return['l',+g[1]];if(g[2])return['l',g[2].slice(1,-1).replaceAll('""','"')];
if(g[3]){const[p,q=p]=g[3].replaceAll('$','').split(':').map(at);return p[0]===q[0]&&p[1]===q[1]?['r',p[0],p[1]]:['g',{c1:Math.min(p[0],q[0]),r1:Math.min(p[1],q[1]),c2:Math.max(p[0],q[0]),r2:Math.max(p[1],q[1])}]}
if(g[4]){const w=g[4].toUpperCase(),a=[];if(!o('('))return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['n',w];for(i++;!o(')');o(',')&&i++)a.push(cmp());i++;return['f',w,a]}
const e=cmp();i++;return e};
const un=()=>(o('-')||o('+')?['u',t[i++][5],un()]:prim());
const pc=()=>{let a=un();for(;o('%');i++)a=['p',a];return a};
const cmp=bin(bin(bin(bin(bin(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cmp()}
const EP=-2209161600000;let M,circ=new Set();
function wb(text){M=new Map();for(const l of text.split('\n')){if(!l)continue;const[ref,s]=l.split('\t'),[c,r]=at(ref),x={c,r,ref,s};
if(s[0]==='=')x.a=P(s.slice(1));else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;M.set(K(c,r),x)}{const dep=new Map();for(const x of M.values()){if(!x.a)continue;const d=new Set();for(const m of x.s.matchAll(/\$?([A-Z])\$?(\d+)(?::\$?([A-Z])\$?(\d+))?/g)){const a=at(m[1]+m[2]),b=m[3]?at(m[3]+m[4]):a,c1=Math.min(a[0],b[0]),c2=Math.max(a[0],b[0]),r1=Math.min(a[1],b[1]),r2=Math.max(a[1],b[1]);for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++){const y=M.get(K(c,r));if(y&&y.a)d.add(y)}}dep.set(x,[...d])}for(const x of M.values()){if(!x.a)continue;const s=new Set(),q=[...dep.get(x)];let h=false;while(q.length){const y=q.pop();if(y===x){h=true;break}if(s.has(y))continue;s.add(y);for(const z of dep.get(y))q.push(z)}if(h)circ.add(x)}}return M}
const fin=v=>Number.isFinite(v)?v:E('#NUM!');
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toN=v=>N(v)?v:v===null?0:X(v)?v:U(v)?(v?1:0):(m=>m?m[2]==='%'?+m[1]/100:+m[1]:E('#VALUE!'))(NT.exec(v));
const toT=v=>Y(v)?v:v===null?'':X(v)?v:U(v)?(v?'TRUE':'FALSE'):v===0?'0':''+Number(v.toPrecision(15));
const toB=v=>U(v)?v:X(v)?v:v===null?false:N(v)?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:E('#VALUE!'))(v.toUpperCase());
const rk=v=>N(v)?0:Y(v)?1:2;
const ord=(a,b)=>{if(a===null||b===null){if(a===null&&b===null)return 0;if(a===null)a=N(b)?0:Y(b)?'':false;else b=N(a)?0:Y(a)?'':false}
const ra=rk(a),rb=rk(b);if(ra!==rb)return ra<rb?-1:1;if(ra===1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}return a<b?-1:a>b?1:0};
const get=(c,r)=>{const x=M.get(K(c,r));if(!x)return null;if(!x.a)return x.v;if(circ.has(x))return E('#CIRC!');if(x.v===undefined){const v=ev(x.a);x.v=v===null?0:v===undefined?E('#VALUE!'):v}return x.v};
const rc=n=>n[0]==='g'?n[1]:n[0]==='r'?{c1:n[1],r1:n[2],c2:n[1],r2:n[2]}:null;
const cells=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(get(c,r));return o};
const nums=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of cells(q)){if(X(v))return v;if(N(v))o.push(v)}}else{const v=toN(ev(n));if(X(v))return v;o.push(v)}}return o};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||X(x)||X(v)||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const wh=v=>X(v)?v:T(v);
const F={
SUM:a=>{const x=nums(a);return X(x)?x:fin(x.reduce((s,y)=>s+y,0))},
AVERAGE:a=>{const x=nums(a);return X(x)?x:x.length?fin(x.reduce((s,y)=>s+y,0)/x.length):E('#DIV/0!')},
MIN:a=>{const x=nums(a);return X(x)?x:x.length?Math.min(...x):0},
MAX:a=>{const x=nums(a);return X(x)?x:x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cells(q))if(N(v))n++;continue}const v=ev(x);if(N(v))n++;else if(U(v)||(Y(v)&&!X(toN(v))))n++}return n},
IF:a=>{if(a.length<2||a.length>3)return E('#VALUE!');const c=toB(ev(a[0]));return X(c)?c:c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return E('#VALUE!');const v=ev(a[0]);if(X(v))return v;if(v===null)return E('#N/A');const q=rc(a[1]);if(!q)return E('#VALUE!');const c=wh(toN(ev(a[2])));if(X(c))return c;const p=a.length===4?toB(ev(a[3])):true;if(X(p))return p;if(c<1)return E('#VALUE!');if(c>q.c2-q.c1+1)return E('#REF!');const k=look(v,cells({c1:q.c1,r1:q.r1,c2:q.c1,r2:q.r2}),p?1:0);return k<0?E('#N/A'):get(q.c1+c-1,q.r1+k)},
INDEX:a=>{if(a.length<2||a.length>3)return E('#VALUE!');const q=rc(a[0]);if(!q)return E('#VALUE!');let r=wh(toN(ev(a[1])));if(X(r))return r;let c=1;if(a.length===3){c=wh(toN(ev(a[2])));if(X(c))return c}else if(q.r1===q.r2&&q.c2>q.c1){c=r;r=1}if(r<1||c<1)return E('#VALUE!');if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return E('#REF!');return get(q.c1+c-1,q.r1+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)return E('#VALUE!');const v=ev(a[0]);if(X(v))return v;if(v===null)return E('#N/A');const q=rc(a[1]);if(!q)return E('#VALUE!');let t=1;if(a.length===3){const z=wh(toN(ev(a[2])));if(X(z))return z;t=Math.sign(z)}if(q.r1!==q.r2&&q.c1!==q.c2)return E('#N/A');const k=look(v,cells(q),t);return k<0?E('#N/A'):k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cells(q):[ev(x)]){const t=toT(v);if(X(t))return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(a.length!==1)return E('#VALUE!');const t=toT(ev(a[0]));return X(t)?t:t.length},
DATE:a=>{if(a.length!==3)return E('#VALUE!');const p=[];for(const x of a){const v=wh(toN(ev(x)));if(X(v))return v;p.push(v)}const[y,m,d]=p;if(y<1900||y>9999)return E('#NUM!');const s=Math.round((Date.UTC(y,m-1,d)-EP)/864e5);return s<61||s>2958465?E('#NUM!'):s},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function side(a,l){if(a.length<1||a.length>2)return E('#VALUE!');const t=toT(ev(a[0]));if(X(t))return t;const n=a.length===2?wh(toN(ev(a[1]))):1;if(X(n))return n;if(n<0)return E('#VALUE!');return l?t.slice(0,n):n?t.slice(-n):''}
function part(a,k){if(a.length!==1)return E('#VALUE!');let n=toN(ev(a[0]));if(X(n))return n;n=T(n);if(n<61||n>2958465)return E('#NUM!');const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function ev(n){const k=n[0];if(k==='l')return n[1];if(k==='r')return get(n[1],n[2]);if(k==='g')return E('#VALUE!');if(k==='n')return E('#NAME?');
if(k==='u'){const v=ev(n[2]);if(n[1]==='+')return v;const x=toN(v);return X(x)?x:x===0?0:-x}
if(k==='p'){const x=toN(ev(n[1]));return X(x)?x:x/100}
if(k==='f'){const f=F[n[1]];return f?f(n[2]):E('#NAME?')}
const a=ev(n[2]),b=ev(n[3]),o=n[1];
if(o==='&'){const s=toT(a);if(X(s))return s;const t=toT(b);return X(t)?t:s+t}
if(o==='='||o==='<>'||o==='<'||o==='>'||o==='<='||o==='>='){if(X(a))return a;if(X(b))return b;const d=ord(a,b);return o==='='?d===0:o==='<>'?d!==0:o==='<'?d<0:o==='>'?d>0:o==='<='?d<=0:d>=0}
const x=toN(a);if(X(x))return x;const y=toN(b);if(X(y))return y;
if(o==='+')return fin(x+y);if(o==='-')return fin(x-y);if(o==='*')return fin(x*y);if(o==='/')return y===0?E('#DIV/0!'):fin(x/y);
if(x===0&&y===0)return E('#NUM!');if(x===0&&y<0)return E('#DIV/0!');const p=x**y;return p!==p?E('#NUM!'):fin(p)}
const fmt=v=>X(v)?v.e:U(v)?(v?'TRUE':'FALSE'):Y(v)?JSON.stringify(v):String(v===0?0:v);
for(const id of readdirSync(I).sort()){const S=wb(readFileSync(I+'/'+id+'/workbook.txt','utf8'));const out=[];for(const x of S.values())if(x.a)out.push(`${x.ref}\t${fmt(get(x.c,x.r))}\n`);mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',out.join(''))}
