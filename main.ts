import*as f from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),X=v=>v&&v.e,N=v=>typeof v==='number',Y=v=>typeof v==='string',U=v=>typeof v==='boolean';
const V='#VALUE!',D='#DIV/0!',J='#NUM!',A='#N/A',R='#REF!',Z='#NAME?';
const K=(c,r)=>r<<5|c,at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const TOK=/\s*(?:([\d.]+)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
function P(s){const t=[...s.matchAll(TOK)];let i=0;const o=v=>t[i]?.[5]===v;
const bin=(n,a)=>()=>{let x=n();while(t[i]&&a.includes(t[i][5]))x=['b',t[i++][5],x,n()];return x};
const prim=()=>{const g=t[i++];if(g[1])return['l',+g[1]];if(g[2])return['l',g[2].slice(1,-1).replace(/""/g,'"')];
if(g[3]){const[p,q=p]=g[3].replace(/\$/g,'').split(':').map(at);return['g',[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]]}
if(g[4]){const w=g[4].toUpperCase(),a=[];if(!o('('))return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['n',w];for(i++;!o(')');o(',')&&i++)a.push(cmp());i++;return['f',w,a]}
const e=cmp();return i++,e};
const un=()=>(o('-')||o('+')?['u',t[i++][5],un()]:prim());
const pc=()=>{let a=un();for(;o('%');i++)a=['p',a];return a};
const cmp=bin(bin(bin(bin(bin(pc,'^'),'*/'),'+-'),'&'),'=<> < > <= >=');
return cmp()}
const EP=-2209161600000;let M,circ=new Set();
function wb(text){M=new Map();for(const l of text.split('\n')){if(!l)continue;const[ref,s]=l.split('\t'),[c,r]=at(ref),x={c,r,ref};
if(s[0]==='=')x.a=P(s.slice(1));else x.v=s[0]==="'"?s.slice(1):s==='TRUE'||s==='FALSE'?s==='TRUE':/^-?\d+\.?\d*$/.test(s)?+s:s;M.set(K(c,r),x)}{const walk=(n,o)=>{if(!n)return;const k=n[0];if(k==='g'){const q=n[1];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){const y=M.get(K(c,r));y&&y.a&&o.push(y)}}else if(k==='f')for(const a of n[2])walk(a,o);else walk(n[2],o),walk(n[3],o);};for(const x of M.values())if(x.a){x.d=[];walk(x.a,x.d)}for(const x of M.values())if(x.a){const s=new Set(),q=[...x.d];while(q.length){const y=q.pop();if(y===x){circ.add(x);break}if(s.has(y))continue;s.add(y);q.push(...y.d)}}}return M}
const fin=v=>isFinite(v)?v:E(J);
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toN=v=>N(v)?v:v===null?0:X(v)?v:U(v)?(v?1:0):(m=>m?+m[1]/(m[2]?100:1):E(V))(NT.exec(v));
const toT=v=>Y(v)?v:v===null?'':X(v)?v:U(v)?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const toB=v=>U(v)?v:X(v)?v:v===null?false:N(v)?v!==0:(u=>u==='TRUE'||u==='FALSE'?u==='TRUE':E(V))(v.toUpperCase());
const rk=v=>N(v)?0:Y(v)?1:2;
const ord=(a,b)=>{if(a===null)a=b===null?0:N(b)?0:Y(b)?'':false;if(b===null)b=N(a)?0:Y(a)?'':false;const ra=rk(a),rb=rk(b);return ra!==rb?ra-rb:ra===1?(a=a.toLowerCase(),b=b.toLowerCase(),a<b?-1:a>b?1:0):a-b};
const get=(c,r)=>{const x=M.get(K(c,r));if(!x)return null;if(!x.a)return x.v;if(circ.has(x))return E('#CIRC!');if(x.v===undefined)x.v=ev(x.a)??0;return x.v};
const rc=n=>n[0]==='g'?n[1]:null;
const cells=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o};
const nums=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of cells(q)){T2(v);N(v)&&o.push(v)}}else{const v=T2(toN(ev(n)));o.push(v)}}return o};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||X(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(!t){if(!o)return k}else if(t*o<=0)f=k;else break}return f};
const T2=v=>{if(X(v))throw v;return v};
const it=x=>Math.trunc(T2(toN(ev(x))));
const sm=x=>x.reduce((s,y)=>s+y,0);
const ag=(a,g)=>g(T2(nums(a)));
const B=(a,x,y)=>a.length<x||a.length>y;
const F={SUM:a=>ag(a,x=>fin(sm(x))),AVERAGE:a=>ag(a,x=>x.length?fin(sm(x)/x.length):E(D)),MIN:a=>ag(a,x=>x.length?Math.min(...x):0),MAX:a=>ag(a,x=>x.length?Math.max(...x):0),COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cells(q))N(v)&&n++;continue}const v=ev(x);if(N(v)||U(v)||(Y(v)&&!X(toN(v))))n++}return n},IF:a=>{if(B(a,2,3))return E(V);const c=T2(toB(ev(a[0])));return c?ev(a[1]):a.length===3?ev(a[2]):false},VLOOKUP:a=>{if(B(a,3,4))return E(V);const v=T2(ev(a[0]));if(v===null)return E(A);const q=rc(a[1]);if(!q)return E(V);const c=it(a[2]);const p=a.length===4?T2(toB(ev(a[3]))):true;if(c<1)return E(V);if(c>q[2]-q[0]+1)return E(R);const k=(q[2]=q[0],look(v,cells(q),p?1:0));return k<0?E(A):get(q[0]+c-1,q[1]+k)},INDEX:a=>{if(B(a,2,3))return E(V);const q=rc(a[0]);if(!q)return E(V);let r=it(a[1]);let c=1;if(a.length===3){c=it(a[2])}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return E(V);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E(R);return get(q[0]+c-1,q[1]+r-1)},MATCH:a=>{if(B(a,2,3))return E(V);const v=T2(ev(a[0]));if(v===null)return E(A);const q=rc(a[1]);if(!q)return E(V);let t=1;if(a.length===3){const z=it(a[2]);t=Math.sign(z)}if(q[1]!==q[3]&&q[0]!==q[2])return E(A);const k=look(v,cells(q),t);return k<0?E(A):k+1},CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cells(q):[ev(x)]){const t=T2(toT(v));s+=t}}return s},LEFT:a=>side(a,1),RIGHT:a=>side(a,0),LEN:a=>{if(B(a,1,1))return E(V);return T2(toT(ev(a[0]))).length},DATE:a=>{if(B(a,3,3))return E(V);const p=a.map(it);const[y,m,d]=p;if(y<1900||y>9999)return E(J);const s=Math.round((Date.UTC(y,m-1,d)-EP)/864e5);return s<61||s>2958465?E(J):s},YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function side(a,l){if(B(a,1,2))return E(V);const t=T2(toT(ev(a[0])));const n=a.length===2?it(a[1]):1;if(n<0)return E(V);return l?t.slice(0,n):n?t.slice(-n):''}
function part(a,k){if(B(a,1,1))return E(V);let n=it(a[0]);if(n<61||n>2958465)return E(J);const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function ev(n){try{const k=n[0];if(k==='l')return n[1];if(k==='g'){const q=n[1];return q[0]===q[2]&&q[1]===q[3]?get(q[0],q[1]):E(V)}if(k==='n')return E(Z);
if(k==='u'){const v=T2(ev(n[2]));if(n[1]==='+')return v;return -T2(toN(v))}
if(k==='p')return T2(toN(ev(n[1])))/100;
if(k==='f'){const f=F[n[1]];return f?f(n[2]):E(Z)}
const a=T2(ev(n[2])),b=T2(ev(n[3])),o=n[1];
if(o==='&')return toT(a)+toT(b);
if(o[1]||o==='='||o==='<'||o==='>'){const d=ord(a,b);return{'=':d===0,'<>':d!==0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o]}
const x=T2(toN(a)),y=T2(toN(b));
if(o==='+')return fin(x+y);if(o==='-')return fin(x-y);if(o==='*')return fin(x*y);if(o==='/')return y===0?E(D):fin(x/y);
if(x===0)return y===0?E(J):y<0?E(D):0;const p=x**y;return p!==p?E(J):fin(p)}catch(e){return e}}
const fmt=v=>X(v)?v.e:U(v)?(v?'TRUE':'FALSE'):Y(v)?JSON.stringify(v):String(v);
for(const id of f.readdirSync(I).sort()){const p='/'+id,S=wb(f.readFileSync(I+p+'/workbook.txt','utf8'));let out='';for(const x of S.values())if(x.a)out+=x.ref+'\t'+fmt(get(x.c,x.r))+'\n';f.mkdirSync(O+p,{recursive:true});f.writeFileSync(O+p+'/values.txt',out)}
