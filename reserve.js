(function(){
var S=window.RS,f=document.getElementById("rform");if(!f)return;
var d=document.getElementById("rdate"),p=document.getElementById("rparty"),t=document.getElementById("rtime"),h=document.getElementById("rhint"),o=document.getElementById("rout"),b=document.getElementById("rsend"),ml=document.getElementById("rlang");
var keep=t.innerHTML;
function pad(n){return String(n).padStart(2,"0")}
function today(){var x=new Date(Date.now()-5*3600000);return x.getUTCFullYear()+"-"+pad(x.getUTCMonth()+1)+"-"+pad(x.getUTCDate())}
d.min=today();
fetch("/api/availability").then(function(r){return r.json()}).then(function(j){if(j&&j.last_date)d.max=j.last_date;if(j&&j.today)d.min=j.today}).catch(function(){});
ml.onchange=function(){f.elements.lang.value=ml.value};
function load(){
  if(!d.value){h.textContent=S.pick_date;return}
  h.textContent=S.loading;
  fetch("/api/availability?date="+encodeURIComponent(d.value)+"&party="+p.value+"&lang="+S.lang).then(function(r){return r.json()}).then(function(j){
    if(!j.ok){h.textContent=j.message||S.fail;t.innerHTML="";return}
    var old=t.value;t.innerHTML="";
    j.slots.forEach(function(s){var op=document.createElement("option");op.value=s.time;op.textContent=s.time+" - "+(s.mode==="instant"?S.instant:S.approval);t.appendChild(op)});
    if(!j.slots.length){h.textContent=S.none;return}
    h.textContent="";if(old)t.value=old;if(!t.value)t.selectedIndex=0;
  }).catch(function(){h.textContent="";t.innerHTML=keep});
}
d.onchange=load;p.onchange=load;
f.onsubmit=function(ev){
  ev.preventDefault();o.className="rout";o.textContent="";
  if(!f.checkValidity()){f.reportValidity();return}
  var data={};new FormData(f).forEach(function(v,k){data[k]=v});data.lang=ml.value;delete data.lang_mail;
  b.disabled=true;b.textContent=S.sending;
  fetch("/api/reserve",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(data)}).then(function(r){return r.json()}).then(function(j){
    b.disabled=false;b.textContent=S.send;
    o.textContent=j.message||S.fail;o.className="rout "+(j.ok?"ok":"bad");
    if(j.ok){f.querySelectorAll("input:not([type=hidden]),select,textarea,button").forEach(function(x){x.disabled=true});b.textContent=S.sent}
    else if(j.error==="duplicate"||j.error==="bad_time"||j.error==="past")load();
    o.scrollIntoView({block:"nearest"});
  }).catch(function(){b.disabled=false;b.textContent=S.send;o.textContent=S.fail;o.className="rout bad"});
};
})();
