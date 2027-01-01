/* ===== REPLACE WHATSAPP NUMBER (only here) ===== */
var WA="https://wa.me/919938602163";
(function(){
  document.querySelectorAll("[data-wa]").forEach(function(a){a.href=WA+"?text="+encodeURIComponent("Namaste Ajak Solutions! Mujhe free demo chahiye.");});
  function val(id){ var el=document.getElementById(id); return el ? el.value.trim() : ""; }
  function showResult(statusId, previewId, text, okMsg){
    var status=document.getElementById(statusId), preview=document.getElementById(previewId);
    window.open(WA+"?text="+encodeURIComponent(text),"_blank","noopener");
    preview.textContent=text; preview.classList.add("show");
    function done(copied){
      status.textContent = copied ? okMsg : "Message neeche taiyaar hai — use copy karke bhej dijiye.";
      status.classList.add("show");
      status.scrollIntoView({behavior:"smooth", block:"nearest"});
    }
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(function(){done(true);}, function(){done(false);});
    } else { done(false); }
  }
  function missing(form, ids){
    for(var i=0;i<ids.length;i++){
      var el=document.getElementById(ids[i]);
      if(el && !el.value.trim()){ el.focus(); el.style.outline="2px solid #dc2626"; return true; }
      if(el) el.style.outline="";
    }
    return false;
  }
  var enquiry=document.getElementById("enquiryForm");
  if(enquiry) enquiry.addEventListener("submit", function(e){
    e.preventDefault();
    if(missing(enquiry,["enBiz","enCity","enPhone"])) return;
    var lines=[
      "Namaste Ajak Solutions! Mujhe apne business ke liye jaankari chahiye.",
      "",
      "Business: "+val("enBiz")+" ("+val("enType")+")",
      "City: "+val("enCity"),
      "Phone: "+val("enPhone"),
      "Chahiye: "+val("enNeed")
    ];
    if(val("enMsg")) lines.push("Note: "+val("enMsg"));
    lines.push("", "Kripya mere business ka free demo bana kar dikhaiye.");
    showResult("enquiryStatus","enquiryPreview",lines.join("\n"),"✓ WhatsApp khul raha hai. Na khule to copy hua message paste karke bhejiye.");
  });
  var apply=document.getElementById("applyForm");
  if(apply) apply.addEventListener("submit", function(e){
    e.preventDefault();
    if(missing(apply,["apName","apPhone"])) return;
    var lines=[
      "Namaste Ajak Solutions! Main BDE (Work From Home) role ke liye apply karna chahta/chahti hoon.",
      "",
      "Naam: "+val("apName"),
      "Phone: "+val("apPhone")
    ];
    if(val("apCity")) lines.push("City: "+val("apCity"));
    lines.push("Experience: "+val("apExp"));
    if(val("apWhy")) lines.push("Kyun join karna hai: "+val("apWhy"));
    showResult("applyStatus","applyPreview",lines.join("\n"),"✓ WhatsApp khul raha hai. Na khule to copy hua message humein bhejiye.");
  });
})();
