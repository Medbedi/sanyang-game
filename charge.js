"use strict";
// 전쟁터의 돌격. 공격하는 쪽 한 무리가 몇 분마다 북소리와 함께 상대 진영으로 달려든다(동민, 2026-12-27). war.js 와 ranks.js 다음, game.js 앞에 읽는다.
// 맵마다의 표는 MAP 하나다. 다른 전쟁터에 넣을 때는 여기에 한 줄을 더한다. 숫자는 T.
// 북이 울리면 덤으로 온 병사와 가까이 서 있던 병사가 모이고, 지키는 쪽도 몇 사람이 목으로 모인다. 끝나면 덤은 물러가 사라지고 나머지는 제자리로 돌아간다. 쓰러진 병사는 곧 다시 채워진다.
// 끄기: ON.auto 를 0 으로 하면 저절로 오는 돌격이, ON.drum 을 0 으로 하면 플레이어의 북(drum.js)이, ON.duel 을 0 으로 하면 두 장수의 일기토(duel.js)가 사라진다. 저장에는 아무것도 남기지 않으므로 언제든 껐다 켤 수 있다.
{
const ON={auto:1,drum:1,duel:1};
const R=RULES,T={
 first:40,gap:130,   // 맵에 들어와 첫 북이 울리기까지, 돌격이 끝나고 다음 북까지
 rest:50,            // 내가 북을 친 돌격 뒤에 저절로 오는 돌격까지 적어도
 drum:13,            // 북이 울리고 달려 나가기까지
 last:110,           // 이보다 길어지면 물러난다
 few:3,              // 남은 돌격대가 이만큼이면 무너진 것이다
 push:7,             // 이만큼 몰려들면 나 혼자서는 목을 지키지 못한다
 over:8,             // 목에 남은 사람의 이만큼 배가 몰려들면 막지 못한 것으로 친다
 hold:7,             // 지키는 사람이 없는 목을 이만큼 차지하면 뚫은 것이다
 blow:[.06,.12],     // 병사의 한 대가 상대 생명력에서 깎는 몫
 wall:1.65,          // 지키는 쪽이 돌격대를 칠 때의 세기
 on:3,               // 한꺼번에 나를 노리는 돌격대
 refill:14,          // 끝난 뒤 쓰러진 병사가 다시 서기까지
 // 내가 끼면 상대에게 뒷부대가 붙는다. per: 내가 이만큼(적 몇 사람 몫) 깎을 때마다, men: 이만큼 더 온다, max: 많아야 몇 번, wind: 그때마다 상대 병사가 세지는 몫, more: 늘어나는 시간, over: 내 공력이 이 전쟁터보다 이만큼 높을 때마다 한 사람씩 더(많아야 plus)
 aid:{per:2.2,men:3,max:5,wind:.17,more:12,over:18,plus:3},
 xp:{win:8,lose:3,full:3}};   // 끝났을 때의 경험치(비슷한 상대 몇 명 값). full 은 다 받는 데 드는 몫(적 몇 사람만큼 깎았는지)
const MAP={
 // auto: 저절로 돌격하는 편, camp: 돌격대가 나를 노리지 않는 곳(두 진영과 샛길, 드나드는 길), way: 편마다의 돌격 길
 // way 의 from: 덤이 나타나는 곳(나에게서 먼 쪽), at: 모이는 곳, to: 노리는 목, rear: 막는 쪽의 뒷부대가 나타나는 곳, gate: 목의 이름
 saejae:{auto:'jp',camp:[[1000,420,1600,660],[1000,1220,1600,1420],[0,560,560,760],[120,60,560,460],[540,0,720,290],[600,1400,800,1560]],way:{
  jp:{army:'선봉대',from:[[700,1500],[1010,1335]],at:[760,1290],to:[800,590],rear:[[690,420],[980,560]],gate:'주흘관',join:5,guard:12,more:['vfoot','vspear','vkat'],
   band:['vkat','vspear','vfoot','vfoot','vgun','vspear','vfoot','vgun','vfoot','vspear','vfoot','vkat']},
  al:{army:'새재 군사',from:[[690,420],[980,560]],at:[790,610],to:[700,1290],rear:[[700,1500],[1010,1335]],gate:'남쪽 진',join:5,guard:12,more:['rfoot','rfoot','rsword'],
   band:['rsword','rfoot','rfoot','rfoot','rbow','rfoot','rfoot','rbow','rfoot','rfoot','rsword','rsword']}}},
 // 깃발 싸움을 하지 않을 때의 달천 벌. 깃발 싸움 중의 돌격은 맨 아래 W
 dalcheon:{auto:'jp',duel:{al:'sinrip',jp:'soyoshi',at:[1090,940]},camp:[[340,380,850,540],[760,120,1050,310],[1350,1400,1880,1570],[1160,1630,1430,1780],[900,0,1120,130],[1090,1750,1290,1900]],way:{
  jp:{army:'쓰시마 군사',from:[[1200,1640],[1830,1470]],at:[1330,1310],to:[800,690],rear:[[600,470],[930,260]],gate:'조선군 진',join:5,guard:13,more:['dsfoot','dsspear','dskat'],
   band:['dskat','dsspear','dsfoot','dsfoot','dsgun','dsspear','dsfoot','dsgun','dsfoot','dsspear','dsfoot','dskat']},
  al:{army:'신립의 기마대',from:[[600,470],[930,260]],at:[860,650],to:[1330,1290],rear:[[1200,1640],[1830,1470]],gate:'쓰시마군 진',join:5,guard:18,more:['dafoot','dafoot','daride'],
   band:['daride','dafoot','dafoot','daride','dafoot','dahorse','dafoot','dabow','dafoot','daride','dafoot','dafoot']}}}};
let A=null,G=null,box=null,was=null,wait=T.first;
const rnd=(a,b)=>a+Math.random()*(b-a),dist=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)*1.25),sideOf=m=>R.mob[m.kind].side,mine=()=>SIDES.of(A.S),josa=(s,a,b)=>s+((s.charCodeAt(s.length-1)-44032)%28?a:b);
const safe=p=>G.map.camp.some(([a,b,c,d])=>p.x>a&&p.y>b&&p.x<c&&p.y<d),live=r=>G.men.filter(m=>!m.dead&&(!r||m.rush?.role===r));
const seen=m=>Math.abs(m.x-A.P.x)<620&&Math.abs(m.y-A.P.y)<400;
// ---------- 시작과 끝 ----------
const id=k=>R.mob[k+'@'+A.key]?k+'@'+A.key:k,other=s=>s==='jp'?'al':'jp';
// side 편이 돌격한다. by 가 있으면 플레이어가 북을 친 것이고, 그 둘레의 병사도 따라나선다
function begin(side,by){const M=MAP[A.key],q=M?.way[side];if(!q||G)return false;q.side=side;q.camp=M.camp;const foe=other(side);G={key:A.key,map:q,foe,by,t:-T.drum,men:[],me:0,held:0,n:0,phase:'drum',aid:0};
 const far=(L,p)=>[...L].sort((a,b)=>Math.hypot(b[0]-p.x,b[1]-p.y)-Math.hypot(a[0]-p.x,a[1]-p.y))[0],[x,y]=far(q.from,A.P);
 const near=(s,[X,Y],n)=>A.E.filter(m=>!m.dead&&sideOf(m)===s&&!R.mob[m.kind].boss&&!(m.mad>0)).sort((a,b)=>Math.hypot(a.x-X,a.y-Y)-Math.hypot(b.x-X,b.y-Y)).slice(0,n);
 const enlist=(m,role,extra)=>{m.rush={role,extra,home:[m.hx,m.hy],a:Math.random()*6.28,r:rnd(14,70),bias:rnd(-.25,.25)};m.vs=null;m.st='idle';G.men.push(m)};
 for(const m of near(q.side,q.at,q.join))enlist(m,'atk',0);if(by)for(const m of near(q.side,[by.x,by.y],4))if(!m.rush&&dist(m,by)<320)enlist(m,'atk',0);for(const m of near(foe,q.to,q.guard))enlist(m,'def',0);
G.enlist=enlist;G.far=far;
 q.band.forEach((k,i)=>{const m=extra(k,x,y,'atk');if(!i)m.rush.lead=1});G.n=live('atk').length;
 A.sign(by?'북을 울렸다':'북소리가 울린다');A.say(by?`${josa(q.army,'이','가')} 북소리를 듣고 모여요. 북이 멎으면 ${josa(q.gate,'으로','로')} 돌격해요`:mine()===q.side?`${josa(q.army,'이','가')} ${josa(q.gate,'으로','로')} 돌격할 준비를 해요. 함께 달려 나가세요`:`${josa(q.army,'이','가')} ${josa(q.gate,'으로','로')} 몰려올 거예요. 그 앞을 막으세요`,1);hud();return true}
function extra(k,x,y,role){const[a,b]=A.free(x+rnd(-46,46),y+rnd(-26,26),30),m=A.add(id(k),a,b);G.enlist(m,role,1);return m}
// 내가 낀 편으로 기울지 않게, 내가 깎은 만큼 상대의 뒷부대가 온다
function aid(){const a=T.aid;if(G.phase!=='go'||G.aid>=a.max||G.me<a.per*(G.aid+1))return;G.aid++;const q=G.map,s=other(mine()),atk=s===q.side,w=MAP[G.key].way[s],[x,y]=G.far(atk?q.from:q.rear,A.P);const lv=R.mob[id(w.more[0])].lv||0,n=a.men+Math.max(0,Math.min(a.plus,Math.floor((A.S.lv-lv)/a.over)));for(let i=0;i<n;i++){const m=extra(w.more[i%w.more.length],x,y,atk?'atk':'def');if(!i)m.rush.lead=1}if(atk)G.n+=n;G.long=(G.long||0)+a.more;
 A.say(`적의 뒷부대가 와요${G.aid>1?`(${G.aid}번째)`:''}`,1);if(G.aid===1)A.sign('적의 뒷부대가 온다')}
function finish(how){const q=G.map,s=mine(),atk=s===q.side,won=(how==='through')===atk,part=Math.min(1,G.me/T.xp.full);G.phase='back';G.t=0;
 A.sign(how==='through'?(atk?`${josa(q.gate,'을','를')} 뚫었다`:`${josa(q.gate,'이','가')} 뚫렸다`):atk?'돌격이 막혔다':`${josa(q.gate,'을','를')} 지켜 냈다`);
 A.say(how==='through'?(atk?`${josa(q.gate,'을','를')} 넘어섰어요. 뒤따르는 군사가 없어 곧 물러나요`:`적이 ${josa(q.gate,'을','를')} 넘어섰다가 물러나요. 군사를 다시 모아 막아야 해요`):atk?'살아남은 군사들이 물러나요. 곧 다시 모여요':'적이 물러나요. 숨을 고르고 다음 북소리를 기다리세요',1);
 if(part>=.1){const lv=Math.max(...q.band.map(k=>R.mob[k+'@'+G.key]?.lv||0)),x=R.xpOf(Math.round(R.foe(lv).xp*(won?T.xp.win:T.xp.lose)*part),A.S.lv,lv);A.exp(x);A.say(`함께 ${atk?'돌격한':'막아 낸'} 몫으로 경험치 +${x}`)}
 for(const m of G.men)if(m.rush){m.vs=null;m.st='idle';m.rush.role='home';m.rush.rest=0}for(const m of A.E)if(m.dead&&sideOf(m)&&!R.mob[m.kind].boss&&!m.rush?.extra)m.back=Math.min(m.back,m.dead+T.refill);hud()}
// 맵을 떠나거나 다 돌아갔을 때. 덤은 지우고 나머지는 제자리로
function clear(){if(!G)return;const g=G;G=null;wait=g.by?Math.max(wait,T.rest):T.gap;for(const m of g.men){if(!m.rush)continue;const h=m.rush.home;if(!m.rush.extra){[m.hx,m.hy]=h;if(A.key!==g.key&&!m.dead)[m.x,m.y]=h}m.gone_=m.rush.extra;m.rush=null}
 if(A.key===g.key)A.E=A.E.filter(m=>!m.gone_);else A.sweep(g.key,m=>!m.gone_);hud()}
// ---------- 병사 한 사람 ----------
function hit(t){const k=R.mob[t.kind],up=1+(sideOf(t)===mine()?G.aid*T.aid.wind:0)+(G.cheer&&sideOf(t)!==G.cheer?.15:0);t.hot=.12;if(seen(t))A.FX.push({k:'spark',x:t.x,y:t.y-28,t:0,life:.16});A.wound(t,k.hp*rnd(...T.blow)*(t.rush?.role==='atk'?T.wall:1)*up,0);if(t.hp<=0){A.shared(t);t.st='idle'}}
function mob(m,dt){const q=m.rush;if(q?.role==='duel')return CHARGE.duel?CHARGE.duel.mob(m,dt):false;if(!q||!G)return false;if(m.dead){if(q.extra)m.back=1e9;else{[m.hx,m.hy]=q.home;m.rush=null}return false}
 const k=R.mob[m.kind],P=A.P,pal=k.side===mine(),far=dist(m,P);
 // 나를 노리는 것은 몇 사람뿐이고, 진영과 샛길에 있는 사람은 먼저 치지 않는다. 얻어맞으면 누구든 돌아본다
 if(!pal){const hurt=m.mad>3;if(!hurt&&m.vs&&!m.vs.dead&&sideOf(m.vs)!==k.side)m.mad=0;else if(m.mad>0&&!P.down&&(hurt?far<330:far<150&&!safe(P)))return false;m.mad=0;
  if(!P.down&&far<k.sight*.85&&!safe(P)&&!(m.vs&&!m.vs.dead)&&q.role!=='home'&&!A.E.some(o=>!o.dead&&sideOf(o)&&sideOf(o)!==k.side&&dist(m,o)<far)&&G.men.filter(o=>o!==m&&!o.dead&&o.mad>0).length<T.on){m.mad=3;m.st='idle';return false}}
 m.hx=m.x;m.hy=m.y;m.hot=Math.max(0,m.hot-dt);if(m.burn||m.slow||m.net){A.ail(m,dt);if(m.dead)return true;if(m.slow)dt*=.65}if(m.stun>0){m.stun-=dt;m.go=0;return true}m.cool-=dt;if(q.kn>0)q.kn-=dt;
 const t=m.vs,shoot=k.m==='shoot';
 if(m.st==='wind'){m.go=0;if(!t||t.dead){m.st='idle';return true}if((m.w-=dt)<=0){const x=t.x-m.x,y=t.y-m.y,l=Math.hypot(x,y)||1;m.st='hit';m.w=.28;m.did=0;if(shoot||m.up)m.d=A.face(x,y);else{A.aim(m,x/l,y/l);if(seen(m))A.trail(m,A.foeMove(m),.26,k.wear.right)}}return true}
 if(m.st==='hit'){m.w-=dt;if(!m.did&&m.w<.18){m.did=1;if(t&&!t.dead){const x=t.x-m.x,y=t.y-m.y,l=Math.hypot(x,y)||1;if(shoot){const v=k.gun?420:300;A.shot({x:m.x,y:m.y-28,vx:x/l*v,vy:y/l*v,left:l-8,seen:new Set(),from:m,gun:k.gun,air:1});if(k.gun&&seen(m))A.FX.push({k:'smoke',x:m.x+x/l*34,y:m.y-28+y/l*24,t:0,life:.7});hit(t)}else if(l<k.range+24)hit(t)}}if(m.w<=0){m.st='idle';m.cool=rnd(.8,1.5)}return true}
 const home=q.role==='home';m.look=(m.look??0)-dt;
 if(home||G.phase==='drum')m.vs=null;else if(m.look<=0||t?.dead){m.look=rnd(.35,.6);let b=null,l=shoot?k.range+10:135;for(const o of A.E){const s=sideOf(o);if(o.dead||!s||s===k.side||R.mob[o.kind].boss)continue;const d=dist(m,o)+(o===t?-24:0);if(d<l&&(o===t||clearTo(m,o))){l=d;b=o}}m.vs=b}
 const v=m.vs;let X,Y,sp=k.sp*(home?.9:1.2);
 if(v){X=v.x-m.x;Y=v.y-m.y;const l=Math.hypot(X,Y)||1;if(l<=(m.up&&!shoot?46:k.range-3)){m.go=0;m.d=A.face(X,Y);if(m.up)A.turn(m,X,Y,dt);if(m.cool<=0){m.st='wind';m.w=k.wind;m.nth=(m.nth||0)+1;m.tl=0}return true}}
 else{const[gx,gy]=home?q.home:q.role==='def'||G.phase==='go'?G.map.to:G.map.at,r=home?0:q.r,x=gx+Math.cos(q.a)*r-m.x,y=gy+Math.sin(q.a)*r*.7-m.y,l=Math.hypot(x,y),d=Math.hypot(gx-m.x,gy-m.y);
  if(l<12||q.rest&&d<(home?60:100)){m.go=0;q.rest=1;const o=q.role==='def'?G.map.at:G.map.to;m.d=A.face(o[0]-m.x,o[1]-m.y);if(home&&!q.extra){[m.hx,m.hy]=q.home;m.rush=null}return true}
  if(d>80){[X,Y]=WAR.toward(fieldTo(gx,gy),m.x|0,m.y|0);const c=Math.cos(q.bias),s=Math.sin(q.bias);[X,Y]=[X*c-Y*s,X*s+Y*c]}else{X=x;Y=y;if((q.slow=(q.slow||0)+dt)>2.5){q.slow=0;q.rest=1}}}
 if(m.net>0){m.go=0;return true}
 if(q.kn>0){X=q.kx;Y=q.ky}let l=Math.hypot(X,Y)||1;X/=l;Y/=l;if(!(q.kn>0))for(const n of A.E)if(n!==m&&!n.dead&&Math.abs(n.x-m.x)<20&&Math.abs(n.y-m.y)<14){X+=(m.x-n.x)*.04;Y+=(m.y-n.y)*.05}
 const D=CHARGE.duel?.state;if(D&&!(q.kn>0)&&(D.phase==='face'||D.phase==='bout'))for(const n of[D.al,D.jp]){const f=dist(m,n);if(f<95&&f>1){X+=(m.x-n.x)/f*1.1;Y+=(m.y-n.y)/f*1.1}}   // 일기토 둘레를 비켜 간다
 l=Math.hypot(X,Y)||1;
 m.t+=dt;m.go=1;m.d=A.face(X,Y);const ox=m.x,oy=m.y,ok=A.step(m,X/l*sp*dt,Y/l*sp*.9*dt);if(m.up)A.trot(m,X,Y,dt,Math.hypot(m.x-ox,(m.y-oy)*1.2),1);if(!ok&&!(q.kn>0)){const a=Math.random()*6.28;q.kn=.3;q.kx=Math.cos(a);q.ky=Math.sin(a)}return true}
const fieldTo=(x,y)=>{const F=G.way??={},id=x+','+y;return F[id]??=(([a,b])=>WAR.field(a|0,b|0))(A.free(x,y,8))};
// 담과 벼랑 너머의 적은 못 본 것으로 친다
function clearTo(a,b){const{w,o}=A.nav(),n=Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/8);for(let i=1;i<n;i++){const x=a.x+(b.x-a.x)*i/n,y=a.y+(b.y-a.y)*i/n;if(o[(y>>3)*w+(x>>3)])return false}return true}
// ---------- 한 순간씩 ----------
function tick(dt){if(A.key!==was){if(G)clear();was=A.key;wait=T.first}const q=MAP[A.key];if(WAR.on)return warTick(dt);if(WAR.state)return hud();if(!q)return;
 if(!G){if(ON.auto&&(wait-=dt)<=0)begin(q.auto);return}G.t+=dt;
 step(dt,G.map);hud()}
function step(dt,q){if(G.phase==='drum'){if(((G.beat=(G.beat||0)-dt))<=0){G.beat=G.by?.65:1.3;const c=G.by||{x:q.at[0],y:q.at[1]};A.FX.push({k:'ring',x:c.x,y:c.y,t:0,life:.9,r:90,c:'#e8a060'})}if(G.t>=0){G.phase='go';for(const m of G.men)if(m.rush)m.rush.rest=0;A.sign('돌격!');A.shake(.25);CHARGE.duel?.field(MAP[G.key].duel)}}
 else if(G.phase==='go'){const L=live('atk'),to={x:q.to[0],y:q.to[1]},in_=L.filter(m=>dist(m,to)<120).length,left=A.E.filter(m=>!m.dead&&sideOf(m)===G.foe&&dist(m,to)<150).length,def=left>0&&in_<left*T.over||in_<T.push&&mine()===G.foe&&!A.P.down&&dist(A.P,to)<130;
  aid();G.held=in_>=3&&!def?G.held+dt:Math.max(0,G.held-dt);if(L.length<=T.few)finish('broken');else if(G.held>=T.hold)finish('through');else if(G.t>T.last+(G.long||0))finish('late')}
 else{const L=A.E.filter(m=>m.rush&&m.rush.role!=='duel');for(const m of L)if(m.rush.extra&&(m.dead>6||!m.dead&&(Math.hypot(m.x-m.rush.home[0],m.y-m.rush.home[1])<70||G.t>8&&!seen(m))))m.gone_=1;if(L.some(m=>m.gone_))A.E=A.E.filter(m=>!m.gone_);if(!L.some(m=>m.rush)||G.t>40&&!L.some(m=>m.rush&&seen(m))||G.t>90)clear()}}
// 적과 싸우며 깎은 몫(적 몇 사람만큼인지)
function mark(m,d){if(WAR.on){const g=WAR.on;if(sideOf(m)!==g.me)g.work=(g.work||0)+d/R.mob[m.kind].hp}else if(G&&G.phase!=='back'&&sideOf(m)&&sideOf(m)!==mine())G.me+=d/R.mob[m.kind].hp}
// ---------- 그림과 상태 창 ----------
const flags=()=>WAR.on?A.E.filter(m=>m.dash&&!m.dash.home&&!m.dead):G&&G.phase!=='back'?G.men.filter(m=>!m.dead&&m.rush?.role==='atk'):[];
function over(g,cx,cy,clock){for(const m of flags()){const x=Math.round(m.x-cx),y=Math.round(m.y-cy)-(m.up?98:66)-(m.hp<R.mob[m.kind].hp?8:0),n=(m.rush||m.dash).lead?16:9,c=sideOf(m)==='jp'?'#c84830':'#4a86c8';if(x<-30||y<-10||x>g.canvas.width+30||y>g.canvas.height+30)continue;
 g.fillStyle='#17110e';g.fillRect(x-1,y-n-4,3,n+5);g.fillStyle='#b09060';g.fillRect(x,y-n-3,1,n+3);for(let i=0;i<n;i++){const v=Math.round(Math.sin(clock*7-i*.5+m.hx)),h=Math.max(2,Math.round((n-i)*.62));g.fillStyle='#17110e';g.fillRect(x+2+i,y-n-4+v,1,h+2);g.fillStyle=c;g.fillRect(x+2+i,y-n-3+v,1,h)}}}
const el=(t,s)=>{const e=document.createElement(t);if(s)e.textContent=s;return e},text=(e,s)=>{if(e._t!==s){e._t=s;e.textContent=s}};
function hud(){if(!box){box=el('div');box.id='rush';box.hidden=true;box.append(el('b'),el('p'),el('i'),el('p'));box.children[2].append(el('u'));document.body.append(box)}if(WAR.on)return warHud();box.classList.remove('w');box.hidden=!G||G.phase==='back';if(box.hidden)return;const[a,b,i,c]=box.children,q=G.map,L=live('atk').length,atk=mine()===q.side;box.className=q.side;
 text(a,G.t<0?`북소리. ${Math.ceil(-G.t)}초 뒤 돌격`:`${q.army}의 돌격`);text(b,`돌격대 ${L}/${G.n}명`);i.firstChild.style.width=L/G.n*100+'%';text(c,G.held>1?(atk?`${josa(q.gate,'을','를')} 뚫는 중이에요`:`${josa(q.gate,'이','가')} 뚫리고 있어요`):atk?`함께 ${josa(q.gate,'을','를')} 넘으세요`:`${q.gate} 앞에서 막으세요`)}
// ---------- 깃발 싸움 중의 돌격(동민, 2026-12-27: "달천벌에도 한번 넣어줘"). 한 무리가 진영에서 나와 깃발 하나로 달려든다 ----------
// 적은 저절로, 우리 편은 플레이어가 북을 쳐야 돌격한다. 돌격대로 나온 병사는 쓰러져도 사기를 깎지 않고, 끝나면 돌아가 사라진다. war.js 의 병사는 m.dash 를 보고 움직인다
const W={first:35,gap:55,  // 싸움이 시작되고 적의 첫 북까지, 적의 돌격이 끝나고 다음 북까지
 drum:7,last:48,           // 북, 달리는 시간
 wind:{jp:.3,al:.05},      // 내가 마흔 명을 쓰러뜨리면 상대 편 병사의 한 대가 이만큼 세진다. 조선군 편이 이기기 쉬워 쓰시마군을 더 세게 했다
 me:8,foe:8,max:18,per:.8,// 우리 돌격대, 적 돌격대, 많아야. 내가 적을 per 명 몫 깎을 때마다 다음 적 돌격대가 한 명씩 는다
 join:4,                   // 같이 달리는 본래 병사
 band:{al:['off','ride','foot','ride','foot','bow','foot','ride'],jp:['kat','spear','foot','kat','gun','spear','foot','spear']}};
function warBegin(s,by){const g=WAR.on;if(!g||g.t<0)return false;g.dash??={};if(g.dash[s])return false;const b=WAR.SIDE[s],foe=other(s),own=s===g.me,p=by||b,near=(a,c)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(c.x-p.x,c.y-p.y);
 const f=[...g.flag].filter(f=>f.own===foe).sort(near)[0]||[...g.flag].filter(f=>f.own!==s).sort(near)[0]||[...g.flag].sort(near)[0],i=g.flag.indexOf(f),n=own?W.me:Math.min(W.max,W.foe+Math.floor((g.work||0)/W.per));if(!own)g.work=0;
 const q=g.dash[s]={s,f,i,by,n,t:-W.drum,men:[]};for(let j=0;j<n;j++){const r=W.band[s][j%8],m=WAR.enter({n:'돌격대',side:s,kind:`war_${s}_${r}`,sq:9,j,k:0,d:0,p:0});m.dash={i,extra:1,wait:1,lead:!j};q.men.push(m)}
 for(const m of A.E.filter(m=>m.war&&!m.dead&&!m.dash&&!R.mob[m.kind].lead&&sideOf(m)===s).sort((a,c)=>dist(a,f)-dist(c,f)).slice(0,W.join))m.dash={i};
 A.sign(by?'북을 울렸다':'적의 북소리가 울린다');A.say(own?`돌격대 ${n}명이 모여요. 북이 멎으면 ${f.n}으로 돌격해요`:`적 돌격대 ${n}명이 ${f.n}으로 몰려올 거예요`,1);return true}
function warTick(dt){const g=WAR.on;if(g.t<0)return;g.dash??={};const e=other(g.me);if(ON.auto&&!g.dash[e]){g.beat_=(g.beat_??W.first)-dt;if(g.beat_<=0){g.beat_=W.gap;warBegin(e)}}
 for(const s of['al','jp']){const q=g.dash[s];if(!q)continue;const was=q.t;q.t+=dt;if(q.t<0){if((q.beat=(q.beat||0)-dt)<=0){q.beat=q.by?.65:1.3;const c=q.by||WAR.SIDE[s];A.FX.push({k:'ring',x:c.x,y:c.y,t:0,life:.9,r:90,c:'#e8a060'})}continue}
  if(was<0){for(const m of q.men)m.dash.wait=0;A.sign('돌격!');A.shake(.2)}
  if(!q.done&&(q.t>W.last||!q.men.some(m=>!m.dead))){q.done=q.t;const got=q.f.own===s,own=s===g.me;A.say(got?`${own?'우리':'적'} 돌격대가 ${q.f.n}을 차지했어요`.replace('귀을','귀를').replace('데을','데를'):own?'우리 돌격이 막혔어요':'적의 돌격을 막아 냈어요',1);for(const m of A.E)if(m.dash&&sideOf(m)===s){if(m.dash.extra){m.dash.home=1;m.vs=null;m.follow=0}else m.dash=null}}
  if(q.done){const b=WAR.SIDE[s];for(const m of q.men)if(!m.dead&&(Math.hypot(m.x-b.x,m.y-b.y)<170||q.t>q.done+4&&!seen(m)))m.gone_=1;A.E=A.E.filter(m=>!m.gone_);if(!q.men.some(m=>!m.dead&&!m.gone_)||q.t>q.done+40){A.E=A.E.filter(m=>!(m.dash?.extra&&!m.dead&&sideOf(m)===s));delete g.dash[s]}}}
 hud()}
function warHud(){const g=WAR.on,L=Object.values(g.dash||{}).filter(q=>!q.done),q=L.find(q=>q.s!==g.me)||L[0];box.hidden=!q;if(!q)return;const[a,b,i,c]=box.children,n=q.men.filter(m=>!m.dead).length,own=q.s===g.me;box.className=q.s+' w';text(a,q.t<0?`${own?'우리':'적의'} 북소리. ${Math.ceil(-q.t)}초 뒤 돌격`:`${own?'우리 편':'적'}의 돌격`);text(b,`돌격대 ${n}/${q.n}명`);i.firstChild.style.width=n/q.n*100+'%';text(c,own?`함께 ${q.f.n}으로 달리세요`:`${q.f.n}을 지키세요`.replace('귀을','귀를').replace('데을','데를'))}
// 북이 볼 것: 우리 편이 지금 돌격하고 있는지, 북이 울리는 중인지
const mineOn=()=>WAR.on?WAR.on.dash?.[WAR.on.me]||null:G,beating=()=>{const q=mineOn();return!!q&&(WAR.on?q.t<0:G.phase==='drum')};
self.CHARGE={ON,W,stop(){if(G)clear();CHARGE.duel?.clear()},gust:s=>{const g=WAR.on;return g&&ON.auto&&s!==g.me?1+W.wind[s]*Math.min(1,g.you.k/40):1},war:warBegin,mineOn,beating,T,MAP,begin,get A(){return A},init(a){A=a;hud()},mob,cheer(s){if(G)G.cheer=s},tick(dt){tick(dt);CHARGE.duel?.tick(dt);CHARGE.more?.tick(dt)},mark,over(g,cx,cy,c){over(g,cx,cy,c);CHARGE.duel?.over(g,cx,cy);CHARGE.more?.over(g,cx,cy,c)},hit(t){if(!G||!t.rush||G.phase!=='go')return false;hit(t);return true},drum(s=MAP[A.key]?.auto){return begin(s)},men:flags,get state(){return G},get wait(){return wait}};
}
