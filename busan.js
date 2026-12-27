"use strict";
// 일본군이 차지한 부산진. 자리와 시설은 rules.js, towns.js 의 것을 그대로 쓰고, 여기서는 사람의 말과 차림, 파수병만 바꾼다.
// guard: 파수병이 달려들 때 되는 상대(RULES.mob). 움직이는 규칙은 game.js 의 "점령된 고을".
{
const who=id=>RULES.folk.find(f=>f.id===id),w=id=>who(id).wear,m=(top,x={})=>({hair:'hair_knot',top,bottom:'baji',shoes:'straw',...x}),f=(top,bottom,x={})=>({hair:'hair_bun',top,bottom,shoes:'straw',...x});
const cap=w('ng_gen'),yari=w('ts_g1'),light=w('ng_g2'),kat=w('ts_g2'),gun=w('ng_range'),town=TOWNS.town.busan;
RULES.held={
 // 이 이름으로 시작하는 장비를 걸치면 적으로 본다: 조선과 명나라의 갑옷, 투구
 foe:/^(ar_|helm_|k_\d_(helm|hat|top|arm|vest)|k_2_top|m_a\d_(helm|hat|top|arm))/,
 see:150,warn:8,lose:3,call:3};
Object.assign(RULES.mob,{
 ashi:{n:'일본군 창병',lv:10,hp:150,atk:17,sp:112,sight:0,range:48,wind:.6,call:1,xp:70,rad:9,coin:[6,18],man:1,m:'thrust',late:9999,wear:yari},
 ashigun:{n:'일본군 조총병',lv:11,hp:120,atk:22,sp:84,sight:0,range:140,wind:1,call:1,xp:78,rad:9,coin:[8,20],man:1,m:'shoot',gun:1,late:9999,wear:gun}});
town.held=1;
const set=(id,o)=>Object.assign(who(id),o);
set('bs_gate',{n:'남문 파수병',wear:yari,guard:'ashi',r:0,say:'멈춰라. 짐은 풀어 보이고, 고개는 숙이고 지나가라.'});
set('bs_cop',{n:'동헌 파수병',wear:kat,guard:'ashi',r:0,say:'이곳은 이제 우리 진영이다. 볼일이 끝나면 바로 나가라.'});
set('bs_navy',{n:'일본 뱃사람',wear:{hair:'j_hair_mage',top:'j_hita_blue',bottom:'j_bag_blue',sash:'j_obi',shoes:'j_zori'},say:'나고야에서 쌀을 싣고 와서 부상병을 싣고 돌아간다. 돌아가는 배가 더 무겁다.'});
set('bs_off',{n:'마당 쓰는 늙은이',wear:m('jeo_black',{hat:'band',right:'w_club'}),say:'목소리를 낮추게. 예전에는 이 마당에서 군졸들을 가르쳤네. 저들이 한눈팔 때만 봐주겠네.'});
set('bs_s1',{n:'화살 줍는 젊은이',wear:m('jeo_white',{hair:'hair_h'}),say:'저들이 쏜 화살을 주워다 줍니다. 제가 쏘던 과녁이에요. 손이 자꾸 활을 찾습니다.'});
set('bs_office',{n:'붙들린 아전',say:'저들이 장부를 볼 줄 몰라 나를 살려 두었소. 방에 붙은 일은 내가 몰래 끼워 넣은 것이오. 고을 사람들 일이오.'});
set('bs_smith',{say:'창날을 벼리라면 벼려야지. 누가 쥘 창인지는 묻지 않소. 묻지 않아야 식구가 사오.',sell:['iron','w_club','w_dagger','w_sword','w_spear','l_bow']});
set('bs_sew',{say:'찢어진 깃발을 기우라고 가져와요. 기우면서 울면 매를 맞아요. 무엇이 필요하세요, 얼른 말하세요.'});
set('bs_doc',{say:'약은 저들이 먼저 가져가오. 숨겨 둔 것이 조금 있소. 약초가 있으면 무엇이든 사겠소.'});
set('bs_store',{n:'창고지기',say:'곡식은 다 저들 배로 가오. 당신 짐은 바닥 밑에 따로 두겠소. 한양 창고와는 아직 몰래 줄이 닿소.'});
set('bs_trade',{say:'배가 들어오니 후추와 은은 싸오. 사는 사람은 저들이고 굶는 사람은 우리요. 그래도 장사를 놓으면 내일이 없소.'});
set('bs_wae',{n:'왜관 통사',say:'말을 옮긴다고 양쪽에서 침을 뱉소. 저들 갑옷을 찾는 거라면 있소. 입으면 파수병이 눈여겨보지 않을 거요.',sell:['w_musket','m_dao','j_a3_hat','j_a3_arm','j_a_kote','j_a_pants','j_sune']});
set('bs_porter',{say:'새벽부터 돌을 날랐어요. 산 위에 성을 새로 쌓는답니다. 쓰러진 사람은 그 자리에 두고 가요.'});
set('bs_wander',{say:'성 안에서는 듣기만 하고 말은 하지 마시오. 바깥 소문이라면 조금 들려 드리리다.'});
set('bs_grand',{say:'이 우물에서 물 긷던 집이 열두 집이었어. 이제 두레박 소리가 나면 내가 놀라.'});
set('bs_fish',{say:'잡은 것 절반은 저들 몫이에요. 남은 것도 눈치 보면서 팔아요. 얼른 고르세요.'});
set('bs_inn',{say:'저쪽 자리는 비워 두세요. 술 취한 병사가 앉는 자리예요. 방은 뒤쪽이 조용해요.'});
set('bs_med',{say:'산에 오르는 것도 허락을 받아야 해요. 뿌리 몇 개 캐자고 목숨을 걸어요.'});
set('bs_old',{say:'저 바다가 배로 까맣게 덮이던 아침을 봤네. 셀 수가 없어서, 세다가 그만두었어.'});
set('bs_kid',{say:'갑옷 입은 사람이 오면 엄마가 숨으랬어요. 어느 쪽 갑옷이든요.'});
set('bs_wife',{say:'남편은 저 배에 실려 갔어요. 쓰시마 너머 어디라는데, 아무도 이름을 몰라요.'});
set('bs_horse',{say:'좋은 말은 다 빼앗기고 늙은 것만 남았소. 그래도 고을은 벗어날 수 있소. 어디로 가시오? 걸어가려면 북쪽 길로 나가면 낙동강이오.'});
set('bs_ferry',{say:'허락받은 배요. 쓰시마도 가고, 밤이면 좌수영 쪽으로도 가오. 뒤엣말은 못 들은 걸로 하시오.'});
who('hy_iron').sell.push(...Object.keys(RULES.price).filter(i=>i.startsWith('m_a')&&!who('hy_iron').sell.includes(i)));   // 명나라 갑옷은 왜관 대신 한양 철물전에서 판다
who('nd_inn').say='북쪽으로 가면 대구, 남쪽으로 가면 부산진이에요. 부산진은 일본군이 차지했어요. 조선 갑옷을 입고 갔다가 실려 온 사람이 한둘이 아니에요.';
const g=(id,n,x,y,wear,guard,say,r=0)=>({at:'busan',id,n,x,y,r,wear,guard,say});
RULES.folk.push(
 g('bs_w2','남문 파수병',756,880,yari,'ashi','해가 지면 문을 닫는다. 밖에 남은 자는 책임지지 않는다.'),
 g('bs_w3','객사 파수병',650,466,gun,'ashigun','장군께서 쉬고 계신다. 가까이 오지 마라.'),
 g('bs_w4','객사 파수병',750,466,kat,'ashi','돌아가라. 여기는 너희가 들어올 곳이 아니다.'),
 g('bs_w5','순찰하는 병사',900,986,light,'ashi','고향을 떠난 지 오래다. 이 겨울이 끝나기는 하는가.',70),
 g('bs_w6','부두 파수병',1200,1186,gun,'ashigun','내리는 짐과 사람은 모두 살핀다. 갑옷이나 병장기는 숨겨도 소용없다.'),
 {at:'busan',id:'bs_ref1',n:'집을 잃은 아낙',x:214,y:1016,r:0,wear:f('jeo_white','chima_navy'),say:'불탄 집터예요. 재라도 우리 집이라서 떠나지를 못하겠어요.'},
 {at:'busan',id:'bs_ref2',n:'피란민 노인',x:300,y:1016,r:12,wear:m('jeo_white',{hair:'hair_h',back:'j_mino'}),say:'북쪽으로 가려면 다리가 성해야지. 나는 여기서 봄까지만 버텨 보려네.'},
 {at:'busan',id:'bs_ref3',n:'말이 없는 아이',x:270,y:1062,r:0,wear:m('jeo_yellow',{hair:'hair_braid'}),say:'...'});
for(const[t,s]of[[RULES.travel,'일본군이 차지한 포구예요. 조선 갑옷을 입고 들어가면 위험해요.'],[RULES.sail,'일본군이 차지한 포구예요. 조선 갑옷은 벗고 내리세요.']])t.busan.say=s;
for(const q of town.guide){if(q[2]==='bs_office')q[1]='의뢰, 평판. 아전이 몰래 일을 맡겨요';if(q[2]==='bs_wae')q[1]='조총, 일본 갑옷';if(q[2]==='bs_off')q[1]='늙은 무인에게 숙련과 비기 배우기'}
}
