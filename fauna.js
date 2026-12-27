"use strict";
// 땅마다 사는 짐승. 레벨이 다른 짐승이 한 맵에 섞이지 않게, 맵마다 짐승의 종류와 레벨을 여기서 정한다.
// 자리(좌표)는 각 맵의 spawn 표를 그대로 쓴다. 사람인 적의 레벨은 level.js 의 구간표를 따른다. 그림은 source/bg/beasts3.py
{
const R=RULES;
Object.assign(R.goods,{feather:{n:'꿩 깃',p:8},foxhide:{n:'여우 가죽',p:30},antler:{n:'사슴뿔',p:46},lynxhide:{n:'스라소니 가죽',p:95},leohide:{n:'표범 가죽',p:240}});
// 여기 적은 것은 본디 레벨과 세기. 맵에 놓일 때 level.js 의 grow 가 그 맵의 레벨로 옮긴다
Object.assign(R.mob,{
 pheasant:{h:36,n:'꿩',lv:1,hp:11,atk:0,sp:84,flee:1,xp:7,rad:7,drop:[['meat',.7],['feather',.6]]},
 raccoon:{h:32,n:'너구리',lv:3,hp:42,atk:6,sp:54,sight:42,range:22,wind:.6,rush:130,xp:19,rad:10,drop:[['hide',.7,1],['meat',.5]]},
 badger:{h:32,n:'오소리',lv:4,hp:64,atk:8,sp:50,sight:52,range:22,wind:.6,rush:150,xp:28,rad:11,drop:[['meat',.8],['hide',.7,1]]},
 fox:{h:38,n:'여우',lv:5,hp:62,atk:10,sp:84,sight:82,range:24,wind:.48,rush:150,xp:38,rad:10,drop:[['foxhide',.8,1]]},
 wdog:{h:49,n:'들개',lv:6,hp:88,atk:13,sp:84,sight:100,range:25,wind:.46,rush:150,call:1,xp:52,rad:12,drop:[['hide',.7,1],['meat',.4]]},
 lcat:{h:32,n:'삵',lv:6,hp:72,atk:14,sp:96,sight:74,range:24,wind:.38,rush:190,xp:52,rad:10,drop:[['hide',.8,1]]},
 sika:{h:82,n:'꽃사슴',lv:7,hp:92,atk:0,sp:112,flee:1,xp:50,rad:13,drop:[['meat',1],['hide',.8,1],['antler',.3]]},
 lynx:{h:41,n:'스라소니',lv:12,hp:200,atk:30,sp:98,sight:90,range:27,wind:.4,rush:210,xp:165,rad:12,drop:[['lynxhide',.6,1],['hide',.4]]},
 leopard:{h:47,n:'표범',lv:16,hp:330,atk:44,sp:102,sight:112,range:30,wind:.44,rush:230,xp:300,rad:15,drop:[['leohide',.5,1],['meat',.5]]},
 mbear:{h:52,n:'반달곰',lv:14,hp:370,atk:38,sp:70,sight:88,range:32,wind:.72,rush:180,xp:255,rad:18,drop:[['bearhide',.35,1],['gall',.2],['meat',1]]},
 bbear:{h:62,n:'불곰',lv:20,hp:680,atk:64,sp:76,sight:104,range:36,wind:.74,rush:200,xp:500,rad:21,drop:[['bearhide',.55,1],['gall',.3],['meat',1]]}});
// 맵: [{원래 자리의 짐승: 그 자리에 차례로 놓을 짐승}, {짐승: 레벨}]
R.wild={
 ridge:[{hare:['hare','pheasant'],boar:['raccoon','badger'],wolf:['fox']},{hare:1,pheasant:1,roe:2,raccoon:3,badger:4,fox:5}],
 yodeul:[{hare:['hare','pheasant'],boar:['raccoon','badger'],wolf:['fox']},{hare:1,pheasant:1,roe:2,raccoon:3,badger:4,fox:5}],
 tsusan:[{hare:['hare','pheasant'],boar:['raccoon','badger'],wolf:['lcat']},{hare:1,pheasant:1,roe:2,raccoon:3,badger:4,bat:4,lcat:5}],
 glen:[{hare:['sika'],roe:['sika'],wolf:['wdog']},{sika:6,wdog:7,boar:8}],
 cheonsan:[{roe:['sika'],wolf:['wdog','boar','lcat','wdog','boar']},{sika:6,wdog:7,boar:8,lcat:9}],
 nakdong:[{hare:['sika','wdog','lcat'],roe:['sika','boar']},{sika:7,boar:8,wdog:9,lcat:10,wolf:12}],
 jwasu:[{hare:['sika'],roe:['boar','wdog'],wolf:['wolf','wolf','wolf','lcat']},{sika:8,boar:9,wdog:10,lcat:10,wolf:12}],
 namhan:[{hare:['sika','boar'],roe:['sika','mbear','sika']},{sika:27,boar:28,wolf:29,mbear:30}],
 imjin:[{hare:['sika','boar'],roe:['sika','leopard']},{sika:27,boar:28,wolf:29,leopard:31}],
 bonghwang:[{hare:['sika'],roe:['boar','lynx'],wolf:['wolf','wolf','boar']},{sika:12,boar:13,wolf:14,lynx:16}],
 songni:[{hare:['sika','wdog'],roe:['sika','boar']},{sika:12,wdog:13,boar:14,wolf:15}],
 goesan:[{hare:['sika','lynx'],roe:['sika','lynx','boar']},{sika:16,boar:17,wolf:19,lynx:20}],
 daegu:[{hare:['sika','boar'],roe:['sika','lynx']},{sika:12,boar:13,wolf:15,lynx:16}],
 tangeum:[{roe:['sika','leopard'],wolf:['wolf','wolf','mbear']},{sika:23,boar:24,wolf:25,mbear:26,leopard:27}],
 bukcheon:[{hare:['sika'],roe:['sika','lynx','boar'],wolf:['wolf','wolf','leopard']},{sika:16,boar:17,wolf:19,lynx:20,leopard:21}],
 saejae:[{roe:['sika','leopard']},{sika:20,boar:21,wolf:23,leopard:25}],
 anju:[{hare:['sika'],roe:['sika','mbear','lynx','sika']},{sika:18,boar:19,wolf:21,lynx:22,mbear:24}],
 jabi:[{hare:['sika'],roe:['sika','leopard'],boar:['boar','mbear','boar']},{sika:23,boar:24,wolf:25,mbear:26,leopard:27}],
 cheollyeong:[{hare:['sika'],roe:['leopard','bbear']},{sika:29,boar:30,wolf:31,leopard:33,bbear:34}],
 hamheung:[{hare:['sika'],roe:['sika'],wolf:['wolf','wolf','bbear']},{sika:34,boar:35,wolf:36,bbear:38}],
 haejeong:[{hare:['sika'],roe:['sika','bbear']},{sika:38,boar:39,wolf:39,bbear:41}],
 gilju:[{boar:['bbear']},{bbear:44}],
 hoeryong:[{wolf:['wolf','wolf','wolf','bbear']},{bbear:47}]};
// 고을의 사냥 의뢰 {고을: [[잡을 짐승, 마릿수, 글]...]}. 원래 표의 토끼, 노루, 멧돼지, 늑대 줄을 이것으로 바꾼다
R.wildKill={town:[['hare',4,'성문 밖 뒷산'],['pheasant',4,'성문 밖 뒷산'],['roe',3,'성문 밖 뒷산'],['raccoon',3,'성문 밖 뒷산'],['badger',3,'성문 밖 뒷산'],['fox',3,'성문 밖 뒷산 위쪽'],['wdog',3,'범골'],['boar',2,'범골'],['sika',4,'속리산 자락'],['wolf',3,'속리산 자락'],['lynx',2,'괴산 골짜기']],
 yoyang:[['hare',4,'남문 밖 요양 들'],['pheasant',4,'남문 밖 요양 들'],['roe',3,'남문 밖 요양 들'],['raccoon',3,'요양 들 개울 남쪽'],['badger',2,'요양 들 개울 남쪽'],['fox',2,'요양 들 남동쪽 끝']],
 tsushima:[['hare',4,'동쪽 길 끝 쓰시마 뒷산'],['pheasant',4,'동쪽 길 끝 쓰시마 뒷산'],['roe',3,'동쪽 길 끝 쓰시마 뒷산'],['raccoon',3,'쓰시마 뒷산 개울가'],['badger',2,'쓰시마 뒷산 개울가'],['lcat',2,'쓰시마 뒷산 개울 건너']],
 hanyang:[['sika',3,'남한강 들길'],['boar',4,'남한강 들길'],['wolf',4,'남한강 들길']],
 jwasu:[['sika',2,'좌수영 뒷산'],['boar',3,'낙동강 갈대밭'],['wolf',3,'좌수영 뒷산']],
 busan:[['sika',4,'낙동강 갈대밭'],['boar',3,'낙동강 갈대밭'],['wdog',3,'낙동강 갈대밭'],['lynx',2,'대구 들'],['wolf',3,'대구 들']],
 pyongyang:[['boar',4,'안주 청천강 들'],['wolf',3,'북문 밖 안주 청천강 들'],['lynx',1,'안주 청천강 들'],['leopard',1,'남쪽 자비령']],
 uiju:[['sika',4,'남문 밖 안주 청천강 들'],['wolf',4,'남문 밖 안주 청천강 들'],['mbear',1,'남문 밖 안주 청천강 들']]};
const WILD=new Set(['hare','roe','boar','wolf']);
for(const[t,L]of Object.entries(R.wildKill)){const T=TOWNS.town[t];if(T?.kill)T.kill=[...L,...T.kill.filter(q=>!WILD.has(q[0]))]}
}
