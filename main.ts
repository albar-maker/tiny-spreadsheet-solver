import f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E=c=>({e:c});
const V3=E('#VALUE!');
const A0=E('#N/A'),N0=E('#NUM!'),D0=E('#DIV/0!');
const e=v=>v&&typeof v=='object'&&v.e!=null;
const F=Math.floor,C=s=>[s.charCodeAt()-64,+s.slice(1)];
const X=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d*(?::\$?[A-Z]\$?[1-9]\d*)?)|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function K(s){const o=[];for(X.lastIndex=0;;){const m=X.exec(s);if(!m)break;o.push([m[1]||m[2]?0:m[3]?1:m[4]?2:3,m[1]?+m[1]:m[2]?m[2].slice(1,-1).replace(/""/g,'"'):m[3]?m[3].replaceAll('$',''):m[4]?m[4].toUpperCase():m[5]])}return o}
function P(s){const t=K(s);let i=0;const T=()=>t[i]?.[0]==3,o=v=>T()&&t[i][1]==v,x=v=>{if(!o(v))throw 0;i++},b=(n,w)=>()=>{let a=n();while(T()&&w.includes(t[i][1]))a=[5,t[i++][1],a,n()];return a},r=()=>{const u=t[i++];if(!u)throw 0;if(u[0]==0)return[0,u[1]];if(u[0]==1){const[p,q]=u[1].split(':');const a=C(p);if(!q)return[1,a[0],a[1]];const z=C(q),m=(f,k)=>f(a[k],z[k]);return[2,m(Math.min,0),m(Math.min,1),m(Math.max,0),m(Math.max,1)]}if(u[0]==2){if(o('(')){i++;const a=[];if(!o(')'))for(a.push(m());o(',');a.push(m()))i++;x(')');return[4,u[1],a]}if(/^(TRUE|FALSE)$/.test(u[1]))return[0,u[1][0]=='T'];return[3,u[1]]}const g=m();x(')');return g},n=()=>o('-')||o('+')?[6,t[i++][1],n()]:r(),p=()=>{let a=n();while(o('%')){i++;a=[7,a]}return a},m=['^','*/','+-','&','<>=<='].reduce(b,p);const a=m();if(t[i])throw 0;return a}
function N(n,S,R){const k=n[0];k==1?S.push(n):k==2?R.push(n):k==5?(N(n[2],S,R),N(n[3],S,R)):k>4&&k<8?N(n[k==7?1:2],S,R):k==4?n[2].map(a=>N(a,S,R)):0}
function W(t){
const A=new Map(),Z=[];
for(const _ of t.split('\n')){
if(!_)continue;
const[d,g]=_.split('\t'),[c,r]=C(d),x={c,r,f:d};
if(g[0]=='='){x.a=P(g.slice(1));Z.push(x)}
else x.v=g[0]==="'"?g.slice(1):{TRUE:true,FALSE:false}[g]??(/^-?\d+(\.\d+)?$/.test(g)?+g:g);
A.set(r*32+c,x)}
for(const f of Z){
const S=[],R=[];N(f.a,S,R);
const o=new Set();
for(const n of S){const g=A.get(n[2]*32+n[1]);g?.a&&o.add(g)}
for(const q of R)for(const g of Z)if(g.c>=q[1]&g.c<=q[3]&g.r>=q[2]&g.r<=q[4])o.add(g);
f.q=[...o]}
const Y=new Set();for(const f of Z){const a=new Set([f]);let q=[f];while(q.length)for(const u of q.pop().q)a.has(u)?u==f&&Y.add(f):(a.add(u),q.push(u))}
const J=x=>isFinite(x)?x:N0;
const u=(c,r)=>{const x=A.get(r*32+c);return!x?null:!x.a?x.v:Y.has(x)?E('#CIRC!'):x.v??=R(L(x.a))};
const R=v=>v===null?0:v??V3;
const n=v=>{if(typeof v!='string')return typeof v=='number'?v:v==null?0:e(v)?v:+v;const m=/^([+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?)\s*(%?)$/i.exec(v.trim());if(!m)return V3;return m[4]?+m[1]/100:+m[1]};
const s=v=>typeof v=='number'?+v.toPrecision(15)+'':typeof v=='string'?v:v===null?'':e(v)?v:v?'TRUE':'FALSE';
const B=v=>{if(typeof v!='string')return v==null?false:e(v)?v:!!v;const y=v.toUpperCase();return{TRUE:true,FALSE:false}[y]??V3};
const k=v=>({number:0,string:1})[typeof v]??2;
const D2=v=>({number:0,string:''})[typeof v]??false;
const z=(a,b)=>{a??=D2(b);b??=D2(a);const x=k(a),y=k(b);if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)};
const j=q=>q[0]==1?[q[1],q[2],q[1],q[2]]:q[0]==2?q.slice(1):null;
const w=([a,b,g,d])=>{const o=[];for(let r=b;r<=d;r++)for(let c=a;c<=g;c++)o.push(u(c,r));return o};
const H=(v,l,t)=>{if(v===null||e(v))return -1;let f=-1;for(let g=0;g<l.length;g++){const x=l[g];if(x===null||e(x)||k(x)!==k(v))continue;const o=z(x,v);if(!t){if(!o)return g}else if(t>0?o<=0:o>=0)f=g;else break}return f};
const H2=v=>{const x=n(L(v));return e(x)?x:Math.trunc(x)};
const c=(a,l,d)=>a.length>=l&a.length<=d;
const _=(f,l,d)=>a=>c(a,l,d)?f(a):V3;
const S=(a,l)=>{if(!c(a,1,2))return V3;const t=s(L(a[0]));if(e(t))return t;const v=a[1]?H2(a[1]):1;if(e(v))return v;if(v<0)return V3;return t.slice(l?0:t.length-v,l?v:undefined)};
const G=g=>_(a=>{let v=n(L(a[0]));if(e(v))return v;v=F(v);if(v<61|v>2958465)return N0;v+=693899;const A=F(v/146097),d=v%146097,o=F((d-F(d/1460)+F(d/36524)-F(d/146096))/365),y=d-(365*o+F(o/4)-F(o/100)),k=F((5*y+2)/153),m=k<10?k+3:k-9;return[o+A*400+(m<3),m,y-F((153*k+2)/5)+1][g]},1,1);
const $=g=>a=>{const o=[];for(const x of a){const q=j(x);for(const v of q?w(q):[n(L(x))]){if(e(v))return v;if(typeof v=='number')o.push(v)}}return g(o)};
const U={
SUM:$(x=>J(x.reduce((s,y)=>s+y,0))),
AVERAGE:$(x=>x.length?J(x.reduce((s,y)=>s+y,0)/x.length):D0),
MIN:$(x=>x.reduce((a,b)=>a<b?a:b,x[0]??0)),
MAX:$(x=>x.reduce((a,b)=>a>b?a:b,x[0]??0)),
COUNT:a=>{let o=0;for(const x of a){const q=j(x);for(const v of q?w(q):[L(x)])if(typeof v=='number')o++;else if(!q&&(typeof v=='boolean'||typeof v=='string'&&!e(n(v))))o++}return o},
IF:_(a=>{const x=B(L(a[0]));if(e(x))return x;return x?L(a[1]):a[2]?L(a[2]):false},2,3),
VLOOKUP:_(a=>{const v=L(a[0]);if(e(v))return v;if(v==null)return A0;const q=j(a[1]);if(!q)return V3;const o=H2(a[2]);if(e(o))return o;const d=a[3]?B(L(a[3])):true;if(e(d))return d;if(o<1)return V3;if(o>q[2]-q[0]+1)return E('#REF!');const k=H(v,w([q[0],q[1],q[0],q[3]]),d?1:0);if(k<0)return A0;return u(q[0]+o-1,q[1]+k)},3,4),
INDEX:_(a=>{const q=j(a[0]);if(!q)return V3;let o=H2(a[1]);if(e(o))return o;let d=1;if(a[2]){d=H2(a[2]);if(e(d))return d}else if(q[1]==q[3]&&q[2]>q[0]){d=o;o=1}if(o<1|d<1)return V3;if(o>q[3]-q[1]+1|d>q[2]-q[0]+1)return E('#REF!');return u(q[0]+d-1,q[1]+o-1)},2,3),
MATCH:_(a=>{const v=L(a[0]);if(e(v))return v;if(v==null)return A0;const q=j(a[1]);if(!q)return V3;let t=1;if(a[2]){t=H2(a[2]);if(e(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return A0;const k=H(v,w(q),t);return k<0?A0:k+1},2,3),
CONCAT:a=>{let d='';for(const x of a){const q=j(x);for(const v of q?w(q):[L(x)]){const t=s(v);if(e(t))return t;d+=t}}return d},
LEFT:a=>S(a,1),
RIGHT:a=>S(a,0),
LEN:_(a=>{const t=s(L(a[0]));return e(t)?t:t.length},1,1),
DATE:_(a=>{const d=a.map(H2),x=d.find(e);if(x)return x;const[y,m,g]=d;if(y<1900|y>9999)return N0;let o=y*12+m-1,q=F(o/12);o-=q*12-1;q-=o<3;const A=F(q/400),w=q%400,v=A*146097+w*365+F(w/4)-F(w/100)+F((153*(o>2?o-3:o+9)+2)/5)+g-693900;if(v<61|v>2958465)return N0;return v},3,3),
YEAR:G(0),
MONTH:G(1),
DAY:G(2)};
const L=q=>[()=>q[1],()=>u(q[1],q[2]),()=>V3,()=>E('#NAME?'),()=>U[q[1]]?U[q[1]](q[2]):E('#NAME?'),()=>b(q[1],L(q[2]),L(q[3])),()=>{const v=L(q[2]),x=n(v);return q[1]=='+'?v:e(x)?x:-x},()=>{const x=n(L(q[1]));return e(x)?x:x/100}][q[0]]();
function b(o,a,v){
if(o=='&'){const x=s(a),y=s(v);return e(x)?x:e(y)?y:x+y}
if(/[=<>]/.test(o)){if(e(a))return a;if(e(v))return v;const y=z(a,v);return y?o[0]==(y<0?'<':'>')||o=='<>':o.includes('=')}
const x=n(a),y=n(v);if(e(x))return x;if(e(y))return y;
if(o==='/')return!y?D0:J(x/y);
if(o!='^')return J(o=='+'?x+y:o=='-'?x-y:x*y);
if(!x&&y<=0)return y?D0:N0;
const p=x**y;
return p!=p?N0:J(p)}
const f=v=>e(v)?v.e:v===true?'TRUE':v===false?'FALSE':typeof v=='string'?JSON.stringify(v):v??0;
return Z.map(x=>x.f+'\t'+f(u(x.c,x.r))+'\n').join('');
}
for(const id of f.readdirSync(I)){const p=O+'/'+id;f.mkdirSync(p,{recursive:true});f.writeFileSync(p+'/values.txt',W(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
