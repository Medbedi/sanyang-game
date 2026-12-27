"use strict";
// 명나라 사람에게 레벨에 따라 내려오는 명령서. 강제가 아니라 다음에 갈 곳을 알리는 안내다. arms.js 다음, game.js 앞에 읽는다.
// 바탕: 1598년 가을 명군과 조선군이 네 갈래로 나뉘어 순천, 사천, 울산 왜성을 함께 쳤다(사로병진). 함흥의 연락 군관과 명령의 글은 지어낸 것이다. 실존 인물의 이름은 쓰지 않는다.
{
const R=RULES,w=id=>({...R.folk.find(f=>f.id===id).wear}),M1=w('yy_train'),M2=w('yy_g1');
// lv 부터 lv 까지의 명령. from 내린 곳, give 명령을 다시 읽어 주는 사람, to 찾아갈 사람, ride 군영의 말이 데려다주는 곳, task 맡는 일(count 는 S.kills 에서 세는 이름)
const LIST=[
 {k:'cross',lv:18,n:'조선으로 가라',from:'요양 군영',give:'yy_order',to:'uj_ming',ride:['uiju',1240,1000],place:'의주 군영',
  letter:'강을 건너 조선으로 가라. 봉황성을 지나 압록강 나루에서 건넌다. 돌아올 날은 적지 않는다.',go:'압록강 건너 의주의 명나라 군관을 찾아가세요. 천산과 봉황성을 지나 걸어가거나, 요양 군영의 말을 타면 돼요.',
  meet:'명부에 올렸다. 살아 있는 동안은 지우지 않는다. 남쪽으로 내려가라. 안주를 지나면 평양성이고, 거기서부터는 왜군이 있다. 그 길에 있던 마을은 묻지 마라.',
  after:'안주 청천강 들(공력 18~24), 그 남쪽 갈림길의 평양성 싸움터(공력 23~29), 자비령(공력 23~29), 임진강 나루(공력 27~31), 벽제관(공력 28~32)을 지나 한양'},
 {k:'east',lv:42,n:'함경도로 가라',from:'한양의 명군 진영',give:'hy_ming',to:'hh_ming',ride:['hamheung',330,1636],place:'함흥 역참',
  letter:'철령을 넘어 함경도로 가라. 길은 조선 역참이 댄다. 고개에 쌓인 눈은 이유가 되지 않는다.',go:'함흥 역참의 명군 연락 군관을 찾아가세요. 한양 동문 밖 철령을 넘어 걸어가거나, 한양 명군 진영의 말을 타면 돼요.',
  meet:'먼 길을 왔다. 길주성에 왜군이 남아 있고, 조선 의병이 그 앞에서 겨울을 났다. 가서 그들 옆에 서라.',
  task:{n:'길주성의 가토 우마노조 물리치기',at:'함흥에서 해정창 바닷길을 지나 길주 벌 (공력 42~49)',of:1,count:/^kcap(@|$)/},
  end:'길주가 열렸다는 말은 들었다. 북쪽 회령은 비었고, 두만강 건너는 명령에 없는 땅이다. 갈지 말지는 네가 정해라. 남쪽에서 부를 때까지는.',after:'회령(공력 45~51), 두만강 건너 부락(공력 48~54), 퍼알라 성(공력 52~59)'},
 {k:'south',lv:60,n:'남쪽 왜성으로 모여라',from:'조선에 온 명군 본진',give:'hh_ming',to:'hy_ming',ride:['hanyang',900,1690],place:'한양 숭례문 밖',
  letter:'대군이 네 갈래로 나뉘어 남쪽 바닷가의 성으로 간다. 한양으로 와서 이름을 대라. 오지 않은 이름은 달아난 것으로 적는다.',go:'한양 숭례문 밖의 명군 참장을 찾아가세요.',
  meet:'왔으니 됐다. 성이 셋이고 장수도 셋이다. 하나를 골라라. 조선 군사와 나란히 선다. 말이 안 통해도 사다리는 같이 든다.',
  task:{n:'왜성의 장수 한 사람 물리치기',at:'순천(공력 60부터)과 사천(공력 63부터)은 전라좌수영에서, 울산(공력 66부터)은 부산진에서 가요',of:1,count:/^(konishi|shimazu|kato)$/},
  end:'성은 비었고 배는 떠났다. 이겼다고 적으라 한다. 그렇게 적겠다. 네가 본 것은 네가 가져가라.',after:'순천왜성(공력 60~67), 사천왜성(공력 63~70), 울산왜성(공력 66~73)'},
 {k:'home',lv:70,n:'산해관으로 돌아오라',from:'병부',give:'hy_ming',to:'sh_office',ride:['sanhae',1240,1530],place:'산해관 관아',
  letter:'조선에 간 군사는 산해관으로 돌아와 이름을 확인하라. 이름이 없는 자의 몫은 고향으로 보내지 않는다.',go:'산해관 관아의 산해위 서리를 찾아가세요.',
  meet:'돌아온 장부에 적었소. 얇은 쪽 장부요. 서문 밖 길로 가면 북경인데, 난하 들판에 달아난 군사들이 있소. 당신과 같은 강을 건넜던 사람들일 거요.',after:'난하 들판(공력 70~77), 무너진 장성 망루(공력 75~84)'}];
const ro=w=>{const c=(w.charCodeAt(w.length-1)-44032)%28;return w+(c&&c!==8?'으로':'로')};
// 지금 받은 명령. st: 0 찾아가는 중, 1 일을 맡음, 2 마침
function now(S){if(S?.nation!=='mi'||S.tut)return null;const o=LIST.findLast(o=>S.lv>=o.lv);if(!o)return null;if(S.ord?.k!==o.k)S.ord={k:o.k,st:0};return o}
const slain=(S,o)=>Object.entries(S.kills).reduce((a,[k,n])=>o.task.count.test(k)?a+n:a,0),got=(S,o)=>Math.min(o.task.of,slain(S,o)-(S.ord.base||0));
const pay=(S,o)=>({coin:o.lv*20,fame:o.lv,xp:R.xpOf(R.foe(o.lv+3).xp*8,S.lv,o.lv+3)});
// 할 일 창과 화면 위의 짧은 안내 [제목, 할 일]
function goal(S){const o=now(S);if(!o||S.ord.st===2)return null;if(!S.ord.st)return['명령: '+o.n,o.go,o];return['명령: '+o.task.n,got(S,o)<o.task.of?o.task.at:`${ro(o.place)} 돌아가 알리세요`,o]}
let told='';
function tick(S,say){const o=now(S);if(!o||S.ord.told||told===S.ord)return;told=S.ord;S.ord.told=1;say(`${o.from}에서 명령서가 왔어요. "${o.n}." B를 누르면 볼 수 있어요`,1)}
// 사람에게 말을 걸었을 때의 "명령서" 쪽
function draw(B,n,g){const{S,el,row,cloth,put}=g,o=now(S),d=cloth();
 if(!o){B.append(el('p',`아직 당신 이름으로 내려온 명령이 없어요. 공력이 ${LIST[0].lv}에 이르면 조선으로 가는 명령이 와요. 그때까지는 요양 둘레에서 힘을 기르세요.`));return}
 const q=S.ord;
 if(q.st===2&&(n.id===o.to||n.id===o.give)){B.append(el('p',o.task?o.end:o.meet),el('p','지금 갈 만한 곳: '+o.after));const x=LIST[LIST.indexOf(o)+1];if(x)B.append(el('p',`다음 명령은 공력이 ${x.lv}에 이르면 와요.`));return}
 if(n.id===o.to){
  if(!q.st)row(d,o.n,[o.letter],[['이름 대기',()=>{if(o.task){q.st=1;q.base=slain(S,o);put.say('명부에 이름을 올렸어요')}else finish(g,o)},0,'order-meet']]);
  else{const k=got(S,o),p=pay(S,o);B.append(el('p',o.meet));row(d,o.task.n,[o.task.at,`${k}/${o.task.of}, 엽전 ${p.coin}냥, 명성 +${p.fame}, 경험치 +${p.xp}`],[['알리기',()=>finish(g,o),k<o.task.of,'order-end']])}
  B.append(d);return}
 if(n.id===o.give&&!q.st){row(d,o.n,[o.letter,o.go],[[`${ro(o.place)} 가기`,()=>{put.show(null);put.hop([...o.ride])},0,'order-ride']]);B.append(d,el('p','군영의 말은 삯을 받지 않아요. 가지 않아도 벌은 없어요.'));return}
 const G=goal(S);B.append(el('p',G?`${G[0]}. ${G[1]}`:'여기서 전할 명령은 없어요.'))}
function finish(g,o){const S=g.S,p=pay(S,o);S.ord.st=2;S.coin+=p.coin;g.put.renown(p.fame);g.put.exp(p.xp);g.put.say(`명령을 마쳤어요. 엽전 +${p.coin}, 경험치 +${p.xp}`,1)}
self.ORDER={LIST,now,goal,tick,draw};
R.folk.push(
 {at:'yoyang',id:'yy_order',r:0,n:'명령을 전하는 군관',x:1190,y:656,wear:{...M2,side:'s_m_dao'},say:'여기서 이름을 부르면 다음 날 강을 건넌다. 대답이 늦는 사람을 탓하지 않는다. 대답하지 않는 사람은 적는다.',svc:['order']},
 {at:'hamheung',id:'hh_ming',r:0,n:'명군 연락 군관',x:380,y:1580,wear:{...M1,right:'w_spear'},say:'나는 말과 글을 전하러 왔다. 데려온 군사가 적다고 조선 사람들이 묻는다. 더 온다고 답했다. 언제인지는 나도 모른다.',svc:['order']},
 {at:'hanyang',id:'hy_ming',r:0,n:'명군 참장',x:900,y:1660,wear:{...M1,side:'s_m_dao'},say:'이 성에 들어왔을 때 사람보다 까마귀가 많았다. 우리가 도우러 왔다고 하면 다들 고맙다고 한다. 그러고는 쌀독을 감춘다. 둘 다 옳다.',svc:['order']});
for(const id of['sh_office','uj_ming']){const f=R.folk.find(f=>f.id===id);f.svc=[...f.svc||[],'order']}
TOWNS.town.yoyang.guide.push(['군영의 명령','조선으로 가는 명령서 (명나라 사람, 공력 18부터)','yy_order']);
TOWNS.town.uiju.guide.push(['명군 군영','조선에 건너온 명나라 군사의 명부','uj_ming']);
TOWNS.town.hanyang.guide.push(['명군 진영','조선에 온 명나라 군사','hy_ming']);
}
