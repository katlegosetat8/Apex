var APPS=[],ENQ=[],USERS=[],S={heroH:"Connecting you to financial possibilities.",heroS:"Accessible, reliable financial solutions for individuals and businesses.",
servicesTitle:"Financial solutions designed around you",servicesText:"Personal financial assistance and business funding, with transparent processes and responsible practices.",
faq:[{q:"Will you approve me automatically?",a:"No. Every application is assessed for affordability, as the law requires."},{q:"What does it really cost?",a:"We explain the interest, fees and total repayment before you agree to anything."}],
phone:"27720970016",footer:"Apex Links Financial Loans. Family owned. All credit is subject to affordability assessment and approval. Borrow responsibly.",banner:{on:false,text:""},
docs:["South African ID","Proof of address (not older than 3 months)","Latest 3 months bank statements","Latest payslips"],
calc:{rate:24,min:500,max:30000,months:36,initFee:0,monthFee:0},ncr:"",
privacy:"Apex Links Financial Loans is the responsible party under POPIA. We collect your name, contact details and loan details to assess and manage your application and keep you updated on WhatsApp. We do not sell your information. You may ask to see, correct or delete it by messaging us on WhatsApp, and may complain to the Information Regulator at inforegulator.org."},TPL=[{name:"We got your application",text:"Hi {n}, thank you for applying to Apex Links for {a}. We have received your application."},{name:"Documents needed",text:"Hi {n}, for your {a} application please send your ID, proof of address and 3 months bank statements here."},{name:"Payment reminder",text:"Hi {n}, a friendly reminder that your instalment is due. Message us if you need to talk about your plan."}];
var tab="Dashboard",TABS=["Dashboard","Applications","Enquiries","Customers","Landing page","Templates"],F={q:"",st:"",ty:"",from:""};
if(!ok){$("le").textContent="Add your Firebase settings in js/config.js first."}
else{
function authMsg(x){var c=x&&x.code||"";
if(c=="auth/invalid-credential"||c=="auth/wrong-password"||c=="auth/user-not-found"||c=="auth/invalid-login-credentials")return"Wrong email or password, or this user was never created under Authentication > Users in Firebase.";
if(c=="auth/operation-not-allowed")return"Email/Password sign-in is switched OFF. Firebase > Authentication > Sign-in method > Email/Password > Enable.";
if(c=="auth/too-many-requests")return"Too many attempts. Wait a few minutes or use Forgot password.";
if(c=="auth/network-request-failed")return"No connection to Firebase. Check your internet.";
if(c=="auth/invalid-email")return"That email address is not valid.";
if(c=="auth/user-disabled")return"This user is disabled in Firebase Authentication.";
return"Login error: "+(c||x)}
$("lf").onsubmit=function(e){e.preventDefault();$("le").textContent="";auth.signInWithEmailAndPassword($("em").value.trim(),$("pw").value).catch(function(x){$("le").textContent=authMsg(x)})};
$("rs").onclick=function(){var m=$("em").value.trim();if(!m){$("le").textContent="Type your email above first, then press Forgot password.";return}
auth.sendPasswordResetEmail(m).then(function(){$("le").style.color="#4fd1a5";$("le").textContent="Reset email sent to "+m+". Check inbox and spam."}).catch(function(x){$("le").style.color="";$("le").textContent=authMsg(x)})};
$("out").onclick=function(){auth.signOut()};
auth.onAuthStateChanged(function(u){if(!u){if(started){location.reload();return}$("lg").classList.remove("hide");$("app").classList.add("hide");return}
db.doc("admins/"+u.uid).get().then(function(a){if(!a.exists)throw 0;$("lg").classList.add("hide");$("app").classList.remove("hide");start()}).catch(function(x){$("le").style.color="";$("le").textContent=(x&&x.code=="permission-denied")?"Firestore rules are blocking the admin check. Publish the new firestore.rules.":"This account is not an admin. Create admins/"+u.uid+" in Firestore with field ok = true.";auth.signOut()})})}
var started=false;
function start(){if(started)return;started=true;
db.collection("applications").orderBy("createdAt","desc").onSnapshot(function(s){APPS=s.docs.map(function(d){return Object.assign({id:d.id},d.data())});draw()});
db.collection("enquiries").orderBy("createdAt","desc").onSnapshot(function(s){ENQ=s.docs.map(function(d){return Object.assign({id:d.id},d.data())});draw()});
db.collection("users").onSnapshot(function(s){USERS=s.docs.map(function(d){return Object.assign({id:d.id},d.data())});draw()});
db.doc("settings/site").onSnapshot(function(d){if(d.exists)Object.assign(S,d.data())});
db.doc("settings/templates").onSnapshot(function(d){if(d.exists&&d.data().items)TPL=d.data().items});draw()}
function draw(){if(document.activeElement&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)&&tab!="Dashboard")return;
$("nv").replaceChildren.apply($("nv"),TABS.map(function(t){return el("button",{className:t==tab?"on":"",textContent:t+(t=="Enquiries"?" ("+ENQ.filter(function(e){return e.status=="new"}).length+")":""),onclick:function(){tab=t;draw()}})}));
var f={Dashboard:dash,Applications:apps,Enquiries:enq,Customers:cust,"Landing page":site,Templates:tpl}[tab];$("v").replaceChildren(f())}
function csv(rows,name){var t=rows.map(function(r){return r.map(function(c){return'"'+String(c==null?"":c).replace(/"/g,'""')+'"'}).join(",")}).join("\n"),a=el("a",{href:URL.createObjectURL(new Blob([t],{type:"text/csv"})),download:name});a.click()}
function day(t){return t&&t.toDate?t.toDate().toISOString().slice(0,10):""}
function stageOf(a){return a.declined?"Declined":STG[a.stage]}
function dash(){var n=function(f){return APPS.filter(f).length},g=el("div",{className:"grid"});
[["New",n(function(a){return!a.declined&&a.stage==0})],["In assessment",n(function(a){return!a.declined&&(a.stage==1||a.stage==2)})],["Approved",n(function(a){return!a.declined&&a.stage==3})],["Declined",n(function(a){return a.declined})],["Paid out",n(function(a){return!a.declined&&a.stage==4})],["Total requested",R(APPS.reduce(function(s,a){return s+(a.amount||0)},0))],["New enquiries",ENQ.filter(function(e){return e.status=="new"}).length]].forEach(function(x){g.append(el("div",{className:"stat"},el("span",{className:"mu",textContent:x[0]}),el("b",{textContent:x[1]})))});
return el("div",{},el("h2",{textContent:"Dashboard"}),g,el("p",{},el("button",{className:"b o s",textContent:"Export applications CSV",onclick:function(){csv([["Name","Phone","Type","Amount","Months","Stage","Date"]].concat(APPS.map(function(a){return[a.name,a.phone,a.type,a.amount,a.months,stageOf(a),day(a.createdAt)]})),"applications.csv")}})))}
function apps(){var l=el("div"),q=el("input",{placeholder:"Search name or phone",value:F.q,oninput:function(){F.q=q.value;list()}}),
st=el("select",{onchange:function(){F.st=st.value;list()}},el("option",{value:"",textContent:"All stages"}),STG.concat("Declined").map(function(s){return el("option",{textContent:s})})),
ty=el("select",{onchange:function(){F.ty=ty.value;list()}},el("option",{value:"",textContent:"All types"}),el("option",{textContent:"Personal loan"}),el("option",{textContent:"Business funding"})),
fr=el("input",{type:"date",value:F.from,onchange:function(){F.from=fr.value;list()}});st.value=F.st;ty.value=F.ty;
function list(){l.replaceChildren.apply(l,APPS.filter(function(a){return(!F.q||(a.name+a.phone).toLowerCase().indexOf(F.q.toLowerCase())>-1)&&(!F.st||stageOf(a)==F.st)&&(!F.ty||a.type==F.ty)&&(!F.from||day(a.createdAt)>=F.from)}).map(function(a){return el("div",{className:"app",onclick:function(){openApp(a)}},el("b",{textContent:a.name+" · "+R(a.amount)}),el("div",{className:"mu",textContent:a.type+" · "+a.months+" months · "+stageOf(a)+" · "+day(a.createdAt)}))}));if(!l.children.length)l.textContent="No applications match."}
list();return el("div",{},el("h2",{textContent:"Applications"}),el("div",{className:"grid"},q,st,ty,fr),el("br"),l)}
function wa(phone,t,a){return"https://wa.me/"+phone+"?text="+encodeURIComponent(t.replace("{n}",(a.name||"").split(" ")[0]).replace("{a}",R(a.amount)))}
function openApp(a){var ref=db.doc("applications/"+a.id),pr=ref.collection("private").doc("meta");
pr.get().catch(function(){return null}).then(function(m){var md=m&&m.exists?m.data():{},q=a.quote||{},f={};
function inp(k,l,v){var i=el("input",{type:"number",value:v||""});f[k]=i;return el("label",{},l,i)}
var st=el("select",{},STG.map(function(s,i){return el("option",{value:i,textContent:s})}),el("option",{value:5,textContent:"Declined"}));st.value=a.declined?5:a.stage;
var msg=el("textarea",{rows:2,value:a.customerMsg||"",placeholder:"Shown to the customer on their tracker"}),notes=el("textarea",{rows:3,value:md.notes||"",placeholder:"Private notes (customer never sees these)"});
var dc=S.docs.map(function(d){return{d:d,c:el("input",{type:"checkbox",checked:(a.docsReceived||[]).indexOf(d)>-1})}});
var tp=el("select",{},TPL.map(function(t,i){return el("option",{value:i,textContent:t.name})}));
var hist=(md.history||[]).slice().sort(function(x,y){return y.at-x.at}).map(function(h){return el("div",{className:"mu",textContent:new Date(h.at).toLocaleString("en-ZA")+" · "+h.by+" · "+h.what})});
var sent=(md.sent||[]).slice().sort(function(x,y){return y.at-x.at}).map(function(h){return el("div",{className:"mu",textContent:"Sent \""+h.tpl+"\" "+new Date(h.at).toLocaleString("en-ZA")})});
var dg=$("dg");dg.replaceChildren(el("h2",{textContent:a.name}),el("p",{className:"mu",textContent:a.phone+" · "+a.type+" · "+R(a.amount)+" over "+a.months+" months"}),
el("label",{},"Stage",st),el("h3",{textContent:"Quote for the customer"}),el("div",{className:"grid"},inp("qa","Amount (R)",q.amount),inp("qm","Months",q.months),inp("qr","Rate % a year",q.rate),inp("qf","Fees (R)",q.fees),inp("qi","Instalment (R)",q.instalment)),
el("label",{},"Message to customer",msg),el("label",{},"Private notes",notes),el("h3",{textContent:"Documents received on WhatsApp"}),dc.map(function(x){return el("label",{className:"ck"},x.c,el("span",{textContent:x.d}))}),
el("h3",{textContent:"WhatsApp"}),el("div",{className:"row"},tp,el("button",{className:"b s",textContent:"Send",onclick:function(){var t=TPL[+tp.value];window.open(wa(a.phone,t.text,a),"_blank");pr.set({sent:firebase.firestore.FieldValue.arrayUnion({at:Date.now(),tpl:t.name})},{merge:true})}})),sent,
el("h3",{textContent:"Change history"}),hist.length?hist:el("div",{className:"mu",textContent:"No changes yet."}),
el("div",{className:"row",style:"margin-top:16px"},el("button",{className:"b",textContent:"Save changes",onclick:function(){var v=+st.value,cur=a.declined?5:a.stage,ch=[];
if(v!=cur)ch.push("Stage to "+(STG[v]||"Declined"));if(notes.value!=(md.notes||""))ch.push("Notes edited");if(msg.value!=(a.customerMsg||""))ch.push("Customer message edited");ch.push("Quote/documents saved");
var b=db.batch(),p={notes:notes.value,history:firebase.firestore.FieldValue.arrayUnion({by:auth.currentUser.email,at:Date.now(),what:ch.join(", ")})};
b.update(ref,{stage:v==5?a.stage:v,declined:v==5,customerMsg:msg.value,docsReceived:dc.filter(function(x){return x.c.checked}).map(function(x){return x.d}),quote:{amount:+f.qa.value||0,months:+f.qm.value||0,rate:+f.qr.value||0,fees:+f.qf.value||0,instalment:+f.qi.value||0}});
b.set(pr,p,{merge:true});b.commit().then(function(){dg.close();toast("Saved")}).catch(function(){toast("Could not save")})}}),el("button",{className:"b o",textContent:"Close",onclick:function(){dg.close()}})));dg.showModal()})}
function enq(){return el("div",{},el("h2",{textContent:"Enquiries"}),ENQ.length?ENQ.map(function(e){var h=e.status=="handled";return el("div",{className:"app",style:"cursor:default"},el("b",{textContent:e.name+" · "+e.interest}),el("p",{textContent:e.message||"(no message)"}),el("div",{className:"row"},el("span",{className:"mu",textContent:day(e.createdAt)+" · "+e.status}),el("button",{className:"b o s",textContent:h?"Mark as new":"Mark as handled",onclick:function(){db.doc("enquiries/"+e.id).update({status:h?"new":"handled"})}})))}):"No enquiries yet.")}
function cust(){var c={};APPS.forEach(function(a){c[a.uid]=(c[a.uid]||0)+1});
return el("div",{},el("h2",{textContent:"Customers"}),el("button",{className:"b o s",textContent:"Export customers CSV",onclick:function(){csv([["Name","Phone","Applications","Consent given"]].concat(USERS.map(function(u){return[u.name,u.phone,c[u.id]||0,day(u.consentAt)]})),"customers.csv")}}),el("br"),el("br"),
USERS.map(function(u){return el("div",{className:"app",style:"cursor:default"},el("b",{textContent:u.name}),el("div",{className:"mu",textContent:u.phone+" · "+(c[u.id]||0)+" applications · consent "+day(u.consentAt)}))}))}
function site(){var f={};function t(k,l,v,r){var i=r?el("textarea",{rows:r,value:v||""}):el("input",{value:v||""});f[k]=i;return el("label",{},l,i)}
function n(k,l,v){var i=el("input",{type:"number",value:v});f[k]=i;return el("label",{},l,i)}
var faq=S.faq.map(function(x){return{q:x.q,a:x.a}}),fl=el("div");
function fd(){fl.replaceChildren.apply(fl,faq.map(function(x,i){var q=el("input",{value:x.q,placeholder:"Question",oninput:function(){x.q=q.value}}),a=el("textarea",{rows:2,value:x.a,placeholder:"Answer",oninput:function(){x.a=a.value}});
function mv(d){return el("button",{type:"button",className:"b o s",textContent:d<0?"Up":"Down",onclick:function(){var j=i+d;if(j<0||j>=faq.length)return;faq.splice(j,0,faq.splice(i,1)[0]);fd()}})}
return el("div",{className:"app",style:"cursor:default"},q,a,el("div",{className:"row"},mv(-1),mv(1),el("button",{type:"button",className:"b o s",textContent:"Delete",onclick:function(){faq.splice(i,1);fd()}})))}))}fd();
var bn=el("input",{type:"checkbox",checked:!!S.banner.on}),c=S.calc;
return el("form",{onsubmit:function(e){e.preventDefault();db.doc("settings/site").set({heroH:f.hH.value,heroS:f.hS.value,servicesTitle:f.sT.value,servicesText:f.sX.value,phone:f.ph.value.replace(/\D/g,""),footer:f.ft.value,ncr:f.ncr.value,privacy:f.pv.value,
banner:{on:bn.checked,text:f.bt.value},docs:f.dc.value.split("\n").map(function(s){return s.trim()}).filter(Boolean),faq:faq.filter(function(x){return x.q}),
calc:{rate:+f.cr.value,min:+f.cmn.value,max:+f.cmx.value,months:+f.cm.value,initFee:+f.ci.value,monthFee:+f.cf.value}},{merge:true}).then(function(){toast("Published to the live page")}).catch(function(){toast("Could not save")})}},
el("h2",{textContent:"Landing page"}),t("hH","Hero headline",S.heroH),t("hS","Hero sub-text",S.heroS,2),t("sT","Services title",S.servicesTitle),t("sX","Services text",S.servicesText,3),
el("label",{className:"ck"},bn,el("span",{textContent:"Show announcement banner"})),t("bt","Banner text",S.banner.text),
el("h3",{textContent:"FAQ"}),fl,el("button",{type:"button",className:"b o s",textContent:"Add FAQ",onclick:function(){faq.push({q:"",a:""});fd()}}),
el("h3",{textContent:"Document checklist (one per line)"}),t("dc","",(S.docs||[]).join("\n"),5),
el("h3",{textContent:"Calculator"}),el("div",{className:"grid"},n("cr","Interest rate % a year",c.rate),n("cmn","Minimum amount",c.min),n("cmx","Maximum amount",c.max),n("cm","Maximum months",c.months),n("ci","Initiation fee (R)",c.initFee),n("cf","Monthly fee (R)",c.monthFee)),
el("h3",{textContent:"Contact and legal"}),t("ph","WhatsApp number (e.g. 27720970016)",S.phone),t("ft","Footer text",S.footer,3),t("ncr","NCR registration number",S.ncr),t("pv","Privacy policy text",S.privacy,6),el("button",{className:"b",textContent:"Publish changes"}))}
function tpl(){var it=TPL.map(function(x){return{name:x.name,text:x.text}}),l=el("div");
function d(){l.replaceChildren.apply(l,it.map(function(x,i){var n=el("input",{value:x.name,oninput:function(){x.name=n.value}}),t=el("textarea",{rows:3,value:x.text,oninput:function(){x.text=t.value}});return el("div",{className:"app",style:"cursor:default"},n,t,el("button",{className:"b o s",textContent:"Delete",onclick:function(){it.splice(i,1);d()}}))}))}d();
return el("div",{},el("h2",{textContent:"WhatsApp templates"}),el("p",{className:"mu",textContent:"Use {n} for the first name and {a} for the amount."}),l,el("button",{className:"b o s",textContent:"Add template",onclick:function(){it.push({name:"New template",text:""});d()}})," ",el("button",{className:"b s",textContent:"Save templates",onclick:function(){db.doc("settings/templates").set({items:it}).then(function(){toast("Templates saved")})}}))}
