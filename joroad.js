"use strict";
// 조선 캐릭터의 길: 읍성 뒷산 → 범골 → 속리산 자락(12~17) → 괴산 골짜기(16~21) → 문경새재. 이 두 맵에는 왜군을 두지 않는다. 새재에서 처음 마주치기 때문이다.
// 한양 성 밖 용산 진영은 일본 사람만 닿는 쉬는 곳이다. 두 편의 병사는 lands.js 의 "두 길이 만나는 곳". kinai.js 다음, sides.js 앞에 읽는다.
// 지도는 source/bg/joroad.py. 짐승의 종류와 레벨은 fauna.js, 구간은 level.js, 길은 game.js 의 LINK 와 DETOUR
{
const R=RULES,w=id=>({...R.folk.find(f=>f.id===id).wear}),jo=(top,x={})=>({hair:'hair_knot',top,bottom:'baji',shoes:'straw',...x}),wo=(top,x={})=>({hair:'hair_bun',top,bottom:'chima_navy',shoes:'straw',...x});
const put=(at,L)=>R.folk.push(...L.map(f=>({at,r:0,...f})));
// 도적이 된 군졸: 싸움이 나자 달아난 관군이 산에서 피란민의 짐을 턴다
const man={man:1,rad:9,call:1,late:60};
Object.assign(R.mob,{
 strag:{...R.mob.bandit,...man,n:'도적이 된 군졸',wear:jo('soldier',{hat:'band',right:'w_spear'}),m:'thrust',range:44},
 stbow:{...R.mob.archer,...man,n:'도적이 된 궁수',wear:jo('soldier',{hat:'jeonrip',left:'l_bow',back:'b_quiver'})}});
R.spawn.songni=[['roe',300,1060],['roe',520,1080],['roe',900,1090],['roe',1000,860],['hare',240,860],['hare',560,960],['hare',860,800],['hare',1120,800],['boar',380,900],['boar',620,1100],['boar',1290,820],['wolf',960,470],['wolf',1060,440],['wolf',620,460],['wolf',300,460],['hare',1240,470],['roe',1360,440],['roe',540,430],['strag',1260,390],['strag',1330,420],['stbow',1300,350],['strag',330,380],['stbow',400,420],['strag',200,470]];
R.spawn.goesan=[['roe',420,1210],['roe',700,1210],['hare',300,1160],['hare',560,1200],['boar',980,1090],['boar',1180,1090],['boar',760,1160],['wolf',1258,1058],['wolf',760,700],['wolf',680,730],['wolf',330,710],['roe',240,740],['hare',980,780],['roe',1120,790],['boar',1240,800],['strag',600,440],['strag',660,400],['stbow',560,390],['strag',520,480],['strag',1050,800],['stbow',1190,760],['wolf',960,370],['wolf',1010,430],['tiger',210,690]];
R.herbs.songni=[[200,1080],[840,1140],[1400,860],[520,470],[1420,460],[660,870]];R.herbs.goesan=[[260,1250],[1280,1110],[178,678],[1300,800],[700,470],[960,460]];R.spawn.yongsan=[];R.herbs.yongsan=[[1300,820],[180,700]];
Object.assign(SKY.area,{songni:[2],goesan:[2,1],yongsan:[3]});
put('songni',[
 {id:'sn_hut',n:'움막의 아낙',x:1150,y:1030,rest:5,wear:wo('jeo_white'),say:'청주에서 온 사람도 있고 상주에서 온 사람도 있어요. 어디로 가야 하는지는 아무도 몰라요. 솔잎 삶은 물이라도 마시고 가요.',sell:['tea','stew','roast']},
 {id:'sn_doc',n:'약초 캐는 의원',x:1240,y:1062,wear:jo('robe_blue',{hat:'gat'}),say:'침통 하나 들고 나왔소. 약재는 산에 있으니 굶지만 않으면 고칠 수는 있소.',sell:['herb','tea'],svc:['cure']},
 {id:'sn_monk',n:'절을 지키는 중',x:470,y:396,wear:{hair:'hair_h',top:'robe_blue',shoes:'straw'},say:'젊은 스님들은 창을 들고 내려갔습니다. 저는 종을 치라고 남겨 두었습니다. 들을 사람이 있는지는 모르겠습니다.'},
 {id:'sn_old',n:'소나무 아래 노인',x:1080,y:372,wear:jo('jeo_white',{hat:'gat'}),say:'임금의 가마가 지나가게 가지를 들어 주었다는 나무일세. 이번 임금은 이 길로 오지 않으셨네. 동쪽 길로 가면 괴산 골짜기고, 거기를 넘으면 문경새재야.'}]);
put('goesan',[
 {id:'gs_wood',n:'골짜기 나무꾼',x:1130,y:462,rest:5,wear:jo('jeo_black',{hat:'band'}),say:'군졸 옷을 입었다고 다 군사가 아니오. 싸움터에서 달아난 자들이 피란민 짐을 털고 있소. 불 옆에서 눈 좀 붙이고 가시오.',sell:['roast','stew','tea','dried']},
 {id:'gs_run',n:'고개를 넘어온 봇짐장수',x:1240,y:436,wear:jo('jeo_yellow',{hat:'gat',back:'j_mino'}),say:'동쪽 끝 장승을 지나면 문경새재요. 상주가 무너졌다고 합디다. 남쪽에서 올라오는 군사를 나는 이 눈으로 봤소. 그쪽 옷은 우리 옷이 아니었소.',sell:['tea','dried','herb']}]);
put('glen',[{id:'gl_way',n:'짐을 진 피란민',x:1030,y:600,wear:jo('jeo_white',{hat:'band'}),say:'동쪽 길로 내려가면 속리산이오. 절이 있으니 거기까지만 가자고 다들 걷고 있소. 산길에 도적이 있다니 혼자 가지 마시오.'}]);
// ---------- 용산 진영 ----------
const jp=w('ts_g1'),kat=w('ts_g2'),light=w('ng_g2'),med=w('ng_med');
put('yongsan',[
 {side:'jp',id:'ys_inn',n:'진중 밥 짓는 병사',x:620,y:680,rest:5,wear:light,say:'나라 창고에서 꺼낸 쌀이래요. 이 쌀을 지은 사람들은 지금 어디서 뭘 먹을까요. 식기 전에 드세요.',sell:['onigiri','dried','stew','tea']},
 {side:'jp',id:'ys_doc',n:'군의',x:900,y:690,wear:med,say:'부산에 내린 날보다 붕대가 다섯 배는 더 드오. 돌아갈 날은 묻지 마시오.',sell:['tea','herb'],svc:['cure']},
 {side:'jp',id:'ys_smith',n:'진중 대장장이',x:1010,y:630,wear:{...w('ng_smith')},say:'여기까지 오는 동안 날이 다 나갔을 거다. 놓고 가라. 저녁까지 갈아 주마.',sell:['iron','j_katana','j_yari'],svc:['forge','smith'],likes:['ore','tusk']},
 {side:'jp',id:'ys_store',n:'군량을 적는 병사',x:950,y:760,wear:light,say:'들어온 것은 적고, 없어진 것은 적지 말라고 했습니다. 맡기실 물건은 적어 두겠습니다.',svc:['box']},
 {side:'jp',id:'ys_horse',n:'말을 돌보는 병사',x:530,y:740,horse:1,wear:light,say:'조선 말은 작아도 산길을 잘 갑니다. 주인이 있던 말이라 밤마다 웁니다.'},
 {side:'jp',id:'ys_off',n:'진을 맡은 무사',x:740,y:500,wear:kat,say:'북쪽 길 끝이 도성의 남문이다. 저 옷차림으로 들어가면 파수병이 달려든다. 동쪽 길은 철령, 서쪽 길은 임진강이다. 남쪽은 우리가 올라온 남한강 길이고.'},
 {side:'jp',id:'ys_g1',n:'진문 파수병',x:800,y:330,wear:jp,say:'밤에는 성 안에서 곡소리가 들린다. 처음에는 짐승인 줄 알았다.'}]);
R.travel.yongsan={n:'용산 진영',m:[R.travel.hanyang.m[0]-5,R.travel.hanyang.m[1]+4],at:[740,720],side:'jp',say:'한양 성 밖 강가에 친 일본군 진영이에요. 성 안과 달리 쫓기지 않고 쉴 수 있어요.'};
// ---------- 안내 ----------
const f=id=>R.folk.find(q=>q.id===id);
f('guard').say='성문 밖이 뒷산이야. 짐승이 몸을 낮추면 달려든다는 뜻이니 옆으로 비켜. 뒷산을 넘으면 범골이고, 거기서 동쪽으로 가면 속리산, 괴산을 지나 문경새재다. 한양도 그 고개를 넘어서 간다.';
f('sj_schol').side='al';Object.assign(f('sj_schol'),{n:'과거를 보러 가던 선비',x:420,y:650,r:0,say:'과거는 없던 일이 됐소. 한양으로 가던 길인데 이제는 어디로 가던 길이었는지 모르겠소. 서쪽으로 가면 괴산이오.'});
Object.assign(f('sj_g1'),{side:'al',x:660,y:700,say:'이 문 앞에서 막는다. 남쪽에서 올라오는 것은 짐승이 아니면 왜적이다. 북쪽으로 고개를 넘으면 충주다.'});
Object.assign(f('sj_g2'),{side:'al',x:1010,y:566,say:'큰 군대는 충주 들로 갔다. 이 고개에는 고을 군사 몇이 남았다. 비워 둘 수는 없다고 생각한 사람들이다. 공력이 20은 되어야 문 밖에 설 수 있다.'});
TOWNS.town.town.guide=TOWNS.town.town.guide.map(g=>g[2]==='guard'?['성문','나가면 뒷산이에요. 범골, 속리산, 괴산을 지나 문경새재로 이어져요','guard']:g);
TOWNS.town.town.kill.push(['strag',4,'속리산 자락의 빈 절과 동쪽 길'],['stbow',3,'괴산 골짜기'],['tiger',1,'괴산 골짜기 서쪽 끝']);
}
