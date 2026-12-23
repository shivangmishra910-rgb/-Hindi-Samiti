var $=function(i){return document.getElementById(i)};
/* शब्द */
var W=[["ध्वंस","तोड़-फोड़, नाश","Demolition, destruction, ruin"],["जिजीविषा","जीने की प्रबल इच्छा","The strong desire to live and survive"],["सौहार्द","आपसी प्रेम और सद्भाव","Goodwill, harmony"],["संवेदना","दूसरों का दुःख-सुख महसूस करना","Empathy, sensitivity"],["उन्मेष","नई चेतना का जागना","Awakening, blossoming"]];
var d=W[Math.floor(Date.now()/864e5)%W.length];
$('w').textContent=d[0];$('m1').textContent=d[1];$('m2').textContent=d[2];
/* हीरो की किताबें */
var h='';for(var i=0;i<42;i++){var r=(Math.random()*8-4).toFixed(1),sc=(.9+Math.random()*.15).toFixed(2),c=Math.round(Math.random()*18);h+='<i style="transform:rotate('+r+'deg) scale('+sc+');filter:brightness('+(.88+c/100)+') sepia('+c+'%)"></i>'}
$('tl').innerHTML=h;
/* लोगो की सभी कॉपी */
document.querySelectorAll('img.lg').forEach(function(i){i.src=$('lg0').src});
/* रचनाएँ */
var WK=[["कविता","रचना का शीर्षक १","रचनाकार के नाम के साथ यहाँ रचना का संक्षिप्त अंश आएगा, जो पाठक को पूरी रचना पढ़ने के लिए प्रेरित करे।","रचनाकार का नाम","2026-12-04",2],["पुस्तक समीक्षा","रचना का शीर्षक २","यहाँ पुस्तक समीक्षा का संक्षिप्त अंश आएगा, जिसमें पुस्तक और उसके विषय की झलक हो।","रचनाकार का नाम","2026-11-03",5],["कहानी","रचना का शीर्षक ३","यहाँ कहानी का शुरुआती अंश आएगा, जो पाठक की जिज्ञासा जगाए।","रचनाकार का नाम","2026-09-11",6],["ग़ज़ल","रचना का शीर्षक ४","यहाँ ग़ज़ल के चुने हुए शेर या उसका संक्षिप्त अंश आएगा।","रचनाकार का नाम","2026-06-04",1],["कविता","रचना का शीर्षक ५","यहाँ कविता की कुछ पंक्तियाँ या उसका संक्षिप्त परिचय आएगा।","रचनाकार का नाम","2026-04-04",2],["कहानी","रचना का शीर्षक ६","यहाँ कहानी का शुरुआती अंश आएगा, जो पाठक की जिज्ञासा जगाए।","रचनाकार का नाम","2026-03-10",8]];
var CV=[["#1f7a9e","#0e3b57"],["#c0392b","#6b1d2a"],["#d98b12","#8a4b08"],["#5b4b8a","#2c2650"],["#2f7d5b","#144a36"],["#a0522d","#4e2a14"]];
var PO={"पद्य":["कविता","ग़ज़ल"],"गद्य":["कहानी","पुस्तक समीक्षा"]};
var fl="all",so="d",shown=3,MN=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function rw(){var L=WK.map(function(x,i){return x.concat(i)}).filter(function(x){return fl=="all"||x[0]==fl||(PO[fl]&&PO[fl].indexOf(x[0])>-1)});
L.sort(function(a,b){return so=="d"?(a[4]<b[4]?1:-1):a[1].localeCompare(b[1],"hi")});
$('wg').innerHTML=L.slice(0,shown).map(function(x){var p=x[4].split("-"),g=CV[x[6]%6];return '<div class="wc"><div class="cv" style="background:linear-gradient(135deg,'+g[0]+','+g[1]+')">'+x[0].charAt(0)+'</div><div class="wb"><div class="mt"><span class="tp">'+x[0]+'</span><span class="en">'+x[5]+' min read</span></div><h3>'+x[1]+'</h3><p>'+x[2]+'</p><div class="au"><b>'+x[3].charAt(0)+'</b><div>'+x[3]+'<span>'+MN[+p[1]-1]+' '+(+p[2])+', '+p[0]+'</span></div></div></div></div>'}).join("")||'<p style="color:var(--muted)">इस श्रेणी में अभी कोई रचना नहीं है।</p>';
$('mr').style.display=L.length>shown?"":"none"}
document.querySelectorAll("#fb .ch").forEach(function(b){b.onclick=function(){fl=b.dataset.f;shown=3;document.querySelectorAll("#fb .ch").forEach(function(c){c.classList.toggle("on",c===b)});rw()}});
document.querySelectorAll(".sb button").forEach(function(b){b.onclick=function(){so=b.dataset.s;document.querySelectorAll(".sb button").forEach(function(c){c.classList.toggle("on",c===b)});rw()}});
$('mr').onclick=function(){shown+=3;rw()};rw();
document.querySelectorAll('.dd div a[data-f]').forEach(function(a){a.addEventListener('click',function(){fl=a.dataset.f;shown=3;document.querySelectorAll('#fb .ch').forEach(function(c){c.classList.toggle('on',c.dataset.f===fl)});rw()})});
/* पुराने कार्यक्रम: फोटो जोड़ने के लिए चौथे स्थान पर फोटो के link की सूची दें */
var EV=[["19 अगस्त 2026","तुलसी महोत्सव’26",3,["assets/images/tulsi-mahotsav-1.jpg","assets/images/tulsi-mahotsav-2.jpg","assets/images/tulsi-mahotsav-3.jpg"]]];
var GR=[["#2b4a6b","#142437"],["#6b2b3a","#2c1119"],["#3f5c3a","#1a2a18"],["#6b5a2b","#2c2410"]];
function ph(n,k){var e=EV[n],u=e[3]&&e[3][k],g=GR[(n+k)%4];return u?'<img src="'+u+'" alt="'+e[1]+' – फोटो '+(k+1)+'">':'<div style="width:100%;height:100%;display:grid;place-items:center;background:linear-gradient(135deg,'+g[0]+','+g[1]+')">फोटो '+(k+1)+'</div>'}
$('er').innerHTML=EV.map(function(e,n){var t='';if(e[2]>1)for(var k=0;k<e[2];k++)t+='<button class="th'+(k?'':' on')+'" data-n="'+n+'" data-k="'+k+'">'+ph(n,k)+'</button>';
return '<div class="er"><div><small class="dv">'+e[0]+'</small><h3 class="dv">'+e[1]+'</h3><em class="en">'+e[2]+' PHOTO'+(e[2]>1?'S':'')+'</em></div><div><div class="mp" id="mp'+n+'">'+ph(n,0)+'</div><div class="ths">'+t+'</div></div></div>'}).join('');
document.querySelectorAll('.th').forEach(function(b){b.onclick=function(){var n=+b.dataset.n,k=+b.dataset.k;$('mp'+n).innerHTML=ph(n,k);b.parentNode.querySelectorAll('.th').forEach(function(x){x.classList.toggle('on',x===b)})}});
/* हमारा परिवार: ["नाम","पद","फोटो-link (वैकल्पिक)"] */
var TM=[["Faculty Coordinator",[["नाम जल्द जोड़ा जाएगा","Faculty Coordinator"]]],["Coordinators",[["सदस्य का नाम","Coordinator"],["सदस्य का नाम","Coordinator"],["सदस्य का नाम","Coordinator"],["सदस्य का नाम","Coordinator"]]],["Core Team",[["सदस्य का नाम","Member"],["सदस्य का नाम","Member"],["सदस्य का नाम","Member"],["सदस्य का नाम","Member"]]]];
var SIL='<svg viewBox="0 0 100 100"><circle cx="50" cy="36" r="17"/><path d="M14 100C14 70 30 58 50 58S86 70 86 100Z"/></svg>';
$('tm').innerHTML=TM.map(function(g){return '<div class="gt"><span class="en">'+g[0]+'</span></div><div class="tg4">'+g[1].map(function(m){return '<div class="pc2"><div class="av">'+(m[2]?'<img src="'+m[2]+'" alt="">':SIL)+'</div><h4 class="dv">'+m[0]+'</h4><p class="en">'+m[1]+'</p><button class="vc en">View Contact »</button><div class="cti" hidden>संपर्क जानकारी जल्द जोड़ी जाएगी।<br><a href="https://www.instagram.com/hindisamiti.mits" target="_blank" rel="noopener" style="text-decoration:underline">Instagram पर संदेश भेजें</a></div></div>'}).join('')+'</div>'}).join('');
document.querySelectorAll('.vc').forEach(function(b){b.onclick=function(){var c=b.nextElementSibling;c.hidden=!c.hidden}});
/* पेज बदलना */
function show(h){var pg=h==='events'?'evp':h==='aboutus'?'abp':'home';['home','evp','abp'].forEach(function(i){$(i).hidden=i!==pg});
var cur=pg==='evp'?'#events':pg==='abp'?'#aboutus':'#home';
document.querySelectorAll('nav>a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')===cur)});
if(pg!=='home'||!h||h==='home')window.scrollTo(0,0);else{var x=$(h);if(x)x.scrollIntoView()}}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;var h=a.getAttribute('href').slice(1);if(!h)return;e.preventDefault();$('nv').classList.remove('open');try{location.hash=h}catch(x){}show(h)});
window.addEventListener('hashchange',function(){show(location.hash.slice(1))});
show(location.hash.slice(1));
var CI=0,CP=false,cs=document.querySelectorAll('.car>.s'),cd=document.querySelectorAll('#dots button');
function go(n){CI=(n+cs.length)%cs.length;cs.forEach(function(x,i){x.classList.toggle('on',i===CI)});cd.forEach(function(x,i){x.classList.toggle('on',i===CI)})}
cd.forEach(function(b,i){b.onclick=function(){go(i)}});
$('car').onmouseenter=function(){CP=true};$('car').onmouseleave=function(){CP=false};
setInterval(function(){if(!CP&&!$('evp').hidden)go(CI+1)},5000);
/* मेन्यू और थीम */
$('mb').onclick=function(){$('nv').classList.toggle('open')};
var R=document.documentElement,TH='dark';
try{TH=localStorage.getItem('th')||'dark'}catch(e){}
R.setAttribute('data-theme',TH);
$('tg').onclick=function(){TH=R.getAttribute('data-theme')==='dark'?'light':'dark';R.setAttribute('data-theme',TH);try{localStorage.setItem('th',TH)}catch(e){}};
