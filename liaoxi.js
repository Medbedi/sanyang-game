"use strict";
// 요양에서 산해관까지: 요하 늪지(yoha) → 영원 바닷길(yeongwon) → 산해관(sanhae, 마을). neung.js 다음, fame.js 앞에 읽는다. 레벨은 level.js 의 band.
// 걸어서 넘는 자리와 깨어나는 자리는 game.js 의 LINK, WAKE. 길 지도의 명나라 쪽은 아래 R.west.
{
const R=RULES,a={hair:'hair_knot'},w=id=>({...R.folk.find(f=>f.id===id).wear}),M1=w('yy_s1')&&w('yy_train'),M2=w('yy_g1'),M3=w('yy_s1');
const cm=(o={})=>({...a,hat:'band',top:'jeo_black',bottom:'baji',shoes:'m_cloth',...o}),man=(o={})=>({...a,hat:'m_damao',top:'m_brown',shoes:'m_white',...o}),lady=(o={})=>({hair:'m_hair_up',top:'m_furcoat',bottom:'m_ma_red',shoes:'flower',...o});
const step=(o={})=>({hair:'n_hair',beard:'n_beard',hat:'m_damao',top:'m_zhan',bottom:'n_pants',sash:'m_girdle',shoes:'n_boots',...o}),bow={left:'l_bow',back:'b_quiver'};
const foot={man:1,rad:9,call:1,late:75},ride={man:1,rad:15,call:1,late:80,mount:'steed'};
// 여기 적은 레벨은 서로의 차례일 뿐이고, 실제 레벨은 level.js 가 구간에 맞춰 옮긴다
const mk=(lv,o)=>{const b=R.foe(lv,o.head?1:0);return{lv,hp:Math.round(b.hp*(o.hp_||1)),atk:Math.round(b.atk*(o.atk_||1)),xp:b.xp,coin:b.coin,...o}};
Object.assign(R.mob,{
 rbrig:mk(9,{n:'갈대밭 도적',sp:78,sight:112,range:44,wind:.55,m:'thrust',...foot,wear:cm({hair:'hair_h',right:'w_spear'}),drop:[['meat',.2]]}),
 rknife:mk(9,{n:'갈대밭 칼잡이',atk_:1.1,sp:84,sight:105,range:30,wind:.45,m:'swing',...foot,wear:cm({hat:'m_damao',top:'m_zhan',right:'m_dao'})}),
 rbow:mk(10,{n:'갈대밭 활잡이',hp_:.75,sp:70,sight:160,range:146,wind:.7,m:'shoot',...foot,wear:cm({hat:'jeonrip',top:'jeo_white',...bow})}),
 rride:mk(12,{n:'요하 마적',hp_:1.2,atk_:1.1,sp:124,sight:185,range:112,hit:40,rush:350,wind:.6,m:'swing',...ride,wear:cm({hat:'m_damao',top:'m_zhan',sash:'m_girdle',shoes:'boots',right:'m_dao'})}),
 rboss:mk(14,{n:'늪지의 두목',head:1,sp:126,sight:190,range:116,hit:42,rush:370,wind:.55,m:'swing',...ride,late:120,wear:{hair:'hair_b',beard:'beard_black',hat:'m_helm_black',top:'m_zhan',armor:'m_ar_black',bottom:'baji',sash:'m_girdle',shoes:'boots',right:'m_dao'}}),
 mspear:mk(10,{n:'초원의 창잡이',sp:82,sight:125,range:46,wind:.52,m:'thrust',...foot,wear:step({right:'w_spear'})}),
 mbow:mk(11,{n:'초원의 활잡이',hp_:.8,sp:76,sight:172,range:152,wind:.66,m:'shoot',...foot,wear:step({armor:'n_ar_hide',...bow})}),
 mride:mk(13,{n:'초원의 기마 창병',hp_:1.2,atk_:1.1,sp:132,sight:195,range:120,hit:42,rush:370,wind:.56,m:'thrust',...ride,wear:step({armor:'n_ar_hide',right:'w_spear'})}),
 mhorse:mk(13,{n:'초원의 기마 궁수',sp:126,sight:200,range:154,wind:.56,m:'shoot',...ride,wear:step({hat:'n_hat',armor:'n_ar_hide',...bow})}),
 mchief:mk(16,{n:'약탈대의 우두머리',head:1,hp_:1.1,sp:130,sight:195,range:120,hit:44,rush:390,wind:.52,m:'swing',...ride,late:120,wear:step({hat:'n_hat_sable',top:'n_robe_red',armor:'n_ar',right:'m_dao'})})});
for(const k of['rbrig','rknife','rbow','rride','rboss','mspear','mbow','mride','mhorse','mchief'])for(const q of['head','hp_','atk_'])delete R.mob[k][q];
Object.assign(R.spawn,{sanhae:[],
 yoha:[['boar',1560,520],['boar',1500,860],['wolf',1330,260],['wolf',1260,160],['wolf',1560,240],['boar',1180,900],['rbrig',1230,1010],['rknife',1330,1080],['rbow',1420,1090],['rbrig',1520,1190],['wolf',1600,1040],
  ['rbrig',560,900],['rknife',470,900],['rbow',620,960],['rride',430,1080],['rbrig',330,1140],['rknife',520,1180],['rride',160,1000],['rbow',220,920],['wolf',400,1220],
  ['rride',520,480],['rbrig',400,260],['rbow',540,300],['rknife',660,250],['rride',700,330],['rboss',440,170],['wolf',160,320],['boar',130,440],['rknife',200,720]],
 yeongwon:[['wolf',1860,800],['wolf',1780,900],['mspear',1640,620],['mbow',1690,610],['mride',1580,760],['mspear',1820,470],['mhorse',1760,680],['mbow',1540,880],['mspear',1420,900],['mride',1340,980],['wolf',1240,1000],
  ['mride',860,700],['mspear',760,640],['mbow',690,1000],['mspear',660,900],['mhorse',560,900],['mride',620,760],['mspear',520,560],['mbow',620,570],['mspear',440,540],['mchief',560,520],['mhorse',420,640],['mbow',340,470],['mride',240,560],['wolf',160,780],['wolf',240,900],['mspear',360,840],['mhorse',160,560]]});
Object.assign(R.herbs,{yoha:[[1500,330],[1200,240],[1600,900],[700,300],[240,640],[360,1240],[560,1080]],yeongwon:[[1900,900],[1460,700],[1120,960],[720,700],[300,620],[100,900],[1300,640]],sanhae:[[660,760],[960,760],[640,1280],[1330,1270],[110,900]]});
Object.assign(SKY.area,{yoha:[7,1,[26,26,32,16,0]],yeongwon:[14,1],sanhae:[14,1]});
// 길 지도의 명나라 쪽. 그림은 road2.png, 자리는 그 그림에서의 % (글씨가 놓일 곳)
R.west={yoyang:[85.9,24],sanhae:[48.8,41.6]};
R.travel.sanhae={n:'산해관',at:[1240,1520],only:1,say:'만리장성이 바다와 만나는 관문이에요. 요양에서 걸어가면 요하 늪지와 영원 바닷길을 지나요.'};
TOWNS.town.sanhae={rate:{rice:1.3,salt:.72,china:.74,pepper:1.25,ginseng:1.5,silk:.76,silver:1.12},
 train:['spear','gun','blade','shield','armor'],
 kill:[['mspear',4,'동문 밖 영원 바닷길'],['mride',3,'동문 밖 영원 바닷길'],['mhorse',3,'동문 밖 영원 바닷길'],['mchief',1,'영원 바닷길의 천막'],['rride',3,'요하 늪지']],
 bring:[['wolfhide',3],['herb',5],['iron',5],['stew',3],['cloth',4]],
 guide:[['찻집','쉬기, 음식, 소문','sh_inn'],['대장간과 무기 가게','칼, 창, 갑옷, 벼리기, 만들기','sh_iron'],['활 가게','활과 화살통','sh_bow'],['옷집','옷 사기, 옷 짓기','sh_cloth'],['약방','치료, 침, 약초 비싸게 사기','sh_med'],['곡식 노점','마을 사이 무역','sh_rice'],['산해위 관아','의뢰, 평판','sh_office'],['군영 수련장','숙련 쌓기, 비기 배우기','sh_train'],['군량청 창고','물건과 엽전 맡기기','sh_store'],['역참','말 타고 멀리 가기','sh_horse'],['진동루','천하제일관 현판이 걸린 동문. 나가면 영원 바닷길','sh_e1'],['바닷가','장성이 바다로 들어가는 곳','sh_old']],
 pets:[['horse',1170,1490,0],['horse',1290,1496,0],['dog',700,1290,70],['dog2',1100,960,50],['hen',400,1330,40],['chick',440,1340,30]]};
TOWNS.town.yoyang.kill.push(['rbrig',4,'서문 밖 요하 늪지'],['rboss',1,'요하 늪지 북서쪽 갈대밭']);TOWNS.town.yoyang.guide.push(['서문','나가면 요하 늪지를 지나 산해관으로 가는 길이에요','yy_west']);
Object.assign(R.folk.find(f=>f.id==='yy_west'),{say:'서쪽은 요하를 건너 산해관으로 가는 길이다. 늪에 도적이 숨어 있다. 공력이 57은 되어야 갈대밭을 지난다. 그 전이라면 동쪽으로 가서 압록강을 건너라.'});
const put=(at,L)=>R.folk.push(...L.map(f=>({at,r:0,...f})));
put('yoha',[
 {id:'yh_inn',n:'나루 주막 주인',x:1250,y:592,rest:5,wear:cm({top:'jeo_yellow'}),say:'여름에는 땅이 물이 되고 겨울에는 물이 땅이 되오. 길을 아는 사람은 해마다 줄고. 몸 좀 말리고 가시오.',sell:['stew','roast','dried','tea'],svc:['rumor']},
 {id:'yh_br',n:'배다리 지키는 군졸',x:1146,y:640,wear:{...M3,side:'s_m_dao',right:'w_spear'},say:'배를 묶어 만든 다리다. 군량 수레가 한 대씩 건넌다. 건너편 갈대가 바람 없이 흔들리면 돌아와라.'},
 {id:'yh_tow',n:'봉화대 군졸',x:300,y:592,wear:{...M3,side:'s_m_dao',right:'w_spear'},say:'넷이 지키던 자리입니다. 둘은 양식을 가지러 가서 안 왔습니다. 그래도 불은 올려야 합니다.'},
 {id:'yh_cart',n:'수레 잃은 인부',x:1230,y:836,r:14,wear:cm(),say:'쌀은 빼앗기고 빈 수레만 끌고 왔소. 잃은 쌀은 내 이름으로 적힐 거요. 갚을 길은 없고.'},
 {id:'yh_net',n:'그물 말리는 노인',x:1270,y:1222,wear:cm({hair:'hair_h',hat:undefined,beard:'beard_gray',top:'jeo_white'}),say:'물고기보다 다른 것이 더 자주 걸리는 해가 있소. 그런 해에는 그물을 걷지 않소.'}]);
put('yeongwon',[
 {id:'yw_inn',n:'바닷길 주막 주인',x:1000,y:934,rest:5,wear:cm({top:'jeo_yellow'}),say:'성문이 닫혀서 다들 여기로 오오. 자리는 좁아도 불은 하나 더 피웠소. 어린애부터 앉히시오.',sell:['stew','roast','dried','tea'],svc:['rumor']},
 {id:'yw_g1',n:'영원위 군졸',x:1150,y:548,wear:{...M2,right:'w_spear'},say:'성문은 열지 않는다. 문밖 사람이 불쌍하지 않아서가 아니다. 열었다가 잃은 성이 있어서다.'},
 {id:'yw_g2',n:'영원위 군졸',x:1250,y:548,wear:{...M3,right:'w_spear'},say:'초원의 약탈대는 바람처럼 왔다 갑니다. 말이 멈추면 창이 오는 겁니다. 그때 옆으로 비키십시오.'},
 {id:'yw_wife',n:'성문을 보는 아낙',x:1180,y:640,r:12,wear:{hair:'hair_bun',top:'jeo_white',bottom:'chima_navy',shoes:'straw'},say:'시어머니가 성안에 계세요. 담 하나 사이인데 사흘째 목소리만 들었어요. 오늘은 그것도 없네요.'},
 {id:'yw_kid',n:'수레 밑의 아이',x:1196,y:880,wear:{hair:'hair_braid',top:'jeo_yellow',bottom:'baji',shoes:'m_cloth'},say:'말발굽 소리가 나면 여기 들어와서 숫자를 세요. 저번에는 이백까지 셌어요.'},
 {id:'yw_doc',n:'떠돌이 의원',x:900,y:990,wear:man({beard:'beard_gray'}),say:'약보다 붕대가 먼저 떨어졌소. 천이든 약초든 있으면 두고 가시오.',sell:['tea','herb'],svc:['cure'],likes:['herb','cloth']}]);
put('sanhae',[
 {id:'sh_e1',n:'동문 수비병',x:762,y:560,wear:{...M2,side:'s_m_dao',right:'w_spear'},say:'문밖이 영원 바닷길이다. 약탈대가 말을 타고 다닌다. 공력이 62는 되어야 한다.'},
 {id:'sh_e2',n:'짐 검사하는 군관',x:884,y:576,wear:M1,say:'이름, 고향, 짐. 셋 가운데 하나라도 말이 바뀌면 못 지나간다. 전쟁이 길어지니 거짓말도 늘었다.'},
 {id:'sh_office',n:'산해위 서리',x:290,y:762,wear:man({hat:'m_mesh',top:'m_feiyu',sash:'m_girdle',shoes:'boots'}),say:'조선으로 간 군사의 이름은 여기서 적고, 돌아온 이름도 여기서 적소. 두 장부의 두께가 다르오.',svc:['job']},
 {id:'sh_store',n:'군량청 창고지기',x:470,y:766,wear:cm({hat:'jeonrip'}),say:'들어온 쌀은 하루를 안 묵고 동쪽으로 가오. 맡긴 물건은 그대로 있으니 걱정 마시오.',svc:['box']},
 {id:'sh_train',n:'남쪽에서 온 교관',x:1210,y:688,wear:{...M1,right:'w_spear'},say:'나는 남쪽 바닷가에서 왜구와 싸우며 배웠다. 혼자 잘 싸우는 사람은 필요 없다. 옆 사람이 살아야 네가 산다.',svc:['train']},
 {id:'sh_s1',n:'남병 군졸',x:1130,y:826,wear:{...M3,right:'w_spear'},say:'평양에서 먼저 성벽을 넘으면 상을 준다고 했습니다. 넘었습니다. 상은 아직 오는 중이랍니다.'},
 {id:'sh_s2',n:'남병 군졸',x:1260,y:826,wear:{...M3,right:'w_spear'},say:'여기 겨울은 뼈로 옵니다. 고향에서는 이맘때 귤을 땄습니다.'},
 {id:'sh_med',n:'약방 의원',x:174,y:936,wear:man({beard:'beard_gray'}),say:'동쪽에서 온 상처는 총알이고 북쪽에서 온 상처는 화살이오. 요즘은 둘 다 오오.',sell:['tea','herb'],svc:['cure'],likes:['herb','gall','batwing']},
 {id:'sh_inn',n:'찻집 주인',x:414,y:936,rest:5,wear:lady(),say:'관문을 나가는 사람은 차를 천천히 마셔요. 들어오는 사람은 단숨에 마시고요. 어느 쪽이세요?',sell:['tea','roast','stew','dried'],svc:['rumor']},
 {id:'sh_cloth',n:'옷집 주인',x:624,y:936,wear:lady({hair:'m_hair_flower',top:'m_ao_red',bottom:'m_ma_blue',sash:'m_knot'}),say:'솜옷 삼천 벌을 지었는데 값은 천 벌만 받았어요. 나머지는 나라가 기억하겠대요.',sell:['cloth','m_brown','m_zhan','m_furcoat','m_ao_red','m_ma_red','m_ma_blue','m_ma_navy','baji','m_damao','m_mesh','m_hair_up','m_hair_flower','m_belt','m_girdle','m_knot','m_white','m_cloth','boots','m_fan'],svc:['sew'],likes:['hide','wolfhide','tigerhide','cloth']},
 {id:'sh_iron',n:'대장장이',x:1004,y:936,wear:cm({top:'jeo_white',right:'w_mace'}),say:'관문의 문 못도 내가 박았소. 칼도 그만큼은 단단하게 해 드리지.',sell:['iron','w_dagger','w_sword','w_spear','m_dao','w_mace','w_gun','l_shield','m_a2_helm','m_a2_top','m_a2_arm','m_a2_boots','m_a_belt','m_a_pants','m_helm_black','m_ar_navy','m_ar_black','m_a1_helm','m_a1_top','m_a1_pants','m_a1_arm','m_a1_boots','m_helm_mail','m_ar_mail'],svc:['forge','smith'],likes:['ore','tusk']},
 {id:'sh_bow',n:'활 장인',x:1174,y:936,wear:cm({top:'jeo_white'}),say:'바닷바람에 아교가 풀리오. 여기 활은 하루에 한 번 불을 쬐어야 하오. 사람이나 같소.',sell:['l_bow','b_quiver','m_quiver'],likes:['tusk','tigerhide']},
 {id:'sh_rice',n:'곡식 장수',x:588,y:1060,wear:man({top:'m_feiyu',sash:'m_belt'}),say:'소금은 여기가 제일 싸고, 쌀은 여기를 지나면 비싸지오. 관문 하나가 값을 가르는 거요.',svc:['market']},
 {id:'sh_trib',n:'조선 사신의 하인',x:940,y:1090,r:18,wear:{...a,hat:'jeonrip',top:'robe_blue',bottom:'baji',shoes:'straw'},say:'나리는 북경에 올릴 글을 고치고 또 고치십니다. 한 글자에 군사 한 부대가 달렸다고요.'},
 {id:'sh_old',n:'바다를 보는 노인',x:1520,y:1010,r:10,wear:cm({hair:'hair_h',hat:undefined,top:'jeo_white',beard:'beard_gray'}),say:'저 성벽 끝이 바다에 들어가 있소. 사람이 쌓을 수 있는 데까지 쌓은 거지. 물은 그 옆으로 그냥 돌아가오.'},
 {id:'sh_ref',n:'요동에서 온 피란민',x:560,y:1372,r:12,wear:cm(),say:'관문 안이면 괜찮을 줄 알았소. 안쪽 사람들은 우리더러 바깥 사람이라 하오.'},
 {id:'sh_kid',n:'골목 아이',x:360,y:1280,r:50,wear:{hair:'hair_braid',top:'jeo_yellow',bottom:'baji',shoes:'m_cloth'},say:'현판 글자 다섯 개 읽을 줄 알아요. 하늘, 아래, 첫, 번째, 문! 아버지가 떠나기 전에 가르쳐 줬어요.'},
 {id:'sh_well',n:'물 긷는 아낙',x:1130,y:1350,r:14,wear:lady({top:'jeo_white',bottom:'chima_navy'}),say:'물에서 짠맛이 나면 가뭄이 온대요. 올해는 봄부터 짰어요.'},
 {id:'sh_horse',n:'역졸',x:1230,y:1496,horse:1,wear:cm({hat:'jeonrip',top:'m_zhan',sash:'m_girdle',shoes:'boots'}),say:'급보는 하루에 말을 여섯 번 갈아타오. 손님은 한 필이면 되겠지. 요양이든 조선이든 태워 드리오.'},
 {id:'sh_w1',n:'서문 수비병',x:760,y:1640,wear:{...M2,side:'s_m_dao',right:'w_spear'},say:'이 문을 나가면 북경으로 가는 길이다. 지금은 통행을 막았다. 계주 쪽 군영에서 일이 있었다. 더는 묻지 마라.'}]);
}
