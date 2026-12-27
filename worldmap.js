"use strict";
// 세계 지도 창(M). 지금 있는 곳, 나라와 단에 맞는 다음 갈 곳, 그곳까지 가는 길을 보여 준다. pc.js 다음에 읽는다.
// 새 맵을 더하면 AT 에 자리 한 줄, 레벨 길에 들어가면 ROAD 에 한 칸. 길과 단은 game.js 의 LINK, level.js 의 R.band 에서 저절로 읽는다.
// 자리는 worldmap.webp 의 점(1960x1180, world-map/game/map.webp 의 (60,20) 부터). 가까이 붙은 곳은 이름이 겹치지 않게 조금 벌렸다.
{
const t=self.__t,R=RULES,{win,WIN,mk,Z,vw,vh,open_}=self.PC;
const AT={bukgyeong:[95,366],nanha:[252,389],mangru:[263,300],sanhae:[400,346],yeongwon:[485,276],yoha:[645,191],yoyang:[711,201],yodeul:[708,236],cheonsan:[757,232],bonghwang:[791,293],uiju:[838,330],feala:[868,140],burak:[1262,22],hoeryong:[1310,56],gilju:[1284,232],haejeong:[1216,296],hamheung:[1108,360],cheollyeong:[1098,492],
 anju:[938,395],pyongyang:[947,464],pyjeon:[978,492],jabi:[958,540],imjin:[1008,588],byeokje:[1032,606],haengju:[1024,632],hanyang:[1058,632],janchi:[1072,614],yongsan:[1046,652],namhan:[1112,664],neung:[1086,644],neungsil:[1100,626],town:[1056,682],ridge:[1070,698],glen:[1082,712],songni:[1100,738],goesan:[1126,728],saejae:[1160,728],sanchae:[1146,748],tangeum:[1142,698],dalcheon:[1166,706],pyegwang:[1164,682],
 bukcheon:[1180,777],daegu:[1204,822],palgong:[1228,802],nakdong:[1196,877],geumjeong:[1262,870],busan:[1246,904],ulwae:[1276,852],jwasu:[1127,950],sunwae:[1118,922],sawae:[1156,926],tsushima:[1266,1008],tsusan:[1280,984],nagoya:[1321,1088],osaka:[1834,962],yodo:[1850,938],kyoto:[1862,914],juraku:[1838,902],tut_jo:[1040,706],tut_jp:[1256,1018],tut_mi:[728,216]};
const LAST=['neung','neungsil','gilju','hoeryong','burak','feala','sunwae','sawae','ulwae'];
const ROAD={jo:['ridge','glen','songni','goesan','saejae','tangeum','namhan',...LAST,'haengju'],jp:['tsusan','nakdong','daegu','bukcheon','saejae','tangeum','namhan',...LAST,'yodo','juraku'],mi:['yodeul','cheonsan','bonghwang','anju','jabi','imjin',...LAST,'nanha','mangru']};
const DEN=new Set(['geumjeong','palgong','sanchae','pyegwang','neungsil','mangru','juraku']),HOME={jo:'town',jp:'tsushima',mi:'yoyang'},OWN={jo:'조선',jp:'일본',mi:'명나라'};
const J=()=>t.J,name=k=>J().scenes[k]?.name||k,band=k=>R.band[k],own=k=>SIDES.own?.[k],nation=S=>S.nation||'jo',lvOf=k=>band(k)?LEVEL.text(k):'';
const josa=(w,a,b)=>{const c=(w.charCodeAt(w.length-1)-44032)%28;return w+(c>0&&!(a==='으로'&&c===8)?a:b)};
const kind=k=>own(k)?'고을':DEN.has(k)?'굴과 소굴':band(k)?'사냥터':'특별한 곳';
// ---------- 길 찾기 ----------
// 한 곳에서 갈 수 있는 곳 [어디, 어떻게(w 걷기 h 말과 큰길 s 배), 나가는 자리 x, y, 말, 힘]
const mid=l=>[(l[0]+l[2])/2,(l[1]+l[3])/2];
function side(k,x,y){const q=J().scenes[k];return y<30?'북쪽 길':y>q.h-30?'남쪽 길':x<30?'서쪽 길':x>q.w-30?'동쪽 길':'안쪽 어귀'}
function ways(k,S){const jp=SIDES.of(S)==='jp',W=t.way,q=J().scenes[k],out=[],folk=f=>R.folk.find(n=>(n.at||'town')===k&&(!n.side||n.side===SIDES.of(S))&&f(n));if(!q)return out;
 for(const l of W.LINK[k]||[]){const to=(jp&&W.DETOUR[k]?.[l[4]]||[l[4]])[0];if(W.SHUT[k]?.[to]>S.lv||out.some(o=>o[0]===to))continue;const[x,y]=mid(l);out.push([to,'w',x,y,side(k,x,y),1])}
 // 읍성 마을과 뒷산, 범골은 LINK 가 아니라 game.js 의 gates 가 따로 잇는다
 if(k==='town')out.push(['ridge','w',q.gate[0],q.gate[1],'북쪽 성문',1]);if(k==='ridge')out.push(['town','w',q.w/2,q.h,'남쪽 길',1],['glen','w',q.w/2,0,'북쪽 길',1]);if(k==='glen')out.push(['ridge','w',q.w/2,q.h,'남쪽 길',1]);
 for(const[id,to]of[['tohaengju','haengju'],['fromhaengju','namhan'],['tobusan','busan']]){const f=folk(n=>n.svc?.includes(id));if(f)out.push([to,'s',f.x,f.y,f.n+'에게 말 걸기',1.6])}
 const horse=folk(n=>n.horse),door={town:[q.gate?.[0],q.h],jwasu:[980,0]}[k];
 if(horse||door)for(const[to,o]of Object.entries(R.travel)){const v=jp&&o.jp?{...o,...o.jp}:o;if(to===k||v.from&&!v.from.includes(k)||v.side&&v.side!==SIDES.of(S))continue;out.push([to,'h',...door||[horse.x,horse.y],door?(k==='town'?'남쪽 길':'북쪽 길')+'에서 길 떠나기':horse.n+'에게 말 빌리기',2.4])}
 const pier=W.PIER[k],ferry=folk(n=>n.ferry);if(pier||ferry)for(const L of[R.sail,R.sail2])if(k in L)for(const to in L)if(to!==k)out.push([to,'s',...pier||[ferry.x,ferry.y],pier?'부두 끝에서 배 타기':ferry.n+'에게 배 부탁하기',2.2]);
 return out}
function path(a,b,S){if(a===b)return[];const D={[a]:0},from={},done=new Set;for(;;){let k=null;for(const n in D)if(!done.has(n)&&(k===null||D[n]<D[k]))k=n;if(k===null)return null;if(k===b)break;done.add(k);for(const w of ways(k,S)){const d=D[k]+w[5]+(w[0]!==b&&SIDES.foe(w[0],S)?1.5:0);if(!(D[w[0]]<=d)){D[w[0]]=d;from[w[0]]=[k,w]}}}
 const out=[];for(let k=b;k!==a;k=from[k][0])out.unshift(from[k][1]);return out}
// 나라의 길에서 지금 단에 알맞은 곳(fit)과 그다음(next). to 는 지금 향할 곳
function plan(S){const key=t.key,L=ROAD[nation(S)];if(R.tut[key])return{to:HOME[nation(S)],tut:1};let i=0;L.forEach((k,j)=>{if(band(k)&&band(k)[0]<=S.lv)i=j});const fit=L[i],next=L[i+1]||null;return{fit,next,to:key===fit?next:fit}}
let memo={};function route(S){const h=[t.key,S.lv,S.nation].join();if(memo.h!==h){const p=plan(S);memo={h,p,way:p.tut?[[p.to,'w',J().scenes[t.key].w/2,0,'북쪽 길',1]]:p.to?path(t.key,p.to,S):null}}return memo}
// ---------- 창 ----------
const B=win('map','세계 지도',Math.max(4,(vw()-Math.min(1020,vw()-24))/2),Math.max(4,Math.min(70,(vh()-560)/2))),box=mk('div','wm'),cv=mk('canvas'),info=mk('div','wi'),tools=mk('div','wt'),tag=mk('div','wh');cv.tabIndex=-1;tag.hidden=true;box.append(cv,tools,tag);B.append(box,info);
const img=new Image(),W0=1960,H0=1180,STEP=[.4,1,2,3];let load=null,view={x:1100,y:700,z:2},pick=null,W=600,H=460,spots=[];
const clampView=()=>{const f=(v,w,m)=>w>=m?m/2:Math.max(w/2,Math.min(m-w/2,v));view.x=f(view.x,W/view.z,W0);view.y=f(view.y,H/view.z,H0)};
function size(){const w=Math.min(1020,vw()-24),low=w<700;W=Math.floor(low?w-20:w-270);H=Math.floor(low?Math.min(300,vh()*.42):Math.min(560,vh()-150));const d=Math.max(1,devicePixelRatio)*Z();cv.width=Math.round(W*d);cv.height=Math.round(H*d);cv.style.width=W+'px';cv.style.height=H+'px';WIN.map.w.classList.toggle('low',low);STEP[0]=Math.min(W/W0,H/H0);if(view.z<1)view.z=STEP[0];info.style.maxHeight=(low?vh()-H-90:H)+'px'}
// 두 곳이 함께 보이는 가장 가까운 배율
function focus(L){const P=L.map(k=>AT[k]).filter(Boolean);if(!P.length)return;const X=P.map(p=>p[0]),Y=P.map(p=>p[1]),a=Math.min(...X),b=Math.max(...X),c=Math.min(...Y),d=Math.max(...Y);view.z=STEP.findLast(z=>(b-a)*z<W-160&&(d-c)*z<H-120)||STEP[0];view.x=(a+b)/2;view.y=(c+d)/2;clampView()}
const btn=(p,s,f,go)=>{const b=mk('button','',s);b.dataset.wm=go;b.onclick=f;p.append(b);return b};
btn(tools,'내 자리',()=>{pick=null;view.z=Math.max(2,view.z);[view.x,view.y]=AT[t.key]||[1100,700];clampView();side_()},'me');btn(tools,'갈 길',()=>{pick=null;const r=route(t.S);focus([t.key,...(r.way||[]).map(w=>w[0])]);side_()},'way');btn(tools,'모두',()=>{view={x:W0/2,y:H0/2,z:STEP[0]};clampView()},'all');btn(tools,'+',()=>zoom(1,W/2,H/2),'in').setAttribute('aria-label','가까이 보기');btn(tools,'-',()=>zoom(-1,W/2,H/2),'out').setAttribute('aria-label','멀리 보기');
function zoom(d,px,py){const i=STEP.indexOf(view.z),n=STEP[Math.max(0,Math.min(STEP.length-1,i+d))];if(n===view.z)return;const mx=view.x+(px-W/2)/view.z,my=view.y+(py-H/2)/view.z;view.z=n;view.x=mx-(px-W/2)/n;view.y=my-(py-H/2)/n;clampView()}
const at=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]},hit=(x,y)=>{let b=null,q=15;for(const s of spots){const d=Math.hypot(s.x-x,s.y-y);if(d<q){q=d;b=s.k}}return b||spots.find(s=>s.r&&x>s.r[0]&&x<s.r[2]&&y>s.r[1]&&y<s.r[3])?.k||null};
let grab=null,turn=0,last=0;cv.addEventListener('pointerdown',e=>{const[x,y]=at(e);grab={x,y,vx:view.x,vy:view.y,m:0};cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{const[x,y]=at(e);if(grab){if(Math.hypot(x-grab.x,y-grab.y)>4)grab.m=1;if(grab.m){view.x=grab.vx-(x-grab.x)/view.z;view.y=grab.vy-(y-grab.y)/view.z;clampView();tag.hidden=true}return}const k=hit(x,y);cv.style.cursor=k?'pointer':'grab';tag.hidden=!k;if(k){tag.textContent=name(k)+(lvOf(k)?` ${lvOf(k)}`:'');tag.style.left=Math.min(x+12,W-tag.offsetWidth-4)+'px';tag.style.top=Math.max(2,y-26)+'px'}});
cv.addEventListener('pointerup',e=>{if(grab&&!grab.m){pick=hit(...at(e));if(pick===t.key)pick=null;side_()}grab=null});cv.addEventListener('pointercancel',()=>{grab=null});cv.addEventListener('pointerleave',()=>{tag.hidden=true});
cv.addEventListener('wheel',e=>{e.preventDefault();turn+=e.deltaY;if(Math.abs(turn)<50||e.timeStamp-last<160)return;last=e.timeStamp;zoom(turn>0?-1:1,...at(e));turn=0},{passive:false});
// 오른쪽 글
function steps(w,here){const o=mk('ol');let k=here;for(const s of w){const li=mk('li');li.append(mk('b','',s[4]),mk('span','',`${josa(name(s[0]),'으로','로')}${lvOf(s[0])?` (${lvOf(s[0])})`:''}`));if(SIDES.foe(s[0],t.S))li.append(mk('small','','적국의 고을이라 옷차림이 눈에 띄면 쫓겨요'));o.append(li);k=s[0]}return o}
function side_(){const S=t.S,key=t.key,r=route(S),p=r.p,add=(h,...L)=>{const d=mk('section');d.append(mk('h3','',h),...L);info.append(d);return d},big=(k,s)=>{const b=mk('b','n',name(k)),e=mk('p','l',s??[kind(k),lvOf(k)].filter(Boolean).join(', '));return[b,e]};info.textContent='';
 if(pick){const w=path(key,pick,S),b=band(pick),o=own(pick),L=big(pick,[kind(pick),lvOf(pick),o?(o==='jp'?'일본이 차지함':'조선과 명나라가 지킴'):''].filter(Boolean).join(', '));if(b&&b[0]-S.lv>5)L.push(mk('p','warn',`지금 공력(${S.lv})으로는 위험해요.`));L.push(w?steps(w,key):mk('p','','여기서는 이어진 길이 없어요. 가까운 고을의 마부나 배를 찾아보세요.'));if(S.trial){const go=mk('button','fly','바로 가기'),k=pick;go.dataset.fly=k;go.onclick=()=>{pick=null;WIN.map.w.hidden=true;TRIAL.go(k)};L.push(go)}add('고른 곳',...L).classList.add('sel')}
 {const b=band(key),d=add('지금 있는 곳',...big(key));if(p.tut)d.append(mk('p','','길을 따라 위로 걸으면 세계로 나가요.'));else if(key===p.fit)d.append(mk('p','good',`지금 공력(${S.lv})으로 사냥하기 알맞은 곳이에요.`));else if(b&&b[0]-S.lv>3)d.append(mk('p','warn',`지금 공력(${S.lv})으로는 이곳 적이 벅찰 거예요.`));else if(b&&S.lv>b[1]+3)d.append(mk('p','','이곳의 적은 이제 약해서 경험치를 적게 줘요.'))}
 if(p.to){const d=add(p.tut?'가야 할 곳':'다음 갈 곳',...big(p.to));if(key===p.fit&&band(p.to)?.[0]>S.lv)d.append(mk('p','',`공력이 ${band(p.to)[0]}에 이르면 가세요. 지금은 ${S.lv}${/[2459]$/.test(S.lv)?'예요':'이에요'}.`));if(r.way)d.append(steps(r.way,key));else d.append(mk('p','','여기서는 이어진 길이 없어요. 가까운 고을의 마부나 배를 찾아보세요.'));d.classList.add('to')}else add('다음 갈 곳',mk('p','','여기가 지금 길의 끝이에요. 더 센 땅은 아직 열리지 않았어요.'));
 const o=ORDER.goal(S);if(o)add(o[0],mk('p','',o[1]));
 const far=q=>q[1].reduce((s,w)=>s+w[5]+(SIDES.foe(w[0],S)?9:0),0),same=Object.keys(AT).filter(k=>band(k)&&k!==key&&k!==p.to&&band(k)[0]<=S.lv&&band(k)[1]>=S.lv&&!R.tut[k]).map(k=>[k,path(key,k,S)]).filter(q=>q[1]&&far(q)<8).sort((a,b)=>far(a)-far(b)).slice(0,4);
 if(same.length&&!p.tut){const u=mk('div','alt');for(const[k]of same){const b=mk('button','',`${name(k)} ${lvOf(k)}`);b.dataset.spot=k;b.onclick=()=>{pick=k;focus([key,k]);side_()};u.append(b)}add('이 밖에 지금 갈 만한 곳',u)}}
// ---------- 그리기 ----------
const shown=k=>k!=='yongsan'||SIDES.of(t.S)==='jp',NET=()=>{const S=t.S,seen=new Set,L=[];for(const k in AT)if(shown(k))for(const w of ways(k,{...S,lv:100})){if(w[1]==='h'||!AT[w[0]]||!shown(w[0]))continue;const h=[k,w[0]].sort().join();if(!seen.has(h)){seen.add(h);L.push([k,w[0],w[1]])}}return L};let net=null,netFor='';
function paint(now){const S=t.S,g=cv.getContext('2d'),d=cv.width/W,key=t.key,r=route(S),z=view.z,px=k=>[Math.round((AT[k][0]-view.x)*z+W/2),Math.round((AT[k][1]-view.y)*z+H/2)];if(netFor!==(S.nation||'jo')){netFor=S.nation||'jo';net=NET()}
 g.setTransform(d,0,0,d,0,0);g.fillStyle='#1c2028';g.fillRect(0,0,W,H);g.imageSmoothingEnabled=z<1;if(img.naturalWidth)g.drawImage(img,Math.round(W/2-view.x*z),Math.round(H/2-view.y*z),W0*z,H0*z);
 const line=(a,b,c,w,dash=[],off=0)=>{g.strokeStyle=c;g.lineWidth=w;g.setLineDash(dash);g.lineDashOffset=off;g.beginPath();g.moveTo(...px(a));g.lineTo(...px(b));g.stroke()};
 for(const[a,b,w]of net){line(a,b,'rgba(12,10,8,.75)',w==='s'?2:4);line(a,b,w==='s'?'#9cc0cc':'#cdb98c',w==='s'?1:2,w==='s'?[3,4]:[])}
 const way=pick?path(key,pick,S):r.way;if(way){let a=key;const still=matchMedia('(prefers-reduced-motion:reduce)').matches;for(const s of way){if(AT[a]&&AT[s[0]]){line(a,s[0],'#120d0a',6);line(a,s[0],'#f4c84c',3,[8,5],still?0:-now/50)}a=s[0]}}g.setLineDash([]);
 const goal=pick||r.p.to,on=new Set([key,goal,...(way||[]).map(w=>w[0])]),nav=(k)=>k===key?0:k===goal?1:on.has(k)?2:own(k)?3:4;spots=[];const rects=[];
 for(const k of Object.keys(AT).filter(k=>(!R.tut[k]||k===key)&&shown(k)).sort((a,b)=>nav(a)-nav(b))){const[x,y]=px(k);if(x<-60||y<-30||x>W+60||y>H+30)continue;if(z<1&&nav(k)>3)continue;spots.push({k,x,y});rects.push([x-7,y-7,x+7,y+7])}
 g.font='12px G11,sans-serif';g.textBaseline='top';g.lineJoin='round';
 for(const s of spots){const{k,x,y}=s,n=nav(k),b=band(k),q=(c,r)=>{g.fillStyle='#120d0a';g.fillRect(x-r-1,y-r-1,r*2+2,r*2+2);g.fillStyle=c;g.fillRect(x-r,y-r,r*2,r*2)};
  if(own(k))q(SIDES.foe(k,S)?'#c84830':'#e6b84c',5);else if(DEN.has(k)){g.fillStyle='#120d0a';g.beginPath();g.moveTo(x,y-8);g.lineTo(x+8,y+6);g.lineTo(x-8,y+6);g.fill();g.fillStyle='#a08cc0';g.beginPath();g.moveTo(x,y-5);g.lineTo(x+5,y+4);g.lineTo(x-5,y+4);g.fill()}else{g.fillStyle='#120d0a';g.beginPath();g.arc(x,y,6,0,7);g.fill();g.fillStyle=!b?'#d8d0b8':b[0]-S.lv>5?'#d8705c':S.lv>b[1]+3?'#9a968c':'#8cc070';g.beginPath();g.arc(x,y,4,0,7);g.fill()}
  // 이름은 아래, 위, 오른쪽, 왼쪽 차례로 빈자리에 놓는다. 자리가 없으면 가까이 볼 때 나온다
  if(z<1&&n>3)continue;const T=name(k),L=lvOf(k),two=L&&z>=2&&n!==0,w=Math.max(g.measureText(T).width,two?g.measureText(L).width:0),h=two?28:14,c=[[x-w/2,y+9],[x-w/2,y-9-h],[x+11,y-h/2],[x-11-w,y-h/2]].map(([a,b])=>[a-2,b,a+w+2,b+h]).find(q=>q[0]>=0&&q[1]>=0&&q[2]<=W&&q[3]<=H&&!rects.some(o=>o[0]<q[2]&&o[2]>q[0]&&o[1]<q[3]&&o[3]>q[1]&&!(o[0]===x-7&&o[1]===y-7)));if(!c&&n>1)continue;const v=c||[x-w/2-2,y+9,x+w/2+2,y+9+h];rects.push(v);s.r=v;
  const put=(s,yy,col)=>{const xx=Math.round((v[0]+v[2])/2-g.measureText(s).width/2);g.strokeStyle='#120d0a';g.lineWidth=4;g.strokeText(s,xx,yy);g.fillStyle=col;g.fillText(s,xx,yy)};put(T,v[1]+1,n===0?'#fff':n<=2?'#ffe08c':own(k)?'#f0e4c4':'#d8d0bc');if(two)put(L,v[1]+15,'#b8b09c')}
 const beat=Math.sin(now/260);if(goal&&AT[goal]&&goal!==key){const[x,y]=px(goal);g.strokeStyle='#120d0a';g.lineWidth=5;g.beginPath();g.arc(x,y,12+beat*2,0,7);g.stroke();g.strokeStyle='#f4c84c';g.lineWidth=2;g.stroke()}
 if(AT[key]){const[x,y]=px(key),u=y-12+Math.round(beat*2);g.fillStyle='#120d0a';g.beginPath();g.moveTo(x-9,u-14);g.lineTo(x+9,u-14);g.lineTo(x,u+3);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(x-6,u-12);g.lineTo(x+6,u-12);g.lineTo(x,u);g.fill()}}
let was='';WIN.map.open=()=>{load??=new Promise((r,x)=>{img.onload=r;img.onerror=()=>{load=null;x()};img.src='worldmap.webp'}).catch(()=>{});pick=null;size();focus([t.key,route(t.S).p.to].filter(k=>AT[k]));was='';};
addEventListener('resize',()=>{if(!WIN.map.w.hidden){size();clampView()}});
(function loop(now){if(t.S&&t.M&&!WIN.map.w.hidden){const h=[t.key,t.S.lv,JSON.stringify(t.S.ord||0)].join();if(was!==h){const moved=was&&was.split(',')[0]!==t.key;was=h;if(moved)focus([t.key,route(t.S).p.to].filter(k=>AT[k]));side_()}try{paint(now)}catch(e){console.error(e)}}requestAnimationFrame(loop)})(0);
// 작은 지도의 노란 화살표와 할 일의 "다음 갈 곳" 이 읽는다
self.WAY={goal(S){const r=route(S),w=r.way?.[0];return r.p.to?{to:r.p.to,name:name(r.p.to),lv:band(r.p.to)?.[0]||0,x:w?.[2],y:w?.[3],how:w?.[4]||'',via:w&&w[0]!==r.p.to?name(w[0]):'',fit:t.key===r.p.fit}:null},path,plan,AT,ROAD,ways};
}
