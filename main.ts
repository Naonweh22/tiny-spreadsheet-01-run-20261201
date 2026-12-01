import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const G=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const a=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const e=c=>new String(c),E=v=>v instanceof String,Th=v=>{throw v};
const V=e('#VALUE!'),_D=e('#DIV/0!'),_R=e('#REF!'),_N=e('#NUM!'),_A=e('#N/A'),_M=e('#NAME?');
let m,u;
function P(s){
 const t=[];let q;G.lastIndex=0;
 while(q=G.exec(s))t.push(q);
 let i=0;const o=v=>t[i]?.[5]===v;
 const b=(n,x)=>()=>{let z=n();while(x.includes(t[i]?.[5]))z=['b',t[i++][5],z,n()];return z};
 const r=()=>{const z=t[i++];
  if(z[1])return['l',+z[1]];
  if(z[2])return['l',z[2].slice(1,-1).replaceAll('""','"')];
  if(z[3]){const s=z[3].replaceAll('$','').split(':'),p=a(s[0]),w=s[1]?a(s[1]):p;return['g',Math.min(p[0],w[0]),Math.min(p[1],w[1]),Math.max(p[0],w[0]),Math.max(p[1],w[1])]}
  if(z[4]){const w=z[4].toUpperCase();if(!o('('))return['l',w==='TRUE'?true:w==='FALSE'?false:_M];const A=[];for(i++;!o(')');o(',')&&i++)A.push(c());i++;return['f',w,A]}
  const w=c();i++;return w};
 const n=()=>{let x=o('-')?(i++,['b','-',['l',0],n()]):o('+')?(i++,n()):r();for(;o('%');i++)x=['b','/',x,['l',100]];return x};
 const c=b(b(b(b(b(n,'^'),'*/'),'+-'),'&'),'=<>><=>=');
 return c();
}
function wb(x){
 const C={},Q=[];
 for(const l of x.split('\n')){
  if(!l)continue;
  const[k,s]=l.split('\t'),[c,r]=a(k),y={c,r,k};
  if(s[0]==='='){y.f=P(s.slice(1));Q.push(y)}
  else y.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
  C[r*32+c]=y;
 }
 const g=(c,r)=>{const x=C[r*32+c];if(!x||!x.f)return x?x.v:null;if(x.b)return e('#CIRC!');if(x.v==null){x.b=1;const v=ev(x.f);x.b=0;x.v=v==null?0:v}return x.v};
 const T=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
 const N=v=>typeof v==='number'?v:v==null?0:E(v)?v:typeof v==='boolean'?+v:(m=T.exec(v))?m[2]?+m[1]/100:+m[1]:V;
 const S=v=>typeof v==='string'?v:v==null?'':E(v)?Th(v):typeof v==='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
 const B=v=>typeof v==='boolean'?v:E(v)?Th(v):v==null?false:typeof v==='number'?v!==0:(u=v.toUpperCase())==='TRUE'||u==='FALSE'?u==='TRUE':Th(V);
 const J=z=>isFinite(z)?z:_N;
 const K=v=>typeof v==='number'?0:typeof v==='string'?1:2;
 const D=v=>typeof v==='number'?0:typeof v==='string'?'':false;
 const O=(x,y)=>{if(x==null)x=D(y);if(y==null)y=D(x);const p=K(x)-K(y);if(p)return Math.sign(p);if(typeof x==='string')x=x.toLowerCase(),y=y.toLowerCase();return x<y?-1:x>y?1:0};
 const H=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||E(x)||K(x)!==K(v))continue;const o=O(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
 const R=n=>n[0]==='g'?n:null;
 const A=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(g(c,r));return o};
 const U=z=>{const o=[];for(const n of z){const q=R(n);if(q){for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)if(C[r*32+c]?.b)return e('#CIRC!');for(const v of A(q)){if(E(v))return v;typeof v==='number'&&o.push(v)}}else{const v=N(ev(n));if(E(v))return v;o.push(v)}}return o};
 const Z=n=>{const v=N(ev(n));if(E(v))throw v;return Math.trunc(v)};
 const Ay=(z,a,b)=>z.length<a||z.length>b;
 const Sd=(z,l)=>{if(Ay(z,1,2))return V;const t=S(ev(z[0]));const n=z.length===2?Z(z[1]):1;if(n<0)return V;return l?t.slice(0,n):t.slice(-n||1/0)};
 const j=(z,k)=>{if(Ay(z,1,1))return V;const n=Z(z[0]);if(n<61||n>2958465)return _N;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
 const Gg=(z,f)=>{const x=U(z);return E(x)?x:f(x)};
 const X={
  SUM:z=>Gg(z,x=>J(x.reduce((p,q)=>p+q,0))),
  AVERAGE:z=>Gg(z,x=>x.length?J(x.reduce((p,q)=>p+q,0)/x.length):_D),
  MIN:z=>Gg(z,x=>x.length?x.reduce((p,q)=>p<q?p:q):0),
  MAX:z=>Gg(z,x=>x.length?x.reduce((p,q)=>p>q?p:q):0),
  COUNT:z=>{let n=0;for(const x of z){const q=R(x);if(q){for(const v of A(q))typeof v==='number'&&n++;continue}const v=ev(x);if(typeof v==='number'||typeof v==='boolean')n++;else if(typeof v==='string'&&!E(N(v)))n++}return n},
  IF:z=>{if(Ay(z,2,3))return V;const c=B(ev(z[0]));return c?ev(z[1]):z.length===3?ev(z[2]):false},
  VLOOKUP:z=>{if(Ay(z,3,4))return V;const v=ev(z[0]);if(E(v))return v;if(v===null)return _A;const q=R(z[1]);if(!q)return V;const c=Z(z[2]);const p=z.length===4?B(ev(z[3])):true;if(c<1)return V;if(c>q[3]-q[1]+1)return _R;const k=H(v,A(['g',q[1],q[2],q[1],q[4]]),p?1:0);return k<0?_A:g(q[1]+c-1,q[2]+k)},
  INDEX:z=>{if(Ay(z,2,3))return V;const q=R(z[0]);if(!q)return V;let r=Z(z[1]);let c=1;if(z.length===3)c=Z(z[2]);else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return _R;return g(q[1]+c-1,q[2]+r-1)},
  MATCH:z=>{if(Ay(z,2,3))return V;const v=ev(z[0]);if(E(v))return v;if(v===null)return _A;const q=R(z[1]);if(!q)return V;let t=z.length===3?Math.sign(Z(z[2])):1;if(q[2]!==q[4]&&q[1]!==q[3])return _A;const k=H(v,A(q),t);return k<0?_A:k+1},
  CONCAT:z=>{let s='';for(const n of z){const q=R(n);for(const v of q?A(q):[ev(n)])s+=S(v)}return s},
  LEFT:z=>Sd(z,1),
  RIGHT:z=>Sd(z,0),
  LEN:z=>{if(Ay(z,1,1))return V;return S(ev(z[0])).length},
  DATE:z=>{if(Ay(z,3,3))return V;const p=z.map(Z);if(p[0]<1900||p[0]>9999)return _N;const mo=p[0]*12+p[1]-1,yy=Math.floor(mo/12),s=Date.UTC(yy,mo-yy*12,1)/864e5+25568+p[2];return!isFinite(s)||s<61|s>2958465?_N:s},
  YEAR:z=>j(z,0),
  MONTH:z=>j(z,1),
  DAY:z=>j(z,2),
 };
 function ev(n){try{
  const k=n[0];
  if(k==='l')return n[1];
  if(k==='g')return n[1]===n[3]&&n[2]===n[4]?g(n[1],n[2]):V;
  if(k==='f')return X[n[1]]?X[n[1]](n[2]):_M;
  const o=n[1],x=ev(n[2]),y=ev(n[3]);
  if(o==='&')return S(x)+S(y);
  if(!'+-*/^'.includes(o)){if(E(x))return x;if(E(y))return y;const r=O(x,y);return o==='='?r===0:o==='<>'?r!==0:o==='<'?r<0:o==='>'?r>0:o==='<='?r<=0:r>=0}
  const p=N(x);if(E(p))return p;const q=N(y);if(E(q))return q;
  if(o==='^'){if(!p)return q?q<0?_D:0:_N;const w=Math.pow(p,q);return Number.isNaN(w)?_N:J(w)}
  return o==='/'&&q===0?_D:J(o==='+'?p+q:o==='-'?p-q:o==='*'?p*q:p/q);
 }catch(v){return v}}
 const fm=v=>E(v)?v+'':typeof v==='boolean'?v?'TRUE':'FALSE':typeof v==='string'?JSON.stringify(v):''+v;
 return Q.map(f=>f.k+'\t'+fm(g(f.c,f.r))+'\n').join('');
}
for(const id of fs.readdirSync(I)){const d=O+'/'+id;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
