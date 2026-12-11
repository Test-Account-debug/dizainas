const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const CFG={formEndpoint:"",email:"labas@forma.lt"}; // Formspree: "https://formspree.io/f/XXXX"
const mb=$(".menu"),nv=$(".nav");
mb?.addEventListener("click",()=>mb.setAttribute("aria-expanded",nv.classList.toggle("open")));
$$(".nav a").forEach(a=>a.addEventListener("click",()=>nv.classList.remove("open")));
document.addEventListener("keydown",e=>{if(e.key==="Escape")nv?.classList.remove("open")});
$$(".chip").forEach(b=>b.addEventListener("click",()=>{
  $$(".chip").forEach(c=>c.setAttribute("aria-pressed",c===b));
  $$(".pcard").forEach(c=>{c.hidden=b.dataset.f!=="all"&&c.dataset.cat!==b.dataset.f});
}));
const est=$("#est");
if(est){
  const R=JSON.parse($("#rates").textContent),out=$("#out"),eur=new Intl.NumberFormat("lt-LT",{style:"currency",currency:"EUR",maximumFractionDigits:0});
  const run=()=>{
    const t=est.type.value,p=est.pack.value,a=+est.area.value,rt=R[t]?.[p];
    if(!rt||!(a>=1&&a<=10000)){out.innerHTML='<span class="mut" style="color:#c9c1b2">Pasirinkite objekto tipą, paslaugą ir plotą – intervalas atsiras čia.</span>';return}
    const q=new URLSearchParams({tipas:t,paslauga:p,plotas:a,miestas:est.city.value.trim()});
    out.innerHTML=`<span>Orientacinis intervalas</span><b>${eur.format(a*rt.min)} – ${eur.format(a*rt.max)}</b><p>Apie ${rt.min}–${rt.max} €/m². Galutinę kainą pasiūlome po pokalbio, kai žinome objekto būklę ir apimtį.</p><a class="btn lt" href="kontaktai.html?${q}#forma">Gauti pasiūlymą →</a>`;
  };
  est.addEventListener("input",run);est.addEventListener("submit",e=>e.preventDefault());run();
}
const cf=$("#cf");
if(cf){
  const q=new URLSearchParams(location.search),map={tipas:{butas:"Butas",house:"Privatus namas",commercial:"Komercinė erdvė"},paslauga:{full:"Pilnas projektas",technical:"Techninis projektas",supervision:"Autorinė priežiūra",consultation:"Konsultacija"}};
  for(const k of["tipas","paslauga"]){const v=map[k][q.get(k)];if(v)cf[k].value=v}
  if(q.get("plotas"))cf.plotas.value=q.get("plotas");if(q.get("miestas"))cf.miestas.value=q.get("miestas");
  const st=$("#st"),say=(m,e)=>{st.textContent=m;st.className="st"+(e?" err":"")};
  cf.addEventListener("submit",async e=>{
    e.preventDefault();if(!cf.reportValidity())return;if(cf._gotcha.value)return;
    const d=Object.fromEntries(new FormData(cf));delete d._gotcha;
    if(CFG.formEndpoint){
      say("Siunčiama…");
      try{const r=await fetch(CFG.formEndpoint,{method:"POST",headers:{Accept:"application/json","Content-Type":"application/json"},body:JSON.stringify(d)});
        if(!r.ok)throw 0;cf.reset();say("Ačiū! Atsakysime per dvi darbo dienas.")}catch{say("Nepavyko išsiųsti. Parašykite mums: "+CFG.email,1)}
    }else{
      const body=Object.entries(d).filter(([k,v])=>v&&k!=="consent").map(([k,v])=>k+": "+v).join("\n");
      location.href=`mailto:${CFG.email}?subject=${encodeURIComponent("Užklausa iš svetainės")}&body=${encodeURIComponent(body)}`;
      say("Atidarome jūsų el. pašto programą. Jei neatsidarė, rašykite "+CFG.email);
    }
  });
}
