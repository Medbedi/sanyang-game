"use strict";
// 달천 벌의 깃발 싸움. NPC 병사가 양편으로 나뉘어 깃발 셋을 뺏고, 플레이어는 제 나라 편으로 끼어든다. lords.js 다음, game.js 앞에 읽는다.
// 숫자는 맨 위의 표(T, ROLE, SQUAD, FLAG)만 고치면 된다. 병사의 판단(plan, soldier)은 화면을 몰라서, 나중에 NPC 자리에 사람이 들어와도 그대로 쓸 수 있다.
// 끝나면 들은 원래의 사냥터로 돌아간다. 싸움의 결과로 모두의 세계가 바뀌지는 않는다.
{
const R=RULES,KEY='dalcheon',{mk,wear:w}=LANDS;
const T={
 morale:240,        // 한 편의 사기. 0이 되면 진다
 dead:1,lead:15,    // 병사 한 사람, 장수가 쓰러질 때 깎이는 사기
 bleed:.32,         // 깃발이 하나 모자랄 때마다 1초에 깎이는 사기
 time:600,          // 길어도 이 시간(초)이면 끝나고, 사기가 많이 남은 편이 이긴다
 ready:6,wave:9,    // 시작까지, 쓰러진 병사들이 함께 다시 나오는 간격
 down:5,            // 내가 쓰러졌을 때 다시 나오기까지
 ring:105,take:12,  // 깃발 둘레, 세 사람이 더 많을 때 빈 깃발을 제 것으로 만드는 데 걸리는 시간
 me:2,              // 깃발을 다툴 때 나를 몇 사람으로 치는지
 blow:.15,          // 병사의 한 대가 상대 생명력에서 깎는 몫
 hurt:.72,          // 병사가 나를 칠 때의 세기
 general:.55,       // 사기가 이만큼 남으면 장수가 나선다
 rally:[230,5,28,45],   // 부르는 거리, 사람 수, 따라다니는 시간, 다시 부르기까지
 pt:{kill:10,help:4,flag:30,hold:5,lead:60,die:0},   // 전공
 xp:{kill:.4,win:12,lose:7,full:90}};   // 경험치. kill 은 사냥할 때의 몇 배인지, win 과 lose 는 끝났을 때 비슷한 상대 몇 명 값인지, full 은 다 받는 데 드는 전공. 사냥(한 시간에 300명)과 비슷한 빠르기로 맞췄다
const FLAG=[{id:'w',n:'갈대 둔덕',x:560,y:1370},{id:'c',n:'들 가운데',x:1100,y:950},{id:'e',n:'솔숲 어귀',x:1640,y:530}];
const SIDE={al:{n:'조선군',x:590,y:455,c:'#7fb4d8',d:'#2c4c74',army:'신립의 군사'},jp:{n:'쓰시마군',x:1610,y:1475,c:'#e08a70',d:'#7c2c20',army:'소 요시토시의 군사'}},foeOf=s=>s==='al'?'jp':'al';
// 말이 빠지는 무논(dalcheon.py 와 같은 자리). 말 탄 사람만 느려진다
const MUD=[[820,1150,200,74],[1380,750,200,74],[790,900,120,50],[1410,1000,120,50],[1130,1220,130,50],[1070,680,130,50]],mud=(x,y)=>MUD.some(([a,b,p,q])=>((x-a)/p)**2+((y-b)/q)**2<.8);
// 병사 [종류, 이름, 싸우는 법, 차림, 다른 점]
const ROLE={al:{foot:['군졸','spear',w.soldier],bow:['궁수','bow',w.archer],off:['군관','sword',w.off],ride:['기마병','ride',w.sol]},
 jp:{foot:['졸병','spear',w.light],spear:['창병','spear',w.yari],gun:['조총병','gun',w.gun],kat:['무사','sword',w.kat]}};
// 네 대. 한 대는 다섯 사람이고 함께 움직인다
const SQUAD={al:[['off','foot','foot','bow','ride'],['off','foot','foot','bow','bow'],['off','foot','foot','bow','ride'],['off','foot','foot','bow','ride']],
 jp:[['kat','spear','foot','gun','gun'],['kat','spear','spear','foot','gun'],['kat','kat','spear','foot','gun'],['kat','spear','foot','foot','gun']]};
const EDGE={al:1,jp:1};   // 두 편의 균형을 맞추는 값. 단단한 정도에 곱한다
const NAME={al:'막동 돌쇠 개똥 억수 만복 칠성 삼돌 판석 덕배 바우 용이 봉수 점백 순돌 을룡 천석 복남 갑돌 두만 끝동 천수 말복 석이 학수'.split(' '),jp:'겐타 야스케 고로 사부로 진파치 도라지로 마고시치 규베에 이치조 헤이하치 간스케 기치지 덴조 로쿠로 한조 신고 다케조 모스케 소하치 긴지 요헤이 구마조 도키치 슌로쿠'.split(' ')};
const kind=(s,r)=>'war_'+s+'_'+r,LEAD={al:'war_sinrip',jp:'war_soyoshi'};
// 병사의 세기는 끼어든 사람의 레벨을 따른다. 그래서 누구나 비슷한 싸움을 한다
function arm(lv){for(const s in ROLE)for(const[r,[n,way,wr]]of Object.entries(ROLE[s])){const id=kind(s,r);mk(id,s,n,lv,way,wr);const k=R.mob[id];delete k.call;k.war=1;k.pow=k.atk/R.foe(lv).atk;k.hp=Math.round(k.hp*EDGE[s]);k.atk=Math.round(k.atk*T.hurt);k.xp=Math.round(k.xp*T.xp.kill);k.late=1e9}
 for(const[s,from]of[['al','sinrip'],['jp','soyoshi']]){const f=R.foe(lv),{foot,...o}=R.mob[from];R.mob[LEAD[s]]={...o,lv,boss:0,war:1,lead:1,pow:1.5,hp:Math.round(f.hp*6),atk:Math.round(f.atk*T.hurt*1.15),xp:Math.round(f.xp*6),late:1e9,mount:s==='al'?'steed':undefined}}}
arm(28);AURA.who[LEAD.al]=AURA.who.sinrip;AURA.who[LEAD.jp]=AURA.who.soyoshi;
let A=null,G=null,box=null;
const rnd=(a,b)=>a+Math.random()*(b-a),dist=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)*1.25),mine=()=>SIDES.of(A.S),sideOf=t=>t===A.P?mine():R.mob[t.kind].side,gone=t=>t===A.P?A.P.down>0:!!t.dead,josa=(s,a,b)=>s+((s.charCodeAt(s.length-1)-44032)%28?a:b);
const troops=s=>A.E.filter(m=>m.war&&!m.dead&&(!s||R.mob[m.kind].side===s)),myName=()=>A.S.name||'나';
// ---------- 길: 가려는 곳에서 거꾸로 퍼져 나간 거리표. 들은 바뀌지 않으므로 한 번만 만든다 ----------
const MAPS={};
function field(x,y){const id=A.key+x+','+y;if(MAPS[id])return MAPS[id];const{w,h,o}=A.nav(),D=new Int32Array(w*h).fill(1e9),B=[];let s=(y>>3)*w+(x>>3);D[s]=0;B[0]=[s];
 for(let d=0;d<B.length;d++)for(const c of B[d]||[]){if(D[c]!==d)continue;const X=c%w,Y=(c-X)/w;for(const[a,b,l]of[[1,0,5],[-1,0,5],[0,1,5],[0,-1,5],[1,1,7],[-1,1,7],[1,-1,7],[-1,-1,7]]){const u=X+a,v=Y+b,n=v*w+u;if(u<0||v<0||u>=w||v>=h||o[n]||a&&b&&(o[Y*w+u]||o[v*w+X]))continue;if(d+l<D[n]){D[n]=d+l;(B[d+l]??=[]).push(n)}}}
 return MAPS[id]={w,h,D}}
function toward(F,x,y){const{w,h,D}=F,X=x>>3,Y=y>>3,at=(a,b)=>a<0||b<0||a>=w||b>=h?1e9:D[b*w+a],d=at(X,Y);let u=0,v=0,best=1e9,B=[0,0];for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){const n=at(X+a,Y+b);if(n<best){best=n;B=[a,b]}const f=at(X+a*3,Y+b*3),l=Math.hypot(a,b);if(f<1e9&&n<1e9&&d<1e9&&f<d){u+=a/l*(d-f)/l;v+=b/l*(d-f)/l}}return u||v?[u,v]:B}
// ---------- 시작과 끝 ----------
function start(){if(G||A.key!==KEY)return;self.CHARGE?.stop();const lv=A.S.lv,me=mine();arm(lv);A.show(null);G={t:-T.ready,lv,me,keep:A.E.filter(m=>!m.war),mor:{al:T.morale,jp:T.morale},flag:FLAG.map(f=>({...f,v:0,own:null,cnt:{al:0,jp:0}})),men:[],feed:[],wave:{al:T.wave,jp:T.wave},plan:{al:0,jp:0},call:0,led:{},you:{n:myName(),side:me,k:0,d:0,p:0,you:1},over:0,flip:{al:0,jp:0}};
 A.E=[];for(const s of['al','jp']){const L=[...NAME[s]].sort(()=>Math.random()-.5);let i=0;SQUAD[s].forEach((q,sq)=>q.forEach((r,j)=>{if(s===me&&sq===3&&j===3)return;G.men.push({n:L[i++],side:s,kind:kind(s,r),sq,j,k:0,d:0,p:0,m:null,goal:null})}))}   // 내 편은 한 사람 적다. 그 자리가 나다
 for(const q of G.men)enter(q);for(const s of['al','jp'])plan(s);place(A.P,me);A.heal(1);A.foeOff();A.sign('달천 벌 깃발 싸움');A.say('깃발 셋을 두고 두 편이 맞붙어요. 깃발 곁에 우리 편이 더 많으면 깃발이 넘어와요',1);hud()}
const place=(p,s)=>{const b=SIDE[s];[p.x,p.y]=A.free(b.x+rnd(-60,60),b.y+rnd(-20,30),20)};
function enter(q){const b=SIDE[q.side],[x,y]=A.free(b.x+rnd(-215,215),b.y+rnd(-40,48),20),m=A.add(q.kind,x,y);Object.assign(m,{war:1,man:q,mad:1,vs:null,look:Math.random()*.4,cool:rnd(.2,.8),slot:Math.random()*6.28,sr:rnd(24,82),bias:rnd(-.32,.32),safe:1.5});q.m=m;return m}
function close(){if(!G)return;const g=G;G=null;A.restore(KEY,g.keep);if(A.key===KEY){A.foeOff();A.P.calm=9}hud()}
const quit=()=>{A.say('싸움터를 떠났어요. 이번 싸움은 셈하지 않아요',1);close()};
function finish(win){const S=A.S,y=G.you,won=win===G.me;G.over=1;G.win=win;S.war??={n:0,win:0,best:0};S.war.n++;if(won)S.war.win++;S.war.best=Math.max(S.war.best,y.p);
 const f=R.foe(G.lv),part=Math.min(1,y.p/T.xp.full),x=Math.round(f.xp*(won?T.xp.win:T.xp.lose)*part),c=Math.round(f.coin[1]*(won?8:4)*part),fame=Math.round(FAME.gain.war[won?0:1]*part);G.gain={x,c,fame};S.coin+=c;if(fame)A.renown(fame);if(x)A.exp(x);A.save();A.P.act=null;A.show('war')}
// ---------- 쓰러짐과 전공 ----------
const near=(p,r)=>G.flag.some(f=>dist(p,f)<r);
function feed(a,b,s){G.feed.unshift({a,b,s,t:G.t});G.feed.length=Math.min(5,G.feed.length)}
const credit=(q,p)=>{if(q)q.p+=p};
function fell(m){m.cnt=1;const k=R.mob[m.kind],s=k.side,by=m.by===undefined?G.you:m.by,q=m.man;if(!m.dash?.extra)G.mor[s]-=k.lead?T.lead:T.dead;q.d++;q.m=null;q.back=1;if(by){by.k++;credit(by,k.lead?T.pt.lead:T.pt.kill);if(near(m,T.ring+40))credit(by,T.pt.hold)}
 if(by!==G.you&&m.gave>0)credit(G.you,Math.max(1,Math.round((k.lead?T.pt.lead:T.pt.kill)*m.gave)));
 feed(by?by.n:'?',q.n,by?by.side:foeOf(s));if(k.lead){A.sign(`${josa(k.n,'이','가')} 물러났다`);A.say(`${SIDE[s].n}의 사기가 크게 꺾였어요`,1)}}
function strikeAt(t,m,mul=1){const a=R.mob[m.kind];if(t===A.P){A.hurt(m,a.m==='shoot'?1:0,mul);return}if(t.dead||t.safe>0)return;const k=R.mob[t.kind],base=R.foe(G.lv).hp;A.wound(t,base*T.blow*a.pow*mul*(self.CHARGE?.gust(a.side)||1)*rnd(.8,1.2),0);t.hot=.12;if(seenBy(t))A.FX.push({k:'spark',x:t.x,y:t.y-28,t:0,life:.16});if(t.hp<=0){t.hp=0;t.by=m.man;t.gave=k.side===G.me?0:A.shared(t);t.dead=.001;if(!t.gave){t.taken=1;A.astray(t)}if(m.vs===t)m.vs=null}}
const seenBy=t=>Math.abs(t.x-A.P.x)<620&&Math.abs(t.y-A.P.y)<400;
// ---------- 대장의 판단: 어느 대를 어느 깃발로 보낼지 ----------
function plan(s){const b=SIDE[s];G.plan[s]=rnd(5,8);G.want??={al:[],jp:[]};const W=G.want[s],n=[0,0,0];
 for(let q=0;q<4;q++){const L=troops(s).filter(m=>m.man.sq===q),x=L.length?L.reduce((a,m)=>a+m.x,0)/L.length:b.x,y=L.length?L.reduce((a,m)=>a+m.y,0)/L.length:b.y;let top=-9,go=0;
  G.flag.forEach((f,i)=>{const e=troops(foeOf(s)).filter(m=>dist(m,f)<230).length,v=(f.own===s?(e?.95:.22):1.05)-Math.hypot(f.x-x,f.y-y)/1700-n[i]*.42+(W[q]===i?.22:0)+rnd(0,.3);if(v>top){top=v;go=i}});W[q]=go;n[go]++}}
// ---------- 병사 한 사람 ----------
function soldier(m,dt){const k=R.mob[m.kind];m.hot=Math.max(0,m.hot-dt);m.mine=Math.max(0,(m.mine||0)-dt);m.safe=Math.max(0,(m.safe||0)-dt);
 if(m.dead){m.dead+=dt;return}if(m.mad>1){m.mine=9;m.mad=1}if(m.burn||m.slow||m.net){A.ail(m,dt);if(m.dead)return;if(m.slow)dt*=.65}if(m.stun>0){m.stun-=dt;m.go=0;return}
 m.cool-=dt;if(m.follow>0)m.follow-=dt;if(m.kn>0)m.kn-=dt;
 const b=SIDE[k.side];if(Math.hypot(m.x-b.x,m.y-b.y)<260&&!m.vs)m.hp=Math.min(k.hp,m.hp+k.hp*.12*dt);
 if(G.t<0||G.over){m.go=0;m.st='idle';const o=SIDE[foeOf(k.side)];m.d=A.face(o.x-m.x,o.y-m.y);return}
 // 벼르고 치기
 const t=m.vs;
 if(m.st==='wind'){m.go=0;if(!t||gone(t)){m.st='idle';return}m.w-=dt;const x=t.x-m.x,y=t.y-m.y,l=Math.hypot(x,y)||1;if(m.w<=0){m.st='hit';m.w=.28;m.did=0;m.ax=x/l;m.ay=y/l;if(k.m==='shoot'||m.up)m.d=A.face(x,y);else{A.aim(m,x/l,y/l);if(seenBy(m))A.trail(m,A.foeMove(m),.26,k.wear.right)}}return}
 if(m.st==='hit'){m.w-=dt;if(!m.did&&m.w<.18){m.did=1;if(t&&!gone(t)){const x=t.x-m.x,y=t.y-m.y,l=Math.hypot(x,y)||1,h=m.up?52:28;
   if(k.m==='shoot'){const p=t===A.P,v=p?240:k.gun?420:300;A.shot({x:m.x,y:m.y-h,vx:x/l*v,vy:(p?y+h-28:y)/l*v,left:p?k.range+50:l-8,seen:new Set(),from:m,gun:k.gun,air:p?0:1});if(k.gun&&seenBy(m))A.FX.push({k:'smoke',x:m.x+x/l*34,y:m.y-28+y/l*24,t:0,life:.7});if(!p)strikeAt(t,m)}
   else if(dist(m,t)<Math.min(k.hit||k.range,70)+22)strikeAt(t,m)}}if(m.w<=0){m.st='idle';m.cool=rnd(.8,1.5)}return}
 // 상대 찾기
 m.look-=dt;if(m.look<=0||t&&gone(t)){m.look=rnd(.35,.6);const see=k.m==='shoot'?195:170;let best=null,l=see;for(const o of A.E){if(!o.war||o.dead||o.rush||R.mob[o.kind].side===k.side)continue;const q=dist(m,o)+(o===m.vs?-26:0);if(q<l){l=q;best=o}}
  if(k.side!==G.me&&!A.P.down){const q=dist(m,A.P)+(m.vs===A.P?-26:0)-(m.mine>0?70:0)+(best&&best===m.vs&&!(m.mine>0)?90:0),n=A.E.reduce((a,o)=>a+(o.war&&!o.dead&&o!==m&&o.vs===A.P?1:0),0);if(q<l&&(n<4||m.mine>0&&n<6))best=A.P}m.vs=best}
 if(m.dash?.wait&&!m.vs){m.go=0;const o=SIDE[foeOf(k.side)];m.d=A.face(o.x-m.x,o.y-m.y);return}   // 돌격 북이 울리는 동안(charge.js)
 const v=m.vs&&!gone(m.vs)&&!m.dash?.home?m.vs:null;let X=0,Y=0,sp=k.sp;
 if(v&&!(m.follow>0&&dist(m,A.P)>240)){const q=dist(m,v),x=v.x-m.x,y=v.y-m.y,l=Math.hypot(x,y)||1,reach=k.m==='shoot'?k.range:m.up?46:k.range-4;
  if(k.lead)skill(m,v,q);
  if(q<=reach){m.go=0;m.d=A.face(x,y);if(m.up)A.turn(m,x,y,dt);if(m.cool<=0){m.st='wind';m.w=k.wind;m.nth=(m.nth||0)+1;m.tl=0;return}
   // 말 탄 사람은 재는 동안 돈다. 활과 총은 바짝 붙은 적에게서 물러난다
   if(m.up&&k.m!=='shoot'){X=-y/l*(m.man.j%2?1:-1);Y=x/l*(m.man.j%2?1:-1);sp*=.7}else if(k.m==='shoot'&&q<58){X=-x/l;Y=-y/l;sp*=.6}else return}
  else{X=x/l;Y=y/l}}
 else{let gx,gy,F=null;if(m.follow>0){gx=A.P.x+Math.cos(m.slot)*46;gy=A.P.y+Math.sin(m.slot)*34;sp*=1.7;if(dist(m,A.P)>620)m.follow=0}
  else{const f=m.dash?.home?b:G.flag[m.dash?m.dash.i:k.lead?leadGoal(m,k.side):G.want[k.side][m.man.sq]];gx=f.x+Math.cos(m.slot)*m.sr;gy=f.y+Math.sin(m.slot)*m.sr*.7;if(dist(m,f)>150)F=field(f.x,f.y);sp*=F?m.dash?1.5:1.15:.8}
  const x=gx-m.x,y=gy-m.y,l=Math.hypot(x,y);if(!F&&l<12){m.go=0;const o=SIDE[foeOf(k.side)];m.d=A.face(o.x-m.x,o.y-m.y);if(m.up)A.turn(m,o.x-m.x,o.y-m.y,dt);return}
  if(F){[X,Y]=toward(F,m.x|0,m.y|0);const c=Math.cos(m.bias),s=Math.sin(m.bias);[X,Y]=[X*c-Y*s,X*s+Y*c]}else{X=x;Y=y}}
 if(m.net>0){m.go=0;return}
 if(m.kn>0){X=m.kx;Y=m.ky}else{const l=Math.hypot(X,Y)||1;X/=l;Y/=l;for(const n of A.E)if(n!==m&&!n.dead&&Math.abs(n.x-m.x)<22&&Math.abs(n.y-m.y)<15){X+=(m.x-n.x)*.05;Y+=(m.y-n.y)*.06}}
 const l=Math.hypot(X,Y)||1;if(m.up&&mud(m.x,m.y))sp*=.42;m.t+=dt;m.go=1;m.d=A.face(X,Y);const ox=m.x,oy=m.y,ok=A.step(m,X/l*sp*dt,Y/l*sp*.9*dt);if(m.up)A.trot(m,X,Y,dt,Math.hypot(m.x-ox,(m.y-oy)*1.2),1);
 if(!ok&&!(m.kn>0)){const a=Math.random()*6.28;m.kn=.35;m.kx=Math.cos(a);m.ky=Math.sin(a)}}
// ---------- 장수 ----------
function leadGoal(m,s){if((m.gt||0)>G.t&&m.gi!=null)return m.gi;m.gt=G.t+6;let top=-9;G.flag.forEach((f,i)=>{const v=(f.own===s?0:1)-dist(m,f)/1500;if(v>top){top=v;m.gi=i}});return m.gi}
// 큰 기술: 붉은 자리(우리 장수는 금빛)가 차오르면 그 안의 적이 맞는다
function skill(m,v,q){m.sk=(m.sk??4)-.016;if(m.sk>0||q>210)return;m.sk=6.5;const s=R.mob[m.kind].side,pal=s===G.me,x=v.x,y=v.y,r=68;A.zone({x,y,r,dur:1.05,mul:1.35,rain:s==='al'?1:0,from:m,ally:pal?1:0,then(){if(!G||G.over)return;for(const t of troops(foeOf(s)))if(Math.hypot(t.x-x,(t.y-y)/.72)<r+8)strikeAt(t,m,1.6)}})}
function lead(s,pair){G.led[s]=1;const k=R.mob[LEAD[s]],q={n:k.n,side:s,kind:LEAD[s],sq:0,j:0,k:0,d:0,p:0,lead:1};G.men.push(q);enter(q);A.sign(`${josa(k.n,'이','가')} 나섰다`);A.say(s===G.me?`${josa(k.n,'이','가')} 직접 나섰어요. 곁에서 함께 싸우세요`:`적장 ${josa(k.n,'이','가')} 나왔어요. 쓰러뜨리면 적의 사기가 크게 꺾여요`,1);
 // 일기토(duel.js): 한 사람이 나서면 상대 장수도 마주 나온다
 const e=foeOf(s);if(!pair&&self.CHARGE?.duel&&!G.led[e]){lead(e,1);const f=x=>A.E.find(m=>m.kind===LEAD[x]&&!m.dead);self.CHARGE.duel.start(f('al'),f('jp'),[1100,950],1)}}
// ---------- 한 순간씩 ----------
// 탄금대와 달천 벌은 남북이 뒤바뀌는 곳이 있다(일본 진영은 남쪽 끝). 넘어온 뒤 길목을 벗어나 걸음을 한 번 멈출 때까지는 곧장 되돌아가지 않게 한다
let was_=null,held=0;const PAIR=[KEY,'tangeum'];
function tick(dt){if(A.key!==was_){held=PAIR.includes(was_)&&PAIR.includes(A.key)?.12:0;was_=A.key}if(held&&!A.P.go&&A.P.y>30&&A.P.y<A.nav().h*8-30&&(held-=dt)<0)held=0;if(!G)return;if(A.key!==KEY){quit();return}if(G.over){close();return}
 const was=G.t;G.t+=dt;G.call=Math.max(0,G.call-dt);if(was<0&&G.t>=0)A.sign('싸움 시작');
 for(const m of A.E)if(m.war&&m.dead&&!m.cnt)fell(m);
 if(A.P.down>0&&!G.pd){G.pd=1;const by=A.P.by?.man;G.you.d++;G.mor[G.me]-=T.dead;if(by){by.k++;credit(by,T.pt.kill);feed(by.n,G.you.n,by.side)}}
 if(G.t<0){hud();return}
 for(const s of['al','jp']){if((G.wave[s]-=dt)<=0){G.wave[s]=T.wave;for(const q of G.men)if(q.side===s&&q.back&&!q.lead){q.back=0;enter(q)}}if((G.plan[s]-=dt)<=0)plan(s);if(!G.led[s]&&G.mor[s]<=T.morale*T.general)lead(s)}
 // 깃발
 for(const f of G.flag){const n=f.cnt;n.al=n.jp=0;for(const m of A.E)if(m.war&&!m.dead&&dist(m,f)<T.ring)n[R.mob[m.kind].side]++;const here=!A.P.down&&dist(A.P,f)<T.ring;if(here)n[G.me]+=T.me;const d=Math.max(-3,Math.min(3,n.al-n.jp));if(!d)continue;const o=f.v;f.v=Math.max(-1,Math.min(1,f.v+d/3*dt/T.take*2));
  if(f.own&&(f.own==='al'?f.v<=0:f.v>=0)){const s=f.own;f.own=null;if(s===G.me)A.say(`${f.n} 깃발이 내려가요`,1)}
  const s=f.v>=1?'al':f.v<=-1?'jp':null;if(s&&f.own!==s){f.own=s;G.flip[s]++;for(const m of troops(s))if(dist(m,f)<T.ring)credit(m.man,20);if(here&&s===G.me)credit(G.you,T.pt.flag);feed(SIDE[s].n,f.n+' 차지',s);A.say(`${josa(SIDE[s].n,'이','가')} ${josa(f.n,'을','를')} 차지했어요`,1);G.plan.al=Math.min(G.plan.al,.6);G.plan.jp=Math.min(G.plan.jp,.6);for(let i=0;i<4;i++)A.FX.push({k:'dust',x:f.x+(i-1.5)*16,y:f.y,t:-i*.05,life:.6})}}
 const c=s=>G.flag.filter(f=>f.own===s).length,d=c('al')-c('jp');if(d)G.mor[d>0?'jp':'al']-=Math.abs(d)*T.bleed*dt;
 if((G.sweep=(G.sweep||0)+dt)>1){G.sweep=0;if(A.E.some(m=>m.dead>12))A.E=A.E.filter(m=>!(m.dead>12))}
 if(G.mor.al<=0||G.mor.jp<=0||G.t>=T.time)finish(G.mor.al===G.mor.jp?foeOf(G.me):G.mor.al>G.mor.jp?'al':'jp');hud()}
// 쓰러진 내가 진영에서 다시 일어난다
function rise(){G.pd=0;A.P.by=null;place(A.P,G.me);A.heal(1);A.FX.push({k:'ring',x:A.P.x,y:A.P.y-4,t:0,life:.7,r:50,c:SIDE[G.me].c})}
function rally(){if(!G||G.over||G.t<0||A.P.down)return;if(G.call>0){A.say(`${Math.ceil(G.call)}초 뒤에 다시 부를 수 있어요`,1);return}const[r,n,t,cd]=T.rally,L=troops(G.me).filter(m=>!R.mob[m.kind].lead&&dist(m,A.P)<r).sort((a,b)=>dist(a,A.P)-dist(b,A.P)).slice(0,n);if(!L.length){A.say('가까이에 우리 군사가 없어요',1);return}for(const m of L)m.follow=t;G.call=cd;A.FX.push({k:'ring',x:A.P.x,y:A.P.y-4,t:0,life:.6,r:r*.6,c:'#ffd648'});A.say(`군사 ${L.length}명이 따라와요`,1)}
addEventListener('keydown',e=>{if(e.code==='KeyV'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&G&&!A.open())rally()});
// ---------- 그림 ----------
function floor(g,cx,cy){if(!G)return;for(const f of G.flag){const x=Math.round(f.x-cx),y=Math.round(f.y-cy);if(x<-140||y<-120||x>g.canvas.width+140||y>g.canvas.height+120)continue;const c=f.own?SIDE[f.own].c:'#cfc8b0';g.lineWidth=2;g.strokeStyle=c;g.globalAlpha=.55;g.beginPath();g.ellipse(x,y,T.ring,T.ring*.8,0,0,6.2832);g.stroke();if(f.own){g.globalAlpha=.09;g.fillStyle=c;g.fill()}
  if(f.v&&Math.abs(f.v)<1){g.globalAlpha=.95;g.lineWidth=4;g.strokeStyle=SIDE[f.v>0?'al':'jp'].c;g.beginPath();g.ellipse(x,y,T.ring,T.ring*.8,0,-1.5708,-1.5708+6.2832*Math.abs(f.v));g.stroke()}g.globalAlpha=1}}
const poles=()=>G?G.flag:[];
function pole(g,f,cx,cy,clock){const x=Math.round(f.x-cx),y=Math.round(f.y-cy);if(x<-60||x>g.canvas.width+60)return;const H=96,up=Math.round((H-40)*(f.own?1:Math.min(1,Math.abs(f.v)))),s=f.own||(f.v>0?'al':f.v<0?'jp':null);
 g.fillStyle='rgba(20,14,20,.34)';g.fillRect(x-8,y-2,18,4);g.fillStyle='#1a1410';g.fillRect(x-2,y-H,5,H);g.fillStyle='#7a5a38';g.fillRect(x-1,y-H+1,3,H-1);g.fillStyle='#b09060';g.fillRect(x-1,y-H+1,1,H-1);g.fillStyle='#d8c890';g.fillRect(x-2,y-H-5,5,5);
 g.fillStyle='#4a3a2c';for(const[a,b]of[[-9,0],[-6,-4],[-3,-7],[4,-7],[6,-4],[8,0]])g.fillRect(x+a,y+b-2,4,4);if(!s)return;
 const top=y-28-up-8,C=s==='al'?['#5a1c18','#8e3428','#a84a38']:['#8c8878','#c0bca8','#d8d4c0'];for(let i=0;i<34;i++){const v=Math.round(Math.sin(clock*4-i*.28)*(1+i*.07)),k=Math.sin(clock*4-i*.28-.6);g.fillStyle='#17110e';g.fillRect(x+3+i,top+v-1,1,28);g.fillStyle=C[k>.35?2:k<-.35?0:1];g.fillRect(x+3+i,top+v,1,26);const q=i-17;if(s==='jp'){for(const o of[7,19])if(Math.abs(Math.hypot(q,0))<5){const h=Math.sqrt(25-q*q)|0;g.fillStyle='#2c5c50';g.fillRect(x+3+i,top+v+o-h+0,1,h*2>6?h*2:h*2);if(Math.abs(q)<2){g.fillStyle=C[2];g.fillRect(x+3+i,top+v+o-2,1,4)}}}else if(q>-9&&q<9&&(Math.abs(q)<2||Math.abs(q)===8)){g.fillStyle='#d8c088';g.fillRect(x+3+i,top+v+(Math.abs(q)<2?5:9),1,Math.abs(q)<2?16:8)}}}
function over(g,cx,cy){if(!G)return;g.font='11px G11,sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#120d0a';const W=g.canvas.width,H=g.canvas.height,put=(t,x,y,c)=>{if(x<-30||x>W+30||y<0||y>H+20)return;g.strokeText(t,x,y);g.fillStyle=c;g.fillText(t,x,y)};
 for(const m of A.E){if(!m.war||m.dead)continue;const k=R.mob[m.kind];put(m.man.n,Math.round(m.x-cx),Math.round(m.y-cy)-(m.up?k.high||98:k.tall||66)-(k.side===G.me?16:6)-(m.st==='wind'?12:0),m.follow>0?'#ffe08a':SIDE[k.side].c)}
 if(!A.P.down)put(G.you.n,Math.round(A.P.x-cx),Math.round(A.P.y-cy)-72,'#fff');for(const f of G.flag)put(f.n,Math.round(f.x-cx),Math.round(f.y-cy)+18,'#f0e6c8')}
// ---------- 상태 창 ----------
const el=(t,s,c)=>{const e=document.createElement(t);if(s!=null)e.textContent=s;if(c)e.className=c;return e},text=(e,s)=>{if(e._t!==s){e._t=s;e.textContent=s}};
function hud(){if(!box){box=el('div');box.id='war';box.hidden=true;const top=el('b'),U={top,m:{},f:{}};for(const s of['al','jp']){const p=el('p',null,s),n=el('span'),i=el('i'),u=el('u');i.append(u);p.append(n,i);box.append(p);U.m[s]={n,u}}box.prepend(top);const fl=el('div',null,'fl');for(const f of FLAG){const e=el('span',f.n);fl.append(e);U.f[f.id]=e}U.me=el('p',null,'me');U.call=el('button');U.call.onclick=()=>{rally();document.querySelector('#play').focus({preventScroll:true})};U.feed=el('div',null,'fd');box.append(fl,U.me,U.call,U.feed);box.U=U;document.body.append(box)}
 box.hidden=!G||!!G.over;if(box.hidden)return;const U=box.U,left=Math.max(0,Math.ceil(T.time-G.t));text(U.top,A.P.down?`쓰러졌어요. ${Math.ceil(A.P.down)}초 뒤 진영에서 일어나요`:G.t<0?`${Math.ceil(-G.t)}초 뒤 시작`:`깃발 싸움, 남은 시간 ${left/60|0}:${String(left%60).padStart(2,'0')}`);
 for(const s of['al','jp']){const v=Math.max(0,G.mor[s]);text(U.m[s].n,`${SIDE[s].n}${s===G.me?'(우리 편)':''} 사기 ${Math.ceil(v)}`);U.m[s].u.style.width=(v/T.morale*100).toFixed(1)+'%'}for(const f of G.flag)U.f[f.id].className=f.own||'';
 text(U.me,`쓰러뜨림 ${G.you.k}  쓰러짐 ${G.you.d}  전공 ${G.you.p}`);text(U.call,G.call>0?`군사 부르기 ${Math.ceil(G.call)}초`:'군사 부르기 (V)');
 const j=G.feed.map(q=>q.a+q.b+q.t).join();if(U.feed._j!==j){U.feed._j=j;U.feed.textContent='';for(const q of G.feed){const p=el('p');p.append(el('span',q.a,q.s),' ▸ '+q.b);U.feed.append(p)}}}
// 끝난 뒤의 창
function panel(B,ttl){if(!G?.over)return;const won=G.win===G.me,y=G.you;ttl(won?'이겼다':'졌다');B.append(el('p',`${josa(SIDE[G.win].n,'이','가')} 달천 벌을 차지했어요. 남은 사기는 조선군 ${Math.ceil(Math.max(0,G.mor.al))}, 쓰시마군 ${Math.ceil(Math.max(0,G.mor.jp))}이에요.`),el('p',`경험치 +${G.gain.x}, 엽전 +${G.gain.c}, 명성 +${G.gain.fame}${y.p<T.xp.full?`. 전공 ${T.xp.full}부터 보상을 다 받아요`:''}`));
 const all=[...G.men,y].sort((a,b)=>b.p-a.p||b.k-a.k),t=el('table',null,'warp'),row=(L,c)=>{const r=el('tr',null,c);for(const x of L)r.append(el('td',x));t.append(r)};B.append(el('h2',`전공 순위. 나는 ${all.length}명 가운데 ${all.indexOf(y)+1}위`));row(['','이름','편','쓰러뜨림','쓰러짐','전공'],'h');all.forEach((q,i)=>{if(i<10||q===y)row([i+1,q.n,SIDE[q.side].n,q.k,q.d,q.p],(q===y?'you ':'')+q.side)});B.append(t);
 const b=el('button','한 판 더');b.dataset.war='again';b.onclick=()=>{close();start()};const c=el('button','그만하기');c.dataset.war='end';c.onclick=()=>{close();A.show(null)};const d=el('div',null,'warb');d.append(b,c);B.append(d)}
// ---------- 끼어드는 곳 ----------
const line=(B,ps,t,fn,dis)=>{for(const p of ps)B.append(el('p',p));const b=el('button',t);b.className='ask';b.disabled=!!dis;b.onclick=fn;B.append(b)};
const svc={
 war:{n:'깃발 싸움',draw(B){const q=A.S.war,s=mine();line(B,[`스무 명씩 두 편으로 나뉘어 깃발 셋을 다투어요. 나는 ${SIDE[s].n}이에요.`,`깃발 둘레에 우리 편이 더 많으면 깃발이 넘어와요. 병사가 쓰러지거나 깃발이 모자라면 사기가 깎이고, 먼저 0이 되는 편이 져요.`,`병사들의 세기는 내 공력(${A.S.lv})에 맞춰져요. 쓰러지면 ${T.down}초 뒤 진영에서 다시 일어나고, 엽전은 흘리지 않아요. 아군이 쓰러뜨린 적은 내 기여도만큼 경험치를 주고, 기여도가 30%보다 낮으면 물건은 못 가져요. V를 누르면 가까운 군사 ${T.rally[1]}명이 따라와요.${self.CHARGE?.ON.drum&&self.DRUM?' Z로 돌격 북을 치면 돌격대가 깃발로 달려요.':''}`,q?.n?`지금까지 ${q.n}번 싸워 ${q.win}번 이겼어요. 가장 큰 전공은 ${q.best}이에요.`:'아직 나가 본 적이 없어요.'],G?'싸우는 중이에요':'싸움에 나가기',start,G)}},
 towar:{n:'달천 벌로',draw(B){line(B,['충주 달천 벌에서 두 나라 군사가 깃발을 두고 맞서 있어요. 공력이 낮아도 싸울 수 있어요. 진영 밖의 들에는 공력 25가 넘는 병사가 있으니, 깃발 싸움은 진영의 군관이나 무사에게 말을 걸어 시작하세요.'],'따라가기',()=>{A.S.warfrom=[A.key,Math.round(A.P.x),Math.round(A.P.y)];A.show(null);A.hop([KEY,1000,70])})}},
 warhome:{n:'돌아가기',draw(B){const f=A.S.warfrom;line(B,[f?'달천 벌로 데려온 고을까지 다시 데려다줘요.':'고을의 모병관을 따라온 사람만 데려다줘요. 걸어서 왔다면 길 끝의 충주 탄금대로 나가세요.'],'떠나기',()=>{A.show(null);A.hop(f)},!f||G)}}};
const put=(at,L)=>R.folk.push(...L.map(f=>({at,r:0,...f})));
const says={al:'충주로 갈 사람을 찾는다. 신립 장군이 달천 벌에 진을 쳤는데 사람이 모자란다. 창을 쥐어 본 적이 없어도 된다. 다들 그렇다.',jp:'충주로 갈 사람을 모은다. 도성으로 가는 길목에 조선 기병이 진을 쳤다. 먼저 가서 돌아온 사람은 아직 없다.'};
for(const[at,id,x,y]of[['town','wr_town',470,900],['hanyang','wr_hy',920,1730],['yoyang','wr_yy',1180,1660]])put(at,[{id,n:'모병하는 군관',x,y,wear:w.off,say:says.al,svc:['towar']}]);
for(const[at,id,x,y]of[['tsushima','wr_ts',960,1180],['busan','wr_bs',740,940]])put(at,[{side:'jp',id,n:'모병하는 무사',x,y,wear:w.kat,say:says.jp,svc:['towar']}]);
for(const id of['dc_off','dc_joff'])R.folk.find(f=>f.id===id).svc=['war','warhome'];
self.WAR={get held(){return held>0||A.key!==was_&&PAIR.includes(was_)&&PAIR.includes(A.key)},key:KEY,T,EDGE,svc,init(a){A=a;Object.assign(a.SVC,svc);hud()},tick,mob(m,dt){if(!G)return false;if(m.rush?.role==='duel'&&self.CHARGE.mob(m,dt))return true;soldier(m,dt);return true},start,rise,rally,floor,poles,pole,over,panel,get on(){return G&&!G.over?G:null},get state(){return G},field,toward,enter,SIDE,FLAG};
}
