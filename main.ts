import{mkdirSync as M,readdirSync as Q,readFileSync as H,writeFileSync as G}from'node:fs';
const V={e:'#VALUE!'},D={e:'#DIV/0!'},R={e:'#REF!'},N={e:'#NAME?'},K={e:'#N/A'},U={e:'#NUM!'},C={e:'#CIRC!'},I=v=>v&&typeof v=='object';
const TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const cl=s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)});
const CMP={'=':d=>d==0,'<>':d=>d!=0,'<':d=>d<0,'>':d=>d>0,'<=':d=>d<=0,'>=':d=>d>=0};
function tk(s){let o=[],a=0,m;for(;a<s.length;){if(!s.slice(a).trim())break;TR.lastIndex=a;m=TR.exec(s);if(!m)throw 0;a=TR.lastIndex;o.push(m[1]||m[2]?{k:'l',v:m[1]?+m[1]:m[2].slice(1,-1).replace(/""/g,'"')}:m[3]?{k:'r',v:m[3].replace(/\$/g,'')}:m[4]?{k:'w',v:m[4].toUpperCase()}:{k:'o',v:m[5]})}return o}
function pf(s){let t=tk(s),i=0,Y=[];
const is=v=>t[i]?.k=='o'&&t[i].v==v,ex=v=>{if(!is(v))throw 0;i++};
const LV=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']];
const lv=d=>{if(d>4)return pc();let a=lv(d+1);while(t[i]?.k=='o'&&LV[d].includes(t[i].v)){a={k:'b',o:t[i++].v,a,b:lv(d+1)}}return a};
const pr=()=>{let x=t[i++];if(!x)throw 0;
if(x.k=='l')return x;
if(x.k=='r'){let p=x.v.split(':'),a=cl(p[0]),b=p[1]?cl(p[1]):a,n=p[1]?{k:'g',c1:Math.min(a.c,b.c),r1:Math.min(a.r,b.r),c2:Math.max(a.c,b.c),r2:Math.max(a.r,b.r)}:{k:'r',c1:a.c,r1:a.r,c2:a.c,r2:a.r};Y.push(n);return n}
if(x.k=='w'){if(is('(')){i++;let A=[];if(!is(')')){A.push(lv(0));while(is(',')){i++;A.push(lv(0))}}ex(')');return{k:'c',n:x.v,a:A}}if(x.v=='TRUE'||x.v=='FALSE')return{k:'l',v:x.v=='TRUE'};return{k:'n',v:x.v}}
if(x.k=='o'&&x.v=='('){let e=lv(0);ex(')');return e}
throw 0};
const pc=()=>{let a;if(is('-')||is('+')){let o=t[i++].v;a={k:'u',o,a:pc()}}else a=pr();while(is('%')){i++;a={k:'p',a}}return a};
let T=lv(0);if(t[i])throw 0;T.d=Y;return T}
function mk(cells){
let at={},fs=[];
for(let x of cells){let y=x.content,f=y[0]=='=',o={...x,f,a:f?pf(y.slice(1)):null,v:f?undefined:y[0]=="'"?y.slice(1):y=='TRUE'?!0:y=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(y)?+y:y};at[x.r*32+x.c]=o;if(f)fs.push(o)}
for(let x of fs){let o=new Set();
for(let d of x.a.d)for(let g of fs)if(g.c>=d.c1&&g.c<=d.c2&&g.r>=d.r1&&g.r<=d.r2)o.add(g);
x.dp=o}
for(let x of fs){let st=[...x.dp];
for(;st.length;){let g=st.pop();if(g===x){x.ci=1;break}if(g.t!==x){g.t=x;for(let w of g.dp)st.push(w)}}}
const cv=(c,r)=>{let x=at[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.ci)return C;if(x.v===undefined){try{x.v=ev(x.a)}catch(e){if(!I(e))throw e;x.v=e}if(x.v===null)x.v=0}return x.v};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const E=Date.UTC(1899,11,30);
const tn=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(I(v))throw v;if(typeof v=='boolean')return v?1:0;let m=NR.exec(v);if(!m)throw V;return m[2]?+m[1]/100:+m[1]};
const tt=v=>{if(typeof v=='string')return v;if(v===null)return'';if(I(v))throw v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return ''+(+v.toPrecision(15))};
const tb=v=>{if(typeof v=='boolean')return v;if(I(v))throw v;if(v===null)return false;if(typeof v=='number')return v!==0;let u=v.toUpperCase();if(u=='TRUE')return!0;if(u=='FALSE')return!1;throw V};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const nz=(v,o)=>v===null?(typeof o=='number'?0:typeof o=='string'?'':false):v;
const od=(a,b)=>{a=nz(a,b);b=nz(b,a);let x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const ro=n=>n.k=='g'||n.k=='r'?n:null;
const co=q=>{let o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(cv(c,r));return o};
const fi=x=>Number.isFinite(x)?x:U;
const nb=A=>{let o=[];for(let a of A){let q=ro(a),l=q?co(q):[ev(a)];for(let v of l){if(I(v))throw v;if(q){if(typeof v=='number')o.push(v)}else o.push(tn(v))}}return o};
const lk=(v,l,t)=>{if(I(v))throw v;let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||I(x)||rk(x)!==rk(v))continue;let o=od(x,v);if(t===0){if(o===0)return k}else if(o*t<=0)f=k;else break}return f};
const W=a=>Math.trunc(tn(ev(a)));
const cc=(a,l,h)=>a.length>=l&&a.length<=h;
const sd=(A,l)=>{if(!cc(A,1,2))return V;let t=tt(ev(A[0]));let n=A.length==2?W(A[1]):1;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n)};
const pt=(A,k)=>{if(!cc(A,1,1))return V;let n=W(A[0]);if(n<61||n>2958465)return U;let d=new Date(E+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const FN={
SUM:A=>fi(nb(A).reduce((s,n)=>s+n,0)),
AVERAGE:A=>{let x=nb(A);return x.length?fi(x.reduce((s,n)=>s+n,0)/x.length):D},
MIN:A=>{let x=nb(A);return x.length?Math.min(...x):0},
MAX:A=>{let x=nb(A);return x.length?Math.max(...x):0},
COUNT:A=>{let n=0;for(let a of A){let q=ro(a);if(q){for(let v of co(q))if(typeof v=='number')n++;continue}let v=ev(a);if(I(v))continue;if(typeof v=='number')n++;else if(typeof v=='boolean'||typeof v=='string'&&NR.test(v))n++}return n},
IF:A=>{if(!cc(A,2,3))return V;let c=tb(ev(A[0]));return c?ev(A[1]):A.length==3?ev(A[2]):false},
VLOOKUP:A=>{if(!cc(A,3,4))return V;let v=ev(A[0]);if(v===null)return K;let q=ro(A[1]);if(!q)return V;let c=W(A[2]);let p=A.length==4?tb(ev(A[3])):true;if(c<1)return V;if(c>q.c2-q.c1+1)return R;let k=lk(v,co({c1:q.c1,r1:q.r1,c2:q.c1,r2:q.r2}),p?1:0);return k<0?K:cv(q.c1+c-1,q.r1+k)},
INDEX:A=>{if(!cc(A,2,3))return V;let q=ro(A[0]);if(!q)return V;let r=W(A[1]);let c=1;if(A.length==3){c=W(A[2])}else if(q.r1==q.r2&&q.c2>q.c1){c=r;r=1}if(r<1||c<1)return V;if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return R;return cv(q.c1+c-1,q.r1+r-1)},
MATCH:A=>{if(!cc(A,2,3))return V;let v=ev(A[0]);if(v===null)return K;let q=ro(A[1]);if(!q)return V;let t=A.length==3?W(A[2]):1;t=Math.sign(t);if(q.r1!=q.r2&&q.c1!=q.c2)return K;let k=lk(v,co(q),t);return k<0?K:k+1},
CONCAT:A=>{let s='';for(let a of A){let q=ro(a);for(let v of q?co(q):[ev(a)])s+=tt(v)}return s},
LEFT:A=>sd(A,1),RIGHT:A=>sd(A,0),
LEN:A=>{if(!cc(A,1,1))return V;return tt(ev(A[0])).length},
DATE:A=>{if(!cc(A,3,3))return V;let y=W(A[0]),m=W(A[1]),d=W(A[2]);if(y<1900||y>9999)return U;let s=Math.round((Date.UTC(y,m-1,d)-E)/864e5);return s<61||s>2958465?U:s},
YEAR:A=>pt(A,0),MONTH:A=>pt(A,1),DAY:A=>pt(A,2)};
function ev(n){switch(n.k){
case 'l':return n.v;case 'r':return cv(n.c1,n.r1);case 'g':return V;case 'n':return N;
case 'u':{let v=ev(n.a);return n.o=='+'?v:-tn(v)||0}
case 'p':return tn(ev(n.a))/100;case 'c':return FN[n.n]?.(n.a)??N;
case 'b':{let a=ev(n.a),b=ev(n.b),o=n.o;
if(o=='&')return tt(a)+tt(b);
let f=CMP[o];if(f){if(I(a))return a;if(I(b))return b;return f(od(a,b))}
let x=tn(a),y=tn(b);
if(o=='+'||o=='-'||o=='*')return fi(o=='+'?x+y:o=='-'?x-y:x*y);
if(o=='/')return y===0?D:fi(x/y);
if(x===0&&y===0)return U;if(x===0&&y<0)return D;
let p=x**y;return p!==p?U:fi(p)}}}
return cv}
const fv=v=>I(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+v;
const{MAKEFUN_INPUT_DIR:O='/input',MAKEFUN_OUTPUT_DIR:P='/output'}=process.env;
for(let id of Q(O).sort()){
let c=[];for(let l of H(O+'/'+id+'/workbook.txt','utf8').split('\n').filter(l=>l)){let p=l.split('\t'),q=cl(p[0]);c.push({ref:p[0],c:q.c,r:q.r,content:p[1]})}
let s=mk(c);M(P+'/'+id,{recursive:true});
G(P+'/'+id+'/values.txt',c.filter(x=>x.content[0]=='=').map(x=>x.ref+'\t'+fv(s(x.c,x.r))+'\n').join(''))}
