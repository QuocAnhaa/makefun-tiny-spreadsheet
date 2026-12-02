import f from "fs";
const{MAKEFUN_INPUT_DIR:I="/input",MAKEFUN_OUTPUT_DIR:O="/output"}=process.env;
const V="#VALUE!",H="#N/A",K="#REF!",D="#DIV/0!",U="#NUM!",Z="#NAME?";
const th=e=>{throw e};
const B=-22091616e5;
let C={},F=[];
function tk(s){let t=[],R=/"((?:[^"]|"")*)"|\$?([A-Z])\$?(\d+)|([A-Z]+)|(\d*\.?\d+)|(<=|>=|<>|[^A-Z0-9". $])/gi;for(let m of s.matchAll(R)){let g=0;while(m[++g]==null);let v=m[g];v={1:v.replace(/""/g,'"'),2:v.toUpperCase()+m[3],4:v.toUpperCase(),5:+v}[g]??v;t.push([g,v])}return[...t,[0]]}
const BL={"=":1,"<>":1,"<":1,">":1,"<=":1,">=":1,"&":2,"+":3,"-":3,"*":4,"/":4,"^":5};
function ps(s){
  let t=tk(s),p=0;
  function ex(b){
    let l;
    if(t[p][0]===6&&"-+".includes(t[p][1])){p++;l=[6,t[p-1][1],ex(6)]}else{
      let q=t[p++];
      if(q[0]%4===1)l=q;
      else if(q[0]===4){
        if(q[1]==="TRUE"||q[1]==="FALSE")l=[2,q[1]==="TRUE"];
        else if(t[p][1]==="("){
          p++;let a=[];
          for(;t[p][1]!==")";a.push(ex(1)))if(a.length)p++;
          p++;l=[8,q[1],a];
        }else l=[3,q[1]];
      }
      else if(q[0]===2){
        let u=q[1];
        if(t[p][1]===":"){p++;u=t[p++][1]}
        l=rg(q[1],u);
      }
      else if(q[1]==="("){l=ex(1);p++}
      else th(V);
    }
    while(t[p][1]==="%"){p++;l=[6,"%",l]}
    while(BL[t[p][1]]>=b){let o=t[p++][1];l=[7,o,l,ex(BL[o]+1)]}
    return l;
  }
  return ex(1);
}
const sc=n=>String.fromCharCode(65+n);
const pv=s=>[s.charCodeAt(0)-65,+s.slice(1)];
function rg(a,b){let[a1,a2]=pv(a),[b1,b2]=pv(b),[c0,c1]=a1<b1?[a1,b1]:[b1,a1],[r0,r1]=a2<b2?[a2,b2]:[b2,a2],k=[];for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)k.push(sc(c)+r);return[4,k,c0,r0,c1-c0+1,r1-r0+1]}
function gc(r){
  let c=C[r];
  if(!c||!c.a)return c?c.l:null;
  if(c.cy)th("#CIRC!");
  if("v"in c)return c.v;
  if("e"in c)th(c.e);
  try{return c.v=ev(c.a)}catch(e){c.e=e;th(e)}
}
const X=[n=>n[1],n=>n[1],()=>th(Z),n=>{if(n[1].length!==1)th(V);return gc(n[1][0])},n=>n[1],n=>{let v=ev(n[2]);if(n[1]==="+")return v;let x=tn(v);return n[1]==="%"?x/100:-x},n=>eb(n[1],n[2],n[3]),n=>{let nm=n[1];if(["SUM","AVERAGE","MIN","MAX"].includes(nm))return ag(n[2],nm);if(nm==="DATE")return dt(n[2]);if(["YEAR","MONTH","DAY"].includes(nm))return yd(n[2],nm);let f=J[nm];if(!f)th(Z);return f(n[2])}];
function ev(n){return X[n[0]-1](n)}
function eb(o,l,r){
  let a=ev(l),b=ev(r);
  if(o==="&")return tt(a)+tt(b);
  if(BL[o]===1){let c=cp(a,b);return{"=":c===0,"<>":c!==0,"<":c<0,">":c>0,"<=":c<=0,">=":c>=0}[o]}
  let x=tn(a),y=tn(b);
  if("+-*".includes(o))return nz(o==="+"?x+y:o==="-"?x-y:x*y);
  if(o==="/"){if(!y)th(D);return nz(x/y)}
  if(!x&&y<=0)th(y?D:U);
  let z=x**y;
  if(z!=z)th(U);
  return nz(z);
}
function tn(v){
  if(v===null)return 0;
  if(ty(v)===0)return v;
  if(ty(v)===2)return v?1:0;
  let s=v.trim(),p=s.endsWith("%");
  if(p)s=s.slice(0,-1);
  if(s&&s==+s)return p?+s/100:+s;
  th(V);
}
function tt(v){
  return v===null?"":ty(v)===0?+v.toPrecision(15)+"":ty(v)===1?v:v&&"TRUE"||"FALSE";
}
function tb(v){
  return ty(v)===0?v!==0:ty(v)===2?v:v===null?false:{"true":1,"false":0}[v.toLowerCase()]??th(V);
}
function nz(x){if(!isFinite(x))th(U);return x||0}
const ty=v=>typeof v==="number"?0:typeof v==="string"?1:2;
function cp(a,b){
  a??=[0,"",false][ty(b)];
  b??=[0,"",false][ty(a)];
  let x=ty(a),y=ty(b);
  if(x!==y)return Math.sign(x-y);
  if(x===0)return Math.sign(a-b);
  if(x===1){let la=a.toLowerCase(),lb=b.toLowerCase();return(la>lb)-(la<lb)}
  return(a?1:0)-(b?1:0);
}
function ct(fn){try{return{v:fn()}}catch(e){return{e}}}
function wk(A,fn){
  for(let a of A){
    if(a[0]===4)a[1].forEach(r=>fn(ct(()=>gc(r)),1));
    else fn(ct(()=>ev(a)),0);
  }
}
function ag(A,kind){
  let s=0,c=0,lo=Infinity,hi=-Infinity;
  wk(A,(h,rf)=>{
    if(h.e)th(h.e);
    let x=rf?h.v:tn(h.v);
    if(rf&&ty(x)!==0)return;
    s+=x;c++;lo=Math.min(lo,x);hi=Math.max(hi,x);
  });
  if(kind==="SUM")return nz(s);
  if(!c){if(kind==="AVERAGE")th(D);return 0}
  return nz({AVERAGE:s/c,MIN:lo,MAX:hi}[kind]);
}
function cn(A){
  let n=0;
  wk(A,(h,rf)=>{
    if(h.e)return;
    if(rf){if(ty(h.v)===0)n++;return}
    try{if(h.v!==null){tn(h.v);n++}}catch(e){}
  });
  return n;
}
function cc(A){
  let s="";
  wk(A,(h)=>{if(h.e)th(h.e);s+=tt(h.v)});
  return s;
}
function lk(v,ks,t,w){
  let b=-1;
  for(let i=0;i<ks.length;i+=w||1){
    let h=ct(()=>gc(ks[i]));
    if(h.e||h.v===null||ty(h.v)!==ty(v))continue;
    let c=cp(h.v,v);
    if(!c&&!t)return i;
    if(t){if(t===1?c>0:c<0)break;b=i}
  }
  return b;
}
function lh(A){
  let v=ev(A[0]);
  if(v===null)th(H);
  if(A[1][0]!==4)th(V);
  return v;
}
function vl(A){
  ac(A,3,4);
  let v=lh(A),g=A[1],ci=gi(A,2),ap=A[3]?tb(ev(A[3])):true;
  if(ci<1||ci>g[4])th(ci<1?V:K);
  let fc=lk(v,g[1],+ap,g[4]);
  if(fc<0)th(H);
  return gc(sc(g[2]+ci-1)+(g[3]+fc/g[4]));
}
function ix(A){
  ac(A,2,3);
  if(A[0][0]!==4)th(V);
  let g=A[0],row,col;
  if(A.length===2){
    let n=gi(A,1);
    [row,col]=g[5]==1&&g[4]>1?[1,n]:[n,1];
  }else[row,col]=[gi(A,1),gi(A,2)];
  if(row<1||col<1)th(V);
  if(row>g[5]||col>g[4])th(K);
  return gc(sc(g[2]+col-1)+(g[3]+row-1));
}
function mh(A){
  ac(A,2,3);
  let v=lh(A),g=A[1],t=1;
  if(A.length===3)t=Math.sign(gi(A,2));
  if(g[5]>1&&g[4]>1)th(H);
  let i=lk(v,g[1],t);
  if(i<0)th(H);
  return i+1;
}
function lr(A,left){
  ac(A,0,2);
  let s=tt(ev(A[0])),n=A[1]?gi(A,1):1;
  if(n<0)th(V);
  return left?s.slice(0,n):n===0?"":s.slice(-n);
}
function ac(A,a,b){if(A.length<a||A.length>b)th(V)}
function gi(A,i){return tn(ev(A[i]))|0}
function ck(s){if(s<61||s>2958465)th(U);return s}
function dt(A){
  ac(A,3,3);
  let[y,m,d]=A.map((_,i)=>gi(A,i));
  if(y<1900||y>9999)th(U);
  return ck((Date.UTC(y,m-1,d)-B)/864e5);
}
function yd(A,kind){
  ac(A,1,1);
  let s=ck(gi(A,0));
  let d=new Date(B+s*864e5);
  return{YEAR:d.getUTCFullYear(),MONTH:d.getUTCMonth()+1,DAY:d.getUTCDate()}[kind];
}
const J={COUNT:cn,CONCAT:cc,IF:a=>{ac(a,2,3);return tb(ev(a[0]))?ev(a[1]):a[2]?ev(a[2]):false},VLOOKUP:vl,INDEX:ix,MATCH:mh,LEFT:a=>lr(a,1),RIGHT:a=>lr(a),LEN:a=>{ac(a,1,1);return tt(ev(a[0])).length}};
function rf(n,o){if(Array.isArray(n))n[0]===4?o.push(...n[1]):n.forEach(c=>rf(c,o))}
function cy(){
  let E={};
  for(let k of F)rf(C[k].a,E[k]=[]);
  for(let k of F){
    let s=new Set(),st=E[k].slice();
    while(st.length){
      let x=st.pop();
      if(x===k){C[k].cy=1;break}
      if(!s.has(x)){s.add(x);st.push(...E[x]||[])}
    }
  }
}
function wb(t){
  C={};F=[];
  for(let ln of t.split("\n")){
    if(!ln)continue;
    let[r,c]=ln.split("\t");
    if(c[0]==="="){C[r]={a:ps(c.slice(1))};F.push(r)}
    else if(c[0]==="'")C[r]={l:c.slice(1)};
    else C[r]={l:{"TRUE":true,"FALSE":false}[c]??(c&&c==+c?+c:c)};
  }
  cy();
}
function fm(v){return v===null?"0":ty(v)===2?(v?"TRUE":"FALSE"):ty(v)===0?v+"":JSON.stringify(v)}
for(let id of f.readdirSync(I)){
  wb(f.readFileSync(`${I}/${id}/workbook.txt`,"utf8"));
  let o=[];
  for(let k of F){let h=ct(()=>fm(gc(k)));o.push(k+"\t"+(h.e||h.v))}
  f.mkdirSync(O+"/"+id,{recursive:true});
  f.writeFileSync(O+"/"+id+"/values.txt",o.join("\n")+"\n");
}
