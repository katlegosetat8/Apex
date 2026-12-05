var S={heroH:"Connecting you to financial possibilities.",heroS:"Accessible, reliable financial solutions for individuals and businesses.",
servicesTitle:"Financial solutions designed around you",servicesText:"Personal financial assistance and business funding, with transparent processes and responsible practices.",
faq:[{q:"Will you approve me automatically?",a:"No. Every application is assessed for affordability, as the law requires."},{q:"What does it really cost?",a:"We explain the interest, fees and total repayment before you agree to anything."}],
phone:"27720970016",footer:"Apex Links Financial Loans. Family owned. All credit is subject to affordability assessment and approval. Borrow responsibly.",banner:{on:false,text:""},
docs:["South African ID","Proof of address (not older than 3 months)","Latest 3 months bank statements","Latest payslips"],
calc:{rate:24,min:500,max:30000,months:36,initFee:0,monthFee:0},ncr:"",
privacy:"Apex Links Financial Loans is the responsible party under POPIA. We collect your name, contact details and loan details to assess and manage your application and keep you updated on WhatsApp. We do not sell your information. You may ask to see, correct or delete it by messaging us on WhatsApp, and may complain to the Information Regulator at inforegulator.org.za."};
(function(){var ex=["png","jpg","jpeg","webp"],i=0,im=$("lg");im.onload=function(){im.hidden=false};im.onerror=function(){if(++i<ex.length)im.src="logo."+ex[i]};im.src="logo.png"})();
function render(){
$("bn").hidden=!S.banner.on;$("bn").textContent=S.banner.text||"";$("hH").textContent=S.heroH;$("hS").textContent=S.heroS;$("sT").textContent=S.servicesTitle;$("sX").textContent=S.servicesText;
$("wa").href=$("wa2").href="https://wa.me/"+S.phone;$("ft").textContent=S.footer;$("ncr").textContent=S.ncr?"NCR registration number: "+S.ncr:"";$("pvT").textContent=S.privacy;
$("steps").replaceChildren.apply($("steps"),STG.map(function(s,i){return el("div",{className:"on",style:"--i:"+i,textContent:s})}));
$("faqs").replaceChildren.apply($("faqs"),S.faq.map(function(f){return el("details",{},el("summary",{textContent:f.q}),el("p",{textContent:f.a}))}));
var sv=[];try{sv=JSON.parse(localStorage.getItem("apexDocs")||"{}")}catch(e){}
function prog(){var n=document.querySelectorAll("#checks input:checked").length;$("dp").textContent=n+" of "+S.docs.length+" ready";var o={};document.querySelectorAll("#checks input").forEach(function(c){o[c.dataset.k]=c.checked});try{localStorage.setItem("apexDocs",JSON.stringify(o))}catch(e){}}
$("checks").replaceChildren.apply($("checks"),S.docs.map(function(d){var c=el("input",{type:"checkbox",checked:!!sv[d],onchange:prog});c.dataset.k=d;return el("label",{className:"ck"},c,el("span",{textContent:d}))}));prog();
var c=S.calc,a=$("amt"),t=$("trm");a.min=c.min;a.max=c.max;a.step=100;a.value=Math.min(c.max,Math.max(c.min,5000));t.max=c.months;t.value=Math.min(6,c.months);calc()}
function calc(){var c=S.calc,a=+$("amt").value,n=+$("trm").value,r=c.rate/1200,p=r?a*r/(1-Math.pow(1+r,-n)):a/n,t=(p+ +c.monthFee)*n+ +c.initFee;
$("aV").textContent=R(a);$("tV").textContent=n+(n>1?" months":" month");$("pm").textContent=R(p+ +c.monthFee);$("tot").textContent=R(t);$("cost").textContent=R(t-a);
$("fn").textContent=c.rate+"% a year, initiation fee "+R(c.initFee)+", monthly fee "+R(c.monthFee)}
$("amt").oninput=$("trm").oninput=calc;
$("useCalc").onclick=function(){$("ra").value=$("amt").value;$("rm").value=$("trm").value;toast("Amount copied to your application");goApply()};
document.querySelectorAll("[data-priv]").forEach(function(a){a.onclick=function(e){e.preventDefault();$("pv").showModal()}});
$("cF").onsubmit=function(e){e.preventDefault();var n=$("cn").value.trim(),m=$("cm").value.trim(),t="Hi Apex Links, my name is "+n+". I am interested in: "+$("ci").value+". "+m;
var w=window.open("https://wa.me/"+S.phone+"?text="+encodeURIComponent(t),"_blank");
if(ok)db.collection("enquiries").add({name:n,interest:$("ci").value,message:m,status:"new",createdAt:TS()}).catch(function(){});toast("Opening WhatsApp...")};
var signup=false,un=null,justIn=false;
function toEmail(v){v=v.trim().toLowerCase();if(v.indexOf("@")>-1)return v;var d=v.replace(/\D/g,"");if(d[0]=="0")d="27"+d.slice(1);return d+"@apexlink.local"}
function phone(v){var d=v.replace(/\D/g,"");return d[0]=="0"?"27"+d.slice(1):d}
function setMode(m){signup=m;$("nmWrap").classList.toggle("hide",!m);$("goB").textContent=m?"Create account":"Log in";$("tL").classList.toggle("on",!m);$("tS").classList.toggle("on",m);$("aerr").textContent="";
$("amsg").textContent=m?"Create your account to apply and follow every stage. You will be logged in straight away.":"Log in to follow your application. Staff use the same login and go straight to the admin page.";$("pw").autocomplete=m?"new-password":"current-password"}
function openAuth(m){setMode(!!m);$("authD").showModal()}
function goApply(){if(auth&&auth.currentUser)$("account").scrollIntoView({behavior:"smooth"});else openAuth(true)}
$("si").onclick=function(){openAuth(false)};$("tL").onclick=function(){setMode(false)};$("tS").onclick=function(){setMode(true)};
$("xD").onclick=function(){$("authD").close()};$("authD").onclick=function(e){if(e.target===$("authD"))$("authD").close()};
document.querySelectorAll(".apply").forEach(function(b){b.onclick=function(){if(b.dataset.t)$("ty").value=b.dataset.t;goApply()}});setMode(false);
if(!ok){$("bk").classList.remove("hide");$("authF").classList.add("hide");$("tL").parentNode.classList.add("hide");render()}
else{db.doc("settings/site").get().then(function(d){if(d.exists)Object.assign(S,d.data())}).catch(function(){}).then(render);
function greet(u){return Promise.all([db.doc("users/"+u.uid).get().catch(function(){return null}),db.doc("admins/"+u.uid).get().catch(function(){return null})]).then(function(r){
var adm=r[1]&&r[1].exists;if(adm&&justIn){location.href="admin.html";return}
var n=((r[0]&&r[0].exists&&r[0].data().name)||u.email.split("@")[0]).split(" ")[0];n=n.charAt(0).toUpperCase()+n.slice(1);
$("hi").textContent="Welcome back, "+n;$("who").replaceChildren(el("span",{className:"av",textContent:n.charAt(0)}),el("b",{textContent:"Hi, "+n}),adm?el("a",{className:"b s",href:"admin.html",textContent:"Open admin"}):null,el("button",{className:"b o s",textContent:"Log out",onclick:function(){auth.signOut()}}));
if(justIn&&!adm){justIn=false;$("authD").close();$("authF").reset();toast("Welcome to Apex Links, "+n+"!");setTimeout(function(){$("account").scrollIntoView({behavior:"smooth"})},200)}})}
auth.onAuthStateChanged(function(u){$("account").classList.toggle("hide",!u);$("myNav").classList.toggle("hide",!u);if(un){un();un=null}
$("si").classList.toggle("hide",!!u);$("who").classList.toggle("hide",!u);$("hi").classList.toggle("hide",!u);if(!u)return;watch(u);greet(u)});
$("authF").onsubmit=function(e){e.preventDefault();justIn=true;$("aerr").textContent="";var em=toEmail($("lid").value),pw=$("pw").value,p;
if(signup){if(!$("c1").checked||!$("nm").value.trim()){$("aerr").textContent="Enter your name and tick the consent box.";justIn=false;return}
p=auth.createUserWithEmailAndPassword(em,pw).then(function(c){return db.collection("users").doc(c.user.uid).set({name:$("nm").value.trim(),phone:phone($("ph").value||$("lid").value),consentAt:TS()})}).then(function(){return greet(auth.currentUser)})}
else p=auth.signInWithEmailAndPassword(em,pw);
p.catch(function(x){justIn=false;$("aerr").textContent=x.code=="auth/email-already-in-use"?"That login already exists. Use the Log in tab.":x.code=="auth/invalid-credential"?"Wrong login or password. New here? Use the Create account tab.":x.code=="auth/weak-password"?"Password must be at least 6 characters.":"Something went wrong. Try again."})};
$("logout").onclick=function(){auth.signOut()};
$("appF").onsubmit=function(e){e.preventDefault();$("perr").textContent="";if(!$("c2").checked){$("perr").textContent="Tick the consent box to continue.";return}
var u=auth.currentUser;db.collection("users").doc(u.uid).get().then(function(d){var x=d.data()||{};return db.collection("applications").add({uid:u.uid,name:x.name||"",phone:x.phone||"",type:$("ty").value,amount:+$("ra").value,months:+$("rm").value,stage:0,declined:false,consent:true,createdAt:TS()})}).then(function(){$("appF").reset();toast("Application submitted")}).catch(function(){$("perr").textContent="Could not submit. Check the amount (R500+) and months (1-60)."})};
function watch(u){un=db.collection("applications").where("uid","==",u.uid).onSnapshot(function(s){var m=$("mine");m.replaceChildren();if(s.empty){m.textContent="No applications yet.";return}
s.docs.map(function(d){return d.data()}).sort(function(a,b){return(b.createdAt?b.createdAt.seconds:9e9)-(a.createdAt?a.createdAt.seconds:9e9)}).forEach(function(a){
var c=el("div",{className:"app",style:"cursor:default"},el("b",{textContent:a.type+": "+R(a.amount)+" over "+a.months+" months"}));
if(a.declined)c.append(el("p",{className:"err",textContent:"Not approved. Message us on WhatsApp to talk it through."}));
else{var t=el("div",{className:"trail"});STG.forEach(function(s,i){t.append(el("div",{className:i<=a.stage?"on":"",textContent:s}))});c.append(t)}
var q=a.quote;if(q&&q.amount)c.append(el("p",{className:"mu",textContent:"Your quote: "+R(q.amount)+" over "+q.months+" months at "+q.rate+"% a year, fees "+R(q.fees)+", instalment "+R(q.instalment)+"."}));
if(a.customerMsg)c.append(el("p",{textContent:"Message from Apex Links: "+a.customerMsg}));
if(a.docsReceived&&a.docsReceived.length)c.append(el("p",{className:"mu",textContent:"Received: "+a.docsReceived.join(", ")}));m.append(c)})})}}

var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll("section .w > *").forEach(function(x){x.classList.add("rv");io.observe(x)});

var spy=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){document.querySelectorAll("#nav a").forEach(function(a){a.classList.toggle("on",a.getAttribute("href")=="#"+e.target.id)})}})},{rootMargin:"-40% 0px -55% 0px"});
["services","how","docs","contact","account"].forEach(function(i){spy.observe($(i))});
addEventListener("scroll",function(){if(scrollY<200)document.querySelectorAll("#nav a").forEach(function(a){a.classList.remove("on")})},{passive:true});
