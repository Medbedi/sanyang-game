"use strict";
// 사냥터의 레벨 구간. 걸어가는 길의 순서대로 오르게 하고, 걸어서 이어진 두 사냥터는 구간이 겹치거나 맞닿게 한다(시험: source/tests/route.js). 표만 고치면 그 맵의 적이 모두 따라온다. 전체 구간표는 rpg/world-map/source/levels.py
// 적의 세기는 rules.js 의 RULES.foe(레벨, 급) 를 따르고, 종류마다의 몸집 차이(활잡이는 약하고 갑병은 단단하다)는 그대로 살린다
{
const R=RULES;
// [아래, 위, {우두머리: 레벨}]. 사람인 적은 이 구간을 고르게 나눠 갖고, 짐승의 종류와 레벨은 fauna.js 가 맵마다 정한다
R.band={
 // 첫 사냥터
 ridge:[1,6],yodeul:[1,6],tsusan:[1,6],jwasu:[8,12],glen:[6,12,{chief:13,tiger:14}],
 // 조선의 길: 범골에서 동쪽으로 걸어 문경새재 서쪽 어귀까지
 songni:[12,17],goesan:[16,21,{tiger:22}],
 // 남쪽 길: 부산진에서 북으로 걸어 한양까지. 일본 캐릭터가 올라오는 길이고, 문경새재(20~25)에서 조선의 길과 만난다
 nakdong:[7,12],geumjeong:[11,16,{bear:17}],daegu:[12,17],palgong:[15,21,{wolfking:22}],bukcheon:[16,21],saejae:[20,25],sanchae:[24,29,{chief:30}],tangeum:[23,28],pyegwang:[26,31,{gunner:32}],namhan:[27,31],
 // 북쪽 길: 요양에서 압록강을 건너 남으로 걸어 한양까지
 cheonsan:[6,12,{tiger:13}],bonghwang:[12,18,{raidchief:19}],anju:[18,24],jabi:[23,29,{tiger:30}],imjin:[27,31],
 // 한양에서 만난 뒤: 왕릉과 함경도, 두만강 너머, 요하
 neung:[30,37],neungsil:[38,45,{dogul:46}],cheollyeong:[29,35,{tiger:36}],hamheung:[34,40],haejeong:[38,44],gilju:[42,48,{kcap:49}],hoeryong:[45,51],
 burak:[48,54,{nchief:55}],feala:[52,59,{nurhaci:60}],
 yoha:[57,63,{rboss:64}],yeongwon:[62,69,{mchief:70}],nanha:[70,77],mangru:[75,83,{zboss:84}],yodo:[70,77],juraku:[78,86,{hboss:87}],
 sunwae:[60,66,{konishi:67}],sawae:[63,69,{shimazu:70}],ulwae:[66,72,{kato:73}]};
const HEAD=new Set(['chief','bear','wolfking','gunner','tiger','raidchief','nchief','kcap','rboss','mchief']);
// 같은 짐승도 센 땅에서는 이름이 다르다 [이 레벨부터, 이름]
const NAME={wolf:[[16,'산 늑대'],[24,'굶주린 늑대'],[36,'북방 늑대']],boar:[[16,'큰 멧돼지'],[24,'성난 멧돼지']],sika:[[17,'큰 꽃사슴'],[29,'뿔 큰 사슴']],bat:[[18,'동굴박쥐']],bandit:[[18,'고개 산적'],[28,'화적']],archer:[[18,'고개 활잡이'],[28,'화적 활잡이']],chief:[[30,'화적 두목']],tiger:[[30,'늙은 호랑이']],
 nfoot:[[1,'부락 장정']]};
const grade=k=>R.mob[k].boss?2:HEAD.has(k)?1:0,old={},seen={},plan={};
const orig=k=>old[k]??={...R.mob[k]};
// 레벨 lv 로 옮긴 몸. 원래 레벨의 기준과 견준 비율을 지킨다
function grow(k,lv){const o=orig(k),g=grade(k),a=R.foe(o.lv,g),b=R.foe(lv,g),r=(v,w,lo,hi)=>Math.max(lo,Math.min(hi,v/w||1)),q={...o,lv,hp:Math.round(b.hp*r(o.hp,a.hp,.6,1.5)),atk:Math.round(b.atk*r(o.atk,a.atk,.75,1.3)),xp:Math.round(b.xp*r(o.xp,a.xp,.75,1.3)),base:o.base||k};if(!o.atk)q.atk=0;
 if(o.coin&&b.coin)q.coin=b.coin;for(const[at,n]of NAME[k]||[])if(lv>=at)q.n=n;if(o.foot)q.foot={...o.foot,lv,hp:q.hp,atk:q.atk,xp:q.xp,coin:q.coin};return q}
R.alias={};
// 먼저 구간표대로 레벨을 정하고, 짐승은 fauna.js 의 표(R.wild)대로 종류와 레벨을 바꾼다
for(const[key,[lo,hi,head={}]]of Object.entries(R.band)){const L=R.spawn[key];if(!L)continue;const ks=[...new Set(L.map(q=>q[0]))].filter(k=>!orig(k).flee&&!head[k]),lv=ks.map(k=>orig(k).lv),a=Math.min(...lv),b=Math.max(...lv),now={};
 for(const k of ks)now[k]=b>a?Math.round(lo+(orig(k).lv-a)/(b-a)*(hi-lo)):Math.round((lo+hi)/2);Object.assign(now,head);
 const[swap,lvs]=R.wild[key]||[{},{}],nth={};for(const s of L){const to=swap[s[0]];if(to){const i=nth[s[0]]=(nth[s[0]]??-1)+1;s[0]=to[i%to.length]}}Object.assign(now,lvs);const live=new Set(L.map(q=>q[0]));for(const k in now)if(!live.has(k))delete now[k];plan[key]=now}
for(const L of Object.values(R.spawn))for(const k of new Set(L.map(q=>q[0])))seen[k]=(seen[k]||0)+1;
for(const[key,now]of Object.entries(plan)){const L=R.spawn[key];
 // 이 맵에만 나오는 적은 제자리에서 고치고, 여러 맵에 나오는 적은 '늑대@자비령' 처럼 따로 만든다
 for(const[k,v]of Object.entries(now)){orig(k);const id=seen[k]>1?k+'@'+key:k;const q=grow(k,v);if(id===k)delete q.base;R.mob[id]=q;if(id!==k){R.alias[id]=k;for(const s of L)if(s[0]===k)s[0]=id}}}
// 고을의 사냥 의뢰: 글에 적힌 곳에 사는 바로 그 적을 가리키게 한다
const AT=[['뒷산 위쪽과 범골','ridge'],['성문 밖 뒷산','ridge'],['범골','glen'],['좌수영 뒷산','jwasu'],['왕릉 바깥','neung'],['왕릉 돌방','neungsil'],['낙동강','nakdong'],['금정산','geumjeong'],['대구','daegu'],['팔공산','palgong'],['남한강','namhan'],['속리산','songni'],['괴산','goesan'],['새재 산적 산채','sanchae'],['문경새재','saejae'],['폐광','pyegwang'],['요양 들','yodeul'],['쓰시마 뒷산','tsusan'],['안주','anju'],['자비령','jabi'],['봉황성','bonghwang'],['천산','cheonsan'],['요도강','yodo'],['헐린 저택','juraku'],['난하 들판','nanha'],['무너진 망루','mangru'],['영원 바닷길','yeongwon'],['요하 늪지','yoha']];
for(const T of Object.values(TOWNS.town))for(const q of T.kill||[]){const at=AT.filter(([n])=>q[2].includes(n)).map(a=>a[1]).find(k=>R.mob[q[0]+'@'+k]);if(at)q[0]+='@'+at}
const mid=c=>(c[0]+c[1])/2;
// pay: 사냥 의뢰의 엽전, job: 의뢰 보상 경험치, quest: 부탁 보상 경험치(글에 적힌 수는 '비슷한 상대 몇 명 x 10'. 부탁은 처음 고을들의 것이라 30레벨까지만 따라 자란다)
// 맵에 한 명뿐인 우두머리: 이름 있는 장수와 산적 두목, 호랑이처럼 HEAD 에 든 것
self.LEVEL={lone:k=>!!R.mob[k]?.boss||HEAD.has(R.alias[k]||k),pay:(m,c)=>Math.round(14+mid(m.coin||R.foe(m.lv).coin)*1.2*c),job(j,lv){const m=j.t==='kill'&&R.mob[j.k];return Math.round(m?R.xpOf(m.xp,lv,m.lv)*j.n*.6:Math.max(j.coin*.3,R.foe(Math.min(lv,20)).xp*2))},quest:(n,lv)=>Math.max(n,Math.round(R.foe(Math.min(lv,30)).xp*n/10)),base:k=>R.alias[k]||k,sprites(J){J.beast.kind.wdog=J.beast.kind.dog2;J.beast.kind.mbear=J.beast.kind.bear;for(const[id,k]of Object.entries(R.alias))if(J.beast.kind[k])J.beast.kind[id]=J.beast.kind[k]},text:k=>R.band[k]?`공력 ${R.band[k][0]}~${R.band[k][1]}`:''};
}
