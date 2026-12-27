"use strict";
// 조선에 쌓은 왜성. 성마다 지킨 장수가 우두머리로 있다. 움직이는 규칙은 game.js 의 "왜성의 장수".
// 이기면 죽지 않고 물러난다(실제로 세 사람 모두 살아서 돌아갔다). 시간이 지나면 다시 겨룰 수 있다.
{
const w=id=>RULES.folk.find(f=>f.id===id).wear,yari=w('ts_g1'),kat=w('ts_g2'),light=w('ng_g2'),gun=w('ng_range'),lord=(k,hat,back,x)=>({hair:'j_hair_mage',hat,top:'j_hita_'+k,bottom:'j_bag_'+k,armor:'j_ar_'+k,shoes:'j_sune_'+k,back,...x});
const foot={man:1,rad:9,call:1,late:75};
// 장수의 차림: 그림은 pixel-source/lords.py. 처음 이기면 투구를 얻는다
Object.assign(RULES.def,{j_helm_nanban:10,j_helm_shachi:11,j_helm_kato:12,j_ar_nanban:30,j_ar_shimazu:32,j_ar_kato:34});Object.assign(RULES.price,{j_helm_nanban:520,j_helm_shachi:580,j_helm_kato:640,j_ar_nanban:1000,j_ar_shimazu:1050,j_ar_kato:1100,j_kat_cross:900,j_gun_satsuma:1000,j_katakama:950});
for(const[k,b]of[['nanban','konishi'],['shimazu','shimazu'],['kato','kato']]){RULES.def['j_hita_'+k]=2;RULES.def['j_bag_'+k]=1;RULES.def['j_sune_'+k]=2;Object.assign(RULES.price,{['j_hita_'+k]:140,['j_bag_'+k]:110,['j_sune_'+k]:130,['j_jin_'+b]:320})}
Object.assign(RULES.weapon,{j_kat_cross:{ab:'blade',atk:22,r:37,t:.54,m:'swing'},j_gun_satsuma:{ab:'gun',atk:37,r:190,t:1.6,m:'shoot',two:1,gun:1},j_katakama:{ab:'spear',atk:22,r:57,t:.68,m:'thrust',two:1}});
// 지니는 물건: 가방에서 하나만 골라 지닌다. fx 의 이름은 game.js 의 luck_ 를 부르는 곳에서 쓴다
Object.assign(RULES.goods,{
 ch_pouch:{n:'약재상의 약주머니',p:260,fx:{food:.35},say:'음식과 약으로 회복하는 양 +35%',old:'고니시의 집안은 약재상이었다고 전한다.'},
 ch_cross:{n:'은 십자가',p:700,fx:{regen:.008},say:'싸우는 중에도 생명력이 1초에 0.8%씩 차오름',old:'고니시는 세례를 받은 크리스천이었다.'},
 ch_bell:{n:'진중 고양이의 방울',p:260,fx:{dodge:.08},say:'저절로 피할 확률 +8%',old:'시마즈가 고양이 일곱 마리를 데려와 눈동자로 때를 쟀다는 이야기가 전한다.'},
 ch_cup:{n:'끌려간 도공의 찻사발',p:700,fx:{ki:.6},say:'기력이 차는 속도 +60%',old:'시마즈는 돌아가는 배에 조선 도공들을 실었다. 이가 나간 자리까지 손에 익은 그릇이다.'},
 ch_claw:{n:'호랑이 발톱',p:260,fx:{crit:.08},say:'급소 확률 +8%',old:'가토가 창으로 호랑이를 잡았다는 이야기는 유명하지만 뒷날 꾸며진 것으로 보기도 한다.'},
 ch_flag:{n:'찢어진 일곱 글자 깃발',p:700,fx:{dmg:.12},say:'모든 피해 +12%',old:'가토는 불경의 일곱 글자를 쓴 깃발을 세우고 싸웠다.'}});
RULES.mob.chief.wear={hair:'b_hair',hat:'b_band',top:'b_top',bottom:'b_pants',armor:'b_fur',sash:'b_rope',shoes:'straw',right:'b_dao',beard:'beard_rough'};
Object.assign(RULES.mob,{
 wyari:{n:'왜성 창병',lv:12,hp:175,atk:22,sp:78,sight:125,range:46,wind:.55,xp:128,coin:[14,30],m:'thrust',...foot,wear:yari},
 wgun:{n:'왜성 조총병',lv:13,hp:135,atk:27,sp:60,sight:165,range:145,wind:.95,xp:138,coin:[16,34],m:'shoot',gun:1,...foot,wear:gun},
 wkat:{n:'왜성 무사',lv:14,hp:225,atk:26,sp:84,sight:125,range:32,wind:.45,xp:165,coin:[22,44],m:'swing',...foot,wear:kat},
 wlight:{n:'왜성 졸병',lv:11,hp:130,atk:18,sp:74,sight:115,range:44,wind:.55,xp:105,coin:[8,20],m:'thrust',...foot,wear:light},
 konishi:{n:'고니시 유키나가',tall:76,lv:17,hp:1650,atk:44,sp:80,sight:210,range:34,wind:.55,xp:1500,rad:10,coin:[420,560],man:1,m:'swing',late:300,boss:1,wear:lord('nanban','j_helm_nanban','j_jin_konishi',{right:'j_kat_cross'})},
 shimazu:{n:'시마즈 요시히로',tall:90,lv:19,hp:1750,atk:48,sp:84,sight:210,range:150,wind:.8,xp:1900,rad:10,coin:[480,640],man:1,m:'shoot',gun:1,late:300,boss:1,wear:lord('shimazu','j_helm_shachi','j_jin_shimazu',{right:'j_gun_satsuma',side:'s_j_katana',beard:'beard_gray'})},
 kato:{n:'가토 기요마사',tall:94,lv:21,hp:2100,atk:50,sp:92,sight:210,range:54,wind:.5,xp:2400,rad:10,coin:[540,720],man:1,m:'thrust',late:300,boss:1,wear:lord('kato','j_helm_kato','j_jin_kato',{right:'j_katakama',beard:'beard_black'})}});
// trick: 되풀이하는 큰 기술 [이름, 쉬는 틈]. adds: 남은 생명력이 이만큼이 되면 부르는 병사. first: 처음 이겼을 때 얻는 것
RULES.boss={
 konishi:{home:'순천왜성',gap:4.6,tricks:['volley','volley','back'],adds:[[.7,['wgun','wyari']],[.35,['wkat','wgun','wyari']]],first:'j_helm_nanban',
  open:'나는 싸움보다 셈을 먼저 하는 사람이다. 물러가면 길을 열어 주겠다. ...싫다면, 조총대는 앞으로.',half:'이 성에서 헛되이 죽을 사람은 이미 넘친다. 한 줄 더 세워라.',out:'그만두자. 나는 돌아가야 할 배가 있다.'},
 shimazu:{home:'사천왜성',gap:4.2,tricks:['lure','cross','lure'],adds:[[.6,['wgun2','wgun2']],[.3,['wkat2','wkat2','wgun2']]],first:'j_helm_shachi',
  open:'적은 수로 많은 수를 맞는 법을 안다. 쫓아올 테면 쫓아오너라.',half:'등을 보였다고 이긴 줄 아는가. 숲을 보아라.',out:'쫓지 마라. 너도 돌아갈 곳이 있을 것이다.'},
 kato:{home:'울산왜성',gap:3.4,tricks:['charge','sweep','charge'],adds:[],first:'j_helm_kato',
  open:'흙벽을 끓여 먹으며 버틴 성이다. 창 하나로 빼앗을 수 있다고 여겼느냐.',half:'굶주림도 나를 꺾지 못했다. 더 가까이 오너라.',out:'성에 불을 놓아라. 남겨 줄 것은 재뿐이다.'}};
// 떨어뜨리는 것. 물건마다 따로 굴린다. 이미 가진 것은 빼고 굴리고, 새것이 하나도 안 나오면 다음 판의 확률이 dry 만큼씩 오른다
// set: 네 가지를 걸치면 방어, 일곱 가지를 다 걸치면 피해가 오른다. iron: 늘 떨어지는 쇳덩이 개수
RULES.drop={dry:.25,iron:[2,4],set:{4:{def:6,say:'방어 +6'},7:{dmg:.1,say:'피해 +10%'}},
 grade:{gear:'',arms:'장수의 무기',rare:'희귀',epic:'아주 희귀'},
 odds:{top:.2,bottom:.2,shoes:.2,back:.12,hat:.15,armor:.09,right:.06,rare:.05,epic:.015}};
for(const[b,k,arm,rare,epic]of[['konishi','nanban','j_kat_cross','ch_pouch','ch_cross'],['shimazu','shimazu','j_gun_satsuma','ch_bell','ch_cup'],['kato','kato','j_katakama','ch_claw','ch_flag']]){
 const o=RULES.drop.odds,B=RULES.boss[b];B.set=[B.first,'j_ar_'+k,'j_hita_'+k,'j_bag_'+k,'j_sune_'+k,'j_jin_'+b,arm];
 B.drop=[[B.first,o.hat,'gear'],['j_hita_'+k,o.top,'gear'],['j_bag_'+k,o.bottom,'gear'],['j_sune_'+k,o.shoes,'gear'],['j_jin_'+b,o.back,'gear'],['j_ar_'+k,o.armor,'gear'],[arm,o.right,'arms'],[rare,o.rare,'rare'],[epic,o.epic,'epic']]}
// ---------- 순천왜성 ----------
RULES.castle={sunwae:{boss:'konishi',yard:[3560,620,4080,810]}};
RULES.travel.sunwae={n:'순천왜성',m:[37.5,81.5],at:[500,2090],from:['jwasu'],say:'고니시 유키나가가 지키는 왜성이에요. 세 겹 성벽 끝에 천수가 있어요. 공력이 60은 되어야 버텨요.'};
// 서쪽 뭍에서 동쪽 바다로: 흙둑(x 2180, 문 y 980) → 해자(x 2520, 다리 y 430) → 어긋문(2920,800) → 둘째 문(3300,900) → 본성 문(3820,900). sunwae.py 와 같은 수
RULES.spawn.sunwae=[['wlight',2280,900],['wlight',2290,1050],['wlight',2380,760],['wgun',2300,700],['wlight',2400,560],['wyari',2380,470],['wlight',2290,420],['wgun',2390,1130],
 ['wyari',2640,520],['wgun',2650,680],['wyari',2650,900],['wgun',2780,900],['wkat',2920,900],['wyari',2870,680],['wyari',2980,670],['wgun',3060,560],
 ['wkat',3140,500],['wgun',3000,480],['wyari',3220,640],['wkat',3200,760],['wgun',3390,820],['wyari',3234,994],['wkat',3380,1010],
 ['wkat',3480,1130],['wyari',3640,1200],['wgun',3600,1090],['wkat',3740,1020],['wkat',3910,1030],['wgun',3980,1160],
 ['wkat',3640,660],['wkat',4000,660],['konishi',3820,680]];
RULES.herbs.sunwae=[[2050,1402],[2050,102],[2820,1200],[3058,1398]];
SKY.area.sunwae=[6];
const m=(top,x={})=>({hair:'hair_knot',top,bottom:'baji',shoes:'straw',...x}),off=w('jw_gun'),sol=w('jw_g2');
RULES.folk.push(
 {at:'sunwae',id:'sn_inn',n:'군막 취사병',x:560,y:1962,r:0,rest:5,wear:m('jeo_white',{hat:'band'}),say:'성 안에서도 굶고 밖에서도 굶어요. 그래도 들어갈 거면 뭐라도 먹고 가세요.',sell:['stew','roast','dried','tea']},
 {at:'sunwae',id:'sn_off',n:'포위군 군관',x:450,y:1930,r:0,wear:off,say:'성벽이 세 겹이다. 흙둑을 넘으면 바닷물 해자고, 건널 데는 북쪽 흙다리 하나다. 그 너머 문 셋이 모두 어긋나 있어서 길이 위아래로 돈다. 안에서는 바닥에 붉은 금이 보이면 곧바로 비켜라. 조총이 그리로 온다.'},
 {at:'sunwae',id:'sn_g1',n:'포위군 군졸',x:560,y:1830,r:0,wear:sol,say:'어젯밤에도 배가 불을 끄고 드나들었습니다. 저들은 돌아갈 날만 셉니다.'},
 {at:'sunwae',id:'sn_doc',n:'의원',x:300,y:1990,r:0,wear:m('robe_blue',{hat:'gat',shoes:'boots'}),say:'업고 온 사람은 많은데 걸어 나간 사람은 적소. 다쳤으면 서두르시오.',sell:['tea','herb'],svc:['cure']});
// 뒤의 두 성은 같은 병사가 더 강하다: 이름 뒤 숫자 2 는 사천, 3 은 울산
for(const[i,lv,q]of[[2,2,1.18],[3,4,1.38]])for(const k of['wyari','wgun','wkat','wlight']){const o=RULES.mob[k];RULES.mob[k+i]={...o,lv:o.lv+lv,hp:Math.round(o.hp*q),atk:Math.round(o.atk*q),xp:Math.round(o.xp*q*q),coin:o.coin.map(c=>Math.round(c*q))}}
// ---------- 사천왜성 ----------
RULES.castle.sawae={boss:'shimazu',yard:[230,490,1270,640]};
RULES.travel.sawae={n:'사천왜성',m:[51.5,82],at:[1000,2090],from:['jwasu'],say:'시마즈 요시히로가 지키는 왜성이에요. 솔숲에 숨은 조총을 조심하세요. 공력이 63은 되어야 버텨요.'};
RULES.spawn.sawae=[['wlight2',930,1560],['wlight2',1070,1560],['wgun2',1180,1500],['wyari2',1260,1470],['wgun2',800,1420],['wyari2',720,1490],['wgun2',620,1300],['wgun2',560,1420],['wyari2',480,1340],['wkat2',430,1230],['wgun2',900,1330],['wyari2',1010,1380],['wgun2',250,1300],
 ['wyari2',300,1090],['wgun2',420,1085],['wkat2',380,960],['wyari2',520,900],['wgun2',620,960],['wkat2',800,900],['wyari2',980,900],['wgun2',1120,970],['wkat2',1000,790],['wgun2',900,770],
 ['wkat2',860,600],['wgun2',1080,560],['shimazu',760,530]];
RULES.herbs.sawae=[[250,2060],[560,1930],[1340,2080],[1360,1340]];
// ---------- 울산왜성 ----------
RULES.castle.ulwae={boss:'kato',yard:[230,490,1310,630]};
RULES.travel.ulwae={n:'울산왜성',m:[76,60],at:[800,2090],from:['busan'],say:'가토 기요마사가 지키는 왜성이에요. 굶주리며 버틴 겨울 성이에요. 공력이 66은 되어야 버텨요.'};
RULES.spawn.ulwae=[['wlight3',740,1740],['wlight3',860,1720],['wgun3',620,1660],['wyari3',480,1650],['wlight3',330,1640],['wgun3',1000,1620],['wyari3',1080,1560],['wkat3',1200,1540],['wgun3',1300,1600],
 ['wyari3',1100,1330],['wgun3',1190,1290],['wkat3',960,1290],['wyari3',820,1280],['wgun3',620,1250],['wyari3',470,1230],['wkat3',420,1150],['wgun3',300,1180],
 ['wkat3',460,950],['wyari3',600,900],['wgun3',330,960],['wkat3',900,900],['wyari3',1060,900],['wgun3',1180,880],['wkat3',1000,780],
 ['wyari3',900,600],['wyari3',1120,600],['kato',760,530]];
RULES.herbs.ulwae=[[330,2050],[1330,2050],[1100,2080],[200,1480]];
SKY.area.sawae=[7];SKY.area.ulwae=[8,1];
RULES.folk.push(
 {at:'sawae',id:'sc_inn',n:'군막 취사병',x:800,y:1980,r:0,rest:5,wear:m('jeo_white',{hat:'band'}),say:'솥이 셋이었는데 하나 남았어요. 화약이 터지던 날 다 날아갔어요.',sell:['stew','roast','dried','tea']},
 {at:'sawae',id:'sc_off',n:'살아남은 군관',x:950,y:1930,r:0,wear:off,say:'우리 화약에 불이 붙었고, 저들은 그때를 놓치지 않았다. 저 장수는 등을 보이면서 싸운다. 달아난 자리를 밟지 마라. 땅이 터진다.'},
 {at:'sawae',id:'sc_g1',n:'부상병',x:730,y:1950,r:0,wear:sol,say:'솔숲에 사람이 없는 줄 알았습니다. 숲 전체가 한꺼번에 불을 뿜었어요.'},
 {at:'sawae',id:'sc_doc',n:'의원',x:640,y:2040,r:0,wear:m('robe_blue',{hat:'gat',shoes:'boots'}),say:'덴 자리에 쓸 약이 다 떨어졌소. 약초를 가져오면 고맙겠소.',sell:['tea','herb'],svc:['cure']},
 {at:'ulwae',id:'us_inn',n:'군막 취사병',x:930,y:2010,r:0,rest:5,wear:m('jeo_black',{hat:'band'}),say:'국이 끓기도 전에 얼어요. 손부터 녹이고 드세요.',sell:['stew','roast','dried','tea']},
 {at:'ulwae',id:'us_off',n:'포위군 군관',x:740,y:1970,r:0,wear:off,say:'물길을 끊었더니 저들은 말을 잡아 버텼다. 가토는 부하를 부르지 않고 혼자 창을 들고 들어온다. 붉은 금이 보이면 옆으로 비켜라. 뒤로 물러서면 늦다.'},
 {at:'ulwae',id:'us_g1',n:'언 손을 부는 군졸',x:860,y:1940,r:0,wear:sol,say:'활시위가 얼어 끊어집니다. 성 안도 춥기는 마찬가지겠지요.'},
 {at:'ulwae',id:'us_doc',n:'의원',x:600,y:2040,r:0,wear:m('robe_blue',{hat:'gat',shoes:'boots'}),say:'칼에 베인 사람보다 발가락이 언 사람이 많소.',sell:['tea','herb'],svc:['cure']});
}
