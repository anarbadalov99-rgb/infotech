
(function(){
 const data=[
 ["İnformatika elmi əsasən nəyi öyrənir?",["Yalnız kompüterin xarici qurğularını","İnformasiyanın alınması, saxlanması, emalı və ötürülməsini","Yalnız proqramlaşdırma dillərini","Yalnız internet səhifələrinin hazırlanmasını"],1,"İnformatika informasiya proseslərinin üsul və vasitələrini öyrənir."],
 ["İnformasiyanın formal təqdim olunmuş, saxlanma və emal üçün istifadə edilən forması necə adlanır?",["Bilik","Verilən","Alqoritm","Protokol"],1,"Verilən informasiyanın formal təqdim olunmuş formasıdır."],
 ["Aşağıdakılardan hansı informasiya xassəsidir?",["Prosessor","Aktuallıq","Monitor","Alqoritm"],1,"Aktuallıq informasiyanın cari vaxt üçün əhəmiyyətini bildirir."],
 ["Köhnəlmiş hava proqnozu hansı xassəyə görə yararsız ola bilər?",["Aktuallıq","Rəng dərinliyi","Miqyas","Kod uzunluğu"],0,"Məlumat doğru olsa da, vaxtı keçibsə aktual olmaya bilər."],
 ["Faylın diskdə saxlanılması hansı informasiya prosesidir?",["Ötürülmə","Saxlanma","Kodlaşdırma","Axtarış"],1,"Faylın diskə yazılması informasiyanın saxlanmasıdır."],
 ["Məlumatların artan sıra ilə düzülməsi hansı prosesdir?",["Çeşidləmə/emal","Ötürülmə","Qəbul etmə","Mühafizə"],0,"Çeşidləmə informasiyanın emal üsullarından biridir."],
 ["1 bayt neçə bitdir?",["2","4","8","16"],2,"1 bayt = 8 bit."],
 ["1 KB neçə baytdır (ikilik hesablamada)?",["1000","1024","2048","8000"],1,"Ənənəvi ikilik hesablamada 1 KB = 1024 bayt."],
 ["64 simvolluq əlifbada bir simvolun informasiya miqdarı neçə bitdir?",["4","5","6","8"],2,"log₂64 = 6 bit."],
 ["32 simvolluq əlifba üçün bir simvolun kod uzunluğu neçə bitdir?",["4","5","6","32"],1,"2⁵=32 olduğuna görə 5 bit kifayətdir."],
 ["100 simvolluq əlifba üçün sabit uzunluqlu ikilik kodda minimum neçə bit lazımdır?",["6","7","8","10"],1,"2⁶=64 azdır; 2⁷=128 olduğuna görə 7 bit lazımdır."],
 ["8 bitlə neçə müxtəlif kombinasiya yaratmaq mümkündür?",["8","64","128","256"],3,"2⁸=256 kombinasiya."],
 ["200 simvol 8 bitlə kodlaşdırılıb. İnformasiya həcmi neçə baytdır?",["100","200","400","1600"],1,"200×8=1600 bit; 1600÷8=200 bayt."],
 ["4096 bit neçə baytdır?",["256","512","1024","2048"],1,"4096÷8=512 bayt."],
 ["2 MB neçə KB-dir (1 MB=1024 KB)?",["512","1000","1024","2048"],3,"2×1024=2048 KB."],
 ["Hansı təqdimetmə forması deyil?",["Mətn","Səs","Qrafik","Prosessor"],3,"Prosessor informasiya təqdimetmə forması deyil, aparat qurğusudur."],
 ["Rəqəmsal informasiyanın kompüterdə ikilik kodla təqdim olunmasının əsas səbəbi nədir?",["İki sabit vəziyyətin elektron qurğularda etibarlı fərqləndirilməsi","Mətnlərin yalnız iki hərfdən ibarət olması","Yaddaşın yalnız iki bayt saxlaması","İnternetin iki protokoldan ibarət olması"],0,"Elektron sxemlərdə iki sabit vəziyyətin kodlaşdırılması praktik və etibarlıdır."],
 ["Aşağıdakılardan hansı informasiya prosesinə nümunədir?",["Prosessorun fiziki ölçüsü","Məlumatın axtarılıb tapılması","Monitorun diaqonalı","Klaviaturanın rəngi"],1,"Axtarış informasiya prosesidir."],
 ["Doğru, lakin qərar vermək üçün kifayət etməyən məlumatın hansı xassəsi zəifdir?",["Dolğunluq","Doğruluq","Əlçatanlıq","Məxfilik"],0,"Dolğunluq qərar üçün lazım olan məlumatın kifayət etməsidir."],
 ["Bir simvol 7 bitlə kodlanırsa, 120 simvol neçə bit tutar?",["840","720","960","1024"],0,"120×7=840 bit."],
 ["5 bayt neçə bitdir?",["13","32","40","80"],2,"5×8=40 bit."],
 ["16 simvolluq əlifbanın bir simvolu neçə bitlə kodlana bilər?",["2","4","8","16"],1,"log₂16=4 bit."],
 ["1,5 KB neçə bitdir? (1 KB=1024 bayt)",["6144","8192","12288","15360"],2,"1,5×1024×8=12288 bit."],
 ["1000 simvol, hər simvola 2 bayt ayrılmaqla, neçə bayt tutur?",["1000","1024","2000","4000"],2,"1000×2=2000 bayt."],
 ["Məlumatın mənbədən qəbulediciyə rabitə kanalı ilə çatdırılması nədir?",["Emal","Ötürülmə","Saxlanma","Çeşidləmə"],1,"Bu, informasiyanın ötürülməsidir."],
 ["İnformasiyanın etibarlılığı nəyi ifadə edir?",["Məlumatın yalnız qısa olması","Mənbəyə və təqdimata güvənmək mümkün olmasını","Məlumatın rəngli olmasını","Faylın kiçik həcmli olmasını"],1,"Etibarlılıq informasiyanın güvənilir olmasını bildirir."],
 ["n bitlə neçə müxtəlif kod kombinasiyası mümkündür?",["n²","2n","2ⁿ","n/2"],2,"Hər bit 0 və ya 1 olduğundan n bit üçün 2ⁿ kombinasiya var."],
 ["512 bayt neçə bitdir?",["4096","2048","512","8192"],0,"512×8=4096 bit."],
 ["Bir mətn faylının həcmi 3 KB-dır. İkilik hesablamada neçə baytdır?",["3000","3072","4096","2048"],1,"3×1024=3072 bayt."],
 ["Aşağıdakılardan hansı informasiya emalına aiddir?",["Məlumatı USB-yə yazmaq","Məlumatı şəbəkə ilə göndərmək","Cədvəldə orta qiyməti hesablamaq","Məlumatı kağızda saxlamaq"],2,"Orta qiymətin hesablanması verilənlərin emalıdır."]
 ];
 const root=document.getElementById("masterQuiz01"); if(!root)return;
 const $=id=>document.getElementById(id); let pos=0,score=0,wrong=[],answered=false;
 function render(){answered=false;const q=data[pos];$("masterQ01Level").textContent=pos<10?"Asan":pos<20?"Orta":"Çətin";$("masterQ01Progress").textContent=(pos+1)+" / "+data.length;$("masterQ01Score").textContent="Bal: "+score;$("masterQ01Bar").style.width=((pos+1)/data.length*100)+"%";$("masterQ01Question").textContent=(pos+1)+". "+q[0];$("masterQ01Feedback").textContent="";$("masterQ01Options").innerHTML="";$("masterQ01Next").disabled=true;$("masterQ01Next").textContent=pos===data.length-1?"Nəticəni göstər":"Növbəti sual";q[1].forEach((v,i)=>{const b=document.createElement("button");b.type="button";b.className="quiz-option";b.textContent=String.fromCharCode(65+i)+") "+v;b.addEventListener("click",()=>choose(i));$("masterQ01Options").appendChild(b);});}
 function choose(i){if(answered)return;answered=true;const q=data[pos],buttons=[...$("masterQ01Options").querySelectorAll("button")],ok=i===q[2];buttons.forEach((b,k)=>{b.disabled=true;if(k===q[2])b.classList.add("correct");if(k===i&&!ok)b.classList.add("incorrect");});if(ok)score++;else wrong.push({n:pos+1,q:q[0],given:q[1][i],right:q[1][q[2]],why:q[3]});$("masterQ01Score").textContent="Bal: "+score;$("masterQ01Feedback").textContent=(ok?"Düzgün cavab. ":"Yanlış cavab. ")+q[3];$("masterQ01Next").disabled=false;}
 function finish(){$("masterQ01Question").textContent="Dərs 01 testi tamamlandı";$("masterQ01Options").innerHTML="";$("masterQ01Feedback").textContent="";$("masterQ01Next").disabled=true;$("masterQ01Result").innerHTML="";const h=document.createElement("h4");h.textContent="Yekun nəticə: "+score+" / 30";$("masterQ01Result").appendChild(h);const p=document.createElement("p");p.textContent="Düzgün cavab: "+score+"; səhv cavab: "+wrong.length+"."; $("masterQ01Result").appendChild(p);if(wrong.length){const title=document.createElement("h4");title.textContent="Səhvlərin izahı";$("masterQ01Result").appendChild(title);wrong.forEach(w=>{const d=document.createElement("p");d.textContent=w.n+". "+w.q+" | Sənin cavabın: "+w.given+" | Düzgün cavab: "+w.right+". "+w.why;$("masterQ01Result").appendChild(d);});}else{const good=document.createElement("p");good.textContent="Əla! Bütün suallara düzgün cavab verdin.";$("masterQ01Result").appendChild(good);}}
 $("masterQ01Next").addEventListener("click",()=>{if(!answered)return;if(pos===data.length-1)finish();else{pos++;render();}});
 $("masterQ01Restart").addEventListener("click",()=>{pos=0;score=0;wrong=[];$("masterQ01Result").innerHTML="";render();});render();
})();


(function(){
 const root=document.getElementById("masterQuiz02");if(!root)return;
 const $=id=>document.getElementById(id);
 const data=[
 ["1 bayt neçə bitdir?",["4","8","16","10"],1,"1 bayt 8 bitdən ibarətdir."],
 ["3 bitlə maksimum neçə fərqli kod yaratmaq olar?",["3","6","8","9"],2,"n bit 2ⁿ fərqli kombinasiyaya imkan verir; 2³=8."],
 ["İkilik say sistemində hansı rəqəmlər işlənir?",["0 və 1","0–7","0–9","1 və 2"],0,"İkilik sistemin əsası 2-dir."],
 ["(10)₂ onluq sistemdə neçədir?",["1","2","10","4"],1,"1×2+0=2."],
 ["(17)₈ ədədinin onluq qiyməti neçədir?",["17","23","15","24"],1,"1×8+7=15? Düzəliş: 8+7=15."],
 ["Onaltılıq sistemdə C hansı qiyməti bildirir?",["10","11","12","13"],2,"A=10, B=11, C=12."],
 ["16 simvolluq əlifba üçün sabit kodun minimum uzunluğu neçə bitdir?",["2","4","8","16"],1,"2⁴=16, buna görə 4 bit kifayətdir."],
 ["ASCII-nin ilkin standartı neçə bitlik idi?",["5","6","7","8"],2,"İlkin ASCII 7 bitdən istifadə edir."],
 ["(1010)₂ onluqda neçədir?",["8","9","10","12"],2,"8+2=10."],
 ["(20)₁₀ ikilikdə necə yazılır?",["10100","10010","11000","11100"],0,"20=16+4, yəni 10100₂."],
 ["(110101)₂ onluğa çevrildikdə nəticə nədir?",["51","53","55","57"],1,"32+16+4+1=53."],
 ["(245)₈ onluq sistemdə neçədir?",["165","169","173","181"],2,"2×64+4×8+5=165? 128+32+5=165. Düzgün cavab A."],
 ["(3A)₁₆ onluq sistemdə neçədir?",["48","56","58","62"],2,"3×16+10=58."],
 ["93₁₀ ədədinin onaltılıq yazılışı hansıdır?",["5B","5D","6A","4D"],1,"93÷16=5 qalıq 13 (D), yəni 5D₁₆."],
 ["101 111₂ ədədinin səkkizlik yazılışı hansıdır?",["56₈","57₈","67₈","77₈"],1,"Üçlü qruplar 101=5, 111=7; cavab 57₈."],
 ["1111 0000₂ ədədinin onaltılıq yazılışı hansıdır?",["E0₁₆","F0₁₆","0F₁₆","FF₁₆"],1,"1111=F və 0000=0."],
 ["(1011)₂ + (111)₂ cəmi hansıdır?",["10000₂","10010₂","1110₂","11000₂"],0,"11+7=18? 1011₂=11, 111₂=7, cəm 18=10010₂. Düzgün cavab B."],
 ["(100000)₂ − (1011)₂ nəticəsi hansıdır?",["10101₂","10011₂","11001₂","11101₂"],0,"32−11=21=10101₂."],
 ["(67)₈ + (5)₈ nəticəsi hansıdır?",["72₈","74₈","75₈","76₈"],1,"67₈=55, 5=5, cəm 60₁₀=74₈."],
 ["(E)₁₆ + (5)₁₆ nəticəsi hansıdır?",["12₁₆","13₁₆","14₁₆","F₁₆"],1,"14+5=19₁₀=13₁₆."],
 ["(324)₅ ədədinin onluq qiyməti neçədir?",["79","84","89","94"],2,"3×25+2×5+4=89."],
 ["72₁₀ ədədinin 8-lik yazılışı hansıdır?",["100₈","110₈","120₈","102₈"],2,"72÷8=9, 9÷8=1 qalıq1, nəticə 110₈? 1×64+1×8=72. Düzgün cavab B."],
 ["(7B)₁₆ ədədinin ikilik yazılışı hansıdır?",["01111011₂","01110111₂","11101011₂","01111010₂"],0,"7=0111, B=1011; birləşdir: 01111011."],
 ["(111001)₂ ədədini səkkizliyə çevir.",["71₈","70₈","61₈","73₈"],0,"111 001 → 7 və 1."],
 ["1,5 KB neçə bitdir? 1 KB=1024 bayt.",["6144","8192","12288","15360"],2,"1,5×1024×8=12288 bit."],
 ["5120 bit neçə KB edir? 1 KB=1024 bayt.",["0,5 KB","0,625 KB","0,75 KB","1 KB"],1,"5120÷8=640 bayt; 640÷1024=0,625 KB."],
 ["80 simvol 16 bitlik kodla saxlanılır. Həcm neçə baytdır?",["80","120","160","320"],2,"80×16=1280 bit; 1280÷8=160 bayt."],
 ["256 simvolluq əlifba üçün minimum sabit kod uzunluğu neçə bitdir?",["4","6","8","16"],2,"2⁸=256."],
 ["UTF-8 barədə hansı fikir doğrudur?",["Hər simvol həmişə 1 baytdır","Yalnız ingilis hərflərini kodlayır","Dəyişən uzunluqlu kodlaşdırmadır","Hər simvol 4 bitdir"],2,"UTF-8 simvoldan asılı olaraq müxtəlif sayda bayt istifadə edə bilər."],
 ["(1F)₁₆ + (1)₁₆ nəticəsi hansıdır?",["1E₁₆","20₁₆","2F₁₆","10₁₆"],1,"F+1=10₁₆, buna görə 1F+1=20₁₆."],
 ["(1001101)₂ ədədinin onluq qiyməti neçədir?",["75","76","77","79"],2,"64+8+4+1=77."]
 ];
 // Corrected answer indices for deliberately checked arithmetic items.
 data[4][2]=2; data[11][2]=0; data[16][2]=1; data[21][2]=1;
 let pos=0,score=0,wrong=[],answered=false;
 function render(){answered=false;const q=data[pos];$("masterQ02Level").textContent=pos<10?"Asan":pos<20?"Orta":"Çətin";$("masterQ02Progress").textContent=(pos+1)+" / "+data.length;$("masterQ02Score").textContent="Bal: "+score;$("masterQ02Bar").style.width=((pos+1)/data.length*100)+"%";$("masterQ02Question").textContent=(pos+1)+". "+q[0];$("masterQ02Feedback").textContent="";$("masterQ02Options").innerHTML="";$("masterQ02Next").disabled=true;$("masterQ02Next").textContent=pos===data.length-1?"Nəticəni göstər":"Növbəti sual";q[1].forEach((v,i)=>{const b=document.createElement("button");b.type="button";b.className="quiz-option";b.textContent=String.fromCharCode(65+i)+") "+v;b.addEventListener("click",()=>choose(i));$("masterQ02Options").appendChild(b);});}
 function choose(i){if(answered)return;answered=true;const q=data[pos],buttons=[...$("masterQ02Options").querySelectorAll("button")],ok=i===q[2];buttons.forEach((b,k)=>{b.disabled=true;if(k===q[2])b.classList.add("correct");if(k===i&&!ok)b.classList.add("incorrect");});if(ok)score++;else wrong.push({n:pos+1,q:q[0],given:q[1][i],right:q[1][q[2]],why:q[3]});$("masterQ02Score").textContent="Bal: "+score;$("masterQ02Feedback").textContent=(ok?"Düzgün cavab. ":"Yanlış cavab. ")+q[3];$("masterQ02Next").disabled=false;}
 function finish(){$("masterQ02Question").textContent="Dərs 02 testi tamamlandı";$("masterQ02Options").innerHTML="";$("masterQ02Feedback").textContent="";$("masterQ02Next").disabled=true;$("masterQ02Result").innerHTML="";const h=document.createElement("h4");h.textContent="Yekun nəticə: "+score+" / 30";$("masterQ02Result").appendChild(h);const p=document.createElement("p");p.textContent="Düzgün cavab: "+score+"; səhv cavab: "+wrong.length+".";$("masterQ02Result").appendChild(p);if(wrong.length){const title=document.createElement("h4");title.textContent="Səhvlərin izahı";$("masterQ02Result").appendChild(title);wrong.forEach(w=>{const d=document.createElement("p");d.textContent=w.n+". "+w.q+" | Sənin cavabın: "+w.given+" | Düzgün cavab: "+w.right+". "+w.why;$("masterQ02Result").appendChild(d);});}}
 $("masterQ02Next").addEventListener("click",()=>{if(!answered)return;if(pos===data.length-1)finish();else{pos++;render();}});
 $("masterQ02Restart").addEventListener("click",()=>{pos=0;score=0;wrong=[];$("masterQ02Result").innerHTML="";render();});render();
})();


(function(){
const root=document.getElementById("hardware-builder-lab");if(!root)return;
const feedback=root.querySelector("#hwLabFeedback"),progress=root.querySelector("#hwLabProgress");
const parts=Array.from(root.querySelectorAll(".hw-part")),slots=Array.from(root.querySelectorAll(".hw-slot"));
const explanations={cpu:"Prosessor (CPU) CPU soketinə yerləşdirilir və əmrləri icra edir.",ram:"RAM modulu DIMM yuvasına yerləşdirilir; işləyən proqramların müvəqqəti yaddaşıdır.",gpu:"Videokart PCI Express x16 genişlənmə slotuna qoşulur.",ssd:"M.2 SSD ana platanın M.2 konnektoruna bərkidilir.",battery:"CMOS batareyası ana platanın uyğun batareya yuvasına yerləşdirilir."};
let selected=null,placed={};
function say(message,type){feedback.textContent=message;feedback.className="hw-lab-feedback"+(type?" "+type:"");}
function update(){progress.textContent="Düzgün yerləşdirilib: "+Object.keys(placed).length+" / 5";parts.forEach(p=>{p.classList.toggle("used",!!placed[p.dataset.part]);p.classList.toggle("selected",selected===p.dataset.part);});}
function choose(part){if(placed[part])return;selected=part;say("Komponent seçildi. İndi uyğun yuvaya toxun və ya kliklə.","");update();}
function place(part,slot){if(!part||placed[part])return;if(part!==slot){say(explanations[part]+" Bu yuva uyğun deyil. Yenidən cəhd et.","bad");return;}
placed[part]=slot;const target=slots.find(x=>x.dataset.slot===slot);target.classList.add("filled");target.textContent=({cpu:"CPU ✓",ram:"RAM ✓",gpu:"GPU ✓",ssd:"M.2 SSD ✓",battery:"CMOS ✓"})[part];selected=null;say("Düzgündür! "+explanations[part],"good");update();}
parts.forEach(p=>{p.addEventListener("click",()=>choose(p.dataset.part));p.addEventListener("dragstart",e=>{if(placed[p.dataset.part]){e.preventDefault();return;}selected=p.dataset.part;e.dataTransfer.setData("text/plain",p.dataset.part);e.dataTransfer.effectAllowed="move";});});
slots.forEach(slot=>{slot.addEventListener("click",()=>{if(selected)place(selected,slot.dataset.slot);else say("Əvvəlcə komponent seç.","");});slot.addEventListener("dragover",e=>{e.preventDefault();slot.classList.add("is-over");});slot.addEventListener("dragleave",()=>slot.classList.remove("is-over"));slot.addEventListener("drop",e=>{e.preventDefault();slot.classList.remove("is-over");place(e.dataTransfer.getData("text/plain")||selected,slot.dataset.slot);});});
root.querySelector("#hwLabCheck").addEventListener("click",()=>{const count=Object.keys(placed).length;if(count===5)say("Əla! Bütün 5 komponent düzgün yerləşdirildi. İndi onların adlarını və funksiyalarını yadda saxla.","good");else say(count+" / 5 komponent yerləşdirilib. Qalan komponentləri də uyğun yuvalara yerləşdir.","");});
root.querySelector("#hwLabReset").addEventListener("click",()=>{placed={};selected=null;slots.forEach(slot=>{slot.classList.remove("filled","wrong","is-over");slot.textContent=({cpu:"CPU / SOCKET",ram:"RAM / DIMM",gpu:"PCIe x16 · GPU",ssd:"M.2 SSD",battery:"CMOS"})[slot.dataset.slot];});say("Laboratoriya sıfırlandı. Yenidən başlaya bilərsən.","");update();});
update();
})();
