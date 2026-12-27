"use strict";
// 함경도 길: 한양 동쪽 → 철령 고개 → 함흥 만세교 → 해정창 바닷길 → 길주 벌 → 빈 회령 → 두만강 건너 부락. jurchen.js 다음, fame.js 앞에 읽는다.
// 함경도에는 마을을 두지 않고 역참만 둔다. 때는 1592년에서 1593년으로 넘어가는 겨울. 걸어서 넘는 자리와 깨어나는 자리는 game.js 의 LINK, WAKE.
{
const R=RULES,w=id=>R.folk.find(f=>f.id===id).wear,yari=w('ts_g1'),kat=w('ts_g2'),light=w('ng_g2'),gun=w('ng_range'),off=w('jw_gun'),sol=w('jw_g2');
const foot={man:1,rad:9,call:1,late:75};
Object.assign(R.mob,{
 klight:{n:'왜군 졸병',lv:11,hp:135,atk:19,sp:74,sight:120,range:44,wind:.55,xp:110,coin:[10,24],m:'thrust',...foot,wear:light},
 kspear:{n:'왜군 창병',lv:12,hp:180,atk:23,sp:78,sight:125,range:46,wind:.55,xp:135,coin:[14,32],m:'thrust',...foot,wear:yari},
 kgun:{n:'왜군 조총병',lv:13,hp:145,atk:27,sp:60,sight:165,range:145,wind:.95,xp:145,coin:[16,36],m:'shoot',gun:1,...foot,wear:gun},
 kkat:{n:'왜군 무사',lv:14,hp:235,atk:28,sp:84,sight:125,range:32,wind:.45,xp:180,coin:[22,46],m:'swing',...foot,wear:kat},
 kcap:{n:'길주성 수비장',lv:16,hp:640,atk:37,sp:86,sight:150,range:36,wind:.5,xp:700,coin:[190,290],m:'swing',...foot,late:120,wear:{...kat,hat:'j_helm_moon',armor:'j_ar_black',top:'j_hita_black',shoes:'j_sune_gold',right:'j_katana'}}});
Object.assign(R.spawn,{
 cheollyeong:[['roe',560,1470],['hare',840,1640],['boar',420,1340],['boar',640,1190],['wolf',340,1330],['wolf',820,1130],['wolf',960,1060],['wolf',1040,880],['bandit',1240,850],['bandit',1210,740],['archer',1300,800],['wolf',560,650],['wolf',430,630],['tiger',820,320],['boar',800,470],['roe',760,190],['hare',850,210]],
 hamheung:[['roe',900,1560],['hare',1140,1560],['boar',1400,1500],['wolf',1240,1520],['klight',640,790],['klight',800,790],['kspear',560,700],['kspear',780,680],['kgun',920,680],['klight',1040,620],['kspear',840,540],['kgun',1000,520],['kspear',620,540],['klight',400,520],['kgun',240,520],['wolf',1420,840],['wolf',1290,740],['kspear',1200,540],['kgun',1300,400],['wolf',1360,200],['boar',1480,300]],
 haejeong:[['hare',620,1560],['roe',740,1340],['roe',520,1160],['wolf',420,1000],['wolf',360,960],['klight',780,1120],['kspear',980,1110],['kgun',780,1060],['klight',980,1130],['kspear',700,1010],['kspear',820,840],['kgun',980,820],['klight',1100,620],['kspear',860,560],['kkat',960,560],['kgun',1070,470],['kspear',900,430],['kkat',760,360],['wolf',560,480],['boar',620,180],['wolf',820,140]],
 gilju:[['klight',640,1240],['kspear',560,1200],['kspear',900,1190],['kgun',820,1130],['kgun',680,1110],['kkat',760,1150],['klight',1140,1230],['klight',420,1130],['kspear',1080,1140],['wolf',1360,1220],['wolf',1520,1060],['wolf',260,1310],
  ['kspear',700,880],['kgun',820,860],['kspear',760,760],['kkat',640,700],['kkat',880,700],['kgun',540,640],['kgun',980,640],['kspear',420,740],['kspear',1100,740],['kgun',300,640],['kkat',1200,700],['kcap',760,640],['wolf',1520,480],['boar',1450,260]],
 hoeryong:[['wolf',700,1400],['wolf',820,1360],['wolf',420,1280],['wolf',560,1200],['wolf',1080,1250],['wolf',1380,1230],['nfoot',300,1010],['nbow',460,880],['nfoot',620,1060],['nride',780,1060],['nhorse',980,990],['nfoot',1100,900],['nbow',1300,920],['nride',1200,800],['nfoot',700,620],['wolf',260,640],['nhorse',1060,560],['nride',1080,360],['nbow',900,330],['nfoot',820,420],['wolf',420,380]]});
Object.assign(R.herbs,{cheollyeong:[[600,1560],[240,1230],[900,1180],[1160,780],[460,660],[880,300]],hamheung:[[180,1440],[960,1440],[1480,1640],[160,560],[1440,680],[1240,320]],haejeong:[[560,1400],[960,1400],[480,900],[1080,1130],[620,300],[1040,260]],gilju:[[260,1420],[1300,1500],[260,900],[1220,480],[1560,800],[1420,180]],hoeryong:[[600,1720],[260,1300],[1460,1000],[260,860],[820,720],[1300,460]]});
Object.assign(SKY.area,{cheollyeong:[11,2],hamheung:[11,2],haejeong:[12,2,[24,22,38,0,16]],gilju:[13,2],hoeryong:[10,2]});
R.travel.hamheung={n:'함흥 역참',m:[508/8.4,190/8.4],at:[330,1620],say:'성천강 남쪽의 역참이에요. 강 건너 함흥성은 왜군이 차지하고 있어요. 공력이 34는 되어야 다리를 건너요.'};
TOWNS.town.hanyang.guide.push(['종로 동쪽 끝','나가면 철령을 넘어 함경도로 가는 길이에요','hy_east']);
const jo=(top,x={})=>({hair:'hair_knot',top,bottom:'baji',shoes:'straw',...x}),wo=(top,bottom)=>({hair:'hair_bun',top,bottom,shoes:'straw'}),put=(at,L)=>R.folk.push(...L.map(f=>({at,r:0,...f})));
put('hanyang',[{id:'hy_east',n:'동쪽 길 군졸',x:1336,y:1096,wear:sol,say:'이 길 끝에 철령이 있다. 고개를 넘으면 함경도다. 거기는 마을이라고 부를 만한 곳이 남지 않았다. 공력이 29는 되어야 한다.'}]);
put('cheollyeong',[
 {id:'cl_inn',n:'역참 주막 주모',x:950,y:1572,rest:5,wear:wo('jeo_white','chima_navy'),say:'올라가는 사람은 많았는데 내려오는 사람은 드물어요. 뭐라도 드시고 올라가세요.',sell:['stew','roast','dried','tea'],svc:['rumor']},
 {id:'cl_post',n:'역졸',x:1100,y:1630,wear:jo('jeo_yellow',{hat:'band'}),say:'고갯마루에 옛 성벽이 있소. 거기서 막았으면 하는 이가 많소만, 그날 거기 남은 사람은 얼마 없었소.'},
 {id:'cl_run',n:'고향이 북쪽인 사내',x:700,y:1600,r:14,wear:jo('jeo_black',{hat:'band'}),say:'여기서 북쪽을 보고 있으면 우리 집 굴뚝 연기가 보일 것 같소. 며칠째 아무것도 안 보이오.'}]);
put('hamheung',[
 {id:'hh_inn',n:'강가 주막 주모',x:480,y:1530,rest:5,wear:wo('jeo_yellow','chima_navy'),say:'강 이쪽은 아직 우리 땅이에요. 밤에는 불을 낮춰요. 저쪽에서 다 보이거든요.',sell:['stew','roast','dried','tea'],svc:['rumor']},
 {id:'hh_horse',n:'역졸',x:290,y:1590,horse:1,wear:jo('jeo_yellow',{hair:'hair_h',hat:'band'}),say:'남은 말이 셋이오. 한양까지는 데려다 드리겠소. 북쪽으로는 말이 안 가려 하오.'},
 {id:'hh_old',n:'다리를 보는 노인',x:620,y:1410,r:10,wear:jo('jeo_white',{hat:'gat',beard:'beard_gray'}),say:'정월 보름이면 온 고을이 이 다리를 밟았소. 한 해 다리 아프지 말라고. 올해는 군홧발만 건너오.'},
 {id:'hh_doc',n:'의원',x:400,y:1640,wear:jo('robe_blue',{hat:'gat',shoes:'boots'}),say:'조총 맞은 데는 쇳조각이 남소. 서두르지 말고 앉으시오.',sell:['tea','herb'],svc:['cure']}]);
put('haejeong',[
 {id:'hj_inn',n:'소금 굽는 아낙',x:820,y:1524,rest:5,wear:wo('jeo_white','chima_navy'),say:'바닷물은 난리를 몰라요. 솥에 불만 있으면 소금은 나와요. 국에 넣을 소금은 넉넉해요.',sell:['stew','dried','tea'],svc:['rumor']},
 {id:'hj_sol',n:'살아남은 북도 군사',x:650,y:1420,wear:sol,say:'우리는 말을 달리며 활을 쏘았고 저들은 곳집 쌀가마니 뒤에 숨어 총을 쏘았다. 다음 날 새벽에는 안개가 짙었다. 눈앞의 사람도 안 보였다.'},
 {id:'hj_old',n:'그물 깁는 노인',x:1040,y:1500,r:10,wear:jo('jeo_white',{hair:'hair_h',beard:'beard_gray'}),say:'안개가 끼면 저 곳집 쪽에서 사람 소리가 나오. 가 보면 아무도 없소.'}]);
put('gilju',[
 {id:'gj_inn',n:'의병 진영 취사병',x:440,y:1764,rest:5,wear:jo('jeo_white',{hat:'band'}),say:'쌀은 이 고을 저 고을에서 한 줌씩 온 겁니다. 그래서 남기면 안 됩니다.',sell:['stew','roast','dried','tea']},
 {id:'gj_off',n:'의병 군관',x:600,y:1690,wear:off,say:'성을 에워싼 지 오래다. 저들은 땔나무가 떨어지면 문을 열고 나온다. 그때를 친다. 성문 안에는 수비장이 있다. 공력이 42는 되어야 들어가라.'},
 {id:'gj_a',n:'종이던 의병',x:920,y:1730,r:12,wear:jo('jeo_black',{hat:'band',right:'w_spear'}),say:'여기서는 양반도 나도 같은 솥에서 먹소. 이 일이 끝난 뒤에도 그럴지는 모르겠소.'},
 {id:'gj_b',n:'돌아온 토병',x:1150,y:1750,wear:sol,say:'처음에는 저쪽에 줄을 섰다. 나라가 먼저 우리를 버린 줄 알았다. 지금은 여기 서 있다. 그 말밖에 할 말이 없다.'},
 {id:'gj_doc',n:'의원',x:280,y:1700,wear:jo('robe_blue',{hat:'gat',shoes:'boots'}),say:'칼에 다친 이보다 발이 언 이가 많소. 신을 벗어 보시오.',sell:['tea','herb'],svc:['cure']}]);
put('hoeryong',[
 {id:'hr_inn',n:'역참 지기',x:960,y:1696,rest:5,wear:jo('jeo_white',{hair:'hair_h',hat:'band',beard:'beard_gray'}),say:'성 안은 비었소. 나는 역에 매인 몸이라 남았소. 불은 피워 두었으니 쉬었다 가시오.',sell:['stew','roast','dried','tea'],svc:['rumor']},
 {id:'hr_sol',n:'국경의 군졸',x:860,y:1590,wear:sol,say:'여름에 이 성 사람들이 두 왕자를 묶어 왜군에게 넘겼습니다. 저기 큰 기와집, 객사에서였습니다. 유배 온 사람들의 고을이라 나라에 맺힌 것이 많았다고들 합니다.'},
 {id:'hr_wife',n:'문밖에 앉은 아낙',x:1130,y:1700,wear:wo('jeo_black','chima_navy'),say:'누가 옳았는지는 모르겠어요. 우리 집 사람은 그날 문을 연 쪽이었고, 돌아오지 못했어요.'},
 {id:'hr_doc',n:'의원',x:1260,y:1710,wear:jo('robe_blue',{hat:'gat',shoes:'boots'}),say:'북문을 나서면 두만강이오. 강 건너 사람들이 빈 성을 드나들고 있으니 조심하시오.',sell:['tea','herb'],svc:['cure']}]);
}
