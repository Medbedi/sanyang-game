"use strict";
// 두 진영이 맞서는 전쟁터에는 산적과 짐승을 두지 않고 병사만 세운다(동민, 2026-12-26). war.js 다음, arms.js 앞에 읽는다.
// 여기 적힌 맵의 spawn 에서 편이 없는 적을 모두 빼고, 아래 병사를 더한다. 짐승과 산적이 있던 자리와 진영 둘레의 빈 곳이다.
// 새 전쟁터를 만들면 처음부터 병사만 놓을 것. 산적 산채, 상주 북천, 자비령처럼 두 진영이 없는 맵은 그대로다.
{
const R=RULES,POST={
 // 문경새재
 saejae:[
  ['vgun',620,1300],['vgun',777,1137],['rfoot',963,923],['vfoot',583,1163],['vkat',1076,980],['rfoot',660,900],['rfoot',900,520],['rfoot',980,570],
  ['rbow',809,589],['rbow',680,420],['rsword',400,380],['rfoot',362,330],['rsword',620,228],['rfoot',462,416],['rbow',521,334],['rbow',728,713],
  ['rfoot',1087,828],['vfoot',529,1209],['vspear',809,1312],['vspear',642,1347],['vfoot',840,1255],['vgun',889,1350],['vkat',561,1363],['vspear',841,994],
  ['vfoot',474,1252],['vfoot',478,1311],
 ],
 // 탄금대
 tangeum:[
  ['rfoot',1000,820],['rfoot',1160,560],['vfoot',683,997],['rbow',1380,620],['rbow',1080,700],['vfoot',980,1040],['rsword',700,260],['rsword',760,320],
  ['rfoot',1040,260],['rfoot',1383,1033],['rfoot',1100,460],['rfoot',1146,504],['rfoot',1000,560],['rbow',917,188],['rbow',624,392],['rsword',872,720],
  ['rsword',880,938],['vfoot',1012,1180],['vfoot',1078,1077],['vfoot',1200,1151],['vfoot',794,845],['vfoot',1360,1170],['vfoot',832,507],['vfoot',1462,1141],
  ['vfoot',626,728],['vfoot',675,791],['vfoot',613,522],['vfoot',1082,926],['vfoot',702,534],
 ],
 // 남한강 들길
 namhan:[
  ['vfoot',560,620],['vfoot',240,700],['vspear',500,260],['vspear',980,460],['rbow',1000,880],['rbow',460,980],['vgun',560,780],['vgun',260,620],
  ['rfoot',900,1040],['vkat',960,300],['vkat',1020,260],['rfoot',1040,1060],['rfoot',560,900],['rsword',500,940],['rsword',440,900],['rfoot',1151,921],
  ['rbow',936,1130],['rbow',1184,1094],['rfoot',440,1168],['rfoot',287,850],['rfoot',714,844],['rsword',1180,1005],['vfoot',408,689],['vfoot',677,585],
  ['vfoot',390,219],['vspear',1193,191],['vspear',501,483],
 ],
 // 함흥
 hamheung:[
  ['ebow',900,1560],['esol',1140,1560],['espear',1400,1500],['ebow',1240,1520],['klight',1420,840],['kgun',1290,740],['kspear',1360,200],['kgun',1480,300],
  ['espear',1536,1410],['espear',1544,1588],['ebow',708,1293],['esol',889,1376],['espear',1352,1570],['ebow',652,1459],['espear',946,1686],['kgun',1197,299],
  ['kgun',364,654],['klight',739,593],['klight',1339,628],['kspear',1498,418],['kspear',333,438],['kspear',181,703],
 ],
 // 해정창
 haejeong:[
  ['ebow',620,1520],['ebow',740,1340],['esol',520,1160],['eride',420,1000],['espear',360,960],['kspear',560,480],['kgun',620,180],['kgun',836,140],
  ['eride',441,1549],['esol',561,630],['espear',397,662],['ebow',979,1367],['ebow',326,1121],['klight',910,698],['kkat',512,339],['kspear',1152,1090],
  ['kkat',652,1125],['kspear',1107,1209],['kgun',637,873],['kspear',640,297],['klight',392,452],
 ],
 // 길주
 gilju:[
  ['kkat',1360,1220],['kgun',1520,1060],['ebow',260,1310],['kgun',1520,480],['klight',1450,260],['espear',142,1207],['ebow',623,1700],['eride',426,1565],
  ['espear',1114,1789],['esol',189,1413],['ebow',1285,1810],['espear',1383,1694],['esol',1197,1463],['esol',1299,1419],['kkat',883,996],['kgun',1182,860],
  ['kgun',755,1278],
 ],
};
const gone=new Set();
for(const[at,L]of Object.entries(POST)){R.spawn[at]=R.spawn[at].filter(([k])=>R.mob[k]?.side||R.boss[k]||(gone.add(k),false));R.spawn[at].push(...L.map(([k,x,y])=>[R.mob[k+'@'+at]?k+'@'+at:k,x,y]))}
// 사라진 적을 잡으라는 의뢰는 그 적이 사는 다른 맵으로 옮긴다. 이미 받은 의뢰는 불러올 때 지워진다(game.js 의 load)
const MOVE={'sika@namhan':['sika@imjin',3,'서북쪽 임진강 나루'],'boar@namhan':['boar@imjin',4,'서북쪽 임진강 나루'],'wolf@namhan':['wolf@imjin',4,'서북쪽 임진강 나루'],'bandit@namhan':['bandit@sanchae',4,'새재 산적 산채'],'archer@namhan':['archer@sanchae',2,'새재 산적 산채']};
for(const T of Object.values(TOWNS.town))if(T.kill)T.kill=T.kill.flatMap(q=>MOVE[q[0]]?R.mob[MOVE[q[0]][0]]?[MOVE[q[0]]]:[]:gone.has(q[0])?[]:[q]);
const used=new Set(Object.values(R.spawn).flat().map(q=>q[0]));for(const k of gone)if(!used.has(k)&&k.includes('@')){delete R.mob[k];delete R.alias[k]}
const say=(id,t)=>{const f=R.folk.find(f=>f.id===id);if(f)f.say=t};
say('nh_girl','유채밭에 병사들이 진을 쳤어요. 꽃이 다 밟혔어요. 그래도 길가에는 아직 남아 있어요.');
say('hy_cop','도둑이야 늘 있지. 요즘은 도둑보다 군량을 놓고 싸우는 사람을 말리는 날이 더 많아.');
}
