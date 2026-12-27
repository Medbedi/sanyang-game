"use strict";
// 명나라 땅: 요양(마을), 요양 들(사냥터). 그리고 쓰시마 뒷산(사냥터).
// 새 캐릭터가 처음 서는 곳이라 사냥터 어귀에는 1레벨 짐승만 있다. 길과 도착 자리는 game.js 의 LINK, WAKE.
{
// 옷과 갑옷의 방어와 값
Object.assign(RULES.def,{m_helm_black:7,m_helm_mail:10,m_ar_navy:22,m_ar_black:24,m_ar_mail:30,m_girdle:1});
Object.assign(RULES.price,{m_brown:70,m_zhan:60,m_feiyu:240,m_ao_red:110,m_furcoat:130,m_ma_blue:80,m_ma_navy:90,m_ma_red:60,m_belt:60,m_girdle:45,m_knot:35,m_white:40,m_cloth:25,m_hair_up:30,m_hair_flower:45,m_damao:35,m_mesh:80,m_helm_black:200,m_helm_mail:420,m_ar_navy:520,m_ar_black:560,m_ar_mail:920,m_quiver:60,b_quiver:50});
// 사람들의 차림
const a={hair:'hair_knot'},man=(o={})=>({...a,hat:'m_damao',top:'m_brown',shoes:'m_white',...o}),poor=(o={})=>({...a,hat:'band',top:'jeo_black',bottom:'baji',shoes:'m_cloth',...o}),lady=(o={})=>({hair:'m_hair_up',top:'m_furcoat',bottom:'m_ma_red',shoes:'flower',...o});
const M1={...a,hat:'m_a1_helm',top:'m_a1_top',bottom:'m_a1_pants',armor:'m_a1_arm',sash:'m_a_belt',shoes:'m_a1_boots',right:'m_dao'},M2={...a,hat:'m_a2_helm',top:'m_a2_top',bottom:'m_a_pants',armor:'m_a2_arm',sash:'m_a_belt',shoes:'m_a2_boots'},M3={...a,hat:'m_a3_hat',top:'m_a3_top',bottom:'m_a_pants',armor:'m_a3_arm',sash:'m_a3_sash',shoes:'m_a3_shoes'},spear={side:'s_m_dao',right:'w_spear'};
// 지역
const HOME='yoyang';
RULES.spawn.yoyang=[];RULES.herbs.yoyang=[[470,700],[620,820],[900,760],[320,1620],[1360,1680]];
RULES.spawn.yodeul=[['hare',600,230],['hare',820,300],['hare',480,300],['hare',780,460],['hare',600,560],['hare',960,470],['hare',380,220],['roe',840,560],['roe',330,680],['roe',1180,620],['roe',960,780],['roe',480,760],['boar',820,800],['boar',540,900],['boar',1230,830],['boar',760,1080],['wolf',1240,1010],['wolf',1310,960],['wolf',220,1100]];
RULES.herbs.yodeul=[[520,420],[1320,500],[900,700],[300,740],[1140,980],[660,880]];
RULES.spawn.tsusan=[['hare',240,700],['hare',400,750],['hare',340,640],['hare',520,660],['hare',480,460],['hare',640,680],['roe',360,450],['roe',620,360],['roe',780,620],['roe',560,940],['roe',860,360],['boar',720,980],['boar',800,840],['boar',1090,860],['boar',1100,990],['bat',180,330],['bat',330,320],['wolf',1130,640],['wolf',1190,520]];
RULES.herbs.tsusan=[[300,520],[560,300],[1020,440],[700,820],[240,980],[1160,780]];
// 산해관으로 이을 길은 아직 막혀 있다. 의주 쪽은 north.js 가 연다(거기서 from 을 지운다)
RULES.travel.yoyang={n:'요양',m:[20,2],at:[750,1640],from:[],say:'요동도사가 있는 명나라의 성이에요.'};
Object.assign(SKY.area,{yoyang:[7,1],yodeul:[7,1],tsusan:[4]});
// 마을 시설
TOWNS.town.yoyang={rate:{rice:1.18,salt:1.2,china:.7,pepper:1.2,ginseng:1.35,silk:.72,silver:1.08},
 train:['blade','spear','bow','gun','armor'],
 kill:[['hare',4,'남문 밖 요양 들'],['roe',3,'남문 밖 요양 들'],['boar',3,'요양 들 개울 남쪽'],['wolf',2,'요양 들 남동쪽 끝']],
 bring:[['meat',3],['herb',3],['hide',3],['roast',3],['tusk',2]],
 guide:[['찻집','쉬기, 음식, 소문','yy_inn'],['대장간','쇳덩이, 벼리기, 만들기','yy_smith'],['무기와 갑옷 가게','칼, 창, 갑옷 사기','yy_iron'],['활 가게','활과 화살통','yy_bow'],['옷집','옷 사기, 옷 짓기','yy_cloth'],['약방','치료, 침, 약초 비싸게 사기','yy_med'],['쌀 도매상','마을 사이 무역','yy_rice'],['관아(요동도사)','의뢰, 평판','yy_office'],['군영 수련장','숙련 쌓기, 비기 배우기','yy_train'],['군량 창고','물건과 엽전 맡기기','yy_store'],['말 시장','북쪽에서 온 말','yy_horse'],['백탑','여덟 모의 벽돌 탑','yy_monk'],['남문','나가면 요양 들 사냥터예요','yy_g3']],
 pets:[['horse',1080,1390,0],['horse',1180,1396,0],['horse',1300,1376,0],['horse',1130,1276,0],['horse',1270,1270,0],['dog',560,1010,70],['dog2',1100,660,50],['chick',330,1330,40],['hen',220,1330,40],['chick',470,1330,30]]};
Object.assign(TOWNS.town.tsushima,{kill:[['hare',4,'동쪽 길 끝 쓰시마 뒷산'],['roe',3,'동쪽 길 끝 쓰시마 뒷산'],['boar',3,'쓰시마 뒷산 개울가'],['wolf',2,'쓰시마 뒷산 개울 건너']]});TOWNS.town.tsushima.guide.push(['뒷산 길목','동쪽으로 나가면 사냥터예요','ts_hunt']);
RULES.folk.push(...[
 // 관아
 {id:'yy_office',n:'요동도사 서리',x:632,y:466,wear:man({hat:'m_mesh',top:'m_feiyu',sash:'m_girdle',shoes:'boots'}),say:'병부에서 내려온 문서가 책상을 덮었소. 짐승이 군량 길을 막는 일까지 우리 몫이오. 맡아 주면 셈은 바로 하겠소.',svc:['job']},
 {id:'yy_g1',n:'관아 문지기',x:690,y:610,wear:{...M2,...spear},say:'요동의 군사 일은 모두 이 문을 지난다. 용무만 말하고 지나가라.'},
 {id:'yy_g2',n:'관아 문지기',x:812,y:610,wear:{...M2,...spear},say:'동쪽에서 급보가 오는 날은 등불이 밤새 꺼지지 않는다.'},
 // 군영
 {id:'yy_train',n:'명군 교관',x:1150,y:566,wear:M1,say:'겁이 나면 발부터 굳는다. 발을 떼는 법부터 다시 배워라.',svc:['train']},
 {id:'yy_s1',n:'창 든 군졸',x:1230,y:630,wear:{...M3,right:'w_spear'},say:'고향에 겨울 옷을 부쳐 달라 했는데 답이 없습니다. 강을 건너기 전에는 오겠지요.'},
 {id:'yy_s2',n:'늙은 군졸',x:1108,y:626,wear:{...M3,beard:'beard_gray'},say:'불가에 앉게. 떠난 사람들 자리가 아직 따뜻하다고 생각하면 견딜 만하네.'},
 {id:'yy_cart',n:'군량 나르는 인부',x:1000,y:668,r:26,wear:poor(),say:'한 수레를 채우면 마을 하나가 겨울을 굶소. 그래도 실으라니 싣는 거요.'},
 // 백탑
 {id:'yy_monk',n:'탑 지키는 노인',x:302,y:762,wear:poor({hat:undefined,hair:'hair_h',beard:'beard_gray'}),say:'이 탑은 나라가 몇 번 바뀌는 동안 여기 서 있었소. 요즘은 떠나는 군사들이 향을 꽂고 가오. 돌아와 뽑는 이는 드물지.'},
 {id:'yy_widow',n:'향 피우는 아낙',x:200,y:758,wear:lady({top:'jeo_white',bottom:'chima_navy'}),say:'남편 이름을 탑에 대고 세 번 불렀어요. 멀리 있어도 들린다고 해서요.'},
 // 큰길
 {id:'yy_inn',n:'찻집 주인',x:404,y:934,rest:5,wear:lady({right:undefined}),say:'뜨거운 차부터 드세요. 성문 밖 바람은 뼈까지 들어와요.',sell:['tea','roast','stew'],svc:['rumor']},
 {id:'yy_cloth',n:'옷집 주인',x:584,y:934,wear:lady({hair:'m_hair_flower',top:'m_ao_red',bottom:'m_ma_blue',sash:'m_knot'}),say:'군복 짓느라 고운 옷감은 뒤로 밀렸어요. 그래도 몇 벌은 남겨 뒀지요.',sell:['cloth','m_brown','m_zhan','m_furcoat','m_ao_red','m_ma_red','m_ma_blue','m_ma_navy','baji','m_damao','m_hair_up','m_hair_flower','m_belt','m_girdle','m_knot','m_white','m_cloth','boots','m_fan'],svc:['sew'],likes:['hide','wolfhide','tigerhide','cloth']},
 {id:'yy_med',n:'약방 의원',x:910,y:934,wear:man({beard:'beard_gray'}),say:'동상과 기침이 제일 많소. 칼에 다친 이는 여기까지 오지도 못하니까.',sell:['tea','herb'],svc:['cure'],likes:['herb','gall','batwing']},
 {id:'yy_iron',n:'무기 가게 주인',x:1060,y:934,wear:poor({top:'m_zhan',sash:'m_girdle'}),say:'좋은 쇠는 군영이 먼저 가져가오. 여기 있는 건 내가 하나하나 두드려 본 것들이오.',sell:['w_club','w_dagger','w_sword','w_spear','m_dao','w_mace','w_gun','l_shield','m_a3_hat','m_a3_top','m_a_pants','m_a3_arm','m_a3_sash','m_a3_shoes','m_a2_helm','m_a2_top','m_a2_arm','m_a2_boots','m_a_belt','m_helm_black','m_ar_navy','m_ar_black','m_a1_helm','m_a1_top','m_a1_pants','m_a1_arm','m_a1_boots','m_helm_mail','m_ar_mail']},
 {id:'yy_bow',n:'활 장인',x:1210,y:934,wear:poor({top:'jeo_white'}),say:'추운 날엔 활이 먼저 언다오. 품에 안고 자는 군사도 있소.',sell:['l_bow','b_quiver','m_quiver'],likes:['tusk','tigerhide']},
 {id:'yy_rice',n:'쌀 도매상',x:1336,y:938,wear:man({top:'m_feiyu',sash:'m_belt'}),say:'쌀값이 아침저녁으로 다르오. 비단과 도자기는 싸졌고. 전쟁이란 게 그렇소.',svc:['market']},
 {id:'yy_tong',n:'조선 역관',x:520,y:990,r:20,wear:{...a,hat:'gat',top:'robe_blue',sash:'sash_red',shoes:'boots'},say:'원군을 청하러 온 사신을 모시고 있소. 이 거리에서 조선말로 우는 사람은 나뿐일 거요.'},
 {id:'yy_lady',n:'장 보러 온 아낙',x:660,y:1000,r:40,wear:lady({top:'m_ao_red',bottom:'m_ma_navy'}),say:'소금이 또 올랐어요. 군영이 큰 솥을 걸면 우리 솥은 비어요.'},
 {id:'yy_east',n:'동문 군관',x:1272,y:986,wear:M1,say:'이 문 밖은 압록강으로 가는 길이다. 군령이 없으면 아무도 내보내지 않는다.'},
 {id:'yy_east2',n:'동문 군졸',x:1322,y:1006,wear:{...M3,...spear},say:'밤이면 강 건너에서 도망 온 사람들이 문을 두드립니다. 새벽까지 열어 주지 못합니다.'},
 {id:'yy_west',n:'서문 군졸',x:172,y:980,wear:{...M2,...spear},say:'서쪽은 산해관을 지나 북경으로 가는 길이다. 지금은 군량 수레만 지난다.'},
 // 남쪽 골목과 말 시장
 {id:'yy_store',n:'군량 창고지기',x:146,y:1240,wear:poor({hat:'jeonrip'}),say:'쌀 한 섬마다 이름을 적소. 맡긴 물건도 똑같이 적어 두겠소.',svc:['box']},
 {id:'yy_smith',n:'대장장이',x:498,y:1236,wear:poor({top:'jeo_white',right:'w_mace'}),say:'말굽이 하루에 백 개요. 그래도 칼 한 자루 벼릴 틈은 내 보리다.',sell:['iron','w_club','w_dagger'],svc:['forge','smith'],likes:['ore','tusk']},
 {id:'yy_old',n:'우물가 할머니',x:452,y:1326,r:14,wear:{hair:'hair_bun',top:'jeo_white',bottom:'chima_navy',shoes:'straw'},say:'아들은 조선으로 간대. 조선이 어느 쪽이냐고 물으니 해 뜨는 쪽이라더군. 그래서 아침마다 저쪽을 봐.'},
 {id:'yy_kid',n:'골목 아이',x:300,y:1300,r:50,wear:{hair:'hair_braid',top:'jeo_yellow',bottom:'baji',shoes:'m_cloth'},say:'수수밭에 숨으면 아무도 못 찾아요. 근데 거기 너구리도 숨어 있어요.'},
 {id:'yy_horse',n:'말 장수',x:1060,y:1262,wear:poor({hat:'jeonrip',top:'m_zhan',sash:'m_girdle',shoes:'boots'}),say:'북쪽 초원에서 온 말들이오. 길이 막혀 멀리는 못 태워 주지만, 길이 열리면 제일 먼저 부르겠소.'},
 {id:'yy_groom',n:'말 돌보는 소년',x:1230,y:1330,r:30,wear:poor({hair:'hair_braid',hat:undefined}),say:'전쟁에 나간 말은 이름을 안 지어 줘요. 지어 주면 보내기 힘들거든요.'},
 // 남문
 {id:'yy_g3',n:'남문 군졸',x:690,y:1550,wear:{...M3,...spear},say:'문밖이 요양 들이다. 토끼와 꿩은 길가에 많고, 개울을 건너면 오소리와 여우가 나온다.'},
 {id:'yy_g4',n:'남문 군졸',x:812,y:1550,wear:{...M2,...spear},say:'해가 지면 문을 닫는다. 늦으면 문밖 주막에서 새워야 한다.'},
 {id:'yy_pub',n:'문밖 주막 주인',x:1092,y:1650,rest:5,wear:poor({top:'jeo_yellow'}),say:'쓰러진 사람을 업어 오는 게 벌써 몇 번째인지. 국물이라도 들고 가시오.',sell:['stew','roast','tea']}
].map(f=>({at:HOME,r:0,...f})),
 {at:'yodeul',id:'yd_farm',n:'수수밭 농부',x:300,y:300,r:0,wear:poor({top:'jeo_white'}),say:'오소리가 밭을 파헤치고, 남은 건 군영이 거둬 가오. 짐승이라도 줄면 숨은 쉬겠소.'},
 {at:'yodeul',id:'yd_watch',n:'돈대 지키는 군졸',x:1128,y:462,r:0,wear:{...M3,...spear},say:'연기가 하나면 적이 보인 것이고, 둘이면 가까운 것이다. 셋은 아직 올려 본 적 없다.'},
 {at:'tsushima',id:'ts_hunt',n:'길목의 사냥꾼',x:1330,y:890,r:0,wear:{hair:'j_hair_mage',top:'j_hita_black',bottom:'j_bag_brown',shoes:'j_zori',back:'j_mino',left:'j_yumi'},say:'이 길로 나가면 뒷산이다. 어귀에는 토끼와 꿩뿐이지만 개울을 건너면 삵이 있다. 해가 지기 전에 내려와라.'});
}
