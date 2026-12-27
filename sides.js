"use strict";
// 나라와 편. 왜성을 일본 구역(성 안)과 조명연합군 구역(남쪽 진영)으로 나눈다. kinai.js 다음, level.js 앞에 읽는다.
// RULES.mob 의 side: 'jp' 일본군, 'al' 조선군과 명군. 같은 편 병사는 공격하지도 맞지도 않는다. side 가 없는 적(짐승, 산적)은 모두의 적이다.
// 사람(RULES.folk)의 side 는 같은 편에게만 보인다. 움직이는 코드는 game.js 의 "두 편의 싸움".
{
const R=RULES,w=id=>R.folk.find(f=>f.id===id).wear,sol=w('jw_g2'),off=w('jw_gun'),m2=w('yy_g1'),m3=w('yy_s1'),foot={man:1,rad:9,call:1,late:75,side:'al'};
const hand=(q,x)=>{const o={...q,...x};for(const k in o)if(o[k]===undefined)delete o[k];return o};
for(const k of['wlight','wyari','wgun','wkat'])for(const i of['','2','3'])R.mob[k+i].side='jp';for(const k of['konishi','shimazu','kato'])R.mob[k].side='jp';
// ---------- 조선군과 명군 ----------
// 왜성의 병사 넷과 같은 세기로 맞추었다(레벨은 level.js 의 구간표를 따라 옮겨진다)
Object.assign(R.mob,{
 ulight:{n:'조선 군졸',lv:11,hp:130,atk:18,sp:74,sight:115,range:44,wind:.55,xp:105,coin:[8,20],m:'thrust',...foot,wear:hand(sol,{hat:'jeonrip',armor:undefined,top:'soldier'})},
 uspear:{n:'명나라 창병',lv:12,hp:175,atk:22,sp:78,sight:125,range:48,wind:.55,xp:128,coin:[14,30],m:'thrust',...foot,wear:m3},
 ubow:{n:'조선 궁수',lv:13,hp:125,atk:23,sp:66,sight:170,range:155,wind:.7,xp:138,coin:[16,34],m:'shoot',...foot,wear:hand(sol,{hat:'jeonrip',right:undefined,left:'l_bow',back:'b_quiver'})},
 ugun:{n:'명나라 조총병',lv:13,hp:135,atk:27,sp:60,sight:165,range:145,wind:.95,xp:138,coin:[16,34],m:'shoot',gun:1,...foot,wear:hand(m3,{right:'w_musket',side:undefined})},
 ushield:{n:'명나라 방패수',lv:14,hp:250,atk:24,sp:74,sight:120,range:32,wind:.5,xp:165,coin:[22,44],m:'swing',...foot,wear:hand(m2,{right:'m_dao',left:'l_shield',side:undefined})},
 usword:{n:'조선 갑사',lv:14,hp:215,atk:27,sp:86,sight:125,range:32,wind:.45,xp:165,coin:[22,44],m:'swing',...foot,wear:off}});
const AL=['ulight','uspear','ubow','ugun','ushield','usword'];
for(const[i,lv,q]of[[2,2,1.18],[3,4,1.38]])for(const k of AL){const o=R.mob[k];R.mob[k+i]={...o,lv:o.lv+lv,hp:Math.round(o.hp*q),atk:Math.round(o.atk*q),xp:Math.round(o.xp*q*q),coin:o.coin.map(c=>Math.round(c*q))}}
// ---------- 세 진영 ----------
// cx 는 가운뎃길, s 는 문이 비켜 선 쪽. 지도를 그린 siegecamp.py 의 gates() 와 같은 수다. 담은 y 2330, 2660, 3000, 3330 이고 뒤 담은 3720
const gates=(cx,s)=>{const f=x=>s>0?x:1500-x;return[cx,f(1200),f(330),f(Math.min(1180,f(cx)+580)),cx+s*115]};
const lay=(cx,s,i)=>{const[g0,g1,g2,g3,hx]=gates(cx,s),a=k=>k+i,at=(k,...L)=>L.map(([x,y])=>[a(k),x,y]);return[
 // 싸움터: 두 편의 척후가 마주 선다
 ...at('wlight',[cx-88,1950],[cx+84,1945]),...at('wyari',[cx+30,1965]),...at('wgun',[cx-50,1930]),
 ...at('ulight',[cx-130,2050],[cx+140,2055],[cx-260,2200],[cx+270,2205]),...at('uspear',[cx+20,2075]),...at('ubow',[cx-60,2095],[cx+120,2220]),
 // 첫째 겹, 막사
 ...at('uspear',[g0-34,2380],[g0+34,2385],[cx+s*330,2510],[cx+s*560,2600]),...at('ulight',[cx-s*200,2500],[cx+s*180,2440],[cx+s*470,2440]),...at('ubow',[g0+s*160,2492],[g1-s*150,2494],[cx-s*300,2490]),...at('ugun',[g1-s*70,2610],[g1+s*80,2600]),
 // 둘째 겹, 포진
 ...at('ushield',[g1-40,2712],[g1+40,2716]),...at('ugun',[g1-s*220,2800],[g1-s*420,2890],[(g1+g2)/2,2790],[g2+s*230,2900],[g2-s*90,2846]),...at('uspear',[g1-s*320,2850],[g2+s*330,2840],[g1+s*110,2900]),...at('ubow',[(g1+g2)/2+s*90,2900],[g2+s*110,2780]),
 // 셋째 겹, 군량과 마구간
 ...at('ushield',[g2-40,3052],[g2+40,3056],[(g2+g3)/2,3180]),...at('uspear',[g2+s*170,3110],[g2+s*320,3194],[g3-s*160,3150]),...at('ugun',[g2-s*130,3170],[g3-s*300,3162],[g3+s*110,3200]),...at('usword',[g2+s*250,3180],[g3-s*70,3270],[g3+s*70,3275]),
 // 넷째 겹, 본진
 ...at('ushield',[g3-44,3384],[g3+44,3388],[hx-170,3590]),...at('usword',[hx-s*230,3560],[hx+s*240,3565],[hx,3620],[hx+s*170,3480]),...at('ugun',[hx+s*350,3560],[hx-s*350,3590]),...at('ubow',[hx+s*130,3610])]};
const NEW={sawae:[1000,-1,2],ulwae:[800,1,3]};
for(const[k,[cx,s,i]]of Object.entries(NEW)){R.spawn[k].push(...lay(cx,s,i));const hx=cx+s*115;
 // 연합군 장수의 자리. boss 를 정하고 spawn 에 [장수, 서는 자리] 를 넣으면 일본 캐릭터와 싸운다
 R.castle[k].al={boss:null,yard:[hx-380,3470,hx+380,3640],at:[hx,3540]};
 R.herbs[k].push([cx-300,3910],[cx+430,3880],[cx+300,2190])}
// 순천은 옆으로 누웠다(ewcamp.py). 동쪽이 싸움터, 서쪽 끝이 뒷길. 울짱의 x 1880, 1540, 1200, 860 / 문의 y 1080, 330, 1180, 360 / 뒤 울짱 360
{const k='sunwae',at=(a,...L)=>L.map(([x,y])=>[a,x,y]);R.spawn[k].push(
 ...at('wlight',[2090,900],[2090,1074]),...at('wyari',[2080,980]),...at('wgun',[2074,1114]),...at('ulight',[1960,900],[1950,1150],[1962,594],[1960,1300]),...at('uspear',[1970,1010]),...at('ubow',[1940,1060],[1960,760]),
 ...at('uspear',[1770,1050],[1770,1130],[1740,800],[1700,540]),...at('ulight',[1730,940],[1706,1206],[1760,680]),...at('ubow',[1700,860],[1650,460],[1682,1350]),...at('ugun',[1650,290],[1650,390]),
 ...at('ushield',[1510,300],[1510,380]),...at('ugun',[1420,520],[1390,700],[1400,860],[1390,1010],[1420,1250]),...at('uspear',[1440,620],[1300,920],[1360,1100]),...at('ubow',[1330,780],[1300,1260]),
 ...at('ushield',[1070,1130],[1070,1210],[1060,820]),...at('uspear',[1070,980],[1086,1306],[1040,640]),...at('ugun',[1060,900],[1050,740],[1070,560]),...at('usword',[1040,480],[980,330],[980,410]),
 ...at('ushield',[800,320],[800,430],[720,640]),...at('usword',[650,620],[560,700],[620,860],[760,740]),...at('ugun',[520,860],[740,850]),...at('ubow',[480,740]));
 R.castle[k].al={boss:null,yard:[450,600,780,890],at:[610,740]};R.herbs[k].push([322,1438],[90,150],[1990,1440])}
// ---------- 사람 ----------
const put=(id,x,y,o={})=>Object.assign(R.folk.find(f=>f.id===id),{x,y,side:'al',...o});
for(const[p,[cx]]of[['sc',NEW.sawae],['us',NEW.ulwae]]){put(p+'_inn',cx+60,3832);put(p+'_off',cx-70,3785);put(p+'_g1',cx+74,2370);put(p+'_doc',cx-84,3875)}
put('sn_inn',240,800);put('sn_off',170,690);put('sn_g1',1800,990);put('sn_doc',150,880);
const J={hair:'hair_h',hat:'j_jingasa',top:'j_yukata',bottom:'j_hak_navy',shoes:'j_zori'},has=id=>R.folk.some(f=>f.id===id),jin=has('ts_g1')?w('ts_g1'):J,med=w('ng_med'),man=w('ng_g2');
const jp=(at,p,[ix,iy],[dx,dy],[bx,by],[gx,gy],t)=>R.folk.push(
 {at,side:'jp',id:p+'_jinn',n:'진중 밥 짓는 병사',x:ix,y:iy,r:0,rest:5,wear:man,say:t[0],sell:['onigiri','dried','stew','tea']},
 {at,side:'jp',id:p+'_jdoc',n:'군의',x:dx,y:dy,r:0,wear:med,say:t[1],sell:['tea','herb'],svc:['cure']},
 {at,side:'jp',id:p+'_jboat',n:'배를 지키는 사공',x:bx,y:by,r:0,wear:man,say:t[2],svc:['tobusan']},
 {at,side:'jp',id:p+'_joff',n:'성문을 맡은 무사',x:gx,y:gy,r:0,wear:w('ts_g2'),say:t[3]});
jp('sunwae','sn',[3480,1270],[3560,1290],[4130,1200],[3400,1240],['쌀에 돌이 반이에요. 그래도 끓이면 배는 속아요. 드시고 나가세요.','다리를 자르자고 하면 다들 고향 이야기를 꺼내오. 그 이야기를 끝까지 듣고 나서 자르오.','부산까지 밤에만 노를 젓소. 바다에는 조선 수군의 배가 있소.','성 밖에는 조선군과 명군의 진영이 있다. 흙둑을 넘으면 싸움터고, 목책 네 겹 너머가 그들의 본진이다. 문은 겹마다 어긋나 있다. 돌아갈 배를 지키려면 나가서 막는 수밖에 없다.']);
jp('sawae','sc',[1060,925],[1000,950],[1230,945],[900,925],['불은 작게 피워요. 연기가 보이면 저쪽에서 화포를 쏘거든요.','터진 화약에 덴 사람은 저쪽에도 많다고 들었소. 덴 자리는 어느 나라 사람이나 같소.','부산으로 가는 배요. 타겠다는 사람은 많은데 돌아오겠다는 사람은 없소.','저들의 화약이 터진 날 우리는 성문을 열고 나갔다. 다시 모여 목책을 세웠더군. 공력이 63은 되어야 그 앞에 설 수 있다.']);
jp('ulwae','us',[1010,1240],[950,1260],[1060,1290],[1160,1280],['종이를 삶고 흙벽을 긁어 끓였어요. 오늘은 쌀이 조금 들어왔어요. 천천히 드세요.','굶은 사람에게 밥을 한꺼번에 먹이면 죽소. 그걸 이 성에서 배웠소.','강이 얼기 전에 부산으로 내려가오. 자리가 하나 비었소. 어제까지는 비지 않았던 자리요.','물길을 끊긴 채 겨울을 났다. 저 목책 너머에 물도 쌀도 있다. 공력이 66이 안 되면 성 안에 있어라.']);
// 일본 캐릭터는 부산에서 배와 말로 성 안에 닿는다. 쓰러져도 성 안에서 깨어난다
R.travel.sunwae.at=[110,770];R.travel.sawae.at=[1000,3900];R.travel.ulwae.at=[800,3900];
const say='같은 편의 성 안에 닿아요. 성 밖에 조명연합군의 진영이 있어요. ';
R.travel.sunwae.jp={at:[3960,1210],from:['busan'],say:say+'공력이 60은 되어야 버텨요.'};
R.travel.sawae.jp={at:[1100,950],from:['busan'],say:say+'공력이 63은 되어야 버텨요.'};
R.travel.ulwae.jp={at:[1080,1310],from:['busan'],say:say+'공력이 66은 되어야 버텨요.'};
let A=null;const el=(t,s)=>{const e=document.createElement(t);if(s!=null)e.textContent=s;return e};
const svc={tobusan:{n:'부산진으로',draw(B){B.append(el('p','밤새 노를 저어 부산진으로 가요.'));const b=el('button','배에 오르기');b.className='ask';b.dataset.busan=1;b.onclick=()=>{A.show(null);A.hop(['busan',...R.sail.busan.at])};B.append(b)}}};
self.SIDES={of:S=>S?.nation==='jp'?'jp':'al',wake:{sunwae:['sunwae',3540,1220],sawae:['sawae',1060,955],ulwae:['ulwae',1010,1290]},init(a){A=a;Object.assign(a.SVC,svc)}};
}
