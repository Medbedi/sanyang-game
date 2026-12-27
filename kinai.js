"use strict";
// 나고야성에서 배로 오사카(osaka, 마을) → 요도강 갈대밭(yodo) → 교토(kyoto, 마을) → 헐린 저택(juraku, 던전). jifu.js 다음, fame.js 앞에 읽는다. 레벨은 level.js 의 band.
// 바탕: 1595년에 집주인이 죽임을 당하고 헐린 큰 저택, 산조 강변에서 처형된 식구 서른아홉 사람, 1597년 무렵의 귀무덤, 전쟁에 끌려온 조선 사람들.
// 우두머리와 언문 편지는 지어낸 것이고, 실존 인물의 이름은 쓰지 않는다.
{
const R=RULES,j=(top,bottom,o={})=>({hair:'j_hair_mage',top,bottom,shoes:'j_zori',...o}),jw=(top,o={})=>({hair:'j_hair_miko',top,bottom:'j_hak_gray',shoes:'j_zori',...o});
const jo=(o={})=>({hair:'hair_h',top:'jeo_white',bottom:'baji',shoes:'straw',...o}),jow=(o={})=>({hair:'hair_bun',top:'jeo_white',bottom:'chima_navy',shoes:'straw',...o});
const ron=(o={})=>({hair:'jp_hair_low',top:'j_hita_black',bottom:'j_bag_brown',shoes:'j_zori',...o}),guard=(o={})=>({hair:'j_hair_mage',hat:'j_a3_hat',top:'j_hita_blue',bottom:'j_bag_blue',armor:'j_a3_arm',shoes:'j_sune',right:'j_yari',...o});
const house=(o={})=>({hair:'jp_hair_low',hat:'j_a2_helm',top:'j_a_kote',bottom:'j_a_pants',armor:'j_a2_arm',shoes:'j_a2_shoes',...o});
const foot={man:1,rad:9,call:1,late:75},copy=id=>[...R.folk.find(f=>f.id===id).sell];
Object.assign(R.goods,{
 letter:{n:'언문 편지',p:80},
 ch_tile:{n:'금박 기와 조각',p:560,fx:{dmg:.06,ki:.15},say:'모든 피해 +6%, 기력 +15%',old:'헐린 저택의 지붕에서 떨어졌다. 뒷면에 기와장이의 손자국이 남아 있다.'},
 ch_tsuba:{n:'갈라진 칼 날밑',p:1150,fx:{crit:.08,hp:.05},say:'급소 확률 +8%, 생명력 +5%',old:'국화 한 송이를 새기다 말았다. 갈라진 틈에 붉은 칠이 아니라 녹이 배어 있다.'}});
// 여기 적은 레벨은 서로의 차례일 뿐이고, 실제 레벨은 level.js 가 구간에 맞춰 옮긴다
const mk=(lv,{hp_=1,atk_=1,...o})=>{const b=R.foe(lv,0);return{lv,hp:Math.round(b.hp*hp_),atk:Math.round(b.atk*atk_),xp:b.xp,coin:b.coin,...o}},let_=p=>({drop:[['letter',p]]});
Object.assign(R.mob,{
 yspear:mk(10,{n:'굶주린 창잡이',sp:78,sight:122,range:46,wind:.52,m:'thrust',...foot,...let_(.06),wear:ron({hat:'j_a3_hat',right:'j_yari'})}),
 ysword:mk(11,{n:'떠돌이 무사',atk_:1.08,sp:88,sight:118,range:33,wind:.44,m:'swing',...foot,...let_(.06),wear:ron({sash:'j_two',right:'j_katana'})}),
 ygun:mk(12,{n:'돌아온 조총병',hp_:.78,sp:60,sight:168,range:150,wind:.92,m:'shoot',gun:1,...foot,...let_(.06),wear:ron({hat:'j_a3_hat',armor:'j_a3_arm',right:'w_musket'})}),
 yslave:mk(13,{n:'사람 장사꾼의 칼잡이',hp_:1.15,sp:82,sight:124,range:33,wind:.46,m:'swing',...foot,...let_(.3),wear:ron({hair:'jp_hair_saka',top:'j_hita_red',back:'j_mino',right:'j_katana'})}),
 hspear:mk(10,{n:'저택의 창잡이',sp:80,sight:128,range:50,wind:.5,m:'thrust',...foot,wear:house({right:'j_yari'})}),
 hsword:mk(11,{n:'저택의 무사',hp_:1.1,sp:90,sight:122,range:34,wind:.44,m:'swing',...foot,wear:house({right:'j_katana'})}),
 hgun:mk(12,{n:'저택의 조총수',hp_:.8,sp:60,sight:172,range:152,wind:.88,m:'shoot',gun:1,...foot,wear:house({hat:'j_a3_hat',right:'w_musket'})}),
 hnagi:mk(14,{n:'저택의 나기나타 무사',hp_:1.15,atk_:1.12,sp:84,sight:132,range:50,wind:.52,m:'swing',...foot,wear:house({hat:'j_helm_red',armor:'j_ar_black',right:'b2_nagi'})}),
 hboss:{n:'문을 지키는 호위대장',tall:80,lv:17,hp:1750,atk:46,sp:94,sight:210,range:46,wind:.48,xp:1700,rad:10,coin:[460,600],man:1,m:'swing',late:300,boss:1,wear:{hair:'jp_hair_low',beard:'beard_rough',top:'j_hita_black',bottom:'j_hak_white',armor:'j_ar_black',shoes:'j_sune',right:'b2_odachi'}}});
// cuts: 둘레에 가는 금이 하나씩 그어진 뒤 그은 차례대로 베인다. 그리는 것은 game.js 의 TRICK
R.boss.hboss={home:'헐린 저택',gap:3.6,tricks:['cuts','charge','sweep','cuts','volley'],adds:[[.7,['hspear','hsword']],[.35,['hnagi','hgun']]],first:'ch_tile',set:[],more:[],
 open:'주인은 벌을 받았고 집은 헐렸다. 문만 남았다. 문이 있으면 지키는 자도 있어야지.',half:'강가에서 서른아홉을 보았다. 나는 칼을 차고도 서 있었다. 오늘은 서 있지 않겠다.',out:'이제 지킬 것이 없다. 문을 닫아라. 아니... 열어 두어라. 누가 돌아올지도 모르니.',
 drop:[['ch_tile',.12,'rare'],['ch_tsuba',.04,'epic'],['b2_odachi',.05,'arms']]};
R.castle.juraku={boss:'hboss',yard:[500,370,1260,540]};
Object.assign(R.spawn,{osaka:[],kyoto:[],
 yodo:[['yspear',860,1100],['ysword',960,1080],['yspear',1200,930],['ygun',1300,960],['ysword',1400,740],['yspear',1560,580],['ygun',1560,480],
  ['ysword',1340,1240],['yspear',1430,1240],['ygun',1530,1240],['ysword',1620,1280],['yspear',1460,1310],['ysword',1700,1290],['ygun',1300,1330],['yspear',1660,740],['ysword',1740,830],['ygun',1800,960],
  ['yslave',330,390],['yslave',250,310],['yslave',420,340],['ygun',560,390],['yslave',660,360],['yslave',760,300],['yslave',900,340],['ygun',960,280],['yslave',640,490],['yslave',140,310],['ysword',540,260],
  ['boar',520,1440],['boar',680,1480],['boar',140,1360],['boar',110,1290],['boar',560,960],['boar',880,960],['boar',1660,1420]],
 juraku:[['hspear',880,1440],['hsword',780,1440],['hspear',980,1440],['hgun',700,1360],['hspear',560,1390],['hsword',420,1340],['hspear',300,1440],['hgun',240,1360],['hspear',1160,1440],['hsword',1300,1370],['hgun',1440,1440],['hspear',1480,1340],
  ['hsword',380,1190],['hspear',460,1110],['hnagi',620,1210],['hgun',700,1100],['hspear',820,1080],['hsword',1000,1060],['hspear',1160,1100],['hgun',1420,1240],['hnagi',1520,1230],['hsword',1420,1160],['hspear',780,940],['hnagi',900,950],['hsword',1180,980],['hspear',1330,940],
  ['hnagi',1300,780],['hsword',1200,740],['hgun',1100,700],['hspear',980,690],['hsword',700,700],['hnagi',420,700],['hspear',340,740],['hgun',500,680],['hsword',1480,760],['hspear',1560,780],['hspear',880,600],['hboss',880,430]]});
Object.assign(R.herbs,{osaka:[[700,220],[60,480],[900,1330],[1480,900],[240,1200]],yodo:[[480,1330],[760,1240],[1100,1300],[1560,680],[820,420],[180,980],[1380,1080],[1900,1320]],kyoto:[[430,160],[1300,300],[1560,640],[1960,1600],[160,1420]],juraku:[[320,1860],[1500,1860],[1000,1310],[140,1160],[1640,1000]]});
Object.assign(SKY.area,{osaka:[5],yodo:[5,1],kyoto:[5],juraku:[5,1]});
// 세토 내해 뱃길(sea2.png). 나고야성은 두 바다 지도에 모두 나온다. m 은 그림 안의 자리(%)
R.sail2={nagoya:{...R.sail.nagoya,m:[8,74]},osaka:{n:'오사카',m:[86,46],at:[420,1800],say:'검은 천수가 내려다보는 장사꾼의 도시예요. 바닷길로 세토 내해를 지나요.'},kyoto:{n:'교토',m:[91,20],at:[760,1960],say:'요도강을 거슬러 오르는 배로 가요. 걸어가면 요도강 갈대밭을 지나요.'}};
R.lane2=[[[3.5,66],[9,60],[16.5,54.5],[19.5,57],[25,59.3],[31,61.5],[36.2,66],[41.4,60],[46.7,54.5],[54,49],[61.5,45.8],[69,43.5],[74,40.5],[78,36],[82,35.2],[88,35.8]],[[88,35.8],[90,30],[92.5,25]]];
const ng=R.folk.find(f=>f.id==='ng_ferry');ng.say='큰 배 사이로 빠져나가는 게 제일 어렵다니까. 쓰시마로도 가고, 세토 내해를 지나 오사카로도 가네. 자, 어디로 갈까?';
TOWNS.town.nagoya.guide.find(q=>q[2]==='ng_ferry')[1]='쓰시마로 가는 배, 오사카로 가는 배';
Object.assign(TOWNS.town,{
 osaka:{rate:{rice:.84,salt:.9,china:1.42,pepper:.86,ginseng:1.6,silk:1.22,silver:.72},
  train:['blade','spear','gun','dagger','trade'].filter(k=>R.ability[k]),
  kill:[['yspear',5,'북쪽 요도강 갈대밭'],['ysword',4,'북쪽 요도강 갈대밭'],['yslave',4,'요도강 널다리 건너'],['ygun',3,'요도강 갈대밭'],['hspear',5,'교토 서쪽 헐린 저택']],
  bring:[['stew',4],['ore',6],['iron',6],['cloth',5],['tea',5]],
  guide:[['여관','쉬기, 음식, 소문','os_inn'],['칼 가게','칼과 창','os_sword'],['갑옷 가게','갑옷과 투구','os_armor'],['대장간','쇳덩이, 벼리기, 만들기','os_smith'],['옷감 가게','옷 사기, 옷 짓기','os_cloth'],['약방','치료, 침','os_med'],['쌀 도매상','마을 사이 무역','os_rice'],['봉행소','의뢰, 평판','os_office'],['도장','숙련 쌓기, 비기 배우기','os_dojo'],['곳간','물건과 엽전 맡기기','os_store'],['끌려온 사람들','언문 편지를 받는 조선 선비','os_scholar'],['성문','닫혀 있어요','os_g1'],['북쪽 길','나가면 요도강 갈대밭','os_n1'],['뱃사공','나고야성과 교토로 가는 배','os_ferry']],
  pets:[['dog',640,1190,70],['dog2',1100,1180,60],['chick',1440,890,30],['hen',1460,900,30],['horse',1080,1470,0],['horse',1180,1472,0]]},
 kyoto:{rate:{rice:1.18,salt:1.2,china:1.55,pepper:1.12,ginseng:1.7,silk:.9,silver:.95},
  train:['sword','blade','bow','spear','armor'],
  kill:[['hspear',5,'서쪽 헐린 저택'],['hsword',4,'서쪽 헐린 저택'],['hnagi',3,'헐린 저택 안뜰'],['hboss',1,'헐린 저택 큰 마당'],['ysword',4,'남쪽 요도강 갈대밭']],
  bring:[['tea',6],['silk',2],['herb',6],['cloth',5],['stew',4]],
  guide:[['여관','쉬기, 음식, 소문','ky_inn'],['칼 가게','칼과 창','ky_sword'],['활 가게','활과 화살통','ky_bow'],['갑옷 가게','갑옷과 투구','ky_armor'],['대장간','쇳덩이, 벼리기, 만들기','ky_smith'],['비단 짜는 집','옷 사기, 옷 짓기','ky_cloth'],['약방','치료, 침, 약초 비싸게 사기','ky_med'],['찻사발 가게','마을 사이 무역','ky_bowl'],['관청','의뢰, 평판','ky_office'],['도장','숙련 쌓기, 비기 배우기','ky_dojo'],['곳간','물건과 엽전 맡기기','ky_store'],['산조 다리','강변에 작은 무덤이 있어요','ky_nun'],['귀무덤','대불전 앞, 흙으로 쌓은 무덤','ky_jo1'],['서쪽 길','나가면 헐린 저택','ky_w1'],['남쪽 흙둑','나가면 요도강 갈대밭','ky_s1'],['강배 사공','오사카로 가는 배','ky_ferry']],
  pets:[['dog',560,1010,60],['dog2',980,1370,60],['hen',160,1210,30],['chick',200,1220,30],['horse',1020,1926,0]]}});
const put=(at,L)=>R.folk.push(...L.map(f=>({at,r:0,...f})));
put('osaka',[
 {id:'os_ferry',n:'오사카 뱃사공',x:372,y:1600,ferry:1,wear:j('j_hita_blue','j_bag_blue'),say:'나고야로 가는 배는 군량을 싣고, 오는 배는 사람을 싣고 오오. 둘 다 무게로 셈하지. 어디로 가시오?'},
 {id:'os_inn',n:'여관 주인',x:120,y:716,rest:5,wear:jw('j_haori'),say:'떠나는 무사들이 방값을 미리 내고 가요. 돌아와서 묵겠다고요. 그 방들은 아직 비워 두고 있어요.',sell:['onigiri','stew','roast','tea'],svc:['rumor']},
 {id:'os_med',n:'약방 주인',x:560,y:716,wear:j('j_kami_gray','j_hak_gray'),say:'조선에서 온 의원에게 침놓는 법을 배웠소. 스승이라 부르고 싶은데, 그이는 묶여서 온 사람이오.',sell:['tea','herb'],svc:['cure'],likes:['herb','gall']},
 {id:'os_rice',n:'쌀 도매상',x:720,y:716,wear:j('j_haori','j_hak_stripe'),say:'전쟁이 길면 쌀값이 오르고, 끝난다는 소문이 돌면 내리오. 나는 그 소문을 하루에 두 번씩 듣소.',svc:['market']},
 {id:'os_g1',n:'큰 문 문지기',x:1270,y:690,wear:guard(),say:'성문은 닫혔다. 안에서 무슨 일이 있는지는 우리도 모른다. 요즘은 의원만 드나든다.'},
 {id:'os_g2',n:'큰 문 문지기',x:1390,y:690,wear:guard(),say:'천수의 검은 옻칠을 보고 까마귀라고 하는 자들이 있다. 들은 것으로 치지 않겠다.'},
 {id:'os_st1',n:'성돌 끄는 인부',x:1090,y:730,r:14,wear:j('j_hita_blue','j_bag_brown',{hair:'hair_h'}),say:'이 돌 하나에 이백 명이 붙소. 밧줄이 끊어지면 앞사람들은 비킬 새가 없지.'},
 {id:'os_st2',n:'석공',x:1720,y:726,wear:j('j_hita_black','j_bag_brown',{right:'w_mace'}),say:'돌마다 표식을 새긴다오. 누가 바쳤는지 알아야 하니까. 끌다 죽은 사람은 새길 데가 없고.'},
 {id:'os_cloth',n:'옷감 장수',x:60,y:1106,wear:jw('j_furisode'),say:'솜이 귀해요. 조선에서 온 무명이 제일 따뜻한데, 누가 짠 건지 생각하면 손이 시려요.',sell:copy('ng_cloth'),svc:['sew'],likes:['cloth','hide']},
 {id:'os_salt',n:'소금 장수',x:330,y:1106,wear:j('j_hita_blue','j_bag_blue'),say:'소금은 장도 담그고 고기도 절이오. 조선에서 올라온 통에도 우리 소금이 들었다오. 그 통은 열어 보지 마시오.'},
 {id:'os_sword',n:'칼 장수',x:540,y:1106,wear:j('j_haori','j_hak_gray',{sash:'j_two'}),say:'이기고 온 사람은 칼을 갈러 오고, 많이 본 사람은 칼을 팔러 오오. 올해는 파는 쪽이 많소.',sell:copy('ng_sword')},
 {id:'os_armor',n:'갑옷 장수',x:680,y:1106,wear:j('j_hita_black','j_bag_brown'),say:'구멍 난 데는 기워 드리오. 어디서 난 구멍인지는 안 묻는 게 이 장사요.',sell:copy('ng_armor')},
 {id:'os_tea',n:'찻집 주인',x:820,y:1106,rest:5,wear:jw('j_uchi'),say:'바다를 건너온 찻사발이 비싸게 팔려요. 만든 사람은 저기 울타리 안에 있고요.',sell:['tea','onigiri','stew'],svc:['rumor']},
 {id:'os_paper',n:'종이 장수',x:1220,y:1106,wear:j('j_kami_gray','j_hak_gray'),say:'편지지가 잘 나가오. 답장이 온다는 사람은 드물지만.'},
 {id:'os_wine',n:'술집 주인',x:1370,y:1106,wear:j('j_hita_red','j_bag_brown'),say:'돌아온 병사들은 물소리를 싫어하오. 강에서 무얼 봤는지 말은 안 하고, 강 쪽 자리에는 앉지 않지.',sell:['stew','roast','dried'],svc:['rumor']},
 {id:'os_oil',n:'기름 장수',x:1650,y:1106,wear:j('j_hita_blue','j_bag_brown'),say:'밤마다 성에서 기름을 통째로 사 가오. 어둠을 무서워하는 분이 계신 모양이오.'},
 {id:'lk_osaka',n:'가미유이',x:900,y:1106,wear:j('j_hita_black','j_bag_brown'),say:'배 타러 가는 분은 짧게, 배에서 내린 분은 천천히 해 드립니다. 내린 분들은 거울을 오래 보시거든요.',svc:['hair']},
 {id:'os_smith',n:'대장장이',x:120,y:1464,wear:j('j_hita_blue','j_bag_blue',{right:'w_mace'}),say:'사카이에서는 총을 만들고 여기서는 못을 만든다오. 못이 더 어렵소. 백 년을 버텨야 하니까.',sell:['iron','w_mace','j_katana','j_yari'],svc:['forge','smith'],likes:['ore','tusk']},
 {id:'os_ship',n:'배 주인',x:290,y:1466,wear:j('j_haori','j_hak_stripe'),say:'군선으로 내준 배가 열두 척이오. 돌아온 건 셋이고. 한 척은 배만 돌아왔소.'},
 {id:'os_store',n:'곳간지기',x:670,y:1466,wear:j('j_hita_red','j_bag_blue'),say:'맡긴 사람이 죽어도 삼 년은 그대로 둡니다. 삼 년 된 짐이 부쩍 늘었습니다.',svc:['box']},
 {id:'os_groom',n:'마구간지기',x:1130,y:1470,wear:j('j_hita_blue','j_bag_brown'),say:'말도 바다를 건너면 며칠을 못 먹어요. 사람은 더 오래 못 먹더군요.'},
 {id:'os_office',n:'봉행소 관리',x:1360,y:1466,wear:j('j_soku_black','j_hak_gray',{hat:'j_eboshi',sash:'j_two'}),say:'들어온 쌀, 나간 군사, 끌려온 사람. 장부 셋을 쓰는데 마지막 장부는 이름 칸이 비어 있소.',svc:['job']},
 {id:'os_dojo',n:'도장 사범',x:980,y:1160,wear:j('j_kami_gray','j_hak_gray',{right:'j_katana'}),say:'바다를 건너지 않은 자의 칼은 곱고, 건너갔다 온 자의 칼은 짧다. 살고 싶으면 뒤엣것을 배워라.',svc:['train']},
 {id:'os_n1',n:'북쪽 길목 문지기',x:470,y:190,wear:guard(),say:'이 길로 가면 요도강 갈대밭을 지나 교토다. 싸움터에서 돌아온 자들이 갈대 속에 숨어 산다. 공력이 70은 되어야 지난다.'},
 {id:'os_scholar',n:'끌려온 조선 선비',x:1740,y:1400,wear:jo({hair:'hair_knot',hat:'gat',top:'robe_blue',beard:'beard_black'}),say:'글을 안다고 살려 두더이다. 그래서 끌려온 이들의 편지를 대신 쓰고 있소. 강가의 장사꾼들이 사람을 팔 때 편지는 빼앗아 버린다 하니, 보거든 가져다주시오. 떠나는 배마다 한 통씩 숨겨 보내고 있소.',svc:['letter']},
 {id:'os_pot',n:'끌려온 사기장',x:1860,y:1370,wear:jo({hat:'band',beard:'beard_gray'}),say:'좋은 흙을 찾으면 이름을 새로 준다고 합디다. 흙은 어디에나 있소. 내 이름은 남원에 두고 왔소.'},
 {id:'os_jow',n:'끌려온 아낙',x:1690,y:1330,wear:jow(),say:'배에서 아이 손을 놓쳤어요. 내릴 때 세어 보니 사람 수는 맞대요. 우리 아이가 아닌 아이가 있었던 거지요.'},
 {id:'os_jog',n:'울타리 지키는 병사',x:1760,y:1490,wear:guard({hat:undefined}),say:'나도 건너갔다 왔다. 저 사람들 마을을 안다. 그래서 여기 서 있으라고 한 것 같다.'},
 {id:'os_por',n:'짐꾼',x:1280,y:1590,r:40,wear:j('j_hita_blue','j_bag_blue',{hair:'hair_h'}),say:'소금에 절인 통은 아무도 지려고 하지 않아요. 제비를 뽑아서 져요.'},
 {id:'os_kid',n:'골목 아이',x:620,y:820,r:50,wear:j('j_hita_red','j_bag_brown',{hair:'hair_h'}),say:'아버지는 조선에서 큰 밭을 받는대요. 밭을 받으면 데리러 온다고 했어요.'}]);
put('yodo',[
 {id:'yo_inn',n:'둑길 찻집 노파',x:560,y:1156,rest:5,wear:jw('j_kami_gray'),say:'강배가 다닐 때는 뱃사공들 노래가 들렸지. 지금은 갈대 소리뿐이야. 앉게. 갈대가 멈추면 누가 온 거니까 일어나고.',sell:['onigiri','stew','tea','dried'],svc:['rumor']},
 {id:'yo_g',n:'둑 지키는 병사',x:820,y:1080,wear:guard(),say:'이 둑은 여러 영주가 나누어 쌓았다. 북쪽 널다리를 건너면 사람 장사꾼들의 움막이다. 관청은 모르는 일이라고 한다.'},
 {id:'yo_pr',n:'돌부처 닦는 중',x:1090,y:900,wear:j('j_hita_black','j_hak_gray',{hair:'hair_h',hat:'j_eboshi'}),say:'강에서 건진 이들이 열둘이면 돌부처도 열둘이라야 하는데, 돌이 모자라 셋이서 나누어 맡고 있소.'},
 {id:'yo_far',n:'물에 잠긴 마을 농부',x:1240,y:1140,r:10,wear:j('j_hita_blue','j_bag_brown',{hair:'hair_h'}),say:'둑을 쌓으려고 강을 옮겼더니 강이 우리 논으로 왔소. 높은 분들은 길이 곧아졌다고 좋아하더이다.'},
 {id:'yo_girl',n:'도망쳐 나온 처녀',x:470,y:1210,wear:jow({hair:'hair_braid',top:'jeo_pink'}),say:'갈대 속에서 사흘을 있었어요. 조선말이 들려서 나왔는데, 왜병이 배운 조선말이었어요. 당신은 아니지요?'},
 {id:'yo_k',n:'교토 쪽 파수병',x:1800,y:480,wear:guard(),say:'동쪽 길은 교토다. 지난달까지 같은 깃발을 들던 자를 벤다. 베고 나면 얼굴을 안 본다.'}]);
put('kyoto',[
 {id:'ky_ferry',n:'강배 사공',x:722,y:1890,ferry:1,wear:j('j_hita_blue','j_bag_blue'),say:'오사카까지는 물이 데려다주고, 올 때는 줄로 끌고 오오. 내려가는 건 뭐든 쉽지.'},
 {id:'ky_s1',n:'흙둑 파수병',x:800,y:1930,wear:guard(),say:'이 흙둑은 도성을 한 바퀴 두른다. 남쪽은 요도강 갈대밭이다. 공력이 70은 되어야 나간다.'},
 {id:'ky_inn',n:'여관 주인',x:80,y:534,rest:5,wear:jw('j_haori'),say:'서쪽 저택에 불빛이 보여도 못 본 척하세요. 헐린 집에 등을 켜는 사람은 산 사람이 아니거나, 산 걸 잊은 사람이에요.',sell:['onigiri','stew','roast','tea'],svc:['rumor']},
 {id:'ky_w1',n:'서쪽 길목 파수병',x:110,y:600,wear:guard(),say:'이 길 끝이 헐린 저택이다. 집주인은 두 해 전에 벌을 받았고, 기와 하나까지 헐라 했다. 그런데 문을 지키는 자들이 있다. 공력이 78은 되어야 한다.'},
 {id:'ky_brush',n:'붓 만드는 노인',x:340,y:534,wear:j('j_kami_gray','j_hak_gray'),say:'요즘 붓은 이름 지우는 데 많이 쓰이오. 쓰는 붓보다 지우는 붓이 빨리 닳더이다.'},
 {id:'ky_pal',n:'어소 문지기',x:760,y:456,wear:j('j_soku_black','j_hak_white',{hat:'j_eboshi',right:'j_shaku'}),say:'담이 낮은 것은 가난해서가 아니라 넘을 사람이 없어서였소. 예전에는 말이오.'},
 {id:'ky_fan',n:'부채 장수',x:1210,y:534,wear:jw('j_furisode'),say:'겨울에 부채를 사는 분은 얼굴을 가리려는 분이에요. 올겨울은 잘 팔려요.',sell:['m_fan','cloth']},
 {id:'ky_sword',n:'칼 장수',x:70,y:908,wear:j('j_haori','j_hak_gray',{sash:'j_two'}),say:'이름난 칼일수록 주인이 자주 바뀌었소. 좋은 칼이 주인을 지켜 준다는 말은 파는 사람 말이오.',sell:copy('ng_sword')},
 {id:'ky_armor',n:'갑옷 장수',x:190,y:908,wear:j('j_hita_black','j_bag_brown'),say:'헐린 저택에서 나온 갑옷이 몇 벌 있소. 가문 무늬는 긁어냈으니 안심하시오.',sell:copy('ng_armor')},
 {id:'ky_tea',n:'차 스승',x:360,y:908,rest:3,wear:j('j_kami_gray','j_hak_gray',{right:'m_fan'}),say:'금으로 바른 다실에서도 마셔 보고, 두 자 방에서도 마셔 보았소. 두 자 방에서 마신 이가 먼저 죽었소.',sell:['tea','onigiri']},
 {id:'ky_cloth',n:'비단 짜는 집 주인',x:490,y:908,wear:jw('j_uchi',{hair:'j_hair_furi'}),say:'혼례 옷을 맞춘 댁이 하룻밤에 없어진 적이 있어요. 옷은 아직 여기 있어요. 서른 벌쯤.',sell:copy('ng_cloth'),svc:['sew'],likes:['silk','cloth']},
 {id:'ky_med',n:'약방 주인',x:630,y:908,wear:j('j_haori','j_hak_gray'),say:'높은 분들은 잠드는 약을 찾고 낮은 이들은 깨는 약을 찾소. 약초를 가져오면 값을 잘 쳐 드리리다.',sell:['tea','herb'],svc:['cure'],likes:['herb','gall','batwing']},
 {id:'ky_bow',n:'활 장인',x:880,y:908,wear:j('j_hita_black','j_bag_brown'),say:'대나무를 삼 년 말리는 동안 세상이 두 번 바뀌었소. 활은 누구 편인지 모르고 휘오.',sell:['j_yumi','j_fanarrow']},
 {id:'ky_bud',n:'불상 깎는 이',x:1010,y:908,wear:j('j_kami_gray','j_hak_gray',{hair:'hair_h'}),say:'지진에 큰 부처가 무너졌지요. 어떤 분이 제 몸도 못 지키는 부처라며 활을 쏘았다고 합니다. 저는 그 화살 자국을 메우러 갔습니다.'},
 {id:'ky_paper',n:'종이 장수',x:350,y:1310,wear:j('j_hita_blue','j_bag_blue'),say:'방 붙이는 종이는 값을 못 받소. 못 받는 줄 알면서 제일 좋은 종이로 내놓지. 겁이 나니까.'},
 {id:'ky_rice',n:'쌀집 주인',x:480,y:1310,wear:j('j_haori','j_hak_stripe'),say:'전쟁에 이기고 있다는데 왜 됫박이 작아지느냐고들 묻소. 나한테 말고 물을 데가 없는 거지.',sell:['onigiri','dried']},
 {id:'ky_bowl',n:'찻사발 장수',x:620,y:1310,wear:j('j_haori','j_hak_gray'),say:'이 거친 사발 하나가 성 하나 값이오. 조선에서는 밥그릇이었다더군. 밥은 누가 먹고 있었을지.',svc:['market']},
 {id:'ky_wine',n:'술집 주인',x:880,y:1310,wear:j('j_hita_red','j_bag_brown'),say:'취한 무사들이 코 이야기를 하면 상을 치우고 문을 닫습니다. 그 얘기는 끝까지 들은 손님이 없어요.',sell:['stew','roast','dried'],svc:['rumor']},
 {id:'ky_lac',n:'옻칠장이',x:1010,y:1310,wear:j('j_hita_black','j_bag_brown'),say:'헐린 저택 기둥에 칠한 게 접니다. 일곱 번 칠했지요. 잘 타더랍니다.'},
 {id:'ky_smith',n:'대장장이',x:110,y:1534,wear:j('j_hita_blue','j_bag_blue',{right:'w_mace'}),say:'큰 부처를 만든다고 백성들 칼을 거둬 갔소. 부처님 못이 된다더니, 창끝이 되어 바다를 건넙디다.',sell:['iron','w_mace','j_katana','j_yari'],svc:['forge','smith'],likes:['ore','tusk']},
 {id:'ky_dojo',n:'도장 사범',x:480,y:1690,wear:j('j_kami_gray','j_hak_gray',{right:'j_katana'}),say:'칼을 뽑기 전에 끝내는 것이 으뜸이라 가르친다. 그렇게 가르친 제자들이 바다 건너에서 하나도 안 돌아왔다. 다시 가르치는 중이다.',svc:['train']},
 {id:'ky_office',n:'관청 관리',x:920,y:1682,wear:j('j_soku_black','j_hak_gray',{hat:'j_eboshi',sash:'j_two'}),say:'명부에서 지우라는 집안이 있어 지웠소. 그런데 밤마다 그 집에서 불이 보인다는 신고가 들어오오. 없는 집에서 말이오.',svc:['job']},
 {id:'ky_store',n:'곳간지기',x:190,y:1156,wear:j('j_hita_red','j_bag_blue'),say:'도성에서 제일 안전한 곳은 텅 빈 척하는 곳간이라오.',svc:['box']},
 {id:'ky_monk',n:'절 지키는 중',x:520,y:1912,wear:j('j_hita_black','j_hak_gray',{hair:'hair_h'}),say:'종군한 스님이 일기를 써 왔습니다. 읽던 스님이 덮고, 다음 스님도 덮고, 지금은 아무도 끝까지 읽지 못했습니다.'},
 {id:'ky_groom',n:'마구간지기',x:1100,y:1930,wear:j('j_hita_blue','j_bag_brown'),say:'헐린 저택에서 말이 스무 필 왔습니다. 저녁마다 그쪽을 봅니다. 말은 소식을 못 들었으니까요.'},
 {id:'ky_nun',n:'강변의 비구니',x:1230,y:1130,wear:jw('j_hita_black',{bottom:'j_hak_gray'}),say:'여기 서른아홉 사람이 있습니다. 걸음마를 막 뗀 아이도 있었습니다. 짐승의 무덤이라 부르라 하기에, 저는 이름으로 부릅니다.'},
 {id:'ky_br',n:'다리 건너는 장사꾼',x:1420,y:930,r:20,wear:j('j_hita_blue','j_bag_blue'),say:'이 다리에서는 다들 걸음이 빨라집니다. 아래를 안 보려고요.'},
 {id:'ky_mochi',n:'떡집 주인',x:1840,y:908,wear:jw('j_haori'),say:'대불 보러 온 사람들이 떡을 사 가요. 무덤 앞에 놓고 가는 사람도 있어요. 누구 무덤인지 알고 놓는 걸까요.',sell:['onigiri','tea']},
 {id:'ky_bz',n:'대불전 지키는 중',x:1700,y:1450,wear:j('j_kami_gray','j_hak_gray',{hair:'hair_h'}),say:'부처님은 지진에 무너져 지금은 안이 비었습니다. 빈 집에 절하는 사람이 전보다 많습니다.'},
 {id:'ky_jo1',n:'무덤 앞의 조선 노인',x:1740,y:1846,wear:jo({hat:'band',beard:'beard_gray'}),say:'저 흙 속에 사람은 없네. 코와 귀만 있네. 통에 담아 와서 세었다더군. 누구 것인지 모르니 나는 모두에게 절을 하네.'},
 {id:'ky_jo2',n:'절하는 아낙',x:1850,y:1850,wear:jow(),say:'절을 하면 안 되는 걸까요. 그이가 여기 있다고 믿는 게 되니까요. 그래도 날마다 와요.'},
 {id:'ky_jo3',n:'무덤을 보는 병사',x:1620,y:1800,wear:ron({armor:'j_a3_arm'}),say:'수를 채우라고 했다. 군사만으로는 수가 모자랐다. 더는 묻지 마라.'},
 {id:'ky_kid',n:'골목 아이',x:960,y:1040,r:30,wear:j('j_hita_red','j_bag_brown',{hair:'hair_h'}),say:'서쪽 저택에서 금 조각을 주웠어요. 어머니가 우물에 버렸어요.'}]);
put('juraku',[
 {id:'jr_old',n:'저택의 늙은 정원지기',x:800,y:1800,rest:5,wear:j('j_kami_gray','j_hak_gray',{beard:'beard_gray'}),say:'단풍은 헐라는 명에 없어서 두었다네. 안에 있는 이들도 명에 없던 사람들이지. 쉬었다 가게. 들어가는 건 말리지 않겠네.',sell:['onigiri','stew','tea','dried']},
 {id:'jr_doc',n:'떠돌이 의원',x:980,y:1850,wear:j('j_haori','j_hak_gray'),say:'나온 사람은 다 앞을 베였소. 달아나는 자는 쫓지 않더이다. 붉은 금이 그어지면 금과 금 사이에 서시오.',sell:['tea','herb'],svc:['cure'],likes:['herb','cloth']},
 {id:'jr_tile',n:'기와 줍는 아이',x:1040,y:1840,r:12,wear:j('j_hita_blue','j_bag_brown',{hair:'hair_h'}),say:'금기와 하나면 겨울을 나요. 안쪽 문 앞에 많은데, 거기 아저씨가 서 있어요. 저번에는 못 본 척해 줬어요.'}]);
R.folk.find(f=>f.id==='ng_noble').say='교토에 비하면 바람이 거칠구려. 배로 오사카까지, 거기서 강을 거슬러 오르면 교토라오.';
}
