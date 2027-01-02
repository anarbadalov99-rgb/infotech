const pyDefault=document.getElementById('pythonCode').value;let pyodideInstance=null;
const pyExamples={variables:'ad = "InfoTech"\nprint(ad)',condition:'bal = 82\nif bal >= 51:\n    print("Keçdin")\nelse:\n    print("Təkrar et")',loop:'for eded in range(1, 6):\n    print(eded, eded ** 2)',function:'def salamla(ad):\n    return f"Salam, {ad}!"\n\nprint(salamla("dost"))'};
document.querySelectorAll('[data-python-example]').forEach(b=>b.addEventListener('click',()=>{document.getElementById('pythonCode').value=pyExamples[b.dataset.pythonExample];document.getElementById('pythonStatus').textContent='Nümunə yükləndi.';}));
document.getElementById('resetPython').addEventListener('click',()=>{document.getElementById('pythonCode').value=pyDefault;document.getElementById('pythonOutput').textContent='Nəticə burada görünəcək...';});
document.getElementById('runPython').addEventListener('click',async()=>{const status=document.getElementById('pythonStatus'),out=document.getElementById('pythonOutput'),btn=document.getElementById('runPython');btn.disabled=true;status.textContent='Python mühərriki hazırlanır...';out.textContent='';try{if(!pyodideInstance){if(!window.loadPyodide)await new Promise((ok,no)=>{const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js';sc.onload=ok;sc.onerror=()=>no(new Error('Pyodide yüklənmədi. İnternet bağlantısını yoxla.'));document.head.appendChild(sc);});pyodideInstance=await window.loadPyodide();}let captured='';pyodideInstance.setStdout({batched:v=>{captured+=v+'\n';}});pyodideInstance.setStderr({batched:v=>{captured+=v+'\n';}});await pyodideInstance.runPythonAsync(document.getElementById('pythonCode').value);out.textContent=captured.trimEnd()||'Kod uğurla icra olundu, çıxış məlumatı yoxdur.';status.textContent='İcra tamamlandı.';}catch(e){out.textContent=String(e);status.textContent='İcra zamanı xəta baş verdi.';}finally{btn.disabled=false;}});
const terminalOutput=document.getElementById('terminalOutput'),terminalInput=document.getElementById('terminalInput');let fsTree,cwd;
function resetTerminal(){fsTree={'/':{home:{student:{Documents:{},Downloads:{},'notes.txt':'InfoTech Linux Lab faylı.'}},etc:{hostname:'infotech-lab'},var:{log:{}}}};cwd='/home/student';terminalOutput.textContent='InfoTech Linux Lab [tədris simulyatoru]\nYardım üçün: help\nstudent@infotech:~$ ';}
function parts(p){return p.split('/').filter(Boolean);}function normalize(p){const a=p.startsWith('/')?[]:parts(cwd);for(const x of parts(p)){if(x==='..')a.pop();else if(x!=='.')a.push(x);}return '/'+a.join('/');}
function nodeAt(p){let n=fsTree['/'];for(const x of parts(p)){if(!n||typeof n[x]!=='object')return null;n=n[x];}return n;}
function parentName(p){const a=parts(normalize(p)),name=a.pop();return{parent:'/'+a.join('/'),name};}function prompt(){return 'student@infotech:'+(cwd==='/home/student'?'~':cwd)+'$ ';}
function appendResult(v){terminalOutput.textContent+=v+'\n'+prompt();terminalOutput.scrollTop=terminalOutput.scrollHeight;}
function runCommand(raw){const a=raw.trim().split(/\s+/),cmd=a.shift(),arg=a[0];let out='';if(!cmd)return;if(cmd==='help')out='Əmrlər: pwd, ls, cd, mkdir, touch, cat, echo, whoami, hostname, clear, help';else if(cmd==='clear'){terminalOutput.textContent=prompt();return;}else if(cmd==='pwd')out=cwd;else if(cmd==='whoami')out='student';else if(cmd==='hostname')out='infotech-lab';else if(cmd==='ls'){const n=nodeAt(arg?normalize(arg):cwd);out=n&&typeof n==='object'?(Object.keys(n).join('  ')||'(boş qovluq)'):'ls: belə qovluq yoxdur';}else if(cmd==='cd'){const d=normalize(arg||'/home/student');if(nodeAt(d))cwd=d;else out='cd: belə qovluq yoxdur';}else if(cmd==='mkdir'||cmd==='touch'){if(!arg)out='Ad göstərilməyib';else{const p=parentName(arg),n=nodeAt(p.parent);if(!n)out='Valideyn qovluq yoxdur';else if(Object.prototype.hasOwnProperty.call(n,p.name))out='Obyekt artıq mövcuddur';else n[p.name]=cmd==='mkdir'?{}:'';}}else if(cmd==='cat'){const p=parentName(arg||''),n=nodeAt(p.parent);out=n&&typeof n[p.name]==='string'?n[p.name]:'Fayl tapılmadı';}else if(cmd==='echo')out=a.join(' ').replace(/^["']|["']$/g,'');else out=cmd+': dəstəklənməyən əmr. help yaz.';if(out)appendResult(out);else terminalOutput.textContent+=prompt();}
document.getElementById('terminalForm').addEventListener('submit',e=>{e.preventDefault();const raw=terminalInput.value;terminalInput.value='';terminalOutput.textContent+=raw+'\n';runCommand(raw);});
document.getElementById('terminalReset').addEventListener('click',resetTerminal);document.getElementById('terminalHelp').addEventListener('click',()=>{terminalOutput.textContent+='help\n';runCommand('help');});resetTerminal();
document.querySelectorAll('[data-lab-tab]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-lab-tab]').forEach(t=>t.classList.toggle('active',t===b));['python','linux','network'].forEach(name=>document.getElementById(name+'Lab').hidden=b.dataset.labTab!==name);}));

const pythonTaskCode={
 sum:'# [3, 5, 8] siyahisinin cemini hesabla\nededler = [3, 5, 8]\n# Həllini burada yaz\n',
 even:'# 1-den 10-a qeder cut ededleri cap et\nfor eded in range(1, 11):\n    # Şərti burada yaz\n    pass\n',
 function:'# Kvadrat qaytaran kvadrat() funksiyasini yaz\ndef kvadrat(eded):\n    # Funksiyanin məntiqini tamamla\n    pass\n\nprint(kvadrat(7))'
};
document.querySelectorAll('[data-python-task]').forEach(b=>b.addEventListener('click',()=>{
 document.getElementById('pythonCode').value=pythonTaskCode[b.dataset.pythonTask];
 document.getElementById('pythonStatus').textContent='Tapşırıq yükləndi. Şərti oxu, kodu tamamla və icra et.';
 document.getElementById('pythonCode').focus();
}));
document.querySelectorAll('[data-linux-task]').forEach(b=>b.addEventListener('click',()=>{
 document.querySelector('[data-lab-tab="linux"]').click();
 document.getElementById('terminalInput').value=b.dataset.linuxTask;
 document.getElementById('terminalInput').focus();
}));


function ipv4ToInt(value){const p=value.trim().split('.');if(p.length!==4||p.some(x=>!/^\d{1,3}$/.test(x)||Number(x)>255))return null;return p.reduce((n,x)=>((n*256)+Number(x))>>>0,0)>>>0;}
function intToIpv4(n){return [(n>>>24)&255,(n>>>16)&255,(n>>>8)&255,n&255].join('.');}
function calculateNetwork(){const ipText=document.getElementById('netIp').value,cidr=Number(document.getElementById('netCidr').value.replace('/','')),ip=ipv4ToInt(ipText),status=document.getElementById('netStatus'),box=document.getElementById('netResults');if(ip===null||!Number.isInteger(cidr)||cidr<0||cidr>32){status.textContent='Yanlış IPv4 ünvanı və ya CIDR prefiksi. Məsələn: 192.168.1.10 və /24.';box.innerHTML='';return;}const size=Math.pow(2,32-cidr),mask=cidr===0?0:(0xffffffff<<(32-cidr))>>>0,network=(ip&mask)>>>0,broadcast=(network+size-1)>>>0,first=cidr<=30?network+1:network,last=cidr<=30?broadcast-1:broadcast,usable=cidr<=30?Math.max(0,size-2):(cidr===31?2:1),range=cidr<=30?intToIpv4(first)+' – '+intToIpv4(last):(cidr===31?'RFC 3021: hər iki ünvan istifadə oluna bilər':'/32: tək host marşrutu; ayrıca host diapazonu yoxdur');const rows=[['Subnet maskası',intToIpv4(mask)],['Şəbəkə ünvanı',intToIpv4(network)],['Broadcast',intToIpv4(broadcast)],['İstifadə edilə bilən diapazon',range],['Ünvan sayı',size.toLocaleString('en-US')],['İstifadə edilə bilən host',usable.toLocaleString('en-US')]];box.innerHTML=rows.map(r=>'<div class="net-result"><small>'+r[0]+'</small><strong>'+r[1]+'</strong></div>').join('');status.textContent='Hesablama tamamlandı: '+ipText+'/'+cidr+'.';}
document.getElementById('calculateSubnet').addEventListener('click',calculateNetwork);
document.getElementById('netCidr').addEventListener('change',calculateNetwork);document.getElementById('netIp').addEventListener('keydown',e=>{if(e.key==='Enter')calculateNetwork();});calculateNetwork();

// Helpdesk ticket training simulator
const ticketTemplates={
 network:{summary:'İstifadəçi ortaq şəbəkə qovluğunu aça bilmir. Dəqiq xəta mesajı və problemin başlama vaxtı istifadəçidən soruşulmalıdır.',impact:'İlkin məlumata görə bir istifadəçi təsirlənir; eyni şöbədə digər istifadəçilərdə də yoxlama aparılmalıdır.',steps:'Cihazın şəbəkə bağlantısı, IP/gateway/DNS konfiqurasiyası və paylaşım yolunun əlçatanlığı yoxlanılmalıdır.',next:'Share və NTFS icazələrini səlahiyyət daxilində yoxla; problem davam edərsə File Server administratoruna eskalasiya et.'},
 slowpc:{summary:'İstifadəçi kompüterin yavaş işlədiyini bildirir. Başlama vaxtı və hansı əməliyyatlarda yavaşıma olduğu dəqiqləşdirilməlidir.',impact:'Bir işçi və onun gündəlik iş prosesi təsirlənir; digər cihazlarla müqayisə aparılmalıdır.',steps:'Task Manager və Resource Monitor-da CPU/RAM/Disk istifadəsi, disk boşluğu və Event Viewer hadisələri yoxlanılmalıdır.',next:'Resurs istifadəsinin səbəbi müəyyən edilməzsə sistem administratoruna eskalasiya et; təsdiqsiz proqram silmə və təhlükəsizlik vasitələrini söndürmə.'},
 printer:{summary:'Şöbənin şəbəkə printerindən çap əmri çıxmır. Printer modeli, xəta mesajı və təsirlənən istifadəçilər dəqiqləşdirilməlidir.',impact:'Bir şöbənin çap prosesi təsirlənə bilər.',steps:'Printerin enerji və şəbəkə bağlantısı, çap növbəsi, düzgün printer seçimi və driver yoxlanılmalıdır.',next:'Print Spooler və çap serveri üzrə əlavə araşdırma üçün sistem administratoruna ötür.'},
 account:{summary:'İstifadəçi domain hesabı ilə daxil ola bilmir. Dəqiq xəta, cihaz və son uğurlu giriş vaxtı qeydə alınmalıdır.',impact:'Bir istifadəçinin işə girişi dayanıb; digər istifadəçilərin də təsirlənib-təsirlənmədiyi yoxlanılmalıdır.',steps:'Şəbəkə/DNS, sistem vaxtı, düzgün domain, hesabın aktiv və kilidli vəziyyəti yoxlanılmalıdır.',next:'Hesab dəyişikliyi yalnız istifadəçi identifikasiyası və təsdiqlənmiş prosedur əsasında aparılmalıdır; DC problemi şübhəsində AD administratoruna eskalasiya et.'},
 security:{summary:'İstifadəçi özü başlamadığı MFA təsdiq sorğusu alıb. Sorğunu təsdiqləməyib və hadisəni bildirmək istəyir.',impact:'İstifadəçi hesabının kompromet riski mövcuddur; əlaqəli girişlər və sessiyalar yoxlanılmalıdır.',steps:'Sorğunun vaxtı, istifadəçi, cihaz və bildiriş məlumatı qeydə alınmalı; həssas autentifikasiya məlumatları toplanmamalıdır.',next:'İstifadəçiyə sorğunu rədd etməyi bildir və dərhal SOC/Information Security komandasına eskalasiya et.'}
};
const scenarioSelect=document.getElementById('ticketScenario');
function loadTicketScenario(){const t=ticketTemplates[scenarioSelect.value];document.getElementById('ticketSummary').value=t.summary;document.getElementById('ticketImpact').value=t.impact;document.getElementById('ticketSteps').value=t.steps;document.getElementById('ticketNext').value=t.next;document.getElementById('ticketPriority').value=scenarioSelect.value==='security'?'P1 — Kritik':scenarioSelect.value==='network'?'P2 — Yüksək':'P3 — Normal';}
scenarioSelect.addEventListener('change',loadTicketScenario);loadTicketScenario();
document.getElementById('buildTicket').addEventListener('click',()=>{
 const fields={user:document.getElementById('ticketUser').value.trim(),asset:document.getElementById('ticketAsset').value.trim(),priority:document.getElementById('ticketPriority').value,when:document.getElementById('ticketWhen').value.trim(),summary:document.getElementById('ticketSummary').value.trim(),impact:document.getElementById('ticketImpact').value.trim(),steps:document.getElementById('ticketSteps').value.trim(),next:document.getElementById('ticketNext').value.trim()};
 const missing=Object.entries(fields).filter(([k,v])=>k!=='priority'&&!v).map(([k])=>({user:'İstifadəçi/şöbə',asset:'Cihaz/aktiv',when:'Başlama vaxtı',summary:'Problem təsviri',impact:'Təsir dairəsi',steps:'Yoxlama addımları',next:'Növbəti addım'}[k]));
 const out=['HELPDESK TICKET', 'Prioritet: '+fields.priority,'İstifadəçi/şöbə: '+fields.user,'Cihaz/aktiv: '+fields.asset,'Başlama vaxtı: '+fields.when,'','Problem və simptom: '+fields.summary,'','Təsir dairəsi: '+fields.impact,'','Yoxlama addımları və nəticə: '+fields.steps,'','Növbəti addım / eskalasiya: '+fields.next].join('\n');
 document.getElementById('ticketPreview').textContent=out;
 document.getElementById('ticketStatus').textContent=missing.length?'Ticket yaradıldı, lakin bu sahələr tamamlanmalıdır: '+missing.join(', ')+'.':'Ticket tamdır. İndi prioritetin təsir və təcililiyə uyğunluğunu, məlumatların dəqiqliyini və eskalasiya ünvanını yoxla.';
});
document.getElementById('resetTicket').addEventListener('click',()=>{['ticketUser','ticketAsset','ticketWhen','ticketSummary','ticketImpact','ticketSteps','ticketNext'].forEach(id=>document.getElementById(id).value='');document.getElementById('ticketPriority').value='P3 — Normal';document.getElementById('ticketPreview').textContent='Ticket məzmunu burada görünəcək...';document.getElementById('ticketStatus').textContent='Sahələr sıfırlandı.';});
document.querySelectorAll('[data-lab-tab]').forEach(b=>b.addEventListener('click',()=>{['python','linux','network','ticket','soc'].forEach(name=>{const pane=document.getElementById(name+'Lab');if(pane)pane.hidden=b.dataset.labTab!==name;});}));
const itQuiz=[
{q:'CIA triadasında məxfiliyin əsas məqsədi nədir?',o:['Məlumatın yalnız icazəli şəxslər üçün əlçatan olması','Sistemin həmişə işləməsi','Məlumatın ehtiyat nüsxəsinin alınması','Şəbəkə sürətinin artırılması'],a:0,e:'Məxfilik məlumatın icazəsiz açıqlanmasının qarşısını alır.'},
{q:'RAM hansı yaddaş növüdür?',o:['Daimi optik yaddaş','Operativ və uçucu yaddaş','Yalnız oxunan firmware','Şəbəkə yaddaşı'],a:1,e:'RAM enerji kəsildikdə məzmununu itirən operativ yaddaşdır.'},
{q:'Windows-da proses və resurs istifadəsini ilkin yoxlamaq üçün hansı alət uyğundur?',o:['Disk Management','Registry Editor','Task Manager','Character Map'],a:2,e:'Task Manager prosesləri və CPU, RAM, disk istifadəsini göstərir.'},
{q:'Linux-da cari iş qovluğunu hansı əmr göstərir?',o:['pwd','mkdir','touch','whoami'],a:0,e:'pwd cari working directory yolunu göstərir.'},
{q:'192.168.1.10/24 ünvanında şəbəkə ünvanı hansıdır?',o:['192.168.1.10','192.168.1.255','192.168.0.0','192.168.1.0'],a:3,e:'/24 maskası 255.255.255.0-dır; son oktet host hissəsidir.'},
{q:'DHCP-nin əsas funksiyası nədir?',o:['Domen adlarını IP-yə çevirmək','IP konfiqurasiyasını avtomatik paylamaq','E-poçt göndərmək','Faylları şifrələmək'],a:1,e:'DHCP hostlara IP, maska, gateway və DNS kimi parametrləri paylaya bilər.'},
{q:'Active Directory-də istifadəçiləri və kompüterləri məntiqi qruplaşdırmaq üçün nə istifadə olunur?',o:['OU','DNS A record','Subnet mask','Print queue'],a:0,e:'Organizational Unit obyektləri təşkil etməyə və GPO tətbiqinə kömək edir.'},
{q:'VirtualBox NAT rejimində VM adətən necə şəbəkəyə çıxır?',o:['Host ilə eyni LAN-da ayrıca fiziki cihaz kimi','Heç bir şəbəkəyə qoşulmur','Host vasitəsilə xarici şəbəkəyə çıxır','Yalnız digər VM-lərlə danışır'],a:2,e:'NAT VM-in host bağlantısından istifadə edərək xarici şəbəkəyə çıxmasına imkan verir.'},
{q:'Python-da siyahının elementlərini ardıcıl emal etmək üçün hansı konstruksiya uyğundur?',o:['for dövrü','class atributu','import alias','try/except'],a:0,e:'for dövrü iterable obyektin elementləri üzərində təkrarlanır.'},
{q:'MFA nə tələb edir?',o:['Eyni şifrənin iki dəfə yazılmasını','İki fərqli autentifikasiya faktor kateqoriyasını','İki istifadəçi adını','Yalnız biometrikanı'],a:1,e:'MFA fərqli kateqoriyalardan ən azı iki faktor tələb edir.'},
{q:'IDS və IPS arasındakı əsas fərq hansıdır?',o:['IDS yalnız backup edir','IPS logları silir','IDS şübhəli fəaliyyəti aşkarlayır, IPS bloklamağa da müdaxilə edə bilər','Heç bir fərq yoxdur'],a:2,e:'IDS aşkarlama və xəbərdarlıq, IPS isə aşkarlama ilə yanaşı bloklama funksiyası da daşıya bilər.'},
{q:'SIEM alert-i necə qəbul edilməlidir?',o:['Hücumun qəti sübutu kimi','Araşdırılmalı siqnal kimi','Həmişə false positive kimi','Antivirus yeniləməsi kimi'],a:1,e:'Alert kontekst, loglar və əlavə sübutlarla təhlil edilməlidir.'},
{q:'Helpdesk ticket-də hansı məlumatı saxlamaq olmaz?',o:['Cihazın inventar nömrəsi','Problemin başlama vaxtı','Yoxlama nəticələri','İstifadəçinin açıq şifrəsi və MFA kodu'],a:3,e:'Autentifikasiya sirləri ticket-də və adi yazışmada saxlanmamalıdır.'},
{q:'Bir çox istifadəçidə eyni anda internet dayanıbsa, hansı qiymətləndirmə daha uyğundur?',o:['Təsir yüksək ola bilər və prioritet artırıla bilər','Mütləq P4 seçilməlidir','Yalnız bir kompüterin siçanı yoxlanmalıdır','Ticket açmağa ehtiyac yoxdur'],a:0,e:'Təsir dairəsi böyükdür; urgency və təşkilatın matrisi əsasında yüksək prioritet verilə bilər.'},
{q:'Şübhəli MFA sorğusu alan istifadəçi üçün düzgün ilkin addım hansıdır?',o:['Sorğunu təsdiqləmək','MFA-nı söndürmək','Sorğunu təsdiqləməmək və təhlükəsizlik komandasına bildirmək','Şifrəni həmkarına göndərmək'],a:2,e:'Gözlənilməyən MFA sorğusu rədd edilməli və prosedura uyğun eskalasiya olunmalıdır.'}
];
const quizRoot=document.getElementById('itQuizQuestions');
function renderItQuiz(){quizRoot.innerHTML=itQuiz.map((q,i)=>'<article class="lab-task-card"><span class="lab-task-level">Sual '+(i+1)+' / '+itQuiz.length+'</span><h5>'+q.q+'</h5>'+q.o.map((opt,j)=>'<label style="display:flex;gap:8px;align-items:flex-start;margin:9px 0"><input type="radio" name="itq'+i+'" value="'+j+'"><span>'+opt+'</span></label>').join('')+'<p class="it-quiz-explanation" id="itqexp'+i+'" hidden></p></article>').join('');}
renderItQuiz();
document.getElementById('gradeItQuiz').addEventListener('click',()=>{
 let score=0,answered=0;
 itQuiz.forEach((q,i)=>{const selected=document.querySelector('input[name="itq'+i+'"]:checked'),exp=document.getElementById('itqexp'+i);exp.hidden=false;if(selected){answered++;if(Number(selected.value)===q.a){score++;exp.textContent='Düzgün cavab. '+q.e;}else exp.textContent='Düzgün cavab: '+q.o[q.a]+'. '+q.e;}else exp.textContent='Cavab seçilməyib. Düzgün cavab: '+q.o[q.a]+'. '+q.e;});
 const pct=Math.round(score/itQuiz.length*100);
 document.getElementById('itQuizResult').textContent='Nəticə: '+score+'/'+itQuiz.length+' ('+pct+'%). Cavablandırılıb: '+answered+'/'+itQuiz.length+'. '+(pct>=80?'Çox yaxşı — mövzuları praktikada möhkəmləndir.':pct>=60?'Yaxşı başlanğıcdır — izahları oxu və zəif mövzuları təkrar et.':'Mövzuları yenidən nəzərdən keçir, sonra sınağı təkrar et.');
});
document.getElementById('resetItQuiz').addEventListener('click',()=>{renderItQuiz();document.getElementById('itQuizResult').textContent='15 sual · Hər sual 1 bal.';});


/* SOC analyst triage simulator: synthetic defensive training logs only. */
const socCases={
vpn:{title:'Çoxsaylı VPN uğursuz girişləri',expected:'true_positive',severity:'high',action:'identity',summary:'Bir hesab üçün müxtəlif mənbələrdən uğursuz girişlərdən sonra naməlum cihazdan uğurlu giriş qeydə alınıb. Credential stuffing və ya başqa səbəb ehtimalını araşdır.',logs:[
['08:41:03','VPN-GW','Event 4625','user=asmith src=198.51.100.24 result=FAIL'],
['08:41:19','VPN-GW','Event 4625','user=asmith src=198.51.100.24 result=FAIL'],
['08:42:02','VPN-GW','Event 4625','user=asmith src=203.0.113.77 result=FAIL'],
['08:43:11','VPN-GW','Event 4624','user=asmith src=203.0.113.77 result=SUCCESS mfa=approved'],
['08:44:20','VPN-GW','Session','user=asmith device=unknown geo=unusual session=active']]},
mfa:{title:'Gözlənilməyən MFA təsdiqi',expected:'true_positive',severity:'critical',action:'contain',summary:'İstifadəçi özü başlamadığı MFA sorğusunun təsdiqləndiyini bildirib. Yeni cihazdan giriş və xarici ünvana poçt yönləndirmə qaydası qeydə alınıb.',logs:[
['09:12:10','Identity','MFA Request','user=jlee device=unknown result=PUSH_SENT'],
['09:12:28','Identity','MFA Result','user=jlee result=APPROVED source=unrecognized_device'],
['09:13:04','Cloud App','Sign-in','user=jlee result=SUCCESS ip=203.0.113.19'],
['09:14:55','Cloud App','Activity','user=jlee mailbox_rule=created rule=forward_external'],
['09:16:21','Service Desk','User Report','user=jlee approval_not_initiated_by_user']]},
powershell:{title:'PowerShell fəaliyyəti — kontekst tələb olunur',expected:'needs_more',severity:'medium',action:'monitor',summary:'EDR PowerShell prosesinin başladığını alert edib. Proses Microsoft tərəfindən imzalanıb, təsdiqlənmiş dəyişiklik pəncərəsi ilə üst-üstə düşür. Təkcə PowerShell istifadəsi zərərli fəaliyyət demək deyil.',logs:[
['10:02:01','EDR','Process Start','host=WS-022 user=itadmin image=powershell.exe'],
['10:02:02','EDR','Process Metadata','parent=explorer.exe signed=Microsoft script=maintenance_check.ps1'],
['10:02:03','Change Mgmt','Change Record','CHG-1042 approved window=10:00-10:30'],
['10:03:20','EDR','Network','host=WS-022 outbound=none indicator=none'],
['10:05:11','EDR','Process End','host=WS-022 exit_code=0']]},
exfil:{title:'Qeyri-adi outbound trafik',expected:'needs_more',severity:'high',action:'escalate',summary:'Fayl serverindən böyük həcmdə xarici trafik qeydə alınıb. Eyni vaxtda backup job işləyib, lakin ilkin axtarışda təsdiqlənmiş dəyişiklik tapılmayıb. Məlumat sızması nəticəsi çıxarmaq üçün əlavə sübut lazımdır.',logs:[
['02:10:00','NetFlow','Traffic Alert','host=FS-01 outbound=8.4GB destination=198.51.100.88'],
['02:12:15','Firewall','Connection','src=FS-01 dst=198.51.100.88 port=443 action=ALLOW'],
['02:14:40','Backup','Job Status','job=nightly-sync status=RUNNING owner=Infrastructure'],
['02:17:02','Asset Inventory','Host Role','FS-01 role=File Server classification=Internal'],
['02:20:30','Change Mgmt','Change Record','No matching approved change found in initial lookup']]}
};
const socCaseSelect=document.getElementById('socCase');
const socSummary=document.getElementById('socCaseSummary');
const socLogList=document.getElementById('socLogList');
function renderSocLogs(){
 const c=socCases[socCaseSelect.value],term=document.getElementById('socLogFilter').value.toLowerCase();
 const rows=c.logs.filter(r=>r.join(' ').toLowerCase().includes(term));
 socLogList.textContent='';
 if(!rows.length){socLogList.textContent='Axtarışa uyğun log tapılmadı.';return;}
 rows.forEach(r=>{
  const card=document.createElement('div');card.style.cssText='padding:10px;border:1px solid rgba(120,160,190,.35);border-radius:9px;font-size:.9rem';
  const title=document.createElement('strong');title.textContent=r[0]+' · '+r[2];title.style.display='block';
  const detail=document.createElement('div');detail.textContent=r[3];
  const src=document.createElement('small');src.textContent='Mənbə: '+r[1];
  card.append(title,detail,src);socLogList.appendChild(card);
 });
}
function loadSocCase(){
 const c=socCases[socCaseSelect.value];socSummary.textContent=c.title+' — '+c.summary;
 document.getElementById('socLogFilter').value='';renderSocLogs();
 document.getElementById('socFeedback').textContent='Hadisələri zaman ardıcıllığı ilə təhlil et. Bir log sətri təkbaşına yekun nəticə üçün kifayət etməyə bilər.';
 document.getElementById('socReport').textContent='Araşdırma qeydi burada yaradılacaq...';
}
socCaseSelect.addEventListener('change',loadSocCase);
document.getElementById('socLogFilter').addEventListener('input',renderSocLogs);
loadSocCase();
document.getElementById('socSubmit').addEventListener('click',()=>{
 const c=socCases[socCaseSelect.value],v=document.getElementById('socVerdict').value,s=document.getElementById('socSeverity').value,a=document.getElementById('socAction').value,n=document.getElementById('socNotes').value.trim();
 const names={true_positive:'True Positive',false_positive:'False Positive',benign:'Benign / Authorized',needs_more:'Needs More Investigation'};
 const priorities={critical:'Kritik',high:'Yüksək',medium:'Orta',low:'Aşağı'};
 if(!v||!s||!a||!n){document.getElementById('socFeedback').textContent='Təsnifat, prioritet, növbəti addım və analitik qeydi doldur.';return;}
 const lines=['SOC ANALYST CASE NOTE','Case: '+socCaseSelect.value.toUpperCase(),'Alert: '+c.title,'Təsnifat: '+names[v],'Prioritet: '+priorities[s],'Növbəti addım: '+a,'','Analitik qeydi:',n,'','Sübut xülasəsi:'];
 c.logs.forEach(r=>lines.push(r.join(' | ')));
 lines.push('','Qeyd: Simulyasiya datasıdır; real mühitdə əlavə təsdiq və prosedur tələb olunur.');
 document.getElementById('socReport').textContent=lines.join(String.fromCharCode(10));
 document.getElementById('socFeedback').textContent=(v===c.expected?'Təsnifat sübutlarla uyğundur. ':'Təsnifatı yenidən nəzərdən keçir: gözlənilən təlim yanaşması '+names[c.expected]+'. ')+(a===c.action?'Növbəti addım uyğundur. ':'Növbəti addım seçimini əsaslandır. ')+'Hesabat yaradıldı.';
});
document.getElementById('socReset').addEventListener('click',()=>{
 ['socVerdict','socSeverity','socAction'].forEach(id=>document.getElementById(id).value='');
 document.getElementById('socNotes').value='';
 document.getElementById('socReport').textContent='Araşdırma qeydi burada yaradılacaq...';
 document.getElementById('socFeedback').textContent='Qiymətləndirmə sıfırlandı.';
});


/* Windows Event ID, Linux auth.log and SIEM correlation practice. */
const linuxSocCases={
ssh:{summary:'SSH autentifikasiyası: bir neçə uğursuz cəhddən sonra eyni hesabla uğurlu giriş.',finding:'brute',logs:[
'Jan 02 08:10:11 srv-web sshd[1201]: Failed password for invalid user test from 203.0.113.44 port 52110 ssh2',
'Jan 02 08:10:19 srv-web sshd[1208]: Failed password for admin from 203.0.113.44 port 52114 ssh2',
'Jan 02 08:10:28 srv-web sshd[1214]: Failed password for admin from 203.0.113.44 port 52118 ssh2',
'Jan 02 08:11:02 srv-web sshd[1220]: Accepted publickey for admin from 203.0.113.44 port 52122 ssh2',
'Jan 02 08:11:03 srv-web sshd[1220]: pam_unix(sshd:session): session opened for user admin(uid=1001)']},
sudo:{summary:'Sudo əməliyyatı təsdiqlənmiş texniki iş pəncərəsində baş verib; change record ilə tutuşdur.',finding:'normal',logs:[
'Jan 02 22:00:02 srv-db sudo: itops : TTY=pts/1 ; PWD=/home/itops ; USER=root ; COMMAND=/usr/bin/systemctl status nginx',
'Jan 02 22:00:08 srv-db sudo: itops : TTY=pts/1 ; PWD=/home/itops ; USER=root ; COMMAND=/usr/bin/journalctl -u nginx',
'Jan 02 22:00:20 change-mgmt: CHG-2201 approved owner=itops window=21:45-22:30',
'Jan 02 22:03:11 sudo: pam_unix(sudo:session): session closed for user root']},
account:{summary:'Yeni hesab yaradılıb və sudo qrupuna əlavə olunub; təsdiq və dəyişiklik sahibi araşdırılmalıdır.',finding:'privilege',logs:[
'Jan 02 11:20:01 srv-app useradd[2201]: new user: name=svc-backup, UID=1104, GID=1104, home=/home/svc-backup',
'Jan 02 11:20:15 srv-app groupadd[2208]: group added: name=backup-ops, GID=1105',
'Jan 02 11:21:03 srv-app usermod[2214]: add svc-backup to group sudo',
'Jan 02 11:22:40 auth.log: no approved change record found in initial lookup']}
};
const linuxSocSelect=document.getElementById('linuxSocCase');
function loadLinuxSoc(){const c=linuxSocCases[linuxSocSelect.value];document.getElementById('linuxSocSummary').textContent=c.summary;document.getElementById('linuxSocLogs').textContent=c.logs.join(String.fromCharCode(10));document.getElementById('linuxSocFinding').value='';document.getElementById('linuxSocFeedback').textContent='Logları oxu və əsas müşahidəni seç.';}
linuxSocSelect.addEventListener('change',loadLinuxSoc);loadLinuxSoc();
document.getElementById('linuxSocCheck').addEventListener('click',()=>{
 const c=linuxSocCases[linuxSocSelect.value],v=document.getElementById('linuxSocFinding').value;
 document.getElementById('linuxSocFeedback').textContent=!v?'Əvvəl müşahidə seç.':v===c.finding?'Düzgün müşahidə. İndi istifadəçi, mənbə, vaxt və change record kontekstini dəqiqləşdir.':'Bu nəticə loglarla uyğun gəlmir. Uğursuz/uğurlu giriş ardıcıllığına, sudo əməliyyatlarına və hesab/qrup dəyişikliklərinə diqqət et.';
});
document.getElementById('socCorrelationCheck').addEventListener('click',()=>{
 const el=document.getElementById('socCorrelationFeedback');
 el.textContent=document.getElementById('socCorrelation').value==='a'?'Düzgün! Eyni hesab, zaman pəncərəsi, uğursuzluq sayı və ardınca gələn uğurlu giriş birlikdə yoxlanılır. Threshold mühitə uyğun kalibrlənməlidir.':'Bu seçim ya həddən artıq genişdir, ya da əlaqəli hadisələri itirir. Eyni hesab və zaman pəncərəsi üzrə 4625 → 4624 ardıcıllığını axtar.';
});
document.getElementById('buildIrReport').addEventListener('click',()=>{
 const fields=[
 ['Case ID',document.getElementById('irCaseId').value.trim()],
 ['Təsirlənən aktiv',document.getElementById('irAsset').value.trim()],
 ['Status',document.getElementById('irStatus').value],
 ['Biznes təsiri',document.getElementById('irImpact').value.trim()],
 ['Zaman xətti və faktlar',document.getElementById('irTimeline').value.trim()],
 ['Containment tədbirləri',document.getElementById('irContainment').value.trim()],
 ['Sübutlar və boşluqlar',document.getElementById('irEvidence').value.trim()],
 ['Növbəti addımlar',document.getElementById('irNext').value.trim()]
 ];
 const missing=fields.filter(x=>!x[1]).map(x=>x[0]);
 const report=['INCIDENT REPORT',...fields.map(x=>x[0]+': '+(x[1]||'[Tamamlanmalıdır]')),'','Analitik qeydi: Yalnız təsdiqlənmiş faktları fakt kimi yaz. Ehtimalları ayrıca işarələ; vaxt qurşağını və sübut mənbəyini qeyd et.'].join(String.fromCharCode(10));
 document.getElementById('irReportOutput').textContent=report;
 document.getElementById('irReportOutput').dataset.complete=missing.length?'partial':'complete';
 if(missing.length) document.getElementById('irReportOutput').textContent+='\n\nTamamlanmalı sahələr: '+missing.join(', ');
});
document.getElementById('resetIrReport').addEventListener('click',()=>{
 ['irCaseId','irAsset','irImpact','irTimeline','irContainment','irEvidence','irNext'].forEach(id=>document.getElementById(id).value='');
 document.getElementById('irStatus').selectedIndex=0;
 document.getElementById('irReportOutput').textContent='İnsident hesabatı burada yaradılacaq...';
});

/* Windows Event Viewer to SIEM correlation exercise: synthetic defensive data. */
const windowsSocCases={
 logon:{summary:'Eyni hesab üçün bir neçə 4625 uğursuz girişindən sonra 4624 uğurlu giriş qeydə alınıb. Mənbə və Logon Type kontekstini araşdır.',finding:'sequence',action:'verify',logs:[
 '2027-01-02 08:41:03 | Security | Event ID 4625 | TargetUserName=asmith | IpAddress=198.51.100.24 | Status=FAIL',
 '2027-01-02 08:41:19 | Security | Event ID 4625 | TargetUserName=asmith | IpAddress=198.51.100.24 | Status=FAIL',
 '2027-01-02 08:42:02 | Security | Event ID 4625 | TargetUserName=asmith | IpAddress=203.0.113.77 | Status=FAIL',
 '2027-01-02 08:43:11 | Security | Event ID 4624 | TargetUserName=asmith | IpAddress=203.0.113.77 | LogonType=10 | Status=SUCCESS',
 '2027-01-02 08:44:20 | EDR | Device Context | Account=asmith | Device=unrecognized | Risk=Elevated'
 ]},
 privilege:{summary:'4720 yeni hesabın yaradılmasını, 4728 isə qlobal təhlükəsizlik qrupuna üzv əlavə edilməsini göstərir. İcra edən hesabı, hədəf qrupu və təsdiqlənmiş dəyişiklik sorğusunu yoxla.',finding:'privilege',action:'identity',logs:[
 '2027-01-02 11:20:01 | Security | Event ID 4720 | TargetUser=svc-backup | SubjectUser=helpdesk-temp',
 '2027-01-02 11:21:03 | Security | Event ID 4728 | Member=svc-backup | TargetGroup=Server Admins | SubjectUser=helpdesk-temp',
 '2027-01-02 11:22:14 | Security | Event ID 4672 | SubjectUser=helpdesk-temp | SpecialPrivileges=Assigned',
 '2027-01-02 11:25:00 | Change Management | Lookup | Matching approved change=NOT FOUND',
 '2027-01-02 11:27:40 | AD Inventory | Account | svc-backup | Owner=UNCONFIRMED'
 ]},
 audit:{summary:'1102 Security audit log-un təmizləndiyini bildirir. Bu hadisə araşdırılmalıdır, lakin təkbaşına hücumun sübutu deyil; administrator fəaliyyəti və mərkəzi logları yoxla.',finding:'audit',action:'preserve',logs:[
 '2027-01-02 02:14:02 | Security | Event ID 1102 | SubjectUser=local-admin | AuditLog=Cleared',
 '2027-01-02 02:14:05 | System | Event | Host=WS-044 | Uptime=00:03:12',
 '2027-01-02 02:15:10 | SIEM | Forwarder | Host=WS-044 | LastEventReceived=02:13:58',
 '2027-01-02 02:18:30 | Change Management | Lookup | Approved maintenance=NOT FOUND',
 '2027-01-02 02:21:00 | EDR | Device Status | Host=WS-044 | Isolation=NO'
 ]}
};
const windowsSocSelect=document.getElementById('windowsSocCase');
function loadWindowsSocCase(){
 const c=windowsSocCases[windowsSocSelect.value];
 document.getElementById('windowsSocSummary').textContent=c.summary;
 document.getElementById('windowsSocLogs').textContent=c.logs.join(String.fromCharCode(10));
 document.getElementById('windowsSocFinding').value='';
 document.getElementById('windowsSocAction').value='';
 document.getElementById('windowsSocFeedback').textContent='Logları oxu və əsas sübutları müəyyən et.';
}
windowsSocSelect.addEventListener('change',loadWindowsSocCase);
loadWindowsSocCase();
document.getElementById('windowsSocCheck').addEventListener('click',()=>{
 const c=windowsSocCases[windowsSocSelect.value];
 const finding=document.getElementById('windowsSocFinding').value;
 const action=document.getElementById('windowsSocAction').value;
 const feedback=document.getElementById('windowsSocFeedback');
 if(!finding||!action){feedback.textContent='Həm analitik nəticəni, həm də ilkin müdafiə addımını seç.';return;}
 feedback.textContent=(finding===c.finding?'Analitik nəticə uyğundur. ':'Nəticəni yenidən nəzərdən keçir. ')+
 (action===c.action?'İlkin addım uyğundur. ':'Daha təhlükəsiz müdafiə addımı seç. ')+
 'Real mühitdə hesab sahibi, host, vaxt qurşağı, Logon Type, dəyişiklik təsdiqi və mərkəzi SIEM qeydlərini tutuşdur. Tək Event ID ilə yekun qərar vermə.';
});

/* Active Directory audit policy learning simulator; commands are illustrative only. */
const adAuditScenarios={
 logon:{guide:'Məqsəd: DC01 və uyğun sistemlərdə uğurlu/uğursuz girişləri izləmək. Advanced Audit Policy → Logon/Logoff → Audit Logon üçün Success və Failure seç. Uğursuz autentifikasiya üçün 4625, uğurlu giriş üçün 4624 araşdırılır.',command:'auditpol /set /subcategory:"Logon" /success:enable /failure:enable',event:'4625',case:'SIEM alert: eyni hesab üçün qısa müddətdə bir neçə uğursuz giriş qeydə alınıb. Hansı hadisə bunu təsdiqləyir?'},
 accounts:{guide:'Məqsəd: hesab həyat dövrünü izləmək. Account Management → Audit User Account Management üçün Success və Failure seç. Yeni istifadəçi yaradılması üçün 4720, hesabın silinməsi üçün 4726 araşdırılır.',command:'auditpol /set /subcategory:"User Account Management" /success:enable /failure:enable',event:'4720',case:'SIEM alert: domen nəzarətçisində yeni istifadəçi hesabı yaradılıb. Hansı Event ID ilkin sübutdur?'},
 groups:{guide:'Məqsəd: imtiyazlı qruplara edilən dəyişiklikləri izləmək. Account Management → Audit Security Group Management aktivləşdir. Qlobal təhlükəsizlik qrupuna üzv əlavə edilməsi 4728 hadisəsi ilə qeydə alına bilər.',command:'auditpol /set /subcategory:"Security Group Management" /success:enable /failure:enable',event:'4728',case:'SIEM alert: hesab Domain Admins kimi həssas qlobal təhlükəsizlik qrupuna əlavə edilib. Hansı Event ID-ni yoxlamalısan?'},
 policy:{guide:'Məqsəd: audit siyasətinin dəyişdirilməsini aşkar etmək. Policy Change → Audit Policy Change üçün Success və Failure seç. 4719 sistem audit siyasətinin dəyişdirildiyini bildirir; dəyişiklik edən hesab və vaxt yoxlanmalıdır.',command:'auditpol /set /subcategory:"Audit Policy Change" /success:enable /failure:enable',event:'4719',case:'SIEM alert: DC01 üzərində audit siyasəti dəyişdirilib. Bu dəyişiklik üçün uyğun Event ID hansıdır?'},
 process:{guide:'Məqsəd: proses yaradılmasını izləmək. Detailed Tracking → Audit Process Creation üçün Success seç. 4688 prosesin yaradılmasını qeydə alır. Command line daxil edilməsini ayrıca siyasət və məxfilik qiymətləndirməsi ilə aktivləşdir.',command:'auditpol /set /subcategory:"Process Creation" /success:enable',event:'4688',case:'SIEM alert: endpoint-də yeni proses başladılıb. Proses yaradılmasını hansı Event ID göstərir?'}
};
const adAuditScenario=document.getElementById('adAuditScenario');
function loadAdAuditScenario(){
 const c=adAuditScenarios[adAuditScenario.value];
 document.getElementById('adAuditGuide').textContent=c.guide;
 document.getElementById('adAuditCommand').textContent=c.command;
 document.getElementById('adAuditEventCase').textContent=c.case;
 document.getElementById('adAuditEventAnswer').value='';
 document.getElementById('adAuditEventFeedback').textContent='Alert-i oxu və uyğun Event ID seç.';
 document.getElementById('adAuditCopyStatus').textContent='Əmr yalnız nümunədir; bu səhifə onu serverdə icra etmir.';
}
adAuditScenario.addEventListener('change',loadAdAuditScenario);
loadAdAuditScenario();
document.getElementById('copyAdAuditCommand').addEventListener('click',()=>{
 const value=document.getElementById('adAuditCommand').textContent;
 const status=document.getElementById('adAuditCopyStatus');
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(value).then(()=>{status.textContent='Əmr kopyalandı. Onu yalnız uyğun test mühitində və səlahiyyətlə icra et.';}).catch(()=>{status.textContent='Avtomatik kopyalama mümkün olmadı; əmri əl ilə seçib kopyala.';});
 }else{status.textContent='Bu brauzerdə avtomatik kopyalama dəstəklənmir; əmri əl ilə seçib kopyala.';}
});
document.getElementById('checkAdAuditEvent').addEventListener('click',()=>{
 const c=adAuditScenarios[adAuditScenario.value];
 const answer=document.getElementById('adAuditEventAnswer').value;
 document.getElementById('adAuditEventFeedback').textContent=!answer?'Əvvəlcə Event ID seç.':
 answer===c.event?'Düzgün seçimdir. İndi hadisənin Subject, Target Account, host, vaxt və dəyişiklik təsdiqi sahələrini araşdır.':
 'Bu ssenari üçün uyğun deyil. Audit alt-kateqoriyasını və hadisənin təsvirini yenidən müqayisə et.';
});

/* Guided, non-executing DC01 Active Directory lab. */
const dc01LabSteps={
 ou:{guide:'Test OU yaratmaq üçün Active Directory modulunun yüklü olduğu səlahiyyətli PowerShell sessiyasından istifadə et. OU-nun DN-ni təsdiqlə və təsadüfi mövcud obyektlərə toxunma.',command:'Import-Module ActiveDirectory\nNew-ADOrganizationalUnit -Name "SOC-Lab" -Path "DC=techcompany,DC=local" -ProtectedFromAccidentalDeletion $true',event:'5137',hint:'Directory Service Changes auditi və uyğun SACL aktivdirsə, OU obyektinin yaradılması 5137 ilə qeydə alına bilər.'},
 user:{guide:'Yalnız SOC-Lab OU daxilində təlim hesabı yarat. Parolu interaktiv SecureString kimi daxil et; onu skriptə, GitHub-a və ya loglara yazma. Hesabı real istifadəçi üçün istifadə etmə.',command:'$Password = Read-Host "Test hesabı üçün parol" -AsSecureString\nNew-ADUser -Name "SOC Lab User" -SamAccountName soc.lab.user -Path "OU=SOC-Lab,DC=techcompany,DC=local" -Enabled $true -AccountPassword $Password',event:'4720',hint:'Audit User Account Management aktivdirsə, yeni hesabın yaradılması adətən 4720 hadisəsi yaradır.'},
 group:{guide:'Test üçün ayrıca global security group yarat və yalnız SOC Lab test hesabını ona əlavə et. Həssas domen qruplarına üzv əlavə etmə.',command:'New-ADGroup -Name "SOC-Lab-Readers" -GroupScope Global -GroupCategory Security -Path "OU=SOC-Lab,DC=techcompany,DC=local"\nAdd-ADGroupMember -Identity "SOC-Lab-Readers" -Members "soc.lab.user"',event:'4728',hint:'Audit Security Group Management aktivdirsə, global security group üzvlüyünə əlavə 4728 ilə qeydə alına bilər.'},
 gpo:{guide:'Group Policy Management-də DC üçün tətbiq olunan audit GPO-nu yoxla. GPO-nun link, scope və inheritance vəziyyətini nəzərdən keçir; sonra nəticəni kompüter siyasəti hesabatı və auditpol ilə təsdiqlə.',command:'gpupdate /target:computer /force\ngpresult /scope computer /h "$env:TEMP\\dc01-gpo.html"\nauditpol /get /category:*',event:'none',hint:'Bu yoxlama əmrləri öz-özlüyündə seçilmiş hesab dəyişikliyi Event ID-sini yaratmır; GPO dəyişiklikləri üçün Group Policy və audit siyasəti hadisələrini ayrıca araşdır.'},
 logs:{guide:'Security jurnalında yalnız son iki saatın və seçilmiş Event ID-lərin nəticəsini çıxar. Əvvəlcə DC01 hostunu, vaxt qurşağını və audit siyasətini təsdiqlə; nəticələri incident timeline ilə əlaqələndir.',command:'$Since = (Get-Date).AddHours(-2)\nGet-WinEvent -FilterHashtable @{LogName="Security"; Id=4720,4728,5136,5137,4738; StartTime=$Since} | Select-Object TimeCreated, Id, ProviderName, Message | Format-List',event:'none',hint:'Axtarış bir neçə mümkün hadisəni göstərir. Hər nəticədə Subject, Target, Object DN, vaxt və DC hostunu ayrıca yoxla.'}
};
const dc01Step=document.getElementById('dc01Step');
function loadDc01Step(){
 const c=dc01LabSteps[dc01Step.value];
 document.getElementById('dc01StepGuide').textContent=c.guide;
 document.getElementById('dc01StepCommand').textContent=c.command;
 document.getElementById('dc01EventHint').textContent=c.hint;
 document.getElementById('dc01EventChoice').value='';
 document.getElementById('dc01EventFeedback').textContent='Addımı seç, əmri və gözlənilən logu nəzərdən keçir.';
 document.getElementById('dc01CopyStatus').textContent='Əmr yalnız öz test domenində istifadə üçündür.';
}
dc01Step.addEventListener('change',loadDc01Step);
loadDc01Step();
document.getElementById('copyDc01Command').addEventListener('click',()=>{
 const value=document.getElementById('dc01StepCommand').textContent;
 const status=document.getElementById('dc01CopyStatus');
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(value).then(()=>{status.textContent='Əmr kopyalandı. İcra etməzdən əvvəl domen DN-ni, OU-nu və səlahiyyəti yoxla.';}).catch(()=>{status.textContent='Kopyalama alınmadı; əmri əl ilə seçib kopyala.';});
 }else{status.textContent='Brauzer kopyalama API-sini dəstəkləmir; əmri əl ilə seçib kopyala.';}
});
document.getElementById('checkDc01Event').addEventListener('click',()=>{
 const expected=dc01LabSteps[dc01Step.value].event;
 const chosen=document.getElementById('dc01EventChoice').value;
 const out=document.getElementById('dc01EventFeedback');
 if(!chosen){out.textContent='Əvvəlcə Event ID seç.';return;}
 if(expected==='none'){
  out.textContent=chosen==='none'?'Düzgündür. Bu addım birbaşa həmin obyekt dəyişikliyi hadisəsini yaratmır; nəticəni audit siyasəti və GPO tətbiqi kontekstində yoxla.':'Bu addım üçün birbaşa obyekt dəyişikliyi Event ID-si gözlənilmir.';
 }else{
  out.textContent=chosen===expected?'Düzgün seçimdir. İndi Subject hesabı, Target/Object DN, DC hostu və timestamp sahələrini yoxla.':'Bu addım üçün uyğun əsas hadisə '+expected+'-dir. Audit siyasəti və uyğun SACL olmadan bəzi hadisələr qeydə alınmaya bilər.';
 }
});

/* GPO security-hardening guide: read-only verification commands only. */
const hardeningControls={
 password:{guide:'Domain hesabları üçün parol uzunluğu, mürəkkəblik, tarixçə və maksimum yaş siyasətini təşkilatın riskinə uyğun müəyyən et. Domain Password Policy adətən domen səviyyəsində tətbiq olunur; konkret OU üçün ayrıca Fine-Grained Password Policy (PSO) tələb oluna bilər.',path:'Group Policy Management → Forest → Domains → techcompany.local → Default Domain Policy (və ya təsdiqlənmiş domain-level GPO) → Computer Configuration → Policies → Windows Settings → Security Settings → Account Policies → Password Policy',command:'Import-Module ActiveDirectory\nGet-ADDefaultDomainPasswordPolicy | Format-List MinPasswordLength,ComplexityEnabled,PasswordHistoryCount,MaxPasswordAge,MinPasswordAge',check:'Dəyişiklikdən əvvəl cari siyasəti ixrac et/qeyd et; parol siyasətinin domenə təsirini və PSO prioritetini yoxla; istifadəçilərə kommunikasiya planı hazırla.'},
 lockout:{guide:'Hesab kilidlənmə həddi, müşahidə pəncərəsi və kilid müddəti birlikdə qiymətləndirilməlidir. Çox aşağı hədd hücumçuya hesabları qəsdən kilidləmək imkanı verə bilər. Xidmət hesabları və köhnə saxlanmış etimadnamələri də nəzərə al.',path:'Group Policy Management → uyğun domain-level GPO → Computer Configuration → Policies → Windows Settings → Security Settings → Account Policies → Account Lockout Policy',command:'Import-Module ActiveDirectory\nGet-ADDefaultDomainPasswordPolicy | Format-List LockoutThreshold,LockoutDuration,LockoutObservationWindow',check:'Helpdesk unlock proseduru, monitorinq alertləri, xidmət hesabları və rollback addımları hazır olmalıdır.'},
 rdp:{guide:'RDP-ni yalnız ehtiyac olan hostlarda və idarəetmə şəbəkəsindən əlçatan et. Network Level Authentication aktiv olmalıdır; RDP-ni internetə birbaşa açma. Firewall scope-u təsdiqlənmiş admin subnetləri ilə məhdudlaşdır.',path:'Computer Configuration → Policies → Administrative Templates → Windows Components → Remote Desktop Services → Remote Desktop Session Host → Security',command:'Get-ItemProperty "HKLM:\\SYSTEM\\CurrentControlSet\\Control\\Terminal Server\\WinStations\\RDP-Tcp" -Name UserAuthentication,SecurityLayer -ErrorAction SilentlyContinue\nGet-NetFirewallRule -DisplayGroup "Remote Desktop" -ErrorAction SilentlyContinue | Select-Object DisplayName,Enabled,Profile',check:'Dəyişiklikdən əvvəl out-of-band/console çıxışı və ikinci idarəetmə sessiyası təsdiqlə; mövcud RDP bağlantısını kəsmə riski var.'},
 firewall:{guide:'Domain, Private və Public profillərini ayrıca nəzərdən keçir. Default inbound davranışını, aktiv qaydaları və tətbiq istisnalarını yoxla. Bütün inbound trafikə icazə vermək əvəzinə zəruri xidmətlər üçün məhdud qaydalar saxla.',path:'Computer Configuration → Policies → Windows Settings → Security Settings → Windows Defender Firewall with Advanced Security',command:'Get-NetFirewallProfile | Select-Object Name,Enabled,DefaultInboundAction,DefaultOutboundAction\nGet-NetFirewallRule -Enabled True | Group-Object Direction,Action | Select-Object Name,Count',check:'Əvvəl test hostunda yoxla; DNS, AD, DHCP, idarəetmə və tətbiq asılılıqlarını təsdiqlə; uzaqdan idarəetmənin bloklanmadığına əmin ol.'},
 uac:{guide:'Gündəlik iş üçün standart istifadəçi hesablarından istifadə et. Administrator hüquqlarını rol və ehtiyac əsasında ver; UAC bildirişlərini söndürməklə problemi həll etməyə çalışma. GPO Security Options və User Account Control parametrlərini nəzərdən keçir.',path:'Computer Configuration → Policies → Windows Settings → Security Settings → Local Policies → Security Options; həmçinin Computer Configuration → Policies → Windows Settings → Security Settings → Restricted Groups / Group Policy Preferences',command:'Get-ItemProperty "HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\System" | Select-Object EnableLUA,ConsentPromptBehaviorAdmin,PromptOnSecureDesktop\nGet-LocalGroupMember -Group Administrators',check:'Təcili break-glass hesabı təhlükəsiz saxlanmalı və audit edilməlidir; administrator qrupundan üzvləri təsdiqsiz silmə.'},
 smb:{guide:'SMBv1-i müasir mühitlərdə söndürmək və SMB signing/encryption tələblərini uyğunluq və performans testindən sonra tətbiq etmək olar. Köhnə NAS və tətbiqlərlə uyğunluğu əvvəlcədən yoxla.',path:'Computer Configuration → Policies → Windows Settings → Security Settings → Local Policies → Security Options; SMB signing parametrləri və Windows Features/SMB Server konfiqurasiyası',command:'Get-SmbServerConfiguration | Select-Object EnableSMB1Protocol,EnableSMB2Protocol,EnableSecuritySignature,RequireSecuritySignature\nGet-SmbClientConfiguration | Select-Object EnableSecuritySignature,RequireSecuritySignature',check:'SMBv1 asılılığı, NAS/printer və köhnə tətbiqləri inventarlaşdır; server və client tələblərini ayrı yoxla; dəyişiklikdən sonra fayl paylaşımını test et.'}
};
const hardeningControl=document.getElementById('hardeningControl');
function loadHardeningControl(){
 const c=hardeningControls[hardeningControl.value];
 document.getElementById('hardeningGuide').textContent=c.guide;
 document.getElementById('hardeningPath').textContent=c.path;
 document.getElementById('hardeningCommand').textContent=c.command;
 document.getElementById('hardeningChecklist').textContent=c.check;
 document.getElementById('hardeningCopyStatus').textContent='Əmr yalnız vəziyyəti oxuyur; GPO dəyişdirmir.';
 document.getElementById('hardeningDecision').value='';
 document.getElementById('hardeningFeedback').textContent='Nəzarətin təsirini nəzərə alaraq cavab seç.';
}
hardeningControl.addEventListener('change',loadHardeningControl);
loadHardeningControl();
document.getElementById('copyHardeningCommand').addEventListener('click',()=>{
 const value=document.getElementById('hardeningCommand').textContent;
 const status=document.getElementById('hardeningCopyStatus');
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(value).then(()=>{status.textContent='Yoxlama əmri kopyalandı. Bu əmrlər konfiqurasiyanı dəyişmir.';}).catch(()=>{status.textContent='Kopyalama alınmadı; əmri əl ilə seçib kopyala.';});
 }else{status.textContent='Brauzer kopyalama API-sini dəstəkləmir; əmri əl ilə seçib kopyala.';}
});
document.getElementById('checkHardeningDecision').addEventListener('click',()=>{
 const choice=document.getElementById('hardeningDecision').value;
 const out=document.getElementById('hardeningFeedback');
 if(!choice){out.textContent='Əvvəlcə yanaşma seç.';return;}
 out.textContent=choice==='test'?'Düzgündür. Test GPO/OU, dəyişiklik təsdiqi, gpresult ilə yoxlama və rollback planı təhlükəsiz tətbiqin əsas hissələridir.':'Bu yanaşma risklidir. Geniş domen siyasətini dərhal dəyişmək və ya nəzarətləri söndürmək xidmət kəsintisi və təhlükəsizlik boşluğu yarada bilər.';
});

/* Guided GPO deployment workflow. Commands are displayed/copied, never executed here. */
const gpoDeploymentStages={
 prepare:{guide:'Əvvəlcə DC01-in backup/snapshot vəziyyətini və Group Policy Management Console (GPMC) mövcudluğunu yoxla. Ayrıca test Windows VM-ni domenə qoş, sonra yalnız həmin kompüter üçün ayrıca OU yarat. DC01 kompüter hesabını bu OU-ya köçürmə.',command:'Import-Module ActiveDirectory\nGet-ADDomain | Select-Object DNSRoot,DistinguishedName\nGet-ADComputer -Filter * | Select-Object Name,DistinguishedName\n# Nümunə: ayrıca test OU yarat\nNew-ADOrganizationalUnit -Name "Workstation-Lab" -Path "DC=techcompany,DC=local" -ProtectedFromAccidentalDeletion $true',check:'DC01 backup yoxlanılıb; test VM domenə qoşulub; test OU DN-si təsdiqlənib; DC və istehsal kompüterləri bu OU-dan kənardadır.'},
 create:{guide:'GPMC-də yeni, ayrıca GPO yarat. Default Domain Policy və Default Domain Controllers Policy-ni dəyişmə. GPO daxilində yalnız bir təhlükəsiz, əvvəlcədən razılaşdırılmış test parametrini konfiqurasiya et və dəyişiklik qeydini saxla.',command:'Import-Module GroupPolicy\nNew-GPO -Name "SOC-Lab-Workstation-Baseline" -Comment "Isolated workstation lab; test before production"\nGet-GPO -Name "SOC-Lab-Workstation-Baseline" | Format-List DisplayName,Id,GpoStatus,CreationTime',check:'Yeni GPO yaradılıb; adı və GUID qeydə alınıb; yalnız test parametri dəyişdirilib; əvvəlki dəyərlər sənədləşdirilib.'},
 link:{guide:'GPO-nu yalnız Workstation-Lab OU-ya link et. Linkdən əvvəl OU daxilində hansı kompüter hesablarının olduğunu və security filtering-in hədəf kompüterə uyğun gəldiyini təsdiqlə.',command:'Import-Module GroupPolicy\nNew-GPLink -Name "SOC-Lab-Workstation-Baseline" -Target "OU=Workstation-Lab,DC=techcompany,DC=local" -LinkEnabled Yes\nGet-GPInheritance -Target "OU=Workstation-Lab,DC=techcompany,DC=local" | Format-List',check:'Link yalnız test OU-dadır; link aktivdir; security filtering və WMI filter yoxlanılıb; inheritance/bloklama vəziyyəti nəzərdən keçirilib.'},
 apply:{guide:'Test kompüterində administrator səlahiyyətli terminal aç. Kompüter siyasətini yenilə, dərhal sonra nəticə hesabatı yarat. Bu əmrlər test VM-də işlədilməlidir, DC01-də yox.',command:'gpupdate /target:computer /force\ngpresult /scope computer /r\ngpresult /scope computer /h "$env:TEMP\\gpo-lab-result.html"',check:'Əmrlər test VM-də icra olunub; gpupdate xətasız tamamlanıb; hesabat faylı yaradılıb; hədəf kompüterin adı təsdiqlənib.'},
 verify:{guide:'Hesabatda GPO-nun Applied Group Policy Objects bölməsində göründüyünü yoxla. Denied GPOs səbəbini, parametrin faktiki dəyərini və Event Viewer GroupPolicy jurnalını da nəzərdən keçir. Yalnız linkin olması tətbiq sübutu deyil.',command:'gpresult /scope computer /v\nGet-WinEvent -LogName "Microsoft-Windows-GroupPolicy/Operational" -MaxEvents 30 | Select-Object TimeCreated,Id,LevelDisplayName,Message\n# GPO obyektinin DC üzərində mövcudluğunu yoxla\nGet-GPO -Name "SOC-Lab-Workstation-Baseline" | Format-List DisplayName,Id,GpoStatus',check:'Applied GPO siyahısı yoxlanılıb; Denied GPO səbəbləri araşdırılıb; faktiki parametr yoxlanılıb; GroupPolicy Operational log sübutu qeydə alınıb.'},
 rollback:{guide:'Test uğurlu olmadıqda əvvəlcə GPO linkini deaktiv et və ya çıxart; GPO obyektini dərhal silmə. Test VM-də siyasəti yenilə və parametrin əvvəlki vəziyyətə qayıtdığını yoxla. Sübut və dəyişiklik qeydlərini saxla.',command:'Import-Module GroupPolicy\n# Linki çıxartmaq yalnız təsdiqdən sonra:\nRemove-GPLink -Name "SOC-Lab-Workstation-Baseline" -Target "OU=Workstation-Lab,DC=techcompany,DC=local"\n# Test VM-də:\ngpupdate /target:computer /force\ngpresult /scope computer /r',check:'Rollback təsdiqlənib; link çıxarılıb; test VM-də gpupdate və faktiki parametr yoxlanılıb; GPO obyekti audit üçün saxlanılıb.'}
};
const gpoDeployStage=document.getElementById('gpoDeployStage');
function renderGpoDeployStage(){
 const s=gpoDeploymentStages[gpoDeployStage.value];
 document.getElementById('gpoDeployGuide').textContent=s.guide;
 document.getElementById('gpoDeployCommand').textContent=s.command;
 document.getElementById('gpoDeployChecklist').textContent=s.check;
 document.getElementById('gpoDeployCopyStatus').textContent='Əmrlər təlim nümunələridir; bu səhifə onları icra etmir.';
 document.getElementById('gpoDeployFeedback').textContent='Mərhələni öz test mühitində tamamla və müşahidəni yaz.';
}
gpoDeployStage.addEventListener('change',renderGpoDeployStage);
renderGpoDeployStage();
document.getElementById('copyGpoDeployCommand').addEventListener('click',()=>{
 const value=document.getElementById('gpoDeployCommand').textContent;
 const status=document.getElementById('gpoDeployCopyStatus');
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(value).then(()=>{status.textContent='Əmrlər kopyalandı. Hədəf hostu və OU DN-sini bir daha yoxla.';}).catch(()=>{status.textContent='Kopyalama alınmadı; mətni əl ilə seçib kopyala.';});
 }else{status.textContent='Brauzer kopyalama API-sini dəstəkləmir; mətni əl ilə seçib kopyala.';}
});
document.getElementById('saveGpoDeployNote').addEventListener('click',()=>{
 const note=document.getElementById('gpoDeployEvidence').value.trim();
 const out=document.getElementById('gpoDeployFeedback');
 if(note.length<12){out.textContent='Daha dolğun sübut yaz: host adı, GPO adı, nəticə və ya xəta mesajı.';return;}
 out.textContent='Qeyd qəbul edildi. Bu qeyd yalnız cari brauzer səhifəsində qalır; serverə göndərilmir və səhifə yenilənəndə itə bilər. Növbəti addım: sübutu öz laboratoriya jurnalında saxla.';
});

/* Windows domain client join guide. Display-only commands; never executed by this page. */
const clientJoinStages={
 resources:{guide:'Sənin HP noutbukunda 12 GB RAM və 256 GB SSD var. DC01 VM üçün 4 GB RAM saxla, Kali-ni söndür və Windows client üçün təxminən 4 GB RAM, 1 vCPU və ən azı 64 GB dinamik virtual disk ayır. Host Windows üçün kifayət qədər yaddaş saxla. Eyni anda Kali + DC01 + Windows client işlətməyə çalışma. Windows 11 Pro üçün rəsmi minimum tələbləri və VirtualBox uyğunluğunu əvvəlcədən yoxla.',command:'VM planı (nümunə):\nDC01: 4 GB RAM, 1 vCPU\nWindows 11 Pro client: 4 GB RAM, 1 vCPU, 64 GB dinamik disk\nKali: test zamanı söndürülür\nHost: qalan RAM və CPU resursları',check:'Windows Pro/Enterprise/Education ISO qanuni mənbədən alınıb; lisenziya və TPM/Secure Boot tələbləri yoxlanılıb; host diskində kifayət qədər boş yer var; Kali söndürülüb.'},
 network:{guide:'VirtualBox-da DC01 və Windows client üçün eyni Host-only şəbəkəni seç. Bu, laboratoriya trafikini fiziki LAN-dan ayırmağa kömək edir. DC01-in Host-only adapterində sabit IP olmalıdır; client eyni subnetdən unikal IP almalıdır. DC01-in NAT adapteri varsa, AD laboratoriya trafiki üçün Host-only adapterdən istifadə et.',command:'Client-də adapter məlumatı:\nGet-NetAdapter | Format-Table Name,Status,MacAddress\nGet-NetIPConfiguration\n\nNümunə topologiya:\nHost-only subnet: 192.168.56.0/24\nDC01: 192.168.56.10/24 (nümunə)\nClient: 192.168.56.20/24 (nümunə)\nClient DNS: 192.168.56.10 (DC01 DNS)\n\nBu IP-ləri yalnız öz VirtualBox şəbəkənə uyğunlaşdır.',check:'Hər iki VM eyni Host-only adapterdədir; IP-lər unikal və eyni subnetdədir; DC01-in statik IP-si təsdiqlənib; client DNS DC01-ə yönəlib.'},
 dns:{guide:'Client-də DNS serveri DC01-in AD DNS xidmətinin IP-si olmalıdır. DNS sorğusunun SRV cavabı qaytarması Domain Controller-in tapılmasının əsas göstəricisidir. Əgər cavab yoxdursa, domain join etməzdən əvvəl DC01 DNS xidmətini və zona qeydlərini yoxla.',command:'# Client-də DC01 IP-ni öz ünvanınla əvəz et\nResolve-DnsName techcompany.local\nResolve-DnsName -Type SRV _ldap._tcp.dc._msdcs.techcompany.local\nTest-NetConnection DC01_IP -Port 53\nTest-NetConnection DC01_IP -Port 88\nTest-NetConnection DC01_IP -Port 389\nTest-NetConnection DC01_IP -Port 445',check:'techcompany.local A/NS cavabları gözləniləndir; LDAP SRV qeydi DC01-i göstərir; DNS 53 və AD üçün lazım olan əsas portlar şəbəkə səviyyəsində əlçatandır.'},
 join:{guide:'Əvvəlcə client kompüter adını unikal et. Sonra PowerShell-i administrator kimi aç və Add-Computer ilə domenə qoşul. Credential sorğusunda yalnız öz laboratoriya domeninin səlahiyyətli hesabını daxil et. Parolu heç bir skriptə və ya sayta yazma. Yenidən başlatma tələb olunur.',command:'# Əvvəlcə kompüter adını təyin et (nümunə)\nRename-Computer -NewName "W11-LAB01" -Restart\n\n# Yenidən başladıqdan sonra administrator PowerShell-də:\n$cred = Get-Credential\nAdd-Computer -DomainName "techcompany.local" -Credential $cred -Restart',check:'Kompüter adı unikaldır; DNS DC01-ə yönəlib; domenə qoşulma üçün səlahiyyətli hesab var; parol interaktiv daxil edilir; restartdan sonra domain sign-in seçimi görünür.'},
 confirm:{guide:'Restartdan sonra DOMAIN\\username formatı ilə domen hesabı ilə daxil ol. Sonra DC locator, secure channel və kompüterin AD-dəki OU yerini yoxla. Əgər test OU-da deyilsə, GPO sınağından əvvəl kompüter hesabının düzgün OU-da olduğunu təsdiqlə.',command:'whoami\nwhoami /fqdn\nnltest /dsgetdc:techcompany.local\nTest-ComputerSecureChannel -Verbose\nGet-CimInstance Win32_ComputerSystem | Select-Object Name,Domain,PartOfDomain\ngpupdate /target:computer /force\ngpresult /scope computer /r',check:'PartOfDomain=True; Domain=techcompany.local; DC locator DC01-i tapır; secure channel True; kompüter hesabı gözlənilən test OU-dadır; GPO nəticəsi ayrıca yoxlanıb.'},
 troubleshoot:{guide:'Domain join xətasında ardıcıllıqla DNS, vaxt sinxronizasiyası, IP marşrutlaşdırma, DC locator, portlar, kompüter adı konfliktləri və etimadnamələri yoxla. Ən çox rast gəlinən səbəb client-in ictimai DNS istifadə etməsidir. Firewall-u bütövlükdə söndürmə; yalnız tələb olunan laboratoriya trafikini analiz et.',command:'ipconfig /all\nGet-DnsClientServerAddress -AddressFamily IPv4\nResolve-DnsName -Type SRV _ldap._tcp.dc._msdcs.techcompany.local\nw32tm /query /status\nnltest /dsgetdc:techcompany.local\nTest-ComputerSecureChannel -Verbose\nGet-WinEvent -LogName System -MaxEvents 40 | Where-Object {$_.ProviderName -match "Netlogon|GroupPolicy|DNS"} | Select-Object TimeCreated,ProviderName,Id,Message',check:'DNS server IP-si yoxlanılıb; saat fərqi araşdırılıb; DC locator və secure channel nəticələri qeydə alınıb; xəta jurnalı və dəqiq xəta mətni saxlanılıb.'}
};
const clientJoinStage=document.getElementById('clientJoinStage');
function renderClientJoinStage(){
 const s=clientJoinStages[clientJoinStage.value];
 document.getElementById('clientJoinGuide').textContent=s.guide;
 document.getElementById('clientJoinCommand').textContent=s.command;
 document.getElementById('clientJoinChecklist').textContent=s.check;
 document.getElementById('clientJoinCopyStatus').textContent='Əmrlər təlim nümunələridir. Placeholder IP-ni öz DC01 ünvanınla əvəz et.';
 document.getElementById('clientJoinFeedback').textContent='Müşahidəni qeyd et və öz laboratoriya jurnalında saxla.';
}
clientJoinStage.addEventListener('change',renderClientJoinStage);
renderClientJoinStage();
document.getElementById('copyClientJoinCommand').addEventListener('click',()=>{
 const value=document.getElementById('clientJoinCommand').textContent;
 const status=document.getElementById('clientJoinCopyStatus');
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(value).then(()=>{status.textContent='Əmrlər kopyalandı. Hədəf hostu, IP və domeni yoxlamadan icra etmə.';}).catch(()=>{status.textContent='Kopyalama alınmadı; mətni əl ilə seçib kopyala.';});
 }else{status.textContent='Brauzer kopyalama API-sini dəstəkləmir; mətni əl ilə seçib kopyala.';}
});
document.getElementById('checkClientJoinEvidence').addEventListener('click',()=>{
 const note=document.getElementById('clientJoinEvidence').value.trim();
 const out=document.getElementById('clientJoinFeedback');
 if(note.length<12){out.textContent='Daha dolğun qeyd yaz: client adı, DNS nəticəsi, DC locator və ya dəqiq xəta.';return;}
 out.textContent='Qeyd kifayət qədər dolğundur. Bu mətn yalnız cari səhifədə yoxlanılır və serverə göndərilmir; ayrıca laboratoriya jurnalında saxla.';
});

/* Domain client GPO and event verification guide; commands are display-only. */
const clientVerifyStages={
 scope:{guide:'Client kompüterində kompüter və istifadəçi kontekstini təsdiqlə. GPO kompüter və istifadəçi konfiqurasiyasını ayrı emal edir; kompüter hesabının OU-su və istifadəçi hesabının OU-su fərqli ola bilər.',command:'hostname\nwhoami\nwhoami /fqdn\nGet-CimInstance Win32_ComputerSystem | Select-Object Name,Domain,PartOfDomain\nGet-ADComputer $env:COMPUTERNAME -Properties DistinguishedName | Select-Object Name,DistinguishedName',event:'none',hint:'Əsas sübut: host adı, domen üzvlüyü və AD-də kompüter hesabının DistinguishedName sahəsi.'},
 applied:{guide:'Computer scope üçün gpresult, user scope üçün ayrıca user hesabatı yarat. Applied Group Policy Objects və Denied GPOs siyahılarını oxu; Denied səbəbi security filtering, WMI filter, boş settings və ya başqa tətbiq şərti ola bilər.',command:'gpupdate /force\ngpresult /scope computer /r\ngpresult /scope user /r\ngpresult /h "$env:TEMP\\gpo-full-report.html"',event:'5312',hint:'Security jurnalında 5312 tətbiq oluna bilən GPO siyahısının DC-dən alındığını göstərə bilər; əsas tətbiq sübutu yenə gpresult və faktiki parametrdir.'},
 event:{guide:'GroupPolicy Operational jurnalında emalın başlanması, tamamlanması və mümkün xətaları araşdır. Yalnız son 30 hadisəyə baxmaqla kifayətlənmə; hadisənin vaxtını gpupdate vaxtı ilə uyğunlaşdır.',command:'Get-WinEvent -LogName "Microsoft-Windows-GroupPolicy/Operational" -MaxEvents 50 | Select-Object TimeCreated,Id,LevelDisplayName,Message | Format-List\nwevtutil gl Microsoft-Windows-GroupPolicy/Operational',event:'none',hint:'GroupPolicy Operational kanalı: Applications and Services Logs → Microsoft → Windows → GroupPolicy → Operational. Hadisə ID-ləri əməliyyat növünə və Windows versiyasına görə dəyişir.'},
 logon:{guide:'Security jurnalında uğurlu və uğursuz girişləri hesab, logon type, workstation və source network address sahələri ilə araşdır. 4624 uğurlu, 4625 uğursuz logon hadisəsidir; onları təkbaşına zərərli fəaliyyət kimi qiymətləndirmə.',command:'Get-WinEvent -FilterHashtable @{LogName="Security";Id=4624,4625;StartTime=(Get-Date).AddHours(-4)} -MaxEvents 50 | Select-Object TimeCreated,Id,MachineName,Message | Format-List',event:'4624',hint:'Event Viewer → Windows Logs → Security. 4624/4625 üçün Subject/Target, Logon Type, Workstation və Source Network Address sahələrini yoxla.'},
 policy:{guide:'GPO-da seçilmiş parametrin faktiki vəziyyətini ayrıca yoxla. Məsələn, Interactive logon message üçün registry dəyərini oxu; bu parametr test üçün nisbətən təhlükəsizdir və istifadəçiyə bildiriş göstərir.',command:'Get-ItemProperty "HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\System" | Select-Object legalnoticecaption,legalnoticetext\n# Tətbiq olunan siyasət hesabatını da yoxla:\ngpresult /scope computer /r',event:'none',hint:'Faktiki parametrin dəyəri və gpresult hesabatı əsas sübutdur; bu oxu əmri özü Security Event ID yaratmır.'},
 report:{guide:'Hesabatda host adı, domen, OU, GPO adı/GUID, link və filtering, gpresult Applied/Denied nəticəsi, faktiki parametr, log mənbəyi, Event ID, vaxt və rollback nəticəsini qeyd et. Həssas məlumat və parol daxil etmə.',command:'gpresult /h "$env:TEMP\\gpo-evidence.html"\nGet-Date -Format o\nGet-CimInstance Win32_ComputerSystem | Select-Object Name,Domain\n# Event log export yalnız təşkilat proseduru və sübut saxlama qaydasına uyğun aparılmalıdır.',event:'none',hint:'Sübutu təşkilatın qaydasına uyğun saxla; istifadəçi adları, IP-lər və loglar məxfi məlumat ola bilər.'}
};
const clientVerifyStage=document.getElementById('clientVerifyStage');
function renderClientVerifyStage(){
 const s=clientVerifyStages[clientVerifyStage.value];
 document.getElementById('clientVerifyGuide').textContent=s.guide;
 document.getElementById('clientVerifyCommand').textContent=s.command;
 document.getElementById('clientVerifyEventHint').textContent=s.hint;
 document.getElementById('clientVerifyEventId').value='';
 document.getElementById('clientVerifyEventFeedback').textContent='Mərhələyə uyğun hadisə növünü seç.';
 document.getElementById('clientVerifyCopyStatus').textContent='Əmrləri domenə qoşulmuş test client-də icra et.';
}
clientVerifyStage.addEventListener('change',renderClientVerifyStage);
renderClientVerifyStage();
document.getElementById('copyClientVerifyCommand').addEventListener('click',()=>{
 const value=document.getElementById('clientVerifyCommand').textContent;
 const status=document.getElementById('clientVerifyCopyStatus');
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(value).then(()=>{status.textContent='Əmrlər kopyalandı. Nəticələri yalnız səlahiyyətli test client-də yoxla.';}).catch(()=>{status.textContent='Kopyalama alınmadı; mətni əl ilə seçib kopyala.';});
 }else{status.textContent='Brauzer kopyalama API-sini dəstəkləmir; mətni əl ilə seçib kopyala.';}
});
document.getElementById('checkClientVerifyEvent').addEventListener('click',()=>{
 const expected=clientVerifyStages[clientVerifyStage.value].event;
 const chosen=document.getElementById('clientVerifyEventId').value;
 const out=document.getElementById('clientVerifyEventFeedback');
 if(!chosen){out.textContent='Əvvəlcə hadisə növünü seç.';return;}
 if(expected==='none'){
  out.textContent=chosen==='none'?'Düzgündür. Bu mərhələdə əsas sübut Event ID deyil, komanda nəticəsi və faktiki parametrdir.':'Bu mərhələnin əsas sübutu seçdiyin Event ID deyil; göstərilən yoxlama nəticələrinə bax.';
 }else{
  out.textContent=chosen===expected?'Düzgündür. Hadisənin vaxtını, hesabı, hostu və digər kontekst sahələrini də yoxla.':'Bu mərhələ üçün əsas Event ID '+expected+'-dir. Hadisə audit konfiqurasiyasından asılı olaraq görünə bilər.';
 }
});
document.getElementById('checkClientVerifyEvidence').addEventListener('click',()=>{
 const note=document.getElementById('clientVerifyEvidence').value.trim();
 const out=document.getElementById('clientVerifyEvidenceFeedback');
 if(note.length<15){out.textContent='Daha dolğun sübut yaz: client adı, GPO adı, Applied/Denied nəticəsi və yoxlama vaxtı.';return;}
 out.textContent='Qeyd kifayət qədər dolğundur. Bu səhifə onu serverə göndərmir; ayrıca laboratoriya jurnalında saxla.';
});

/* Active Directory user lifecycle lab; commands are examples and never executed here. */
const adLifecycleActions={
 create:{guide:'Əvvəlcə test OU-nun Distinguished Name dəyərini təsdiqlə. Unikal sAMAccountName seç, yalnız test məlumatı daxil et və hesabı ilk girişdə parol dəyişməyə məcbur et.',command:'Import-Module ActiveDirectory\n$Password = Read-Host "Test hesabı üçün ilkin parol" -AsSecureString\nNew-ADUser -Name "Test User" -GivenName "Test" -Surname "User" -SamAccountName "test.user" -UserPrincipalName "test.user@techcompany.local" -Path "OU=SOC-Lab,DC=techcompany,DC=local" -AccountPassword $Password -Enabled $true -ChangePasswordAtLogon $true',event:'4720',hint:'DC Security log: 4720 — user account created. Subject hesabı yaradan, Target Account yeni hesabı göstərir.'},
 disable:{guide:'İşdən ayrılma və ya şübhəli hesab zamanı hesabı silmək əvəzinə təsdiqlənmiş prosedurla deaktiv et. Sessiyaları, xidmət asılılıqlarını və saxlanma qaydasını ayrıca yoxla.',command:'Import-Module ActiveDirectory\nDisable-ADAccount -Identity "test.user"\nGet-ADUser "test.user" -Properties Enabled | Select-Object SamAccountName,Enabled',event:'4725',hint:'DC Security log: 4725 — user account disabled. Hesabı deaktiv edən Subject və hədəf hesabı yoxla.'},
 enable:{guide:'Yalnız təsdiqlənmiş ticket və şəxsiyyət yoxlamasından sonra hesabı aktiv et. Aktivləşdirmədən əvvəl hesabın niyə deaktiv edildiyini və riskin aradan qalxdığını təsdiqlə.',command:'Import-Module ActiveDirectory\nEnable-ADAccount -Identity "test.user"\nGet-ADUser "test.user" -Properties Enabled | Select-Object SamAccountName,Enabled',event:'4722',hint:'DC Security log: 4722 — user account enabled. Hadisənin Subject və Target Account sahələrini yoxla.'},
 reset:{guide:'Parol sıfırlamazdan əvvəl istifadəçinin kimliyini təşkilat proseduruna əsasən təsdiqlə. Parolu ticket, chat və ya bu səhifəyə yazma; secure string prompt istifadə et və istifadəçiyə təhlükəsiz çatdırılma qaydasına əməl et.',command:'Import-Module ActiveDirectory\n$NewPassword = Read-Host "Yeni müvəqqəti parol" -AsSecureString\nSet-ADAccountPassword -Identity "test.user" -Reset -NewPassword $NewPassword\nSet-ADUser -Identity "test.user" -ChangePasswordAtLogon $true',event:'4724',hint:'DC Security log: 4724 — an attempt was made to reset an account password. Bu hadisə parolun uğurla istifadə edildiyini sübut etmir.'},
 unlock:{guide:'Hesab kilidinin səbəbini araşdır: köhnə saxlanmış parol, mobil cihaz, xidmət hesabı və ya mümkün password spraying. Səbəbi anlamadan təkrar-təkrar unlock etmə.',command:'Import-Module ActiveDirectory\nSearch-ADAccount -LockedOut -UsersOnly | Select-Object Name,SamAccountName,LockedOut\nUnlock-ADAccount -Identity "test.user"\nGet-ADUser "test.user" -Properties LockedOut | Select-Object SamAccountName,LockedOut',event:'4740',hint:'4740 — account locked out. Bu hadisə kilidlənmə faktını göstərir; kilidin açılmasının özünü təsdiqləmək üçün Get-ADUser nəticəsini və ticket-i yoxla.'},
 groupAdd:{guide:'Least Privilege prinsipinə uyğun yalnız tələb olunan, təsdiqlənmiş təhlükəsizlik qrupuna əlavə et. Domain Admins kimi imtiyazlı qruplardan təlim məqsədilə istifadə etmə.',command:'Import-Module ActiveDirectory\nAdd-ADGroupMember -Identity "IT-Helpdesk-Test" -Members "test.user"\nGet-ADGroupMember -Identity "IT-Helpdesk-Test" | Select-Object Name,SamAccountName',event:'4728',hint:'4728 — member added to a security-enabled global group. Qrupun scope-u global deyilsə, uyğun hadisə 4732 (domain local) və ya 4756 (universal) ola bilər.'},
 groupRemove:{guide:'Rol dəyişikliyi və ya girişin ləğvi zamanı qrup üzvlüyünü ticket və təsdiqlə uyğunlaşdır. Başqa qruplardan miras gələn hüquqları da ayrıca nəzərdən keçir.',command:'Import-Module ActiveDirectory\nRemove-ADGroupMember -Identity "IT-Helpdesk-Test" -Members "test.user" -Confirm:$true\nGet-ADGroupMember -Identity "IT-Helpdesk-Test" | Select-Object Name,SamAccountName',event:'4729',hint:'4729 — member removed from a security-enabled global group. Domain local və universal qruplar üçün uyğun hadisələr 4733 və 4757 ola bilər.'},
 audit:{guide:'DC Security jurnalında istifadəçi hesabı və qrup idarəetmə hadisələrini araşdır. Vaxt aralığını əməliyyatın vaxtına uyğunlaşdır, Subject/Target və nəticəni yoxla.',command:'$ids = 4720,4722,4724,4725,4728,4729,4732,4733,4740,4756,4757,4738\nGet-WinEvent -FilterHashtable @{LogName="Security";Id=$ids;StartTime=(Get-Date).AddDays(-1)} -MaxEvents 100 | Select-Object TimeCreated,Id,MachineName,Message | Format-List',event:'4738',hint:'Security jurnalında hadisələr audit siyasəti aktiv olduqda görünür. Qrup scope-u hadisə ID-sini dəyişə bilər; event message və qrup növünü yoxla.'}
};
const adLifecycleAction=document.getElementById('adLifecycleAction');
function renderAdLifecycleAction(){
 const item=adLifecycleActions[adLifecycleAction.value];
 document.getElementById('adLifecycleGuide').textContent=item.guide;
 document.getElementById('adLifecycleCommand').textContent=item.command;
 document.getElementById('adLifecycleAuditHint').textContent=item.hint;
 document.getElementById('adLifecycleEvent').value='';
 document.getElementById('adLifecycleEventFeedback').textContent='Əməliyyata uyğun hadisəni seç.';
 document.getElementById('adLifecycleCopyStatus').textContent='Əmrlər yalnız göstərilir; öz test mühitinə uyğunlaşdır.';
}
adLifecycleAction.addEventListener('change',renderAdLifecycleAction);
renderAdLifecycleAction();
document.getElementById('copyAdLifecycleCommand').addEventListener('click',()=>{
 const value=document.getElementById('adLifecycleCommand').textContent;
 const status=document.getElementById('adLifecycleCopyStatus');
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(value).then(()=>{status.textContent='Əmrlər kopyalandı. İcra etməzdən əvvəl OU, hesab və qrup adlarını yoxla.';}).catch(()=>{status.textContent='Kopyalama alınmadı; mətni əl ilə seçib kopyala.';});
 }else{status.textContent='Brauzer kopyalama API-sini dəstəkləmir; mətni əl ilə seçib kopyala.';}
});
document.getElementById('checkAdLifecycleEvent').addEventListener('click',()=>{
 const expected=adLifecycleActions[adLifecycleAction.value].event;
 const chosen=document.getElementById('adLifecycleEvent').value;
 const out=document.getElementById('adLifecycleEventFeedback');
 if(!chosen){out.textContent='Əvvəlcə Event ID seç.';return;}
 if(chosen===expected){out.textContent='Düzgündür. Subject, Target Account, vaxt və hadisənin nəticəsini də yoxla.';}
 else{out.textContent='Bu əməliyyat üçün əsas gözlənilən ID '+expected+'-dir. Qrup scope-u və audit konfiqurasiyası fərqli ID və ya jurnal nəticəsi yarada bilər.';}
});
document.getElementById('checkAdLifecycleEvidence').addEventListener('click',()=>{
 const note=document.getElementById('adLifecycleEvidence').value.trim();
 const out=document.getElementById('adLifecycleEvidenceFeedback');
 if(note.length<20){out.textContent='Qeydi genişləndir: ticket, test hesabı, əməliyyat, vaxt, Event ID və nəticə.';return;}
 if(/password\s*[:=]|parol\s*[:=]|mfa\s*[:=]/i.test(note)){out.textContent='Qeyddə parol və ya MFA kodu ola bilər. Həssas məlumatı çıxar və yenidən yoxla.';return;}
 out.textContent='Qeyd ilkin yoxlamadan keçdi. Bu səhifə məlumatı serverə göndərmir; təşkilatın təsdiqlənmiş ticket sistemində saxla.';
});

/* AD group strategy, OU delegation and RBAC lab. Commands are examples only. */
const adRbacStages={
 design:{guide:'İş rolunu, tələb olunan tapşırıqları, resursu və sərhədi yaz. Məsələn Helpdesk L1 yalnız SOC-Lab OU-da test istifadəçilərinin parolunu sıfırlaya və kilidini aça bilər. Domain Admin hüququ tələb olunmur.',command:'Rol: Helpdesk-L1\nTapşırıqlar: test user password reset + unlock\nScope: OU=SOC-Lab,DC=techcompany,DC=local\nResurs icazəsi: ayrıca DL qrup\nTəsdiq: ticket + resurs sahibi + rollback planı',hint:'İcazəni rol və resurs əsasında dizayn et; şəxsin özünə birbaşa geniş icazə vermə.'},
 groups:{guide:'Global Security group istifadəçiləri rol üzrə birləşdirir. Domain Local Security group isə konkret resurs və ya OU üzərində icazə daşıyır. Qrup adlarını standartlaşdır və qrupun scope/type dəyərlərini yoxla.',command:'Import-Module ActiveDirectory\n$OU = "OU=SOC-Lab,DC=techcompany,DC=local"\nNew-ADGroup -Name "GG-Helpdesk-L1" -SamAccountName "GG-Helpdesk-L1" -GroupScope Global -GroupCategory Security -Path $OU\nNew-ADGroup -Name "DL-SOC-User-Reset" -SamAccountName "DL-SOC-User-Reset" -GroupScope DomainLocal -GroupCategory Security -Path $OU\nNew-ADGroup -Name "DL-SOC-OU-Delegation" -SamAccountName "DL-SOC-OU-Delegation" -GroupScope DomainLocal -GroupCategory Security -Path $OU\nGet-ADGroup "GG-Helpdesk-L1","DL-SOC-User-Reset","DL-SOC-OU-Delegation" -Properties GroupScope,GroupCategory | Select-Object Name,GroupScope,GroupCategory',hint:'Audit: 4727 — global security group yaradıldı; 4731 — domain local security group yaradıldı.'},
 membership:{guide:'AGDLP zənciri: istifadəçi hesabı → Global rol qrupu → Domain Local resurs qrupu → resurs icazəsi. İstifadəçini birbaşa resurs ACL-inə əlavə etmə. Nümunə hesab və qrup adlarını mövcud test obyektlərinə uyğunlaşdır.',command:'Import-Module ActiveDirectory\nAdd-ADGroupMember -Identity "GG-Helpdesk-L1" -Members "test.user"\nAdd-ADGroupMember -Identity "DL-SOC-User-Reset" -Members "GG-Helpdesk-L1"\nAdd-ADGroupMember -Identity "DL-SOC-OU-Delegation" -Members "GG-Helpdesk-L1"\nGet-ADGroupMember "DL-SOC-User-Reset" -Recursive | Select-Object Name,SamAccountName\nGet-ADGroupMember "DL-SOC-OU-Delegation" -Recursive | Select-Object Name,SamAccountName',hint:'Audit: global qrup üzvlüyü üçün 4728/4729; domain local qrup üçün 4732/4733. Qrup scope-unu hadisə ilə tutuşdur.'},
 delegate:{guide:'AD Users and Computers aç → SOC-Lab OU üzərində sağ klik → Delegate Control → DL-SOC-OU-Delegation qrupunu seç → yalnız tələb olunan, məhdud tapşırıqları seç. Mümkündürsə yalnız “Reset user passwords and force password change at next logon” və “Read/Write lockoutTime” kimi zəruri hüquqları ayırd et. Wizard-da seçimlər Windows/RSAT versiyasına görə fərqlənə bilər.',command:'# GUI: dsa.msc → SOC-Lab OU → Delegate Control\n# Delegation group: TECHCOMPANY\\DL-SOC-OU-Delegation\n# Yalnız tələb olunan tapşırıqları seç; Full Control seçmə.\n# Sonra icazələri oxu (dəyişiklik etmir):\ndsacls "OU=SOC-Lab,DC=techcompany,DC=local"',hint:'OU ACL dəyişiklikləri üçün Directory Service Changes audit siyasəti və uyğun SACL tələb oluna bilər. 5136/5137 kimi hadisələr konfiqurasiyadan asılıdır.'},
 verify:{guide:'Qrupun scope/type, recursive üzvlük və OU ACL nəticəsini yoxla. Test istifadəçisi ilə yalnız nəzərdə tutulan əməliyyatı sına; başqa OU və imtiyazlı hesab üzərində əməliyyatın rədd edildiyini də təsdiqlə.',command:'Get-ADGroup "GG-Helpdesk-L1","DL-SOC-User-Reset","DL-SOC-OU-Delegation" -Properties GroupScope,GroupCategory | Format-Table Name,GroupScope,GroupCategory\nGet-ADGroupMember "DL-SOC-User-Reset" -Recursive | Format-Table Name,SamAccountName\ndsacls "OU=SOC-Lab,DC=techcompany,DC=local"\n# Test hesabı ilə icazəli və icazəsiz əməliyyatları ayrıca yoxla.',hint:'Əsas sübut: gözlənilən qrup zənciri, OU ACL və test hesabının icazəli/icazəsiz əməliyyat nəticəsi.'},
 audit:{guide:'Dəyişiklikdən əvvəl və sonra qrup üzvlüyünü, ACL-i və hadisə jurnalını müqayisə et. Subject, Target, qrup adı, üzv, vaxt və ticket nömrəsini sənədləşdir.',command:'$ids = 4727,4728,4729,4731,4732,4733,4754,4756,4757,5136,5137\nGet-WinEvent -FilterHashtable @{LogName="Security";Id=$ids;StartTime=(Get-Date).AddDays(-1)} -MaxEvents 100 | Select-Object TimeCreated,Id,MachineName,Message | Format-List\n# Audit siyasətinin aktivliyini ayrıca yoxla: auditpol /get /category:*',hint:'Global group: 4727/4728/4729; Domain Local: 4731/4732/4733; Universal: 4754/4756/4757. OU obyekt dəyişiklikləri 5136/5137 üçün Directory Service Changes audit tələb oluna bilər.'}
};
const adRbacStage=document.getElementById('adRbacStage');
function renderAdRbacStage(){
 const item=adRbacStages[adRbacStage.value];
 document.getElementById('adRbacGuide').textContent=item.guide;
 document.getElementById('adRbacCommand').textContent=item.command;
 document.getElementById('adRbacCopyStatus').textContent='Nümunələri əvvəlcə öz OU və qrup adlarına uyğunlaşdır.';
}
adRbacStage.addEventListener('change',renderAdRbacStage);
renderAdRbacStage();
document.getElementById('copyAdRbacCommand').addEventListener('click',()=>{
 const value=document.getElementById('adRbacCommand').textContent;
 const status=document.getElementById('adRbacCopyStatus');
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(value).then(()=>{status.textContent='Nümunələr kopyalandı. Qrup və OU adlarını yoxla; ACL əməliyyatlarını yalnız təsdiqlənmiş testdə apar.';}).catch(()=>{status.textContent='Kopyalama alınmadı; mətni əl ilə seçib kopyala.';});
 }else{status.textContent='Brauzer kopyalama API-sini dəstəkləmir; mətni əl ilə seçib kopyala.';}
});
document.getElementById('checkAdRbacDecision').addEventListener('click',()=>{
 const v=document.getElementById('adRbacDecision').value;
 const out=document.getElementById('adRbacDecisionFeedback');
 if(!v){out.textContent='Əvvəlcə yanaşma seç.';return;}
 out.textContent=v==='delegate'?'Düzgündür. Ayrıca rol qrupu, məhdud OU scope-u, minimum hüquqlar və testlə təsdiq Least Privilege prinsipinə uyğundur.':'Bu yanaşma həddindən artıq səlahiyyət yaradır və Least Privilege prinsipini pozur. Helpdesk üçün məhdud delegasiya seç.';
});
document.getElementById('checkAdRbacEvidence').addEventListener('click',()=>{
 const note=document.getElementById('adRbacEvidence').value.trim();
 const out=document.getElementById('adRbacEvidenceFeedback');
 if(note.length<25){out.textContent='Qeydi genişləndir: rol, Global group, Domain Local group, resurs, scope, təsdiq və yoxlama nəticəsi.';return;}
 if(/password\s*[:=]|parol\s*[:=]|mfa\s*[:=]/i.test(note)){out.textContent='Həssas məlumat ola bilər. Parol və MFA kodunu çıxar.';return;}
 out.textContent='Qeyd ilkin yoxlamadan keçdi. Bu səhifə məlumatı serverə göndərmir; təsdiqlənmiş ticket sistemində saxla.';
});

 
/* File Server and permissions lab. Commands are examples; never executed by this page. */
const fileServerStages={
 plan:{guide:'Test klientdə C:\\LabShare\\Finance qovluğu və ayrıca test qrupları planlaşdır. Məsələn GG-Finance-Read və GG-Finance-Modify qruplarını Domain Local resurs qrupuna bağla (AGDLP). Real məlumatdan istifadə etmə.',commands:'# Test serverdə qovluq və mövcud qrupları əvvəlcə yoxla\nGet-SmbShare | Select-Object Name,Path,Description\nGet-ADGroup "GG-Finance-Read","GG-Finance-Modify" -Properties GroupScope,GroupCategory'},
 share:{guide:'Share icazəsini ayrıca yoxla. Get-SmbShareAccess mövcud paylaşımın Allow/Deny, AccountName və AccessRight dəyərlərini göstərir. İcazəni dəyişməzdən əvvəl nəticəni ticket-ə əlavə et.',commands:'Get-SmbShare -Name "Finance" | Format-List Name,Path,FolderEnumerationMode\nGet-SmbShareAccess -Name "Finance" | Format-Table AccountName,AccessControlType,AccessRight\n# Yalnız ayrıca test paylaşımı yaratmaq üçün nümunə; əvvəlcə təsdiq və unikal ad tələb olunur:\n# New-SmbShare -Name "Finance-Lab" -Path "C:\\LabShare\\Finance" -ChangeAccess "TECHCOMPANY\\DL-Finance-Modify" -ReadAccess "TECHCOMPANY\\DL-Finance-Read"'},
 ntfs:{guide:'NTFS ACL-i icazə qrupları və inheritance ilə birlikdə yoxla. icacls və Get-Acl oxu əmrləridir. Share Change olsa belə NTFS Read daha məhduddursa şəbəkə girişi Read ilə məhdudlaşır.',commands:'icacls "C:\\LabShare\\Finance"\n(Get-Acl "C:\\LabShare\\Finance").Access | Format-Table IdentityReference,FileSystemRights,AccessControlType,IsInherited\n# ACL-i dəyişən icacls /grant və /deny əmrlərini əvvəlcədən yoxlamadan istifadə etmə.'},
 effective:{guide:'Security → Advanced → Effective Access bölməsində test istifadəçisini seç. Həmçinin istifadəçinin token qruplarını yoxla. Lokal giriş və UNC üzərindən şəbəkə girişini ayrı sına. İcazəsiz istifadəçi ilə mənfi test də apar.',commands:'whoami /user\nwhoami /groups\nGet-SmbShareAccess -Name "Finance"\nicacls "C:\\LabShare\\Finance"\n# Klientdən: Test-Path "\\FS01\\Finance"\n# Fayl yaratma/silmə testini yalnız ayrılmış Lab qovluğunda et.'},
 audit:{guide:'File Share audit siyasətini GPO ilə test OU/Server üzərində aktivləşdir, lazım gələrsə qovluğa SACL qur. Security jurnalında 5140/5145 və konfiqurasiyadan asılı olaraq 4663 hadisələrini yoxla. Hadisə yoxdursa audit policy və SACL-i təsdiqlə.',commands:'auditpol /get /subcategory:"File Share"\nauditpol /get /subcategory:"Detailed File Share"\nauditpol /get /subcategory:"File System"\n$ids = 5140,5145,4663\nGet-WinEvent -FilterHashtable @{LogName="Security";Id=$ids;StartTime=(Get-Date).AddHours(-8)} -MaxEvents 100 | Select-Object TimeCreated,Id,Message | Format-List'},
 rollback:{guide:'Dəyişiklikdən əvvəl Share və NTFS ACL export/screenshot saxla, dəyişiklik üçün ticket və resurs sahibi təsdiqi al. Sınaqdan sonra yalnız həmin test paylaşımında dəyişiklikləri geri qaytar, sonra icazəli və icazəsiz girişləri yenidən yoxla.',commands:'# Mövcud ACL-i fayla çıxar (nəticə faylını qorunan yerdə saxla)\nicacls "C:\\LabShare\\Finance" /save "C:\\LabShare\\Finance-acl-backup.txt" /t\n# Share konfiqurasiyasını sənədləşdir\nGet-SmbShareAccess -Name "Finance" | Export-Csv "C:\\LabShare\\share-access-before.csv" -NoTypeInformation\n# Bərpa addımını yalnız uyğun test qovluğunda, təsdiqlənmiş planla icra et.'}
};
const fileServerStage=document.getElementById('fileServerStage');
function renderFileServerStage(){const item=fileServerStages[fileServerStage.value];document.getElementById('fileServerGuide').textContent=item.guide;document.getElementById('fileServerCommands').textContent=item.commands;document.getElementById('fileServerCopyStatus').textContent='Əmrlər yalnız nümunədir; server və qovluq adlarını yoxla.';}
fileServerStage.addEventListener('change',renderFileServerStage);renderFileServerStage();
document.getElementById('copyFileServerCommands').addEventListener('click',()=>{const value=document.getElementById('fileServerCommands').textContent;const out=document.getElementById('fileServerCopyStatus');if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(value).then(()=>{out.textContent='Əmrlər kopyalandı. İcra etməzdən əvvəl test serveri və qovluq yolunu təsdiqlə.';}).catch(()=>{out.textContent='Kopyalama alınmadı; mətni əl ilə seçib kopyala.';});}else{out.textContent='Kopyalama API-si əlçatan deyil; mətni əl ilə seçib kopyala.';}});
document.getElementById('checkFileServerDecision').addEventListener('click',()=>{const v=document.getElementById('fileServerDecision').value;const out=document.getElementById('fileServerDecisionFeedback');if(!v){out.textContent='Əvvəlcə cavab seç.';return;}out.textContent=v==='read'?'Düzgündür. Şəbəkə üzərindən Share və NTFS icazələrinin daha məhdud olanı nəticəni məhdudlaşdırır. Bu ssenaridə NTFS Read qalib gəlir.':'Yanlışdır. Share Change, NTFS Read olduqda şəbəkə girişi NTFS Read ilə məhdudlaşır.';});
document.getElementById('checkFileServerEvidence').addEventListener('click',()=>{const note=document.getElementById('fileServerEvidence').value.trim();const out=document.getElementById('fileServerEvidenceFeedback');if(note.length<35){out.textContent='Qeydi genişləndir: ticket, share yolu, istifadəçi/qruplar, hər iki icazə qatı, test və audit sübutu.';return;}if(/password\\s*[:=]|parol\\s*[:=]|mfa\\s*[:=]/i.test(note)){out.textContent='Parol və ya MFA kodu daxil etmə. Həssas məlumatı çıxar.';return;}out.textContent='Qeyd ilkin yoxlamadan keçdi. Bu səhifə məlumatı serverə göndərmir; təsdiqlənmiş ticket sistemində saxla.';});

 
/* Backup and Disaster Recovery lab. Commands are examples only. */
const backupStages={
 prepare:{guide:'Ayrıca Windows Server test VM yarat, ikinci virtual diski backup hədəfi kimi qoş və yalnız test faylları saxla. Mənbə və backup hədəfi eyni virtual diskdə olmamalıdır. Snapshot backup əvəzi deyil.',commands:'# Diskləri və həcmləri yoxla\nGet-Disk | Select-Object Number,FriendlyName,OperationalStatus,Size\nGet-Volume | Select-Object DriveLetter,FileSystemLabel,FileSystem,Size,SizeRemaining\n# Nümunə: test məlumatı C:\\LabData, ayrılmış backup hədəfi E:'},
 feature:{guide:'Windows Server Backup funksiyasının quraşdırılıb-quraşdırılmadığını yoxla. Əgər test serverdə yoxdursa, yalnız həmin test VM-də quraşdır. Server Manager → Add Roles and Features ilə GUI alternativi də var.',commands:'Get-WindowsFeature Windows-Server-Backup\n# Yalnız test VM-də və təsdiqlə:\nInstall-WindowsFeature Windows-Server-Backup -IncludeManagementTools\n# Konsolu aç:\nwbadmin.msc'},
 backup:{guide:'Əvvəlcə C:\\LabData daxilində zərərsiz test faylı yarat və E: hədəfinin ayrılmış disk olduğunu təsdiqlə. Nümunə bütün kritik həcmləri və C: həcmini backup edir; real serverdə bu əmri kor-koranə işlətmə. Test diskində kifayət qədər boş yer olmalıdır.',commands:'New-Item -ItemType Directory -Path "C:\\LabData" -Force\nSet-Content -Path "C:\\LabData\\restore-test.txt" -Value "InfoTech backup restore test"\n# NÜMUNƏ: E: yalnız ayrılmış backup diski olduqda:\nwbadmin start backup -backupTarget:E: -include:C: -allCritical -quiet\n# İcra tamamlanana qədər pəncərəni bağlama və nəticəni yoxla.'},
 verify:{guide:'Backup versiyalarını siyahıla, hədəf diskdə backup kataloqunu və Windows Server Backup konsolundakı statusu yoxla. Uğurlu job təkbaşına restore sübutu deyil. Backup diskinin ayrılması və offline/immutable nüsxə siyasətini də yoxla.',commands:'wbadmin get versions -backupTarget:E:\nwbadmin get status\nGet-Volume -DriveLetter E | Format-List DriveLetter,FileSystemLabel,Size,SizeRemaining\n# GUI: wbadmin.msc → Local Backup → View Details'},
 restore:{guide:'Bərpanı orijinal faylın üzərinə deyil, alternativ test qovluğuna et. Versiya identifikatorunu wbadmin get versions nəticəsindən götür. Fayl yolu və əmrin sintaksisini OS versiyasına uyğun rəsmi help ilə yoxla. System State və bare-metal recovery bu sınağın əhatəsində deyil.',commands:'# Əvvəlcə mövcud versiyaları oxu\nwbadmin get versions -backupTarget:E:\n# Fayl bərpası üçün sintaksis nümunəsi; VERSIONIDENTIFIER-i real nəticə ilə əvəz et:\nwbadmin start recovery -version:MM/DD/YYYY-HH:MM -itemType:File -items:C:\\LabData\\restore-test.txt -recoveryTarget:C:\\RestoreLab -backupTarget:E:\n# Sonra bərpa olunmuş faylı yoxla:\nGet-Content "C:\\RestoreLab\\LabData\\restore-test.txt"\nGet-FileHash "C:\\RestoreLab\\LabData\\restore-test.txt" -Algorithm SHA256'},
 dr:{guide:'DR planında xidmət sahibi, kritik aktivlər, asılılıqlar, backup məkanı, bərpa ardıcıllığı, RPO/RTO, əlaqələndirmə, təhlükəsizlik və test tezliyi göstərilməlidir. DC bərpasında Microsoft-un AD DS forest recovery proseduruna uyğun ayrıca runbook tələb olunur.',commands:'# Backup jurnalını və son job statusunu yoxla\nGet-WinEvent -FilterHashtable @{LogName="Microsoft-Windows-Backup/Operational";StartTime=(Get-Date).AddDays(-7)} -MaxEvents 50 | Select-Object TimeCreated,Id,LevelDisplayName,Message | Format-List\n# RPO = nasazlıq vaxtı - son bərpa edilə bilən backup vaxtı\n# RTO = xidmətin bərpasına sərf olunan faktiki vaxt\n# Nəticəni biznesin təsdiqlədiyi hədəflərlə müqayisə et.'}
};
const backupStage=document.getElementById('backupStage');
function renderBackupStage(){const item=backupStages[backupStage.value];document.getElementById('backupGuide').textContent=item.guide;document.getElementById('backupCommands').textContent=item.commands;document.getElementById('backupCopyStatus').textContent='Əmrlər nümunədir; backup hədəfinin ayrılmış test diski olduğunu təsdiqlə.';}
backupStage.addEventListener('change',renderBackupStage);renderBackupStage();
document.getElementById('copyBackupCommands').addEventListener('click',()=>{const value=document.getElementById('backupCommands').textContent;const out=document.getElementById('backupCopyStatus');if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(value).then(()=>{out.textContent='Əmrlər kopyalandı. Hədəf disk və bərpa yolu yoxlanmadan icra etmə.';}).catch(()=>{out.textContent='Kopyalama alınmadı; mətni əl ilə seçib kopyala.';});}else{out.textContent='Kopyalama API-si əlçatan deyil; mətni əl ilə seçib kopyala.';}});
document.getElementById('checkBackupRpo').addEventListener('click',()=>{const v=document.getElementById('backupRpo').value;const out=document.getElementById('backupRpoFeedback');if(!v){out.textContent='Əvvəlcə cavab seç.';return;}out.textContent=v==='8'?'Hesablaman doğrudur: 02:00-dan 10:00-a 8 saat keçib. 4 saatlıq RPO hədəfi pozulub.':'Düzgün deyil. 10:00 − 02:00 = 8 saat; 4 saatlıq RPO hədəfi pozulub.';});
document.getElementById('checkBackupEvidence').addEventListener('click',()=>{const note=document.getElementById('backupEvidence').value.trim();const out=document.getElementById('backupEvidenceFeedback');if(note.length<35){out.textContent='Qeydi genişləndir: ticket, backup versiyası, mənbə/hədəf, bərpa olunan fayl, yoxlama və RPO/RTO.';return;}if(/password\\s*[:=]|parol\\s*[:=]|recovery\\s*key\\s*[:=]|mfa\\s*[:=]/i.test(note)){out.textContent='Parol, recovery key və MFA kodu daxil etmə. Həssas məlumatı çıxar.';return;}out.textContent='Qeyd ilkin yoxlamadan keçdi. Bu səhifə məlumatı serverə göndərmir; təsdiqlənmiş ticket sistemində saxla.';});

/* DNS and DHCP lab */
(function(){
 const $=id=>document.getElementById(id);
 const guide={
 inspect:{title:"Mövcud konfiqurasiyanı yoxla",body:"Əvvəlcə DC01-in real IP ünvanını, DNS xidmətini, şəbəkə maskasını və klientin DNS serverini müəyyən et. Nümunə IP-ni kor-koranə istifadə etmə.",cmd:'Get-NetIPConfiguration\nGet-DnsClientServerAddress\nGet-Service DNS,DHCPServer\nGet-DnsServerZone\nipconfig /all'},
 dhcp:{title:"DHCP rolunu və scope-u planlaşdır",body:"Əvvəl role statusunu yoxla. Scope yalnız ayrılmış test subnetində yaradılmalıdır. DHCP serveri AD domenindədirsə, onu AD-də authorize et. 003 Router, 006 DNS Servers, 015 DNS Domain Name option-larını düzgün planlaşdır.",cmd:'Get-WindowsFeature DHCP\n# Yalnız lazım olduqda, test serverində:\nInstall-WindowsFeature DHCP -IncludeManagementTools\n# Scope yaratmazdan əvvəl subnet, pool, exclusions və gateway-i hesabla.\nAdd-DhcpServerv4Scope -Name "LabScope" -StartRange 192.168.56.100 -EndRange 192.168.56.150 -SubnetMask 255.255.255.0\n# AD authorization nümunəsi: DC FQDN və real sabit IP ilə əvəz et\nAdd-DhcpServerInDC -DnsName "DC01.techcompany.local" -IPAddress <DC01_IP>\n# DHCP option nümunələri - real gateway/DNS ilə uyğunlaşdır\nSet-DhcpServerv4OptionValue -ScopeId 192.168.56.0 -DnsServer <DC01_IP> -DnsDomain "techcompany.local"'},
 lease:{title:"Lease və klient diaqnostikası",body:"Lease siyahısını, exclusion/reservation və klientin aldığı parametrləri yoxla. /release və /renew yalnız test klientində icra edilməlidir.",cmd:'Get-DhcpServerv4Scope\nGet-DhcpServerv4Lease -ScopeId 192.168.56.0\nGet-DhcpServerv4Reservation -ScopeId 192.168.56.0\nipconfig /all\nipconfig /release\nipconfig /renew'},
 dns:{title:"DNS zone və record-ları yoxla",body:"Mövcud zone-ları əvvəlcə yoxla. AD-integrated zone və DC-nin avtomatik yaradılmış record-larını kor-koranə silmə və yenidən yaratma. A, CNAME, PTR və reverse lookup-u test et.",cmd:'Get-DnsServerZone\nGet-DnsServerResourceRecord -ZoneName "techcompany.local"\nResolve-DnsName DC01.techcompany.local\nResolve-DnsName <HOSTNAME> -Type A\nResolve-DnsName <IP_ADDRESS> -Type PTR\nnslookup DC01.techcompany.local\n# Reverse zone yaratmaq yalnız uyğun subnet və mövcud zone yoxlandıqdan sonra edilir.'},
 ad:{title:"AD DNS SRV və domen testi",body:"Domen klienti DC-ni yalnız host A record-u ilə deyil, AD xidmətlərinin SRV record-ları ilə də tapır. Nəticədə DC hostu və LDAP/Kerberos xidmət qeydləri görünməlidir.",cmd:'Resolve-DnsName -Type SRV _ldap._tcp.dc._msdcs.techcompany.local\nResolve-DnsName -Type SRV _kerberos._tcp.dc._msdcs.techcompany.local\nnltest /dsgetdc:techcompany.local\nTest-NetConnection DC01.techcompany.local -Port 53\nTest-NetConnection DC01.techcompany.local -Port 88\nTest-NetConnection DC01.techcompany.local -Port 389'},
 trouble:{title:"Nasazlıq və audit",body:"APIPA 169.254/16 DHCP lease alınmadığını göstərə bilər. DHCP server/scope aktivliyi, boş ünvanlar, VLAN, relay/IP helper, firewall və virtual switch bağlantısını yoxla. DNS səhvdirsə klientin DNS serveri, zone, record, suffix və SRV nəticələrini araşdır.",cmd:'ipconfig /all\nipconfig /flushdns\nGet-DhcpServerv4Statistics\nGet-DhcpServerv4ScopeStatistics\nGet-WinEvent -LogName "Microsoft-Windows-DHCP-Server/Operational" -MaxEvents 30\nGet-WinEvent -LogName "DNS Server" -MaxEvents 30'}
 };
 const stage=$("dnsDhcpStage"),box=$("dnsDhcpGuide"),commands=$("dnsDhcpCommands");
 if(!stage||!box||!commands)return;
 function render(){const x=guide[stage.value];box.innerHTML="<strong>"+x.title+"</strong><p>"+x.body+"</p>";commands.textContent=x.cmd;}
 stage.addEventListener("change",render);render();
 $("copyDnsDhcpCommands")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(commands.textContent);$("dnsDhcpCopyStatus").textContent="Əmrlər kopyalandı. Placeholder-ləri real laboratoriya dəyərləri ilə əvəz et.";}catch(e){$("dnsDhcpCopyStatus").textContent="Avtomatik kopyalama mümkün olmadı. Mətni əl ilə seçib kopyala.";}});
 $("checkDnsDhcpDecision")?.addEventListener("click",()=>{$("dnsDhcpDecisionFeedback").textContent=$("dnsDhcpDecision").value==="dhcp"?"Düzgün! Əvvəl Layer 1/2 bağlantısını, VLAN-ı, scope və DHCP xidmətini, lazım gələrsə relay-i yoxla.":"Tam düzgün deyil. APIPA əsasən DHCP lease alınmadığını göstərir; əvvəl bağlantı, scope və DHCP yolunu yoxla.";});
 $("checkDnsDhcpEvidence")?.addEventListener("click",()=>{const v=$("dnsDhcpEvidence").value.trim();const keys=["dhcp","dns","scope","lease","test"];const count=keys.filter(k=>v.toLowerCase().includes(k)).length;$("dnsDhcpEvidenceFeedback").textContent=v.length<35?"Qeyd çox qısadır. Server/scope, klient lease, DNS nəticəsi və görülən addımları əlavə et.":count>=4?"Yaxşı başlanğıcdır. IP planı, nəticə və növbəti addımın da dəqiq yazıldığını yoxla.":"Qeydi genişləndir: DHCP scope/lease, DNS server və test nəticələrini ayrıca göstər.";});
})();

/* DNS, DHCP and Active Directory integration lab */
(function(){
 const $=id=>document.getElementById(id);
 const stages={
 network:{title:"VirtualBox şəbəkəsini yoxla",body:"DC01 və klient eyni Host-only/Internal segmentdə olmalıdır. Bridged şəbəkədə DHCP serveri təsadüfən real LAN-a qoşma. Host-only adapterin subnetini VirtualBox Network Manager-dən yoxla.",cmd:'Get-NetIPConfiguration\nipconfig /all\n# DC və klient eyni uyğun subnetdə olmalıdır.\n# VirtualBox: VM Settings > Network > Adapter > Host-only Adapter'},
 lease:{title:"DHCP lease və option-ları yoxla",body:"Klientin aldığı IP, maska, gateway, DNS və connection-specific DNS suffix dəyərlərini müqayisə et. Domain klientdə DNS server DC01-in daxili DNS ünvanı olmalıdır.",cmd:'ipconfig /all\nipconfig /release\nipconfig /renew\nGet-DhcpServerv4Lease -ScopeId <SUBNET_ID>\nGet-DhcpServerv4ScopeStatistics -ScopeId <SUBNET_ID>\nGet-DhcpServerv4OptionValue -ScopeId <SUBNET_ID>'},
 dns:{title:"DNS A və PTR qeydləri",body:"DC-nin FQDN-i doğru IP-yə həll olunmalıdır. Reverse lookup da yoxlanmalıdır; PTR yoxdursa, səbəbi ayrıca araşdır, lakin təkcə PTR çatışmazlığına görə domen join-i bloklanmış sayma.",cmd:'Resolve-DnsName DC01.techcompany.local -Type A\nResolve-DnsName <DC01_IP> -Type PTR\nGet-DnsServerResourceRecord -ZoneName "techcompany.local"'},
 srv:{title:"AD SRV və DC discovery",body:"SRV record-lar domen xidmətlərinin yerini göstərir. Nəticə yoxdursa klientin DNS serverini, AD zone dinamik update-ni və DC DNS qeydiyyatını yoxla.",cmd:'Resolve-DnsName -Type SRV _ldap._tcp.dc._msdcs.techcompany.local\nResolve-DnsName -Type SRV _kerberos._tcp.techcompany.local\nnltest /dsgetdc:techcompany.local\n\n# DC-də yalnız ehtiyac olduqda DNS qeydiyyatını yenilə:\nipconfig /registerdns'},
 ports:{title:"Şəbəkə portları və vaxt",body:"Əlaqəni port üzrə yoxla; bütün portların açıq olması tələb olunan təhlükəsizlik siyasətinə uyğun olmalıdır. Kerberos üçün vaxt fərqi də əhəmiyyətlidir. Firewall-u bütövlükdə söndürmə.",cmd:'Test-NetConnection DC01.techcompany.local -Port 53\nTest-NetConnection DC01.techcompany.local -Port 88\nTest-NetConnection DC01.techcompany.local -Port 389\nTest-NetConnection DC01.techcompany.local -Port 445\nw32tm /query /status\nGet-Date'},
 join:{title:"Domain join və GPO",body:"Əvvəl DC discovery və DNS nəticələri sağlam olmalıdır. Windows Home AD domain join-i dəstəkləmir. Domain join-dən sonra kompüteri test OU-ya yerləşdir və GPO-nu yoxla.",cmd:'Add-Computer -DomainName "techcompany.local" -Credential (Get-Credential) -Restart\n# Yenidən başladıqdan sonra:\nwhoami\nnltest /sc_verify:techcompany.local\ngpupdate /force\ngpresult /r\ngpresult /h "$env:USERPROFILE\\Desktop\\gpresult.html"'},
 evidence:{title:"Sübut və yekun hesabat",body:"Ticket-ə əvvəl/sonra IP konfiqurasiyasını, DNS sorğularını, SRV nəticəsini, port testlərini, domain join statusunu və GPO nəticəsini əlavə et. Şəxsi hesab məlumatlarını daxil etmə.",cmd:'ipconfig /all\nResolve-DnsName DC01.techcompany.local\nResolve-DnsName -Type SRV _ldap._tcp.dc._msdcs.techcompany.local\nnltest /dsgetdc:techcompany.local\ngpresult /r'}
 };
 const select=$("dnsDhcpIntegrationStage"),guide=$("dnsDhcpIntegrationGuide"),cmd=$("dnsDhcpIntegrationCommands");
 if(!select||!guide||!cmd)return;
 function render(){const s=stages[select.value];guide.innerHTML="<strong>"+s.title+"</strong><p>"+s.body+"</p>";cmd.textContent=s.cmd;}
 select.addEventListener("change",render);render();
 $("copyDnsDhcpIntegrationCommands")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(cmd.textContent);$("dnsDhcpIntegrationCopyStatus").textContent="Əmrlər kopyalandı.";}catch(e){$("dnsDhcpIntegrationCopyStatus").textContent="Kopyalama mümkün olmadı; mətni əl ilə seç."; }});
 $("checkDnsDhcpIntegrationAnswer")?.addEventListener("click",()=>{$("dnsDhcpIntegrationFeedback").textContent=$("dnsDhcpIntegrationAnswer").value==="public"?"Düzgün! Domain klientin DNS sorğuları DC-nin AD DNS serverinə getməlidir. DHCP option 006 və klient DNS konfiqurasiyasını yoxla.":"Bu, ilkin diaqnostika deyil. Əvvəl klientin DNS server ünvanını və SRV sorğusunu yoxla; firewall-u bütövlükdə söndürmə.";});
})();

/* Centralized Windows client GPO management lab */
(function(){
 const $=id=>document.getElementById(id);
 const stages={
 prepare:{title:"Planlaşdırma və scope",body:"Ayrıca test OU yarat, yalnız test klientini ora yerləşdir. GPO-nu aydın adlandır, security filtering, link statusu və inheritance-i yoxla. DC OU-ya sınaq siyasəti tətbiq etmə.",cmd:'Get-ADOrganizationalUnit -Filter * | Select Name,DistinguishedName\nGet-ADComputer -Identity <CLIENT_NAME> -Properties DistinguishedName\nGet-GPO -All | Select DisplayName,Id\nGet-GPInheritance -Target "OU=GPO-Test,DC=techcompany,DC=local"'},
 lock:{title:"Ekran kilidi və sessiya",body:"İstifadəçi boş qaldıqda avtomatik kilid siyasətini test et. GPO path nümunəsi: User Configuration → Policies → Administrative Templates → Control Panel → Personalization. Timeout və screen saver tələblərini təşkilat siyasətinə uyğun seç.",cmd:'gpupdate /force\ngpresult /h "$env:USERPROFILE\\Desktop\\gpresult.html"\n# Klientdə nəticəni yoxla:\nGet-WinEvent -LogName "Microsoft-Windows-GroupPolicy/Operational" -MaxEvents 30'},
 defender:{title:"Windows Defender statusu",body:"Defender parametrlərini GPO və ya uyğun təhlükəsizlik idarəetmə platforması ilə mərkəzləşdir. Tamper Protection və digər müdafiə mexanizmlərini söndürmə; statusu oxu və audit et.",cmd:'Get-MpComputerStatus | Select AMServiceEnabled,AntivirusEnabled,RealTimeProtectionEnabled,BehaviorMonitorEnabled,IoavProtectionEnabled,AntivirusSignatureLastUpdated\nGet-MpPreference | Select DisableRealtimeMonitoring,PUAProtection,MAPSReporting\nGet-WinEvent -LogName "Microsoft-Windows-Windows Defender/Operational" -MaxEvents 30'},
 usb:{title:"USB / removable storage",body:"Removable Storage Access siyasətlərini əvvəlcə audit/test rejimində qiymətləndir. Bütün removable storage-i bloklamaq keyboard, smart-card və biznes proseslərinə təsir edə bilər. İstisnaları və bərpa yolunu əvvəlcədən müəyyən et.",cmd:'gpresult /h "$env:USERPROFILE\\Desktop\\gpresult.html"\nGet-WinEvent -LogName "Microsoft-Windows-GroupPolicy/Operational" -MaxEvents 50\n# GPO nəticəsində Removable Storage Access siyasətini yoxla.\n# Registry və cihaz parametrlərini bu təlimdən avtomatik dəyişmə.'},
 app:{title:"Proqram icrasına nəzarət",body:"AppLocker və WDAC üçün əvvəlcə inventar, publisher/path qaydaları və audit rejimi seç. Enforce etməzdən əvvəl kritik biznes proqramlarını sına. WDAC dizaynı daha geniş planlama və uyğun Windows edition tələb edə bilər.",cmd:'Get-Service AppIDSvc\nGet-AppLockerPolicy -Effective -Xml\nGet-WinEvent -LogName "Microsoft-Windows-AppLocker/EXE and DLL" -MaxEvents 30\nGet-WinEvent -LogName "Microsoft-Windows-CodeIntegrity/Operational" -MaxEvents 30'},
 audit:{title:"Audit siyasətləri",body:"Advanced Audit Policy Configuration ilə logon, account management, process creation və policy change kateqoriyalarını planlaşdır. Command line auditing və process creation logları həcmi artıra bilər; retention və SIEM ötürülməsini nəzərə al.",cmd:'auditpol /get /category:*\nGet-WinEvent -LogName Security -MaxEvents 30\n# GPO yolu: Computer Configuration > Policies > Windows Settings > Security Settings > Advanced Audit Policy Configuration'},
 apply:{title:"Tətbiq, yoxlama və rollback",body:"Test klientdə gpupdate icra et, gpresult və GroupPolicy Operational log ilə nəticəni təsdiqlə. Problem yaranarsa GPO linkini test OU-dan unlink et və ya əvvəlki backup-a qayıt; Default Domain Policy-ni təsadüfi dəyişmə.",cmd:'gpupdate /force\ngpresult /scope computer /r\ngpresult /scope user /r\ngpresult /h "$env:USERPROFILE\\Desktop\\gpresult.html"\nGet-WinEvent -LogName "Microsoft-Windows-GroupPolicy/Operational" -MaxEvents 50\n# GPMC-də test GPO linkini unlink et; lazım olduqda GPO backup-dan restore et.'}
 };
 const s=$("gpoClientControlStage"),g=$("gpoClientControlGuide"),c=$("gpoClientControlCommands");if(!s||!g||!c)return;
 function render(){const x=stages[s.value];g.innerHTML="<strong>"+x.title+"</strong><p>"+x.body+"</p>";c.textContent=x.cmd;}
 s.addEventListener("change",render);render();
 $("copyGpoClientControlCommands")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(c.textContent);$("gpoClientControlCopyStatus").textContent="Əmrlər kopyalandı.";}catch(e){$("gpoClientControlCopyStatus").textContent="Kopyalama mümkün olmadı; mətni əl ilə seç."; }});
 $("checkGpoClientControlAnswer")?.addEventListener("click",()=>{$("gpoClientControlFeedback").textContent=$("gpoClientControlAnswer").value==="scope"?"Düzgün! Əvvəl GPO linki, OU, security filtering, inheritance və gpresult nəticəsini yoxla.":"Bu, ilkin diaqnostika deyil. GPO scope və tətbiq nəticəsini yoxlamadan bütün siyasətləri söndürmə və OS-i yenidən quraşdırma.";});
})();

/* PowerShell and Active Directory automation learning lab */
(function(){
 const $=id=>document.getElementById(id);
 const samples={
 csv:{title:"CSV import və data validation",body:"CSV-ni import et, məcburi sütunları, boş dəyərləri və təkrar SamAccountName-ləri yoxla. Heç bir AD dəyişiklik etməzdən əvvəl input-u təmizlə.",code:`$users = Import-Csv users.csv
$required = "GivenName","Surname","SamAccountName","Department","OU"
$missing = $required | Where-Object { $_ -notin $users[0].PSObject.Properties.Name }
if ($missing) { throw "Missing columns: $($missing -join ', ')" }
$users | Where-Object {
  [string]::IsNullOrWhiteSpace($_.SamAccountName) -or
  [string]::IsNullOrWhiteSpace($_.OU)
}
$users | Group-Object SamAccountName | Where-Object Count -gt 1`},
 users:{title:"AD istifadəçilərini təhlükəsiz planlaşdır",body:"ActiveDirectory modulunu import et. Əvvəl OU-nun mövcudluğunu yoxla, hər hesabı -WhatIf ilə preview et. İlkin parol CSV-dən götürülmür.",code:`Import-Module ActiveDirectory
$users = Import-Csv users.csv
foreach ($u in $users) {
  if ([string]::IsNullOrWhiteSpace($u.SamAccountName)) { continue }
  $ou = Get-ADOrganizationalUnit -Identity $u.OU -ErrorAction Stop
  $existing = Get-ADUser -Filter "SamAccountName -eq '$($u.SamAccountName)'" -ErrorAction SilentlyContinue
  if ($existing) { Write-Warning "Exists: $($u.SamAccountName)"; continue }
  $name = "$($u.GivenName) $($u.Surname)"
  New-ADUser -Name $name -GivenName $u.GivenName -Surname $u.Surname -SamAccountName $u.SamAccountName -Department $u.Department -Path $ou.DistinguishedName -Enabled $false -WhatIf
}`},
 groups:{title:"Qrup üzvlüyünün yoxlanması və idarəsi",body:"Qrupun scope və məqsədini yoxla. Əvvəl üzvlüyü oxu, sonra yalnız səlahiyyətli test hesabı üçün -WhatIf preview et. Qrup əsaslı RBAC modelini seç.",code:`Get-ADGroup -Identity "GG-Helpdesk-Test" -Properties GroupScope,GroupCategory
Get-ADGroupMember -Identity "GG-Helpdesk-Test" | Select Name,SamAccountName,ObjectClass
# Yalnız test hesabı və təsdiqdən sonra:
Add-ADGroupMember -Identity "GG-Helpdesk-Test" -Members "test.user" -WhatIf
Get-ADPrincipalGroupMembership "test.user" | Select Name`},
 inventory:{title:"AD istifadəçi inventarı",body:"İstifadəçi adı, OU, enabled status, department və son logon göstəricilərini hesabat üçün çıxar. LastLogonTimestamp replikasiya gecikməsi olan təxmini göstəricidir.",code:`Get-ADUser -Filter * -Properties Department,Enabled,LastLogonDate,PasswordLastSet |
 Select Name,SamAccountName,Department,Enabled,LastLogonDate,PasswordLastSet,DistinguishedName |
 Sort-Object Department,Name |
 Format-Table -AutoSize`},
 disabled:{title:"Deaktiv hesabların auditi",body:"Deaktiv hesabları əvvəlcə yalnız hesabat şəklində çıxar. Hesabın deaktiv edilməsinin səbəbini təsdiqləmədən silmə və ya yenidən aktiv etmə.",code:`$disabled = Search-ADAccount -AccountDisabled -UsersOnly -SearchBase "OU=Test,DC=techcompany,DC=local"
$disabled | Get-ADUser -Properties Department,WhenChanged |
 Select Name,SamAccountName,Department,WhenChanged,DistinguishedName
$disabled | Select Name,SamAccountName,DistinguishedName | Export-Csv disabled-users.csv -NoTypeInformation -Encoding UTF8`},
 report:{title:"CSV hesabatı və əməliyyat logu",body:"Hesabatda yalnız iş üçün zəruri sahələri saxla. Faylı uyğun icazəli qovluqda saxla və parol/token kimi sirrləri log-a yazma.",code:`$path = "ad-user-audit.csv"
$log = "automation.log"
try {
  Get-ADUser -Filter * -Properties Department,Enabled,LastLogonDate |
   Select Name,SamAccountName,Department,Enabled,LastLogonDate |
   Export-Csv $path -NoTypeInformation -Encoding UTF8
  "[$(Get-Date -Format o)] Audit exported: $path" | Add-Content $log
} catch {
  "[$(Get-Date -Format o)] ERROR: $($_.Exception.Message)" | Add-Content $log
  throw
}`},
 errors:{title:"Error handling və təhlükəsizlik",body:"Stop action, try/catch/finally və transcript istifadə et. Execution policy-ni bypass etmə; skriptin mənbəyini, imzasını və icra hüququnu yoxla. JEA və delegated permissions ilə hüquqları məhdudlaşdır.",code:`$ErrorActionPreference = "Stop"
try {
  Start-Transcript -Path "ad-automation-transcript.txt" -Append
  Import-Module ActiveDirectory
  Get-ADDomain | Select DNSRoot,DomainMode,InfrastructureMaster
} catch {
  Write-Error "Automation failed: $($_.Exception.Message)"
} finally {
  try { Stop-Transcript } catch {}
}`}
 };
 const s=$("powershellAutomationStage"),g=$("powershellAutomationGuide"),c=$("powershellAutomationCode");if(!s||!g||!c)return;
 function render(){const x=samples[s.value];g.innerHTML="<strong>"+x.title+"</strong><p>"+x.body+"</p>";c.textContent=x.code;}
 s.addEventListener("change",render);render();
 $("copyPowerShellAutomationCode")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(c.textContent);$("powershellAutomationCopyStatus").textContent="Kod kopyalandı. İcra etməzdən əvvəl dəyişənləri və OU path-i yoxla.";}catch(e){$("powershellAutomationCopyStatus").textContent="Kopyalama mümkün olmadı; kodu əl ilə seç."; }});
 $("checkPowerShellAutomationAnswer")?.addEventListener("click",()=>{$("powershellAutomationFeedback").textContent=$("powershellAutomationAnswer").value==="validate"?"Düzgün! Əvvəl CSV və AD obyektlərini yoxla, sonra -WhatIf preview və təsdiqlənmiş test OU istifadə et.":"Bu təhlükəli yanaşmadır. Əvvəl validation, duplicate check və -WhatIf preview apar; parolları CSV-də saxlama.";});
})();

/* Windows telemetry, Sysmon, WEF and SIEM learning lab */
(function(){
 const $=id=>document.getElementById(id);
 const samples={
 baseline:{title:"Başlanğıc inventar və audit siyasəti",body:"Əvvəl host, Windows versiyası, vaxt sinxronizasiyası və mövcud audit siyasətini inventarlaşdır. Audit dəyişiklikləri Event ID-lərin yaranmasına və log həcminə təsir edir.",code:`hostname
Get-ComputerInfo | Select WindowsProductName,WindowsVersion,OsBuildNumber
w32tm /query /status
auditpol /get /category:*
wevtutil gl Security
Get-WinEvent -ListLog Security | Select LogName,RecordCount,MaximumSizeInBytes`},
 sysmon:{title:"Sysmon quraşdırılması və yoxlanması",body:"Sysmon Microsoft Sysinternals alətidir. Rəsmi mənbədən endir, konfiqurasiyanı əvvəlcə oxu və pilot endpoint-də tətbiq et. Event həcmini və false positive-ləri ölç.",code:`# Quraşdırma nümunəsi: rəsmi Sysinternals paketi və yoxlanmış config istifadə et
sysmon64.exe -accepteula -i sysmonconfig.xml
# Mövcud konfiqurasiyanı yenilə
sysmon64.exe -c sysmonconfig.xml
# Sysmon logunu yoxla
Get-WinEvent -LogName "Microsoft-Windows-Sysmon/Operational" -MaxEvents 20 |
 Select TimeCreated,Id,ProviderName,Message`},
 wef:{title:"Windows Event Forwarding",body:"WEF source-initiated və collector-initiated subscription dəstəkləyir. Pilotda bir Windows client və ayrıca collector istifadə et. WinRM və firewall dəyişikliklərini change control ilə et.",code:`# Collector server-də (administrator səlahiyyəti və change approval ilə)
wecutil qc
# Subscription-ları siyahıla
wecutil es
# Client-də WinRM vəziyyətini yoxla
winrm enumerate winrm/config/listener
Get-Service WinRM
# Client-də Event Forwarding Runtime logu
Get-WinEvent -LogName "Microsoft-Windows-Eventlog-ForwardingPlugin/Operational" -MaxEvents 20 |
 Select TimeCreated,Id,LevelDisplayName,Message`},
 collector:{title:"Collector və subscription yoxlaması",body:"Collector-da Forwarded Events logunu, subscription runtime statusunu və source kompüterin son əlaqəsini yoxla. Event gəlmirsə DNS, WinRM, GPO, firewall və subscription scope-u ardıcıllıqla yoxla.",code:`# Collector-da qəbul edilən hadisələr
Get-WinEvent -LogName ForwardedEvents -MaxEvents 30 |
 Select TimeCreated,MachineName,Id,ProviderName
# Subscription status
wecutil gs "Security-Events-Pilot"
wecutil gr "Security-Events-Pilot"
# Client-dən collector DNS və portunu yoxla
Resolve-DnsName "WEF-COLLECTOR.techcompany.local"
Test-NetConnection "WEF-COLLECTOR.techcompany.local" -Port 5985`},
 siem:{title:"SIEM agent / log source inteqrasiyası",body:"SIEM məhsuluna uyğun rəsmi agent və deployment guide seç. Agent service, input/channel, TLS, certificate trust, parsing, hostname və time field-ləri yoxlanmalıdır. Məhsuldan asılı olaraq WEF və ya birbaşa agent seçilə bilər.",code:`# Ümumi Windows service inventarı — agent adını öz məhsuluna uyğunlaşdır
Get-Service | Where-Object {
  $_.Name -match "splunk|wazuh|elastic|nxlog"
} | Select Name,DisplayName,Status,StartType
# Collector loglarının vəziyyətini yoxla
Get-WinEvent -LogName ForwardedEvents -MaxEvents 10 |
 Select TimeCreated,MachineName,Id
# SIEM tərəfdə yoxlanmalı sahələr:
# timestamp, hostname, channel, provider, event_id, user, source_ip`},
 hunt:{title:"İlkin hunt və korrelyasiya",body:"4625 hadisələrini 4624 ilə əlaqələndirərkən hesab, host, mənbə IP, Logon Type və zaman pəncərəsini nəzərə al. Təkcə say həddi hücumun sübutu deyil; normal autentifikasiya xətaları da ola bilər.",code:`$since = (Get-Date).AddHours(-2)
Get-WinEvent -FilterHashtable @{LogName="Security"; Id=4625,4624; StartTime=$since} |
 Select TimeCreated,Id,MachineName,Message |
 Sort-Object TimeCreated
# Sysmon process creation (Event ID 1)
Get-WinEvent -FilterHashtable @{LogName="Microsoft-Windows-Sysmon/Operational"; Id=1; StartTime=$since} |
 Select TimeCreated,Id,Message`},
 verify:{title:"Sübut, monitorinq və rollback",body:"Pilot nəticələrini ölç: event coverage, gecikmə, itən event, CPU/disk yükü, false positive və retention. Rollback planında agent removal, subscription disable və əvvəlki audit konfiqurasiyasına qayıdış addımları olmalıdır.",code:`# Log ölçüsü və son hadisələrin yoxlanması
Get-WinEvent -ListLog Security,"ForwardedEvents","Microsoft-Windows-Sysmon/Operational" |
 Select LogName,RecordCount,MaximumSizeInBytes,IsEnabled
# Son 20 hadisənin vaxtı və mənbəyi
Get-WinEvent -LogName ForwardedEvents -MaxEvents 20 |
 Select TimeCreated,MachineName,Id,ProviderName
# Subscription siyahısı
wecutil es`}
 };
 const s=$("siemWindowsTelemetryStage"),g=$("siemWindowsTelemetryGuide"),c=$("siemWindowsTelemetryCode");if(!s||!g||!c)return;
 function render(){const x=samples[s.value];g.innerHTML="<strong>"+x.title+"</strong><p>"+x.body+"</p>";c.textContent=x.code;}
 s.addEventListener("change",render);render();
 $("copySiemWindowsTelemetryCode")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(c.textContent);$("siemWindowsTelemetryCopyStatus").textContent="Əmrlər kopyalandı. Pilot mühit və səlahiyyətləri yoxla.";}catch(e){$("siemWindowsTelemetryCopyStatus").textContent="Kopyalama mümkün olmadı; mətni əl ilə seç."; }});
 $("checkSiemWindowsTelemetryAnswer")?.addEventListener("click",()=>{$("siemWindowsTelemetryFeedback").textContent=$("siemWindowsTelemetryAnswer").value==="context"?"Düzgün yanaşmadır. Hadisələri kontekstlə əlaqələndir, əlavə telemetriya ilə təsdiqlə və sübutları qeyd et.":"Tək 4624 hadisəsi nə hücumu təsdiqləyir, nə də bütün siqnalları bağlamağa əsas verir. Kontekst və əlavə sübut topla.";});
})();

/* Wazuh SIEM practical lab */
(function(){
 const $=id=>document.getElementById(id);
 const samples={
 console:{title:"Console və manager hazırlığı",body:"Wazuh Console-da sınaq tenantini aç, manager/indexer/dashboard versiyasını qeyd et. Saat qurşağı, vaxt sinxronizasiyası, agent enrollment və istifadəçi rollarını yoxla. Sınaq müddəti və billing şərtlərini oxu.",code:`# Dashboard-da yoxla:
# 1) Agents management > Summary
# 2) Manager / cluster health
# 3) Agent enrollment wizard
# 4) Wazuh version and trial details
# Qeyd: token, admin password və API secret paylaşma.`},
 windows:{title:"Windows agent enrollment",body:"Dashboard-da Deploy new agent / Add agent wizard aç, Windows versiyasını və arxitekturasını seç. Server address və tokeni həmin wizard-dən götür; agent MSI quraşdırma əmrini oradan kopyala.",code:`# Administrator PowerShell — dashboard-un yaratdığı
# versiyaya uyğun quraşdırma əmrini istifadə et.
Get-Service -Name WazuhSvc -ErrorAction SilentlyContinue
Get-Service -Name WazuhSvc | Select Name,Status,StartType
Get-Content "C:\\Program Files (x86)\\ossec-agent\\ossec.log" -Tail 40
# Tokeni command history və screenshot-da saxlama.`},
 linux:{title:"Linux agent enrollment",body:"Dashboard wizard-də Linux distribution və paket menecerini seç. Verilən repository, paket və enrollment addımlarını eyni versiyaya uyğun icra et. Agent statusunu manager dashboard-da Active kimi təsdiqlə.",code:`sudo systemctl status wazuh-agent
sudo systemctl enable wazuh-agent
sudo systemctl restart wazuh-agent
sudo tail -n 50 /var/ossec/logs/ossec.log
# Tokeni shell history-də açıq saxlamamağa çalış.`},
 fim:{title:"File Integrity Monitoring (FIM)",body:"Yalnız test qovluğunu monitor et. Windows agent ossec.conf faylında syscheck bölməsinə test qovluğunu əlavə et, sonra agenti yenidən başladaraq dashboard-da FIM event-lərini yoxla.",code:`<!-- Windows agent ossec.conf daxilində syscheck bölməsinə -->
<syscheck>
  <disabled>no</disabled>
  <frequency>300</frequency>
  <directories check_all="yes" realtime="yes">C:\\Lab\\Wazuh-FIM</directories>
</syscheck>
<!-- Dəyişiklikdən sonra agent service restart:
Restart-Service WazuhSvc
-->
# Test: C:\\Lab\\Wazuh-FIM daxilində sintetik test.txt faylı yarat və dəyiş.`},
 sca:{title:"Security Configuration Assessment (SCA)",body:"SCA policy-ləri endpoint konfiqurasiyasını yoxlayır. Dashboard-da policy adı, passed/failed checks, severity və remediation guidance sahələrini nəzərdən keçir. Hər tövsiyəni kor-koranə tətbiq etmə.",code:`Get-Service WazuhSvc
Get-Content "C:\\Program Files (x86)\\ossec-agent\\ossec.log" -Tail 60
# Dashboard:
# Security configuration assessment > Endpoint > Policy
# Passed / Failed / Not applicable nəticələrini müqayisə et.
# Remediation-dan əvvəl backup və change approval al.`},
 vuln:{title:"Vulnerability Detection",body:"Wazuh inventory məlumatlarından paket və OS versiyalarını qiymətləndirə bilər. CVE nəticələrində CVSS, package version, fixed version və endpoint kontekstini yoxla. Köhnə proqram versiyası təkbaşına istismar sübutu deyil.",code:`Get-ComputerInfo | Select WindowsProductName,WindowsVersion,OsBuildNumber
Get-Package | Select Name,Version,ProviderName
# Linux endpoint-də:
cat /etc/os-release
dpkg-query -W | head -n 30
# Dashboard: Vulnerability Detection > Inventory / Events`},
 alerts:{title:"Alert və rule araşdırması",body:"Alert-də rule.id, rule.level, description, agent.name, location, timestamp və full_log sahələrini araşdır. Rule level təkbaşına risk dərəcəsi deyil; asset criticality və əlavə telemetriya ilə qiymətləndir.",code:`# Wazuh manager-də server shell access tələb olunur:
sudo tail -n 50 /var/ossec/logs/alerts/alerts.json
# Dashboard Discover / Threat Hunting-də:
# agent.name, rule.id, rule.level, timestamp, location
# Axtarış filterlərini sınaq tenantinin məlumatına uyğunlaşdır.`},
 troubleshoot:{title:"Troubleshooting və agent lifecycle",body:"Agent disconnected görünürsə, əvvəl service, manager address, DNS, vaxt, versiya uyğunluğu və şəbəkə portunu yoxla. 5.x və 4.x portlarını qarışdırma.",code:`# Windows:
Get-Service WazuhSvc
Test-NetConnection <MANAGER_ADDRESS> -Port 1517
Get-Content "C:\\Program Files (x86)\\ossec-agent\\ossec.log" -Tail 80
# Linux:
sudo systemctl status wazuh-agent
sudo journalctl -u wazuh-agent -n 80 --no-pager
nc -vz <MANAGER_ADDRESS> 1517
# 4.x mühitində portlar fərqli ola bilər; manager versiyasını təsdiqlə.`}
 };
 const s=$("wazuhSiemStage"),g=$("wazuhSiemGuide"),c=$("wazuhSiemCode");if(!s||!g||!c)return;
 function render(){const x=samples[s.value];g.innerHTML="<strong>"+x.title+"</strong><p>"+x.body+"</p>";c.textContent=x.code;}
 s.addEventListener("change",render);render();
 $("copyWazuhSiemCode")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(c.textContent);$("wazuhSiemCopyStatus").textContent="Mətn kopyalandı. Token və ünvanları təhlükəsiz saxla.";}catch(e){$("wazuhSiemCopyStatus").textContent="Kopyalama alınmadı; mətni əl ilə seç."; }});
 $("checkWazuhSiemAnswer")?.addEventListener("click",()=>{$("wazuhSiemFeedback").textContent=$("wazuhSiemAnswer").value==="investigate"?"Düzgün! Rule ID, agent, fayl yolu, vaxt və dəyişiklik kontekstini yoxla; dəyişiklik sahibindən təsdiq al.":"Bu qərar tələskəndir. Əvvəl alert-i və dəyişiklik kontekstini araşdır, sonra təsdiqlənmiş müdafiə addımını seç.";});
})();

/* Interactive DHCP DORA and DNS query simulators */
(function(){
 const $=id=>document.getElementById(id);
 const dhcpSteps=[
  {name:"DISCOVER",detail:"Klient DHCP server tapmaq üçün şəbəkəyə DHCPDISCOVER broadcast mesajı göndərir. Hələ IP icarəsi yoxdur."},
  {name:"OFFER",detail:"DHCP server boş ünvan hovuzundan 192.168.56.101 ünvanını və subnet, gateway, DNS kimi parametrləri təklif edir."},
  {name:"REQUEST",detail:"Klient seçdiyi təklifi DHCPREQUEST mesajı ilə bildirir. Digər DHCP serverlərə başqa təklifin qəbul edilmədiyi məlum olur."},
  {name:"ACKNOWLEDGE",detail:"Server DHCPACK ilə icarəni təsdiqləyir. Klient 192.168.56.101 ünvanını və təqdim olunan şəbəkə parametrlərini istifadə edə bilər."}
 ];
 const dhcpStart=$("startDhcpSimulation"),dhcpNext=$("nextDhcpStep"),dhcpReset=$("resetDhcpSimulation");
 const dhcpStatus=$("dhcpSimulationStatus"),dhcpDetail=$("dhcpSimulationDetail"),lease=$("dhcpLeaseResult");
 if(dhcpStart&&dhcpNext&&dhcpReset&&dhcpStatus&&dhcpDetail&&lease){
  let step=-1;
  const cards=[...document.querySelectorAll("[data-dhcp-step]")];
  function paint(){
   cards.forEach((card,i)=>{card.style.borderColor=i===step?"#0284c7":"";card.style.background=i===step?"#e0f2fe":"";card.style.opacity=i<=step?"1":".58";});
   if(step<0){dhcpStatus.textContent="Hazırdır. Prosesi başlat və DORA mərhələlərini izlə.";dhcpDetail.textContent="Mərhələnin izahı burada görünəcək.";lease.hidden=true;dhcpNext.disabled=true;dhcpStart.disabled=false;return;}
   dhcpStatus.textContent="DHCP mərhələsi "+(step+1)+"/4: "+dhcpSteps[step].name;
   dhcpDetail.textContent=dhcpSteps[step].detail;
   dhcpNext.disabled=step===3;dhcpStart.disabled=step<3;
   lease.hidden=step!==3;
   if(step===3)dhcpStatus.textContent="DHCP prosesi uğurla tamamlandı — klient IP icarəsi aldı.";
  }
  dhcpStart.addEventListener("click",()=>{step=0;paint();});
  dhcpNext.addEventListener("click",()=>{if(step>=0&&step<3){step++;paint();}});
  dhcpReset.addEventListener("click",()=>{step=-1;paint();});
  paint();
 }
 const queryButton=$("runDnsQuery"),clearButton=$("clearDnsQuery"),nameInput=$("dnsQueryName"),typeSelect=$("dnsQueryType"),queryStatus=$("dnsQueryStatus"),queryResult=$("dnsQueryResult"),queryExplanation=$("dnsQueryExplanation");
 if(queryButton&&clearButton&&nameInput&&typeSelect&&queryStatus&&queryResult&&queryExplanation){
  const records={
   "dc01.techcompany.local":{A:["192.168.56.10"],PTR:["dc01.techcompany.local"],AAAA:[],CNAME:[],MX:[],NS:["dc01.techcompany.local"],TXT:[],SRV:[]},
   "techcompany.local":{A:["192.168.56.10"],AAAA:[],CNAME:[],MX:[],NS:["dc01.techcompany.local"],TXT:[],SRV:[]},
   "www.example.com":{A:["93.184.216.34"],AAAA:["2606:2800:220:1:248:1893:25c8:1946"],CNAME:[],MX:[],NS:[],TXT:[],SRV:[]},
   "example.com":{A:["93.184.216.34"],AAAA:["2606:2800:220:1:248:1893:25c8:1946"],CNAME:[],MX:["0 ."],NS:["a.iana-servers.net","b.iana-servers.net"],TXT:["v=spf1 -all"],SRV:[]},
   "_ldap._tcp.dc._msdcs.techcompany.local":{A:[],AAAA:[],CNAME:[],MX:[],NS:[],TXT:[],SRV:["0 100 389 dc01.techcompany.local."]}
  };
  const explanations={A:"A rekordu host adını IPv4 ünvanına uyğunlaşdırır.",AAAA:"AAAA rekordu host adını IPv6 ünvanına uyğunlaşdırır.",CNAME:"CNAME başqa canonical host adına alias yaradır.",MX:"MX rekordu domenin poçt serverini və prioritetini göstərir.",PTR:"PTR reverse DNS sorğusunda IP ünvanını host adına uyğunlaşdırır.",SRV:"SRV rekordu xidmətin host, port, prioritet və çəkisini göstərir.",NS:"NS rekordu DNS zonasının səlahiyyətli ad serverlərini göstərir.",TXT:"TXT rekordu DNS zonasında mətn məlumatı saxlayır."};
  function runQuery(){
   const name=nameInput.value.trim().toLowerCase().replace(/\.$/,""),type=typeSelect.value;
   if(!name){queryStatus.textContent="Xəta: əvvəlcə domen və ya host adı daxil et.";queryResult.textContent="Sorğu göndərilmədi.";return;}
   const row=records[name],answers=row?.[type]||[];
   queryExplanation.textContent=explanations[type];
   if(answers.length){
    queryStatus.textContent="NOERROR — simulyasiya olunmuş cavab tapıldı.";
    queryResult.textContent=";; QUERY: "+name+"  TYPE: "+type+"\n;; STATUS: NOERROR\n;; ANSWER SECTION:\n"+answers.map(v=>name+"\t300\tIN\t"+type+"\t"+v).join("\n")+"\n\n;; Qeyd: Bu, tədris məqsədli sintetik DNS cavabıdır; canlı DNS sorğusu deyil.";
   }else{
    queryStatus.textContent="NXDOMAIN / NO DATA — bu nümunə zonada uyğun "+type+" qeydi tapılmadı.";
    queryResult.textContent=";; QUERY: "+name+"  TYPE: "+type+"\n;; STATUS: "+(row?"NOERROR (ANSWER: 0)":"NXDOMAIN")+"\n;; ANSWER: 0\n\nNəticə: nümunə bazasında uyğun rekord yoxdur. Rekord tipini və host adını yoxla.";
   }
  }
  queryButton.addEventListener("click",runQuery);
  nameInput.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();runQuery();}});
  typeSelect.addEventListener("change",()=>{queryExplanation.textContent=explanations[typeSelect.value];});
  clearButton.addEventListener("click",()=>{nameInput.value="";queryStatus.textContent="Sorğu təmizləndi. Yeni domen adı daxil et.";queryResult.textContent="DNS cavabı burada görünəcək...";nameInput.focus();});
 }
})();
