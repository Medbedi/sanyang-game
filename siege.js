"use strict";
// 행주산성을 지키는 싸움. 1593년 음력 2월 12일, 일곱 부대가 차례로 올라온 일에서 따왔다. level.js 다음, game.js 앞에 읽는다.
// 기록에서 가져온 것: 두 겹 목책, 일곱 부대와 부대마다의 수, 화차와 돌, 승군의 재, 화살이 떨어질 무렵 한강으로 온 배, 우키타의 부상.
// 지어낸 것: 우키타가 마지막에 나온다(기록에서는 넷째), 차림(전하는 갑옷을 찾지 못함), 사람들의 말. 권율의 자리는 장대 앞이다.
// 땅: 서쪽 낮은 곳이 왜군 진영, 강가 길을 따라 동으로 가서 첫 비탈(x RA)과 바깥 목책(y OUT), 아래 마당을 서로 돌아 둘째 비탈(x RB)과 안쪽 목책(y IN), 위 마당에서 돌계단으로 장대. 서북쪽 골짜기는 아래 마당으로 이어진다.
// 수는 haengju.py 의 같은 이름과 같다. 적은 아래(남)에서 위(북)로 오르므로 y 가 작을수록 안쪽이다.
{
const R=RULES,KEY='haengju',OUT=1412,IN=1002,RA=2760,RB=1960,ND=1655,BT=933,GATE=54,w=id=>R.folk.find(f=>f.id===id).wear,sol=w('jw_g2'),off=w('jw_gun');
// ---------- 적 ----------
const mk=(id,from,lv,n,x={},g=0,r=[1,1])=>{const f=R.foe(lv,g),b=R.mob[from];R.mob[id]={...b,n,lv,hp:Math.round(f.hp*r[0]),atk:Math.round(f.atk*r[1]),xp:f.xp,coin:f.coin,...x};delete R.mob[id].base;delete R.mob[id].side};
const four=(s,lv,n)=>{const x=s==='ha'?{}:{late:1e9};mk(s+'light','wlight3',lv,n+' 졸병',x,0,[.8,.85]);mk(s+'yari','wyari3',lv,n+' 창병',x);mk(s+'gun','wgun3',lv,n+' 조총병',x,0,[.75,1.1]);mk(s+'kat','wkat3',lv+1,n+' 무사',x,0,[1.15,1.08])};
four('ha',72,'정탐대');four('hb',74,'선봉대');four('hc',77,'공성대');four('hd',81,'본대');
mk('htorch','wlight3',77,'횃불 든 병사',{sp:96,late:1e9},0,[.8,.7]);
mk('hnudae','wgun3',78,'누대',{man:0,prop:1,m:'shoot',gun:1,rad:34,h:178,sp:24,sight:0,range:400,wind:1,late:1e9,wear:null},1,[.8,.9]);
Object.assign(R.def,{j_helm_tokan:14,j_ar_ukita:38,j_hita_ukita:3,j_bag_ukita:2,j_sune_ukita:3});
Object.assign(R.price,{j_helm_tokan:760,j_ar_ukita:1300,j_hita_ukita:180,j_bag_ukita:140,j_sune_ukita:170,j_jin_ukita:380,j_kat_gold:1200});
R.weapon.j_kat_gold={...R.weapon.j_kat_cross,atk:R.weapon.j_kat_cross.atk+3};
Object.assign(R.goods,{
 ch_fan:{n:'부러진 군배',p:480,fx:{crit:.05,dmg:.05},say:'급소 확률 +5%, 모든 피해 +5%',old:'일곱 부대를 차례로 올려 보낸 부채다. 자루가 부러졌다.'},
 ch_apron:{n:'돌 나르던 앞치마',p:900,fx:{dmg:.08,regen:.005},say:'모든 피해 +8%, 싸우는 중에도 생명력이 1초에 0.5%씩 참',old:'화살이 떨어지자 앞치마에 돌을 담아 날랐다는 이야기가 전한다. 돌에 쓸려 올이 다 일어났다.'}});
{const f=R.foe(84,2);R.mob.ukita={n:'우키타 히데이에',tall:84,lv:84,hp:f.hp,atk:f.atk,sp:90,sight:230,range:36,wind:.5,xp:f.xp,rad:10,coin:f.coin,man:1,m:'swing',late:300,side:'jp',boss:1,
 wear:{hair:'j_hair_mage',hat:'j_helm_tokan',top:'j_hita_ukita',bottom:'j_bag_ukita',armor:'j_ar_ukita',shoes:'j_sune_ukita',back:'j_jin_ukita',right:'j_kat_gold'}}}
const o=R.drop.odds;
R.boss.ukita={home:'행주산성',gap:3.6,tricks:['close','volley','sweep','close'],adds:[[.75,['hdyari','hdgun']],[.35,['hdkat','hdyari','hdkat']]],first:'j_helm_tokan',
 set:['j_helm_tokan','j_ar_ukita','j_hita_ukita','j_bag_ukita','j_sune_ukita','j_jin_ukita','j_kat_gold'],
 open:'여섯 부대가 이 언덕 하나를 넘지 못했다. 총대장이 앞에 서지 않고서야 누가 오르겠느냐. 에워싸라.',half:'이 피가 내 것이냐. ...깃발을 내리지 마라. 내가 서 있는 동안은 진 것이 아니다.',out:'시체를 모아 불을 놓아라. 저들이 우리가 몇이나 죽었는지 세지 못하게 하라. 돌아간다.',
 drop:[['j_helm_tokan',o.hat,'gear'],['j_hita_ukita',o.top,'gear'],['j_bag_ukita',o.bottom,'gear'],['j_sune_ukita',o.shoes,'gear'],['j_jin_ukita',o.back,'gear'],['j_ar_ukita',o.armor,'gear'],['j_kat_gold',o.right,'arms'],['ch_fan',o.rare,'rare'],['ch_apron',o.epic,'epic']]};
// 평소에는 우키타가 제 본진에 서 있고, 일곱 부대 싸움에서는 비탈로 나온다
R.castle[KEY]={boss:'ukita',get yard(){return G?[1700,1580,2520,1790]:[340,1190,640,1440]}};
R.band[KEY]=[72,82];
R.spawn[KEY]=[['halight',1640,1700],['hayari',1760,1640],['hagun',1700,1760],['hayari',1900,1730],['halight',1860,1610],['hakat',2060,1680],['hagun',2140,1760],['hayari',2220,1640],['halight',2380,1720],['hagun',2500,1640],['hakat',2560,1740],['hayari',2700,1700]];
{// 왜군 진영: 겹마다 문을 지키는 병사와 막사의 병사. 안으로 갈수록 무사가 많다
 const L=(k,...q)=>R.spawn[KEY].push(...q.map(([x,y])=>[k,x,y]));
 L('halight',[1390,1590],[1390,1650],[1330,1500],[1360,1390],[1340,1280],[1370,1150],[1300,1000],[1326,1598]);L('hayari',[1350,1440],[1180,920],[1180,1000],[1350,1060],[1282,910]);L('hagun',[1330,1340],[1360,1210],[1300,1120],[1310,1714]);
 L('hayari',[1110,1150],[1080,1250],[1110,1400],[870,1580],[870,1660]);L('hagun',[1090,1180],[1080,1330],[1100,1520],[1060,1640]);L('hakat',[1110,1450],[1080,1100]);L('halight',[1100,1300],[1060,1560]);
 L('hakat',[640,970],[640,1050],[850,1420],[840,1260],[850,1150]);L('hayari',[830,1500],[860,1340],[820,1200],[790,1130]);L('hagun',[850,1540],[790,1420],[840,1100],[780,1240]);
 L('hakat',[578,1118],[380,1230],[610,1240],[380,1400],[590,1440],[480,1420]);L('hagun',[430,1200],[540,1200],[420,1460]);L('hayari',[320,1290],[340,1350]);
 L('ukita',[485,1290])}
R.folk.find(f=>f.id==='nh_boat').r=0;R.herbs[KEY]=[[1690,1620],[3000,1740],[1700,1290],[3040,1240],[2060,960],[2980,520],[1040,1200],[180,1660]];
SKY.area[KEY]=[3,2];
// ---------- 사람 ----------
const AX=[1712,1780,1850,1914,1996,2070,2144,2218,2292,2366,2440,2514],arch={...off,left:'l_bow',right:undefined};delete arch.right;
const put=(at,L)=>R.folk.push(...L.map(f=>({at,r:0,...f})));
{const b=R.folk.find(f=>f.id==='nh_boat');b.svc=['tohaengju'];b.say='충주에서 쌀을 싣고 내려오는 길이오. 요즘은 쌀보다 화살을 더 싣소. 강을 따라 내려가면 행주산성인데, 공력이 72는 되어야 그 언덕에 설 수 있을 거요.'}
put(KEY,[
 {id:'hj_boat',n:'화살 실은 배의 사공',x:3140,y:884,wear:{hair:'hair_h',top:'jeo_white',bottom:'baji',shoes:'straw',back:'j_mino'},say:'강이 있어 물러날 데가 없다고들 하오. 나는 강이 있어 돌아올 데가 있다고 생각하오.',svc:['fromhaengju']},
 {id:'hj_off',n:'목책을 맡은 군관',x:2060,y:868,wear:off,say:'적은 삼만, 우리는 몇 천이다. 한꺼번에 오지는 못한다. 강가 길이 좁아 부대를 나누어 차례로 올라올 것이다. 비탈이 둘이고 비탈 끝마다 목책이 하나씩이다. 바깥이 무너지면 안쪽으로 물러난다. 그 뒤는 강이다.',svc:['siege']},
 {id:'hj_cook',n:'밥 짓는 할머니',x:2510,y:958,rest:5,wear:{hair:'hair_bun',top:'jeo_white',bottom:'chima_navy',shoes:'straw'},say:'먹고 올라가. 내려와서 또 먹고. 그 말밖에 해 줄 말이 없어.',sell:['stew','roast','dried','tea'],svc:['rumor']},
 {id:'hj_doc',n:'의원',x:2650,y:900,wear:{hair:'hair_knot',hat:'gat',top:'robe_blue',bottom:'baji',shoes:'boots'},say:'재가 눈에 들어간 사람은 물로만 씻으시오. 비비면 안 되오.',sell:['tea','herb'],svc:['cure']},
 {id:'hj_w1',n:'돌 나르는 아낙',x:2200,y:1310,r:40,wear:{hair:'hair_bun',top:'jeo_white',bottom:'chima_navy',shoes:'straw'},say:'화살은 셀 수 있지만 돌은 세지 않아도 돼요. 이 산에 돌은 많아요.'},
 {id:'hj_w2',n:'돌 나르는 처녀',x:2400,y:1300,r:40,wear:{hair:'hair_braid',top:'jeo_yellow',bottom:'chima_navy',shoes:'straw'},say:'무서우면 돌만 봐요. 하나 놓고, 하나 들고.'},
 ...[[1720,1150],[1680,1190],[1760,1200]].map(([x,y],i)=>({id:'hj_m'+i,n:'처영의 승군',x,y,wear:{hair:'hair_h',hat:'band',top:'jeo_black',bottom:'baji',shoes:'straw',right:'w_spear'},say:'서쪽 골짜기는 우리가 맡았소. 재 주머니를 하나씩 찼소. 살생을 줄이는 길이라고 스스로에게 말하는 중이오.'})),
 ...AX.map((x,i)=>({id:'hj_a'+i,n:'활 쏘는 군사',x,y:1374+i%2*7,wear:arch,say:['손끝이 갈라져 시위가 미끄럽습니다. 그래도 당깁니다.','옆 사람 이름을 오늘 처음 물었습니다. 어제 옆에 있던 사람은 이름을 못 물었습니다.','뒤를 보면 강이 보입니다. 그래서 앞만 봅니다.'][i%3]}))]);
// ---------- 일곱 부대 ----------
// [이름, 알리는 말, [[몇 초 뒤, 종류, 몇 명, 길(0 왼쪽, 1 가운데, 2 오른쪽, 3 서쪽 골짜기, 4 고루)]...]]
const WAVE=[
 ['첫째 부대, 고니시의 조총대','조총대가 곧장 뛰어 올라옵니다. 총을 쏘고 난 틈을 노리십시오',[[0,'hbgun',4,1],[3,'hblight',3,4],[12,'hbgun',3,4],[14,'hbyari',2,1]]],
 ['둘째 부대, 이시다의 창대','양쪽 길로 나누어 옵니다',[[0,'hbyari',4,0],[2,'hbyari',4,2],[14,'hbkat',2,1],[16,'hblight',3,4]]],
 ['셋째 부대, 구로다의 누대','망루를 끌고 옵니다. 저 위에서 쏘면 목책이 소용없습니다. 화차로 누대를 쓰러뜨리십시오',[[0,'hnudae',1,1],[2,'hblight',4,1],[10,'hcyari',3,4],[16,'hnudae',1,0],[18,'hcgun',2,4]]],
 ['넷째 부대, 깃카와의 화공','횃불입니다. 목책에 불이 붙으면 물독의 물을 끼얹으십시오',[[0,'htorch',4,4],[4,'hcyari',3,4],[12,'htorch',4,4],[16,'hckat',2,1],[22,'htorch',3,4]]],
 ['다섯째 부대, 모리의 별동대','서쪽 골짜기로 돌아옵니다. 승군이 재를 뿌리면 눈을 못 뜹니다. 그때 치십시오',[[0,'hcyari',4,3],[2,'hcgun',2,1],[9,'hckat',3,3],[12,'hclight',4,4],[20,'hcyari',3,3]]],
 ['여섯째 부대, 고바야카와의 정예','화살이 떨어져 갑니다. 화차도 이제 쏘지 못합니다. 돌을 드십시오',[[0,'hdkat',3,0],[2,'hdkat',2,2],[8,'hdyari',4,1],[15,'hdgun',3,4],[20,'hdkat',3,1]]],
 ['마지막, 총대장 우키타 히데이에','총대장의 깃발이 올라옵니다. 목책 밖으로 나가 막아야 합니다',[[0,'ukita',1,1],[4,'hdyari',2,4],[24,'hdgun',2,4]]]];
const HP={out:1500,in:1500,base:900},LANE=[[1580,1600,-120],[1540,1665,0],[1580,1740,120],[1330,150,0]];
let A=null,G=null,box=null,bow=0;const cool={};
const wallName={out:'바깥 목책',in:'안쪽 목책',base:'장대'};
const reset=()=>{if(!G)return;const k=G.keep;G=null;A.restore(KEY,k);A.foeOff();if(A.key===KEY)A.H.forEach(n=>{if(n.sy!=null){n.x=n.hx=n.sx;n.y=n.hy=n.sy}});A.clearNav(KEY);hud()};
function start(){if(G)return;const W=A.E.filter(m=>!m.siege);if(box)box.hidden=false;G={n:-1,t:6,q:[],hp:{...HP},fire:[],arrows:[],keep:W,blast:[],won:0,ash:3,ship:0};A.E=[];for(const k in cool)cool[k]=0;A.H.forEach(n=>{n.sx=n.hx;n.sy=n.hy});A.show(null);A.say('북이 울려요. 여섯을 세면 첫 부대가 올라와요',1);hud()}
const lost=why=>{A.say(why,1);A.say('목책을 다시 세우고 처음부터 막아야 해요',1);A.E.forEach(m=>m.mad=0);reset()};
const living=()=>A.E.filter(m=>(m.siege||m.add_)&&!m.dead);
function spawn(kind,lane,i){const l=lane===4?i%3:lane,[x,y,tx]=LANE[l],u=kind==='ukita',n=A.add(kind,...A.free(u?1560:x+(i%3-1)*(l===3?16:30),u?1660:y+(i%3-1)*(l===3?26:14),14));n.siege=1;n.lane=l;
 // wx: 비탈 가운데에서 얼마나 옆으로 벌려 설지. 문 앞은 비운다
 n.wx=Math.max(-190,Math.min(190,tx+(i%5-2)*38+(i%2?12:-12)));if(Math.abs(n.wx)<GATE+16)n.wx=(i%2?1:-1)*(GATE+30+i%3*22);n.w0=0;n.mad=0;if(u){n.lane=-1;n.hx=2000;n.hy=1680;n.mad=30;for(const a of[-24,0,24])A.FX.push({k:'dust',x:n.x+a,y:n.y,t:0,life:.8})}return n}
function next_(){G.n++;const W=WAVE[G.n];if(!W){win();return}G.t=0;G.q=W[2].flatMap(([t,k,n,l])=>Array.from({length:n},(_,i)=>[t+i*.35,k,l,i]));G.on=1;A.sign(W[0]);A.say(W[1],1);hud()}
function rest(){G.on=0;G.t=G.n===5?12:9;for(const k of['out','in','base'])if(G.hp[k]>0)G.hp[k]=Math.min(HP[k],G.hp[k]+HP[k]*.18);G.fire=[];A.P.calm=9;A.heal(.35);
 if(G.n===5){G.ship=1;for(const k in cool)cool[k]=0;A.say('한강으로 화살을 가득 실은 배가 들어왔어요. 화차를 다시 쏠 수 있어요',1)}else A.say(`${G.n+1}번째 부대가 물러났어요. 군사들이 목책을 고치고 있어요`,1)}
function win(){const S=A.S,one=!S.cnt.haengju;S.cnt.haengju=(S.cnt.haengju||0)+1;const x=Math.round(R.foe(82).xp*(one?40:16));A.exp(x);A.renown(FAME.gain.siege[one?0:1]);A.sign('행주산성을 지켜 냈다');A.say(`일곱 부대를 모두 막아 냈어요. 경험치 +${x}`,1);reset();A.save()}
function breach(k){G.hp[k]=0;G.fire=G.fire.filter(f=>f.k!==k);A.shake(.5);A.clearNav(KEY);const[y,c,w]=k==='out'?[OUT,RA,210]:[IN,RB,175];for(let x=c-w;x<c+w;x+=52)A.FX.push({k:'smoke',x,y:y-10,t:-Math.random()*.3,life:1.3,big:1});
 if(k==='out'){A.say('바깥 목책이 무너졌어요. 안쪽 목책으로 물러나세요',1);A.H.forEach(n=>{if(/^hj_a\d/.test(n.id)){const i=+n.id.slice(4);n.hx=n.x=2170+i*46;n.hy=n.y=974+i%2*8}if(/^hj_[wm]/.test(n.id)){n.hx=n.x=2240+(n.sx%5)*60;n.hy=n.y=880+(n.sx%3)*14;n.r=0}})}else A.say('안쪽 목책마저 무너졌어요. 장대를 지키세요',1)}
function harm(k,d){if(!G||G.hp[k]<=0)return;G.hp[k]-=d;G.hit=k;if(G.hp[k]<=0){if(k==='base')lost('장대가 무너졌어요. 군사들이 강가로 흩어졌어요');else breach(k)}}
// me: 내가 쏜 화차와 돌. 활 쏘는 군사가 쓰러뜨린 적은 기여도대로 나눈다
function bite(m,d,me){if(m.dead)return;const k=R.mob[m.kind];A.wound(m,Math.round(d),me);m.hot=.12;if(k.boss)m.hp=Math.max(1,m.hp);if(m.hp<=0){if(me)A.die(m);else A.shared(m)}}
// 설 자리에서 거꾸로 퍼져 나가 만든 길. 단계가 바뀔 때 한 번만 찾는다
function path(m,X,Y){const{w,h,o}=A.nav(),L=new Int32Array(w*h).fill(-1),fit=(x,y)=>{for(let r=0;r<9;r++)for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++){const u=(x>>3)+a,v=(y>>3)+b;if(u>=0&&v>=0&&u<w&&v<h&&!o[v*w+u])return v*w+u}return 0},s=fit(X,Y),Q=[s];L[s]=s;
 for(let i=0;i<Q.length;i++){const c=Q[i],x=c%w,y=(c-x)/w;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){const u=x+a,v=y+b,n=v*w+u;if(u<0||v<0||u>=w||v>=h||L[n]>=0||o[n]||a&&b&&(o[y*w+u]||o[v*w+x]))continue;L[n]=c;Q.push(n)}}
 return m.way={L,w,s}}
const ahead=(m,X,Y)=>{const{L,w,s}=m.way;let c=(m.y>>3)*w+(m.x>>3);if(L[c]<0){for(const d of[1,-1,w,-w,w+1,w-1,-w+1,-w-1])if(L[c+d]>=0){c=c+d;return[c%w*8+4-m.x,((c/w)|0)*8+4-m.y]}return[X-m.x,Y-m.y]}for(let i=0;i<2;i++)c=L[c];return c===s?[X-m.x,Y-m.y]:[c%w*8+4-m.x,((c/w)|0)*8+4-m.y]};
// 적 한 사람: 나와 붙어 있지 않으면 제 길로 올라가 목책을 친다. true 를 돌려주면 보통 움직임을 건너뛴다
function mob(m,dt){const k=R.mob[m.kind];if(!G||m.dead||k.boss)return false;if(m.stun>0)return false;const P=A.P,q=Math.hypot(m.x-P.x,m.y-P.y);
 if(k.prop)return tower(m,dt,q);
 m.mad=Math.max(0,m.mad-dt*.35);if(!P.down&&(q<96||m.mad>0&&q<230)&&m.kind!=='htorch'){if(m.busy){m.busy=0;m.st='idle';m.cool=.2}m.mad=Math.max(m.mad,.6);return false}
 m.mad=0;m.hot=Math.max(0,m.hot-dt);
 const up=m.y<IN-6&&m.x>1745,road=m.y>1545&&m.x<2440&&m.lane!==3,stage=G.hp.out>0&&m.y>OUT-6&&m.lane!==3?'out':G.hp.in>0&&!up?'in':'base',far=k.m==='shoot'?96:24,gx=road?2510:stage==='base'?2500+m.wx*.3:stage==='in'?RB+Math.sign(m.wx)*Math.max(GATE+22,Math.abs(m.wx)*.78):RA+m.wx,gy=road?[1610,1680,1745][m.lane]+m.wx*.12:stage==='out'?OUT+far:stage==='in'?IN+far:470;
 const x=gx-m.x,y=gy-m.y,l=Math.hypot(x,y);
 if(m.at_!==stage+road){m.at_=stage+road;path(m,gx,gy);m.near_=0}
 if(l>9&&!(m.near_>1.2)){m.busy=1;m.st='idle';let[a,b]=ahead(m,gx,gy),n=Math.hypot(a,b)||1;a/=n;b/=n;m.near_=l<34?(m.near_||0)+dt:0;if(m.side>0){m.side-=dt;[a,b]=[-b*m.turn_,a*m.turn_]}const ok=A.step(m,a*k.sp*.8*dt,b*k.sp*.72*dt);m.t+=dt;m.go=1;m.d=A.face(a,b);if(!ok&&!(m.side>0)){m.side=.7;m.turn_=(m.turn_||1)*(Math.random()<.35?-1:1)}m.hx=m.x;m.hy=m.y;return true}
 m.go=0;m.busy=1;m.d='u';m.w0-=dt;
 if(m.kind==='htorch'&&stage!=='base'){G.fire.push({k:stage,x:m.x,t:0});A.say('목책에 불이 붙었어요',0);m.kind='hclight';m.w0=1.2;return true}
 if(m.w0<=0){m.w0=k.m==='shoot'?2.4:1.7;harm(stage,k.m==='shoot'?5:k.lv>80?7:5);if(k.m==='shoot')A.FX.push({k:'smoke',x:m.x,y:m.y-20,t:0,life:.7});else A.FX.push({k:'dust',x:m.x,y:gy-far+4,t:0,life:.4})}
 m.st=m.w0>(k.m==='shoot'?2.1:1.4)?'hit':m.w0<.4?'wind':'idle';m.w=.2;return true}
function tower(m,dt,q){const k=R.mob[m.kind],P=A.P;m.hot=Math.max(0,m.hot-dt);m.mad=0;m.st='idle';if(m.x<(m.lane===1?2360:2120)){m.x+=k.sp*dt;m.y+=Math.max(-1,Math.min(1,(1676-m.y)/30))*k.sp*.4*dt;m.go=1;return true}m.go=0;m.w0-=dt;
 if(m.w0<=0){m.w0=2.1;if(!P.down&&q<430){for(const s of[-14,14]){const x=m.x+s,y=m.y-138,a=Math.atan2(P.y-28-y,P.x-x)+(Math.random()-.5)*.1;A.shot({x,y,vx:Math.cos(a)*260,vy:Math.sin(a)*260,left:460,seen:new Set(),from:m,gun:1,high:1});A.FX.push({k:'smoke',x,y,t:0,life:.8})}}else{harm(G.hp.out>0?'out':'in',12);A.FX.push({k:'smoke',x:m.x,y:m.y-138,t:0,life:.8,big:1})}}return true}
// ---------- 한 순간씩 ----------
function tick(dt){LORDS.tick(dt);for(const k in cool)cool[k]=Math.max(0,cool[k]-dt);if(!G)return;if(A.key!==KEY){reset();return}if(A.P.down){lost('쓰러졌어요. 군사들이 장대로 물러났어요');return}
 G.t+=G.on?dt:-dt;if(!G.on){if(G.t<=0)next_()}
 else{while(G.q.length&&G.q[0][0]<=G.t){const[,k,l,i]=G.q.shift();spawn(k,l,i)}
  if(G.n===6){if(!G.q.some(q=>q[1]==='ukita')&&!A.E.some(m=>m.kind==='ukita'&&!m.dead)){if(!G.won){for(const m of living()){m.dead=.5;m.done=1}G.won=2.6}else if((G.won-=dt)<=0){win();return}}}else if(!G.q.length&&!living().length)rest()}
 for(const m of A.E)if(m.siege&&m.dead&&R.mob[m.kind].prop&&!m.fell){m.fell=1;m.taken=m.done=1;A.shake(.4);for(let i=0;i<9;i++)A.FX.push({k:'smoke',x:m.x+(i%3-1)*26,y:m.y-20-i*14,t:-i*.04,life:1.4,big:1});A.say('누대가 무너졌어요',1)}
 // 불
 for(const f of G.fire){f.t+=dt;harm(f.k,7*dt);if(!G)return}G.fire=G.fire.filter(f=>f.t<26);
 // 활 쏘는 군사
 bow-=dt;if(bow<=0&&G.on){bow=G.n===5?.9:.34;const L=living().filter(m=>m.kind!=='ukita'||Math.random()<.4);const S=A.H.filter(n=>/^hj_a\d/.test(n.id)),n=S[Math.random()*S.length|0],t=L.map(m=>[Math.hypot(m.x-n.x,m.y-n.y),m]).filter(q=>q[0]<520).sort((a,b)=>a[0]-b[0])[Math.random()*3|0]?.[1];if(t){n.d=A.face(t.x-n.x,t.y-n.y);G.arrows.push({x:n.x,y:n.y-28,m:t,t:0,dur:.55+Math.hypot(t.x-n.x,t.y-n.y)/900,rock:G.n===5&&Math.random()<.7})}}
 for(const a of G.arrows){a.t+=dt;if(a.t>=a.dur){a.end=1;bite(a.m,R.mob[a.m.kind].boss?R.mob[a.m.kind].hp*.0012:R.foe(76).hp*.075);if(!a.rock)A.FX.push({k:'stuck',x:a.m.x+(Math.random()-.5)*18,y:a.m.y+4,t:0,life:1.6})}}G.arrows=G.arrows.filter(a=>!a.end);
 // 승군의 재
 if(G.n===4&&G.on){G.ash-=dt;const L=living().filter(m=>m.lane===3&&m.y>560&&m.x<1800);if(G.ash<=0&&L.length>1){G.ash=8;for(const m of L){m.stun=4;m.st='idle';for(let i=0;i<3;i++)A.FX.push({k:'smoke',x:m.x+(i-1)*14,y:m.y-26-i*6,t:-i*.05,life:1.6,big:1})}A.say('승군이 재를 뿌렸어요. 적이 눈을 뜨지 못해요',1)}}
 hud()}
// ---------- 화차, 돌, 물독 ----------
const TOOL=[...[2110,2440].map((x,i)=>({id:'hw'+i,x,y:1222,use:'화차 쏘기',cd:26})),...[1790,2010,2290,2520].map((x,i)=>({id:'st'+i,x,y:1366,use:'돌 던지기',cd:5})),...[2610,2900].map((x,i)=>({id:'wt'+i,x,y:1366,use:'물 끼얹기',cd:4}))].map(t=>({...t,spot:1,siege:1}));
const spots=key=>key===KEY&&!G?LORDS.spots():key===KEY&&G?TOOL.filter(t=>t.id[0]!=='w'||G.fire.length).filter(t=>!(t.id[0]==='h'&&G.n===5&&!G.ship)):[];
function crowd(r,ok){let best=null,n=0;for(const m of living().filter(ok)){const c=living().reduce((a,q)=>a+(Math.hypot(q.x-m.x,(q.y-m.y)*1.3)<r?R.mob[q.kind].prop?4:1:0),0);if(c>n){n=c;best=m}}return best}
function touch(t){if(t.gate){LORDS.hack(t);return}if(!G)return;if(cool[t.id]>0){A.say(`${t.id[0]==='h'?'화살을 다시 재는 중이에요':'숨을 고르는 중이에요'}. ${Math.ceil(cool[t.id])}초`);return}
 const hw=t.id[0]==='h',P=A.P;
 if(t.id[0]==='w'){A.work({dur:.7,cells:[16,17],end(){if(!G)return;const n=G.fire.length;G.fire=G.fire.filter(f=>Math.abs(f.x-t.x)>420);for(const x of[-60,0,60])A.FX.push({k:'smoke',x:t.x+x,y:OUT-6,t:0,life:1.1,big:1});cool[t.id]=t.cd;A.say(G.fire.length<n?'불을 껐어요':'이쪽에는 불이 없어요')}});return}
 A.work({dur:hw?1:.5,cells:[16,17],end(){if(!G)return;const m=crowd(hw?90:60,q=>hw?q.y>IN||q.x<1700:Math.hypot(q.x-P.x,q.y-P.y)<380);if(!m){A.say('겨눌 적이 없어요');return}cool[t.id]=t.cd;const blow=(x,y,r,f)=>()=>{for(const q of living())if(Math.hypot(q.x-x,(q.y-y)/.72)<r+(R.mob[q.kind].prop?20:0)){const k=R.mob[q.kind];bite(q,k.boss?k.hp*.02*f:k.prop?k.hp*.5*f:k.hp*.42*f,1);if(!k.boss&&!k.prop&&!q.dead)q.stun=Math.max(q.stun||0,.8)}};
  if(hw){A.shake(.3);for(let i=0;i<5;i++)A.FX.push({k:'smoke',x:t.x+(i-2)*16,y:t.y-50,t:-i*.05,life:1.3,big:1});for(let i=0;i<4;i++){const x=m.x+(i?(Math.random()-.5)*150:0),y=m.y+(i?(Math.random()-.5)*90:0);G.blast.push(1);A.zone({x,y,r:62,wait:.25+i*.22,dur:.7,rain:1,ally:1,then:blow(x,y,62,.7)})}A.say('화차가 불을 뿜었어요',1)}
  else A.zone({x:m.x,y:m.y,r:44,dur:.7,rock:1,ally:1,then:blow(m.x,m.y,48,.55)})}})}
// ---------- 막힘과 그림 ----------
const at=(x,y)=>A&&A.key===KEY&&(LORDS.bar(x,y)||y>OUT-9&&y<OUT+7&&Math.abs(x-RA)<250&&Math.abs(x-RA)>GATE&&!(G&&G.hp.out<=0)||y>IN-9&&y<IN+7&&Math.abs(x-RB)<215&&Math.abs(x-RB)>GATE&&!(G&&G.hp.in<=0));
const seen=b=>{if(!A||A.key!==KEY)return true;const o=G&&G.hp.out<=0,i=G&&G.hp.in<=0;return b===OUT+.5||b===IN+.5?LORDS.shut(b-.5):b===OUT?!o:b===OUT+2?!!o:b===IN?!i:b===IN+2?!!i:b===ND?false:b===BT?!G||!!G.ship:true};
function prop(g,m,M,cx,cy,im,q){const s=M.obj.find(q=>q[6]===ND);if(!s)return;const x=Math.round(m.x-cx-s[2]/2),y=Math.round(m.y-cy-s[3]+8)+(m.go&&Math.floor(m.x/4)%2?1:0),a=m.dead?Math.max(0,1-m.dead*1.4):1;if(a<=0)return;g.globalAlpha=a;if(m.hot>0)g.filter='brightness(1.7)';g.drawImage(im,s[0],s[1],s[2],s[3],x,y+(m.dead?m.dead*30:0),s[2],s[3]);g.filter='none';g.globalAlpha=1;if(!m.dead){const p=m.hp/q.hp;g.fillStyle='#2b1a22';g.fillRect(x+s[2]/2-27|0,y-9,54,6);g.fillStyle='#d8402c';g.fillRect((x+s[2]/2-27|0)+1,y-8,Math.ceil(52*p),4)}}
function over(g,cx,cy,clock){if(!G)return;for(const f of G.fire){const y0=(f.k==='out'?OUT:IN)-cy,x0=f.x-cx;for(let i=0;i<9;i++){const x=Math.round(x0+(i-4)*9),h=16+12*Math.sin(clock*9+i*1.9)+((i*7)%5)*4*Math.min(1,f.t);for(let j=0;j<h;j+=3){const q=j/h;g.fillStyle=q<.3?'#f8d070':q<.6?'#ee8430':q<.85?'#b83c1c':'#5a1c14';const w=Math.round(8*(1-q)+2);g.fillRect(x-w/2+Math.round(Math.sin(clock*7+j*.3+i)*2),Math.round(y0-j-8),w,3)}}}
 for(const a of G.arrows){const p=a.t/a.dur,tx=a.m.x,ty=a.m.y-20,h=q=>[a.x+(tx-a.x)*q,a.y+(ty-a.y)*q-Math.sin(q*3.14)*70],[x,y]=h(p),[u,v]=h(Math.max(0,p-.05));if(a.rock){g.fillStyle='#2a2622';g.fillRect(Math.round(x-cx)-4,Math.round(y-cy)-4,8,8);g.fillStyle='#8c8476';g.fillRect(Math.round(x-cx)-3,Math.round(y-cy)-3,6,5);continue}const l=Math.hypot(x-u,y-v)||1;for(let i=0;i<13;i++){g.fillStyle=i<2?'#e8ecec':i>10?'#d8d0c0':'#5c3c20';g.fillRect(Math.round(x-(x-u)/l*i-cx),Math.round(y-(y-v)/l*i-cy),i<2||i>10?2:1,i<2||i>10?2:1)}}}
function hud(){if(!box){box=document.createElement('div');box.id='siege';box.hidden=true;box.innerHTML='<b></b>'+['out','in','base'].map(k=>`<p data-k="${k}"><span>${wallName[k]}</span><i><u></u></i></p>`).join('');document.body.append(box)}
 box.hidden=!G;if(!G)return;const t=G.on?`${G.n+1}/7 ${WAVE[G.n][0]}. 남은 적 ${living().length+G.q.length}`:G.n<0?`첫 부대까지 ${Math.ceil(G.t)}초`:`다음 부대까지 ${Math.ceil(G.t)}초`,b=box.firstChild;if(b.textContent!==t)b.textContent=t;for(const p of box.querySelectorAll('p')){const k=p.dataset.k,v=Math.max(0,G.hp[k]/HP[k]);p.querySelector('u').style.width=(v*100).toFixed(1)+'%';p.classList.toggle('no',v<=0);p.classList.toggle('fire',G.fire.some(f=>f.k===k))}}
const el=(t,s)=>{const e=document.createElement(t);if(s!=null)e.textContent=s;return e},line=(B,ps,t,fn,dis)=>{for(const p of ps)B.append(el('p',p));const b=el('button',t);b.className='ask';b.disabled=!!dis;b.onclick=fn;B.append(b)};
const svc={
 siege:{n:'싸움',draw(B){const n=A.S.cnt.haengju||0;line(B,['일곱 부대가 차례로 올라와요. 목책 두 겹과 장대를 지키면 이겨요. 목책이 버티는 동안 화차, 돌무더기, 물독에 다가가 쓸 수 있어요.','공력 72부터 82까지의 적이 오고, 마지막에 공력 84의 우키타 히데이에가 나와요.',n?`지금까지 ${n}번 지켜 냈어요.`:'아직 지켜 낸 적이 없어요.'],G?'싸우는 중이에요':A.restLeft('ukita')?`우키타의 군사가 다시 모이기까지 ${Math.ceil(A.restLeft('ukita')/60)}분`:'북을 울리기',start,G||A.restLeft('ukita'))}},
 tohaengju:{n:'행주산성으로',draw(B){line(B,['강을 따라 내려가면 행주산성이에요. 공력 72부터 82까지의 적이 있어요.'],'배에 오르기',()=>{A.show(null);A.hop([KEY,3100,890])})}},
 fromhaengju:{n:'강 거슬러 오르기',draw(B){line(B,['남한강 들길로 돌아가요.'],'배에 오르기',()=>{A.show(null);A.hop(['namhan',1060,722])},G)}}};
let eye=0;const look=()=>{const w=G&&A.key===KEY&&A.P.y>1110&&A.P.y<1440&&A.P.x>1690?-92:0;eye+=(w-eye)*.05;return Math.round(eye)};
self.SIEGE={key:KEY,look,init(a){A=a;LORDS.init(a);Object.assign(a.SVC,svc);SIDES.init(a);POST.init(a);hud()},tick,mob,spots,touch,at,seen,prop,over,start,get on(){return G}};
}
