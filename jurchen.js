"use strict";
// 두만강 건너 여진 부락(burak)과 퍼알라 성(feala). 의주 남문 밖 동쪽 길로 들어간다. north.js 다음, fame.js 앞에 읽는다.
// 말 탄 적은 mob 의 mount 로 정하고, 움직임은 game.js 의 "말 탄 사람". 성의 짜임과 누르하치의 차림은 1596년 초 성에 들어간 신충일의 기록과 전하는 그림을 따랐다.
{
const R=RULES,n=(o={})=>({hair:'n_hair',beard:'n_beard',top:'n_robe',bottom:'n_pants',shoes:'n_boots',...o}),hunter=n({hat:'n_hat',armor:'n_ar_hide'}),iron=n({hat:'n_helm',armor:'n_ar'}),bow={left:'l_bow',back:'b_quiver'};
Object.assign(R.weapon,{n_bow:{ab:'bow',atk:25,r:180,t:.88,m:'shoot',two:1},n_dao:{ab:'blade',atk:23,r:36,t:.62,m:'swing'}});
Object.assign(R.def,{n_hat:4,n_hat_sable:6,n_helm:8,n_helm_khan:13,n_ar_khan:36,n_ar:24,n_ar_hide:10,n_robe_khan:4,n_robe:1,n_pants:2,n_boots:2});
Object.assign(R.price,{n_hat:90,n_hat_sable:260,n_helm:220,n_helm_khan:700,n_ar_khan:1200,n_ar:560,n_ar_hide:190,n_robe_khan:420,n_robe:80,n_robe_red:80,n_belt:90,n_pants:70,n_boots:80,n_pelt:340,n_bow:1050,n_dao:980});
Object.assign(R.goods,{
 ch_arrow:{n:'우는살',p:320,fx:{crit:.06,dodge:.04},say:'급소 확률 +6%, 저절로 피할 확률 +4%',old:'날아가며 소리를 내는 화살이다. 퍼알라에서는 죄지은 사람을 이 화살로 쏘아 벌했다고 신충일이 적었다.'},
 ch_lotus:{n:'은 연꽃 꼭지',p:760,fx:{dmg:.08,regen:.005},say:'모든 피해 +8%, 싸우는 중에도 생명력이 1초에 0.5%씩 차오름',old:'누르하치의 담비 모자 꼭대기에는 은으로 만든 연꽃 받침이 있었다고 신충일이 적었다.'}});
const foot={man:1,rad:9,call:1,late:75},ride={man:1,rad:15,call:1,late:80,mount:'steed'};
Object.assign(R.mob,{
 nfoot:{n:'부락 장정',lv:12,hp:190,atk:24,sp:80,sight:125,range:44,wind:.55,xp:135,coin:[14,32],m:'thrust',...foot,wear:{...hunter,right:'w_spear'}},
 nbow:{n:'부락 사냥꾼',lv:13,hp:150,atk:25,sp:74,sight:165,range:148,wind:.7,xp:145,coin:[16,34],m:'shoot',...foot,wear:{...hunter,...bow}},
 nride:{n:'여진 기마병',lv:14,hp:260,atk:29,sp:128,sight:190,range:118,hit:40,rush:350,wind:.6,xp:200,coin:[24,50],m:'thrust',...ride,wear:{...hunter,right:'w_spear'}},
 nhorse:{n:'여진 기마 궁수',lv:14,hp:210,atk:26,sp:120,sight:195,range:150,wind:.6,xp:195,coin:[24,50],m:'shoot',...ride,wear:{...hunter,...bow}},
 nchief:{n:'부락 추장',lv:16,hp:560,atk:36,sp:124,sight:180,range:118,hit:42,rush:370,wind:.55,xp:640,coin:[180,280],m:'swing',...ride,late:120,wear:{...iron,hat:'n_hat_sable',right:'n_dao'}},
 nguard:{n:'퍼알라 갑병',lv:17,hp:350,atk:36,sp:84,sight:130,range:33,wind:.45,xp:265,coin:[28,54],m:'swing',...foot,wear:{...iron,right:'n_dao'}},
 nspear:{n:'퍼알라 창병',lv:16,hp:290,atk:34,sp:82,sight:130,range:46,wind:.55,xp:240,coin:[24,48],m:'thrust',...foot,wear:{...iron,right:'w_spear'}},
 nbow2:{n:'퍼알라 궁수',lv:17,hp:235,atk:35,sp:74,sight:170,range:150,wind:.68,xp:250,coin:[26,50],m:'shoot',...foot,wear:{...n({hat:'n_helm',armor:'n_ar_hide'}),...bow}},
 nride2:{n:'퍼알라 철기',lv:18,hp:420,atk:40,sp:134,sight:195,range:120,hit:42,rush:370,wind:.55,xp:340,coin:[34,64],m:'thrust',...ride,wear:{...iron,right:'w_spear'}},
 nhorse2:{n:'퍼알라 기마 궁수',lv:18,hp:330,atk:37,sp:124,sight:200,range:152,wind:.56,xp:320,coin:[34,64],m:'shoot',...ride,wear:{...iron,...bow}}});
// 누르하치: 말 위에서 활로 싸우다가 반쯤 지치면 말에서 내려 칼을 든다
{const wear=n({hat:'n_helm_khan',top:'n_robe_khan',armor:'n_ar_khan',back:'n_pelt',left:'n_bow',body:'skin_b',eyes:'eye_khan',brow:'brow_khan'}),{left,...w}=wear,b={n:'누르하치',tall:92,high:118,lv:23,hp:2700,atk:54,sp:112,sight:230,range:150,wind:.6,xp:3000,rad:16,coin:[620,820],man:1,m:'shoot',late:300,boss:1,mount:'steedw',wear};
 R.mob.nurhaci={...b,foot:{...b,m:'swing',sp:96,range:36,wind:.42,rad:10,wear:{...w,right:'n_dao'}}}}
const o=R.drop.odds;
R.boss.nurhaci={home:'퍼알라 성',gap:3.6,tricks:['whistle','gallop','turnshot','gallop'],tricks2:['sweep','whistle','charge'],adds:[[.75,['nride2','nhorse2']],[.35,['nguard','nbow2','nguard']]],first:'n_helm_khan',
 open:'내 할아버지와 아버지는 남의 성이 타던 날 함께 죽었다. 남겨진 갑옷은 열세 벌이었다. 그 열세 벌로 여기까지 왔다.',half:'나를 말에서 내리게 했구나. 좋다. 활은 여기까지다.',out:'오늘은 네가 이겼다. 산은 그대로 있고, 나는 서두르지 않는다.',
 set:['n_helm_khan','n_ar_khan','n_robe_khan','n_pants','n_boots','n_pelt','n_bow'],
 drop:[['n_helm_khan',o.hat,'gear'],['n_robe_khan',o.top,'gear'],['n_pants',o.bottom,'gear'],['n_boots',o.shoes,'gear'],['n_pelt',o.back,'gear'],['n_ar_khan',o.armor,'gear'],['n_bow',o.right,'arms'],['n_dao',o.right,'arms'],['ch_arrow',o.rare,'rare'],['ch_lotus',o.epic,'epic']]};
R.castle.feala={boss:'nurhaci',yard:[340,500,1300,730]};
R.spawn.burak=[['wolf',260,1660],['wolf',1240,1640],['nbow',420,1210],['nfoot',560,1220],['nfoot',760,1230],['nbow',900,1220],
 ['nfoot',600,1060],['nfoot',700,940],['nbow',520,880],['nfoot',300,960],['nbow',180,960],['nfoot',1000,1110],['nbow',1200,960],['nfoot',1320,980],
 ['nride',860,860],['nhorse',1010,760],['nride',1100,820],['nchief',900,740],['nfoot',420,640],['nbow',260,680],['nfoot',760,640],['nhorse',1300,640],
 ['nride',1080,430],['nhorse',900,440],['nride',980,330],['nbow',620,420],['wolf',980,200]];
R.herbs.burak=[[160,1880],[1300,1880],[1080,1680],[460,1130+100],[120,800],[1480,1020],[700,360]];
R.spawn.feala=[['nspear',600,2060],['nbow2',760,2070],['nspear',420,2080],['nride2',900,2080],
 ['nguard',620,1900],['nspear',760,1840],['nbow2',540,1780],['nguard',280,1800],['nspear',300,1600],['nbow2',520,1470],['nride2',860,1700],['nhorse2',1000,1640],['nguard',1330,1680],['nbow2',1240,1690],['nguard',1420,1650],['nspear',1230,1850],['nride2',940,1500],
 ['nguard',940,1260],['nbow2',1080,1220],['nspear',820,1180],['nguard',600,1130],['nbow2',480,1100],['nspear',400,1160],['nride2',680,1100],['nhorse2',540,1160],['nguard',1330,1190],['nbow2',1180,1100],['nguard',860,1000],['nbow2',760,960],['nguard',1000,940],['nhorse2',1100,900],
 ['nguard',620,620],['nguard',1020,620],['nurhaci',820,540]];
R.herbs.feala=[[860,2300],[1300,2290],[1480,1800],[200,1130],[1060,1560],[1360,900]];
Object.assign(SKY.area,{burak:[10,2],feala:[10,2]});
const jo=(top,x={})=>({hair:'hair_knot',top,bottom:'baji',shoes:'straw',...x}),off=R.folk.find(f=>f.id==='jw_gun').wear,sol=R.folk.find(f=>f.id==='jw_g2').wear;
R.folk.push(
 {at:'uiju',id:'uj_east',n:'강가 파수',x:1400,y:1830,r:0,wear:sol,say:'이 길로 강을 거슬러 며칠을 올라가면 두만강이 나옵니다. 강 건너는 여진 땅입니다. 공력이 48은 되어야 살아서 돌아옵니다.'},
 {at:'burak',id:'nb_inn',n:'군막 취사병',x:870,y:1810,r:0,rest:5,wear:jo('jeo_white',{hat:'band'}),say:'불 곁으로 오세요. 여기서는 물보다 불이 먼저예요. 물은 어차피 다 얼어요.',sell:['stew','roast','dried','tea']},
 {at:'burak',id:'nb_off',n:'파수 군관',x:740,y:1790,r:0,wear:off,say:'얼음에 난 발자국만 밟고 건너라. 검은 데는 물이다. 저쪽 기마병은 멈춰 서면 창을 겨눈 것이다. 그때 옆으로 비켜라. 곧장 물러서면 말이 더 빠르다.'},
 {at:'burak',id:'nb_tong',n:'여진말 통사',x:960,y:1850,r:0,wear:jo('robe_blue',{hat:'gat',shoes:'boots'}),say:'숲길 끝에 퍼알라 성이 있소. 주인은 누르하치. 갑옷 열세 벌로 시작해 이웃 부락을 차례로 거두었다 하오. 돌과 나무를 켜켜이 쌓은 바깥 성, 그 안의 성, 다시 목책. 그 안에 그 사람이 있소.'},
 {at:'burak',id:'nb_doc',n:'의원',x:1080,y:1830,r:0,wear:jo('robe_blue',{hat:'gat',shoes:'boots'}),say:'언 살은 비비지 마시오. 천천히 녹여야 붙어 있소.',sell:['tea','herb'],svc:['cure']},
 {at:'feala',id:'nf_inn',n:'함께 온 취사병',x:1120,y:2250,r:0,rest:5,wear:jo('jeo_black',{hat:'band'}),say:'연기를 낮게 피우느라 국이 미지근해요. 그래도 드시고 가세요.',sell:['stew','roast','dried','tea']},
 {at:'feala',id:'nf_off',n:'정탐 군관',x:980,y:2230,r:0,wear:off,say:'누르하치는 흰 말을 탄다. 소리 나는 화살이 날면 그 자리로 온 군사의 화살이 쏟아지니, 한곳에 서 있지 마라. 말에서 내리면 그때부터가 진짜 싸움이다. 공력이 52는 되어야 한다.'},
 {at:'feala',id:'nf_doc',n:'의원',x:1010,y:2290,r:0,wear:jo('robe_blue',{hat:'gat',shoes:'boots'}),say:'화살촉은 뽑지 말고 오시오. 뽑는 것이 내 일이오.',sell:['tea','herb'],svc:['cure']});
}
