import{readdirSync as a,readFileSync as b,writeFileSync as c,mkdirSync as d}from'node:fs';
const P=process.env,I=P.MAKEFUN_INPUT_DIR??'/input',O=P.MAKEFUN_OUTPUT_DIR??'/output';
const[V0,D0,N0,A0,R0,C0,M0]=['#VALUE!','#DIV/0!','#NUM!','#N/A','#REF!','#CIRC!','#NAME?'].map(e=>({e}));
const e=v=>v&&v.e,isN=v=>v===+v,isS=v=>''+v===v,isB=v=>v===!0||v===!1;
const R=/(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?!\w|[.(])|([A-Za-z_][A-Za-z0-9_.]*)|([<>=]{1,2}|[-+*/^&%(),])/g;
const cv=s=>[s.charCodeAt()&31,+s.slice(1)];
function ps(s){let t=[...s.matchAll(R)],i=0;const op=v=>t[i]?.[5]==v,L=o=>+'0111233445'['=<>&+-*/^'.indexOf(o[0])+1],cl=()=>{if(!op(')'))throw 0;i++},un=()=>{let x=op('-')||op('+')?[4,t[i++][5],un()]:pr();while(op('%')){i++;x=[5,x]}return x},ex=p=>{let a=un();while(t[i]&&L(t[i][5])>=p){let o=t[i++][5];a=[7,o,a,ex(L(o)+1)]}return a},pr=()=>{let x=t[i++];if(!x)throw 0;if(x[1]!=null)return[0,+x[1]];if(x[2]!=null)return[0,x[2].slice(1,-1).replace(/""/g,'"')];if(x[3]!=null){let p=x[3].replaceAll('$','').split(':'),z=cv(p[0]),y=cv(p[1]||p[0]);return[2,Math.min(z[0],y[0]),Math.min(z[1],y[1]),Math.max(z[0],y[0]),Math.max(z[1],y[1])]}if(x[4]!=null){let w=x[4].toUpperCase();if(op('(')){i++;let A=[];if(!op(')')){A.push(ex(1));while(op(',')){i++;A.push(ex(1))}}cl();return[6,w,A]}if(w=='TRUE'||w=='FALSE')return[0,w[0]=='T'];return[3,w]}if(x[5]=='('){let a=ex(1);cl();return a}throw 0};let a=ex(1);if(t[i])throw 0;return a}
let M,CI;
function wb(t){let m=new Map();for(let L of t.split('\n')){if(!L)continue;let q=L.indexOf('\t'),f=L.slice(q+1),c=L.charCodeAt()&31,r=+L.slice(1,q),F=f[0]=='=';m.set(r*32+c,[c,r,L.slice(0,q),F,F?ps(f.slice(1)):null,F?NaN:f[0]=="'"?f.slice(1):{TRUE:!0,FALSE:!1}[f]??(/^-?\d+(\.\d+)?$/.test(f)?+f:f)])}return m}
function nm(n,m,o){if(!Array.isArray(n))return;if(n[0]==2){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++){let g=m.get(r*32+c);g&&g[3]&&o.add(g)}}else for(let x of n)nm(x,m,o)}
function circ(m){let ci=new Set(),dn=new Set(),sk=[],on=new Set();const vs=x=>{on.add(x);sk.push(x);let o=new Set();nm(x[4],m,o);for(let w of o){if(on.has(w)){for(let j=sk.indexOf(w);j<sk.length;j++)ci.add(sk[j])}else if(!dn.has(w))vs(w)}sk.pop();on.delete(x);dn.add(x)};for(let x of m.values())if(x[3]&&!dn.has(x))vs(x);return ci}
const vl=(c,r)=>{let x=M.get(r*32+c);if(!x)return null;if(!x[3])return x[5];if(CI.has(x))return C0;if(x[5]!==x[5]){x[5]=ev(x[4]);if(x[5]==null)x[5]=0}return x[5]};
const tn=v=>{if(isN(v))return v;if(v==null)return 0;if(e(v))return v;if(isB(v))return+v;let m=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);if(!m)return V0;return m[4]?+m[1]/100:+m[1]};
const tx=v=>isS(v)?v:v==null?'':e(v)?v:isB(v)?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const tb=v=>{if(isB(v)||e(v))return v;if(v==null)return!1;if(isN(v))return v!==0;let u=v.toUpperCase();return u=='TRUE'?!0:u=='FALSE'?!1:V0};
const rk=v=>isN(v)?0:isS(v)?1:2;
const od=(a,b)=>{if(a==null)a=isB(b)?!1:isS(b)?'':0;if(b==null)b=isB(a)?!1:isS(a)?'':0;let x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const fn=x=>isFinite(x)?x:N0;
const rc=n=>n[0]==2?n:null;
const cs=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(vl(c,r));return o};
const ns=A=>{let o=[];for(let a of A){let q=rc(a),vs=q?cs(q):[ev(a)];for(let v of vs){if(e(v)&&q)return v;let n=q?v:tn(v);if(e(n))return n;if(isN(n))o.push(n)}}return o};
const lk=(v,L,t)=>{let f=-1;for(let k=0;k<L.length;k++){let x=L[k];if(x==null||e(x)||rk(x)!=rk(v))continue;let o=od(x,v);if(!t){if(!o)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const ia=a=>{let x=tn(ev(a));return e(x)?x:Math.trunc(x)},ar=(A,a,b)=>A.length<a||A.length>b?V0:0;
function sd(A,L){let q=ar(A,1,2);if(q)return q;let t=tx(ev(A[0]));if(e(t))return t;let n=A[1]?ia(A[1]):1;if(e(n))return n;return n<0?V0:L?t.slice(0,n):n==0?'':t.slice(-n)}
function pt(A,k){let q=ar(A,1,1);if(q)return q;let n=tn(ev(A[0]));if(e(n))return n;n-=n%1;return n>=61&&n<=2958465?+new Date(864e5*(n-25569)).toISOString().slice(0,10).split('-')[k]:N0}
const ag=A=>{let x=ns(A);if(x.e)return x;let s=0,n=0,mn=1/0,mx=-mn;for(let v of x){s+=v;n++;if(v<mn)mn=v;if(v>mx)mx=v}return[s,n,mn,mx]};
const g2=(A,a,b,f)=>{let q=ar(A,a,b);if(q)return q;let v=ev(A[0]);if(e(v))return v;if(v===null)return A0;let t=rc(A[1]);if(!t)return V0;return f(v,t)};
const h=(A,f)=>{let y=ag(A);return y.e?y:f(y)};
const F={
SUM:A=>h(A,y=>fn(y[0])),
AVERAGE:A=>h(A,y=>y[1]?fn(y[0]/y[1]):D0),
MIN:A=>h(A,y=>y[1]?y[2]:0),
MAX:A=>h(A,y=>y[1]?y[3]:0),
COUNT:A=>{let n=0;for(let a of A){let q=rc(a);for(let v of q?cs(q):[ev(a)]){if(isN(v))n++;else if(!q&&(isB(v)||isS(v)&&!e(tn(v))))n++}}return n},
IF:A=>{let q=ar(A,2,3);if(q)return q;let c=tb(ev(A[0]));if(e(c))return c;return c?ev(A[1]):A.length==3?ev(A[2]):!1},
VLOOKUP:A=>g2(A,3,4,(v,t)=>{let c=ia(A[2]);if(e(c))return c;let p=A[3]?tb(ev(A[3])):!0;if(e(p))return p;if(c<1)return V0;if(c>t[3]-t[1]+1)return R0;let k=lk(v,cs([2,t[1],t[2],t[1],t[4]]),p?1:0);if(k<0)return A0;return vl(t[1]+c-1,t[2]+k)}),
INDEX:A=>{let q=ar(A,2,3);if(q)return q;let t=rc(A[0]);if(!t)return V0;let r=ia(A[1]);if(e(r))return r;let c=A[2]?ia(A[2]):1;if(e(c))return c;if(!A[2]&&t[2]==t[4]&&t[3]>t[1]){c=r;r=1}if(r<1||c<1)return V0;if(r>t[4]-t[2]+1||c>t[3]-t[1]+1)return R0;return vl(t[1]+c-1,t[2]+r-1)},
MATCH:A=>g2(A,2,3,(v,t)=>{let y=A[2]?ia(A[2]):1;if(e(y))return y;y=Math.sign(y);if(t[2]!=t[4]&&t[1]!=t[3])return A0;let k=lk(v,cs(t),y);return k<0?A0:k+1}),
CONCAT:A=>{let s='';for(let a of A){let q=rc(a);for(let v of q?cs(q):[ev(a)]){let t=tx(v);if(e(t))return t;s+=t}}return s},
LEFT:A=>sd(A,1),RIGHT:A=>sd(A,0),
LEN:A=>{let q=ar(A,1,1);if(q)return q;let t=tx(ev(A[0]));return e(t)?t:t.length},
DATE:A=>{let q=ar(A,3,3);if(q)return q;let p=A.map(ia);for(let x of p)if(e(x))return x;let[y,m,d]=p,s;if(y<1900||y>9999)return N0;return(s=Date.UTC(y,m-1,d)/864e5+25569)>=61&&s<=2958465?s:N0},
YEAR:A=>pt(A,0),MONTH:A=>pt(A,1),DAY:A=>pt(A,2)};
function ev(n){switch(n[0]){case 0:return n[1];case 2:return n[1]==n[3]&&n[2]==n[4]?vl(n[1],n[2]):V0;case 3:return M0;case 4:{let x=tn(ev(n[2]));return e(x)?x:n[1]=='+'?x:-x||0}case 5:{let x=tn(ev(n[1]));return e(x)?x:x/100}case 6:return(F[n[1]]||(()=>M0))(n[2]);case 7:{let o=n[1],a=ev(n[2]),b=ev(n[3]);if(o=='&'){let s=tx(a),t=tx(b);return e(s)?s:e(t)?t:s+t}if('<=>'.includes(o[0])){if(e(a))return a;if(e(b))return b;return eval('od(a,b)'+(o=='='?'==':o=='<>'?'!=':o)+'0')}let x=tn(a);if(e(x))return x;let y=tn(b);if(e(y))return y;if(o=='/')return y==0?D0:fn(x/y);if(o=='^'){let p=x**y;return p!=p?N0:x==0&&y==0?N0:x==0&&y<0?D0:fn(p)}return fn(eval('x'+o+'y'))}}}
const fv=v=>e(v)?v.e:isB(v)?(v?'TRUE':'FALSE'):isS(v)?JSON.stringify(v):''+v;
for(let id of a(I)){M=wb(b(I+'/'+id+'/workbook.txt','utf8'));CI=circ(M);let o=[];for(let x of M.values())if(x[3])o.push(x[2]+'\t'+fv(vl(x[0],x[1]))+'\n');d(O+'/'+id,{recursive:!0});c(O+'/'+id+'/values.txt',o.join(''))}
