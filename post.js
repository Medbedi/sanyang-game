"use strict";
// 역참(동민, 2026-12-27: "던전 맵이나 마을에서 먼 맵에 역참 둬서 마을로 가기쉽게"). 굴과 소굴, 그리고 자기 편 마을까지 두 맵 넘게 걸리거나 아주 넓은 맵에 말을 세워 두고, 자기 나라 편 마을로만 보내 준다.
// lords.js 와 war.js 다음, game.js 앞에 읽는다. 맵을 더하면 AT 에 자리 한 줄, TO 의 묶음에 이름을 넣는다. 말 그림은 game.js 가 POST.pets 로 세운다. 세계 지도의 길 찾기도 POST.to 를 쓴다.
self.POST=(()=>{
const R=RULES,wear=id=>R.folk.find(f=>f.id===id).wear;let A;
// 역졸이 서는 자리. al 조명, jp 일본 진영이 따로인 전쟁터는 둘, 나머지(all)는 같은 자리에 제 편 사람이 선다. 말은 오른쪽 44 에 선다
const AT={
 geumjeong:{all:[668,1068]},
 palgong:{all:[660,1344]},
 sanchae:{all:[656,1328]},
 pyegwang:{all:[1144,1188]},
 neungsil:{all:[788,1464]},
 mangru:{all:[784,1848]},
 juraku:{all:[864,1800]},
 glen:{all:[520,846]},
 songni:{all:[1156,1112]},
 goesan:{all:[1304,432]},
 nakdong:{all:[1232,708]},
 daegu:{all:[1380,584]},
 bukcheon:{all:[1184,988]},
 saejae:{all:[1232,612]},
 tangeum:{all:[1232,988]},
 neung:{all:[720,1640]},
 haejeong:{all:[860,1588]},
 gilju:{all:[520,1806]},
 hoeryong:{all:[1024,1692]},
 burak:{all:[868,1748]},
 feala:{all:[1184,2248]},
 imjin:{all:[1212,1020]},
 jabi:{all:[1104,440]},
 anju:{all:[304,1100]},
 pyjeon:{al:[1064,260],jp:[808,3104]},
 byeokje:{al:[880,200],jp:[764,3240]},
 dalcheon:{al:[900,136],jp:[1300,1784]},
 sunwae:{al:[240,864],jp:[3480,1404]},
 sawae:{al:[1124,3832],jp:[1376,924]},
 ulwae:{al:[860,3896],jp:[1008,1096]},
 haengju:{al:[3204,892],jp:[64,1268]},
};
// 갈 수 있는 마을. 가까운 곳부터
const TO=[
 ['glen songni goesan',{al:['town','hanyang'],jp:['yongsan','busan']}],
 ['saejae sanchae tangeum pyegwang dalcheon neung neungsil haengju',{al:['hanyang','town'],jp:['yongsan','busan']}],
 ['nakdong geumjeong daegu palgong bukcheon',{al:['jwasu','hanyang'],jp:['busan','yongsan']}],
 ['sunwae sawae ulwae',{al:['jwasu','hanyang'],jp:['busan','tsushima']}],
 ['imjin byeokje',{al:['hanyang','pyongyang'],jp:['yongsan','busan']}],
 ['jabi pyjeon anju',{al:['pyongyang','hanyang'],jp:['yongsan','busan']}],
 ['hamheung haejeong gilju',{al:['hanyang','uiju'],jp:['yongsan','busan']}],
 ['hoeryong burak feala',{al:['uiju','hanyang'],jp:['yongsan','busan']}],
 ['mangru',{al:['bukgyeong','sanhae'],jp:['yongsan','busan']}],
 ['juraku',{al:['jwasu','hanyang'],jp:['kyoto','osaka']}]];
// 명나라 사람에게는 요양도 보탠다
const to=(k,S)=>{const q=TO.find(q=>q[0].split(' ').includes(k));if(!q)return[];const L=q[1][SIDES.of(S)];return S.nation==='mi'&&!L.includes('yoyang')&&k!=='mangru'?[...L,'yoyang']:L};
const SAY={
 al:['돌아갈 사람을 기다리는 말이오. 요즘은 빈 안장으로 돌아가는 날이 더 많소.','파발이 끊긴 길이 많소. 그래도 고을까지는 아직 이어져 있소.','다친 사람부터 태우오. 걸을 수 있으면 조금 기다려 주시오.'],
 den:['안에서 나온 사람은 다들 말이 없소. 고을까지 조용히 모셔다 드리리다.','어두워지면 말들이 안쪽을 보고 귀를 세우오. 갈 거면 지금 가시오.'],
 jp:['진영까지 짐을 나르는 말입니다. 돌아가는 길은 등이 비어 있으니 타십시오.','이 말도 바다를 건너왔습니다. 돌아가는 길을 아는 것은 말뿐입니다.']};
const DEN='geumjeong palgong sanchae pyegwang neungsil mangru juraku feala'.split(' ');
let i=0;for(const[k,q]of Object.entries(AT))for(const s of['al','jp']){const p=q[s]||q.all;if(!p)continue;const L=s==='jp'?SAY.jp:DEN.includes(k)?SAY.den:SAY.al;
 R.folk.push({at:k,side:s,id:`post_${k}_${s}`,n:s==='jp'?'짐말 끄는 병사':'역졸',x:p[0],y:p[1],r:0,post:1,tab:'home',svc:['home'],wear:wear(s==='jp'?'ys_horse':k==='mangru'?'sh_horse':'uj_horse'),say:L[i++%L.length]})}
// 원래 있던 함흥 역참에서도 마을로 바로 간다
{const f=R.folk.find(f=>f.id==='hh_horse');f.svc=[...f.svc||[],'home'];f.post=1}
// 뱃사공(동민, 2026-12-27: "마부처럼 npc 하나 놓고 배탈건지 물어보는 애 하나 세워"). 부두 끝의 사공은 그대로 두고, 사람이 드나드는 큰길가에 한 사람씩 더 세운다
const HUB={busan:['bs_ferry',748,250,'쓰시마로도, 전라좌수영으로도 배가 나가오. 부두까지 안 가도 여기서 태워 드리오. 배를 타시겠소?'],
 jwasu:['jw_ferry',806,566,'부산진과 쓰시마로 가는 배가 있소. 부두 끝에 매 두었으니 말만 하시오. 배를 타시겠소?'],
 tsushima:['ts_ferry',846,966,'서쪽으로 가면 부산진, 동쪽으로 가면 나고야성이오. 배를 타시겠소?'],
 nagoya:['ng_ferry',812,1246,'쓰시마로 돌아가는 배도, 오사카로 올라가는 배도 있소. 배를 타시겠소?'],
 osaka:['os_ferry',476,262,'나고야로 가는 바닷배도, 교토로 올라가는 강배도 있소. 배를 타시겠소?'],
 kyoto:['ky_ferry',812,1010,'오사카까지 강을 따라 내려가는 배요. 배를 타시겠소?']};
for(const[k,[id,x,y,say]]of Object.entries(HUB)){const f=R.folk.find(f=>f.id===id);R.folk.push({at:k,id:id+'_hub',n:'뱃사공',x,y,r:0,ferry:1,hub:1,wear:f.wear,say});const g=(TOWNS.town[k].guide||[]).find(q=>q[2]===id);if(g)g[2]=id+'_hub'}
const el=(g,t)=>{const e=document.createElement(g);if(t!=null)e.textContent=t;return e};
const ro=w=>{const c=(w.charCodeAt(w.length-1)-44032)%28;return w+(c&&c!==8?'으로':'로')};
const svc={home:{n:'마을로 가기',draw(B,n){const t=self.__t,S=A.S,k=A.key,f=A.fare(),busy=SIEGE.on||WAR.on;
 B.append(el('p',n.say),el('p',busy?'싸움이 끝나야 말을 낼 수 있어요.':'우리 편 마을까지 말을 타고 바로 가요.'));if(f)B.append(el('p',`장사 짐이 있어 말삯 ${f}냥을 받아요. 짐이 없으면 그냥 태워 줘요.`));
 for(const d of to(k,S)){const b=el('button',`${ro(t.J.scenes[d].name)} 가기`);b.dataset.home=d;b.disabled=busy||S.coin<f;b.onclick=()=>{S.coin-=f;A.show(null);A.hop(TRIAL.spot(d,S))};B.append(b)}}}};
return{AT,TO,to,pets(k){const q=AT[k];if(!q)return null;const p=q[SIDES.of(A?.S)]||q.all;return p?[['horse',p[0]+44,p[1]-2,0]]:null},init(a){A=a;Object.assign(a.SVC,svc)}}})();
