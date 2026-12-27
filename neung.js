"use strict";
// 파헤쳐진 왕릉: 남한강 들길 서쪽 → 능 바깥(neung) → 땅속 돌방(neungsil). hamgyong.js 다음, level.js 앞에 읽는다. 레벨은 level.js 의 band.
// 1593년 4월 조정에 선릉과 정릉이 파헤쳐졌다는 보고가 올라온 일에서 따왔다. 어느 왕의 능인지는 게임에서 말하지 않는다. 돌방이 여럿 이어지는 것과 도굴대장은 지어낸 것이다.
{
const R=RULES,w=id=>R.folk.find(f=>f.id===id).wear,kat=w('ts_g2'),sol=w('jw_g2'),foot={man:1,rad:9,call:1,late:75};
Object.assign(R.goods,{
 relic:{n:'되찾은 부장품',p:60},
 ch_lamp:{n:'도굴대장의 등잔',p:420,fx:{light:.4},say:'굴속에서 둘레가 40% 더 넓게 보임',old:'능 속을 비추던 등잔이다. 기름에서 아직 흙냄새가 난다.'},
 ch_pine:{n:'그을린 소나무 패',p:980,fx:{regen:.005,dodge:.05},say:'싸우는 중에도 생명력이 1초에 0.5%씩 차고, 저절로 피할 확률 +5%',old:'능을 둘러싼 소나무로 깎은 패. 함부로 베지 못하던 나무도 그해에는 땔감이 되었다.'}});
Object.assign(R.mob,{
 robber:{...R.mob.digger,n:'왕릉 도굴꾼',late:45,drop:[['relic',.3]]},
 tlight:{...R.mob.klight,n:'도굴대 졸병',drop:[['relic',.12]]},tspear:{...R.mob.kspear,n:'도굴대 창병',drop:[['relic',.15]]},tgun:{...R.mob.kgun,n:'도굴대 조총병',drop:[['relic',.15]]},tkat:{...R.mob.kkat,n:'도굴대 무사',drop:[['relic',.25]]},
 dogul:{n:'도굴대장',tall:78,lv:17,hp:1650,atk:43,sp:84,sight:200,range:34,wind:.5,xp:1500,rad:10,coin:[420,560],man:1,m:'swing',late:300,boss:1,wear:{...kat,hat:'j_helm_kuwa',beard:'beard_black',armor:'j_ar_black',top:'j_hita_black',bottom:'j_hak_gray',shoes:'j_sune_gold',right:'j_katana'}}});
for(const k of['tlight','tspear','tgun','tkat'])Object.assign(R.mob[k],foot);
// fall: 천장의 돌이 떨어진다. pot: 화약 단지를 던진다. 그리는 것은 game.js 의 TRICK
R.boss.dogul={home:'왕릉 돌방',gap:4,tricks:['fall','pot','sweep','pot'],adds:[[.7,['robber','robber','tspear']],[.35,['tkat','tgun']]],first:'ch_lamp',set:[],more:[['relic',3]],
 open:'죽은 왕은 말이 없다. 산 사람이 제일 시끄럽지. 등을 이리 비춰라. 하나 더 묻고 가자.',half:'기둥을 쳐라. 돌이 떨어져도 상관없다. 어차피 무덤이다.',out:'가져갈 것은 이미 배에 실었다. 너는 빈 방을 지킨 것이다.',
 drop:[['ch_lamp',.12,'rare'],['ch_pine',.04,'epic']]};
R.castle.neungsil={boss:'dogul',yard:[600,350,960,548]};
Object.assign(R.spawn,{
 neung:[['robber',420,1330],['robber',300,1360],['tlight',620,1400],['tspear',1080,1360],['tlight',1200,1400],['tgun',1290,1330],['robber',640,1170],['robber',900,1176],['tspear',1020,1120],['robber',560,1100],
  ['tgun',420,880],['tspear',470,748],['tkat',1100,860],['tspear',1090,740],['tgun',1000,860],['robber',660,660],['robber',860,700],['robber',740,620],['tkat',940,600],['tgun',620,584],['robber',900,520]],
 neungsil:[['bat',700,1396],['bat',880,1400],['bat',480,1342],['bat',1040,1374],['robber',300,1330],['robber',380,1290],['tlight',240,1310],['robber',1180,1370],['robber',1290,1300],['tspear',1240,1266],['bat',240,1060],['bat',1360,1040],
  ['robber',200,940],['tspear',250,960],['tgun',170,930],['robber',1340,900],['tkat',1400,920],['tgun',1390,860],['tspear',560,830],['tgun',680,820],['tkat',760,860],['tspear',960,830],['tkat',1030,860],['robber',860,820],['tkat',720,1110],['tgun',840,1130],['bat',780,1060],
  ['robber',390,470],['tkat',350,440],['robber',1170,480],['tkat',1220,460],['dogul',780,470]]});
Object.assign(R.herbs,{neung:[[228,1248],[1360,1240],[360,980],[1190,900],[620,1540],[960,1560]],neungsil:[]});
SKY.area.neung=[3];
const put=(at,L)=>R.folk.push(...L.map(f=>({at,r:0,...f})));
put('namhan',[{id:'nh_neung',n:'갓을 벗은 선비',x:130,y:560,wear:{hair:'hair_knot',top:'jeo_white',bottom:'baji',shoes:'straw',beard:'beard_gray'},say:'이 길로 가면 왕릉이오. 전쟁이 나고 처음으로 소나무 숲에서 연기가 올랐소. 군사도 아닌 내가 막을 수는 없어, 여기서 절만 하고 있소. 공력이 30은 되어야 들어갈 수 있을 거요.'}]);
put('neung',[
 {id:'ng_keep',n:'늙은 능지기',x:706,y:1560,wear:{hair:'hair_h',top:'jeo_white',bottom:'baji',shoes:'straw',beard:'beard_gray',hat:'band'},rest:5,say:'서른 해를 쓸던 마당이오. 도적들이 파낸 물건을 보거든 내게 가져다주시오. 제자리에 묻지는 못해도, 누구의 것인지는 내가 아오.',sell:['stew','dried','tea'],svc:['relic']},
 {id:'ng_wife',n:'제기를 싸는 아낙',x:660,y:1590,wear:{hair:'hair_bun',top:'jeo_white',bottom:'chima_navy',shoes:'straw'},say:'정자각이 타던 날 제기만 안고 나왔어요. 올해 제사는 어디서 지내야 하는지, 물어볼 데가 없어요.'},
 {id:'ng_sol',n:'능을 지키던 군졸',x:850,y:1530,wear:sol,say:'놈들은 봉분 앞을 뚫고 들어갔습니다. 돌문이 열리지 않으니 옆으로 굴을 돌려 팠습니다. 안쪽 끝방에 우두머리가 있습니다. 관을 태운 자입니다. 공력이 45는 되어야 맞설 수 있습니다.'}]);
TOWNS.town.hanyang.kill.push(['robber',5,'남한강 서쪽 왕릉 바깥'],['tkat',3,'왕릉 돌방'],['dogul',1,'왕릉 돌방 끝방']);
}
