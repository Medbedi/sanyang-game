"use strict";
// 무기 130자루의 표와 등급, 파는 곳, 떨어지는 규칙. arms.js 다음에 읽는다. 갈래마다의 세기와 빠르기는 arms.js 의 KIND, 그림은 hunt/source/armory.py.
// 등급이 붙은 무기는 'id@등급'(환도의 좋은 등급은 w_sword@1)이라는 따로 된 물건이다. 등급이 없으면 보통이다. 산 것, 만든 것, 장수가 떨어뜨린 것은 보통
{
const R=RULES,G=ARMS.GRADE;
// 갈래마다 어빌리티 0, 10, 20 … 90 의 무기. 끝 글자는 나라: j 조선, m 명나라, n 일본
const LIST={
 sword1:'s1_wood:j s1_iron:m s1_changpo:j s1_tsurugi:n s1_songmun:m s1_samin:j s1_chilseong:m s1_cheonggang:m s1_sain:j s1_yongcheon:m',
 sword2:'s2_wood:j s2_yangsu:m s2_iron:m s2_ssangyong:j s2_kurikara:n s2_chamyo:m s2_chilseong:j s2_taea:m s2_chamsa:j s2_ganjang:m',
 blade1:'b1_beol:j w_sword:j b1_waki:n b1_anryeong:m j_katana:n b1_yuyeop:m m_dao:m b1_bizen:n b1_byeol:j b1_soshu:n',
 blade2:'b2_jakdu:j m_long:m b2_ssangsu:j b2_tachi:n b2_nodachi:n b2_myodo:m b2_nagamaki:n b2_gwidu:m b2_janggeom:j b2_odachi:n',
 blunt1:'w_club:j m_yukmo:j m_arare:n w_mace:j m_golta:m m_cheolpyeon:m m_masang:j m_cheolgan:m m_geumgwa:m m_eunipsa:j',
 blunt2:'b2_dori:j b2_gonbang:j b2_pyeongon:j b2_otsuchi:n b2_cheollyeon:m b2_kanabo:n b2_nanga:m b2_soepyeon:j b2_yeonju:m b2_daechu:j',
 dagger1:'d_sik:j w_dagger:j d_bisu:m d_tanto:n d_eunjang:j d_yoroi:n d_haesu:m d_hachi:n d_sain:j d_eojang:m',
 dagger2:'t_sik:j t_dan:j t_bisu:m t_nat:n t_tanto:n t_ami:m t_wonang:m t_sai:n t_eunjang:j t_jaung:m',
 glaive:'g_nat:j g_bak:m g_hyeop:j b2_nagi:n b2_chamma:m g_gu:m g_wol:j g_onagi:n b2_eonwol:m g_cheong:m',
 spear:'p_juk:j w_spear:j j_yari:n p_dangpa:m p_nangseon:m p_jumonji:n p_gugyeom:m p_hwageuk:m p_omi:n p_samo:m',
 bow:'l_hunt:j l_hapjuk:m l_mok:j j_yumi:n l_bow:j l_gaewon:m l_heukgak:j l_shigeto:n l_cheoltae:j l_jeongnyang:j',
 gun:'w_gun:j u_saman:m w_musket:j u_sakai:n u_bajo:n u_nomil:m u_kuni:n u_sinroe:m u_daejo:j u_ozutsu:n',
 fist:'f_sam:j f_gajuk:j f_tekko:n f_ring:m f_soetosi:j f_kagi:n f_jiho:m f_jing:j f_hojo:m f_gwisin:n'
};
const NA={j:'jo',m:'mi',n:'jp'},TABLE=[];for(const[k,t]of Object.entries(LIST))t.split(' ').forEach((q,i)=>{const[id,n]=q.split(':');TABLE.push({id,kind:k,lv:i*10||1,nation:NA[n]})});
const IT=Object.fromEntries(TABLE.map(t=>[t.id,t]));
for(const t of TABLE)ARMS.add(t.id,t);
// 장수의 무기: 그 장수를 이길 만한 사람이 살 수 있는 것보다 한 단계 세다. 숫자는 장수의 레벨. 어빌리티가 모자라도 쥘 수 있다
const LORD={n_dao:['blade1',60,''],n_bow:['bow',60,''],j_kat_cross:['blade1',67,'jp'],j_gun_satsuma:['gun',70,'jp'],j_katakama:['spear',73,'jp'],j_kat_gold:['blade1',84,'jp'],k_bow_shin:['bow',30,'jo'],j_jumonji:['spear',30,'jp']};
for(const[i,[kind,lv,nation]]of Object.entries(LORD)){ARMS.add(i,{kind,lv:lv+10,nation});R.weapon[i].need=0}
R.weapon.fist.atk=8.5;   // 맨손은 첫 맨손 무기(삼베 감기)보다 조금 약하게
// 값: 어빌리티 단계가 오를수록 크게 비싸진다
const MUL={gun:1.5,sword2:1.2,blade2:1.2,blunt2:1.2,glaive:1.1,dagger1:.8,fist:.7},cost=t=>Math.round((25+3*t.lv+.9*t.lv*t.lv)*(MUL[t.kind]||1)/5)*5;
for(const t of TABLE)R.price[t.id]=cost(t);
// 파는 곳: [나라, 어빌리티 몇까지]. 첫 단계는 어디서나 판다. 70부터는 팔지 않고 떨어지기만 한다
const SHOP={smith:['jo',20],hy_smith:['jo',20],hy_iron:['jo',60],bs_smith:['jo',20],bs_wae:['jp',30],jw_smith:['jo',30],py_smith:['jo',40],uj_smith:['jo mi',30],yy_iron:['mi',40],yy_smith:['mi',10],yy_bow:['jo mi jp',40],sh_iron:['mi',50],sh_bow:['jo mi jp',50],bj_iron:['mi',60],bj_bow:['jo mi jp',60],ts_sword:['jp',40],ng_sword:['jp',60],ng_smith:['jp',30],os_sword:['jp',60],os_smith:['jp',40],ky_sword:['jp',60],ky_smith:['jp',40],ky_bow:['jo mi jp',60]};
for(const[id,[na,to]]of Object.entries(SHOP)){const f=R.folk.find(f=>f.id===id);if(!f?.sell)continue;const bow=/_bow$/.test(id),L=TABLE.filter(t=>(t.lv===1||na.includes(t.nation)&&t.lv<=to)&&(!bow||t.kind==='bow')).map(t=>t.id),i=f.sell.findIndex(i=>IT[i]),at=i<0?f.sell.length:i,rest=f.sell.filter(i=>!IT[i]);f.sell=[...rest.slice(0,at),...L,...rest.slice(at)]}
// 만들기: 세진 만큼 조건과 재료도 올린다
for(const c of TOWNS.craft.smith){if(c.out==='w_mace')Object.assign(c,{at:20,in:{iron:9,tusk:3}});if(c.out==='m_dao')Object.assign(c,{at:45,in:{iron:22,silver:2,hide:6}});if(c.out==='j_katana')Object.assign(c,{at:32,in:{iron:15,silver:1}})}
// ---------- 등급 ----------
const GR=[-2,-1,1,2,3],SELL={'-2':.3,'-1':.6,1:1.8,2:3.5,3:7},COLOR={'-2':'#a8988c','-1':'#c8b48c',1:'#8ccf70',2:'#74b4f8',3:'#ffc84a'};
const ODDS=[[-2,.15],[-1,.25],[0,.4],[1,.14],[2,.05],[3,.01]];
const base=i=>i?i.split('@')[0]:i,grade=i=>+(String(i||'').split('@')[1]||0),make=(i,g)=>g?i+'@'+g:i;
const kin=[];   // 등급이 붙는 무기: 표의 것만. 장수의 무기와 처음 받는 낡은 칼에는 붙지 않는다
function variants(){for(const t of TABLE)for(const g of GR){const i=make(t.id,g),w=R.weapon[t.id];R.weapon[i]={...w,atk:+(w.atk*G[g][1]).toFixed(1),grade:g};R.price[i]=Math.max(2,Math.round(R.price[t.id]*SELL[g]));kin.push([i,t.id,g])}}
variants();
// 등급이 붙은 무기도 그림은 같은 것을 쓴다. 검집도 여러 자루가 나눠 쓴다(gear.json 의 sheath)
function init(J){const I=J.gear.items,D=J.gear.data,W=J.gear.swing.len;
 for(const[i,s]of Object.entries(J.gear.sheath||{}))for(const p of['s_','e_'])if(!I[p+i]&&I[p+s]){I[p+i]=I[p+s];D[p+i]=D[p+s]}
 for(const[i,b,g]of kin){if(!I[b])continue;I[i]={...I[b],n:G[g][0]+' '+I[b].n};D[i]=D[b];if(W[b])W[i]=W[b];for(const p of['s_','e_'])if(I[p+b]){I[p+i]=I[p+b];D[p+i]=D[p+b]}}}
function roll(n=1){let g=-2;while(n--){let r=Math.random(),v=3;for(const[a,p]of ODDS)if((r-=p)<0){v=a;break}g=Math.max(g,v)}return g}
// ---------- 떨어지는 무기 ----------
// 사람인 적이 떨어뜨린다. 적의 레벨에 맞는 단계에서, 쥐고 있던 갈래와 제 나라 것이 잘 나온다. 우두머리는 자주, 등급은 두 번 굴려 나은 쪽
// 적마다 다르게 하려면 몹 표에 arms:{p:확률, na:나라, kind:[갈래], lv:단계} 를 적는다
const DROP={p:.05,head:.5};
const nation=w=>{const v=Object.values(w||{}).join(' ');return/\bj_/.test(v)?'jp':/\b[mn]_/.test(v)?'mi':'jo'};
function drop(k){if(!k.man||k.boss||k.prop)return null;const q=k.arms||{},head=k.late>=80||k.foot||/두목|대장|우두머리/.test(k.n);if(Math.random()>=(q.p??(head?DROP.head:DROP.p)))return null;
 const w=k.wear||{},na=q.na||nation(w),ab=R.weapon[base(w.right)]?.ab||R.weapon[base(w.left)]?.ab,r=Math.random();
 let T=q.lv??Math.floor(k.lv/10)*10+(r<.2?-10:r>.85?10:0);T=Math.max(0,Math.min(90,T))||1;
 const L=TABLE.filter(t=>t.lv===T&&(!q.kind||q.kind.includes(t.kind))),v=L.map(t=>(t.nation===na?4:1)*(R.weapon[t.id].ab===ab?3:1));let s=Math.random()*v.reduce((a,b)=>a+b,0);
 return make((L.find((t,i)=>(s-=v[i])<0)||L[0]).id,roll(head?2:1))}
// 이미 가진 것과 똑같은 것이 떨어지면 녹여서 쇳덩이로 챙긴다
const melt=i=>1+Math.round((IT[base(i)]?.lv||1)/25)+Math.max(0,grade(i))*2;
self.ARMORY={LIST,TABLE,IT,ODDS,COLOR,DROP,SHOP,base,grade,make,init,roll,drop,melt,
 color:i=>COLOR[grade(i)]||'',junk:i=>grade(i)<0,
 // 등급 전의 저장: 쥐는 조건이 새로 생긴 무기를 이미 가지고 있었다면 계속 쥘 수 있다
 // 환도와 일본도가 검이던 때의 저장: 검으로 쌓은 어빌리티와 스킬은 두고 도에도 같은 만큼 채운다. 검이 없으면 한 자루 준다
 blade(s){if(s.bl)return;s.bl=1;const more=(a,b)=>!b||(a[2]||0)>(b[2]||0)||(a[2]||0)===(b[2]||0)&&(a[0]>b[0]||a[0]===b[0]&&a[1]>b[1]),A=s.ab??={},K=s.sk??={},own=s.own??=[];
  s.keep??={};for(const i of own)if(/^(w_sword|j_katana)(@|$)/.test(i))s.keep[base(i)]=1;
  if(!A.sword?.some(v=>v))return;if(more(A.sword,A.blade))A.blade=[...A.sword];if(K.s_sword&&more(K.s_sword,K.s_blade))K.s_blade=[...K.s_sword];
  if(!own.some(i=>/^sword/.test(R.weapon[i]?.kind||'')))own.push(A.sword[2]||A.sword[0]>=10?'s1_iron':'s1_wood')},
 keep(s){if(s.arms)return;s.arms=1;s.keep={};for(const i of s.own||[])if(IT[i])s.keep[i]=1}};
}
