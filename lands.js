"use strict";
// 고을의 주인 나라, 적국 고을의 파수병, 달천 벌(신립과 소 요시토시), 길주와 행주산성의 두 진영. siege.js 다음, game.js 앞에 읽는다.
// 같은 편을 가리는 규칙은 sides.js 와 game.js 의 ally(). 여기 적들의 레벨은 구간표(level.js)를 거치지 않고 바로 적는다.
{
const R=RULES,w=id=>R.folk.find(f=>f.id===id).wear,sol=w('jw_g2'),off=w('jw_gun'),m2=w('yy_g1'),m3=w('yy_s1'),yari=w('ts_g1'),kat=w('ts_g2'),light=w('ng_g2'),gun=w('ng_range'),med=w('ng_med');
const wear=(q,x)=>{const o={...q,...x};for(const k in o)if(o[k]===undefined)delete o[k];return o},jo=(top,x={})=>({hair:'hair_knot',top,bottom:'baji',shoes:'straw',...x});
const soldier=wear(sol,{hat:'jeonrip',armor:undefined,top:'soldier'}),archer=wear(soldier,{right:undefined,left:'l_bow',back:'b_quiver'});
// 싸우는 법: [창, 활, 조총, 칼, 방패, 말 탄 창, 말 탄 활]
const WAY={spear:{hp_:1,atk_:1,sp:78,sight:125,range:46,wind:.55,m:'thrust'},bow:{hp_:.72,atk_:.95,sp:66,sight:168,range:152,wind:.7,m:'shoot'},gun:{hp_:.75,atk_:1.12,sp:60,sight:165,range:145,wind:.95,m:'shoot',gun:1},sword:{hp_:1.12,atk_:1.06,sp:86,sight:125,range:32,wind:.45,m:'swing'},shield:{hp_:1.35,atk_:.94,sp:74,sight:120,range:32,wind:.5,m:'swing'},
 ride:{hp_:1.2,atk_:1.1,sp:128,sight:190,range:118,hit:40,rush:350,wind:.6,m:'thrust',rad:15,mount:'steed'},horse:{hp_:.98,atk_:1,sp:120,sight:195,range:150,wind:.6,m:'shoot',rad:15,mount:'steed'}};
const mk=(id,side,n,lv,way,wr,x={})=>{const{hp_,atk_,...q}=WAY[way],f=R.foe(lv);R.mob[id]={n,lv,hp:Math.round(f.hp*hp_),atk:Math.round(f.atk*atk_),xp:f.xp,coin:f.coin,man:1,rad:9,call:1,late:75,...q,side,wear:wr,...x}};
const put=(at,L)=>R.folk.push(...L.map(f=>({at,r:0,...f})));
// ---------- 고을의 주인 ----------
const AL=['town','hanyang','pyongyang','uiju','jwasu','yoyang','sanhae','bukgyeong'],JP=['busan','tsushima','nagoya','osaka','kyoto','yongsan'];
const own={};for(const k of AL)own[k]='al';for(const k of JP)own[k]='jp';
// 눈에 띄는 옷. 부산진은 점령한 고을이라 조선 옷차림은 흔하고 갑옷만 눈에 띈다. 다른 고을에서는 제 나라 옷이면 모두 눈에 띈다
const SEEN=['hat','top','bottom','armor','shoes','back'],home=own=>own==='jp'?i=>/^j_/.test(i):i=>!/^j_/.test(i);
const odd=(key,s,i)=>!!i&&(key==='busan'?R.held.foe.test(i):SEEN.includes(s)&&!home(own[key])(i)&&(own[key]==='al'||s==='hat'||s==='top'||s==='armor'));
// 파수병: 고을마다 문과 길목을 지키는 사람들. 달려들 때는 들어온 사람의 레벨만큼 세다
const GUARD={town:['guard'],hanyang:['hy_gate','hy_gate2','hy_south','hy_cop','hy_west','hy_east'],pyongyang:['py_g1','py_g2','py_north','py_south'],uiju:['uj_g1','uj_gn','uj_south','uj_east'],jwasu:['jw_g1','jw_g2','jw_s1','jw_gate','jw_navy'],
 yoyang:['yy_g1','yy_g2','yy_s1','yy_east','yy_east2','yy_west','yy_g3','yy_g4'],sanhae:['sh_e1','sh_e2','sh_s1','sh_s2','sh_w1'],bukgyeong:['bj_e1','bj_g1','bj_d1','bj_d2','bj_vet','bj_z1'],
 tsushima:['ts_g1','ts_g2','ts_pupil','ts_hunt'],nagoya:['ng_g1','ng_g2','ng_moon','ng_red','ng_deer','ng_silver'],osaka:['os_g1','os_g2','os_n1','os_jog'],kyoto:['ky_s1','ky_w1','ky_pal','ky_jo3']};
const chase={sp:112,sight:0,late:9999,side:undefined,lv:10};
mk('gd_jo','al','조선 파수병',10,'spear',sol,chase);mk('gd_mi','al','명나라 파수병',10,'spear',m3,chase);
for(const[k,L]of Object.entries(GUARD))for(const id of L){const f=R.folk.find(f=>f.id===id&&(f.at||'town')===k);if(f)f.guard=own[k]==='jp'?'ashi':/^(yy|sh|bj)_/.test(id)?'gd_mi':'gd_jo'}
// 배와 말이 닿는 자리에도 한 사람씩 선다
put('town',[{id:'tw_w1',n:'읍성 파수병',x:520,y:930,wear:sol,guard:'gd_jo',say:'난리가 난 뒤로 문을 드나드는 얼굴은 다 외웠습니다. 못 외운 얼굴이 하나라도 있으면 잠이 안 옵니다.'}]);
put('tsushima',[{id:'ts_w1',n:'포구 파수병',x:990,y:1240,wear:yari,guard:'ashi',say:'배에서 내리는 사람은 옷부터 본다. 조선 옷이면 창을 겨눈다. 그렇게 하라고 했다.'}]);
put('nagoya',[{id:'ng_w1',n:'부두 파수병',x:660,y:1640,wear:yari,guard:'ashi',say:'하루에 배가 백 척은 든다. 바다를 건너온 사람은 다 붙들어 물어본다.'}]);
put('osaka',[{id:'os_w1',n:'강가 파수병',x:330,y:1720,wear:yari,guard:'ashi',say:'끌려온 사람은 울타리 안에 있어야 한다. 밖에서 조선 옷을 보면 붙드는 것이 내 일이다.'}]);
const lv0={},scale=lv=>{for(const k of['ashi','ashigun','gd_jo','gd_mi']){const o=lv0[k]??={...R.mob[k]},l=Math.max(o.lv,Math.min(90,lv)),a=R.foe(o.lv),b=R.foe(l);Object.assign(R.mob[k],{lv:l,hp:Math.round(b.hp*o.hp/a.hp),atk:Math.round(b.atk*o.atk/a.atk*.9),xp:Math.round(b.xp*.3),coin:o.coin})}};
// 변장할 옷은 부산진에서 산다: 조선 옷은 침모, 일본 옷은 왜관 통사
{const f=R.folk.find(f=>f.id==='bs_wae');for(const i of['j_haori','j_hita_blue','j_hak_gray','j_bag_blue','j_zori'])if(!f.sell.includes(i))f.sell.push(i);f.say='말을 옮긴다고 양쪽에서 침을 뱉소. 바다를 건널 거라면 옷부터 바꿔 입으시오. 저쪽 고을에서는 갓 하나, 저고리 하나로도 붙들리오.';
 const g=R.folk.find(f=>f.id==='bs_sew');for(const i of['gat','robe_blue'])if(R.price[i]&&!g.sell.includes(i))g.sell.push(i)}
// ---------- 달천 벌 ----------
// 1592년 음력 4월 28일, 신립이 강을 등지고 진을 친 들. 땅이 질어 기병이 달리지 못했다고 전한다. 장수 두 사람은 옷(gear.json)이 들어오면 저절로 선다
const D='dalcheon';
mk('dafoot','al','조선 군졸',25,'spear',soldier,{hp_:.8});mk('dabow','al','조선 궁수',27,'bow',archer);mk('daride','al','신립의 기마병',29,'ride',sol);mk('dahorse','al','신립의 기마 궁수',30,'horse',wear(sol,{right:undefined,side:undefined,left:'l_bow',back:'b_quiver'}));
mk('dsfoot','jp','쓰시마 졸병',25,'spear',light);mk('dsspear','jp','쓰시마 창병',27,'spear',yari);mk('dsgun','jp','쓰시마 조총병',28,'gun',gun);mk('dskat','jp','쓰시마 무사',30,'sword',kat);
// 두 진영은 (1100,950) 을 가운데로 대각선으로 마주 선다. 왼쪽 위가 조선, 오른쪽 아래가 일본. 그림은 bg/dalcheon.py, 깃발을 다투는 싸움은 war.js
R.spawn[D]=[
 ['dafoot',900,760],['dafoot',760,620],['dabow',820,580],['daride',980,640],['dafoot',520,1000],['dahorse',1240,560],['dabow',1120,520],
 ['dabow',430,940],['dafoot',650,900],['dabow',1000,560],['daride',700,780],['dahorse',900,560],['dahorse',440,700],['dabow',560,780],['dafoot',1180,640],['daride',1000,430],
 ['dsfoot',1300,1140],['dsfoot',1440,1290],['dsspear',1370,1320],['dsgun',1220,1260],['dsfoot',1680,900],['dsspear',960,1340],['dsgun',1080,1390],
 ['dsspear',1770,960],['dsfoot',1550,1000],['dsgun',1200,1350],['dsgun',1500,1120],['dskat',1300,1370],['dskat',1760,1200],['dsspear',1640,1120],['dsgun',1020,1260],['dskat',1200,1490],['dskat',1510,1290]];
R.herbs[D]=[[300,900],[1900,820],[1960,640],[420,1560],[1900,1000],[1180,420]];SKY.area[D]=[2,1];R.band[D]=[25,30];
R.castle[D]={boss:'soyoshi',yard:[1370,1420,1850,1540],al:{boss:'sinrip',yard:[350,400,830,520],at:[590,460]},at:[1610,1480]};
put(D,[
 {side:'al',id:'dc_inn',n:'밥을 나르는 아전',x:900,y:200,rest:5,wear:jo('jeo_white',{hat:'band'}),say:'충주 고을 솥을 다 가져왔습니다. 고을 사람 절반이 이 군대가 막아 줄 거라 믿고 피란을 안 갔습니다.',sell:['stew','roast','dried','tea']},
 {side:'al',id:'dc_doc',n:'의원',x:850,y:222,wear:jo('robe_blue',{hat:'gat',shoes:'boots'}),say:'말에서 떨어진 사람이 먼저 오고, 총에 맞은 사람이 뒤에 오오. 뒤에 오는 줄이 점점 기오.',sell:['tea','herb'],svc:['cure']},
 {side:'al',id:'dc_off',n:'종사관을 따르는 군관',x:950,y:232,wear:off,say:'새재에서 막자는 말도 있었다. 장군은 넓은 들에서 말을 달려야 이긴다고 하셨다. 그런데 밤새 물이 차서 들이 다 진창이 됐다. 공력이 25는 되어야 저 앞에 설 수 있다.'},
 {side:'jp',id:'dc_jinn',n:'진중 밥 짓는 병사',x:1300,y:1700,rest:5,wear:light,say:'부산에서 여기까지 열흘 남짓 걸었어요. 밥 짓는 자리가 날마다 바뀌어요.',sell:['onigiri','dried','stew','tea']},
 {side:'jp',id:'dc_jdoc',n:'군의',x:1350,y:1722,wear:med,say:'말발굽에 밟힌 사람은 겉이 멀쩡해도 속이 터져 있소. 배를 눌러 보고 아프면 말하시오.',sell:['tea','herb'],svc:['cure']},
 {side:'jp',id:'dc_joff',n:'선봉대 무사',x:1250,y:1672,wear:kat,say:'저들은 강을 등지고 섰다. 물러설 데가 없는 사람은 무섭다. 가운데 진창을 피하고 가장자리로 돌아라. 공력이 25는 되어야 나간다.'}]);
put('tangeum',[{id:'tg_road',n:'달천 벌 길목의 역졸',x:980,y:1062,wear:jo('jeo_black',{hat:'band'}),say:'동쪽으로 뻗은 이 큰길 끝이 달천 벌이오. 두 나라 군사가 거기서 맞서고 있소. 신립 장군도, 쓰시마의 소 요시토시도 그 들에 있소. 남쪽은 새재, 북쪽은 한양 가는 길이오.'}]);
Object.assign(R.folk.find(f=>f.id==='tg_inn'),{say:'북쪽 바위굴은 쇠 캐던 폐광이에요. 이 앞 큰길을 따라 동쪽으로 가면 달천 벌이고요. 거기서는 두 나라 군사가 맞서 있어요. 밤이면 말 우는 소리가 여기까지 들려요.'});
// 두 장수가 떨어뜨리는 것. 그림은 pixel-source/lords2.py, 무기의 세기는 armory.js 의 LORD
const o=R.drop.odds,drop=(q,rare,epic)=>[...Object.entries(q).map(([i,s])=>[i,o[s],s==='right'?'arms':'gear']),[rare,o.rare,'rare'],[epic,o.epic,'epic']];
const SS=['k_helm_shin','k_ar_shin','k_robe_shin','k_tiger','k_quiver_tiger','k_bow_shin'],SO=['j_helm_so','j_ar_so','j_hita_so','j_bag_so','j_sune_so','j_jin_so','j_jumonji'];
Object.assign(R.def,{k_helm_shin:9,k_ar_shin:27,k_robe_shin:3,k_tiger:2,j_helm_so:9,j_ar_so:27,j_hita_so:2,j_bag_so:1,j_sune_so:2});
Object.assign(R.price,{k_helm_shin:480,k_ar_shin:940,k_robe_shin:180,k_tiger:260,k_quiver_tiger:320,k_bow_shin:880,j_helm_so:480,j_ar_so:940,j_hita_so:150,j_bag_so:120,j_sune_so:140,j_jin_so:340,j_jumonji:860});
Object.assign(R.weapon,{k_bow_shin:{...R.weapon.n_bow},j_jumonji:{...R.weapon.j_katakama}});
Object.assign(R.goods,{
 ch_thumb:{n:'금 간 각지',p:320,fx:{crit:.09},say:'급소 확률 +9%',old:'시위를 당길 때 엄지에 끼는 뿔 고리다. 가운데가 갈라졌는데도 오래 쓴 자국이 있다.'},
 ch_stirrup:{n:'달천에서 건진 등자',p:760,fx:{dmg:.07,dodge:.06},say:'모든 피해 +7%, 저절로 피할 확률 +6%',old:'강바닥 진흙에서 나온 쇠 등자다. 수천 군사 가운데 누가 디디던 것인지는 아무도 모른다.'},
 ch_plume:{n:'빛바랜 공작 깃',p:320,fx:{dodge:.05,ki:.2},say:'저절로 피할 확률 +5%, 기력이 차는 속도 +20%',old:'전쟁이 나기 세 해 전, 일본 사신이 조선 임금에게 공작 한 쌍을 바쳤다. 임금은 새를 섬으로 보내게 했다.'},
 ch_scroll:{n:'물에 젖은 국서',p:760,fx:{regen:.007,ki:.25},say:'싸우는 중에도 생명력이 1초에 0.7%씩 참, 기력이 차는 속도 +25%',old:'두 나라 사이를 오가던 편지다. 번진 글자 사이로 고쳐 쓴 자리가 보인다.'}});
// 장수. 움직이는 규칙은 game.js 의 TRICK: herd 기마대가 가로지름, snipe 화살 한 발, jumon 십자 창, tide 밀려오는 물결
{const b=(lv)=>{const f=R.foe(lv,2);return{lv,hp:f.hp,atk:f.atk,xp:f.xp,coin:f.coin}},sw={hair:'hair_knot',hat:'k_helm_shin',top:'k_robe_shin',armor:'k_ar_shin',sash:'k_tiger',back:'k_quiver_tiger',shoes:'boots',left:'k_bow_shin',beard:'beard_shin',brow:'brow_shin'};
 const s={n:'신립',...b(32),tall:82,high:118,sp:112,sight:220,range:160,wind:.65,rad:16,man:1,m:'shoot',late:300,boss:1,side:'al',mount:'steed',wear:sw};R.mob.sinrip={...s,foot:{...s,sp:84,rad:10,range:150}};
 R.mob.soyoshi={n:'소 요시토시',...b(32),tall:84,sp:88,sight:210,range:52,wind:.52,rad:10,man:1,m:'thrust',late:300,boss:1,side:'jp',wear:{hair:'j_hair_mage',hat:'j_helm_so',top:'j_hita_so',bottom:'j_bag_so',armor:'j_ar_so',shoes:'j_sune_so',back:'j_jin_so',right:'j_jumonji'}};
 R.boss.sinrip={home:'달천 벌',gap:3.8,tricks:['snipe','herd'],tricks2:['snipe','snipe','herd'],adds:[[.7,['daride','dahorse']],[.35,['daride','dabow','daride']]],first:'k_helm_shin',set:SS,drop:drop({k_helm_shin:'hat',k_robe_shin:'top',k_tiger:'bottom',k_quiver_tiger:'back',k_ar_shin:'armor',k_bow_shin:'right'},'ch_thumb','ch_stirrup'),
  open:'강을 등졌다. 물러설 곳이 없으니 앞만 보면 된다. 말을 몰아라.',half:'말이 진창에 빠졌구나. 이 들을 고른 것은 나다. 여기서는 내 발로 서겠다.',out:'...강은 아직 그대로 흐르는구나. 가거라. 나는 여기 남는다.'};
 R.boss.soyoshi={home:'달천 벌',gap:3.8,tricks:['jumon','tide'],adds:[[.65,['dsgun','dsspear']],[.3,['dskat','dsgun','dskat']]],first:'j_helm_so',set:SO,drop:drop({j_helm_so:'hat',j_hita_so:'top',j_bag_so:'bottom',j_sune_so:'shoes',j_jin_so:'back',j_ar_so:'armor',j_jumonji:'right'},'ch_plume','ch_scroll'),
  open:'이 들은 서울로 가는 길목이다. 비켜 준다면 오늘은 사람이 덜 죽는다.',half:'나는 이 길을 사신으로 걸은 적이 있다. 그때는 길가에 구경 나온 아이들이 있었다.',out:'길은 하나뿐이니 또 만날 것이다. 그때는 창이 아니라 말로 하고 싶다.'}}
// ---------- 함경도 ----------
// 왜군은 일본 캐릭터의 아군이다. 그 대신 의병과 북도 군사가 맞선다
for(const k in R.mob)if(/^k(light|spear|gun|kat|cap)(@|$)/.test(k))R.mob[k].side='jp';
const ev=(at,lv)=>{mk('espear@'+at,'al','의병 창잡이',lv,'spear',jo('jeo_white',{hat:'band',right:'w_spear'}));mk('ebow@'+at,'al','의병 활잡이',lv+2,'bow',jo('jeo_black',{hat:'band',left:'l_bow',back:'b_quiver'}));mk('esol@'+at,'al','북도 군사',lv+4,'sword',off);mk('eride@'+at,'al','북도 기마병',lv+6,'ride',sol)};
ev('hamheung',34);ev('haejeong',38);ev('gilju',42);
const add=(at,L)=>R.spawn[at].push(...L.map(([k,x,y])=>[k+'@'+at,x,y]));
add('hamheung',[['espear',760,1440],['espear',1000,1440],['ebow',880,1480],['espear',1200,1400],['esol',1330,1420],['ebow',1100,1500]]);
add('haejeong',[['espear',700,1300],['espear',860,1290],['ebow',780,1340],['esol',900,1240],['eride',640,1260],['ebow',560,1300],['eride',700,680],['esol',620,760]]);
add('gilju',[['espear',620,1440],['espear',880,1430],['ebow',760,1470],['espear',420,1440],['esol',520,1520],['ebow',1040,1480],['esol',900,1560],['eride',760,1580],['eride',1120,1580],['ebow',340,1580],['espear',1240,1600],['esol',1040,1650],['espear',240,1520]]);
for(const f of R.folk)if(f.at==='gilju')f.side='al';
// 의병장의 자리는 비워 두었다
R.castle.gilju={boss:'kcap',yard:[480,560,1040,740],al:{boss:null,yard:[420,1540,1180,1700],at:[700,1600]}};
put('gilju',[
 {side:'jp',id:'gj_jinn',n:'진중 밥 짓는 병사',x:330,y:580,rest:5,wear:light,say:'땔나무가 떨어져서 문짝을 뜯어 밥을 지어요. 내일은 마루를 뜯는대요.',sell:['onigiri','dried','stew','tea']},
 {side:'jp',id:'gj_jdoc',n:'군의',x:420,y:530,wear:med,say:'발가락이 검게 변하면 늦은 거요. 이 성에는 늦은 사람이 많소.',sell:['tea','herb'],svc:['cure']}]);
// ---------- 행주산성 ----------
const H='haengju',RA=2760;for(const f of R.folk)if(f.at===H)f.side='al';for(const k of['halight','hayari','hagun','hakat'])R.mob[k].side='jp';
const monk={hair:'hair_h',hat:'band',top:'jeo_black',bottom:'baji',shoes:'straw',right:'w_spear'};
mk('gfoot','al','행주 군졸',72,'spear',soldier,{});mk('gbow','al','행주 궁수',75,'bow',archer);mk('gmonk','al','처영의 승군',77,'spear',monk);mk('gsword','al','행주 갑사',81,'sword',off);mk('ggun','al','행주 총통수',79,'gun',wear(sol,{right:'w_musket',side:undefined}));
// 강가 길 → 첫 비탈 → 아래 마당 → 둘째 비탈 → 위 마당 → 장대
R.spawn[H].push(...[['gfoot',2300,1590],['gfoot',2434,1754],['gbow',2550,1602],['gfoot',2640,1640],['gfoot',2860,1640],['gbow',2920,1700],['gfoot',RA,1540],
 ['gfoot',2660,1340],['gfoot',2860,1330],['gbow',2560,1300],['gbow',2960,1270],['ggun',2440,1290],['ggun',2140,1290],['gfoot',2300,1240],['gsword',2060,1240],['gmonk',1820,1230],['gmonk',1740,1290],['gmonk',1698,1198],['gfoot',1880,1100],['gfoot',2040,1100],
 ['gsword',1900,900],['gsword',2060,900],['ggun',2220,880],['gbow',2340,840],['gsword',2460,880],['gmonk',2580,840],['ggun',2720,910],['gsword',2860,800],['gsword',2740,690],['gbow',2860,560],['gsword',2660,560],['gsword',2300,520],['gbow',2160,470]]);
R.castle[H].al={boss:null,yard:[2200,440,2820,580],at:[2500,500]};
put(H,[
 {side:'jp',id:'hj_jinn',n:'진중 밥 짓는 병사',x:170,y:1270,rest:5,wear:light,say:'일곱 부대가 차례로 올라간대요. 그런데 밥은 여섯 부대 몫만 지으라고 했어요.',sell:['onigiri','dried','stew','tea']},
 {side:'jp',id:'hj_jdoc',n:'군의',x:90,y:1390,wear:med,say:'돌에 맞은 사람이 이렇게 많은 싸움은 처음이오.',sell:['tea','herb'],svc:['cure']},
 {side:'jp',id:'hj_jroad',n:'길을 맡은 병사',x:170,y:1350,wear:yari,say:'총대장의 본진은 바로 아래다. 울짱 네 겹을 지나 비탈로 나가면 맞은편이 산성이다. 저쪽 목책이 두 겹이고 문은 가운데 하나씩이다. 공력이 72는 되어야 올라간다. 돌아갈 사람은 남한강 길까지 데려다준다.',svc:['fromhaengju']}]);
// ---------- 두 길이 만나는 곳 ----------
// 일본군은 상주에서, 조선 캐릭터는 괴산에서 올라와 문경새재에서 처음 마주친다. 한양까지 가는 길에는 두 편의 병사가 모두 선다. 기록에는 새재에서 큰 싸움이 없었다(신립이 충주 들을 골랐다). 고을 군사가 남아 지킨다는 것은 지어낸 일이다
const force=(at,lv,al,jp,L)=>{const id=k=>k+'@'+at;
 mk(id('rfoot'),'al',al+' 군졸',lv,'spear',soldier,{hp_:.8});mk(id('rbow'),'al',al+' 궁수',lv+2,'bow',archer);mk(id('rsword'),'al',al+' 군관',lv+4,'sword',off);
 mk(id('vfoot'),'jp',jp+' 졸병',lv,'spear',light);mk(id('vspear'),'jp',jp+' 창병',lv+1,'spear',yari);mk(id('vgun'),'jp',jp+' 조총병',lv+3,'gun',gun);mk(id('vkat'),'jp',jp+' 무사',lv+4,'sword',kat);
 R.spawn[at].push(...L.map(([k,x,y])=>[id(k),x,y]))};
force('saejae',21,'새재','선봉대',[
 ['rfoot',620,870],['rfoot',780,860],['rfoot',700,880],['rbow',560,880],['rbow',820,880],['rfoot',900,900],['rsword',740,820],['rfoot',980,880],['rbow',690,600],['rsword',820,620],['rfoot',900,480],['rfoot',650,330],['rbow',620,260],
 ['vfoot',674,1010],['vfoot',780,1050],['vfoot',880,1060],['vspear',720,1120],['vspear',960,1050],['vgun',820,1120],['vgun',620,1190],['vkat',758,1166],['vfoot',700,1240],['vspear',560,1290],['vgun',700,1310],['vkat',760,1360],['vfoot',1040,1010]]);
force('tangeum',24,'충주','선봉대',[
 ['rfoot',1120,820],['rfoot',1198,774],['rbow',1160,740],['rsword',1240,820],['rfoot',960,360],['rfoot',860,330],['rbow',894,298],['rsword',820,400],['rfoot',990,614],
 ['vfoot',700,880],['vfoot',642,882],['vspear',660,950],['vgun',638,958],['vkat',720,980],['vfoot',880,1080],['vspear',780,1100],['vgun',900,1130],['vfoot',760,620],['vspear',700,680]]);
force('namhan',27,'한강','선봉대',[
 ['rfoot',620,1010],['rfoot',700,1040],['rbow',660,1080],['rsword',760,1000],['rfoot',860,860],['rbow',900,820],['rsword',820,760],['rfoot',560,1050],
 ['vfoot',740,340],['vfoot',820,340],['vspear',780,300],['vgun',720,260],['vkat',820,240],['vfoot',680,460],['vspear',760,500],['vgun',620,420],['vkat',800,560]]);
TOWNS.town.hanyang.kill.push(['vfoot@namhan',5,'남한강 들길'],['vkat@namhan',3,'남한강 들길 북쪽'],['vgun@tangeum',3,'충주 탄금대']);
TOWNS.town.town.kill.push(['vfoot@saejae',5,'문경새재 주흘관 앞'],['vgun@saejae',3,'문경새재 남쪽'],['vkat@saejae',2,'문경새재 남쪽']);
put('saejae',[
 {side:'al',id:'sj_ainn',n:'밥을 나르는 아낙',x:1190,y:566,rest:5,wear:{hair:'hair_bun',top:'jeo_white',bottom:'chima_navy',shoes:'straw'},say:'고개 아래 마을 사람들이 쌀을 모아 올려 보냈어요. 얼마나 더 버티면 되느냐고 물으면 다들 산만 봐요.',sell:['stew','roast','dried','tea']},
 {side:'al',id:'sj_adoc',n:'마을 의원',x:1330,y:576,wear:jo('robe_blue',{hat:'gat',shoes:'boots'}),say:'총에 맞은 상처는 처음 보았소. 구멍은 작은데 속이 다 부서져 있소. 배운 것이 소용이 없소.',sell:['tea','herb'],svc:['cure']},
 {side:'jp',id:'sj_jinn',n:'진중 밥 짓는 병사',x:1200,y:1340,rest:5,wear:light,say:'상주에서 하루도 안 쉬고 올라왔어요. 이렇게 좁은 고개를 비워 둘 리가 없다고 다들 겁을 먹었는데, 문 앞에 사람이 있기는 있네요.',sell:['onigiri','dried','stew','tea']},
 {side:'jp',id:'sj_jdoc',n:'군의',x:1130,y:1316,wear:med,say:'화살은 뽑으면 되지만 산에서 굴러온 돌은 뽑을 것이 없소.',sell:['tea','herb'],svc:['cure']},
 {side:'jp',id:'sj_joff',n:'선봉대 무사',x:920,y:1310,wear:kat,say:'이 고개만 넘으면 도성까지 들판이다. 저 문을 지키는 자들이 조선 군사다. 공력이 20은 되어야 앞줄에 선다.'}]);
// ---------- 잇는 곳 ----------
Object.assign(self.SIDES,{own,odd,scale,land:{[D]:{al:[1000,70],jp:[1195,1835]},[H]:{jp:[100,1310]}},
 foe:(key,S)=>!!own[key]&&!!S&&own[key]!==self.SIDES.of(S),
 enter:key=>key==='busan'?'일본군이 차지한 고을이에요. 파수병 눈에 띄기 전에 갑옷을 벗으세요':own[key]==='jp'?'일본의 고을이에요. 일본 옷으로 갈아입지 않으면 파수병에게 쫓겨요':'조선과 명나라의 고을이에요. 일본 옷을 입고 있으면 파수병에게 쫓겨요',
 sheets(J){const g=J.gear.items;if(g.k_helm_shin)R.spawn[D].push(['sinrip',590,460]);if(g.j_helm_so)R.spawn[D].push(['soyoshi',1610,1480])}});
Object.assign(self.SIDES.wake,{saejae:['saejae',1200,1370],sanchae:['saejae',1200,1370],namhan:['yongsan',740,720],hanyang:['yongsan',740,720],[D]:[D,1290,1690],gilju:['gilju',380,560],[H]:[H,120,1310]});
// 다음 파일(fronts.js)이 같은 방법으로 병사를 만들 때 쓴다
self.LANDS={mk,put,jo,wear:{sol,off,m2,m3,yari,kat,light,gun,med,soldier,archer,monk}};
}
