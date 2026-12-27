// 세 나라 병사 복식(명, 조선, 왜의 지휘관, 중무장, 경무장): 방어, 값, 파는 곳, 누가 입는지
{
const D={m_a1_helm:9,m_a1_arm:28,m_a2_helm:5,m_a2_arm:16,m_a3_hat:2,m_a3_arm:9,k_1_helm:9,k_1_arm:27,k_2_helm:5,k_2_arm:15,k_3_hat:2,k_3_vest:6,j_a1_helm:9,j_a1_arm:28,j_a2_helm:5,j_a2_arm:17,j_a3_hat:2,j_a3_arm:9};
const P={m_a1_helm:360,m_a1_top:60,m_a1_pants:35,m_a1_arm:880,m_a1_boots:70,m_a_belt:30,m_a2_helm:120,m_a2_top:40,m_a_pants:20,m_a2_arm:320,m_a2_boots:35,m_a3_hat:45,m_a3_top:40,m_a3_arm:160,m_a3_sash:15,m_a3_shoes:20,
 k_1_helm:360,k_1_top:70,k_1_arm:860,k_2_helm:120,k_2_top:45,k_2_arm:300,k_2_shoes:20,k_3_hat:45,k_3_vest:90,
 j_a1_helm:380,j_a1_pants:40,j_a1_arm:900,j_a1_boots:70,j_a_kote:50,j_a2_helm:120,j_a_pants:35,j_a2_arm:340,j_a2_shoes:45,j_a3_hat:40,j_a3_arm:170};
Object.assign(RULES.def,D);Object.assign(RULES.price,P);
const who=id=>RULES.folk.find(f=>f.id===id),of=k=>Object.keys(P).filter(i=>i.startsWith(k)),K1=of('k_1'),K2=of('k_2'),K3=of('k_3');
for(const[id,L]of[['smith',[...K2,...K3]],['bs_smith',[...K2,...K3]],['jw_smith',[...K2,...K3]],['hy_iron',[...K1,...K2,...K3]],['bs_wae',of('m_a')],['ts_sword',['j_a_kote','j_a_pants','j_a2_helm','j_a2_arm','j_a2_shoes','j_a3_hat','j_a3_arm']],['ng_armor',of('j_a')]]){const f=who(id);f.sell=[...f.sell,...L.filter(i=>!f.sell.includes(i))]}
for(const f of RULES.folk)if(f.sell)f.sell=f.sell.filter(i=>i!=='j_saya');   // 칼마다 검집이 딸려 오므로 따로 팔지 않는다
// 입히기. side 는 창이나 활을 들고도 허리에 차는 칼
const a={hair:'hair_knot'},b={hair:'j_hair_mage'},S={side:'s_w_sword'},J={side:'s_j_katana'};
const C1={...a,hat:'k_1_helm',top:'k_1_top',armor:'k_1_arm',sash:'sash_blue',shoes:'boots'},C2={...a,hat:'k_2_helm',top:'k_2_top',armor:'k_2_arm',sash:'sash_blue',shoes:'k_2_shoes'},C3={...a,hat:'k_3_hat',top:'k_2_top',armor:'k_3_vest',sash:'sash_blue',shoes:'straw'};
const W1={...b,hat:'j_a1_helm',top:'j_a_kote',bottom:'j_a1_pants',armor:'j_a1_arm',shoes:'j_a1_boots'},W2={...b,hat:'j_a2_helm',top:'j_a_kote',bottom:'j_a_pants',armor:'j_a2_arm',shoes:'j_a2_shoes'},W3={...b,hat:'j_a3_hat',top:'j_a_kote',bottom:'j_a_pants',armor:'j_a3_arm',shoes:'j_sune'};
const spear={right:'w_spear'},sword={right:'w_sword'},yari={right:'j_yari'},kat={right:'j_katana'},waki={side:'s_j_waki'};
const wear={jw_g1:{...C1,...sword},jw_off:{...C1,...sword},jw_gun:{...C2,...sword},jw_g2:{...C2,...S,...spear},jw_gate:{...C2,...S,...spear},jw_s1:{...C3,...S,left:'l_bow',back:'b_quiver'},jw_navy:{...C3,...sword},
 hy_gate:{...C1,...sword},bs_off:{...C1,...sword},sj_g2:{...C1,...sword},hy_train:{...C1,...sword},
 guard:{...C2,...sword},hy_gate2:{...C2,...S,...spear},bs_gate:{...C2,...S,...spear},sj_g1:{...C2,...S,...spear},
 hy_south:{...C3,...sword},hy_pupil:{...C3,...sword},bs_s1:{...C3,...S,left:'l_bow',back:'b_quiver'},bs_navy:{...C3,...sword},hy_cop:{...C3,right:'w_club'},bs_cop:{...C3,right:'w_club'},
 ng_gen:{...W1,...waki,...kat},ts_g1:{...W2,...J,...yari},ng_g1:{...W2,...waki,...kat},ng_range:{...W2,right:'w_musket',...J},ts_g2:{...W3,...kat},ng_g2:{...W3,...J,...yari}};
for(const i in wear)who(i).wear=wear[i];
delete who('ng_moon').wear.left;
}
