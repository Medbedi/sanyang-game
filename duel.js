"use strict";
// 일기토(동민, 2026-12-27: "소 요시토시도 자리에서 달려나가게해줘, 일기토 보고싶다. 나중에 없앨거니까"). 돌격이 시작되면 두 장수가 자리를 떠나 들 가운데서 맞붙는다. drum.js 다음에 읽는다.
// 끄기: charge.js 의 ON.duel 을 0 으로 한다. 아예 없애려면 이 파일과 index.html 의 한 줄을 지운다. 그러면 장수들은 예전처럼 제자리를 지킨다.
// 보통의 들에서는 진 쪽이 물러나 제자리로 돌아가고, 깃발 싸움에서는 진 쪽이 쓰러진 것으로 쳐서 사기가 꺾인다. 맞붙는 동안 플레이어는 두 장수를 때리지 못한다.
if(self.CHARGE?.ON.duel){
const C=CHARGE,R=RULES,T={
 face:3.4,          // 마주 서서 이름을 대는 시간
 low:.28,           // 생명력이 이만큼 남으면 진다
 pass:[.03,.115],   // 스쳐 지나며 부딪칠 때 이긴 쪽, 진 쪽이 깎이는 몫
 bow:[.6,.07],      // 화살이 맞을 확률과 몫
 stab:[.5,.09],     // 창이 닿을 확률과 몫
 gallop:250,run:128};
const LINE={al:['조선의 신립이다. 이름을 대라.','물러가 네 주인에게 전하라.','강이 뒤에 있다. 여기서 더는 못 물러난다.'],jp:['쓰시마의 소 요시토시. 길을 여시오.','길은 열렸다. 앞으로 가라.','여기서 죽을 수는 없다. 물러난다.']};
let D=null,told=0;
const A=()=>C.A,rnd=(a,b)=>a+Math.random()*(b-a),dist=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)*1.25),side=m=>R.mob[m.kind].side,other=m=>m===D.al?D.jp:D.al,seen=m=>Math.abs(m.x-A().P.x)<620&&Math.abs(m.y-A().P.y)<400,josa=(s,a,b)=>s+((s.charCodeAt(s.length-1)-44032)%28?a:b);
function start(al,jp,at,war){if(D||!al||!jp||al.dead||jp.dead||al.mad>3||jp.mad>3)return false;D={key:A().key,al,jp,at,war,t:0,phase:'run',n:0,talk:null};
 for(const m of[al,jp]){m.rush={role:'duel',real:m.hp};m.vs=null;m.st='idle';m.trick=null;m.mad=0;m.ok=0;if(m.dash)m.dash=null}
 A().say(`${josa(R.mob[jp.kind].n,'이','가')} 자리를 떠나 달려 나와요. ${R.mob[al.kind].n}도 말을 몰아 마주 나가요`,1);return true}
// 들에서 저절로: 돌격이 시작될 때 charge.js 가 부른다
function field(q){if(!q)return;const f=id=>A().E.find(m=>m.kind===id&&!m.dead&&!m.rush);start(f(q.al),f(q.jp),q.at,0)}
function free(m){if(!m?.rush||m.rush.role!=='duel')return;if(!D.war&&!m.dead)m.hp=m.rush.real;m.rush=null;m.st='idle';m.cool=1;m.mad=0;m.an=m.an}
function clear(){if(!D)return;const away=A().key!==D.key;for(const m of[D.al,D.jp]){free(m);if(away&&!D.war){m.x=m.hx;m.y=m.hy}}D=null}
function hurt(m,q){m.hp=Math.max(1,m.hp-R.mob[m.kind].hp*q);m.hot=.12;if(seen(m)){self.SND?.fray?.(m);A().FX.push({k:'spark',x:m.x,y:m.y-(m.up?46:30),t:0,life:.2});if(q>.08)A().shake(.12)}}
const spark=(a,b)=>{if(seen(a))for(const i of[0,.05,.1])A().FX.push({k:'spark',x:(a.x+b.x)/2+rnd(-8,8),y:(a.y+b.y)/2-34+rnd(-8,8),t:-i,life:.2})};
function next(){D.n++;D.bt=0;D.hit=0;D.kind=D.n%3===2?'bow':'pass';const a=D.al,j=D.jp;let x=j.x-a.x,y=j.y-a.y;const l=Math.hypot(x,y)||1;x/=l;y/=l;let X=j.x+x*170-y*22,Y=j.y+y*130+x*22;const[cx,cy]=D.at,c=Math.hypot(X-cx,Y-cy);if(c>230){X=cx+(X-cx)/c*230;Y=cy+(Y-cy)/c*230}[X,Y]=A().free(X,Y,20);D.go={x:X,y:Y}}
function tick(dt){if(!D)return;if(A().key!==D.key||D.war&&!WAR.on){clear();return}D.t+=dt;if(D.talk&&(D.talk.t-=dt)<=0)D.talk=null;
 if(D.al.dead||D.jp.dead){clear();return}
 if(D.phase==='run'){if(D.al.ok&&D.jp.ok||D.t>30){D.phase='face';D.t=0;A().sign('일기토');D.talk={m:D.al,s:LINE.al[0],t:1.7}}}
 else if(D.phase==='face'){if(D.t>1.7&&!D.said){D.said=1;D.talk={m:D.jp,s:LINE.jp[0],t:1.7}}if(D.t>T.face){D.phase='bout';D.t=0;next()}}
 else if(D.phase==='bout'){D.bt+=dt;const lose=[D.al,D.jp].filter(m=>m.hp<=R.mob[m.kind].hp*T.low).sort((a,b)=>a.hp/R.mob[a.kind].hp-b.hp/R.mob[b.kind].hp)[0]||(D.t>70?[D.al,D.jp][Math.random()*2|0]:null);if(lose){finish(lose);return}if(D.bt>(D.kind==='pass'?1.9:2.1))next()}
 else if(D.phase==='end'&&(D.t>40||D.t>3&&[D.al,D.jp].every(m=>!m.rush)))clear()}
function finish(lose){const win=other(lose),a=A(),n=R.mob[win.kind].n,l=R.mob[lose.kind].n;D.phase='end';D.t=0;D.lose=lose;D.win=win;D.talk={m:D.war?win:lose,s:LINE[side(D.war?win:lose)][D.war?1:2],t:3};for(const m of[lose,win]){m.st='idle';m.ok=0}
 a.sign(`${josa(n,'이','가')} 이겼다`);a.say(`${josa(n,'이','가')} 일기토에서 ${josa(l,'을','를')} 물리쳤어요`,1);a.FX.push({k:'ring',x:win.x,y:win.y-4,t:0,life:.8,r:80,c:'#ffd648'});C.cheer?.(side(win));
 if(D.war){const m=lose;clear();m.hp=0;m.by=win.man;m.gave=0;m.dead=.001;m.taken=1;a.astray(m)}}
// 한 걸음. far 면 길 찾기를 쓴다
function go(m,x,y,sp,dt,far){const a=A();let X=x-m.x,Y=y-m.y;if(far&&Math.hypot(X,Y)>90)[X,Y]=WAR.toward(WAR.field(...D.way??=a.free(D.at[0],D.at[1],8).map(v=>v|0)),m.x|0,m.y|0);const l=Math.hypot(X,Y)||1;m.t+=dt;m.go=1;m.d=a.face(X,Y);const ox=m.x,oy=m.y,ok=a.step(m,X/l*sp*dt,Y/l*sp*.9*dt);if(m.up)a.trot(m,X,Y,dt,Math.hypot(m.x-ox,(m.y-oy)*1.2),1);return ok}
const look=(m,o,dt)=>{m.go=0;m.d=A().face(o.x-m.x,o.y-m.y);if(m.up)A().turn(m,o.x-m.x,o.y-m.y,dt)};
function swing(m,o){m.st='hit';m.w=.28;const x=o.x-m.x,y=o.y-m.y,l=Math.hypot(x,y)||1;if(m.up)m.d=A().face(x,y);else{A().aim(m,x/l,y/l);if(seen(m))A().trail(m,A().foeMove(m),.26,R.mob[m.kind].wear.right)}}
function mob(m,dt){if(!D||m!==D.al&&m!==D.jp){m.rush=null;return false}if(m.dead)return false;m.mad=0;m.me=0;m.burn=m.slow=m.net=null;m.stun=0;m.vs=null;m.hot=Math.max(0,(m.hot||0)-dt);const o=other(m),rides=m===D.al,k=R.mob[m.kind];
 if(m.st==='hit'&&(m.w-=dt)<=0)m.st='idle';
 if(D.phase==='run'){const s=rides?-1:1,x=D.at[0]+s*78,y=D.at[1]+s*30;if(m.ok||Math.hypot(x-m.x,y-m.y)<14){m.ok=1;look(m,o,dt)}else if(!go(m,x,y,rides?190:150,dt,1)&&(m.jam=(m.jam||0)+dt)>1.5){m.jam=0;[m.x,m.y]=A().free(m.x+rnd(-20,20),m.y+rnd(-20,20),10)}return true}
 if(D.phase==='face'){look(m,o,dt);return true}
 if(D.phase==='bout'){const d=dist(m,o);
  if(D.kind==='pass'){if(rides){if(Math.hypot(D.go.x-m.x,D.go.y-m.y)>16&&D.bt>.25)go(m,D.go.x,D.go.y,T.gallop,dt);else look(m,o,dt);
    if(!D.hit&&(d<50||D.bt>1.2&&d<90)){D.hit=1;const w=Math.random()<.5;swing(m,o);swing(o,m);spark(m,o);hurt(m,T.pass[w?0:1]);hurt(o,T.pass[w?1:0])}}
   else if(m.st!=='hit'){if(D.bt>.9&&!D.hit&&d>60)go(m,o.x,o.y,T.run,dt);else look(m,o,dt)}}
  else if(rides){look(m,o,dt);if(!D.shot_&&D.bt>.55){D.shot_=D.n;const x=o.x-m.x,y=o.y-m.y,l=Math.hypot(x,y)||1;m.st='hit';m.w=.28;A().shot({x:m.x,y:m.y-52,vx:x/l*340,vy:(y+24)/l*340,left:l-6,seen:new Set(),from:m,air:1});D.land=D.bt+l/340}
   if(D.land&&D.bt>=D.land){D.land=0;if(Math.random()<T.bow[0])hurt(o,T.bow[1]);else spark(o,o)}if(D.bt<.1)D.shot_=0}
  else if(m.st!=='hit'){if(d>54)go(m,o.x,o.y,T.run,dt);else{look(m,o,dt);if(!D.hit&&D.bt>.8){D.hit=1;swing(m,o);if(Math.random()<T.stab[0])hurt(o,T.stab[1]);else spark(m,o)}}}
  return true}
 // 끝난 뒤: 진 쪽은 곧장, 이긴 쪽은 잠깐 섰다가 제자리로
 if(D.t<(m===D.lose?.6:2.6)){look(m,o,dt);return true}const f=m.rush;if(Math.hypot(m.hx-m.x,m.hy-m.y)<26||D.t>38){free(m);return true}
 const F=WAR.field(...(f.way??=A().free(m.hx,m.hy,8).map(v=>v|0))),[X,Y]=Math.hypot(m.hx-m.x,m.hy-m.y)>60?WAR.toward(F,m.x|0,m.y|0):[m.hx-m.x,m.hy-m.y];go(m,m.x+X*50,m.y+Y*50,rides?170:140,dt);return true}
function over(g,cx,cy){if(!D)return;g.font='12px G11,sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#120d0a';
 if(D.phase==='face'||D.phase==='bout')for(const m of[D.al,D.jp]){const x=Math.round(m.x-cx),y=Math.round(m.y-cy)-(m.up?124:92)-(m===D.al&&Math.abs(D.al.x-D.jp.x)<100&&Math.abs(D.al.y-124-D.jp.y+92)<26?28:0),w=64,h=Math.max(0,(m.hp/R.mob[m.kind].hp-T.low)/(1-T.low));g.fillStyle='#120d0a';g.fillRect(x-w/2-1,y-1,w+2,7);g.fillStyle='#3a2a24';g.fillRect(x-w/2,y,w,5);g.fillStyle=m===D.al?'#7fb4d8':'#d8684c';g.fillRect(x-w/2,y,Math.round(w*h),5);const s=R.mob[m.kind].n;g.strokeText(s,x,y-5);g.fillStyle='#f0e6c8';g.fillText(s,x,y-5)}
 if(D.talk){const m=D.talk.m,s=D.talk.s,w=Math.ceil(g.measureText(s).width)+16,x=Math.round(m.x-cx),y=Math.round(m.y-cy)-(m.up?168:136);g.fillStyle='#17110e';g.fillRect(x-w/2-1,y-1,w+2,24);g.fillStyle='#e8dcc0';g.fillRect(x-w/2,y,w,22);g.fillStyle='#17110e';g.fillRect(x-3,y+22,7,4);g.fillStyle='#e8dcc0';g.fillRect(x-2,y+21,5,4);g.fillStyle='#2b1a22';g.fillText(s,x,y+15)}}
function no(){const t=performance.now();if(t-told>4000){told=t;A().say('일기토에는 끼어들 수 없어요')}}
C.duel={T,start,field,clear,tick,mob,over,no,get state(){return D}};
}
