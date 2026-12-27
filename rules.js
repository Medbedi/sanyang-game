// 사냥과 성장의 규칙표. 새 어빌리티, 스킬, 물건, 사냥감은 여기에 한 줄 더하면 게임에 나온다.
const RULES={
// 어빌리티: 처음부터 모두 있고, 그 행동을 하면 저절로 오른다. fx 는 창에 보여 줄 지금 효과
groups:['무기','전투','채집','만들기','사람','몸'],
ability:{
 sword:{st:'str',n:'검',g:'무기',how:'환도로 싸우기',fx:a=>`피해 +${a*2}%`},
 blade:{st:'str',n:'도',g:'무기',how:'곡도로 싸우기',fx:a=>`피해 +${a*2}%`},
 dagger:{st:'agi',n:'단검',g:'무기',how:'단도로 싸우기',fx:a=>`피해 +${a*2}%`},
 spear:{st:'str',n:'창',g:'무기',how:'장창으로 싸우기',fx:a=>`피해 +${a*2}%`},
 blunt:{st:'str',n:'둔기',g:'무기',how:'몽둥이, 철퇴로 싸우기',fx:a=>`피해 +${a*2}%`},
 bow:{st:'agi',n:'활',g:'무기',how:'각궁으로 쏘기',fx:a=>`피해 +${a*2}%`},
 gun:{st:'int',n:'조총',g:'무기',how:'조총, 총통으로 쏘기',fx:a=>`피해 +${a*2}%`},
 fist:{st:'str',n:'맨손',g:'무기',how:'빈손으로 싸우기',fx:a=>`피해 +${a*2}%`},
 shield:{st:'vit',n:'방패',g:'전투',how:'방패로 막기',fx:a=>`막을 확률 ${Math.min(75,Math.round(14+a*.4))}%`},
 armor:{st:'vit',n:'갑옷',g:'전투',how:'갑옷을 입고 맞기',fx:a=>`갑옷 방어 +${a}%`},
 dodge:{st:'agi',n:'회피',g:'전투',how:'공격을 피하기',fx:a=>`저절로 피할 확률 ${Math.min(55,Math.round(3+a*.4))}%`},
 crit:{st:'agi',n:'급소',g:'전투',how:'급소를 맞히기',fx:a=>`급소 확률 ${Math.min(70,Math.round(6+a*.4))}%`},
 herb:{st:'int',n:'약초',g:'채집',how:'약초 캐기',fx:a=>`성공 ${Math.round(Math.min(98,62+a*.8))}%`},
 skin:{st:'str',n:'가죽 벗기기',g:'채집',how:'잡은 짐승 손질하기',fx:a=>`가죽 얻을 확률 ${Math.round(Math.min(98,50+a))}%`},
 cook:{st:'int',n:'요리',g:'만들기',how:'고기 굽고 끓이기',fx:a=>`성공 ${Math.round(Math.min(98,64+a*.8))}%`},
 brew:{st:'int',n:'약 짓기',g:'만들기',how:'약초로 탕약 달이기',fx:a=>`성공 ${Math.round(Math.min(98,58+a*.8))}%`},
 trade:{st:'cha',n:'흥정',g:'사람',how:'사고팔기',fx:a=>`값 ${Math.min(35,a*.2).toFixed(1)}% 유리`},
 dance:{st:'cha',n:'춤',g:'사람',how:'춤추기',fx:a=>`한 번에 호감도 +${3+Math.floor(a/8)}`},
 run:{st:'agi',n:'달리기',g:'몸',how:'달리기',fx:a=>`달리는 속도 +${Math.min(60,a*.4).toFixed(1)}%`},
 heal:{st:'vit',n:'치료',g:'몸',how:'음식과 약으로 회복하기',fx:a=>`회복량 +${a}%`}},
// 스탯: 레벨이 오를 때마다 stPer 점을 직접 나눈다. n 은 나눈 점수, 창에는 stBase 를 더해 보여 준다
stPer:5, stBase:5, traitAt:25,
stat:{
 str:{n:'힘',fx:n=>`검, 도, 창, 둔기, 맨손 피해 +${+(n*1.5).toFixed(1)}%`,trait:'밀치기',tsay:'그 무기로 때리면 가끔 상대가 밀려나 비틀거려요'},
 agi:{n:'민첩',fx:n=>`활, 단검 피해 +${+(n*1.5).toFixed(1)}%, 공격 속도 +${+Math.min(50,n*.8).toFixed(1)}%, 회피 +${+(n*.3).toFixed(1)}%, 급소 +${+(n*.25).toFixed(1)}% (모두 합쳐 회피는 55%, 급소는 70%까지)`,trait:'되받아치기',tsay:'저절로 피한 다음 공격은 반드시 급소를 맞혀요'},
 vit:{n:'체력',fx:n=>`생명력 +${n*7}, 방어 +${+(n*.6).toFixed(1)}, 기력 회복 +${Math.min(200,n*2)}%`,trait:'버티기',tsay:'쓰러질 때 생명력 1로 버텨요. 1분에 한 번'},
 int:{n:'지력',fx:n=>`조총 피해 +${+(n*1.5).toFixed(1)}%, 비기 자라는 속도 +${Math.min(200,n*3)}%, 기력 +${Math.round(n*1.5)}, 약초와 만들기 성공 +${+(n*.5).toFixed(1)}%`,trait:'깨달음',tsay:'비기를 다시 쓰기까지 기다리는 시간이 20% 줄어요'},
 cha:{n:'매력',fx:n=>`춤으로 얻는 호감도 +${n*4}%, 사고파는 값 ${+(n*.3).toFixed(1)}% 유리`,trait:'붙임성',tsay:'산적이 바로 곁에 갈 때까지 덤비지 않아요'}},
abMax:100, abNeed:(a,k,g=0)=>GROW.ab(k)[a]*RULES.rise.mul**g,
// 100이 된 어빌리티는 창에서 직접 눌러 한 단계 올라선다(동민의 결정: 0부터 다시, 10번까지, 필요한 양은 매번 1.5배, 10번까지 모두 5천 시간쯤).
// 이름은 n(단계)과 act(올라서는 일)만 바꾸면 모든 곳에 나온다. abScale 은 바퀴의 길이로 1이면 무기 하나의 첫 바퀴가 44시간쯤
rise:{n:'성',act:'돌파',max:10,mul:1.5}, abScale:1,
// 효과에 쓰는 숙련. 올라서면 그 전 100일 때보다 30 낮은 데서 시작해 다시 100이 되면 20(abStep 에 있으면 그만큼) 높아진다.
// 끝이 있는 확률은 10성에서 끝에 닿게 조금씩 오르고, 이미 다 찬 채집과 만들기는 more 로 덤을 얻는다
abStep:{dodge:3,crit:6,shield:5,run:5,trade:7},
abEff:(a,g,k)=>{const s=RULES.abStep[k]??20;return g?70+s*(g-1)+a*(30+s)/100:a},
more:Object.fromEntries([...['herb','skin','cook','brew'].map(k=>[k,g=>`하나 더 얻을 확률 ${g*10}%`]),...['smith','sew'].map(k=>[k,g=>`재료를 아낄 확률 ${g*3}% 더`])]),
abFx:(k,a,g)=>RULES.ability[k].fx(RULES.abEff(a,g,k))+(g&&RULES.more[k]?', '+RULES.more[k](g):''),
// 어빌리티마다 기회가 다르므로 필요한 양도 다르다. 무기는 1
abEase:{shield:.15,armor:.35,dodge:.2,crit:.3,herb:.08,skin:.25,cook:.2,brew:.07,smith:.07,sew:.07,trade:.2,run:.4,heal:.03},
// 어빌리티는 상대 레벨의 1.5배에 20을 더한 데까지 잘 자란다. 맞힐 확률은 어빌리티와 상대 레벨의 차이로 정한다
abCap:lv=>lv*1.5+20, hitAt:(a,lv)=>Math.max(.6,Math.min(.98,.86+(a-lv)*.005)),
// 스킬: 조건을 채우고 배워야 생기고, 눌러서 쓰며, 쓸수록 스킬 레벨이 따로 오른다. v 는 모양 다섯 단계(tierAt 레벨에 다음 단계)
skill:{
 s_sword:{st:['str'],n:'연속 베기',w:'sword',need:{sword:5},ki:10,cd:4,v:[2,3,4,5,6],say:v=>`한 상대를 ${v}번 잇달아 벤다`,mul:.85},
 s_dance:{st:['str','cha'],n:'필살검무',w:'sword',need:{sword:10,dance:5},ki:28,cd:14,v:[3,5,7,8,9],say:v=>`춤추듯 옮겨 다니며 둘레의 적을 ${v}번 벤다`,mul:1.15},
 s_blade:{st:['str','agi'],n:'일섬',w:'blade',need:{blade:5},ki:14,cd:6,v:[70,95,125,145,165],say:v=>`${Math.round(v/10)}걸음을 단숨에 가르며 지나는 적을 모두 벤다`,mul:1.7},
 s_dagger:{st:['agi'],n:'암습',w:'dagger',need:{dagger:5},ki:12,cd:6,v:[1,2,3,4,5],say:v=>`등 뒤로 돌아가 급소를 ${v}번 찌른다`,mul:1.05},
 s_spear:{st:['str'],n:'화룡창',w:'spear',need:{spear:5},ki:15,cd:7,v:[2,3,4,5,6],far:88,say:v=>`불길을 두른 창을 ${v}번 내질러 앞에 늘어선 적을 모두 꿰뚫는다`,mul:.85},
 s_blunt:{st:['str','vit'],n:'땅울림',w:'blunt',need:{blunt:5},ki:15,cd:8,v:[54,70,88,100,112],say:(v,t)=>`땅을 내리쳐 둘레의 적을 ${[1.2,1.7,2.2,2.5,2.8][t]}초 동안 비틀거리게 한다`,mul:1.2},
 s_bow:{st:['agi'],n:'유성시',w:'bow',need:{bow:5},ki:14,cd:6,v:[3,5,7,9,11],say:v=>`화살 ${v}대를 부채꼴로 쏜다`,mul:.85},
 s_gun:{st:['int'],n:'일발필중',w:'gun',need:{gun:5},ki:16,cd:9,v:[1,2,3,4,5],say:v=>`빗나가지 않는 한 발로 적 ${v}명까지 꿰뚫는다`,mul:2.6},
 s_fist:{st:['str','agi'],n:'연환권',w:'fist',need:{fist:5},ki:9,cd:4,v:[3,5,7,9,11],say:v=>`주먹을 ${v}번 몰아친다`,mul:.65}},
// 스킬 피해에 붙는 스탯: 두 스탯이 이어진 스킬은 반씩 셈한다
skSt:(L,v)=>1+L.reduce((a,i)=>a+v(i),0)/L.length*.02,
// 스킬은 100레벨까지. 예전 1레벨(피해 +6%)이 지금 4레벨(1.5%씩)과 같다. 예전 저장은 game.js 의 load 가 옮긴다
skMax:100, tierAt:[10,25,50,80], tier:l=>RULES.tierAt.filter(a=>l>=a).length, skMul:l=>1+(l-1)*.015, skNeed:l=>GROW.sk[l],
// 레벨은 100까지. 필요한 양은 맨 아래 GROW 표가 정한다
lvMax:100, xpNeed:l=>GROW.xp[l],
// 레벨에 맞는 적의 세기. g: 0 보통, 1 두목, 2 장수
foe(l,g=0){const n=[[1,1,1,1],[2+.04*l,1.25,3,5],[5+.18*l,1.4,10,20]][g],c=(4+2*l)*n[3];return{hp:Math.round((30+8*l+.6*l*l+.004*l**3)*n[0]),atk:Math.round((4+1.2*l+.06*l*l)*n[1]),xp:Math.round((5+3*l+.8*l*l)*n[2]),coin:[Math.round(c),Math.round(c*2)]}},
// 나(lv)보다 5레벨 넘게 약한 상대(m)는 한 레벨마다 15%씩 줄고, 아무리 약해도 10%는 준다
xpOf:(xp,lv,m)=>xp?Math.max(1,Math.round(xp*Math.max(.1,1-Math.max(0,lv-m-5)*.15))):0,
// 스탯이 아주 높아져도 넘지 않는 끝: 급소 확률, 기력 회복, 어빌리티와 스킬이 자라는 속도(배)
top:{shield:.75,run:.6,crit:.7,ki:3,grow:3},
// 무기: ab 어빌리티, atk 세기, r 닿는 거리, t 한 번 휘두르는 시간, m 동작
weapon:{
 fist:{ab:'fist',atk:5,r:24,t:.5,m:'thrust'},
 w_dagger:{ab:'dagger',atk:7,r:26,t:.42,m:'thrust'},w_club:{ab:'blunt',atk:9,r:30,t:.68,m:'swing'},w_sword:{ab:'blade',atk:12,r:34,t:.58,m:'swing'},w_spear:{ab:'spear',atk:12,r:50,t:.68,m:'thrust',two:1},
 l_bow:{ab:'bow',atk:11,r:150,t:.85,m:'shoot',two:1},j_yumi:{ab:'bow',atk:16,r:165,t:.9,m:'shoot',two:1},j_katana:{ab:'blade',atk:17,r:36,t:.55,m:'swing'},j_yari:{ab:'spear',atk:17,r:54,t:.7,m:'thrust',two:1},m_dao:{ab:'blade',atk:15,r:34,t:.66,m:'swing'},w_mace:{ab:'blunt',atk:18,r:32,t:.8,m:'swing'},w_musket:{ab:'gun',atk:30,r:180,t:1.7,m:'shoot',two:1,gun:1},w_gun:{ab:'gun',atk:22,r:120,t:1.5,m:'shoot',two:1,gun:1}},
def:{ar_paper:5,ar_lam:9,ar_mail:14,ar_stud:20,ar_navy:20,ar_brass:28,helm_paper:2,jeonrip:1,helm_lam:4,helm_stud:6,helm_brass:9,l_shield:4,
 j_ar_indigo:12,j_ar_green:16,j_ar_red:22,j_ar_black:26,j_ar_scale:26,j_ar_white:30,j_ar_silver:32,j_helm_red:3,j_helm_moon:8,j_helm_antler:8,j_helm_kuwa:9,j_helm_white:9,j_helm_silver:9,j_eboshi:1,j_kanmuri:1},
price:{w_club:30,w_dagger:40,w_sword:90,w_spear:95,l_bow:100,m_dao:150,w_mace:190,w_gun:240,w_musket:320,l_shield:80,ar_paper:70,ar_lam:160,ar_mail:290,ar_stud:480,ar_navy:480,ar_brass:900,helm_paper:40,helm_lam:90,helm_stud:180,helm_brass:360,
 baji:15,soldier:35,robe_blue:60,robe_red:60,gunbok:85,jeo_white:20,jeo_yellow:25,jeo_pink:25,jeo_black:40,chima_red:25,chima_pink:30,chima_navy:45,sash_blue:15,sash_red:15,gat:45,jeonrip:50,band:8,straw:10,boots:35,flower:30,
 j_katana:260,j_yari:230,j_yumi:270,j_saya:30,j_shaku:15,m_fan:25,j_ar_indigo:220,j_ar_green:340,j_ar_red:520,j_ar_black:620,j_ar_scale:640,j_ar_white:980,j_ar_silver:1050,j_helm_red:60,j_helm_moon:340,j_helm_antler:360,j_helm_kuwa:380,j_helm_white:380,j_helm_silver:400,j_eboshi:30,j_kanmuri:80,j_miko:30,j_chihaya:70,j_kami_teal:60,j_kami_gray:55,j_haori:45,j_soku_black:140,j_soku_red:140,j_furisode:120,j_uchi:160,j_hita_red:50,j_hita_blue:50,j_hita_black:50,j_hak_red:35,j_hak_teal:35,j_hak_gray:30,j_hak_stripe:35,j_hak_white:60,j_bag_red:35,j_bag_blue:35,j_bag_brown:30,j_obi:25,j_two:60,j_hirao:40,j_zori:12,j_sune:40,j_sune_gold:70,j_kutsu:35,j_cape:120,j_mino:20,j_hair_mage:15,j_hair_miko:20,j_hair_furi:40},
goods:{meat:{n:'날고기',p:6},hide:{n:'가죽',p:14},wolfhide:{n:'늑대 가죽',p:34},tigerhide:{n:'호랑이 가죽',p:420},tusk:{n:'멧돼지 엄니',p:24},bearhide:{n:'곰 가죽',p:190},gall:{n:'웅담',p:150},batwing:{n:'박쥐 날개',p:9},whitehide:{n:'흰 늑대 가죽',p:230},ore:{n:'금돌',p:32},herb:{n:'약초',p:7},
 dried:{n:'말린 생선',p:10,hp:28},onigiri:{n:'주먹밥',p:12,hp:35},roast:{n:'구운 고기',p:14,hp:40},stew:{n:'보양탕',p:40,hp:110,ki:15},tea:{n:'탕약',p:26,hp:55,ki:40}},
recipe:[{out:'roast',in:{meat:1},ab:'cook',at:0},{out:'tea',in:{herb:2},ab:'brew',at:0},{out:'stew',in:{meat:2,herb:1},ab:'cook',at:8}],
// 사냥감. wind 는 덤비기 전 몸을 낮추는 시간(이때 비키면 피한다)
mob:{
 hare:{h:42,n:'멧토끼',lv:1,hp:14,atk:0,sp:92,flee:1,xp:7,rad:7,drop:[['meat',.8],['hide',.35,1]]},
 roe:{h:66,n:'노루',lv:2,hp:32,atk:0,sp:105,flee:1,xp:14,rad:11,drop:[['meat',1],['hide',.8,1]]},
 boar:{h:46,n:'멧돼지',lv:3,hp:58,atk:9,sp:58,sight:62,range:26,wind:.62,rush:190,xp:28,rad:14,drop:[['meat',1],['hide',.7,1],['tusk',.4]]},
 wolf:{h:43,n:'늑대',lv:5,hp:72,atk:13,sp:86,sight:105,range:26,wind:.42,rush:150,call:1,xp:46,rad:13,drop:[['wolfhide',.9,1],['meat',.4]]},
 bandit:{n:'산적',lv:7,hp:105,atk:17,sp:66,sight:115,range:28,wind:.5,call:1,xp:72,rad:9,coin:[14,34],man:1,m:'swing',wear:{hair:'hair_h',top:'jeo_black',bottom:'baji',shoes:'straw',right:'w_club'}},
 archer:{n:'산적 활잡이',lv:8,hp:80,atk:14,sp:62,sight:150,range:135,wind:.7,call:1,xp:78,rad:9,coin:[16,38],man:1,m:'shoot',wear:{hair:'hair_knot',hat:'band',top:'jeo_black',bottom:'baji',shoes:'straw',left:'l_bow',back:'b_quiver'}},
 chief:{n:'산적 두목',lv:11,hp:260,atk:26,sp:70,sight:115,range:32,wind:.55,call:1,xp:240,rad:9,coin:[120,200],man:1,m:'swing',late:60,wear:{hair:'hair_b',top:'robe_red',armor:'ar_mail',sash:'sash_blue',shoes:'boots',right:'m_dao'}},
 bat:{h:56,n:'박쥐',lv:3,hp:34,atk:8,sp:92,sight:112,range:24,wind:.4,rush:170,xp:22,rad:9,drop:[['batwing',.7]]},
 bear:{h:52,n:'굴속 곰',lv:9,hp:330,atk:25,sp:74,sight:135,range:34,wind:.7,rush:190,xp:270,rad:19,late:90,drop:[['bearhide',.9,1],['gall',.6],['meat',1]]},
 wolfking:{h:58,n:'흰 늑대',lv:10,hp:310,atk:22,sp:94,sight:140,range:32,wind:.5,rush:200,call:1,xp:310,rad:17,late:90,drop:[['whitehide',.9,1]]},
 digger:{n:'도굴꾼',lv:9,hp:135,atk:20,sp:60,sight:110,range:28,wind:.6,call:1,xp:98,rad:9,coin:[10,24],drop:[['ore',.7]],man:1,m:'swing',wear:{hair:'hair_h',hat:'band',top:'jeo_white',bottom:'baji',shoes:'straw',right:'w_mace'}},
 gunner:{n:'도굴꾼 두목',lv:13,hp:360,atk:30,sp:60,sight:160,range:140,wind:.95,call:1,xp:380,rad:9,coin:[150,240],drop:[['ore',1],['ore',1]],man:1,m:'shoot',gun:1,late:90,wear:{hair:'hair_knot',hat:'jeonrip',top:'jeo_black',armor:'ar_lam',bottom:'baji',shoes:'boots',right:'w_musket'}},
 tiger:{h:55,n:'호랑이',lv:14,hp:440,atk:38,sp:96,sight:120,range:34,wind:.6,rush:230,xp:460,rad:20,late:90,drop:[['tigerhide',.9,1],['meat',1]]}},
spawn:{jwasu:[['hare',560,330],['hare',820,420],['roe',1080,430],['roe',600,520],['wolf',400,240],['wolf',480,290],['wolf',1140,330],['wolf',1220,300]],bukcheon:[['hare',620,920],['hare',1000,1060],['hare',900,440],['hare',260,420],['roe',560,1060],['roe',960,780],['roe',560,360],['roe',1000,220],['roe',1380,960],['boar',880,980],['boar',640,440],['boar',1040,400],['boar',330,960],['wolf',240,280],['wolf',320,330],['wolf',180,340],['wolf',1360,330]],
 saejae:[['boar',620,1300],['boar',800,1160],['boar',980,940],['boar',600,1180],['roe',1020,980],['roe',660,900],['wolf',900,520],['wolf',980,570],['wolf',820,600],['wolf',680,420],['bandit',400,380],['bandit',330,330],['archer',280,290],['bandit',620,260]],
 tangeum:[['roe',1000,820],['roe',1160,560],['roe',700,980],['roe',1380,620],['boar',1080,700],['boar',980,1040],['wolf',700,260],['wolf',760,320],['wolf',1040,260],['wolf',1360,1010],['bandit',1100,460],['bandit',1180,470],['archer',1200,440],['bandit',1000,560]],
 namhan:[['hare',560,620],['hare',240,700],['hare',500,260],['roe',980,460],['roe',1000,880],['roe',460,980],['boar',560,780],['boar',260,620],['boar',900,1040],['wolf',960,300],['wolf',1020,260],['wolf',1040,1060],['bandit',560,900],['bandit',500,940],['archer',440,900]],
 palgong:[['bat',660,1240],['bat',760,1180],['bat',420,560],['bat',1000,620],['bat',700,760],['wolf',480,860],['wolf',560,820],['wolf',900,860],['wolf',980,820],['wolf',840,620],['bandit',260,820],['bandit',340,790],['archer',220,860],['bandit',1080,860],['bandit',1160,860],['wolf',620,500],['wolf',780,500],['wolfking',700,480]],
 sanchae:[['bandit',700,1220],['bandit',640,1240],['bandit',620,900],['bandit',780,900],['bandit',640,800],['bandit',760,800],['bandit',400,860],['bandit',330,820],['bandit',1000,860],['bandit',1090,820],['archer',480,900],['archer',920,900],['archer',560,960],['archer',850,960],['bandit',600,500],['bandit',800,500],['archer',540,470],['chief',700,470]],
 pyegwang:[['bat',1100,1150],['bat',1220,1120],['bat',660,1130],['bat',300,1120],['bat',240,740],['bat',600,740],['bat',900,740],['bat',1180,420],['digger',760,1120],['digger',620,1110],['digger',220,1080],['digger',300,720],['digger',200,720],['digger',700,760],['digger',1080,740],['digger',1200,760],['digger',1120,390],['digger',560,360],['digger',800,360],['gunner',660,340]],
 janchi:[],nakdong:[['hare',680,560],['hare',700,1060],['hare',560,1020],['hare',960,200],['hare',1300,1120],['hare',760,720],['roe',620,700],['roe',900,1100],['roe',1000,560],['roe',1160,180],['boar',660,980],['boar',980,760],['boar',1360,1040],['wolf',1240,240],['wolf',1330,300]],
 daegu:[['hare',260,1060],['hare',560,700],['hare',980,860],['hare',1300,1000],['hare',1100,420],['roe',300,620],['roe',1020,380],['roe',1300,820],['roe',480,1040],['boar',540,760],['boar',1000,950],['boar',1240,1050],['boar',980,200],['wolf',1380,900],['wolf',1330,980],['wolf',1420,1010],['bandit',200,780],['bandit',150,860],['archer',240,900]],
 geumjeong:[['bat',560,1030],['bat',780,1040],['bat',330,960],['bat',400,850],['bat',240,800],['bat',250,560],['bat',360,500],['bat',980,900],['bat',1080,870],['bat',1130,960],['bat',1100,570],['bat',680,600],['wolf',560,580],['wolf',780,570],['wolf',1010,590],['bear',670,220]],
 town:[],hanyang:[],busan:[],tsushima:[],nagoya:[],ridge:[['hare',300,650],['hare',500,800],['hare',700,860],['hare',420,340],['hare',900,560],['hare',160,620],['roe',820,430],['roe',260,430],['roe',640,560],['boar',300,820],['boar',980,480],['boar',420,470],['boar',850,340],['wolf',300,210],['wolf',360,240],['wolf',760,200]],
 glen:[['wolf',470,820],['wolf',300,760],['wolf',260,700],['boar',820,850],['boar',980,690],['bandit',860,420],['bandit',960,440],['bandit',900,480],['bandit',930,570],['archer',800,390],['archer',1000,400],['chief',905,390],['tiger',400,310],['hare',620,860],['roe',700,520]]},
herbs:{jwasu:[[560,270],[240,400],[1320,470],[1040,230],[900,460]],bukcheon:[[440,420],[1300,1040],[600,860],[1080,760],[160,420],[960,200]],saejae:[[1200,960],[960,860],[560,1330],[760,420],[1000,520],[360,280]],tangeum:[[640,480],[1120,820],[1400,460],[660,1060],[1000,360]],namhan:[[1040,620],[600,480],[180,480],[960,980],[900,220]],palgong:[[180,880],[1220,860],[420,480],[980,480]],sanchae:[[260,980],[1180,920],[440,480]],pyegwang:[],janchi:[],nakdong:[[580,960],[1380,860],[900,560],[1180,1160],[660,790],[1290,200]],daegu:[[200,200],[1240,180],[700,980],[1440,560],[90,1000],[900,640]],geumjeong:[],tsushima:[[420,500],[620,700],[90,480],[1290,560],[560,580]],nagoya:[[560,430],[960,420],[60,700],[1440,700],[620,960]],town:[[60,700],[840,520]],hanyang:[[1330,1250],[40,1700],[640,1730],[1290,620]],busan:[[80,340],[1200,360],[420,800],[1290,880]],ridge:[[230,330],[130,560],[500,330],[350,800],[700,460],[1040,560],[900,200],[640,760],[240,900],[1080,880]],glen:[[120,420],[300,560],[560,300],[760,650],[1010,860],[400,860],[640,560],[160,820]]},
// 큰길로 오갈 수 있는 곳. m 은 지도 위 자리(%), at 은 도착하는 자리, say 는 고를 때 보이는 말
travel:{town:{n:'읍성 마을',m:[33.8, 38.7],at:[440,700],say:'처음 시작한 마을. 뒤편에 사냥터가 있어요.'},
 hanyang:{n:'한양',m:[30.4, 19.1],at:[900,1750],say:'궁궐과 종로 시전이 있는 도성이에요.'},
 busan:{n:'부산진',m:[66.8, 83.5],at:[690,60],say:'판옥선이 떠 있는 남쪽 바닷가 성이에요. 동쪽 부두에서 쓰시마로 가는 배가 떠요.'},
 jwasu:{n:'전라좌수영',m:[42.6, 92.5],at:[960,60],say:'남쪽 바다를 지키는 수군의 본영이에요. 거북선을 짓는 조선소가 있어요.'}},
// 뱃길. m 은 sea.png 안의 자리(%), at 은 배에서 내리는 자리. lane[i] 는 i 번째와 i+1 번째 항구를 잇는 길
sail:{jwasu:{n:'전라좌수영',m:[14.6,34],at:[890,1660],say:'거북선과 판옥선이 떠 있는 수군의 본영이에요.'},
 busan:{n:'부산진',m:[48.7,20.5],at:[1130,1300],say:'조선 남쪽 끝의 포구예요.'},
 tsushima:{n:'쓰시마',m:[52.5,62.2],at:[900,1300],say:'바다에 도리이가 선 섬이에요. 조선과 일본 사이 뱃길의 길목이에요.'},
 nagoya:{n:'나고야성',m:[71.8,93.5],at:[750,1710],say:'규슈 북쪽 바닷가에 선 오층 천수의 큰 성이에요.'}},
lane:[[[21.0,39.1],[28.6,40.1],[36.2,40.7],[43.8,36.7],[48.1,30.7],[51.0,24.7],[53.8,22.8]],[[53.8,22.8],[57.9,28.5],[61.4,34.5],[63.7,41.0],[63.9,48.0],[62.5,60.0]],[[62.5,60.0],[62.9,65.5],[72.1,66.0],[77.9,72.0],[78.5,80.0],[75.7,87.0]]],
// 마을 사람. sell 이 있으면 장사꾼
folk:[
 {id:'smith',n:'대장장이',x:330,y:398,wear:{hair:'hair_knot',hat:'band',top:'jeo_white',bottom:'baji',shoes:'straw',right:'w_mace'},say:'무기마다 자라는 숙련이 따로야. 이것저것 써 보고 손에 맞는 걸 골라.',sell:['w_club','w_dagger','w_sword','w_spear','l_bow','m_dao','w_mace','w_gun','w_musket','l_shield','ar_paper','helm_paper','ar_lam','helm_lam','ar_mail','ar_stud','ar_navy','helm_stud','ar_brass','helm_brass']},
 {id:'cook',n:'주모',x:540,y:752-18,wear:{hair:'hair_bun',top:'jeo_yellow',bottom:'chima_navy',shoes:'flower'},say:'잡은 건 여기다 팔아. 고기는 구워 먹으면 기운이 나고.',sell:['roast','tea','stew']},
 {id:'cloth',n:'포목장수',x:560,y:470,wear:{hair:'hair_c',top:'jeo_pink',bottom:'chima_red',shoes:'flower'},say:'고운 옷 보고 가요. 옷은 마음에 드는 걸로 입으면 돼요.',sell:['baji','soldier','robe_blue','robe_red','gunbok','jeo_white','jeo_yellow','jeo_pink','jeo_black','chima_red','chima_pink','chima_navy','sash_blue','sash_red','gat','jeonrip','band','straw','boots','flower']},
 {id:'guard',n:'문지기 병졸',x:394,y:300,wear:{hair:'hair_knot',hat:'helm_lam',top:'soldier',sash:'sash_blue',shoes:'straw',right:'w_spear'},say:'성문 밖이 뒷산이야. 짐승이 몸을 낮추면 달려든다는 뜻이니 옆으로 비켜. 한양이나 부산진에 가려면 남쪽 길 끝까지 가면 돼.'},
 {id:'scholar',n:'선비',x:500,y:600,r:30,wear:{hair:'hair_knot',hat:'gat',top:'robe_blue',sash:'sash_red',shoes:'boots'},say:'검과 춤을 함께 익힌 이만 펼치는 검무가 있다 들었소.'},
 {id:'girl',n:'댕기머리 처녀',x:480,y:370,r:40,wear:{hair:'hair_braid',top:'jeo_white',bottom:'chima_pink',shoes:'flower'},say:'춤 잘 추는 사람 보면 괜히 말 걸고 싶어져요.'},
 // 한양 사람
 {at:'hanyang',id:'hy_silk',n:'비단전 상인',x:120,y:1022,wear:{hair:'hair_knot',hat:'gat',top:'robe_red',sash:'sash_blue',shoes:'boots'},say:'종로 시전에서 제일가는 비단이오. 옷감은 만져 보고 고르시오.',sell:['robe_blue','robe_red','gunbok','jeo_white','jeo_yellow','jeo_pink','jeo_black','baji','chima_red','chima_pink','chima_navy','sash_blue','sash_red','gat','jeonrip','boots','flower']},
 {at:'hanyang',id:'hy_iron',n:'철물전 상인',x:1072,y:1022,wear:{hair:'hair_h',hat:'band',top:'jeo_black',bottom:'baji',shoes:'straw',right:'w_mace'},say:'칼이든 갑옷이든 쇠로 된 건 다 있소. 팔러 온 거면 그것도 좋고.',sell:['w_sword','w_spear','m_dao','w_mace','w_gun','w_musket','l_bow','l_shield','ar_mail','ar_stud','ar_navy','ar_brass','helm_lam','helm_stud','helm_brass']},
 {at:'hanyang',id:'hy_med',n:'약재상',x:752,y:1022,wear:{hair:'hair_c',top:'jeo_yellow',bottom:'chima_navy',shoes:'flower'},say:'산에서 캔 약초는 제값을 쳐 드려요. 먼 길 가기 전에 탕약도 챙기고요.',sell:['tea','herb']},
 {at:'hanyang',id:'hy_inn',n:'국밥집 주모',x:1086,y:1712,wear:{hair:'hair_bun',top:'jeo_white',bottom:'chima_red',shoes:'straw'},say:'문밖 주막이 제일 싸고 푸짐해요. 성안에서 먹으면 두 배는 받지.',sell:['roast','stew','tea']},
 {at:'hanyang',id:'hy_gate',n:'광화문 수문장',x:452,y:530,wear:{hair:'hair_knot',hat:'helm_brass',top:'robe_red',armor:'ar_brass',shoes:'boots',right:'w_spear'},say:'여기부터는 임금님이 계신 궁궐이다. 부르심이 없으면 들어갈 수 없다. 다만 오늘 밤 잔치에 춤꾼이 모자라니, 춤 숙련이 다섯은 되는 이라면 들여보내 주마.',party:5},
 {at:'hanyang',id:'hy_gate2',n:'광화문 병졸',x:548,y:530,wear:{hair:'hair_knot',hat:'helm_lam',top:'soldier',sash:'sash_blue',shoes:'straw',right:'w_spear'},say:'하루 종일 서 있으면 해태가 웃는 것처럼 보인다니까.'},
 {at:'hanyang',id:'hy_south',n:'숭례문 문지기',x:850,y:1592,wear:{hair:'hair_knot',hat:'jeonrip',top:'soldier',sash:'sash_red',shoes:'boots',right:'w_spear'},say:'종루에서 종이 울리면 문을 닫는다. 큰길 끝까지 내려가면 남한강을 따라 충주, 문경새재로 이어진다.'},
 {at:'hanyang',id:'hy_clerk',n:'호조 관리',x:700,y:905,r:46,wear:{hair:'hair_knot',hat:'gat',top:'robe_blue',sash:'sash_red',shoes:'boots'},say:'세금 장부가 산더미라 밥 먹을 틈도 없소.'},
 {at:'hanyang',id:'hy_bell',n:'종지기',x:940,y:1030,r:24,wear:{hair:'hair_h',hat:'band',top:'jeo_white',bottom:'baji',shoes:'straw'},say:'이 종은 밤에 스물여덟 번, 새벽에 서른세 번 울려요. 한 번도 빼먹은 적이 없지요.'},
 {at:'hanyang',id:'hy_kid',n:'개천가 아이',x:860,y:1250,r:60,wear:{hair:'hair_braid',top:'jeo_yellow',bottom:'baji',shoes:'straw'},say:'다리 밑에 물고기 진짜 많아요. 잡으면 엄마한테 혼나지만요.'},
 {at:'hanyang',id:'hy_lady',n:'장 보러 온 아낙',x:330,y:1052,r:60,wear:{hair:'hair_bun',top:'jeo_pink',bottom:'chima_navy',shoes:'flower'},say:'왼쪽은 비단이랑 무명, 오른쪽은 쌀하고 약이에요. 쇠붙이는 종루 지나서 있고요.'},
 {at:'hanyang',id:'hy_schol',n:'북촌 선비',x:1110,y:800,r:40,wear:{hair:'hair_knot',hat:'gat',top:'robe_blue',shoes:'boots'},say:'과거를 보러 올라왔다가 벌써 삼 년이 지났구려.'},
 // 부산진 사람
 {at:'busan',id:'bs_fish',n:'생선 장수',x:210,y:946,wear:{hair:'hair_bun',top:'jeo_yellow',bottom:'chima_navy',shoes:'straw'},say:'새벽에 들어온 놈들이라 싱싱해요. 말린 건 먼 길 갈 때 좋고.',sell:['dried','roast']},
 {at:'busan',id:'bs_inn',n:'포구 주모',x:470,y:1108,wear:{hair:'hair_c',top:'jeo_pink',bottom:'chima_red',shoes:'straw'},say:'배 타기 전에 든든히 먹고 가요. 뱃멀미엔 뜨끈한 탕이 최고니까.',sell:['stew','roast','dried','tea']},
 {at:'busan',id:'bs_wae',n:'왜관 통사',x:1118,y:1126,wear:{hair:'hair_knot',hat:'gat',top:'robe_blue',sash:'sash_red',shoes:'boots'},say:'나는 왜관에서 말을 옮기는 사람이오. 바다 건너온 조총도 구해 줄 수 있소.',sell:['w_musket','m_dao']},
 {at:'busan',id:'bs_med',n:'약초 장수',x:806,y:1112,wear:{hair:'hair_h',hat:'band',top:'jeo_white',bottom:'baji',shoes:'straw'},say:'바닷바람 맞고 자란 약초는 향이 진해.',sell:['herb','tea']},
 {at:'busan',id:'bs_off',n:'부산진 군관',x:1040,y:640,wear:{hair:'hair_knot',hat:'helm_stud',top:'robe_blue',armor:'ar_navy',shoes:'boots',right:'w_sword'},say:'활은 숨을 고르고 놓아야 한다. 과녁 한가운데를 노려라.'},
 {at:'busan',id:'bs_s1',n:'활 쏘는 군졸',x:970,y:680,wear:{hair:'hair_knot',hat:'jeonrip',top:'soldier',sash:'sash_blue',shoes:'straw',left:'l_bow',back:'b_quiver'},say:'오늘은 열 발 쏴서 여덟 발 맞혔어!'},
 {at:'busan',id:'bs_gate',n:'남문 문지기',x:652,y:880,wear:{hair:'hair_knot',hat:'helm_lam',top:'soldier',sash:'sash_red',shoes:'straw',right:'w_spear'},say:'문밖은 포구다. 왜관 앞에서는 말썽 부리지 말고.'},
 {at:'busan',id:'bs_navy',n:'수군',x:430,y:1240,wear:{hair:'hair_knot',hat:'jeonrip',top:'robe_red',sash:'sash_blue',shoes:'boots'},say:'저 큰 배가 판옥선이야. 이 층 배라서 적이 쉽게 못 올라와.'},
 {at:'busan',id:'bs_old',n:'늙은 어부',x:720,y:1330,wear:{hair:'hair_h',top:'jeo_white',bottom:'baji',shoes:'straw'},say:'날이 맑으면 저 너머로 쓰시마가 보인다네. 동쪽 부두 끝에서 배를 타면 건너갈 수 있지.'},
 {at:'busan',id:'bs_kid',n:'포구 아이',x:330,y:1176,r:60,wear:{hair:'hair_braid',top:'jeo_yellow',bottom:'baji',shoes:'straw'},say:'모래밭에서 조개 주웠어요. 보여 줄까요?'},
 {at:'busan',id:'bs_wife',n:'그물 깁는 아낙',x:610,y:1186,r:20,wear:{hair:'hair_bun',top:'jeo_white',bottom:'chima_pink',shoes:'straw'},say:'그물은 매일 손봐야 해요. 하루만 쉬어도 구멍이 나거든요.'},
 {at:'busan',id:'bs_horse',n:'마부',x:734,y:150,horse:1,r:0,wear:{hair:'hair_h',hat:'band',top:'jeo_yellow',bottom:'baji',shoes:'straw'},say:'북쪽 길로 걸어 나가면 낙동강 갈대밭이고, 더 가면 대구, 상주, 문경새재, 충주를 지나 한양이오. 걷기 힘들면 내 말을 타고 가시오.'},
 // 낙동강 갈대밭
 {at:'nakdong',id:'nd_inn',n:'강가 주막 주모',x:1222,y:646,rest:5,r:0,wear:{hair:'hair_bun',top:'jeo_yellow',bottom:'chima_navy',shoes:'straw'},say:'북쪽으로 가면 대구, 남쪽으로 가면 부산진이에요. 다리 건너 갈대밭엔 늑대가 나오니 쉬었다 가요.',sell:['roast','stew','tea','dried']},
 {at:'nakdong',id:'nd_herb',n:'약초꾼',x:1350,y:842,r:0,wear:{hair:'hair_h',hat:'band',top:'jeo_white',bottom:'baji',shoes:'straw'},say:'저 굴이 금정산 돌굴이오. 입구엔 박쥐뿐인데 맨 안쪽에 커다란 곰이 산다오. 먹을 걸 넉넉히 챙겨 들어가시오.',sell:['tea','herb']},
 {at:'nakdong',id:'nd_boat',n:'강 어부',x:560,y:856,r:0,wear:{hair:'hair_knot',top:'jeo_white',bottom:'baji',shoes:'straw',back:'j_mino'},say:'바람 불면 갈대 소리가 물소리보다 커요. 그 속에 꽃사슴이 숨어 있지요.'},
 // 대구 분지 들
 {at:'daegu',id:'dg_inn',n:'들길 주막 주모',x:1290,y:584,rest:5,r:0,wear:{hair:'hair_c',top:'jeo_pink',bottom:'chima_red',shoes:'flower'},say:'분지라 봄볕이 벌써 따가워요. 앉아서 시원한 것 한 잔 하고 가요.',sell:['roast','stew','tea','dried']},
 {at:'daegu',id:'dg_farm',n:'보리밭 농부',x:640,y:600,r:40,wear:{hair:'hair_h',hat:'band',top:'jeo_white',bottom:'baji',shoes:'straw'},say:'멧돼지가 보리밭을 다 파헤쳐 놨소. 잡아 주면 더 바랄 게 없겠는데.'},
 {at:'daegu',id:'dg_old',n:'정자 노인',x:470,y:372,r:20,wear:{hair:'hair_knot',hat:'gat',top:'jeo_white',bottom:'baji',shoes:'straw'},say:'서쪽 샛길 끝에는 산적이 진을 쳤네. 활 쏘는 놈까지 있으니 조심하게.'},
 {at:'daegu',id:'dg_girl',n:'나물 캐는 처녀',x:900,y:690,r:50,wear:{hair:'hair_braid',top:'jeo_yellow',bottom:'chima_pink',shoes:'straw'},say:'동쪽 밭 너머는 늑대가 있어서 못 가요. 냉이가 많은데 아까워요.'},
 {at:'hanyang',id:'hy_horse',n:'마부',x:960,y:1600,horse:1,r:0,wear:{hair:'hair_h',hat:'band',top:'jeo_yellow',bottom:'baji',shoes:'straw'},say:'부산진이든 읍성 마을이든 하루면 닿소. 걸어가려면 이 길로 쭉 내려가면 되고.'},
 {at:'daegu',id:'dg_monk',n:'떠돌이 스님',x:1400,y:240,r:0,wear:{hair:'hair_h',top:'robe_blue',shoes:'straw'},say:'동쪽 길 끝이 팔공산 폐사라네. 밤이 되면 흰 늑대가 큰 법당 앞을 지킨다 하더군.'},
 // 상주 북천 들
 {at:'bukcheon',id:'bk_inn',n:'북천 주막 주모',x:1200,y:924,rest:5,r:0,wear:{hair:'hair_bun',top:'jeo_white',bottom:'chima_red',shoes:'straw'},say:'북쪽이 문경새재예요. 고개 위쪽엔 산적 산채가 있으니 여기서 든든히 먹고 가요.',sell:['roast','stew','tea','dried']},
 {at:'bukcheon',id:'bk_farm',n:'모내는 농부',x:560,y:900,r:20,wear:{hair:'hair_h',hat:'band',top:'jeo_white',bottom:'baji',shoes:'straw'},say:'논에 하늘이 비치면 꼭 구름에 모를 심는 것 같다니까.'},
 {at:'bukcheon',id:'bk_wife',n:'새참 나르는 아낙',x:850,y:900,r:40,wear:{hair:'hair_bun',top:'jeo_pink',bottom:'chima_navy',shoes:'straw'},say:'서쪽 샛길 끝에는 늑대가 모여 살아요. 혼자 가지 마세요.'},
 // 문경새재
 {at:'saejae',id:'sj_g1',n:'주흘관 문지기',x:660,y:792,r:0,wear:{hair:'hair_knot',hat:'helm_lam',top:'soldier',sash:'sash_red',shoes:'straw',right:'w_spear'},say:'이 문을 지나야 고개를 넘는다. 넘어서 왼쪽 샛길로 가면 산적 산채니 조심해라.'},
 {at:'saejae',id:'sj_g2',n:'주흘관 군관',x:750,y:792,r:0,wear:{hair:'hair_knot',hat:'helm_stud',top:'robe_blue',armor:'ar_stud',shoes:'boots',right:'w_sword'},say:'산채에는 활잡이가 많다. 한꺼번에 덤비지 말고 하나씩 끌어내라.'},
 {at:'saejae',id:'sj_schol',n:'과거 보러 가는 선비',x:1040,y:940,r:20,wear:{hair:'hair_knot',hat:'gat',top:'jeo_white',bottom:'baji',shoes:'straw'},say:'폭포 소리를 듣고 있으니 외운 글귀가 다 달아나는구려.'},
 // 충주 탄금대
 {at:'tangeum',id:'tg_inn',n:'강변 주막 주모',x:1262,y:924,rest:5,r:0,wear:{hair:'hair_c',top:'jeo_yellow',bottom:'chima_navy',shoes:'flower'},say:'북쪽 바위굴은 쇠 캐던 폐광이에요. 요즘은 도굴꾼들이 총까지 들고 들어앉았대요.',sell:['roast','stew','tea','dried']},
 {at:'tangeum',id:'tg_gayo',n:'가야금 타는 여인',x:600,y:590,r:0,wear:{hair:'hair_braid',top:'jeo_pink',bottom:'chima_pink',shoes:'flower'},say:'이 바위에서 가야금을 타면 강물이 따라 울어요. 그래서 탄금대라 부른답니다.'},
 {at:'tangeum',id:'tg_miner',n:'늙은 광부',x:1180,y:396,r:0,wear:{hair:'hair_h',hat:'band',top:'jeo_black',bottom:'baji',shoes:'straw',right:'w_mace'},say:'굴은 세 층이야. 맨 위층 두목은 조총을 겨누니, 느낌표가 뜨면 옆으로 비켜.'},
 // 남한강 들길
 {at:'namhan',id:'nh_inn',n:'꽃길 주막 주모',x:290,y:436,rest:5,r:0,wear:{hair:'hair_bun',top:'jeo_pink',bottom:'chima_red',shoes:'flower'},say:'여기서 북쪽으로 조금만 가면 한양이에요. 꽃이 좋을 때 오셨네요.',sell:['roast','stew','tea','dried']},
 {at:'namhan',id:'nh_boat',n:'돛배 사공',x:1060,y:700,r:0,wear:{hair:'hair_knot',top:'jeo_white',bottom:'baji',shoes:'straw',back:'j_mino'},say:'충주에서 쌀을 싣고 한양까지 물길로 이틀이오. 바람만 잘 타면 하루지.'},
 {at:'namhan',id:'nh_girl',n:'꽃 따는 처녀',x:700,y:600,r:40,wear:{hair:'hair_braid',top:'jeo_yellow',bottom:'chima_pink',shoes:'flower'},say:'유채밭 뒤쪽에는 산적이 숨어 있어요. 꽃길로만 다니세요.'},
 // 궁궐 잔치 마당
 {at:'janchi',id:'jc_host',n:'잔치 맡은 관리',x:760,y:980,r:0,wear:{hair:'hair_knot',hat:'gat',top:'robe_red',sash:'sash_blue',shoes:'boots'},say:'붉은 자리 위에서 춤을 추시게. 보는 이가 많을수록 호감도도 엽전도 많이 받을 걸세.'},
 {at:'janchi',id:'jc_d1',n:'궁중 무희',x:620,y:720,r:24,wear:{hair:'hair_braid',top:'jeo_pink',bottom:'chima_red',shoes:'flower'},say:'소매 끝까지 숨을 실어야 춤이 살아요.'},
 {at:'janchi',id:'jc_d2',n:'궁중 무희',x:740,y:720,r:24,wear:{hair:'hair_braid',top:'jeo_yellow',bottom:'chima_pink',shoes:'flower'},say:'같이 추실래요? 등불이 켜지면 자리가 더 붉어 보여요.'},
 {at:'janchi',id:'jc_m1',n:'북 치는 악사',x:540,y:590,r:0,wear:{hair:'hair_knot',hat:'jeonrip',top:'robe_red',sash:'sash_blue',shoes:'boots'},say:'둥, 둥, 덕. 발을 내 북소리에 맞춰 보시오.'},
 {at:'janchi',id:'jc_m2',n:'북 치는 악사',x:820,y:590,r:0,wear:{hair:'hair_knot',hat:'jeonrip',top:'robe_red',sash:'sash_blue',shoes:'boots'},say:'잔치가 끝날 때까지 북은 쉬지 않소.'},
 {at:'janchi',id:'jc_g1',n:'구경 온 대감',x:470,y:810,r:0,wear:{hair:'hair_knot',hat:'gat',top:'robe_blue',sash:'sash_red',shoes:'boots'},say:'오랜만에 눈이 호강하는구먼.'},
 {at:'janchi',id:'jc_g2',n:'구경 온 마님',x:890,y:810,r:0,wear:{hair:'hair_bun',top:'jeo_yellow',bottom:'chima_navy',shoes:'flower'},say:'등불 아래 벚꽃이라니, 오늘 밤은 잊지 못하겠어요.'},
 {at:'janchi',id:'jc_cook',n:'수라간 상궁',x:470,y:910,r:0,wear:{hair:'hair_bun',top:'jeo_white',bottom:'chima_navy',shoes:'flower'},say:'잔칫상에서 남은 음식이에요. 값은 조금만 받을게요.',sell:['roast','stew','tea']},
 // 뱃사공과 바다 건너 사람들
 {at:'busan',id:'bs_ferry',n:'뱃사공',x:1076,y:1182,ferry:1,r:0,wear:{hair:'hair_h',top:'jeo_black',bottom:'baji',shoes:'straw'},say:'쓰시마까지 하루, 거기서 나고야성까지 또 하루. 바람만 좋으면 금방이지.'},
 {at:'tsushima',id:'ts_ferry',n:'쓰시마 뱃사공',x:842,y:1184,ferry:1,r:0,wear:{hair:'j_hair_mage',top:'j_hita_blue',bottom:'j_bag_blue',shoes:'j_zori'},say:'부산진으로 갈 거요, 나고야성으로 갈 거요? 어디든 태워 드리지.'},
 {at:'nagoya',id:'ng_ferry',n:'나고야 뱃사공',x:690,y:1584,ferry:1,r:0,wear:{hair:'j_hair_mage',top:'j_hita_black',bottom:'j_bag_brown',shoes:'j_zori'},say:'큰 배 사이로 빠져나가는 게 제일 어렵다니까. 자, 어디로 갈까?'},
 {at:'tsushima',id:'ts_inn',n:'주막 아주머니',x:700,y:890,wear:{hair:'j_hair_furi',top:'j_haori',bottom:'j_hak_red',sash:'j_obi',shoes:'j_zori'},say:'배에서 내리면 다들 여기부터 와요. 따끈한 주먹밥이 있거든요.',sell:['onigiri','roast','tea']},
 {at:'tsushima',id:'ts_fish',n:'생선 가게 주인',x:790,y:1132,wear:{hair:'j_hair_mage',top:'j_hita_blue',bottom:'j_bag_brown',shoes:'j_zori'},say:'쓰시마 바다는 물살이 세서 생선 살이 단단해요.',sell:['dried','onigiri']},
 {at:'tsushima',id:'ts_cloth',n:'포목점 주인',x:1060,y:892,wear:{hair:'hair_h',top:'j_haori',bottom:'j_hak_stripe',shoes:'j_zori',right:'m_fan'},say:'바다 건너온 분이라면 하오리 한 벌쯤은 있어야죠.',sell:['j_haori','j_kami_gray','j_kami_teal','j_hita_blue','j_hak_stripe','j_hak_gray','j_hak_teal','j_bag_blue','j_bag_brown','j_obi','j_zori','j_mino','m_fan','j_eboshi','j_hair_mage']},
 {at:'tsushima',id:'ts_sword',n:'칼 장인',x:1040,y:1112,wear:{hair:'j_hair_mage',top:'j_hita_black',bottom:'j_hak_gray',sash:'j_two',shoes:'j_zori'},say:'잘 벼린 칼은 힘을 빼고 그어야 든다네. 손에 쥐어 보게.',sell:['j_katana','j_yari','j_yumi','j_saya','j_two']},
 {at:'tsushima',id:'ts_med',n:'약방 주인',x:1184,y:1114,wear:{hair:'j_hair_furi',top:'j_miko',bottom:'j_hak_teal',shoes:'j_zori'},say:'섬 약초는 바람을 견디느라 뿌리가 깊어요.',sell:['herb','tea']},
 {at:'tsushima',id:'ts_miko',n:'무녀',x:300,y:690,wear:{hair:'j_hair_miko',top:'j_miko',bottom:'j_hak_red',shoes:'j_zori'},say:'바다에 선 도리이는 배를 타고 오는 신을 맞는 문이에요. 해 질 녘이 가장 예뻐요.'},
 {at:'tsushima',id:'ts_miko2',n:'어린 무녀',x:360,y:850,r:40,wear:{hair:'j_hair_miko',top:'j_chihaya',bottom:'j_hak_red',shoes:'j_zori'},say:'도리이 사이로 고깃배가 지나가면 좋은 일이 생긴대요.'},
 {at:'tsushima',id:'ts_g1',n:'저택 문지기',x:846,y:548,r:0,wear:{hair:'j_hair_mage',hat:'j_helm_red',top:'j_hita_blue',bottom:'j_bag_brown',armor:'j_ar_indigo',shoes:'j_sune',right:'j_yari'},say:'도주님 댁이다. 마당 구경은 괜찮지만 큰 소리는 내지 마라.'},
 {at:'tsushima',id:'ts_g2',n:'저택 문지기',x:954,y:548,r:0,wear:{hair:'j_hair_mage',hat:'j_helm_red',top:'j_hita_blue',bottom:'j_bag_brown',armor:'j_ar_indigo',shoes:'j_sune',right:'j_yari'},say:'배가 들어오면 깃발부터 확인하지. 그게 내 일이야.'},
 {at:'tsushima',id:'ts_steward',n:'저택 집사',x:1010,y:420,wear:{hair:'j_hair_mage',top:'j_kami_teal',bottom:'j_hak_teal',sash:'j_two',shoes:'j_zori'},say:'이 섬은 조선과 일본 사이에서 살아온 곳이오. 양쪽 말을 다 아는 이가 많지요.'},
 {at:'tsushima',id:'ts_tong',n:'조선말 통역',x:980,y:945,wear:{hair:'hair_h',top:'j_kami_gray',bottom:'j_hak_gray',shoes:'j_zori',right:'m_fan'},say:'조선에서 오셨어요? 반가워요. 말이 막히면 저를 찾으세요.'},
 {at:'tsushima',id:'ts_girl',n:'꽃구경 온 아가씨',x:1130,y:650,r:60,wear:{hair:'j_hair_furi',top:'j_furisode',shoes:'j_zori'},say:'섬 벚꽃은 바닷바람에 금방 져요. 그래서 더 고와요.'},
 {at:'tsushima',id:'ts_kid',n:'섬 아이',x:560,y:672,r:70,wear:{hair:'hair_h',top:'j_hita_red',bottom:'j_bag_blue',shoes:'j_zori'},say:'저기 삼나무 숲에는 살쾡이가 살아요. 진짜로 봤어요!'},
 {at:'tsushima',id:'ts_old',n:'늙은 어부',x:610,y:1140,wear:{hair:'j_hair_mage',top:'j_hita_black',bottom:'j_bag_brown',shoes:'j_zori',back:'j_mino'},say:'맑은 날엔 북쪽 산에서 조선 땅이 보인다오.'},
 {at:'nagoya',id:'ng_tea',n:'찻집 주인',x:634,y:1292,wear:{hair:'j_hair_furi',top:'j_haori',bottom:'j_hak_red',sash:'j_obi',shoes:'j_zori'},say:'진영 구경은 힘들죠? 앉아서 차 한 잔 하고 가세요.',sell:['onigiri','tea','stew','roast']},
 {at:'nagoya',id:'ng_gun',n:'조총 장사꾼',x:866,y:1292,wear:{hair:'j_hair_mage',top:'j_hita_red',bottom:'j_bag_brown',sash:'j_obi',shoes:'j_zori',right:'w_musket'},say:'방아쇠는 숨을 참고 살며시 당기는 거요. 값은 비싸도 값어치를 하지.',sell:['w_musket','w_gun']},
 {at:'nagoya',id:'ng_sword',n:'칼 가게 주인',x:330,y:1556,wear:{hair:'j_hair_mage',top:'j_haori',bottom:'j_hak_gray',sash:'j_two',shoes:'j_zori'},say:'전국에서 칼 잘 쓰는 사람은 다 이 성으로 모였다오.',sell:['j_katana','j_yari','j_yumi','j_saya','j_two']},
 {at:'nagoya',id:'ng_armor',n:'갑옷 장인',x:484,y:1558,wear:{hair:'j_hair_mage',top:'j_hita_black',bottom:'j_bag_brown',shoes:'j_zori'},say:'투구 장식은 멀리서도 나를 알아보게 하는 얼굴이지. 마음에 드는 뿔을 골라 보게.',sell:['j_ar_indigo','j_ar_green','j_ar_red','j_ar_black','j_ar_scale','j_ar_white','j_ar_silver','j_helm_red','j_helm_moon','j_helm_antler','j_helm_kuwa','j_helm_white','j_helm_silver','j_sune','j_sune_gold','j_hita_red','j_hita_blue','j_hita_black','j_bag_red']},
 {at:'nagoya',id:'ng_cloth',n:'비단옷 상인',x:890,y:1558,wear:{hair:'j_hair_furi',top:'j_uchi',shoes:'j_zori'},say:'교토에서 갓 내려온 비단이에요. 햇빛에 비춰 보세요.',sell:['j_furisode','j_uchi','j_soku_black','j_soku_red','j_hak_white','j_hak_red','j_miko','j_chihaya','j_hirao','j_obi','j_kanmuri','j_kutsu','j_zori','j_shaku','m_fan','j_cape','j_hair_furi','j_hair_miko']},
 {at:'nagoya',id:'ng_med',n:'약방 주인',x:1032,y:1558,wear:{hair:'j_hair_miko',top:'j_miko',bottom:'j_hak_teal',shoes:'j_zori'},say:'사람이 많이 모이면 배탈도 많아져요. 약 하나 챙겨 가세요.',sell:['tea','herb']},
 {at:'nagoya',id:'ng_g1',n:'큰 문 문지기',x:694,y:1118,r:0,wear:{hair:'j_hair_mage',hat:'j_helm_red',top:'j_hita_red',bottom:'j_bag_brown',armor:'j_ar_indigo',shoes:'j_sune',right:'j_yari'},say:'위로 올라가면 황금 다실이 있다. 만지지는 마라.'},
 {at:'nagoya',id:'ng_g2',n:'큰 문 문지기',x:806,y:1118,r:0,wear:{hair:'j_hair_mage',hat:'j_helm_red',top:'j_hita_red',bottom:'j_bag_brown',armor:'j_ar_indigo',shoes:'j_sune',right:'j_yari'},say:'천수까지 가려면 문을 하나 더 지나야 한다.'},
 {at:'nagoya',id:'ng_master',n:'차 스승',x:404,y:884,r:20,wear:{hair:'j_hair_mage',top:'j_kami_gray',bottom:'j_hak_gray',shoes:'j_zori',right:'m_fan'},say:'벽도 기둥도 찻그릇도 모두 금이라오. 그래도 차 맛은 물이 정하지요.'},
 {at:'nagoya',id:'ng_lady',n:'어전의 아씨',x:1060,y:884,r:30,wear:{hair:'j_hair_furi',top:'j_uchi',shoes:'j_zori'},say:'금병풍에 그린 소나무가 꼭 살아 있는 것 같지요?'},
 {at:'nagoya',id:'ng_noble',n:'교토에서 온 귀족',x:1210,y:886,r:20,wear:{hair:'j_hair_mage',hat:'j_kanmuri',top:'j_soku_black',bottom:'j_hak_white',sash:'j_hirao',shoes:'j_kutsu',right:'j_shaku'},say:'교토에 비하면 바람이 거칠구려. 허나 바다 경치만은 이쪽이 낫소.'},
 {at:'nagoya',id:'ng_gen',n:'본성 대장',x:820,y:540,r:30,wear:{hair:'j_hair_mage',hat:'j_helm_kuwa',top:'j_hita_red',bottom:'j_bag_red',armor:'j_ar_red',shoes:'j_sune_gold',left:'j_yumi',back:'j_fanarrow'},say:'오층 천수를 가까이서 본 소감이 어떤가. 고개가 아플 게다.'},
 {at:'nagoya',id:'ng_moon',n:'초승달 투구 무장',x:318,y:1420,r:30,wear:{hair:'j_hair_mage',hat:'j_helm_moon',top:'j_hita_black',bottom:'j_bag_brown',armor:'j_ar_black',shoes:'j_sune',right:'j_katana',left:'j_saya'},say:'진막의 무늬를 보면 누구의 진영인지 알 수 있지.'},
 {at:'nagoya',id:'ng_red',n:'붉은 진영 무장',x:506,y:1420,r:30,wear:{hair:'j_hair_mage',hat:'j_helm_white',top:'j_hita_black',bottom:'j_bag_red',armor:'j_ar_white',shoes:'j_sune_gold',right:'j_katana'},say:'저 앞바다의 큰 배가 안택선이다. 바다 위의 성이라고들 하지.'},
 {at:'nagoya',id:'ng_deer',n:'사슴뿔 투구 무장',x:994,y:1420,r:30,wear:{hair:'j_hair_mage',hat:'j_helm_antler',top:'j_hita_black',bottom:'j_bag_brown',armor:'j_ar_scale',sash:'j_two',shoes:'j_sune',right:'j_katana'},say:'긴 창을 다루고 싶으면 먼저 한 걸음 물러서는 법부터 배워라.'},
 {at:'nagoya',id:'ng_silver',n:'은빛 갑옷 장수',x:1182,y:1420,r:30,wear:{hair:'j_hair_mage',hat:'j_helm_silver',top:'j_hita_black',bottom:'j_bag_brown',armor:'j_ar_silver',shoes:'j_sune',right:'j_katana',back:'j_cape'},say:'이 갑옷은 바다 건너 남쪽 나라에서 온 걸 고쳐 만들었지. 조총 알도 비껴간다네.'},
 {at:'nagoya',id:'ng_por',n:'짐꾼',x:560,y:1580,r:60,wear:{hair:'hair_h',top:'j_hita_blue',bottom:'j_bag_blue',shoes:'j_zori'},say:'쌀가마가 끝도 없이 들어와요. 허리가 남아나질 않네.'},
 {at:'nagoya',id:'ng_kid',n:'성 아랫마을 아이',x:900,y:1190,r:80,wear:{hair:'hair_h',top:'j_hita_red',bottom:'j_bag_brown',shoes:'j_zori'},say:'깃발이 몇 개인지 세어 봤는데 서른 개에서 까먹었어요.'}],
start:{m:{hair:'hair_knot',top:'jeo_white',bottom:'baji',shoes:'straw'},f:{hair:'hair_braid',top:'jeo_yellow',bottom:'chima_red',shoes:'flower'}}};
// 자라는 데 필요한 양. 동민의 결정: 99에서 100은 1에서 99까지를 모두 더한 만큼, 90부터는 한 레벨마다 크게 어려워진다
const GROW=(()=>{
 const hill=(from,f,whole)=>{const t=[];let sum=0;for(let i=from;i<99;i++){t[i]=f(i)*(i>89?1.33**(i-89):1);if(whole)t[i]=Math.round(t[i]);sum+=t[i]}t[99]=sum;t[100]=Infinity;return t},ab={};
 return{
  xp:hill(1,l=>(4+1.2*l+.062*l*l)*RULES.foe(l).xp,1),   // 비슷한 상대 몇 명 x 그 상대의 경험치
  sk:hill(1,l=>1.3*(1.5+l*.02+l*l*.05)),   // 100까지 약 9만 번(동민의 결정)
  ab:k=>ab[k]??=hill(0,a=>{const e=RULES.abEase[k]??1;return((2.5+a*.7)*Math.max(.3,e)+.009*a**2.6*e)*RULES.abScale})}})();
// ---------- 오의: 스킬 100레벨에 열린다. 숫자는 그 스킬 한 대의 피해에 곱하는 값 ----------
// r 은 닿는 거리, mul 은 덧붙는 타격의 세기. 이름과 설명과 그림은 ogi.js, 움직임은 game.js 의 cast
RULES.ogi={at:100,s_sword:{mul:2.4,r:84},s_dance:{mul:1.8,r:116,stun:2.5},s_blade:{mul:.55},s_dagger:{mul:.75,n:3},s_spear:{mul:2.4,r:86,stun:1.5},s_blunt:{mul:.4,r:[112,150,190]},s_bow:{mul:.42,r:66,n:6},s_gun:{mul:.3,r:50},s_fist:{mul:3,l:175,w:24,stun:1.2}};
