"use strict";
// 한양에서 요양까지: 임진강 나루, 자비령, 평양(마을), 안주 청천강 들, 의주(마을), 봉황성 국경 들, 천산 산길.
// 걸어서 넘는 자리와 깨어나는 자리는 game.js 의 LINK, WAKE 에 있다. ming.js 다음, fame.js 앞에 읽는다
{
const R=RULES,a={hair:'hair_knot'},jo=(top,o={})=>({...a,top,bottom:'baji',shoes:'straw',...o}),wo=(top,bottom,o={})=>({hair:'hair_bun',top,bottom,shoes:'straw',...o});
const G1={...a,hat:'jeonrip',top:'soldier',sash:'sash_blue',shoes:'straw',right:'w_spear'},G2={...G1,hat:'helm_lam'};
const M1={...a,hat:'m_a1_helm',top:'m_a1_top',bottom:'m_a1_pants',armor:'m_a1_arm',sash:'m_a_belt',shoes:'m_a1_boots',right:'m_dao'},M3={...a,hat:'m_a3_hat',top:'m_a3_top',bottom:'m_a_pants',armor:'m_a3_arm',sash:'m_a3_sash',shoes:'m_a3_shoes'},cm=(o={})=>({...a,hat:'band',top:'jeo_black',bottom:'baji',shoes:'m_cloth',...o});
// 새 적: 국경 들의 마적
Object.assign(R.mob,{
 raider:{n:'마적',lv:10,hp:150,atk:22,sp:78,sight:115,range:28,wind:.5,call:1,xp:115,rad:9,coin:[18,42],man:1,m:'swing',wear:{hair:'hair_h',hat:'m_damao',top:'m_zhan',bottom:'baji',sash:'m_girdle',shoes:'boots',right:'m_dao'}},
 raidbow:{n:'마적 활잡이',lv:11,hp:118,atk:19,sp:70,sight:155,range:140,wind:.7,call:1,xp:122,rad:9,coin:[20,46],man:1,m:'shoot',wear:{hair:'hair_h',hat:'jeonrip',top:'m_zhan',bottom:'baji',shoes:'boots',left:'l_bow',back:'m_quiver'}},
 raidchief:{n:'마적 두목',lv:14,hp:390,atk:32,sp:80,sight:125,range:32,wind:.5,call:1,xp:420,rad:9,coin:[160,260],man:1,m:'swing',late:90,wear:{hair:'hair_b',hat:'m_helm_black',top:'m_zhan',armor:'m_ar_black',sash:'m_girdle',shoes:'boots',right:'m_dao'}}});
Object.assign(R.spawn,{pyongyang:[],uiju:[],
 imjin:[['hare',560,1100],['hare',860,1130],['hare',450,1010],['hare',1000,1090],['hare',380,180],['hare',820,330],['roe',300,1010],['roe',1160,1090],['roe',980,250],['roe',480,300],['boar',160,1000],['boar',1300,1000],['boar',1200,310],['boar',240,230],['wolf',1130,180],['wolf',1240,260]],
 jabi:[['hare',600,1310],['roe',460,1290],['roe',560,1160],['boar',680,900],['boar',860,830],['wolf',900,690],['wolf',1000,700],['wolf',330,930],['wolf',200,890],['bandit',1150,1000],['bandit',1220,1120],['bandit',1100,960],['archer',1260,1110],['tiger',640,200],['boar',620,530]],
 anju:[['roe',880,1130],['roe',1140,1120],['roe',560,360],['roe',420,250],['hare',560,1130],['hare',980,1050],['boar',1300,1040],['boar',1160,980],['boar',150,420],['wolf',280,430],['wolf',380,420],['wolf',840,180],['wolf',900,420],['wolf',1380,1100]],
 bonghwang:[['hare',560,1000],['roe',860,960],['roe',480,820],['wolf',560,560],['wolf',660,420],['wolf',220,680],['wolf',1000,500],['wolf',1080,440],['raider',1080,740],['raider',1230,700],['raider',1300,820],['raider',1400,860],['raidbow',1180,760],['raidbow',1380,720],['raidchief',1290,690]],
 cheonsan:[['wolf',1180,1290],['wolf',1080,1160],['wolf',880,1090],['wolf',620,820],['wolf',820,680],['raider',700,1000],['raider',690,560],['raidbow',620,640],['wolf',360,520],['wolf',240,500],['tiger',240,1060],['roe',1060,620]]});
Object.assign(R.herbs,{pyongyang:[[560,1370],[1100,700],[1040,1920]],uiju:[[700,720],[1460,1200],[1000,1900],[1300,560]],
 imjin:[[340,900],[1300,900],[900,220],[420,310],[1100,1120]],jabi:[[620,1340],[360,900],[1080,960],[960,640],[560,540],[720,250]],anju:[[480,1160],[1240,1000],[640,200],[380,340],[1400,1000]],bonghwang:[[160,900],[700,700],[1000,900],[420,520],[1340,1000],[940,400]],cheonsan:[[1200,1260],[820,1010],[560,900],[300,1080],[1080,640],[760,300]]});
// 길 지도: 그림(road.png)을 요양까지 넓혀 다시 잘랐다. 옛 자리(%)를 새 그림에 맞춘다
const X0=660,Y0=170,W=840,H=840;for(const t of Object.values(R.travel))t.m=t.at===R.travel.yoyang?.at?[(771.2-X0)/W*100,(220.8-Y0)/H*100]:[(t.m[0]*5.2+960-X0)/W*100,(t.m[1]*4.2+580-Y0)/H*100];
R.travel.pyongyang={n:'평양',m:[(1007-X0)/W*100,(485.4-Y0)/H*100],at:[1130,1690],say:'되찾은 지 얼마 안 된 성이에요. 불탄 집 사이로 사람들이 돌아오고 있어요.'};
R.travel.uiju={n:'의주',m:[(897.7-X0)/W*100,(349.5-Y0)/H*100],at:[600,1840],say:'압록강 나루가 있는 국경의 고을이에요. 강을 건너면 명나라 땅이에요.'};
delete R.travel.yoyang.from;R.travel.yoyang.say='요동도사가 있는 명나라의 성이에요. 의주에서 배로 압록강을 건너 걸어갈 수도 있어요.';
Object.assign(SKY.area,{imjin:[8],jabi:[8,1],pyongyang:[9,2],anju:[9,2],uiju:[10,2],bonghwang:[10,2],cheonsan:[7,2]});
// 마을 시설
Object.assign(TOWNS.town,{
 pyongyang:{rate:{rice:1.45,salt:1.25,china:.95,pepper:1.1,ginseng:.9,silk:.95,silver:1.05},train:['blunt','sword','blade','spear','gun','armor'],
  kill:[['wolf',3,'북문 밖 안주 청천강 들'],['boar',4,'안주 청천강 들'],['bandit',3,'남쪽 자비령'],['archer',2,'남쪽 자비령'],['tiger',1,'자비령 꼭대기']],bring:[['meat',4],['herb',4],['hide',3],['stew',2],['wolfhide',2]],
  guide:[['주막','쉬기, 음식, 소문. 대동문 밖 강가','py_inn'],['대장간','무기와 갑옷, 벼리기, 만들기','py_smith'],['옷집','옷 사기, 옷 짓기','py_cloth'],['약방','치료, 침, 약초 비싸게 사기','py_med'],['쌀가게','마을 사이 무역','py_rice'],['감영(선화당)','의뢰, 평판','py_office'],['강무당','숙련 쌓기, 비기 배우기','py_train'],['창고','물건과 엽전 맡기기','py_store'],['역참','말 타고 멀리 가기','py_horse'],['연광정','대동강이 내려다보이는 바위 위 정자','py_old'],['칠성문','나가면 안주와 의주로 가는 길이에요','py_north'],['대동문','언 강을 건너면 자비령과 한양 쪽이에요','py_south']],
  pets:[['dog',560,1190,70],['dog2',960,1580,60],['chick',560,960,30],['horse',1180,700,0]]},
 uiju:{rate:{rice:1.12,salt:1.05,china:.78,pepper:1.12,ginseng:1.12,silk:.8,silver:.95},train:['bow','spear','dagger','dodge','armor'],
  kill:[['wolf',4,'남문 밖 안주 청천강 들'],['raider',3,'강 건너 봉황성 국경 들'],['raidbow',2,'강 건너 봉황성 국경 들'],['raidchief',1,'봉황성 국경 들의 천막'],['roe',4,'남문 밖 안주 청천강 들']],bring:[['wolfhide',2],['herb',4],['hide',4],['roast',4],['meat',4]],
  guide:[['주막','쉬기, 음식, 소문. 남문 밖','uj_inn'],['대장간','무기와 갑옷, 벼리기, 만들기','uj_smith'],['비단 가게','옷 사기, 옷 짓기','uj_silk'],['약방','치료, 침, 약초 비싸게 사기','uj_med'],['국경 장터','마을 사이 무역','uj_trade'],['명나라 찻집','차와 음식, 명나라 물건','uj_tea'],['의주부 관아','의뢰, 평판','uj_office'],['군영','숙련 쌓기, 비기 배우기','uj_train'],['군량 창고','물건과 엽전 맡기기','uj_store'],['역참','말 타고 멀리 가기','uj_horse'],['용만관','사신이 묵는 집. 통역관이 있어요','uj_tong'],['압록강 나루','배를 타면 명나라 땅이에요','uj_ferry'],['남문','나가면 안주와 평양으로 가는 길이에요','uj_south']],
  pets:[['dog',700,1420,70],['dog2',300,1800,50],['horse',1230,980,0],['hen',560,1540,40],['chick',600,1560,30]]}});
Object.assign(TOWNS.town.hanyang.guide,[...TOWNS.town.hanyang.guide,['종로 서쪽 끝','나가면 임진강, 평양, 의주로 가는 길이에요','hy_west']]);
TOWNS.town.yoyang.kill.push(['raider',3,'동문 밖 천산 산길'],['raidchief',1,'봉황성 국경 들의 천막']);TOWNS.town.yoyang.guide.push(['동문','나가면 천산을 넘어 압록강으로 가는 길이에요','yy_east']);
const set=(id,o)=>Object.assign(R.folk.find(f=>f.id===id),o);
set('yy_east',{x:1330,y:918,say:'이 문 밖은 천산을 넘어 압록강으로 가는 길이다. 산길에 마적이 다닌다. 혼자라면 해가 있을 때 넘어라.'});
set('yy_east2',{x:1330,y:1016,say:'밤이면 강 건너에서 도망 온 사람들이 문을 두드립니다. 이제는 열어 주라는 명이 내려왔습니다.'});
set('yy_horse',{horse:1,say:'북쪽 초원에서 온 말들이오. 의주까지 길이 열렸으니, 멀리 갈 거면 한 마리 내주겠소.'});
const FA=['w_club','w_dagger','w_sword','w_spear','w_mace','w_gun','w_musket','l_bow','b_quiver','l_shield','helm_paper','ar_paper','helm_lam','ar_lam','helm_stud','ar_stud','ar_navy','ar_mail','helm_brass','ar_brass'];
const put=(at,L)=>R.folk.push(...L.map(f=>({at,r:0,...f})));
put('hanyang',[{id:'hy_west',n:'서쪽 길 군졸',x:66,y:1100,wear:G1,say:'이 길 끝에서 임진강을 건너면 자비령, 평양, 의주까지 이어진다. 북쪽은 벌써 눈이 내렸다더라.'}]);
put('imjin',[
 {id:'im_inn',n:'나루 주막 주모',x:1150,y:996,rest:5,wear:wo('jeo_white','chima_navy'),say:'나루 집은 다 타고 우리 집만 남았어요. 누가 돌아오면 국밥이라도 내야 하니까 문을 못 닫아요.',sell:['roast','stew','tea'],svc:['rumor']},
 {id:'im_g',n:'다리 지키는 군졸',x:826,y:752,wear:G1,say:'칡으로 줄을 꼬고 버들을 엮어 놓은 다리다. 군사와 군량이 이 위로 강을 건넜다. 한 사람씩, 천천히 건너라.'},
 {id:'im_boat',n:'늙은 사공',x:1090,y:830,r:16,wear:jo('jeo_white',{hair:'hair_h',beard:'beard_gray'}),say:'배를 다 태우라 해서 내 손으로 태웠소. 그날 못 건넌 사람들 소리가 아직 들리오.'},
 {id:'im_wife',n:'집터를 뒤지는 아낙',x:420,y:852,r:14,wear:wo('jeo_black','chima_navy'),say:'솥 하나만 찾으면 돼요. 솥이 있으면 다시 살 수 있어요.'}]);
put('jabi',[
 {id:'jb_inn',n:'고개 주막 주모',x:1040,y:440,rest:5,wear:wo('jeo_yellow','chima_navy'),say:'큰길이 저쪽으로 옮겨 간 뒤로는 하루에 한 사람 볼까 말까예요. 해가 지면 문밖에 나가지 마세요. 범이 내려와요.',sell:['roast','stew','tea'],svc:['rumor']},
 {id:'jb_old',n:'돌 얹는 노인',x:580,y:492,wear:jo('jeo_white',{hair:'hair_h',beard:'beard_gray'}),say:'넘어간 사람 수만큼 돌이 쌓였지. 돌아오면 하나를 내리기로 했는데, 올해는 쌓이기만 하는구려.'},
 {id:'jb_run',n:'빈 역집의 떠돌이',x:360,y:1000,r:18,wear:jo('jeo_black',{hat:'band'}),say:'말도 사람도 없는 역이오. 지붕이 있던 자리에 누우면 별이 잘 보이오.'}]);
put('pyongyang',[
 {id:'py_office',n:'감영 아전',x:720,y:668,wear:jo('robe_blue',{hat:'gat',sash:'sash_red',shoes:'boots'}),say:'호적이 다 타서 누가 살았고 누가 죽었는지 모르오. 그래도 산 사람 일은 해야지. 맡아 주겠소?',svc:['job']},
 {id:'py_g1',n:'감영 병졸',x:700,y:770,wear:G2,say:'성을 되찾던 날, 저 담장 아래까지 싸웠다. 아직도 비가 오면 땅이 붉다.'},
 {id:'py_g2',n:'감영 병졸',x:940,y:770,wear:G1,say:'빈집에 함부로 들어가지 마라. 주인이 돌아올지도 모른다.'},
 {id:'py_ming',n:'남은 명나라 군관',x:1330,y:560,wear:M1,say:'대포로 문을 열었다. 이겼다고들 하지만, 데려온 사람을 다 데리고 돌아가지는 못한다.'},
 {id:'py_ming2',n:'명나라 군졸',x:1400,y:690,wear:{...M3,right:'w_spear'},say:'남쪽에서 온 우리는 이런 추위를 처음 봅니다. 죽은 친구 옷을 겹쳐 입고 있습니다.'},
 {id:'py_train',n:'강무당 교련관',x:1220,y:966,wear:{...a,hat:'helm_stud',top:'robe_blue',armor:'ar_navy',shoes:'boots',right:'w_sword'},say:'성은 돌이 아니라 사람이 지킨다. 그걸 너무 늦게 배웠다. 너는 지금 배워라.',svc:['train']},
 {id:'py_store',n:'창고지기',x:370,y:1140,wear:jo('jeo_white',{hat:'band'}),say:'쌀은 떠나던 놈들이 태웠소. 남은 자리에 맡긴 물건이나 지키고 있소.',svc:['box']},
 {id:'py_rice',n:'쌀장수',x:570,y:1146,wear:jo('jeo_black',{hat:'band'}),say:'한 되에 사람이 울고 가오. 나도 비싸게 팔고 싶어 이러는 게 아니오.',svc:['market']},
 {id:'py_med',n:'약방 의원',x:650,y:1146,wear:jo('robe_blue',{hat:'gat'}),say:'칼에 다친 사람은 이제 뜸하고, 굶고 얼어서 오는 사람이 많소.',sell:['tea','herb'],svc:['cure'],likes:['herb','gall','batwing']},
 {id:'py_cloth',n:'옷집 아주머니',x:990,y:1146,wear:wo('jeo_pink','chima_navy',{shoes:'flower'}),say:'상복 짓는 일이 제일 많아요. 다른 옷도 있어요. 살아 있는 사람은 입어야지요.',sell:['cloth','jeo_white','jeo_black','jeo_yellow','jeo_pink','baji','chima_navy','chima_red','robe_blue','robe_red','gunbok','sash_blue','sash_red','gat','jeonrip','band','straw','boots','flower'],svc:['sew'],likes:['hide','wolfhide','tigerhide','cloth']},
 {id:'py_smith',n:'대장장이',x:1290,y:1152,wear:jo('jeo_white',{hat:'band',right:'w_mace'}),say:'불탄 집에서 못을 주워 녹이오. 그걸로 칼을 만들고, 남으면 솥도 때워 주오.',sell:['iron',...FA],svc:['forge','smith'],likes:['ore','tusk']},
 {id:'py_kid',n:'움집 아이',x:250,y:1090,r:24,wear:{hair:'hair_braid',top:'jeo_yellow',bottom:'baji',shoes:'straw'},say:'우리 집은 저기 까만 데예요. 아버지가 봄에 다시 지어 준댔어요.'},
 {id:'py_dig',n:'집터를 치우는 사내',x:430,y:960,r:16,wear:jo('jeo_white',{hair:'hair_h'}),say:'타다 만 기둥은 골라 두시오. 새 집에 하나쯤은 넣어야 우리 집이지.'},
 {id:'py_lady',n:'물 긷는 아낙',x:620,y:1330,r:20,wear:wo('jeo_white','chima_navy'),say:'우물부터 다시 팠어요. 처음 며칠은 물을 떠 놓고 아무도 못 마셨지요.'},
 {id:'py_north',n:'칠성문 군졸',x:550,y:392,wear:G2,say:'이 문으로 나가면 안주를 지나 의주로 간다. 들에 늑대가 떼로 다닌다. 묻지 못한 이가 많았던 탓이다.'},
 {id:'py_south',n:'대동문 군졸',x:900,y:1580,wear:G1,say:'강이 단단히 얼었다. 말뚝 사이로만 건너라. 검은 데는 얼음이 얇다.'},
 {id:'py_inn',n:'강가 주막 주모',x:400,y:1648,rest:5,wear:wo('jeo_yellow','chima_red'),say:'강 건너온 사람은 불부터 쬐세요. 국은 묽지만 뜨거워요.',sell:['stew','roast','tea','dried'],svc:['rumor']},
 {id:'py_horse',n:'역졸',x:1130,y:1664,horse:1,wear:jo('jeo_yellow',{hair:'hair_h',hat:'band'}),say:'말도 많이 굶어 죽었소. 남은 놈들은 튼튼하오. 한양이든 의주든 태워 드리리다.'},
 {id:'py_old',n:'강을 보는 노인',x:1180,y:1580,r:10,wear:jo('jeo_white',{hat:'gat',beard:'beard_gray'}),say:'저 정자에서 봄마다 시를 지었지. 지난 여름에는 적장이 거기 앉아 있었소. 강은 아무 말이 없더군.'}]);
put('uiju',[
 {id:'uj_office',n:'의주부 아전',x:700,y:918,wear:jo('robe_blue',{hat:'gat',sash:'sash_red',shoes:'boots'}),say:'남쪽에서 온 사람, 강을 건너온 군사, 모두 이 작은 고을에서 먹고 자오. 손이 모자라오.',svc:['job']},
 {id:'uj_g1',n:'관아 병졸',x:720,y:1000,wear:G2,say:'임금께서 이 고을까지 오셨을 때, 강 건너 불빛만 보며 밤을 새우는 이가 많았다.'},
 {id:'uj_tong',n:'통역관',x:250,y:982,r:16,wear:jo('robe_red',{hat:'gat',sash:'sash_blue',shoes:'boots'}),say:'말 한마디를 잘못 옮기면 군사 천 명이 안 올 수도 있소. 그래서 요즘은 잠꼬대도 명나라 말로 하오.'},
 {id:'uj_store',n:'군량 창고지기',x:210,y:1190,wear:jo('jeo_white',{hat:'jeonrip'}),say:'강을 건너온 쌀이오. 여기 백성도 굶는데, 이건 군사들 것이라 손을 못 대오.',svc:['box']},
 {id:'uj_train',n:'의주 교련관',x:1190,y:1000,wear:{...a,hat:'helm_brass',top:'robe_red',armor:'ar_stud',shoes:'boots',left:'l_bow',back:'b_quiver'},say:'국경에서는 활이 먼저고 칼이 나중이다. 가까이 오게 두지 마라.',svc:['train']},
 {id:'uj_ming',n:'명나라 군관',x:1290,y:950,wear:M1,say:'강이 풀리기 전에 군량을 다 옮겨야 한다. 얼음이 떠내려오는 철에는 배가 부서진다.'},
 {id:'uj_silk',n:'비단 가게 주인',x:510,y:1350,wear:jo('robe_blue',{hat:'gat',shoes:'boots'}),say:'강 하나 건넜을 뿐인데 비단값이 한양의 절반이오. 살 사람이 없는 게 흠이지.',sell:['cloth','robe_blue','robe_red','gunbok','jeo_white','jeo_yellow','jeo_pink','jeo_black','baji','chima_red','chima_pink','chima_navy','m_brown','m_zhan','m_furcoat','m_ao_red','m_ma_blue','sash_blue','sash_red','gat','jeonrip','boots','flower','m_damao','m_white'],svc:['sew'],likes:['hide','wolfhide','tigerhide','cloth']},
 {id:'uj_trade',n:'만상 행수',x:650,y:1350,wear:jo('jeo_black',{hat:'gat',shoes:'boots'}),say:'인삼을 지고 건너가서 비단과 도자기를 지고 오지. 전쟁이 나도 장사꾼은 강을 건너오.',svc:['market']},
 {id:'uj_med',n:'약방 의원',x:960,y:1352,wear:jo('jeo_white',{hat:'gat',beard:'beard_gray'}),say:'물이 바뀌어 배앓이하는 명나라 군사가 줄을 섰소. 약은 어느 나라 사람에게나 쓰오.',sell:['tea','herb'],svc:['cure'],likes:['herb','gall','batwing']},
 {id:'uj_tea',n:'명나라 찻집 주인',x:1140,y:1352,wear:cm({hat:'m_mesh',top:'m_brown'}),say:'난리 나기 전부터 여기서 차를 팔았소. 손님 말이 바뀌어도 찻물 온도는 같소.',sell:['tea','roast','m_fan','m_cloth','m_belt','m_girdle','m_knot']},
 {id:'uj_smith',n:'대장장이',x:1380,y:1358,wear:jo('jeo_white',{hat:'band',right:'w_mace'}),say:'조선 칼도 명나라 칼도 다 고치오. 쇠는 나라를 가리지 않더군.',sell:['iron',...FA,'m_dao','m_a3_hat','m_a3_top','m_a_pants','m_a3_arm','m_a3_shoes'],svc:['forge','smith'],likes:['ore','tusk']},
 {id:'uj_lady',n:'장 보는 아낙',x:880,y:1490,r:30,wear:wo('jeo_pink','chima_navy',{shoes:'flower'}),say:'장터에서 세 나라 말이 다 들려요. 남쪽 말씨가 제일 많고요. 다들 피란 온 사람들이에요.'},
 {id:'uj_kid',n:'나루터 아이',x:520,y:470,r:30,wear:{hair:'hair_braid',top:'jeo_yellow',bottom:'baji',shoes:'straw'},say:'얼음장 떠내려가는 거 세고 있어요. 백 개를 세면 아버지가 배 타고 온댔어요.'},
 {id:'uj_ferry',n:'압록강 뱃사공',x:690,y:470,wear:jo('jeo_white',{hair:'hair_h',hat:'band'}),say:'나루 끝까지 가면 배가 있소. 얼음을 피해 가야 하니 흔들려도 놀라지 마시오. 건너면 봉황성 들이고, 마적이 있소.'},
 {id:'uj_gn',n:'북문 군졸',x:500,y:706,wear:G2,say:'문밖은 압록강 나루다. 건너는 이는 이름을 적고 간다. 돌아오면 지운다.'},
 {id:'uj_south',n:'남문 군졸',x:860,y:1736,wear:G1,say:'남쪽으로 가면 안주와 평양이다. 여기까지 온 사람들은 다들 그 길을 거꾸로 걸어왔다.'},
 {id:'uj_ref',n:'피란 온 선비',x:330,y:1910,r:12,wear:jo('jeo_white',{hat:'gat'}),say:'책을 버리고 어머니를 업었소. 잘한 일인데, 가끔 책 제목을 외워 보오.'},
 {id:'uj_ref2',n:'피란 온 할머니',x:240,y:1912,wear:wo('jeo_black','chima_navy'),say:'더 갈 데가 없어서 여기요. 강이 막아 주는 건지 가두는 건지 모르겠소.'},
 {id:'uj_inn',n:'남문 밖 주모',x:1140,y:1836,rest:5,wear:wo('jeo_yellow','chima_red'),say:'방은 다 찼어도 아궁이 앞은 비었어요. 거기가 제일 따뜻해요.',sell:['stew','roast','tea','dried'],svc:['rumor']},
 {id:'uj_horse',n:'역졸',x:600,y:1810,horse:1,wear:jo('jeo_yellow',{hair:'hair_h',hat:'band'}),say:'급한 문서는 이 말들이 한양까지 나르오. 자리가 비면 사람도 태우오.'}]);
put('anju',[
 {id:'aj_inn',n:'버들 주막 주모',x:350,y:1036,rest:5,wear:wo('jeo_white','chima_red'),say:'강바람이 차지요. 아랫목 비었어요. 밤에는 늑대 소리가 가까우니 문고리 걸고 주무세요.',sell:['roast','stew','tea'],svc:['rumor']},
 {id:'aj_old',n:'누각 지키는 노인',x:930,y:500,wear:jo('jeo_white',{hat:'gat',beard:'beard_gray'}),say:'백 가지 상서로움을 본다는 누각이오. 요즘은 올라가도 연기 나는 데만 보이오.'},
 {id:'aj_man',n:'다리 놓는 사내',x:780,y:850,r:12,wear:jo('jeo_black',{hat:'band'}),say:'섶다리는 여름 물에 떠내려가오. 그러면 가을에 또 놓소. 그게 우리 마을 일이오.'}]);
put('bonghwang',[
 {id:'bh_inn',n:'국경 주막 주인',x:300,y:984,rest:5,wear:cm({top:'m_zhan'}),say:'강을 건넌 사람은 다들 뒤를 한 번 돌아보더군. 들어와 몸부터 녹이시오. 동쪽 천막 쪽은 마적이니 가지 말고.',sell:['stew','roast','tea'],svc:['rumor']},
 {id:'bh_watch',n:'돈대 군졸',x:440,y:490,wear:{...M3,right:'w_spear'},say:'봉황산이 보이면 길을 맞게 든 것이다. 산 사이로 빠지면 천산이고, 그 너머가 요양이다.'},
 {id:'bh_ferry',n:'명나라 뱃사공',x:812,y:1186,wear:cm(),say:'의주로 돌아가는 배요. 나루 끝으로 가시오. 얼음이 짙은 날은 노가 부러지오.'}]);
put('cheonsan',[
 {id:'cs_monk',n:'절 지키는 스님',x:1090,y:590,rest:5,wear:{...a,hair:'hair_h',top:'robe_blue',shoes:'straw'},say:'봉우리가 천 개라 천산이라 하오. 하나하나 이름을 불러 주다 보면 겨울이 가오. 쉬어 가시오.',sell:['tea']},
 {id:'cs_hunt',n:'산속 사냥꾼',x:800,y:372,wear:cm({hat:'m_damao',top:'m_zhan',left:'l_bow',back:'m_quiver',shoes:'boots'}),say:'남서쪽 바위 아래 굴에 호랑이가 산다. 발자국이 새것이면 돌아서라. 나도 그렇게 오래 살았다.'}]);
}
