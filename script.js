/* ---------- 1. YARDIMCILAR ---------- */
const $=id=>document.getElementById(id);
const val=id=>+$(id).value;
const KONU=[`İki Boyutta Hareket`,`Newton'un Hareket Kanunları`,`İş, Güç ve Enerjinin Korunumu`,`Momentum`,`Dönme Hareketi`];

/* Matematik yazımı: @f{pay}{payda}  @r{kök}  @v{vektör}  _alt  ^üst  "düz yazı" */
const HARF=/[\p{L}\p{M}]+/uy,FONK=/sin|cos|tan/y;
function M(s){
  let i=0,o='';
  const al=()=>{
    if(s[i]!=='{')return M(s[i++]||'');
    let d=1,j=++i;
    while(d&&j<s.length){if(s[j]==='{')d++;if(s[j]==='}')d--;j++}
    const r=s.slice(i,j-1);i=j;return M(r)};
  while(i<s.length){
    const c=s[i];let m;
    if(c==='@'){
      const k=s[i+1];i+=2;const a=al();
      if(k==='f'){const b=al();o+=`<span class="fr"><span>${a}</span><span>${b}</span></span>`}
      else if(k==='r')o+=`<span class="rt">√<span>${a}</span></span>`;
      else o+=`<span class="vc">${a}</span>`}
    else if(c==='_'||c==='^'){i++;const t=c==='_'?'sub':'sup';o+=`<${t}>${al()}</${t}>`}
    else if(c==='"'){let j=s.indexOf('"',i+1);if(j<0)j=s.length;o+=`<span>${s.slice(i+1,j)}</span>`;i=j+1}
    else if(FONK.lastIndex=i,m=FONK.exec(s)){o+=m[0];i+=m[0].length}
    else if(HARF.lastIndex=i,m=HARF.exec(s)){const w=m[0];o+=w.length<3||w==='mgh'?`<i>${w}</i>`:w;i+=w.length}
    else{o+=c==='-'?'−':c;i++}
  }
  return o}
const T=s=>s.replace(/\$([^$]+)\$/g,(_,m)=>`<span class="m">${M(m)}</span>`);
const D=s=>s.split(';').map(x=>`<div class="f">${M(x.trim())}</div>`).join('');
const P=s=>s.split('¶').map(x=>`<p>${T(x)}</p>`).join('');
const uyar=(s,b)=>`<div class="uyar"><strong>${b}:</strong> ${T(s)}</div>`;
const panel=(k,t,b,a,ic)=>`<article class="panel" data-k="${k}" data-t="${t}"><header class="bas"><h2>${b}</h2><p>${T(a)}</p></header><div class="ic">${ic}</div></article>`;

/* ---------- 2. FORMÜLLER ---------- */
const FRM=[
{g:`Yatay ve düşey ayrı ayrı çözülür, ikisini zaman bağlar.`,
t:`45° yalnızca $R$ menzilini en büyük yapar. En büyük yükseklik için açı 90°'ye yaklaşmalıdır. Tepe noktasında $v_y=0$ olur ama $v_x$ devam eder.`,
r:[
[`Hız bileşenleri`,`v_{0x}=v_0·cosθ;v_{0y}=v_0·sinθ`,`$v_0$: ilk hız, $θ$: yatayla açı. $v_{0x}$ yol boyunca sabittir.`],
[`Yatay hareket`,`x-x_0=(v_0·cosθ)·t`,`$x-x_0$: yatay yol, $t$: süre. Yatayda ivme yoktur.`],
[`Düşey hareket`,`v_y=v_0·sinθ-g·t;y-y_0=(v_0·sinθ)·t-½g·t^2;v_y^2-(v_0·sinθ)^2=-2g(y-y_0)`,`$v_y$: düşey hız, $y-y_0$: düşey yer değiştirme. Yukarı yön artıdır. Süre yoksa üçüncü denklemi kullan.`],
[`Maksimum yükseklik`,`H_{max}=@f{v_0^2·sin^2θ}{2g}`,`Tepede $v_y=0$ olmasından gelir.`],
[`Menzil`,`R=@f{v_0^2·sin2θ}{g}`,`Yalnızca atış ve düşüş aynı seviyedeyse geçerlidir.`],
[`Yörünge denklemi`,`y=(tanθ)·x-@f{g·x^2}{2·(v_0·cosθ)^2}`,`Süre bilinmiyorsa $x$ ile $y$'yi doğrudan bağlar.`],
[`Dairesel hareket`,`T·f=1;v=2πr·f=ω·r;s=r·θ`,`$T$: periyot, $f$: frekans, $ω$: açısal hız, $s$: yay uzunluğu. $θ$ radyan olmalı.`],
[`Merkezcil (radyal) ivme`,`a_r=@f{v^2}{r}=ω^2·r=v·ω`,`Merkeze doğrudur, hızın yönünü değiştirir.`],
[`Teğetsel ivme`,`a_t=@f{dv}{dt}=α·r`,`$α$: açısal ivme. Süratin değişimini verir. Düşey sarkaçta $a_t=g·sinθ$.`],
[`Toplam ivme`,`a=@r{a_r^2+a_t^2};tanφ=@f{a_t}{a_r}`,`$φ$: toplam ivmenin yarıçapla yaptığı açı.`]]},
{g:`Kuvvetleri çiz, ivmenin yönünü seç, $F_{net}=m·a$ yaz.`,
t:`Asansörde hızın yönü değil, ivmenin yönü önemlidir. Eğik düzlemde $N=mg$ değil, $N=mg·cosθ$ olur.`,
r:[
[`1. Kanun (eylemsizlik)`,`@v{F}_{net}=0`,`Cisim durur veya sabit hızla hareket eder.`],
[`2. Kanun`,`@v{F}_{net}=m·@v{a}`,`$m$: kütle, $a$: ivme. İvme net kuvvetle aynı yöndedir.`],
[`3. Kanun (etki-tepki)`,`@v{F}_{12}=-@v{F}_{21}`,`Eşit büyüklükte, zıt yönlü. Farklı cisimlere etki eder.`],
[`Sürtünme kuvveti`,`"Statik: "f_s≤μ_s·N;"Kinetik: "f_k=μ_k·N`,`$μ$: sürtünme katsayısı, $N$: yüzeyin tepki kuvveti.`],
[`Asansörde tepki kuvveti`,`"Yukarı ivme: "N=m(g+a);"Aşağı ivme: "N=m(g-a)`,`Terazi $N$ değerini gösterir. $a$ ivmenin büyüklüğüdür.`],
[`Eğik düzlem bileşenleri`,`"Paralel: "mg·sinθ;"Dik: "N=mg·cosθ`,`$θ$: düzlemin yatayla açısı.`]]},
{g:`Başta ne kadar enerji vardı, ne kadarı harcandı, geriye ne kaldı?`,
t:`Rampada sürtünme yolu $h$ değil, $@f{h}{sinθ}$ kadardır. Yayın altındaki zemin sürtünmeli mi, soruda kontrol et.`,
r:[
[`İş`,`W=F·d·cosθ=@v{F}·@v{d}`,`$θ$: kuvvet ile yol arasındaki açı. Birimi joule.`],
[`Kinetik enerji`,`E_k=½m·v^2;W_{net}=ΔE_k`,`Net iş, kinetik enerjideki değişime eşittir.`],
[`Yerçekimi potansiyel enerjisi`,`E_p=m·g·h`,`$h$: seçtiğin sıfır seviyesine göre yükseklik.`],
[`Yay potansiyel enerjisi`,`E_{yay}=½k·x^2`,`$k$: yay sabiti (N/m), $x$: sıkışma veya uzama.`],
[`Enerji korunumu`,`E_{ilk}-|W_{sürtünme}|=E_{son}`,`$|W_{sürtünme}|=μ_k·N·d$. Sürtünme yoksa sıfırdır.`],
[`Güç`,`P=@f{W}{t}=F·v`,`Birimi watt. $F·v$ için kuvvet ile hız aynı yönde olmalı.`]]},
{g:`Çarpışmadan hemen önce ve hemen sonra toplam momentum aynıdır.`,
t:`Momentum her çarpışmada, kinetik enerji yalnızca esnek çarpışmada korunur.`,
r:[
[`Momentum ve itme`,`@v{p}=m·@v{v};@v{I}=@v{F}_{ort}·Δt=Δ@v{p}`,`$p$: momentum (kg·m/s), $I$: itme (N·s).`],
[`Momentum korunumu`,`∑@v{p}_{ilk}=∑@v{p}_{son}`,`Dış kuvvet yoksa geçerlidir. İki boyutta $x$ ve $y$ ayrı ayrı korunur.`],
[`Kenetlenme`,`m_1·@v{v}_1+m_2·@v{v}_2=(m_1+m_2)·@v{v}_{son}`,`Cisimler yapışıp birlikte gider.`],
[`Bir boyutta esnek çarpışma`,`v_{1,son}=@f{m_1-m_2}{m_1+m_2}·v_1;v_{2,son}=@f{2m_1}{m_1+m_2}·v_1`,`Yalnızca $m_2$ başta duruyorsa. Eksi çıkarsa cisim geri sekmiştir.`],
[`Balistik sarkaç`,`v_0=@f{m+M}{m}·@r{2gh}`,`$m$: mermi, $M$: blok, $h$: yükselme.`]]},
{g:`Doğrusal hareketin aynısı, yalnızca harfler değişik.`,
t:`Devir/dakika verilirse önce rad/s'ye çevir: 1 devir = $2π$ rad. Yuvarlanan cisimde dönme enerjisini de ekle.`,
r:[
[`Sabit açısal ivme`,`ω=ω_0+α·t;θ-θ_0=ω_0·t+½α·t^2;ω^2-ω_0^2=2α(θ-θ_0)`,`$θ$: açı (rad), $ω$: açısal hız (rad/s), $α$: açısal ivme (rad/s²).`],
[`Tork`,`@v{τ}=@v{r}×@v{F};τ=r·F·sinθ;τ_{net}=I·α`,`$r$: eksene uzaklık, $θ$: $r$ ile $F$ arasındaki açı.`],
[`Eylemsizlik momenti`,`I=∑m_i·r_i^2;"Nokta kütle: "mr^2;"Dolu silindir, disk: "½mR^2;"Dolu küre: "@f{2}{5}mR^2;"Çubuk (merkezden): "@f{1}{12}mL^2`,`Kütlenin eksenden ne kadar uzağa dağıldığını ölçer.`],
[`Dönme kinetik enerjisi`,`E_{k,dönme}=½I·ω^2;"Yuvarlanma: "½mv^2+½Iω^2`,`Kaymadan yuvarlanmada $v=ωR$.`],
[`Açısal momentum`,`L=I·ω;I_1·ω_1=I_2·ω_2`,`Dış tork yoksa $L$ korunur.`]]}
];
$('p1').innerHTML=FRM.map((o,k)=>panel(k,k,KONU[k],o.g,o.r.map(([a,f,d])=>`<div class="frm"><div class="kut">${D(f)}</div><div><h3>${a}</h3><p>${T(d)}</p></div></div>`).join('')+uyar(o.t,'Tuzak'))).join('')
+panel(-1,-1,`Temel hatırlatma`,`Vektörler ve türev-integral zinciri.`,[
[`Vektörel çarpım`,`|@v{A}×@v{B}|=A·B·sinθ`,`Sonuç vektördür, iki vektöre de diktir.`],
[`Skaler çarpım`,`@v{A}·@v{B}=A·B·cosθ`,`Sonuç sayıdır.`],
[`Konum, hız, ivme`,`v=@f{dx}{dt};a=@f{dv}{dt}`,`Konumdan ivmeye türevle, ivmeden konuma integralle gidilir.`]
].map(([a,f,d])=>`<div class="frm"><div class="kut">${D(f)}</div><div><h3>${a}</h3><p>${d}</p></div></div>`).join(''));

/* ---------- 3. KONU ANLATIMI ---------- */
const rng=(id,y,a,b,v,s,u,k)=>`<label class="rg">${y}: <b id="${id}o"></b><input type="range" id="${id}" min="${a}" max="${b}" step="${s}" value="${v}" data-u="${u}" data-s="${k}"></label>`;
const sec=(id,y,k,o)=>`<label class="rg">${y}<select id="${id}" data-s="${k}">${o.map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select></label>`;
const tuv=(c,o,m)=>`<canvas id="${c}"></canvas><div class="ol" id="${o}"></div><p class="msj" id="${m}"></p>`;
const sim=(b,a,kn,ic,dn)=>`<div class="sim"><h3>${b}</h3><p>${a}</p><div class="knt">${kn}</div><div class="den"><span>Dene:</span>${dn.map(([y,s,o])=>`<button data-ayar="${s}" data-oyna="${o||''}">${y}</button>`).join('')}</div>${ic}</div>`;

const DERS=[
{k:[
[`Tek hareketi ikiye böl`,`Havadaki cisme (hava direncini saymazsak) tek kuvvet etki eder: ağırlığı. Ağırlık aşağı doğrudur, yatayda hiçbir şey yapmaz. Bu yüzden yatay hız $v_x$ baştan sona aynı kalır. Düşey hız ise her saniye 9.8 m/s azalır, tepede sıfır olur, sonra aşağı doğru büyür.¶Her soruda iki sütun aç: yatay ve düşey. İkisini birbirine bağlayan tek şey zamandır. Cisim havada kaç saniye kaldıysa yatayda da o kadar saniye gitmiştir.`,
[`Bir top 20 m/s hızla, 30° açıyla atılıyor. Hızının bileşenleri nedir?`,`v_{0x}=20·cos30°=17.3 "m/s";v_{0y}=20·sin30°=10 "m/s"`,`Yatay 17.3 hiç değişmez. Düşey 10'dan başlar, 10 / 9.8 ≈ 1.02 saniyede sıfıra iner.`]],
[`Eğik atış: tepe, süre, menzil`,`Tepe noktasında $v_y=0$ olur. Düşey hız denklemini sıfıra eşitlersen çıkış süresi gelir: $t_{çıkış}=@f{v_0·sinθ}{g}$. Cisim atıldığı seviyeye dönüyorsa iniş de aynı sürer, toplam süre bunun iki katıdır.¶Menzil, yatay hız çarpı toplam süredir. $R$ formülü tam olarak buradan çıkar. $sin2θ$ en büyük değerini 45°'de alır. Toplamı 90° olan iki açı (30° ve 60° gibi) aynı menzili verir.`,
[`Aynı top nereye düşer, ne kadar yükselir?`,`t=2·1.02=2.04 "s";R=17.3·2.04≈35.3 "m";H=@f{10^2}{2·9.8}≈5.1 "m"`,`Menzil formülünü hiç kullanmadan bulduk.`]],
[`Yatay atış`,`Cisim yatay atılırsa başta düşey hızı yoktur: $v_{0y}=0$. Düşeyde yalnızca serbest düşme yapar. Bu yüzden önce yükseklikten süreyi bul: $h=½g·t^2$. Sonra yatay yolu bul: $x=v_0·t$.¶Yere çarpma hızı sorulursa iki bileşeni Pisagor ile birleştir. Cisim bir rampanın üstüne düşüyorsa yükseklik verilmez, onun yerine $tanθ=@f{y}{x}$ yazılır. Soru 4 tam olarak budur.`,
[`20 m yükseklikten 15 m/s ile yatay atılan cisim (g = 10):`,`20=½·10·t^2 "  ise  " t=2 "s";x=15·2=30 "m";v_y=10·2=20 "m/s";v=@r{15^2+20^2}=25 "m/s"`,``]],
[`Dairesel hareket`,`Hız bir vektördür. Büyüklüğü aynı kalsa bile yönü değişiyorsa ivme vardır. Çemberde dönen cismin yönü sürekli değişir, bunu sağlayan ivme merkeze doğrudur: $a_r=@f{v^2}{r}$.¶Cisim aynı zamanda hızlanıyor veya yavaşlıyorsa yola teğet ikinci bir ivme eklenir: $a_t$. İkisi birbirine diktir, toplam Pisagor ile bulunur. Soruda "sabit süratle" yazıyorsa $a_t=0$ al.`,
[`r = 2 m çemberde sürat 4 m/s ve saniyede 6 m/s artıyor. Toplam ivme?`,`a_r=@f{4^2}{2}=8 "m/s²";a_t=6 "m/s²";a=@r{8^2+6^2}=10 "m/s²"`,``]]],
a:[`Eksenleri çiz, $v_0$'ı bileşenlerine ayır.`,`Sorudaki sözü denkleme çevir: "en yüksek nokta" ise $v_y=0$, "yere düşünce" ise $y=0$ (yüksekten atıldıysa $y=-h$).`,`Süreyi düşey denklemden bul.`,`Süreyi yatay denklemde yerine koy.`,`Hız soruluyorsa $v_x$ ve $v_y$'yi Pisagor ile birleştir.`],
h:[[`Tepe noktasında hız sıfırdır.`,`Yalnızca $v_y$ sıfırdır. Cisim $v_x$ ile ilerlemeye devam eder.`],[`$R$ formülü her atışta çalışır.`,`Yalnızca atış ve düşüş aynı seviyedeyse çalışır.`],[`45° her şeyi en büyük yapar.`,`Yalnızca menzili. Yükseklik ve süre 90°'ye yaklaştıkça artar.`]],
s:sim(`Eğik atış simülatörü`,`Mavi ok yatay hızı gösterir, hiç değişmez. Turuncu ok düşey hızdır, tepede sıfırlanır. Kesikli çizgiler önceki atışlarındır. g = 9.8 m/s²`,rng('pv','İlk hız',10,30,22,1,'m/s','p')+rng('pa','Açı',5,85,60,1,'°','p')+`<button class="bt" id="pb">Fırlat</button>`,tuv('cP','pO','pM'),[[`30°`,'pa:30','pb'],[`60° (30° ile aynı yere)`,'pa:60','pb'],[`45° (en uzağa)`,'pa:45','pb'],[`80° (en yükseğe)`,'pa:80','pb']])},
{k:[
[`Kuvvet hızı değil, hızın değişimini belirler`,`Net kuvvet sıfırsa cisim ya durur ya da aynı hızla dümdüz gider. Sabit hızla gitmek için net kuvvet gerekmez. Soruda "sabit hızla" görürsen ivme sıfırdır, kuvvetler dengededir.¶Net kuvvet varsa cisim o yönde ivmelenir: $F_{net}=m·a$. 3. kanuna gelince: sen duvarı itersen duvar da seni aynı büyüklükte iter. Bu iki kuvvet farklı cisimlere etki ettiği için birbirini götürmez.`,
[`4 kg'lık cisme sağa 30 N, sola 10 N uygulanıyor. İvme?`,`F_{net}=30-10=20 "N";a=@f{20}{4}=5 "m/s²"`,`Yönü büyük kuvvetin yönü, yani sağa.`]],
[`N ezberlenmez, hesaplanır`,`Cismi tek başına çiz. Ona dokunan her şeyi kuvvet olarak ekle: zemin ($N$), ip, sürtünme. Dokunmadan etki eden tek kuvvet ağırlıktır: $mg$.¶Yüzeye dik yönde cisim ivmelenmiyorsa o yöndeki kuvvetler dengededir. $N$ bu dengeden çıkar. Düz zeminde $N=mg$, eğik düzlemde $N=mg·cosθ$ olur. Kutuyu yukarı doğru eğik çekersen yükün bir kısmını sen taşırsın, $N$ küçülür.`,
[`10 kg kutu, yatayın 37° üstünden 50 N ile çekiliyor (g = 10, sin37° = 0.6). N?`,`N+50·0.6=100;N=70 "N"`,`Sürtünme sorulsaydı μ·70 yazacaktın, μ·100 değil.`]],
[`Asansör: terazi neyi gösterir?`,`Terazi ağırlığını değil, sana uyguladığı $N$ kuvvetini gösterir. Asansör yukarı ivmelenirken seni de yukarı hızlandırmak zorundadır, bu yüzden $N$ ağırlıktan büyük olur. Aşağı ivmelenirken küçük olur.¶Tuzak şurada: yukarı giderken yavaşlayan asansörün ivmesi aşağıdır. Hız yukarı olsa bile $N=m(g-a)$ yazılır. Sabit hızda ise $N=mg$.`,
[`60 kg'lık kişi, g = 10, ivme 2 m/s²:`,`"Yukarı ivme: "N=60·12=720 "N";"Aşağı ivme: "N=60·8=480 "N"`,`Duran veya sabit hızlı asansörde 600 N.`]],
[`Eğik düzlem ve sürtünme`,`Eksenleri yüzeye paralel ve dik seç. O zaman yalnızca ağırlığı bölmen yeter: $mg·sinθ$ cismi aşağı çeker, $mg·cosθ$ yüzeye bastırır.¶Cisim duruyorsa statik sürtünme gerektiği kadar olur, en fazla $μ_s·N$'ye çıkar. Kayıyorsa sürtünme sabittir: $μ_k·N$. Aşağı kayan cisimde kütle sadeleşir: $a=g(sinθ-μ_k·cosθ)$.`,
[`37° eğimde kayan cisim, μ = 0.5, g = 10 (cos37° = 0.8). İvme?`,`a=10·(0.6-0.5·0.8);a=10·0.2=2 "m/s²"`,`Kütle verilmemesi sorun değil, zaten sadeleşiyor.`]]],
a:[`Cismi tek başına çiz, tüm kuvvetleri ekle.`,`İvmenin yönünü bul ve o yönü artı seç.`,`İvmeye dik yönde kuvvetleri dengele, $N$'yi bul.`,`Sürtünme varsa $f=μ·N$ hesapla.`,`İvme yönünde $F_{net}=m·a$ yaz ve çöz.`],
h:[[`Asansör yukarı gidiyorsa $N$ büyüktür.`,`İvmeye bak. Yukarı giderken yavaşlıyorsa ivme aşağıdır, $N$ küçülür.`],[`$N$ her zaman $mg$'dir.`,`Yüzeye dik kuvvet dengesinden bulunur.`],[`Etki ile tepki birbirini götürür.`,`Farklı cisimlere etki ederler, toplanmazlar.`]],
s:sim(`Asansör ve eğik düzlem`,`Turuncu $N$ ve sürtünme, mavi ağırlıktır. İvmeyi değiştir, terazinin ne gösterdiğine bak. g = 10 m/s²`.replace('$N$','N'),sec('nm','Sistem','n',[['a','Asansör'],['e','Eğik düzlem']])+rng('nk','Kütle',10,100,50,5,'kg','n')+`<div class="grp" id="nA">${sec('nd','İvmenin yönü','n',[[-1,'Aşağı'],[1,'Yukarı']])}${rng('na','İvme',0,10,1,.5,'m/s²','n')}</div><div class="grp" id="nE">${rng('nt','Açı',15,60,30,1,'°','n')}${rng('nu','Sürtünme μ',0,.8,.3,.05,'','n')}</div>`,tuv('cN','nO','nM'),[[`Soru 2`,'nm:a,nk:50,nd:-1,na:1'],[`Yukarı hızlanma`,'nm:a,nd:1,na:3'],[`İp koparsa`,'nm:a,nd:-1,na:10'],[`Kaymayan blok`,'nm:e,nt:20,nu:0.5'],[`Kayan blok`,'nm:e,nt:40,nu:0.3']])},
{k:[
[`İş: kuvvet cisme ne kazandırdı?`,`Kuvvet, cismi kendi yönünde ilerletiyorsa ona enerji verir, iş artıdır. Harekete ters yöndeyse enerji alır, iş eksidir. Sürtünme böyledir. Kuvvet yola dikse iş sıfırdır, bu yüzden $N$ kuvveti iş yapmaz.¶Bütün işlerin toplamı kinetik enerjideki değişime eşittir. Süre verilmeyip kuvvet, yol ve hız geçiyorsa ilk aklına gelecek yol budur.`,
[`Duran 2 kg'lık cisme 4 m boyunca 10 N net kuvvet etki ediyor. Son hız?`,`W=10·4=40 "J";40=½·2·v^2;v=@r{40}≈6.3 "m/s"`,``]],
[`Enerji şekil değiştirir`,`Sürtünme yoksa toplam enerji sabittir. Yükseklik hıza, hız yay sıkışmasına dönüşür. Aradaki yolu bilmen gerekmez, yalnızca başı ve sonu karşılaştır.¶Sorudaki sözleri şöyle çevir: "serbest bırakılıyor" başta $E_k=0$ demektir. "Durana kadar" sonda $E_k=0$ demektir. "Yay en çok sıkıştığında" ise o an hız sıfır demektir.`,
[`5 m yüksekten sürtünmesiz kayan cismin yerdeki hızı (g = 10)?`,`mgh=½m·v^2;v=@r{2·10·5}=10 "m/s"`,`Kütle iki taraftan sadeleşti.`]],
[`Sürtünme varsa kaybı çıkar`,`Sürtünme enerjiyi ısıya çevirir. Kayıp = sürtünme kuvveti × kayılan yol: $μ·N·d$. Buradaki $d$, cismin yüzey üzerinde aldığı yoldur.¶Rampada iki şeye dikkat et: yol $@f{h}{sinθ}$ kadardır ve $N=mg·cosθ$ olur. Yol birkaç parçaysa her parçanın kaybını ayrı hesapla, hepsini baştaki enerjiden çıkar.`,
[`2 kg cisim 10 m/s ile μ = 0.5 olan düz zemine giriyor (g = 10). Kaç metrede durur?`,`E_k=½·2·10^2=100 "J";f=0.5·20=10 "N";100=10·d "  ise  " d=10 "m"`,`Her metrede 10 J kaybediyor.`]],
[`Yay ve güç`,`Yay enerjisi sıkışmanın karesiyle artar: iki kat sıkıştırırsan dört kat enerji depolarsın.¶Güç, işin ne kadar hızlı yapıldığıdır: $P=@f{W}{t}$. Sabit hızla giden araçta $P=F·v$ daha pratiktir. Sabit hızda motorun kuvveti, karşı koyan kuvvetlerin toplamına eşittir.`,
[`100 kg yükü 5 s'de 10 m kaldıran vincin gücü (sabit hız, g = 10)?`,`W=100·10·10=10000 "J";P=@f{10000}{5}=2000 "W"`,``]]],
a:[`Başlangıç ve bitiş anını seç.`,`İki anda hangi enerjiler var, yaz: hız, yükseklik, yay.`,`Sürtünmeli her parça için $μ·N·d$ hesapla.`,`Baştaki enerji − kayıplar = sondaki enerji yaz.`,`Ortak $m$ ve $g$ varsa sadeleştir, sonra sayıları koy.`],
h:[[`Rampada sürtünme yolu $h$'dir.`,`Rampanın uzunluğudur: $@f{h}{sinθ}$.`],[`Yay enerjisi $½k·x$.`,`$½k·x^2$. Kareyi unutma.`],[`Blok yaya değince sürtünme biter.`,`Zemin sürtünmeliyse sıkışma boyunca da kayıp sürer.`]],
s:sim(`Enerji nereye gitti?`,`5 kg blok 45° rampadan iniyor, 2 m düz gidiyor, yaya çarpıyor. Zeminin tamamı sürtünmeli, g = 10 m/s². Çubuğun tamamı baştaki enerjidir.`,rng('eh','Yükseklik',.5,10,1,.5,'m','e')+rng('eu','Sürtünme μ',0,.5,.3,.05,'','e')+rng('ek','Yay sabiti',5,500,5,5,'N/m','e'),`<div class="bar" id="eB"></div><div class="ol" id="eO"></div><p class="msj" id="eM"></p>`,[[`Soru 3`,'eh:1,eu:0.3,ek:5'],[`Sürtünmesiz`,'eu:0'],[`10 m'den bırak`,'eh:10']])},
{k:[
[`Momentum ve itme`,`Momentum $p=m·v$, hareket eden bir cismi durdurmanın ne kadar zor olduğunu anlatır. Onu değiştirmek için kuvvetin bir süre etki etmesi gerekir: $F·Δt=Δp$. Aynı değişimi daha uzun sürede yaparsan kuvvet küçülür. Hava yastığı bu yüzden işe yarar.¶Momentum vektördür. Sağa artı dersen sola giden eksi olur. İşareti unutmak bu konuda en çok puan kaybettiren hatadır.`,
[`0.2 kg top duvara 10 m/s ile çarpıp 8 m/s ile geri dönüyor. Temas 0.01 s. Ortalama kuvvet?`,`Δp=0.2·(-8-10)=-3.6 "kg·m/s";F=@f{3.6}{0.01}=360 "N"`,`Geri döndüğü için hızlar çıkarılmadı, toplandı.`]],
[`Momentum neden korunur?`,`Çarpışırken iki cisim birbirini eşit ve zıt kuvvetle, aynı süre boyunca iter. Birinin kazandığı momentumu öteki kaybeder. Toplam değişmez.¶Bunun için dışarıdan net kuvvet olmamalıdır. Çarpışma çok kısa sürdüğü için sürtünme gibi dış kuvvetler o an ihmal edilir. Bu yüzden korunumu her zaman çarpışmadan hemen önce ve hemen sonra için yazarız.`,
[`Buzda duran 60 kg'lık patenci 2 kg'lık topu 9 m/s ile atıyor. Kendisi ne yapar?`,`0=2·9-60·v;v=0.3 "m/s"`,`Topun tersi yönünde geriye kayar.`]],
[`Esnek mi, kenetlenme mi?`,`Cisimler yapışıp birlikte gidiyorsa (kenetlenme) son hız tektir ve kinetik enerjinin bir kısmı kaybolur. Esnek çarpışmada hem momentum hem kinetik enerji korunur. $m_2$ başta duruyorsa hazır formülü kullan.¶Esnek sonucu gözünle kontrol et: kütleler eşitse hız olduğu gibi karşıya geçer. $m_1$ hafifse geri seker. $m_1$ ağırsa yavaşlayıp ileri devam eder. İki boyutta ise $x$ ve $y$ momentumlarını ayrı ayrı yaz.`,
[`4 m/s ile giden 3 kg'lık cisim, duran 1 kg'a çarpıyor.`,`"Kenetlenme: "v=@f{3·4}{4}=3 "m/s";"Esnek: "v_1=@f{3-1}{4}·4=2 "m/s";"Esnek: "v_2=@f{2·3}{4}·4=6 "m/s"`,`Kontrol: 3·4 = 3·2 + 1·6 = 12, momentum tutuyor.`]],
[`Balistik sarkaç: iki ayrı olay`,`Mermi bloğa saplanırken momentum korunur, enerji korunmaz. Blok yükselirken enerji korunur, momentum korunmaz. Soruyu tam ortasından ikiye böl.¶Yükseklik verildiği için sondan başa git: önce yükseklikten bloğun hızını ($V=@r{2gh}$), sonra bu hızdan merminin hızını ($m·v_0=(m+M)·V$) bul.`,
[`20 g mermi, 0.98 kg blok, yükselme 0.2 m (g = 10). Merminin hızı?`,`V=@r{2·10·0.2}=2 "m/s";0.02·v_0=1.00·2;v_0=100 "m/s"`,``]]],
a:[`Çarpışma türünü belirle: esnek mi, kenetlenme mi?`,`Bir yönü artı seç, ters giden hızları eksi yaz.`,`Çarpışma için momentum korunumu yaz.`,`Öncesinde veya sonrasında iniş, çıkış, kayma varsa oraya enerji korunumu yaz.`,`Gramı kilograma çevirdiğini kontrol et.`],
h:[[`Her çarpışmada kinetik enerji korunur.`,`Yalnızca esnek çarpışmada. Momentum hepsinde korunur.`],[`Geri dönen cismin hızı da artı yazılır.`,`Ters yöne giden hız eksidir.`],[`Mermi sorusunda $½m·v_0^2=mgh$ yazılır.`,`Saplanma sırasında enerji kaybolur. Önce momentum gerekir.`]],
s:sim(`Çarpışma simülatörü`,`Sağdaki blok başta duruyor. Tabloda toplam momentumun değişmediğine, enerjinin ise çarpışma tipine göre değiştiğine bak.`,rng('c1','m₁',1,10,5,1,'kg','c')+rng('c2','m₂',1,10,10,1,'kg','c')+rng('cv','v₁',2,10,6,1,'m/s','c')+sec('ct','Çarpışma tipi','c',[['e','Esnek'],['k','Kenetlenme']])+`<button class="bt" id="cb">Çarpıştır</button>`,tuv('cC','cO','cM'),[[`Soru 7`,'c1:5,c2:10,cv:10,ct:e','cb'],[`Eşit kütle, esnek`,'c1:5,c2:5,cv:6,ct:e','cb'],[`Kenetlenme`,'c1:3,c2:1,cv:4,ct:k','cb']])},
{k:[
[`Harf değişir, mantık aynı kalır`,`Doğrusal harekette öğrendiğin her formülün dönmede bir karşılığı var. Yeniden ezberleme, harfleri değiştir. İki dünya arasındaki köprüler: $s=r·θ$, $v=ω·r$, $a_t=α·r$. Bunlarda açı mutlaka radyan olmalı.`,
[`Duran tekerlek 3 rad/s² ivmeyle 4 s dönüyor.`,`ω=0+3·4=12 "rad/s";θ=½·3·4^2=24 "rad"`,`24 / 2π ≈ 3.8 tur atmıştır.`],
`<table><tr><th>Doğrusal</th><td>$x$</td><td>$v$</td><td>$a$</td><td>$m$</td><td>$F$</td><td>$p$</td></tr><tr><th>Dönme</th><td>$θ$</td><td>$ω$</td><td>$α$</td><td>$I$</td><td>$τ$</td><td>$L$</td></tr></table>`],
[`Tork: döndürme etkisi`,`Kapıyı menteşenin dibinden itersen zor açılır, kolundan itersen kolay açılır. Aynı kuvvet eksenden uzaklaştıkça daha çok döndürür: $τ=r·F·sinθ$.¶Kuvvet kola dikse $sinθ=1$ olur, tork en büyüktür. Kuvvet eksene doğruysa tork sıfırdır. Birden çok kuvvet varsa saat yönünün tersini artı, saat yönünü eksi al ve topla.`,
[`0.3 m'lik anahtarın ucuna 40 N uygulanıyor.`,`"Dik: "τ=0.3·40=12 "N·m";"30° açıyla: "τ=12·sin30°=6 "N·m"`,``]],
[`Eylemsizlik momenti`,`Kütle, cismi hızlandırmanın zorluğuydu. $I$ ise döndürmenin zorluğudur. Kütlenin yanında eksene uzaklığa da bağlıdır, hem de karesiyle. Aynı kütle ve yarıçaptaki halka, dolu diskten zor döner, çünkü bütün kütlesi dışarıdadır.¶Kuvvet verilip ivme soruluyorsa sıra hep aynıdır: önce $τ$, sonra $I$, sonra $α=@f{τ}{I}$. Ardından istersen $ω=ω_0+α·t$.`,
[`Eksenden 0.5 m uzakta iki tane 2 kg'lık nokta kütle:`,`I=2·0.5^2+2·0.5^2=1 "kg·m²"`,`Uzaklık iki katına çıksaydı I dört katına çıkardı.`]],
[`Yuvarlanma: enerji ikiye bölünür`,`Kaymadan yuvarlanan cisim hem ilerler hem döner. Rampadan inerken $mgh$ ikiye ayrılır: $½mv^2$ ve $½Iω^2$. $ω=@f{v}{R}$ yazınca $m$ ve $R$ sadeleşir. Dolu disk için $mgh=¾mv^2$ çıkar.¶Enerjinin bir kısmı dönmeye gittiği için yuvarlanan cisim, sürtünmesiz kayan cisimden daha yavaş iner.`,
[`Dolu disk 3 m yükseklikten yuvarlanıyor (g = 10). Yerdeki hızı?`,`10·3=¾v^2;v=@r{40}≈6.3 "m/s"`,`Sürtünmesiz kaysaydı √60 ≈ 7.7 m/s olurdu.`]],
[`Açısal momentum`,`Dışarıdan tork yoksa $L=I·ω$ değişmez. Patenci kollarını çekince kütlesi eksene yaklaşır, $I$ azalır, $ω$ artar.¶Dikkat: sabit kalan $L$'dir, enerji değil. Patenci kollarını çekerken iş yapar, bu yüzden dönme enerjisi artar.`,
[`Patencinin I değeri 6'dan 2 kg·m²'ye iniyor. Başta ω = 1.5 rad/s.`,`6·1.5=2·ω_2;ω_2=4.5 "rad/s"`,`I üçte birine indi, ω üç katına çıktı.`]]],
a:[`Dev/dak verildiyse $@f{2π}{60}$ ile çarpıp rad/s yap.`,`Cisme uygun $I$ formülünü seç (disk, küre, çubuk).`,`Kuvvet verildiyse tork yolundan git: $τ$, sonra $α$, sonra $ω$.`,`Rampadan yuvarlanma varsa enerji korunumu yaz, iki kinetik enerjiyi de ekle.`,`Cismin şekli değişiyorsa veya üstüne bir şey konuyorsa $I_1·ω_1=I_2·ω_2$ yaz.`],
h:[[`Çapı yarıçap yerine koymak.`,`Formüllerdeki $R$ yarıçaptır, çapın yarısını al.`],[`Yuvarlanan cisme yalnızca $½mv^2$ yazmak.`,`$½Iω^2$ de eklenir.`],[`Kollar çekilince enerji sabit kalır.`,`Sabit kalan $L$'dir, enerji artar.`]],
s:sim(`Buz patencisi`,`2 kg'lık iki kütle merkezin etrafında dönüyor. Yarıçapı küçült ve hıza bak.`,rng('rr','Yarıçap',.2,1,1,.05,'m','r')+`<button class="bt" id="rb"></button>`,tuv('cR','rO','rM'),[[`Kolları çek`,'rr:0.2'],[`Yarıya indir`,'rr:0.5'],[`Kolları aç`,'rr:1']])}
];
$('p2').innerHTML=DERS.map((d,k)=>panel(k,k,KONU[k],FRM[k].g,
  d.k.map(([b,t,[q,f,y],ek])=>`<div class="kon"><div><h3>${b}</h3>${P(t)}${ek?T(ek):''}</div><aside class="orn"><h3>Örnek</h3><p>${T(q)}</p>${D(f)}${y?`<p>${T(y)}</p>`:''}</aside></div>`).join('')
  +`<div class="iki"><div><h3>Soru gelince sırayla</h3><ol class="adim">${d.a.map(x=>`<li>${T(x)}</li>`).join('')}</ol></div><div><h3>Sık yapılan hatalar</h3><ul class="hat">${d.h.map(([y,g])=>`<li><span class="y">${T(y)}</span><span class="d">${T(g)}</span></li>`).join('')}</ul></div></div>`+d.s)).join('');

/* ---------- 4. SİMÜLASYONLAR ---------- */
function tuval(id,h){
  const c=$(id),w=c.clientWidth||600,d=window.devicePixelRatio||1,g=getComputedStyle(c),R={};
  for(const k of ['c','s','on','ink','soluk','cizgi','tur','mavi'])R[k]=g.getPropertyValue('--'+k).trim();
  if(R.c.startsWith('var'))R.c=R.ink;
  c.width=Math.round(w*d);c.height=Math.round(h*d);
  const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);x.font='700 14px "Trebuchet MS",sans-serif';
  return[x,w,R]}
function cz(x,a,b,c,d,r,k=2,t=[]){x.strokeStyle=r;x.lineWidth=k;x.setLineDash(t);x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke();x.setLineDash([])}
function okc(x,a,b,c,d,r,y){
  const L=Math.hypot(c-a,d-b);if(L<5)return;
  const q=Math.atan2(d-b,c-a),u=Math.min(13,L);
  cz(x,a,b,c-u*.7*Math.cos(q),d-u*.7*Math.sin(q),r,4);
  x.fillStyle=r;x.beginPath();x.moveTo(c,d);
  x.lineTo(c-u*Math.cos(q-.45),d-u*Math.sin(q-.45));x.lineTo(c-u*Math.cos(q+.45),d-u*Math.sin(q+.45));x.fill();
  if(y)x.fillText(y,c+9,d+5)}
function dr(x,a,b,r,k){x.fillStyle=k;x.beginPath();x.arc(a,b,r,0,7);x.fill()}
const olc=a=>a.map(([l,v])=>`<div><span>${l}</span><b>${v}</b></div>`).join('');

let pT=0,pG=false,iz=[],cT=0,cG=false,aci=0,don=!matchMedia('(prefers-reduced-motion: reduce)').matches;

function simP(){
  const h=310,[x,w,R]=tuval('cP',h),v=val('pv'),der=val('pa'),a=der*Math.PI/180,g=9.8,sn=Math.sin(a),cs=Math.cos(a);
  const mz=v*v*Math.sin(2*a)/g,H=(v*sn)**2/(2*g),tf=2*v*sn/g,gx=30,gy=h-34,s=Math.min((w-50)/95,(h-60)/48);
  for(let m=0;gx+m*s<w;m+=10){cz(x,gx+m*s,0,gx+m*s,gy,R.cizgi,1);if(m%20===0){x.fillStyle=R.soluk;x.fillText(m+' m',gx+m*s-8,gy+22)}}
  for(let m=10;gy-m*s>0;m+=10)cz(x,0,gy-m*s,w,gy-m*s,R.cizgi,1);
  cz(x,0,gy,w,gy,R.ink,3);
  const yol=(V,A,r,k,t)=>{const e=2*V*Math.sin(A)/g;x.strokeStyle=r;x.lineWidth=k;x.setLineDash(t);x.beginPath();for(let i=0;i<=60;i++){const z=e*i/60;x.lineTo(gx+V*Math.cos(A)*z*s,gy-(V*Math.sin(A)*z-4.9*z*z)*s)}x.stroke();x.setLineDash([])};
  iz.forEach(([V,A])=>yol(V,A,R.soluk,1.5,[4,5]));
  yol(v,a,R.c,3.5,[]);
  if(pT>=tf){pT=tf;pG=false}
  const bx=gx+v*cs*pT*s,by=gy-(v*sn*pT-4.9*pT*pT)*s,vy=v*sn-g*pT;
  okc(x,bx,by,bx+v*cs*2,by,R.mavi);okc(x,bx,by,bx,by-vy*2,R.tur);dr(x,bx,by,9,R.ink);
  $('pO').innerHTML=olc([['En büyük yükseklik',H.toFixed(1)+' m'],['Menzil',mz.toFixed(1)+' m'],['Uçuş süresi',tf.toFixed(2)+' s'],['Yatay hız',(v*cs).toFixed(1)+' m/s'],['Düşey hız (şu an)',vy.toFixed(1)+' m/s']]);
  $('pM').textContent=der===45?'45°: bu hızla ulaşabileceğin en uzun menzil!':`${90-der}° ile atsan da aynı yere düşer. 45° menzili: ${(v*v/g).toFixed(1)} m.`}

function simN(){
  const eg=$('nm').value==='e';$('nA').hidden=eg;$('nE').hidden=!eg;
  const h=290,[x,w,R]=tuval('cN',h),m=val('nk'),g=10,W=m*g;
  if(!eg){
    const d=val('nd'),a=val('na'),N=m*(g+d*a),cx=w/2;
    cz(x,cx,0,cx,16,R.ink,4);x.strokeStyle=R.ink;x.lineWidth=4;x.strokeRect(cx-85,16,170,258);
    x.fillStyle=R.soluk;x.fillRect(cx-44,256,88,12);
    dr(x,cx,134,17,R.c);x.fillStyle=R.c;x.fillRect(cx-18,154,36,100);
    okc(x,cx-40,182,cx-40,182-75*N/W,R.tur,'N');okc(x,cx+36,182,cx+36,252,R.mavi,'mg');
    if(a)okc(x,cx+108,140,cx+108,140-d*(18+a*6),R.ink,'a');
    $('nO').innerHTML=olc([['Terazi (N)',N.toFixed(0)+' N'],['Ağırlık (mg)',W+' N'],['Fark',(N-W).toFixed(0)+' N']]);
    $('nM').textContent=!a?'İvme yok, N = mg. Asansör sabit hızla giderken de böyledir.':N<=0?'Serbest düşme: terazi 0 gösterir.':d>0?'İvme yukarı: N = m(g + a), terazi fazla gösterir.':'İvme aşağı: N = m(g − a), terazi az gösterir.';
  }else{
    const q=val('nt')*Math.PI/180,u=val('nu'),S=Math.sin(q),O=Math.cos(q),N=W*O,pr=W*S,ky=pr>u*N,f=ky?u*N:pr;
    const y0=h-45,B=Math.min(w-80,340,165/Math.tan(q)),x0=(w-B)/2,px=x0+B/2,py=y0-B/2*Math.tan(q);
    x.fillStyle=R.s;x.strokeStyle=R.ink;x.lineWidth=3;x.beginPath();x.moveTo(x0,y0);x.lineTo(x0+B,y0);x.lineTo(x0+B,y0-B*Math.tan(q));x.closePath();x.fill();x.stroke();
    x.save();x.translate(px,py);x.rotate(-q);x.fillStyle=R.c;x.fillRect(-22,-34,44,33);x.restore();
    const cx=px-17*S,cy=py-17*O,k=80/W;
    okc(x,cx,cy,cx,cy+80,R.mavi,'mg');okc(x,cx,cy,cx-S*N*k,cy-O*N*k,R.tur,'N');
    okc(x,cx,cy,cx-O*pr*k,cy+S*pr*k,R.mavi);okc(x,cx,cy,cx+O*f*k,cy-S*f*k,R.tur,'f');
    x.fillStyle=R.mavi;x.textAlign='right';x.fillText('mg·sinθ',cx-O*pr*k-8,cy+S*pr*k-8);x.textAlign='left';
    $('nO').innerHTML=olc([['Aşağı çeken mg·sinθ',pr.toFixed(0)+' N'],['N = mg·cosθ',N.toFixed(0)+' N'],['Sürtünme',f.toFixed(0)+' N'],['İvme',((pr-f)/m).toFixed(2)+' m/s²']]);
    $('nM').textContent=ky?'Blok kayıyor. Kütleyi değiştir: ivme değişmez.':'Blok duruyor. Statik sürtünme, mg·sinθ kadar karşı koyuyor.'}}

function simE(){
  const H=val('eh'),u=val('eu'),k=val('ek'),E=50*H,A=u*50*H,B=Math.min(u*100,E-A),r=E-A-B,q=50*u;
  const X=r>0?(-q+Math.sqrt(q*q+2*k*r))/k:0,Y=k*X*X/2,Z=Math.max(0,r-Y),dl=(v,c,o)=>`<i style="width:${v/E*100}%;background:var(--${c});opacity:${o}"></i>`;
  $('eB').innerHTML=dl(A,'tur',1)+dl(B,'tur',.65)+dl(Z,'tur',.35)+dl(Y,'c',1);
  $('eO').innerHTML=olc([['Baştaki enerji',E.toFixed(1)+' J'],['Rampada kayıp',A.toFixed(1)+' J'],['2 m düz yolda kayıp',B.toFixed(1)+' J'],['Yay altında kayıp',Z.toFixed(1)+' J'],['Yayda biriken',Y.toFixed(1)+' J'],['Sıkışma',X.toFixed(2)+' m']]);
  $('eM').textContent=r>0?'Turuncu tonları sürtünmeye gidendir, yeşil yaya kalandır.':'Enerji yetmedi, blok yayı sıkıştıramadan durdu.'}

function simC(){
  const h=200,[x,w,R]=tuval('cC',h),m1=val('c1'),m2=val('c2'),v=val('cv'),es=$('ct').value==='e';
  const u1=(es?m1-m2:m1)/(m1+m2)*v,u2=(es?2*m1:m1)/(m1+m2)*v;
  const k=w/18,s1=28+m1*3.5,s2=28+m2*3.5,y=h-26,a0=w*.05,b0=w*.5,tc=(b0-a0-s1)/(v*k),vr=cT>=tc;
  const a=vr?b0-s1+u1*k*(cT-tc):a0+v*k*cT,b=vr?b0+u2*k*(cT-tc):b0;
  if(vr&&(b>w-s2-8||a<6||cT>tc+2.5))cG=false;
  cz(x,0,y,w,y,R.ink,3);
  const blk=(p,s,r,ad,hz,yaz)=>{x.fillStyle=r;x.fillRect(p,y-s,s,s);x.textAlign='center';x.fillStyle=R.on;x.fillText(ad,p+s/2,y-s/2+5);
    if(yaz){x.fillStyle=R.ink;x.fillText(hz.toFixed(1)+' m/s',p+s/2,y-s-26)}x.textAlign='left';if(yaz)okc(x,p+s/2,y-s-13,p+s/2+hz*5,y-s-13,r)};
  blk(a,s1,R.mavi,'m₁',vr?u1:v,es||!vr);blk(b,s2,R.c,'m₂',vr?u2:0,true);
  const e0=m1*v*v/2,e1=(m1*u1*u1+m2*u2*u2)/2,st=(n,p,q,e)=>`<tr><th>${n}</th><td>${p.toFixed(2)}</td><td>${q.toFixed(2)}</td><td>${(m1*p+m2*q).toFixed(1)}</td><td>${e.toFixed(1)}</td></tr>`;
  $('cO').innerHTML=`<table><tr><th></th><th>v₁ (m/s)</th><th>v₂ (m/s)</th><th>Toplam p</th><th>Toplam enerji (J)</th></tr>${st('Önce',v,0,e0)}${st('Sonra',u1,u2,e1)}</table>`;
  $('cM').textContent=!es?`Momentum aynı kaldı, ${(e0-e1).toFixed(1)} J kinetik enerji kayboldu.`:m1<m2?'m₁ daha hafif, geri sekiyor. Momentum da enerji de korunuyor.':m1===m2?'Kütleler eşit: m₁ durur, hızı olduğu gibi m₂\'ye geçer.':'m₁ daha ağır, yavaşlayıp ileri devam ediyor.'}

const L0=6.75,eyl=()=>.5+4*val('rr')**2;
function simR(){
  const h=260,[x,w,R]=tuval('cR',h),r=val('rr'),I=eyl(),o=L0/I,cx=w/2,cy=h/2,q=r*100,X=Math.cos(aci)*q,Y=Math.sin(aci)*q;
  x.strokeStyle=R.cizgi;x.lineWidth=2;x.beginPath();x.arc(cx,cy,q,0,7);x.stroke();
  cz(x,cx-X,cy-Y,cx+X,cy+Y,R.ink,5);dr(x,cx,cy,20,R.c);dr(x,cx+X,cy+Y,14,R.tur);dr(x,cx-X,cy-Y,14,R.mavi);
  $('rO').innerHTML=olc([['I',I.toFixed(2)+' kg·m²'],['ω',o.toFixed(2)+' rad/s'],['L = I·ω',(I*o).toFixed(2)+' kg·m²/s'],['Dönme enerjisi',(I*o*o/2).toFixed(1)+' J']]);
  $('rM').textContent=r<1?`I ${(4.5/I).toFixed(1)} kat azaldı, ω ${(4.5/I).toFixed(1)} kat arttı, L aynı kaldı.`:'Yarıçapı küçült: I azalacak, ω artacak, L değişmeyecek.';
  $('rb').textContent=don?'Duraklat':'Döndür'}

let kare=0,son=0,sk='p1',kn=-1;
function dongu(t){
  kare=0;if(sk!=='p2')return;
  const dt=Math.max(0,Math.min(.05,(t-son)/1000));son=t;
  if(pG){pT+=dt*1.5;simP()}
  if(cG){cT+=dt;simC()}
  if(don){aci+=L0/eyl()*dt;simR()}
  if(pG||cG||don)kare=requestAnimationFrame(dongu)}
function basla(){if(!kare){son=performance.now();kare=requestAnimationFrame(dongu)}}
function ciz(){simP();simN();simE();simC();simR()}
const SIM={p(){pG=false;pT=0;simP()},n:simN,e:simE,c(){cG=false;cT=0;simC()},r:simR};
const etk=e=>$(e.id+'o').textContent=e.value+(e.dataset.u==='°'?'°':e.dataset.u?' '+e.dataset.u:'');
document.querySelectorAll('[data-s]').forEach(e=>{
  const rg=e.type==='range';if(rg)etk(e);
  e.oninput=()=>{if(rg)etk(e);SIM[e.dataset.s]()}});
$('pb').onclick=()=>{iz.push([val('pv'),val('pa')*Math.PI/180]);if(iz.length>4)iz.shift();pT=0;pG=true;basla()};
$('cb').onclick=()=>{cT=0;cG=true;basla()};
$('rb').onclick=()=>{don=!don;simR();basla()};
$('p2').addEventListener('click',e=>{
  const b=e.target.closest('[data-ayar]');if(!b)return;
  b.dataset.ayar.split(',').forEach(p=>{const[i,d]=p.split(':');$(i).value=d;$(i).dispatchEvent(new Event('input'))});
  if(b.dataset.oyna)$(b.dataset.oyna).click()});

/* ---------- 5. SORULAR ---------- */
const S=(h,l,s)=>`<svg class="sek" viewBox="0 0 480 ${h}" role="img" aria-label="${l}">${s}</svg>`;
const yz=(x,y,s,c='')=>`<text x="${x}" y="${y}" class="${c}">${s}</text>`;
const ok=(a,b,c,d,k='o1')=>{
  const q=Math.atan2(d-b,c-a),p=s=>`${(c-13*Math.cos(q+s)).toFixed(1)} ${(d-13*Math.sin(q+s)).toFixed(1)}`;
  return`<path class="${k}" d="M${a} ${b}L${(c-8*Math.cos(q)).toFixed(1)} ${(d-8*Math.sin(q)).toFixed(1)}"/><path class="${k} uc" d="M${c} ${d}L${p(.45)}L${p(-.45)}z"/>`};

const SORU=[
{k:[3,2],n:`Soru 1: Balistik sarkaç`,q:`Kütlesi 10 g (0.01 kg) olan bir kurşun, yatay olarak hareket edip ipe asılı duran 2 kg kütleli tahta bir bloğa saplanıyor. Çarpışmadan sonra blok ve kurşun birlikte yükselerek ilk konumlarına göre en fazla 10.5 cm (0.105 m) yüksekliğe çıkabiliyor. Kurşunun bloğa çarpmadan önceki hızı ($v_0$) yaklaşık kaç m/s'dir? (g = 9.8 m/s²)`,
o:[`185 m/s`,`212 m/s`,`243 m/s`,`289 m/s`,`310 m/s`],a:3,
g:S(204,`Kurşunun saplanması ve bloğun yükselmesi`,`<path d="M105 24H215M160 24V110M300 24H400"/><rect class="cs" x="132" y="110" width="56" height="40"/><circle class="cs" cx="28" cy="130" r="7"/>`+ok(42,130,122,130)+yz(50,118,'m, v₀')+yz(160,135,'M','on')+yz(150,194,'1. olay: saplanma','or')+`<path class="ks" d="M350 24V110M378 150H470M448 113H470"/><rect class="ks" x="322" y="110" width="56" height="40"/><path d="M350 24L420 73"/><rect class="cs" x="392" y="73" width="56" height="40"/>`+ok(460,150,460,113,'o2')+yz(467,137,'h')+ok(322,164,376,164)+yz(304,169,'V')+yz(368,194,'2. olay: yükselme','or')),
v:[`$m=0.01$ kg (kurşun)`,`$M=2$ kg (blok)`,`$h=0.105$ m`,`$g=9.8$ m/s²`],i:`Kurşunun çarpmadan önceki hızı $v_0$`,
f:`Burada arka arkaya iki olay var. Önce kurşun bloğa saplanıyor, sonra ikisi birlikte yükseliyor. Saplanırken momentum korunur ama enerji korunmaz. Yükselirken enerji korunur.¶Elimizdeki tek ölçüm yükseklik, o da ikinci olaya ait. Bu yüzden sondan başlayıp başa doğru gidiyoruz.`,
s:[[`Yükseklikten, saplanmadan hemen sonraki hızı (V) bul`,`Blok ve kurşun V hızıyla yola çıkıyor, en tepede duruyor. Yani hareket enerjisinin tamamı yüksekliğe dönüşüyor. İki tarafta da (m + M) olduğu için sadeleşir.`,`½(m+M)·V^2=(m+M)·g·h;V=@r{2g·h}=@r{2·9.8·0.105};V=@r{2.058}≈1.4346 "m/s"`],
[`V'den, kurşunun ilk hızını bul`,`Saplanmadan önce yalnızca kurşun hareketli, blok duruyor. Sonra ikisi birlikte V ile gidiyor. Önceki momentum = sonraki momentum.`,`m·v_0=(m+M)·V;0.01·v_0=2.01·1.4346;v_0=@f{2.8835}{0.01}≈288.4 "m/s"`]],
r:`Sonuç 288.4 m/s. En yakın şık: D) 289 m/s`,h:`$½m·v_0^2=mgh$ yazma. Saplanma sırasında kurşunun enerjisinin yaklaşık %99.5'i kaybolur, bu yüzden araya momentum adımı girmek zorunda.`,
w:`Eski cevap notunda C) 243 m/s² yazıyor. Hızın birimi m/s olmalı ve bu sayılarla sonuç 288 çıkıyor. Doğru şık D.`},

{k:[1],n:`Soru 2: Asansörde ağırlık`,q:`Kütlesi 50 kg olan bir öğrenci asansör içerisinde ağırlık gösteren bir terazinin üzerinde durmaktadır. Asansörün ivmesi aşağı doğru 1.0 m/s² ve hızı yukarıya doğru 3.0 m/s olduğu anda terazinin ölçeği yaklaşık olarak kaç N değerini gösterir? (g = 10 m/s²)`,
o:[`350`,`400`,`450`,`500`,`550`],a:2,
g:S(206,`Asansördeki öğrenciye etki eden kuvvetler`,`<rect x="165" y="12" width="150" height="182"/><circle class="cs" cx="240" cy="62" r="15"/><rect class="cs" x="221" y="80" width="38" height="86"/><rect x="206" y="170" width="68" height="11"/>`+ok(202,155,202,92)+yz(180,104,'N')+ok(278,92,278,162,'o2')+yz(286,132,'mg')+ok(350,68,350,130)+yz(362,94,'ivme 1 m/s²')+yz(362,113,'aşağı')+ok(128,130,128,68,'o2')+yz(28,94,'hız 3 m/s')+yz(28,113,'(etkisi yok)')),
v:[`$m=50$ kg`,`İvme $a=1$ m/s², aşağı`,`Hız 3 m/s, yukarı`,`$g=10$ m/s²`],i:`Terazinin gösterdiği değer, yani $N$`,
f:`Terazi, öğrenciyi ne kadar kuvvetle yukarı ittiğini gösterir. Bu kuvvet $N$'dir. $N$'yi $F_{net}=m·a$ denkleminden buluruz ve bu denklemde hız hiç geçmez.¶Hız yukarı, ivme aşağı ise asansör yukarı çıkarken yavaşlıyor demektir. 3 m/s bilgisi yalnızca kafa karıştırmak için verilmiş.`,
s:[[`Kuvvetleri yaz`,`Öğrenciye iki kuvvet etki ediyor: aşağı doğru ağırlığı, yukarı doğru terazinin itmesi.`,`mg=50·10=500 "N (aşağı)";N="? (yukarı)"`],
[`İvme yönünü artı seç ve F = ma yaz`,`İvme aşağı, o yüzden aşağı yön artı. Aşağıdaki kuvvetten yukarıdaki kuvveti çıkarıyoruz.`,`mg-N=m·a;500-N=50·1`],
[`N'yi yalnız bırak`,``,`N=500-50=450 "N"`]],
r:`Cevap: C) 450 N`,h:`Önce hızın değil ivmenin yönüne bak. İvme aşağıysa terazi az, yukarıysa fazla gösterir. g = 9.8 alsaydın 440 N çıkardı, en yakın şık yine C olurdu.`},

{k:[2],n:`Soru 3: Eğik düzlem ve yay (sorudaki veri hatalı)`,q:`Kütlesi 5 kg olan bir blok yatayla 45° açı yapan eğik bir düzlem üzerinde yerden 1 m yukarıdan serbest bırakılmaktadır. Blok yere ulaştıktan sonra yatay düzlemde 2 m ilerleyip yay sabiti k = 5 N/m olan yaya çarparak yayı sıkıştırmaktadır. Sürtünme katsayısı $μ_k=0.3$ ve g = 10 m/s² olduğuna göre yayın sıkışma miktarı nedir?`,
o:[`13.5 m`,`15 m`,`10.5 m`,`14.5 m`,`5.5 m`],a:-1,
g:S(190,`Bloğun yolu boyunca enerji hesabı`,`<path d="M40 40V140H140zM140 140H440V84"/><rect class="cs" x="-13" y="-24" width="26" height="23" transform="translate(60 60) rotate(45)"/><path d="M440 126h-12l-6-10-10 20-10-20-10 20-10-20-10 20-6-10h-8"/><path class="ks" d="M140 158H358"/>`+yz(47,112,'1 m')+yz(98,134,'45°')+yz(249,177,'2 m','or')+yz(88,38,'başta 50 J')+yz(112,88,'−15 J','tr')+yz(228,128,'−30 J','tr')+yz(362,104,'kalan 5 J')),
v:[`$m=5$ kg, $h=1$ m, eğim 45°`,`Düz yol 2 m, $μ=0.3$`,`$k=5$ N/m, $g=10$ m/s²`],i:`Yayın en büyük sıkışması $x$`,
f:`Enerjiyi cebindeki para gibi düşün. Başta 50 J'ün var. Rampada bir kısmını, düz yolda bir kısmını sürtünmeye ödüyorsun. Elinde ne kalırsa yayı onunla sıkıştırıyorsun.¶Yay en çok sıkıştığında blok bir an durur, yani o anda hareket enerjisi yoktur.`,
s:[[`Baştaki enerji`,`Blok duruyor, yalnızca yüksekliği var.`,`E_p=m·g·h=5·10·1=50 "J"`],
[`Rampada kaybedilen`,`Kayıp = μ × N × yol. Rampada $N=mg·cos45°$, yol ise rampanın uzunluğu: $@f{h}{sin45°}$. cos45° ile sin45° eşit olduğu için sadeleşir.`,`W_1=0.3·50·cos45°·@f{1}{sin45°};W_1=0.3·50·1=15 "J"`],
[`Düz yolda kaybedilen`,`Burada $N=mg=50$ N ve yol 2 m.`,`W_2=0.3·50·2=30 "J"`],
[`Yaya varınca kalan`,``,`50-15-30=5 "J"`],
[`Yayın altı da sürtünmeliyse`,`Blok yayı sıkıştırırken x metre daha sürtünür, 0.3 · 50 · x = 15x joule daha kaybeder. Kalan 5 J hem buna hem yaya gider.`,`5=15x+½·5·x^2;2.5x^2+15x-5=0;x≈0.32 "m"`],
[`Yayın altı sürtünmesizse`,`5 J'ün tamamı yaya gider.`,`5=½·5·x^2;x=@r{2}≈1.41 "m"`]],
r:`Verilen sayılarla x ≈ 0.32 m (yayın altı sürtünmesizse 1.41 m)`,h:`Yöntem hep aynı: baştaki enerji − sürtünme kayıpları = yay enerjisi. Rampa sürtünmesiz sayılırsa aynı yöntem 1.12 m (yay altı sürtünmesizse 2.83 m) verir.`,
w:`Şıklar neden tutmuyor? 50 J'ün tamamı yaya gitse bile sıkışma $@r{20}≈4.47$ m olurdu. A şıkkındaki 13.5 m için 455.6 J gerekir.¶Tahminim, yükseklik yanlış basılmış. h = 10 m olsa, sürtünme yalnızca 2 m'lik düz yolda olsa ve g = 9.8 alınsa x ≈ 13.6 m çıkar, bu da A şıkkına denk gelir.`},

{k:[0],n:`Soru 4: Kayakçı ve rampa`,q:`Bir kayakçı rampadan 25 m/s'lik yatay bir hızla atlayış yapıyor ve rampanın alt ucuna düşüyor. Rampanın eğim açısı 35° olduğuna göre (g = 9.8 m/s²):<br>a) Kayakçı ne kadar süre havada kalır?<br>b) Rampanın uzunluğu ne kadardır?<br>c) Kayakçı rampaya hangi hızla çarpar?`,
g:S(222,`Kayakçının atlayışı ve çarpma hızı`,`<path class="yk" d="M60 40L280 194H60z"/><path class="ks" d="M60 40Q170 40 280 194"/>`+ok(60,40,138,40)+yz(146,36,'25 m/s')+yz(210,187,'35°')+yz(138,130,'d')+yz(166,213,'x')+yz(42,122,'y')+ok(350,70,408,70,'o2')+yz(350,58,'25 (yatay)')+ok(408,70,408,151,'o2')+yz(416,114,'35')+yz(416,131,'(aşağı)')+ok(350,70,406,149)+yz(322,122,'v = 43')),
v:[`$v_0=25$ m/s, tamamı yatay`,`Rampa eğimi 35°`,`$g=9.8$ m/s²`],i:`Süre $t$, rampa uzunluğu $d$, çarpma hızı $v$`,
f:`Bu bir yatay atış. Normalde yükseklik verilir, buradan süreyi bulurduk. Burada yükseklik yok ama başka bir bilgi var: kayakçı rampanın üstüne düşüyor.¶Demek ki düştüğü noktada, aldığı düşey yol ile yatay yolun oranı rampanın eğimine eşit: $tan35°=@f{y}{x}$. Eksik denklem bu.`,
s:[[`İki yolu da t ile yaz`,`Yatayda hız sabit, düşeyde ilk hız sıfır.`,`x=25·t;y=½·9.8·t^2=4.9·t^2`],
[`a) Rampa koşulundan süreyi bul`,`y'yi x'e böl. t'lerden biri sadeleşir, tek bilinmeyen kalır.`,`tan35°=@f{4.9·t^2}{25·t}=@f{4.9·t}{25};t=@f{25·0.700}{4.9}≈3.57 "s"`],
[`b) Rampanın uzunluğu`,`Önce yatay yolu bul. Rampa, x ve y kenarlı dik üçgenin hipotenüsüdür. x, 35° açının komşu kenarı olduğu için cos kullanılır.`,`x=25·3.57≈89.3 "m";cos35°=@f{x}{d};d=@f{89.3}{0.819}≈109 "m"`],
[`c) Çarpma hızı`,`Yatay hız hiç değişmedi: 25. Düşey hız sıfırdan başlayıp g·t kadar büyüdü. İkisi birbirine dik, Pisagor yap.`,`v_y=9.8·3.57≈35 "m/s (aşağı)";v=@r{25^2+35^2}≈43 "m/s"`]],
r:`t ≈ 3.57 s, d ≈ 109 m, v ≈ 43.0 m/s. Vektörel yazılışı: $25î-35ĵ$ m/s`,h:`"Rampanın üstüne düşüyor" cümlesini görünce $tanθ=@f{y}{x}$ yaz. Çarpma hızında yatay 25'i eklemeyi unutma.`},

{k:[3],n:`Soru 5: İki boyutta kenetlenme`,q:`m kütleli bir cisim V/2 hızıyla Doğu (+î) yönünde, başka bir m kütleli cisim V/2 hızıyla Kuzey (+ĵ) yönünde hareket ederek çarpışıp kenetleniyor. Ortak son hız vektörü nedir?`,
g:S(210,`Çarpışma öncesi ve sonrası`,`<circle class="cs" cx="50" cy="90" r="17"/><circle class="cs" cx="165" cy="172" r="17"/><circle class="ks" cx="165" cy="90" r="14"/>`+yz(50,95,'m','on')+yz(165,177,'m','on')+ok(72,90,142,90)+yz(92,78,'V/2')+ok(165,150,165,112)+yz(175,136,'V/2')+yz(48,202,'önce','or')+`<circle class="cs" cx="322" cy="134" r="17"/><circle class="cs" cx="342" cy="120" r="17"/><path class="ks" d="M340 126H456"/>`+ok(352,110,418,44)+yz(392,116,'45°')+yz(426,48,'v son')+yz(332,202,'sonra: 2m birlikte','or')),
v:[`1. cisim: $m$, $@f{V}{2}$, Doğu`,`2. cisim: $m$, $@f{V}{2}$, Kuzey`,`Çarpışınca yapışıyorlar`],i:`Birlikte gittikleri hız $@v{v}_{son}$`,
f:`Kenetlenmede momentum korunur. Momentum vektör olduğu için Doğu ve Kuzey yönlerini ayrı ayrı yazarız.¶Doğuya giden cismin Kuzey yönünde momentumu yoktur. Kuzeye gidenin de Doğu yönünde yoktur. Bu yüzden her yönde tek bir terim kalır.`,
s:[[`Doğu yönü`,`Önce yalnızca 1. cisim katkı veriyor. Sonra kütle 2m oluyor.`,`m·@f{V}{2}=2m·v_x;v_x=@f{V}{4}`],
[`Kuzey yönü`,`Aynı hesap, bu kez yalnızca 2. cisim katkı veriyor.`,`m·@f{V}{2}=2m·v_y;v_y=@f{V}{4}`],
[`İki bileşeni birleştir`,`Bileşenler eşit olduğu için yön tam ortada, 45°. Büyüklük Pisagor'dan gelir.`,`@v{v}_{son}=@f{V}{4}î+@f{V}{4}ĵ;v_{son}=@r{(@f{V}{4})^2+(@f{V}{4})^2}=@f{V@r{2}}{4}`]],
r:`$@v{v}_{son}=@f{V}{4}î+@f{V}{4}ĵ$, büyüklüğü $@f{V@r{2}}{4}$, yönü kuzeydoğu`,h:`Farklı yönlerdeki hızlar düz sayı gibi toplanmaz. Her yönde kütle iki katına çıktığı için hız yarıya iner: $@f{V}{2}$ yerine $@f{V}{4}$.`},

{k:[2],n:`Soru 6: Sürtünmeli eğik ve yatay düzlem`,q:`3 kg kütleli cisim, sürtünme katsayısı $μ_1=0.3$ ve eğimi 30° olan eğik düzlemde h = 30 m yükseklikten serbest bırakılıyor. Cisim yatayda sürtünme katsayısı $μ_2=0.2$ olan yolda kaç metre (x) ilerleyip durur?`,
g:S(192,`Eğik düzlem ve yatay yol`,`<path class="yk" d="M40 30V140H230z"/><path d="M230 140H460"/><rect class="cs" x="-13" y="-24" width="26" height="23" transform="translate(72 48) rotate(30)"/><rect class="ks" x="428" y="116" width="24" height="24"/><path class="ks" d="M230 158H428"/>`+yz(48,112,'30 m')+yz(166,134,'30°')+yz(146,76,'60 m, μ₁ = 0.3')+yz(296,130,'μ₂ = 0.2')+yz(329,178,'x = ?','or')),
v:[`$m=3$ kg, $h=30$ m, eğim 30°`,`Rampada $μ_1=0.3$`,`Yatayda $μ_2=0.2$`],i:`Yatayda aldığı yol $x$`,
f:`Cisim dururken bırakılıyor ve sonunda yine duruyor. Demek ki baştaki yükseklik enerjisinin tamamını sürtünme yemiş: bir kısmını rampada, kalanını yatay yolda.`,
s:[[`Rampadaki kayıp`,`Rampanın uzunluğu 30 / sin30° = 60 m. Yüzeye bastıran kuvvet $N=mg·cos30°$.`,`W_1=0.3·mg·cos30°·60;W_1=0.3·0.866·60·mg≈15.59·mg`],
[`Yatay yoldaki kayıp`,`Düz zeminde $N=mg$.`,`W_2=0.2·mg·x`],
[`Baştaki enerji = toplam kayıp`,`Bütün terimlerde mg var, hepsini mg'ye böl. Kütle de g de gider.`,`mg·30=15.59·mg+0.2·mg·x;30=15.59+0.2x;x=@f{14.41}{0.2}≈72 "m"`]],
r:`x ≈ 72 m (yuvarlamadan: $150-45@r{3}≈72.06$ m)`,h:`Rampada yol 30 m değil 60 m'dir. 3 kg çeldiricidir, g'yi 9.8 veya 10 alman da sonucu değiştirmez.`},

{k:[3,2],n:`Soru 7: Esnek çarpışma ve geri yükselme`,q:`$m_1=5$ kg kütleli cisim sürtünmesiz rampada h = 5 m yükseklikten serbest bırakılıp tabanda duran $m_2=10$ kg kütleli cisme merkezi esnek çarpıyor. $m_1$ cismi çarpışma sonrası kaç metre (h') geri yükselir? (g = 10 m/s²)`,
g:S(182,`Rampadan iniş ve geri sekme`,`<path d="M30 20Q50 150 170 150H460"/><circle class="cs" cx="53" cy="56" r="15"/><rect class="cs" x="306" y="110" width="40" height="40"/><path class="ks" d="M70 56H142"/><circle class="ks" cx="286" cy="135" r="15"/>`+yz(53,61,'5','on')+yz(326,135,'10','on')+ok(124,148,124,58,'o2')+yz(133,100,'h = 5 m')+ok(266,135,206,135)+yz(204,120,'geri: 10/3 m/s')+yz(326,172,'m₂ duruyor','or')),
v:[`$m_1=5$ kg, $h=5$ m`,`$m_2=10$ kg, duruyor`,`Çarpışma esnek, rampa sürtünmesiz`,`$g=10$ m/s²`],i:`$m_1$'in geri çıktığı yükseklik $h'$`,
f:`Üç olay sırayla oluyor: iniş, çarpışma, geri çıkış. İniş ve çıkışta enerji korunumu, çarpışmada esnek çarpışma formülü kullanılır. Her olayın sonucu bir sonrakinin başlangıcıdır.`,
s:[[`İniş: tabandaki hız`,`Yüksekliğin tamamı hıza dönüşür, kütle sadeleşir.`,`m_1·g·h=½m_1·v^2;v=@r{2·10·5}=10 "m/s"`],
[`Çarpışma: m₁'in yeni hızı`,`$m_2$ duruyor, hazır formül kullanılabilir. Eksi işaret, $m_1$'in geri döndüğünü söyler.`,`v_{1,son}=@f{m_1-m_2}{m_1+m_2}·v;v_{1,son}=@f{5-10}{5+10}·10=-@f{10}{3} "m/s"`],
[`Geri çıkış: yükseklik`,`Bu kez hız yüksekliğe dönüşür. Kare aldığımız için eksi işareti önemsizdir.`,`½m_1·v_{1,son}^2=m_1·g·h';h'=@f{(10/3)^2}{2·10}=@f{11.1}{20}≈0.56 "m"`]],
r:`$h'=@f{5}{9}≈0.56$ m`,h:`Kısa yol: hız üçte birine indi. Yükseklik hızın karesiyle değişir, yani dokuzda birine iner: 5 / 9 m.`},

{k:[4],n:`Örnek soru: diske uygulanan tork (çıkmış soru değil)`,q:`Kütlesi 4 kg, yarıçapı 0.5 m olan içi dolu disk, merkezinden geçen eksen etrafında sürtünmesiz dönebiliyor. Durmakta olan diskin kenarına teğet 10 N'luk sabit kuvvet uygulanıyor. 2 s sonra açısal hızı kaç rad/s olur?`,
o:[`5`,`10`,`20`,`40`,`80`],a:2,
g:S(176,`Kenarına teğet kuvvet uygulanan disk`,`<circle class="yk" cx="170" cy="92" r="66"/><path d="M170 92V26"/><circle class="cs" cx="170" cy="92" r="6"/>`+ok(170,26,275,26)+yz(284,31,'F = 10 N')+yz(178,66,'R = 0.5 m')),
v:[`$m=4$ kg, $R=0.5$ m`,`$F=10$ N, kenara teğet`,`$ω_0=0$, $t=2$ s`],i:`2 saniye sonraki $ω$`,
f:`Doğrusal harekette kuvvetten ivmeye, ivmeden hıza giderdik. Burada da aynısı: kuvvetten torka, torktan açısal ivmeye, oradan açısal hıza.`,
s:[[`Tork`,`Kuvvet teğet olduğu için yarıçapa dik, sin90° = 1.`,`τ=R·F=0.5·10=5 "N·m"`],
[`Eylemsizlik momenti`,`İçi dolu disk formülü.`,`I=½m·R^2=½·4·0.5^2=0.5 "kg·m²"`],
[`Açısal ivme ve hız`,`$F=m·a$ yerine $τ=I·α$.`,`α=@f{τ}{I}=@f{5}{0.5}=10 "rad/s²";ω=ω_0+α·t=0+10·2=20 "rad/s"`]],
r:`Cevap: C) 20 rad/s`,h:`Sıra hiç değişmez: tork, eylemsizlik momenti, açısal ivme, açısal hız.`},

{k:[-1],n:`Doğrusal ivme`,q:`26 m/s sabit hızla giden araç frene basıp 2.5 s'de duruyor. İvmesi kaç m/s²'dir?`,o:[`-5.2`,`-8.4`,`-9.8`,`-10.4`,`-12.6`],a:3,
v:[`İlk hız 26 m/s, son hız 0`,`Süre 2.5 s`],i:`İvme $a$`,f:`İvme, hızın saniyede ne kadar değiştiğidir.`,
s:[[`Hız değişimini süreye böl`,``,`a=@f{v_{son}-v_{ilk}}{t}=@f{0-26}{2.5}=-10.4 "m/s²"`]],r:`Cevap: D) −10.4 m/s²`,h:`Eksi işaret, aracın yavaşladığını gösterir.`},
{k:[-1],n:`Serbest düşme`,q:`2 cisim 1 s arayla serbest bırakılıyor, aralarındaki mesafe ne zaman 12 m olur? (g = 9.8 m/s²)`,
v:[`İkinci cisim 1 s geç bırakılıyor`,`Aradaki mesafe 12 m`],i:`İlk cisim bırakıldıktan sonra geçen süre $t$`,f:`Birinci cisim $t$ saniyedir düşüyorsa ikincisi $t-1$ saniyedir düşüyor. Aralarındaki mesafe, aldıkları yolların farkıdır.`,
s:[[`Yolların farkını yaz`,``,`½g·t^2-½g·(t-1)^2=12`],[`Parantezi aç`,`$t^2-(t-1)^2=2t-1$ olur, kareler gider.`,`4.9·(2t-1)=12;2t-1=2.449;t≈1.72 "s"`]],r:`t ≈ 1.72 s`},
{k:[-1],n:`Vektörel çarpım`,q:`$@v{A}=5î+2ĵ$ ve $@v{B}=î+2ĵ+2k̂$ için $@v{A}×@v{B}$ nedir?`,
v:[`$A=(5, 2, 0)$`,`$B=(1, 2, 2)$`],i:`$@v{A}×@v{B}$`,f:`İki vektörü alt alta yaz. Hangi bileşeni arıyorsan o sütunu kapat, kalan dört sayıyı çapraz çarpıp çıkar. Ortadaki (ĵ) bileşenin önüne eksi koy.`,
s:[[`î bileşeni: 1. sütunu kapat`,``,`2·2-0·2=4`],[`ĵ bileşeni: 2. sütunu kapat, eksi koy`,``,`-(5·2-0·1)=-10`],[`k̂ bileşeni: 3. sütunu kapat`,``,`5·2-2·1=8`]],r:`$@v{A}×@v{B}=4î-10ĵ+8k̂$`}
];
function soru(q,i){
  const sik=q.o?`<div class="sik">${q.o.map((o,j)=>`<button data-q="${i}" data-j="${j}"><b>${'ABCDE'[j]}</b>${o}</button>`).join('')}</div><p class="geri" id="g${i}" aria-live="polite"></p>`:'';
  const coz=`<details class="coz"><summary><span>Adım adım çözümü göster</span><span>Çözümü gizle</span></summary>
  <div class="ust"><div><h3>Verilenler</h3><ul>${q.v.map(x=>`<li>${T(x)}</li>`).join('')}</ul><h3>İstenen</h3><p>${T(q.i)}</p></div>${q.g||''}</div>
  <h3>Önce mantığı</h3>${P(q.f)}
  <ol class="adim">${q.s.map(([b,a,l])=>`<li><h4>${T(b)}</h4>${a?`<p>${T(a)}</p>`:''}<div class="kut">${D(l)}</div></li>`).join('')}</ol>
  <p class="sonuc">${T(q.r)}</p>${q.h?uyar(q.h,'Aklında kalsın'):''}${q.w?`<div class="not">${P(q.w)}</div>`:''}</details>`;
  return panel(q.k[0],q.k.join(' '),q.n,q.k[0]<0?'Isınma sorusu':q.k.map(k=>KONU[k]).join(' + '),`<p class="metin">${T(q.q)}</p>${sik}${coz}`)}
$('p3').innerHTML=SORU.map((q,i)=>q.k[0]<0?'':soru(q,i)).join('')
+`<details class="temel" data-t="-1"><summary>Temel pratik: 1B hareket ve vektörler (3 soru, açmak için dokun)</summary>${SORU.map((q,i)=>q.k[0]<0?soru(q,i):'').join('')}</details>`;
$('p3').addEventListener('click',e=>{
  const b=e.target.closest('.sik button');if(!b)return;
  const q=SORU[b.dataset.q],g=$('g'+b.dataset.q),d=+b.dataset.j===q.a;
  b.parentNode.querySelectorAll('button').forEach(x=>x.className='');
  if(q.a<0){g.style.color='var(--c)';g.textContent='Bu sorunun sayıları hatalı basılmış, şıkların hiçbiri tutmuyor. Nedenini çözümde anlattım.';return}
  b.className=d?'dg':'yn';g.style.color=d?'var(--dogru)':'var(--yanlis)';
  g.textContent=d?'Doğru!':'Bu değil. Bir daha dene ya da çözümü aç.'});

/* ---------- 6. MENÜ, TEMA, GERİ SAYIM ---------- */
function goster(yukari){
  document.querySelectorAll('.sayfa').forEach(s=>s.hidden=s.id!==sk);
  document.querySelectorAll('.skm button').forEach(b=>b.setAttribute('aria-selected',b.dataset.p===sk));
  document.querySelectorAll('.kns button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.k===kn));
  document.querySelectorAll('[data-t]').forEach(e=>e.hidden=kn>=0&&!e.dataset.t.split(' ').includes(String(kn)));
  if(yukari){const y=document.querySelector('.sinav').offsetHeight+32;if(scrollY>y)scrollTo(0,y)}
  if(sk==='p2'){ciz();basla()}}
document.querySelectorAll('.skm button').forEach(b=>b.onclick=()=>{sk=b.dataset.p;goster(true)});
document.querySelectorAll('.kns button').forEach(b=>b.onclick=()=>{kn=+b.dataset.k;goster(true)});

function tema(t){
  document.documentElement.dataset.tema=t;
  document.querySelectorAll('[data-tema-sec]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.temaSec===t));
  if(sk==='p2')ciz()}
let kayit=null;try{kayit=localStorage.getItem('fizik-tema')}catch(e){}
tema(kayit||(matchMedia('(prefers-color-scheme: dark)').matches?'tahta':'defter'));
document.querySelectorAll('[data-tema-sec]').forEach(b=>b.onclick=()=>{tema(b.dataset.temaSec);try{localStorage.setItem('fizik-tema',b.dataset.temaSec)}catch(e){}});

const GECE=new Date('2026-12-31T00:00:00+03:00'),SINAV=new Date('2026-12-31T10:20:00+03:00'),BITIS=new Date('2026-12-31T11:40:00+03:00');
$('tik').innerHTML=Array.from({length:11},(_,k)=>`<path d="M${(40+520*k*60/620).toFixed(1)} 162v16"/>`).join('');
function saat(){
  const n=Date.now(),dk=Math.ceil((SINAV-n)/6e4),p=Math.min(1,Math.max(0,(n-GECE)/(SINAV-GECE)));
  if(n<SINAV)$('kv').innerHTML=`<span>${Math.floor(dk/60)} saat</span> <span>${dk%60} dakika</span>`;
  else{$('kl').textContent=n<BITIS?'Sınav saati geldi':'Sınav bitti';$('kv').textContent=n<BITIS?'Başarılar!':'Geçmiş olsun'}
  const x=40+520*p,y=170*(1-p)**2-260*p*(1-p)+170*p*p;
  $('top').setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)})`)}
saat();setInterval(saat,1000);
addEventListener('resize',()=>{if(sk==='p2')ciz()});
goster(false);
