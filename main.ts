import*as F from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E=c=>({e:c}),isE=v=>!!v&&v.e!=null,fin=x=>isFinite(x)?x:NU;
const[iN,iS,iB]=['number','string','boolean'].map(t=>v=>typeof v==t);
const[DV,VL,RF,NM,NA,NU,CI]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(E);
const TR=/(\d+\.?\d*)|("([^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![A-Za-z0-9_.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),])/g;
const parse=s=>{const t=[...s.matchAll(TR)].map(m=>{const k=m.findIndex((x,j)=>j&&x!=null);return k==1?['n',+m[1]]:k==2?['s',m[2].slice(1,-1).replaceAll('""','"')]:k==4?['r',m[4].replaceAll('$','')]:k==5?['w',m[5].toUpperCase()]:['o',m[6]];});let i=0;const op=v=>t[i]?.[1]==v&&t[i][0]=='o';
const bin=(n,os)=>()=>{let a=n();while(os.some(op))a=['b',t[i++][1],a,n()];return a;};
const cm=bin(bin(bin(bin(bin(function pc(){if(op('-')||op('+'))return['u',t[i++][1],pc()];const x=t[i++];let a;
if('ns'.includes(x[0]))a=['l',x[1]];
else if(x[0]=='r'){const[p,q]=x[1].split(':'),C=z=>[z.charCodeAt()-64,+z.slice(1)],u=C(p),b=q&&C(q);a=b?['R',Math.min(u[0],b[0]),Math.min(u[1],b[1]),Math.max(u[0],b[0]),Math.max(u[1],b[1])]:['r',u[0],u[1]];}
else if(x[0]=='w'){if(op('(')){i++;const g=[];if(!op(')'))for(g.push(cm());op(',');)g.push((i++,cm()));i++;a=['f',x[1],g];}else a=x[1]=='TRUE'||x[1]=='FALSE'?['l',x[1]=='TRUE']:['w',x[1]];}
else a=cm(),i++;
while(op('%'))a=['%',a],i++;return a;},['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cm();};
const NRE=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const tN=v=>iN(v)?v:v==null?0:isE(v)?v:iB(v)?v?1:0:(m=>m?m[4]?+m[1]/100:+m[1]:VL)(NRE.exec(v));
const tT=v=>iS(v)?v:v==null?'':isE(v)?v:iB(v)?v?'TRUE':'FALSE':+(v.toPrecision(15))+'';
const tB=v=>iB(v)?v:isE(v)?v:v==null?false:iN(v)?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:VL)(v.toUpperCase());
const rk=v=>iN(v)?0:iS(v)?1:2;
const ord=(a,b)=>{if(a==null)a=iN(b)?0:iS(b)?'':false;if(b==null)b=iN(a)?0:iS(a)?'':false;const x=rk(a),y=rk(b);if(x==1&&y==1)a=a.toLowerCase(),b=b.toLowerCase();return x!=y?x<y?-1:1:a<b?-1:a>b?1:0;};
const solve=tx=>{const M={},od=[];
for(const ln of tx.split('\n'))if(ln){const[rf,ct]=ln.split('\t'),c=rf.charCodeAt()-64,r=+rf.slice(1),f=ct[0]=='=';const x={c,r,f,rf,a:f&&parse(ct.slice(1)),v:f?undefined:ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+\.?\d*$/.test(ct)?+ct:ct};M[r*32+c]=x;f&&od.push(x);}
const nm=(n,d)=>{if(n[0]=='r'){const g=M[n[2]*32+n[1]];g&&g.f&&d.add(g);}else if(n[0]=='R'){for(const g of od)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])d.add(g);}else for(const a of n[0]=='f'?n[2]:n.slice(n[0]=='%'?1:2))nm(a,d);};
for(const x of od)nm(x.a,x.dp=new Set());
const rc=(x,t,sn)=>{for(const w of x.dp)if(w==t||!sn.has(w)&&(sn.add(w),rc(w,t,sn)))return 1;return 0;};
for(const x of od)if(rc(x,x,new Set()))x.ci=1;
const cV=(c,r)=>{const x=M[r*32+c];return!x?null:!x.f?x.v:x.ci?CI:x.v??=ev(x.a)??0;};
const rect=n=>n[0]=='R'?n:n[0]=='r'?['R',n[1],n[2],n[1],n[2]]:null;
const cells=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cV(c,r));return o;};
const ar=(g,a,b)=>g.length>=a&&g.length<=b;
const wh=v=>isE(tN(v))?tN(v):Math.trunc(tN(v));
const each=(g,f)=>{for(const a of g){const q=rect(a);for(const v of q?cells(q):[ev(a)]){const z=f(v,q);if(z)return z;}}};
const agg=(g,k)=>{const o=[];return each(g,(v,q)=>q?isE(v)?v:iN(v)?(o.push(v),undefined):undefined:isE(tN(v))?tN(v):(o.push(tN(v)),undefined))??(()=>{let s=0,lo=o[0],hi=o[0];for(const x of o)s+=x,lo=x<lo?x:lo,hi=x>hi?x:hi;return k==0?fin(s):k==1?o.length?fin(s/o.length):DV:o.length?k==2?lo:hi:0;})();};
const lk=(v,L,t)=>{let f=-1;for(let k=0;k<L.length;k++){const x=L[k];if(x==null||isE(x)||rk(x)!=rk(v))continue;const o=ord(x,v);if(t==0){if(o==0)return k;}else if(t==1?o<=0:o>=0)f=k;else break;}return f;};
const side=(g,L)=>ar(g,1,2)?(t=>isE(t)?t:(n=>isE(n)?n:n<0?VL:L?t.slice(0,n):n==0?'':t.slice(-n))(g.length==2?wh(ev(g[1])):1))(tT(ev(g[0]))):VL;
const part=(g,k)=>ar(g,1,1)?(n=>isE(n)?n:(s=>{const d=new Date(s*864e5-2209161600000);return s<61||s>2958465?NU:[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];})(Math.floor(n)))(tN(ev(g[0]))):VL;
const F={
COUNT:g=>{let n=0;each(g,(v,q)=>{if(q?iN(v):iN(v)||iB(v)||iS(v)&&!isE(tN(v)))n++;});return n;},
IF:g=>ar(g,2,3)?(c=>isE(c)?c:c?ev(g[1]):g.length==3?ev(g[2]):false)(tB(ev(g[0]))):VL,
VLOOKUP:g=>ar(g,3,4)?(v=>isE(v)?v:v==null?NA:(q=>!q?VL:((col,ap)=>isE(col)||isE(ap)?isE(col)?col:ap:col<1?VL:col>q[3]-q[1]+1?RF:(k=>k<0?NA:cV(q[1]+col-1,q[2]+k))(lk(v,cells(['R',q[1],q[2],q[1],q[4]]),ap?1:0)))(wh(ev(g[2])),g.length==4?tB(ev(g[3])):true))(rect(g[1])))(ev(g[0])):VL,
INDEX:g=>ar(g,2,3)?(q=>!q?VL:((row,col)=>isE(row)||isE(col)?isE(row)?row:col:(g.length!=3&&q[2]==q[4]&&q[3]>q[1]&&(col=row,row=1),row<1||col<1?VL:row>q[4]-q[2]+1||col>q[3]-q[1]+1?RF:cV(q[1]+col-1,q[2]+row-1)))(wh(ev(g[1])),g.length==3?wh(ev(g[2])):1))(rect(g[0])):VL,
MATCH:g=>ar(g,2,3)?(v=>isE(v)?v:v==null?NA:(q=>!q?VL:(t=>isE(t)?t:(k=>k<0?NA:k+1)(q[2]!=q[4]&&q[1]!=q[3]?-1:lk(v,cells(q),Math.sign(t))))(g.length==3?wh(ev(g[2])):1))(rect(g[1])))(ev(g[0])):VL,
CONCAT:g=>{let s='';return each(g,v=>isE(tT(v))?tT(v):(s+=tT(v),undefined))??s;},
LEFT:g=>side(g,1),RIGHT:g=>side(g,0),
LEN:g=>ar(g,1,1)?(t=>isE(t)?t:t.length)(tT(ev(g[0]))):VL,
DATE:g=>ar(g,3,3)?(p=>p.find(isE)??(s=>p[0]<1900||p[0]>9999||s<61||s>2958465||!isFinite(s)?NU:s)((Date.UTC(p[0],p[1]-1,p[2])+2209161600000)/864e5))(g.map(a=>wh(ev(a)))):VL,
YEAR:g=>part(g,0),MONTH:g=>part(g,1),DAY:g=>part(g,2)};
['SUM','AVERAGE','MIN','MAX'].forEach((n,k)=>F[n]=g=>agg(g,k));
const ev=n=>n[0]=='l'?n[1]:n[0]=='r'?cV(n[1],n[2]):n[0]=='R'?VL:n[0]=='f'?F[n[1]]?.(n[2])??NM:n[0]=='b'?((o,a,b)=>{if(o=='&')return isE(tT(a))?tT(a):isE(tT(b))?tT(b):tT(a)+tT(b);if('=<>'.includes(o[0]))return isE(a)||isE(b)?isE(a)?a:b:(q=>o=='='?q==0:o=='<>'?q!=0:o=='<'?q<0:o=='>'?q>0:o=='<='?q<=0:q>=0)(ord(a,b));const x=tN(a),y=tN(b);if(isE(x)||isE(y))return isE(x)?x:y;const r=o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:o=='/'?y==0?DV:x/y:x==0&&y==0?NU:x==0&&y<0?DV:Math.pow(x,y);return isE(r)?r:fin(r);})(n[1],ev(n[2]),ev(n[3])):n[0]=='u'||n[0]=='%'?(v=>n[0]=='u'&&n[1]=='+'?v:isE(tN(v))?tN(v):n[0]=='%'?tN(v)/100:-tN(v))(ev(n[n.length-1])):NM;
return od.map(x=>x.rf+'\t'+(v=>isE(v)?v.e:iB(v)?v?'TRUE':'FALSE':iS(v)?JSON.stringify(v):v+'')(cV(x.c,x.r))+'\n').join('');};
for(const d of F.readdirSync(I))try{const p=O+'/'+d;F.mkdirSync(p,{recursive:true});F.writeFileSync(p+'/values.txt',solve(F.readFileSync(I+'/'+d+'/workbook.txt','utf8')));}catch{}
