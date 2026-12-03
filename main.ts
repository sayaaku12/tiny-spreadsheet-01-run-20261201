import*as fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const[V,D,R,A,U,C,N]='VALUE!|DIV/0!|REF!|N/A|NUM!|CIRC!|NAME?'.split('|').map(e=>({e:'#'+e}));
const isE=v=>v&&v.e,fin=x=>isFinite(x)?x:U,{min:M,max:X}=Math;
const cnst=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:s==+s?+s:s;
const cc=s=>[s.charCodeAt(0)&31,+s.slice(1)];
function tok(s){
s=s.trim();
let T=[],sg=[],rc=[],R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,m;
while(m=R.exec(s)){
if(m[1])T.push([0,+m[1]]);
else if(m[2])T.push([1,m[2].slice(1,-1).replaceAll('""','"')]);
else if(m[3]){
let q=m[3].replaceAll('$','').split(':'),u=cc(q[0]),w=q[1]?cc(q[1]):u,n=q[1]?['g',M(u[0],w[0]),M(u[1],w[1]),X(u[0],w[0]),X(u[1],w[1])]:['r',u[0],u[1]];
T.push(n);(q[1]?rc:sg).push(n);
}
else if(m[4])T.push([3,m[4]]);
else T.push([4,m[5]]);
}
return[T,sg,rc];
}
function parse(x){
let[T,sg,rc]=tok(x),p=0,is=v=>T[p]?.[0]==4&&T[p][1]==v,bin=(n,o)=>()=>{let a=n();while(T[p]?.[0]==4&&o.includes(T[p][1])){let q=T[p++][1];a=[7,q,a,n()]}return a},prim=()=>{if(is('-')||is('+'))return[5,T[p++][1],prim()];let t=T[p++];if(t[0]<2||t[0]=='r'||t[0]=='g')return t;if(t[0]==3){if(is('(')){p++;let a=[];while(!is(')')){a.push(cmp());if(!is(','))break;p++}if(!is(')'))throw 0;p++;return[4,t[1],a]}if(t[1]=='TRUE'||t[1]=='FALSE')return[0,t[1]=='TRUE'];return t}if(t[1]=='('){let e=cmp();if(!is(')'))throw 0;p++;return e}throw 0},pw=bin(()=>{let a=prim();while(is('%')){p++;a=[6,a]}return a},'^'),pr=bin(pw,'*/'),sm=bin(pr,'+-'),cn=bin(sm,'&'),cmp=bin(cn,'=<> <= >='),t=cmp();return[t,sg,rc];
}
function solve(t){
let at=[];
for(let l of t.split('\n')){
let w=/^(\w)(\d+)\t/.exec(l);
if(!w)continue;
let n=w[1]+w[2],[c,r]=cc(n),x=l.slice(w[0].length),f=x[0]=='=',p=f?parse(x.slice(1)):[null,[],[]];
at[r*32+c]={c,r,n,f,a:p[0],sg:p[1],rc:p[2],v:f?undefined:cnst(x)};
}
let F=at.filter(x=>x?.f);
for(let f of F){let o=[];for(let s of f.sg){let x=at[s[2]*32+s[1]];if(x?.f)o.push(x)}for(let q of f.rc)for(let x of F)if(x.c>=q[1]&&x.c<=q[3]&&x.r>=q[2]&&x.r<=q[4])o.push(x);f.dp=o}
let ci=new Set(),reach=(f,t,s=new Set())=>f.dp.some(x=>x===t||!s.has(x)&&(s.add(x),reach(x,t,s)));
for(let f of F)if(reach(f,f))ci.add(f);
let cv=(c,r)=>{let x=at[r*32+c];return!x?null:!x.f?x.v:ci.has(x)?C:x.v===undefined?x.v=(x.v=ev(x.a))===null?0:x.v:x.v};
let cl=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o};
let rc=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
let toN=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(isE(v))return v;if(typeof v=='boolean')return v?1:0;let s=v.trim(),p=s.endsWith('%');if(p)s=s.slice(0,-1);let n=+s;return n!=n||!s?V:p?n/100:n};
let toT=v=>typeof v=='string'?v:v===null?'':isE(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
let toB=v=>typeof v=='boolean'?v:isE(v)?v:v===null?false:typeof v=='number'?!!v:({TRUE:true,FALSE:false}[v]??V);
let rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
let z=(a,b)=>a===null?typeof b=='number'?0:typeof b=='string'?'':false:a;
let ord=(a,b)=>{a=z(a,b);b=z(b,a);let x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return Math.sign(a-b)};
let lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x==null||isE(x)||rk(x)!=rk(v))continue;let o=ord(x,v);if(!o&&!t)return k;if(t){if(t==1?o<=0:o>=0)f=k;else break}}return f};
let nm=a=>{let o=[],v;for(let x of a){let q=rc(x);if(q)for(let v of cl(q)){if(isE(v))return v;if(v===+v)o.push(v)}else{o.push(v=toN(ev(x)));if(isE(v))return v}}return o};
let nz=(a,f)=>{let x=nm(a);return isE(x)?x:f(x)};
let sm=x=>x.reduce((a,b)=>a+b,0);
let wn=a=>{let v=toN(ev(a));return isE(v)?v:v-(v%1)};
let sd=(a,l)=>{if(!a[0]||a[2])return V;let t=toT(ev(a[0]));if(isE(t))return t;let n=a[1]?wn(a[1]):1;if(isE(n))return n;return n<0?V:l?t.slice(0,n):n?t.slice(-n):''};
let pt=(a,k)=>{if(!a[0]||a[1])return V;let n=toN(ev(a[0]));if(isE(n))return n;n-=n%1;if(n<61|n>2958465)return U;let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
let G={
SUM:a=>nz(a,x=>fin(sm(x))),
AVERAGE:a=>nz(a,x=>x.length?fin(sm(x)/x.length):D),
MIN:a=>nz(a,x=>x.length?M(...x):0),
MAX:a=>nz(a,x=>x.length?X(...x):0),
COUNT:a=>{let n=0;for(let x of a){let q=rc(x);if(q)for(let v of cl(q))n+=v===+v;else n+=ev(x)==+ev(x)}return n},
IF:a=>{if(!a[1]||a[3])return V;let c=toB(ev(a[0]));return isE(c)?c:c?ev(a[1]):a[2]?ev(a[2]):false},
VLOOKUP:a=>{if(!a[2]||a[4])return V;let v=ev(a[0]);if(isE(v))return v;if(v===null)return A;let q=rc(a[1]);if(!q)return V;let c=wn(a[2]);if(isE(c))return c;let p=a[3]?toB(ev(a[3])):true;if(isE(p))return p;if(c<1||c>q[3]-q[1]+1)return c<1?V:R;let k=lk(v,cl(['g',q[1],q[2],q[1],q[4]]),p?1:0);return k<0?A:cv(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(!a[1]||a[3])return V;let q=rc(a[0]);if(!q)return V;let r=wn(a[1]);if(isE(r))return r;let c=1;if(a[2]){c=wn(a[2]);if(isE(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R;return cv(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(!a[1]||a[3])return V;let v=ev(a[0]);if(isE(v))return v;if(v===null)return A;let q=rc(a[1]);if(!q)return V;let t=1;if(a[2]){t=wn(a[2]);if(isE(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return A;let k=lk(v,cl(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='',t;for(let x of a){let q=rc(x);for(let v of q?cl(q):[ev(x)]){s+=t=toT(v);if(isE(t))return t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(!a[0]||a[1])return V;let t=toT(ev(a[0]));return isE(t)?t:t.length},
DATE:a=>{if(!a[2]||a[3])return V;let p=a.map(wn),e=p.find(isE);if(e)return e;let[y,m,d]=p;if(y<1900||y>9999)return U;let s=Date.UTC(y,m-1,d)/864e5+25569;return s>60&s<2958466?s:U},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){switch(n[0]){case 0:case 1:return n[1];case'r':return cv(n[1],n[2]);case'g':return V;case 3:return N;case 5:{let v=ev(n[2]);if(n[1]=='+')return v;let x=toN(v);return isE(x)?x:x?-x:0}case 6:{let x=toN(ev(n[1]));return isE(x)?x:x/100}case 4:return Object.hasOwn(G,n[1])?G[n[1]](n[2]):N;case 7:{let o=n[1],a=ev(n[2]),b=ev(n[3]);if(o=='&'){let s=toT(a),t=toT(b);return isE(s)?s:isE(t)?t:s+t}if(o[0]=='='||o[0]=='<'||o[0]=='>'){if(isE(a))return a;if(isE(b))return b;let r=ord(a,b);return{'=':r==0,'<>':r!=0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}let x=toN(a);if(isE(x))return x;let y=toN(b);if(isE(y))return y;let r=o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:o=='/'?y?x/y:1/0:Math.pow(x,y);return!isFinite(r)?o=='/'&&!y||o=='^'&&!x&&y<0?D:U:o=='^'&&!x&&!y?U:r}}}
let fm=v=>isE(v)?v.e:v===null?'0':typeof v=='string'?JSON.stringify(v):v===true?'TRUE':v===false?'FALSE':''+v;
return at.filter(x=>x&&x.f).map(x=>x.n+'\t'+fm(cv(x.c,x.r))+'\n').join('')}
for(let id of fs.readdirSync(I).sort()){let p=I+'/'+id,q=O+'/'+id,t=fs.readFileSync(p+'/workbook.txt')+'';fs.mkdirSync(q,{recursive:true});fs.writeFileSync(q+'/values.txt',solve(t))}
