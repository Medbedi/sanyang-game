"use strict";
// 산해관에서 북경까지: 난하 들판(nanha) → 무너진 장성 망루(mangru, 던전), 난하 들판 → 북경(bukgyeong, 마을). liaoxi.js 다음, fame.js 앞에 읽는다. 레벨은 level.js 의 band.
// 망루 사람들의 바탕은 1595년 계주진 석문채에서 약속한 상을 달라고 하다 진압된 남쪽 군사들이다. 우두머리와 망루 싸움, 이름패는 지어낸 것이고 실존 인물의 이름은 쓰지 않는다.
{
const R=RULES,a={hair:'hair_knot'},w=id=>({...R.folk.find(f=>f.id===id).wear}),M1=w('yy_train'),M2=w('yy_g1'),M3=w('yy_s1');
const cm=(o={})=>({...a,hat:'band',top:'jeo_black',bottom:'baji',shoes:'m_cloth',...o}),man=(o={})=>({...a,hat:'m_damao',top:'m_brown',shoes:'m_white',...o}),lady=(o={})=>({hair:'m_hair_up',top:'m_furcoat',bottom:'m_ma_red',shoes:'flower',...o});
// 남쪽 군사: 누런 바지와 올리브빛 옷. 달아난 뒤라 투구가 없는 사람이 많다
const nam=(o={})=>({...a,hat:'m_a2_helm',top:'m_a2_top',bottom:'m_a_pants',armor:'m_a2_arm',shoes:'m_a3_shoes',...o}),lost=(o={})=>nam({hair:'hair_h',hat:'band',armor:undefined,top:'m_a3_top',...o});
const foot={man:1,rad:9,call:1,late:75};
// 양손도. 갈래의 숫자는 arms.js 가 채운다
R.weapon.m_long??={ab:'blade',two:1,atk:25,r:44,t:.72,m:'swing'};R.price.m_long??=1050;
Object.assign(R.goods,{
 nametag:{n:'나무 이름패',p:85},
 ch_tally:{n:'반으로 갈린 급료표',p:520,fx:{crit:.06,dmg:.04},say:'급소 확률 +6%, 모든 피해 +4%',old:'나머지 반쪽은 관아에 있다. 둘을 맞추면 은을 내준다고 적혀 있다.'},
 ch_brick:{n:'이름을 새긴 벽돌 조각',p:1100,fx:{dodge:.06,regen:.006},say:'저절로 피할 확률 +6%, 싸우는 중에도 생명력이 1초에 0.6%씩 참',old:'성벽을 쌓은 군영의 이름이 찍혀 있다. 그 아래에 누군가 못으로 제 이름을 덧새겼다.'}});
// 여기 적은 레벨은 서로의 차례일 뿐이고, 실제 레벨은 level.js 가 구간에 맞춰 옮긴다
const mk=(lv,{hp_=1,atk_=1,...o})=>{const b=R.foe(lv,0);return{lv,hp:Math.round(b.hp*hp_),atk:Math.round(b.atk*atk_),xp:b.xp,coin:b.coin,...o}},tag=p=>({drop:[['nametag',p]]});
Object.assign(R.mob,{
 dspear:mk(10,{n:'달아난 창병',sp:80,sight:122,range:46,wind:.52,m:'thrust',...foot,...tag(.08),wear:lost({right:'w_spear'})}),
 dknife:mk(11,{n:'달아난 칼잡이',atk_:1.08,sp:86,sight:115,range:32,wind:.44,m:'swing',...foot,...tag(.08),wear:lost({top:'m_a2_top',right:'m_dao'})}),
 dgun:mk(12,{n:'달아난 조총병',hp_:.78,sp:62,sight:168,range:150,wind:.92,m:'shoot',gun:1,...foot,...tag(.08),wear:lost({hat:'jeonrip',right:'w_musket'})}),
 zspear:mk(10,{n:'망루의 장창수',sp:80,sight:128,range:50,wind:.5,m:'thrust',...foot,...tag(.2),wear:nam({right:'w_spear'})}),
 zshield:mk(11,{n:'망루의 방패수',hp_:1.35,atk_:.92,sp:74,sight:118,range:32,wind:.5,m:'swing',...foot,...tag(.2),wear:nam({right:'m_dao',left:'l_shield'})}),
 zgun:mk(12,{n:'망루의 조총수',hp_:.8,sp:60,sight:172,range:152,wind:.88,m:'shoot',gun:1,...foot,...tag(.2),wear:nam({hat:'jeonrip',right:'w_musket'})}),
 zlong:mk(14,{n:'망루의 장도수',hp_:1.1,atk_:1.15,sp:92,sight:132,range:42,wind:.48,m:'swing',...foot,...tag(.3),wear:nam({hat:'m_helm_black',right:'m_long'})}),
 zboss:{n:'돌아가지 않은 파총',tall:80,lv:17,hp:1750,atk:46,sp:88,sight:210,range:46,wind:.5,xp:1700,rad:10,coin:[460,600],man:1,m:'swing',late:300,boss:1,wear:{hair:'b_hair',beard:'beard_rough',top:'m_a2_top',bottom:'m_a_pants',armor:'m_ar_mail',sash:'m_a3_sash',shoes:'m_a2_boots',right:'b2_gwidu'}}});
// ranks: 창 줄이 번갈아 마당을 훑는다(원앙진). 그리는 것은 game.js 의 TRICK
R.boss.zboss={home:'무너진 장성 망루',gap:3.8,tricks:['ranks','charge','volley','sweep'],adds:[[.7,['zspear','zshield']],[.35,['zlong','zgun']]],first:'ch_tally',set:[],more:[['nametag',3]],
 open:'상을 준다기에 성벽을 넘었다. 값을 묻자 활이 왔다. 너도 그 답을 들고 왔느냐.',half:'줄을 맞춰라. 우리가 배운 것은 이것뿐이다. 옆 사람을 살려라.',out:'이름은 다 적어 두었다. 삼천삼백... 아니, 이제 세지 않는다. 가져가서 읽어라.',
 drop:[['ch_tally',.12,'rare'],['ch_brick',.04,'epic'],['b2_gwidu',.08,'arms']]};
R.castle.mangru={boss:'zboss',yard:[400,300,1260,430]};
Object.assign(R.spawn,{bukgyeong:[],
 nanha:[['wolf',1800,950],['wolf',1860,1120],['wolf',1420,1180],['wolf',1340,1260],['dknife',1520,560],['dspear',1420,540],['dspear',1660,480],['dgun',1340,540],['mride',1270,480],['dspear',1300,800],['dknife',1560,980],
  ['dspear',700,520],['dspear',760,560],['dgun',880,570],['dknife',830,430],['dknife',620,470],['dgun',600,560],['dspear',660,340],['dknife',760,320],['dspear',880,340],['mhorse',420,640],['mride',200,620],['dgun',280,500],['dknife',180,500],['dspear',380,520],
  ['wolf',640,1020],['wolf',720,1220],['wolf',560,1260],['dspear',300,1190],['dknife',400,1240],['dgun',220,1150],['mride',500,940],['mhorse',300,820],['wolf',100,1200],['wolf',800,980],['mride',160,790]],
 mangru:[['zspear',1000,1590],['zspear',1100,1580],['zshield',1240,1580],['zgun',1420,1550],['zspear',1380,1580],['zspear',600,1600],['zshield',540,1570],['zgun',380,1580],['zspear',300,1540],['zshield',230,1580],['zspear',290,1400],['zgun',290,1350],
  ['zspear',400,1250],['zlong',480,1240],['zspear',640,1240],['zshield',780,1230],['zgun',860,1210],['zspear',900,1230],['zlong',1060,1200],['zgun',1160,1170],['zshield',1240,1170],['zspear',1330,1160],['zspear',1420,1120],
  ['zlong',1470,840],['zspear',1420,760],['zgun',1300,790],['zshield',1160,800],['zspear',1080,820],['zlong',960,800],['zgun',860,820],['zspear',700,780],['zshield',620,770],['zlong',500,760],['zgun',380,740],['zspear',320,720],
  ['zspear',360,470],['zlong',420,400],['zboss',840,360]]});
Object.assign(R.herbs,{nanha:[[1900,560],[1240,1140],[1420,1000],[620,900],[100,1300],[760,1320],[480,420],[1840,1240]],mangru:[[560,1850],[1120,1850],[180,1560],[1500,1560],[1470,900]],bukgyeong:[[340,1140],[1420,1160],[60,1460],[1900,1160],[960,1960]]});
Object.assign(SKY.area,{nanha:[14,1],mangru:[7,1,[26,26,32,16,0]],bukgyeong:[14,1]});
R.west.bukgyeong=[12.5,43.2];
R.travel.bukgyeong={n:'북경',at:[1716,1390],only:1,say:'황제가 사는 도성이에요. 산해관에서 걸어가면 난하 들판을 지나요.'};
Object.assign(R.folk.find(f=>f.id==='sh_w1'),{say:'이 문을 나가면 북경으로 가는 길이다. 난하 들판에 달아난 군사들이 숨어 있다. 어제까지 같은 솥을 쓰던 자들이다. 공력이 70은 되어야 지난다.'});
TOWNS.town.sanhae.guide.push(['서문','나가면 난하 들판을 지나 북경으로 가는 길이에요','sh_w1']);TOWNS.town.sanhae.kill.push(['dspear',4,'서문 밖 난하 들판'],['dgun',3,'난하 들판의 달아난 군사들']);
TOWNS.town.bukgyeong={rate:{rice:1.28,salt:1.22,china:.66,pepper:1.1,ginseng:1.75,silk:.68,silver:1.2},
 train:['sword','blade','spear','bow','gun','armor'],
 kill:[['dspear',5,'동쪽 난하 들판'],['dknife',4,'동쪽 난하 들판'],['zspear',5,'난하 북쪽 무너진 망루'],['zlong',3,'난하 북쪽 무너진 망루'],['zboss',1,'무너진 망루 꼭대기']],
 bring:[['stew',4],['wolfhide',4],['herb',6],['iron',6],['cloth',5]],
 guide:[['찻집','쉬기, 음식, 소문','bj_tea'],['대장간과 무기 가게','칼, 창, 갑옷, 벼리기, 만들기','bj_iron'],['활 가게','활과 화살통','bj_bow'],['비단 가게','옷 사기, 옷 짓기','bj_cloth'],['약방','치료, 침, 약초 비싸게 사기','bj_med'],['도자기 가게','마을 사이 무역','bj_china'],['병과','의뢰, 평판','bj_office'],['도독부 수련장','숙련 쌓기, 비기 배우기','bj_train'],['호과 창고','물건과 엽전 맡기기','bj_store'],['마구간','말 타고 멀리 가기','bj_horse'],['회동관','조선 사신이 묵는 곳','bj_envoy'],['대명문','황성의 앞문. 닫혀 있어요','bj_d1'],['정양문','성 밖 거리로 나가는 문','bj_z1'],['동쪽 큰길','나가면 난하 들판','bj_e1']],
 pets:[['horse',1600,1380,0],['horse',1780,1384,0],['dog',640,1240,70],['dog2',1240,1880,60],['hen',200,1240,40],['chick',240,1250,30],['dog',1400,960,60]]};
const put=(at,L)=>R.folk.push(...L.map(f=>({at,r:0,...f})));
put('nanha',[
 {id:'nh2_inn',n:'들판 주막 주인',x:1720,y:676,rest:5,wear:cm({top:'jeo_yellow'}),say:'군사가 오면 숨기고 도적이 와도 숨기오. 요즘은 둘이 같은 옷을 입고 오오. 앉으시오, 국은 남았소.',sell:['stew','roast','dried','tea'],svc:['rumor']},
 {id:'nh2_br',n:'돌다리 지키는 군졸',x:1240,y:720,wear:{...M3,side:'s_m_dao',right:'w_spear'},say:'다리 건너 북쪽 길로 가면 무너진 장성이다. 망루에 남쪽 군사들이 올라가 있다. 공력이 75가 안 되면 올라갈 생각도 마라.'},
 {id:'nh2_dig',n:'무덤 파는 사람',x:1600,y:1190,r:10,wear:cm({hair:'hair_h',hat:undefined,top:'jeo_white'}),say:'누구 편이었는지는 안 묻소. 신발을 보면 남쪽 사람인지 북쪽 사람인지는 알지. 남쪽 신발이 많은 달이었소.'},
 {id:'nh2_wife',n:'우물가의 아낙',x:1470,y:566,wear:lady({top:'jeo_white',bottom:'chima_navy'}),say:'그 군사들도 처음엔 돈을 내고 물을 샀어요. 돈이 떨어지니 말이 없어지고, 말이 없어지니 칼을 꺼냈고요.'},
 {id:'nh2_cart',n:'짐수레 인부',x:1700,y:830,r:14,wear:cm(),say:'북경으로 가는 쌀이오. 북경에서 산해관으로 가는 쌀도 이 길로 오오. 가운데 사는 사람만 굶는 거요.'},
 {id:'nh2_w',n:'북경 쪽 척후병',x:80,y:760,wear:{...M2,side:'s_m_dao',right:'w_spear'},say:'서쪽은 북경이다. 길에서 만난 자가 군복을 입었다고 마음 놓지 마라. 군복은 벗기 쉽고 배고픔은 벗기 어렵다.'}]);
put('mangru',[
 {id:'mg_clerk',n:'명부를 든 늙은 서리',x:720,y:1850,rest:5,wear:man({beard:'beard_gray',top:'m_feiyu'}),say:'군영의 이름을 적던 사람이오. 저 위에 있는 자들의 이름도 내가 적었소. 이름패를 보거든 가져다주시오. 역적으로 묻히기 전에 고향에 한 줄은 써 보내려 하오.',sell:['stew','dried','tea'],svc:['nametag']},
 {id:'mg_sol',n:'내려온 남병',x:930,y:1850,wear:lost({beard:'beard_gray'}),say:'저는 제일 먼저 내려왔습니다. 화살이 등 뒤가 아니라 앞에서 왔습니다. 같은 깃발이었습니다. 꼭대기의 파총은 저를 쫓지 않았습니다. 그게 더 무겁습니다.'},
 {id:'mg_doc',n:'군영 의원',x:1010,y:1880,wear:man(),say:'위에서 떨어진 사람도, 위로 올라가다 다친 사람도 같은 말을 하오. 어머니를 부르지.',sell:['tea','herb'],svc:['cure'],likes:['herb','cloth']}]);
put('bukgyeong',[
 {id:'bj_e1',n:'동쪽 길목 수비병',x:1900,y:930,wear:{...M2,side:'s_m_dao',right:'w_spear'},say:'동쪽으로 가면 난하 들판이다. 들어오는 길에서는 짐을 보고, 나가는 길에서는 얼굴을 본다. 공력이 70은 되어야 한다.'},
 {id:'bj_med',n:'약방 의원',x:140,y:940,wear:man({beard:'beard_gray'}),say:'조선 인삼 한 뿌리에 집 한 채가 오간 적도 있소. 전쟁이 난 뒤로는 뿌리보다 소식이 먼저 끊겼소.',sell:['tea','herb'],svc:['cure'],likes:['herb','gall','batwing']},
 {id:'bj_tea',n:'찻집 주인',x:520,y:940,rest:5,wear:lady(),say:'위층은 관리들 자리예요. 동쪽 전쟁 이야기를 하다가도 계단 소리가 나면 날씨 이야기를 해요.',sell:['tea','roast','stew','dried'],svc:['rumor']},
 {id:'bj_cloth',n:'비단 가게 주인',x:700,y:940,wear:lady({hair:'m_hair_flower',top:'m_ao_gold',bottom:'m_ma_blue',sash:'m_knot'}),say:'붉은 비단은 잘 나가고 흰 베는 더 잘 나가요. 흰 베를 사는 손님하고는 값을 다투지 않아요.',sell:['cloth','m_ao_red','m_ao_gold','m_purple','m_feiyu','m_brown','m_zhan','m_furcoat','m_ma_red','m_ma_blue','m_ma_navy','baji','m_damao','m_mesh','m_hair_up','m_hair_flower','m_belt','m_girdle','m_knot','m_white','m_cloth','m_fan'].filter(i=>R.price[i]||R.goods[i]),svc:['sew'],likes:['hide','wolfhide','tigerhide','cloth']},
 {id:'bj_china',n:'도자기 장수',x:860,y:940,wear:man({top:'m_feiyu',sash:'m_belt'}),say:'깨지기 쉬운 것을 파는 사람은 난리를 제일 먼저 아오. 짚값이 오르면 먼 데서 군사가 움직인 거요.',svc:['market']},
 {id:'bj_iron',n:'대장장이',x:1160,y:940,wear:cm({top:'jeo_white',right:'w_mace'}),say:'궁궐에 쓸 못을 치라 하고, 화살촉도 치라 하오. 쇠는 한 덩이인데 말이오.',sell:['iron','w_dagger','w_sword','w_spear','m_dao','w_mace','w_gun','w_musket','l_shield','m_a2_helm','m_a2_top','m_a2_arm','m_a2_boots','m_a_belt','m_a_pants','m_helm_black','m_ar_navy','m_ar_black','m_a1_helm','m_a1_top','m_a1_pants','m_a1_arm','m_a1_boots','m_helm_mail','m_ar_mail','m_helm_silver','m_ar_gold'].filter(i=>R.price[i]||R.goods[i]),svc:['forge','smith'],likes:['ore','tusk']},
 {id:'bj_bow',n:'활 장인',x:1310,y:940,wear:cm({top:'jeo_white'}),say:'물소 뿔은 남쪽에서 오고 심줄은 북쪽에서 오오. 활 하나에 천하가 다 들어 있는데, 겨누는 곳은 늘 한 사람이지.',sell:['l_bow','b_quiver','m_quiver'],likes:['tusk','tigerhide']},
 {id:'bj_wine',n:'술집 주인',x:1700,y:940,wear:cm({top:'jeo_yellow'}),say:'개선한 장수보다 돌아온 군졸이 술을 많이 사오. 혼자 와서 두 잔을 시키고, 한 잔은 그대로 두고 가오.',sell:['roast','stew','dried','tea'],svc:['rumor']},
 {id:'bj_book',n:'책방 주인',x:1870,y:940,wear:man({beard:'beard_gray'}),say:'조선 사람들은 책을 사 가오. 나라가 불타는데 책이라니 했더니, 불탔으니 산다고 하더이다.'},
 {id:'bj_office',n:'병과 관리',x:540,y:690,wear:man({hat:'m_mesh',top:'m_feiyu',sash:'m_girdle',shoes:'boots'}),say:'동쪽에 보낸 군사, 북쪽에 남은 군사, 달아난 군사. 세 숫자를 더하면 처음 숫자가 나와야 하오. 한 번도 나온 적이 없소.',svc:['job']},
 {id:'bj_store',n:'호과 창고지기',x:86,y:690,wear:cm({hat:'jeonrip'}),say:'나라 창고는 비었어도 남의 물건에는 손대지 않소. 그것까지 무너지면 끝이오.',svc:['box']},
 {id:'bj_train',n:'도독부 교관',x:330,y:800,wear:{...M1,right:'w_spear'},say:'여기서 배운 군사가 조선으로 만 명씩 갔다. 돌아온 자에게 물어 가르침을 고쳤다. 너는 고친 것을 배운다.',svc:['train']},
 {id:'bj_g1',n:'도독부 문지기',x:250,y:680,wear:{...M2,right:'w_spear'},say:'안에서는 지도를 펴 놓고 있다. 지도에는 강과 산만 있고 사람은 없다.'},
 {id:'bj_d1',n:'대명문 파수병',x:900,y:400,wear:{...M2,right:'w_spear'},say:'이 문은 나라의 큰일에만 열린다. 백성이 지나갈 문이 아니다.'},
 {id:'bj_d2',n:'대명문 파수병',x:1100,y:400,wear:{...M2,right:'w_spear'},say:'불난 밤에는 안쪽 하늘이 낮 같았다. 우리는 문을 등지고 서 있으라는 명을 받았다. 그래서 백성들 얼굴만 봤다. 다들 붉었다.'},
 {id:'bj_wood',n:'나무 끄는 역부',x:1220,y:440,r:14,wear:cm(),say:'궁궐 기둥감은 먼 남쪽 산에서 오오. 한 그루에 백 명이 붙고, 도착하면 여든 명이오.'},
 {id:'bj_stall',n:'기반가 장사꾼',x:830,y:700,r:12,wear:cm({top:'jeo_yellow'}),say:'황궁 앞에서 장사한다고 다들 부러워하지요. 궁이 탄 뒤로 세금이 두 번 올랐습니다.',sell:['dried','roast','cloth','m_fan']},
 {id:'bj_ritual',n:'예부 서리',x:1520,y:680,wear:man({hat:'m_mesh',top:'m_feiyu',sash:'m_girdle',shoes:'boots'}),say:'조선에서 온 글은 울면서 쓴 글이오. 읽는 사람도 처음에는 울었소. 스무 통쯤 되니 이제 날짜부터 보오.'},
 {id:'bj_envoy',n:'조선에서 온 사신',x:1810,y:716,wear:{...a,hat:'gat',top:'robe_blue',bottom:'baji',shoes:'boots',beard:'beard_black'},say:'군사를 청하는 글을 품고 압록강을 건넜네. 고개 숙이는 일이라면 얼마든지 하겠네. 숙인 만큼 고향에 사람이 남는다면.'},
 {id:'bj_trans',n:'조선 역관',x:1640,y:770,r:12,wear:{...a,hat:'gat',top:'jeo_white',bottom:'baji',shoes:'straw'},say:'나리가 하신 말씀을 그대로 옮기면 일이 안 되고, 고쳐 옮기면 잠이 안 옵니다.'},
 {id:'bj_wid',n:'명부를 보러 온 아낙',x:610,y:800,r:10,wear:lady({top:'jeo_white',bottom:'chima_navy'}),say:'죽은 사람 명부에 없으면 산 거라고 했어요. 산 사람 명부에도 없대요. 그럼 제 남편은 어디 적혀 있나요?'},
 {id:'bj_vet',n:'평양에서 돌아온 군졸',x:930,y:1130,r:8,wear:lost({hat:'jeonrip'}),say:'평양 성벽은 얼음이었습니다. 위로 올라간 사람 가운데 이름을 아는 건 셋입니다. 셋 다 저보다 먼저 올라갔습니다.'},
 {id:'bj_monk',n:'관제묘 지키는 노인',x:920,y:1480,wear:cm({hair:'hair_h',hat:undefined,top:'jeo_white',beard:'beard_gray'}),say:'떠나는 군사는 이기게 해 달라 빌고, 어미들은 지게 해도 좋으니 돌려보내 달라 비오. 관우 장군도 난처하실 거요.'},
 {id:'bj_ref',n:'성안의 피란민',x:250,y:1450,r:12,wear:cm(),say:'요동에서 왔소. 여기까지 오면 전쟁이 없을 줄 알았는데, 전쟁 값은 여기서도 내더이다.'},
 {id:'bj_well',n:'물 긷는 아낙',x:690,y:1350,r:12,wear:lady({top:'m_brown',bottom:'m_ma_navy'}),say:'북경 우물은 쓴물이 많아요. 단물 나는 우물은 주인이 있고요.'},
 {id:'bj_kid',n:'골목 아이',x:560,y:1260,r:50,wear:{hair:'hair_braid',top:'jeo_yellow',bottom:'baji',shoes:'m_cloth'},say:'군사놀이 할 때 왜군은 아무도 안 하려고 해요. 그래서 맨날 제일 어린 애가 해요.'},
 {id:'bj_horse',n:'마부',x:1690,y:1384,horse:1,wear:cm({hat:'jeonrip',top:'m_zhan',sash:'m_girdle',shoes:'boots'}),say:'산해관까지 좋은 말로 닷새 길이오. 급한 사람은 사흘에 가고, 말은 거기서 죽소.'},
 {id:'bj_z1',n:'정양문 수비병',x:940,y:1610,wear:{...M2,right:'w_spear'},say:'해가 지면 닫는다. 닫힌 뒤에 두드리는 소리는 못 들은 것으로 한다. 그것도 명령이다.'},
 {id:'bj_rice2',n:'성 밖 쌀장수',x:700,y:1876,wear:man(),say:'성안 값은 관리가 정하고 성 밖 값은 배고픔이 정하오.',svc:['market']},
 {id:'bj_ant',n:'골동품 장수',x:1440,y:1876,wear:man({beard:'beard_black'}),say:'요즘은 조선 물건이 들어오오. 어디서 났느냐고는 안 묻소. 물으면 나도 살 수가 없으니까.'},
 {id:'bj_fort',n:'점치는 노인',x:1080,y:1870,wear:cm({hair:'hair_h',hat:undefined,top:'jeo_white',beard:'beard_gray'}),say:'돌아오느냐고들 묻지. 나는 늦는다고만 하오. 거짓말은 아니니까.'}]);
}
