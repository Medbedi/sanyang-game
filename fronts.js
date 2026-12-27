"use strict";
// 북쪽 길에서 조명연합군과 일본군이 맞서는 두 싸움터: 평양성 싸움터(pyjeon, 23~29)와 벽제관(byeokje, 28~32). lands.js 다음, lords.js 앞에 읽는다.
// 바탕: 1593년 음력 1월 6일부터의 평양성 싸움(https://encykorea.aks.ac.kr/Article/E0060006)과 1월 27일의 벽제관 싸움(https://encykorea.aks.ac.kr/Article/E0022875). 사람들의 말과 진영의 생김새는 지어냈다.
// 지도는 source/bg/fronts.py. 위(북쪽)가 연합군 진영, 아래(남쪽)가 일본군 진영이고, 겹 담의 문이 서로 어긋난다. side 는 진영을 거치지 않고 지나는 샛길의 x. 길은 game.js 의 LINK 와 DETOUR
{
const R=RULES,{mk,put,jo,wear:W}=self.LANDS;
// 담 [y, 문 x]. fronts.py 의 LAY 와 같은 수다. ax, jx 는 장수가 서는 마당의 가운데
const LAY={pyjeon:{H:3200,al:[[400,1280],[730,440],[1050,1300],[1370,560]],jp:[[2180,440],[2490,1320],[2810,1240]],ax:900,jx:900,side:126,top:900,bot:900},
 byeokje:{H:3400,al:[[400,420],[730,1260],[1050,400],[1370,1140]],jp:[[2080,1240],[2380,400],[2690,1180],[3010,460]],ax:800,jx:800,side:1574,top:800,bot:800}};
R.band.pyjeon=[23,29];R.band.byeokje=[28,32];
Object.assign(SKY.area,{pyjeon:[9,2],byeokje:[8,0,[24,40,16,20,0]]});
// ---------- 병사 ----------
const P='@pyjeon',B='@byeokje',mdao={...W.m2,right:'m_dao',left:'l_shield'},mgun={...W.m3,right:'w_musket'},mbow={...W.m3,left:'l_bow',back:'b_quiver'};delete mdao.side;delete mgun.side;delete mbow.right;delete mbow.side;
mk('ffoot'+P,'al','조선 군졸',23,'spear',W.soldier,{hp_:.8});mk('fbow'+P,'al','조선 궁수',24,'bow',W.archer);mk('fspear'+P,'al','명나라 창병',25,'spear',W.m3);mk('fmonk'+P,'al','승군',26,'spear',W.monk);mk('fgun'+P,'al','명나라 조총병',27,'gun',mgun);mk('fshield'+P,'al','명나라 방패수',28,'shield',mdao);mk('foff'+P,'al','조선 군관',29,'sword',W.off);
mk('vfoot'+P,'jp','선봉대 졸병',23,'spear',W.light);mk('vspear'+P,'jp','선봉대 창병',25,'spear',W.yari);mk('vgun'+P,'jp','선봉대 조총병',27,'gun',W.gun);mk('vkat'+P,'jp','선봉대 무사',29,'sword',W.kat);
mk('ffoot'+B,'al','조선 군졸',28,'spear',W.soldier,{hp_:.8});mk('fspear'+B,'al','명나라 창병',28,'spear',W.m3);mk('fride'+B,'al','명나라 기병',29,'ride',{...W.m2,right:'w_spear',side:'s_m_dao'});mk('fhorse'+B,'al','명나라 기마 궁수',30,'horse',mbow);mk('fshield'+B,'al','명나라 방패수',31,'shield',mdao);mk('foff'+B,'al','명나라 군관',32,'sword',{...W.m2,right:'m_dao'});
mk('vfoot'+B,'jp','여석령 졸병',28,'spear',W.light);mk('vspear'+B,'jp','여석령 창병',29,'spear',W.yari);mk('vgun'+B,'jp','여석령 조총병',30,'gun',W.gun);mk('vkat'+B,'jp','여석령 무사',32,'sword',W.kat);
// 자리: 싸움터에서 멀어질수록 센 병사가 선다. at(담 번호, 이름, [문에서 옆으로, 담에서 아래로]...)
const lay=(key,f)=>{const L=LAY[key],S=[],s=(k,...q)=>S.push(...q.map(([x,y])=>[k+'@'+key,x,y]));f(L,s);R.spawn[key]=S};
lay('pyjeon',(L,s)=>{
 // 성벽 앞의 싸움터
 s('ffoot',[560,1470],[700,1480],[1010,1460],[1180,1500],[1340,1500]);s('fspear',[640,1540],[900,1530],[1240,1580]);s('fbow',[480,1520],[1080,1460],[1460,1470]);s('fmonk',[1420,1580],[1520,1590]);
 s('vfoot',[760,1700],[880,1710],[1060,1680],[1270,1720],[1400,1710]);s('vspear',[820,1740],[1330,1760]);s('vgun',[960,1740],[1160,1730],[1480,1720]);
 // 연합군: 화포, 군량과 말, 본진
 s('fshield',[500,1320],[620,1322]);s('fspear',[760,1220],[900,1180],[1020,1230]);s('fgun',[420,1230],[1150,1200],[1400,1220]);s('fbow',[1240,1130],[1360,1130]);
 s('fshield',[1240,990],[1360,990]);s('fmonk',[1100,900],[980,860],[720,900]);s('fgun',[860,930],[600,870]);s('foff',[440,820],[520,930]);
 s('foff',[400,680],[520,664],[760,640],[1060,640]);s('fshield',[620,560],[1180,600]);s('fgun',[1240,520]);
 // 일본군: 불탄 거리, 조총대, 본진
 s('vfoot',[700,1920],[940,1930],[1260,1920],[1420,1930],[560,2020],[1120,2030]);s('vspear',[820,2050],[1300,2020],[380,2040]);s('vgun',[470,2080],[960,2120]);
 s('vspear',[400,2250],[500,2250]);s('vgun',[700,2300],[860,2360],[1100,2270],[1270,2420]);s('vkat',[980,2320],[600,2370],[1380,2410]);
 s('vkat',[1270,2560],[1380,2570],[760,2720],[1060,2720]);s('vgun',[600,2680],[1200,2690]);s('vspear',[640,2620],[1180,2620])});
lay('byeokje',(L,s)=>{
 // 무논과 진창: 말이 달리지 못한다
 s('fride',[620,1500],[860,1460],[1060,1500],[360,1470]);s('fhorse',[1240,1470],[720,1580]);s('fspear',[980,1620],[1120,1540],[500,1560]);s('ffoot',[1300,1600],[230,1600]);
 s('vfoot',[620,1900],[760,1840],[900,1900],[1180,1850],[300,1860]);s('vspear',[700,1930],[1080,1930],[1300,1880]);s('vgun',[540,1950],[840,1970],[1220,1950]);
 // 연합군: 망객현의 선봉, 말터, 본진
 s('fshield',[1080,1320],[1200,1320]);s('fspear',[940,1220],[800,1200],[660,1230]);s('ffoot',[1260,1230],[560,1180]);s('fhorse',[460,1240],[1000,1140]);
 s('fshield',[340,1000],[460,1000]);s('fride',[600,900],[760,940],[960,870]);s('fhorse',[860,820],[1120,930]);s('foff',[1200,830],[1300,830]);
 s('foff',[1200,670],[1310,670],[640,640],[960,640]);s('fshield',[520,560],[1080,590]);s('fride',[460,520]);
 // 일본군: 여석령의 세 겹
 s('vspear',[1180,2140],[1300,2140]);s('vgun',[1040,2210],[880,2170],[700,2230],[520,2190]);s('vfoot',[940,2320],[600,2300]);s('vkat',[780,2250]);
 s('vspear',[340,2440],[460,2440]);s('vgun',[620,2510],[780,2470],[960,2540],[1100,2490]);s('vkat',[700,2580],[1040,2600]);
 s('vkat',[1120,2760],[1240,2760],[640,2920],[960,2920]);s('vgun',[500,2880],[1100,2880]);s('vspear',[540,2780],[1060,2820])});
for(const[k,L]of Object.entries(LAY)){const[ay]=L.al[0],by=L.jp.at(-2)[0],x=L.side;
 R.castle[k]={boss:null,yard:[L.jx-310,by+130,L.jx+310,by+275],at:[L.jx,by+190],al:{boss:null,yard:[L.ax-310,ay+130,L.ax+310,ay+275],at:[L.ax,ay+195]}};
 R.herbs[k]=[[x+30,700],[x-20,1240],[x+20,2150],[x-20,2760],[L.top+150,300],[L.bot-160,L.H-120]]}
// ---------- 사람 ----------
put('pyjeon',[
 {side:'al',id:'pj_inn',n:'밥을 나르는 아낙',x:1000,y:262,rest:5,wear:{hair:'hair_bun',top:'jeo_white',bottom:'chima_navy',shoes:'straw'},say:'명나라 군사 밥까지 지으려니 우리 먹을 것이 없어요. 그래도 성을 찾아 준다면 굶을 수 있어요. 불 옆에 앉으세요.',sell:['stew','roast','dried','tea']},
 {side:'al',id:'pj_doc',n:'의원',x:760,y:226,wear:jo('robe_blue',{hat:'gat',shoes:'boots'}),say:'언 상처는 아프지 않다고들 하오. 녹으면 그때 소리를 지르오.',sell:['tea','herb'],svc:['cure']},
 {side:'al',id:'pj_off',n:'명나라 진영의 군관',x:930,y:170,wear:{...W.m2,side:'s_m_dao'},say:'목책 네 겹을 지나면 성벽이다. 문은 겹마다 어긋나 있다. 칠성문은 탔고 그 동쪽은 화포에 무너졌다. 공력이 23이면 앞에 설 수 있다. 싸우지 않고 남쪽으로 갈 사람은 보통강 옆 샛길로 가라.'},
 {side:'al',id:'pj_monk',n:'승군의 노승',x:1080,y:200,wear:{hair:'hair_h',top:'robe_blue',shoes:'straw'},say:'산 것을 죽이지 말라고 가르치던 입으로 나가 싸우라 했소. 그 말의 값은 내가 치를 것이오.'},
 {side:'jp',id:'pj_jinn',n:'진중 밥 짓는 병사',x:810,y:3040,rest:5,wear:W.light,say:'쌀 창고가 탔어요. 오늘은 죽이고 내일은 물이에요. 식기 전에 드세요. 여기서는 금방 얼어요.',sell:['onigiri','dried','stew','tea']},
 {side:'jp',id:'pj_jdoc',n:'군의',x:1040,y:3030,wear:W.med,say:'손가락이 총신에 붙어 떨어지지 않는 사람이 많소. 억지로 떼지 말고 데려오시오.',sell:['tea','herb'],svc:['cure']},
 {side:'jp',id:'pj_joff',n:'선봉대 무사',x:960,y:2960,wear:W.kat,say:'성벽은 두 군데가 뚫렸다. 그 안쪽에 흙을 파고 들어가 총구멍만 내놓았다. 공력이 23은 되어야 나간다. 남쪽 길은 자비령이다. 물러갈 때 쓸 길이라고 다들 알지만 아무도 말하지 않는다.'}]);
put('byeokje',[
 {side:'al',id:'bk_inn',n:'역관의 찬모',x:900,y:262,rest:5,wear:{hair:'hair_bun',top:'jeo_yellow',bottom:'chima_navy',shoes:'straw'},say:'사신이 묵던 집이에요. 그때는 상을 백 번도 더 차렸는데, 지금은 솥 하나로 끓여요. 드시고 가세요.',sell:['stew','roast','dried','tea']},
 {side:'al',id:'bk_doc',n:'의원',x:1010,y:240,wear:jo('robe_blue',{hat:'gat',shoes:'boots'}),say:'어젯밤에는 말이 우는 소리에 잠을 못 잤소. 말은 고칠 줄을 모르오.',sell:['tea','herb'],svc:['cure']},
 {side:'al',id:'bk_off',n:'명나라 선봉의 군관',x:690,y:190,wear:{...W.m2,side:'s_m_dao'},say:'평양에서 이겼으니 도성도 금방이라고 했다. 화포가 오기 전에 말만 먼저 왔다. 앞의 논은 얼음이 풀려 말이 빠진다. 공력이 28은 되어야 나간다. 도성으로 갈 사람은 동쪽 산자락 샛길로 가라.'},
 {side:'al',id:'bk_boy',n:'말을 돌보는 병사',x:980,y:170,wear:W.m3,say:'나간 말이 백이면 돌아온 말이 서른입니다. 안장만 돌아온 것은 세지 않았습니다.'},
 {side:'jp',id:'bk_jinn',n:'진중 밥 짓는 병사',x:700,y:3240,rest:5,wear:W.light,say:'새벽에 도성에서 나올 때 주먹밥을 두 개씩 나눠 줬어요. 하나는 지금 먹고 하나는 돌아와서 먹으래요.',sell:['onigiri','dried','stew','tea']},
 {side:'jp',id:'bk_jdoc',n:'군의',x:930,y:3230,wear:W.med,say:'진흙이 들어간 상처는 물로 먼저 씻으시오. 약은 그다음이오.',sell:['tea','herb'],svc:['cure']},
 {side:'jp',id:'bk_joff',n:'고개를 맡은 무사',x:860,y:3170,wear:W.kat,say:'고개 셋에 나누어 숨었다. 저들은 말을 타고 온다. 논으로 끌어들이면 말은 짐이 된다. 공력이 28은 되어야 고개 앞에 선다. 북쪽으로 지나갈 사람은 동쪽 산자락 샛길을 타라.'}]);
// ---------- 다른 곳의 안내 ----------
const f=id=>R.folk.find(q=>q.id===id),T=TOWNS.town;
f('hy_west').say='이 길 끝이 벽제관이다. 거기서 명나라 군사와 왜군이 맞섰다. 싸울 생각이 없으면 산자락 샛길로 지나가라. 그 너머가 임진강, 자비령, 평양, 의주다.';
f('py_ming').say='대포로 문을 열었다. 이겼다고들 하지만, 데려온 사람을 다 데리고 돌아가지는 못한다. 그날의 싸움터는 안주 들 남쪽 갈림길에서 동쪽으로 가면 나온다.';
f('py_north').say+=' 안주 들 남쪽에서 길이 둘로 갈린다. 동쪽 길은 싸움터로 간다.';
f('ys_off').say='북쪽 길 끝이 도성의 남문이다. 저 옷차림으로 들어가면 파수병이 달려든다. 동쪽 길은 철령이다. 서쪽 길은 벽제관이고, 거기서 명나라 기병과 맞서고 있다. 남쪽은 우리가 올라온 남한강 길이다.';
T.pyongyang.kill.push(['vfoot'+P,5,'안주 남쪽 갈림길의 평양성 싸움터'],['vgun'+P,3,'평양성 싸움터의 불탄 거리'],['vkat'+P,2,'평양성 싸움터 깊은 곳']);
T.uiju.kill.push(['vspear'+P,3,'안주를 지나 평양성 싸움터']);
T.hanyang.kill.push(['vfoot'+B,5,'서쪽 길 벽제관'],['vgun'+B,3,'벽제관 남쪽 여석령'],['vkat'+B,2,'벽제관 남쪽 여석령']);
Object.assign(self.SIDES.wake,{pyjeon:['pyjeon',900,3080],byeokje:['byeokje',800,3290],jabi:['pyjeon',900,3080],imjin:['byeokje',800,3290]});
// ---------- 장수 네 사람(동민이 정함) ----------
// 옷이 gear.json 에 모두 들어오면 lords.js 가 세운다. 30레벨쯤의 약한 보스라 기술은 두 가지씩이다
const WEAR={
 gimeungseo:{hair:'hair_knot',hat:'k_helm_kim',top:'k_robe_kim',armor:'k_ar_kim',sash:'k_sash_kim',shoes:'boots',back:'k_scarf_kim',right:'k_sword_kim',brow:'brow_shin'},
 matsura:{hair:'j_hair_mage',hat:'j_helm_matsu',top:'j_hita_matsu',bottom:'j_bag_matsu',armor:'j_ar_matsu',shoes:'j_sune_matsu',back:'j_jin_matsu',right:'j_gun_matsu',beard:'beard_matsu'},
 sadaesu:{hair:'hair_knot',hat:'m_helm_sa',top:'m_robe_sa',armor:'m_ar_sa',sash:'m_belt_sa',shoes:'boots',back:'m_rocket_sa',right:'m_spear_sa',beard:'beard_sa'},
 awaya:{hair:'j_hair_mage',hat:'j_helm_awa',top:'j_hita_awa',bottom:'j_bag_awa',armor:'j_ar_awa',shoes:'j_sune_awa',back:'j_jin_awa',right:'j_nodachi_awa'}};
Object.assign(R.goods,{
 ch_rope:{n:'성벽에 걸었던 밧줄',p:320,fx:{hp:.04,dodge:.02},say:'생명력 +4%, 저절로 피할 확률 +2%',old:'손이 미끄러지지 않게 재를 발랐다. 매듭 하나마다 매달렸던 사람이 있다.'},
 ch_bolt:{n:'불탄 문의 빗장쇠',p:760,fx:{dmg:.07,hp:.05},say:'모든 피해 +7%, 생명력 +5%',old:'안에서 잠근 쇠가 안쪽으로 휘었다. 밀고 들어온 힘이 그만큼이었다.'},
 ch_shot:{n:'납 총알 주머니',p:320,fx:{crit:.06,dmg:.02},say:'급소 확률 +6%, 모든 피해 +2%',old:'냄비와 부처를 녹여 만들었다고 한다. 낱알마다 색이 조금씩 다르다.'},
 ch_log:{n:'뱃길을 적은 장부',p:760,fx:{ki:.3,dodge:.05},say:'기력이 차는 속도 +30%, 저절로 피할 확률 +5%',old:'섬과 여울과 바람이 적혀 있다. 돌아가는 길을 적은 쪽만 자주 펼친 자국이 있다.'},
 ch_hoof:{n:'진흙 묻은 편자',p:340,fx:{dodge:.04,ki:.12},say:'저절로 피할 확률 +4%, 기력이 차는 속도 +12%',old:'논바닥에서 발에 걸렸다. 말은 거기 없었다.'},
 ch_pennon:{n:'선봉 깃발 조각',p:800,fx:{dmg:.08,ki:.15},say:'모든 피해 +8%, 기력이 차는 속도 +15%',old:'맨 앞에 섰던 깃발이라 구멍이 가장 많다.'},
 ch_sandal:{n:'젖은 짚신 한 짝',p:340,fx:{dodge:.06},say:'저절로 피할 확률 +6%',old:'새벽 고개에 숨어 기다리는 동안 다 젖었다. 다른 한 짝은 논에 있다.'},
 ch_chip:{n:'이 빠진 칼끝',p:800,fx:{crit:.06,dmg:.05},say:'급소 확률 +6%, 모든 피해 +5%',old:'갑옷 이음새에 박혀 부러졌다. 빼내지 않고 싸움을 마쳤다고 한다.'}});
const WHO={
 // 조선의 중견 장수. 함구문 쪽에서 명나라 군사와 함께 성을 쳤고, 싸움 뒤 평안도방어사가 되었다(https://encykorea.aks.ac.kr/Article/E0008631)
 gimeungseo:{at:'pyjeon',home:'평양성 싸움터 북쪽 본진',lv:30,n:'김응서',side:'al',arm:['blade1','jo'],foe:{range:36,wind:.5,m:'swing',sp:92},rare:'ch_rope',epic:'ch_bolt',
  boss:{gap:3.8,tricks:['scale','dashcut'],adds:[[.65,['fmonk'+P,'fbow'+P]],[.3,['fspear'+P,'foff'+P,'fbow'+P]]],
  open:'이 성을 잃을 때 나는 강 건너에서 연기를 보았다. 오늘은 안에서 볼 것이다.',half:'사다리를 다시 세워라. 부러진 것은 묶어서 세워라.',out:'성문 앞까지는 왔다. 남은 몇 걸음은 다음 사람이 걸을 것이다.'}},
 // 히라도의 영주. 고니시의 제1군에 들어 평양까지 올라갔다(https://samurai-archives.com/wiki/Matsura_Shigenobu_(1549-1614))
 matsura:{at:'pyjeon',home:'평양성 싸움터 남쪽 본진',lv:30,n:'마쓰라 시게노부',side:'jp',arm:['gun','jp'],foe:{range:150,wind:.85,m:'shoot',gun:1,sp:78},rare:'ch_shot',epic:'ch_log',
  boss:{gap:3.9,tricks:['ranks','ports'],adds:[[.65,['vgun'+P,'vspear'+P]],[.3,['vkat'+P,'vgun'+P,'vspear'+P]]],
  open:'우리 섬은 바다가 지켜 주었다. 여기는 흙을 파야 겨우 지킨다.',half:'총신이 얼었다. 품에 넣어 녹여라. 다 녹을 때까지는 내가 막겠다.',out:'강이 얼었으니 걸어서 건널 수 있겠군. 바다도 그랬으면 좋았을 것을.'}},
 // 명나라 선봉장. 벽제관에서 먼저 왜군과 부딪쳤다
 sadaesu:{at:'byeokje',home:'벽제관 북쪽 본진',lv:33,n:'사대수',side:'al',arm:['spear','mi'],mount:'steed',foe:{range:120,hit:44,rush:350,wind:.58,m:'thrust',sp:116,rad:16,high:118},foot:{range:46,sp:90,rad:10},rare:'ch_hoof',epic:'ch_pennon',
  boss:{gap:3.7,tricks:['vanguard','bogged'],adds:[[.65,['fride'+B,'fspear'+B]],[.3,['fshield'+B,'fhorse'+B,'foff'+B]]],
  open:'앞에 몇이나 있는지 보고 오라 했다. 보았으니 돌아가야 하는데, 네가 길을 막았구나.',half:'말이 무릎까지 빠진다. 화포는 어디까지 왔느냐. ...아직이냐.',out:'본대에 전해라. 고개 너머에 적이 많다고. 내가 센 것보다 많다고.'}},
 // 고바야카와의 부하 장수. 벽제관에서 앞에 서서 싸웠다(https://en.wikipedia.org/wiki/Battle_of_Byeokjegwan)
 awaya:{at:'byeokje',home:'벽제관 남쪽 여석령',lv:33,n:'아와야 가게나오',side:'jp',arm:['blade2','jp'],foe:{range:48,wind:.6,m:'swing',sp:86},rare:'ch_sandal',epic:'ch_chip',
  boss:{gap:3.7,tricks:['halfmoon','columns'],adds:[[.65,['vspear'+B,'vgun'+B]],[.3,['vkat'+B,'vgun'+B,'vspear'+B]]],
  open:'주군은 고개에서 기다리라 하셨다. 오래 기다렸다. 이제 내려가겠다.',half:'왼쪽이 밀리면 오른쪽이 내려온다. 고개가 셋이라는 것을 잊었느냐.',out:'고개는 넘겨주어도 좋다. 도성 문은 아직 닫혀 있다.'}}};
// 큰 기술: 바닥에 자리가 먼저 보이고, 다 차오르면 맞는다
const tricks=G=>{const{P,zone,yard,solid,clamp,rnd}=G,low=m=>m.hp/R.mob[m.kind].hp<.5,line=(m,x,y,X,Y,o)=>zone({x,y,X,Y,from:m,...o});return{
 // 김응서: 사다리가 줄지어 걸린다. 한 칸 걸러 먼저 떨어지고, 비었던 칸이 다음에 덮인다
 scale(m){const n=low(m)?3:2,x=P.x,y=P.y;for(let r=0;r<n;r++)for(let i=-3;i<=3;i++)if((i+r&1)===0)line(m,x+i*58,y-120,x+i*58,y+110,{w:17,wait:.05+r*.8+Math.abs(i)*.05,dur:.95,mul:1.05});return{t:1.2+n*.7,cell:18}},
 // 김응서: 곧장 파고들어 베고, 지나친 자리에서 돌아서 가위표로 벤다
 dashcut(m){const a=Math.atan2(P.y-m.y,P.x-m.x),l=Math.min(240,Math.hypot(P.x-m.x,P.y-m.y)+50),T={t:2.3,sp:430,cell:15};let X=m.x,Y=m.y;for(let s=0;s<l;s+=6){const u=X+Math.cos(a)*6,v=Y+Math.sin(a)*6;if(solid(u,v))break;X=u;Y=v}
  line(m,m.x,m.y,X,Y,{w:17,dur:.8,quiet:1,mul:1.15,then(){T.run=[X,Y];for(const s of[-1,1]){const b=Math.atan2(P.y-Y,P.x-X)+s*.6,c=Math.cos(b)*110,d=Math.sin(b)*90;line(m,P.x-c,P.y-d,P.x+c,P.y+d,{w:15,wait:.15,dur:.8,mul:1.1})}}});return T},
 // 마쓰라: 조총대가 줄을 바꾸어 쏜다. 쏘고 난 줄이 비니 그리로 옮긴다
 ranks(m){const a=Math.atan2(P.y-m.y,P.x-m.x),nx=-Math.sin(a),ny=Math.cos(a),n=low(m)?4:3;for(let r=0;r<n;r++)for(let i=-3;i<=3;i++)if((i+r&1)===0){const x=m.x+nx*i*44,y=m.y+ny*i*38;line(m,x,y,x+Math.cos(a)*380,y+Math.sin(a)*310,{w:10,wait:.05+r*.7,dur:.95,gun:1})}return{t:1.1+n*.65,cell:18}},
 // 마쓰라: 토굴의 총구멍이 양옆에서 엇갈려 쏘고, 그 사이 뒤로 물러난다
 ports(m){const[x0,y0,x1,y1]=yard(),x=P.x<(x0+x1)/2?x1-50:x0+50,n=low(m)?6:4;for(let i=0;i<n;i++){const l=i%2,y=P.y+(i-(n-1)/2)*40;line(m,l?x0-20:x1+20,y,l?x1:x0,y+(l?46:-46),{w:12,wait:.1+i*.28,dur:.95,gun:1})}zone({x:P.x,y:P.y,r:42,wait:.5+n*.28,dur:.85,lead:1,rain:1,from:m});return{t:1+n*.28,run:[x,clamp(m.y,y0,y1)],sp:170}},
 // 사대수: 말을 달려 지나가며 찌르고, 지나온 길에 뒤따르는 화살이 떨어진다
 vanguard(m){const a=Math.atan2(P.y-m.y,P.x-m.x),l=Math.min(330,Math.hypot(P.x-m.x,P.y-m.y)+130),T={t:2.4,sp:440},ox=m.x,oy=m.y;let X=ox,Y=oy;for(let s=0;s<l;s+=6){const u=X+Math.cos(a)*6,v=Y+Math.sin(a)*6;if(solid(u,v))break;X=u;Y=v}
  line(m,ox,oy,X,Y,{w:21,dur:.95,quiet:1,mul:1.2,then(){T.run=[X,Y];const n=low(m)?5:4;for(let i=0;i<n;i++){const q=(i+.5)/n,s=i%2?1:-1;zone({x:ox+(X-ox)*q-Math.sin(a)*26*s,y:oy+(Y-oy)*q+Math.cos(a)*20*s,r:38,wait:.15+i*.16,dur:.85,rain:1,from:m})}}});return T},
 // 사대수: 발밑이 꺼진다. 진창이 먼저 셋, 그다음 도망갈 자리에 창이 든다
 bogged(m){const x=P.x,y=P.y,g=rnd(0,6.28),n=low(m)?5:4;zone({x,y,r:52,wait:.05,dur:1.05,from:m});for(let i=0;i<n;i++){const a=g+i/n*6.28;zone({x:x+Math.cos(a)*92,y:y+Math.sin(a)*68,r:40,wait:i%2?.7:.2,dur:1.05,from:m})}zone({x,y,r:42,wait:1.3,dur:.85,lead:1,mul:1.1,from:m});return{t:2,cell:15}},
 // 아와야: 큰 칼로 앞쪽 반달을 쓸고, 곧바로 뒤쪽 반달을 쓴다. 등 뒤로 돌았다가 다시 앞으로 온다
 halfmoon(m){const a=Math.atan2(P.y-m.y,P.x-m.x),f=(b,w)=>{for(let i=-3;i<=3;i++){const c=b+i*.44;line(m,m.x,m.y,m.x+Math.cos(c)*150,m.y+Math.sin(c)*120,{w:19,wait:w+(i+3)*.03,dur:.95,mul:1.2})}};f(a,.05);f(a+Math.PI,1.05);if(low(m))f(a,2);return{t:low(m)?3.2:2.3,cell:14}},
 // 아와야: 고개 셋에서 세 갈래로 내려온다. 가운데가 먼저, 양옆이 늦다
 columns(m){const x=P.x,y=P.y,k=low(m)?[0,.5,1,1.5]:[0,.55,1.1];k.forEach((w,i)=>{const a=[Math.PI/2,.6,Math.PI-.6,-Math.PI/2][i],c=Math.cos(a),s=Math.sin(a)*.8;for(const q of[-1,1])line(m,x+c*200-s*q*22,y+s*200+c*q*18,x-c*190-s*q*22,y-s*190+c*q*18,{w:15,wait:.05+w,dur:1,mul:1.05})});return{t:2.2,cell:18}}}};
self.FRONT={LAY,WEAR,WHO,tricks};
}
