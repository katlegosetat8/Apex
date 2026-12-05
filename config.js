/* Paste your Firebase web-app settings here (see README step 3). */

var FIREBASE={
 apiKey:"AIzaSyAJ_tOoMy7pzXVHrzUqPjxrsEnz23fParc",
 authDomain:"apex-links.firebaseapp.com",
 projectId:"apex-links",
 appId:"1:1017616589642:web:c3e82a076f5816df3c97b3"
};

var ok=FIREBASE.apiKey!="PASTE",auth=null,db=null;

if(ok){
 firebase.initializeApp(FIREBASE);
 auth=firebase.auth();
 db=firebase.firestore();
}

var TS=function(){
 return firebase.firestore.FieldValue.serverTimestamp();
};

var STG=["Received","Documents","Assessment","Approved","Paid out"];

var $=function(i){
 return document.getElementById(i);
};

var R=function(n){
 return "R"+Math.round(n||0).toLocaleString("en-ZA");
};

var el=function(t,p){
 var e=document.createElement(t);
 Object.assign(e,p||{});

 [].slice.call(arguments,2)
 .flat()
 .forEach(function(x){
  if(x!=null)e.append(x);
 });

 return e;
};

function toast(t){
 var e=$("toast");
 e.textContent=t;
 e.classList.add("on");

 setTimeout(function(){
  e.classList.remove("on");
 },2600);
}