const SITE_CONFIG = {
  canonicalUrl: "https://www.forma.lt/",
  formspreeEndpoint: "",
  calendlyUrl: "",
  googleAnalyticsId: "",
  microsoftClarityId: "",
  walkthroughVideoUrl: "",
  guidePdfUrl: "assets/naujakurio-gidas.pdf",
};

const PRICING_RATES = {
  butas: {
    full: { min: 35, max: 55 },
    technical: { min: 18, max: 28 },
    supervision: { min: 10, max: 16 },
    consultation: { min: 8, max: 12 },
  },
  house: {
    full: { min: 40, max: 65 },
    technical: { min: 20, max: 32 },
    supervision: { min: 12, max: 18 },
    consultation: { min: 8, max: 12 },
  },
  commercial: {
    full: { min: 45, max: 75 },
    technical: { min: 23, max: 38 },
    supervision: { min: 14, max: 22 },
    consultation: { min: 10, max: 15 },
  },
};

const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const projectCards = [...document.querySelectorAll(".project-card")];
const projectDialog = document.querySelector(".project-dialog");
const dialogClose = projectDialog.querySelector(".dialog-close");

const projects = [
  {
    title: "Ramybė kopose",
    category: "Namas · gyvenamasis interjeras",
    year: "2025",
    area: "180 m²",
    city: "Neringa",
    budget: "45 000–70 000 €",
    challenge: "Reikėjo sujungti bendrą šeimos erdvę su ramiomis poilsio zonomis ir atliepti pajūrio aplinką. Sprendimas – atviras planas, natūralių medžiagų paletė ir individualiai pritaikytos daiktų laikymo vietos.",
    solutions: "Atviras virtuvės ir svetainės planas, kryptingai paslėptos laikymo vietos, vietinių meistrų gaminti ąžuolo baldai, sluoksniuotas apšvietimas ir natūralaus akmens akcentai.",
    description: "Šviesus pajūrio namas, kuriame natūralios tekstūros ir ramūs tonai pratęsia už lango plytintį kopų peizažą. Atviros bendros erdvės kviečia susitikti, o subtilios detalės padeda sulėtėti.",
    materials: "Ąžuolas, travertinas, linas, natūralus tinkas",
    images: [
      ["https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85", "Šviesi svetainė su natūraliomis medžiagomis"],
      ["https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80", "Pajūrio namų valgomojo erdvė su natūralaus medžio baldais"],
      ["https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=800&q=80", "Rami miegamojo zona su švelnių atspalvių tekstile"],
      ["https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=800&q=80", "Ąžuolo apdailos ir natūralaus akmens detalė"],
    ],
  },
  {
    title: "Miesto ritmas",
    category: "Butas · gyvenamasis interjeras",
    year: "2025",
    area: "96 m²",
    city: "Vilnius",
    budget: "28 000–42 000 €",
    challenge: "Kompaktiškame miesto bute reikėjo išsaugoti dienos šviesą ir sukurti pakankamai vietos daiktams. Funkcinis baldų planas atskyrė poilsio ir darbo zonas neapkraudamas erdvės.",
    solutions: "Sukurta aiški virtuvės, valgomojo ir poilsio zonų seka. Individualūs baldai išnaudoja vertikalią erdvę, o stiklo ir šviesių apdailų derinys išlaiko natūralios šviesos pojūtį.",
    description: "Miesto buto projektas, kuriame šiuolaikinis gyvenimo tempas susitinka su ramia, jaukia aplinka. Daugiafunkciai sprendimai ir šviesos kupina paletė padeda išnaudoti kiekvieną erdvės centimetrą.",
    materials: "Ąžuolo faneruotė, mikrocementas, vilna, žalvaris",
    images: [
      ["https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85", "Miesto buto svetainė"],
      ["https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=800&q=80", "Funkcionaliai suplanuota virtuvės ir valgomojo zona"],
      ["https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=800&q=80", "Šviesi buto poilsio erdvė su natūraliomis medžiagomis"],
      ["https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=800&q=80", "Kompaktiško buto individualiai pritaikytos spintelės"],
    ],
  },
  {
    title: "Lėtas rytas",
    category: "Komercinė erdvė",
    year: "2024",
    area: "142 m²",
    city: "Vilnius",
    budget: "50 000–80 000 €",
    challenge: "Kavinės erdvė turėjo būti jauki skirtingu paros metu ir patogi tiek svečiams, tiek komandai. Aiškiai zonuotas planas, patvari apdaila ir sluoksniuotas apšvietimas padėjo suderinti abu poreikius.",
    solutions: "Numatytas aiškus lankytojų judėjimo maršrutas, ergonomiška baro darbo vieta, skirtingo dydžio sėdėjimo zonos ir pritemdomi šviestuvai vakariniam jaukumui.",
    description: "Kavinė, sukurta lėtiems rytams ir ilgiems pokalbiams. Šiltos medžiagos, apgalvotas apšvietimas ir natūralus išplanavimas kuria jaukią atmosferą visą dieną.",
    materials: "Ąžuolas, terakota, žalvaris, rankų darbo keramika",
    images: [
      ["https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85", "Kavinės erdvė su natūraliomis medžiagomis"],
      ["https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80", "Kavinės baro zona ir natūralaus medžio apdaila"],
      ["https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80", "Jauki kavinės svečių zona su šiltu apšvietimu"],
      ["https://images.unsplash.com/photo-1559305616-3f99cd43e353?auto=format&fit=crop&w=800&q=80", "Komercinės erdvės interjero detalės"],
    ],
  },
  {
    title: "Tylos namai",
    category: "Butas · gyvenamasis interjeras",
    year: "2024",
    area: "124 m²",
    city: "Kaunas",
    budget: "32 000–48 000 €",
    challenge: "Pagrindinis tikslas – sumažinti vizualinį triukšmą, neprarandant namų jaukumo. Rami spalvų paletė, uždaros laikymo sistemos ir natūralios tekstūros suteikė interjerui vientisumo.",
    solutions: "Pasirinkta vientisa spintų sistema, natūralaus uosio apdaila, paslėptas darbo kampas ir keliais lygiais valdomas apšvietimas, kurį galima pritaikyti skirtingoms dienos veikloms.",
    description: "Minimalistinis miesto namų interjeras, kuriame kiekvienas daiktas turi savo vietą ir prasmę. Švelnios tekstūros bei natūrali šviesa sukuria ramų prieglobstį kasdienai.",
    materials: "Natūralus uosis, kalkinis tinkas, linas, akmuo",
    images: [
      ["https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85", "Minimalistinis miegamasis su lininės tekstilės detalėmis"],
      ["https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80", "Rami svetainė su uždaromis daiktų laikymo sistemomis"],
      ["https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=800&q=80", "Šviesi gyvenamoji erdvė su lakoniškais baldais"],
      ["https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=800&q=80", "Natūralaus akmens ir medžio apdailos fragmentas"],
    ],
  },
  {
    title: "Atviros mintys",
    category: "Komercinė erdvė",
    year: "2024",
    area: "210 m²",
    city: "Vilnius",
    budget: "65 000–95 000 €",
    challenge: "Komandai reikėjo erdvės susikaupimui ir bendradarbiavimui. Lankstus planas padalijo biurą į skirtingas darbo zonas, išlaikant natūralios šviesos ir bendrumo pojūtį.",
    solutions: "Sukurta lanksti darbo vietų struktūra su mažomis susitikimų erdvėmis, garso sugerties sprendimais ir ergonomišku apšvietimu. Baldų išdėstymas leidžia komandai keisti zonų paskirtį augant poreikiams.",
    description: "Kūrybinė darbo erdvė, kurioje apgalvotos susitikimų, susikaupimo ir bendradarbiavimo zonos. Lankstus planavimas ir natūralios medžiagos įkvepia dirbti patogiai.",
    materials: "Ąžuolas, perdirbtas veltinis, stiklas, milteliniu būdu dažytas metalas",
    images: [
      ["https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85", "Kūrybinė darbo erdvė su bendradarbiavimo zonomis"],
      ["https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=80", "Biuro poilsio ir susitikimų zona"],
      ["https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80", "Šiuolaikiškos komandos darbo vietos"],
      ["https://images.unsplash.com/photo-1618221381711-42ca8ab6e908?auto=format&fit=crop&w=800&q=80", "Atviro plano biuro erdvės detalė"],
    ],
  },
  {
    title: "Šviesos namai",
    category: "Butas · gyvenamasis interjeras",
    year: "2023",
    area: "112 m²",
    city: "Klaipėda",
    budget: "36 000–55 000 €",
    challenge: "Šeimai buvo svarbu, kad bendra erdvė būtų atvira, bet kiekvienas turėtų vietos poilsiui. Daugiafunkciai baldai ir aiškios zonos leido pritaikyti namus skirtingoms kasdienėms veikloms.",
    solutions: "Bendra virtuvės ir svetainės zona suprojektuota taip, kad šeimos veiklos galėtų vykti greta. Įrengtos aiškios daiktų laikymo vietos, lengvai prižiūrimi paviršiai ir atskiras tylos kampas.",
    description: "Jaunos šeimos namuose susitinka švarios linijos, šiltas medis ir vieta mažiems kasdienybės ritualams. Kiekviena zona pritaikyta aktyviam šeimos gyvenimui ir poilsiui.",
    materials: "Ąžuolas, natūralus akmuo, linas, matinė keramika",
    images: [
      ["https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&q=85", "Šviesi šeimos svetainė su patvariais natūraliais paviršiais"],
      ["https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=800&q=80", "Šeimai pritaikyta valgomojo erdvė"],
      ["https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80", "Šiuolaikiškos gyvenamosios erdvės planas"],
      ["https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80", "Individualiai suprojektuoto baldo detalė"],
    ],
  },
];

function setResponsiveImageAttributes(image) {
  const source = image.currentSrc || image.src;
  if (!source.startsWith("https://images.unsplash.com/")) return;

  const optimizedSource = new URL(source);
  optimizedSource.searchParams.set("auto", "format");
  optimizedSource.searchParams.set("fit", "crop");
  optimizedSource.searchParams.set("q", "80");
  image.srcset = [400, 800, 1200, 1800]
    .map((width) => {
      const candidate = new URL(optimizedSource);
      candidate.searchParams.set("w", String(width));
      return `${candidate.href} ${width}w`;
    })
    .join(", ");
  image.sizes = image.closest(".hero")
    ? "100vw"
    : image.closest(".project-grid, .journal-grid, .moodboard-images, .team-grid")
      ? "(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
      : "(max-width: 600px) 100vw, (max-width: 900px) 70vw, 50vw";
  image.loading = "lazy";
  image.decoding = "async";
}

document.querySelectorAll("img").forEach(setResponsiveImageAttributes);

function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Atidaryti meniu" : "Uždaryti meniu");
  primaryNav.classList.toggle("is-open", !isOpen);
  header.classList.toggle("menu-open", !isOpen);
});

primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Atidaryti meniu");
    primaryNav.classList.remove("is-open");
    header.classList.remove("menu-open");
  });
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Atidaryti meniu");
    primaryNav.classList.remove("is-open");
    header.classList.remove("menu-open");
    menuToggle.focus();
  }
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    projectCards.forEach((card) => {
      const matches = filter === "visi" || card.dataset.category.split(" ").includes(filter);
      card.hidden = !matches;
      if (matches) card.classList.add("is-visible");
    });
  });
});

function openProject(index) {
  const project = projects[index];
  if (!project) return;

  document.querySelector("#dialog-title").textContent = project.title;
  document.querySelector("#dialog-category").textContent = project.category;
  document.querySelector("#dialog-description").textContent = project.description;
  document.querySelector("#dialog-year").textContent = project.year;
  document.querySelector("#dialog-area").textContent = project.area;
  document.querySelector("#dialog-city").textContent = project.city;
  document.querySelector("#dialog-challenge").textContent = project.challenge;
  document.querySelector("#dialog-solutions").textContent = project.solutions;
  document.querySelector("#dialog-materials").textContent = project.materials;
  document.querySelector("#dialog-budget").textContent = project.budget;

  const gallery = document.querySelector("#dialog-gallery");
  gallery.replaceChildren();
  project.images.forEach(([src, alt], imageIndex) => {
    const image = document.createElement("img");
    image.src = src;
    image.alt = alt;
    image.loading = "lazy";
    setResponsiveImageAttributes(image);
    if (imageIndex > 0) image.className = "gallery-thumbnail";
    gallery.append(image);
  });
  const thumbnails = [...gallery.querySelectorAll(".gallery-thumbnail")];
  if (thumbnails.length) {
    const secondary = document.createElement("div");
    secondary.className = "gallery-secondary";
    thumbnails.forEach((image) => secondary.append(image));
    gallery.append(secondary);
  }

  projectDialog.showModal();
  document.body.classList.add("dialog-open");

  const walkthroughSection = document.querySelector("#project-video-section");
  const walkthrough = document.querySelector("#project-walkthrough");
  walkthroughSection.hidden = index !== 0;
  if (index === 0 && SITE_CONFIG.walkthroughVideoUrl) {
    walkthrough.src = SITE_CONFIG.walkthroughVideoUrl;
  } else {
    walkthrough.removeAttribute("src");
    walkthrough.load();
  }
}

projectCards.forEach((card) => {
  card.addEventListener("click", () => openProject(Number(card.dataset.project)));
});

dialogClose.addEventListener("click", () => projectDialog.close());
projectDialog.addEventListener("click", (event) => {
  if (event.target === projectDialog) projectDialog.close();
});
projectDialog.addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
});
document.querySelector("#dialog-contact").addEventListener("click", () => projectDialog.close());

const comparisonFrame = document.querySelector(".comparison-frame");
const comparisonRange = document.querySelector(".comparison-range");
function updateComparison() {
  comparisonFrame.style.setProperty("--comparison-position", `${comparisonRange.value}%`);
}
comparisonRange.addEventListener("input", updateComparison);
updateComparison();

document.querySelectorAll(".look-pin").forEach((pin) => {
  pin.addEventListener("click", () => {
    document.querySelector("#lookbook-info").textContent = pin.dataset.look;
    document.querySelectorAll(".look-pin").forEach((item) => item.setAttribute("aria-pressed", String(item === pin)));
  });
});

const slides = [...document.querySelectorAll(".testimonial-slide")];
const dots = [...document.querySelectorAll(".slider-dot")];
let activeSlide = 0;

function showSlide(index) {
  activeSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle("is-active", i === activeSlide));
  dots.forEach((dot, i) => {
    const active = i === activeSlide;
    dot.classList.toggle("is-active", active);
    dot.setAttribute("aria-pressed", String(active));
  });
}

document.querySelectorAll(".slider-arrow").forEach((button) => {
  button.addEventListener("click", () => showSlide(activeSlide + (button.dataset.slide === "next" ? 1 : -1)));
});
dots.forEach((dot, index) => dot.addEventListener("click", () => showSlide(index)));

const articles = [
  {
    title: "Nauji namai: nuo ko pradėti interjero planavimą?",
    category: "Planavimas · namai",
    readingTime: "2 min. skaitymo",
    paragraphs: [
      "Raktai jau rankose, o galvoje – daugybė nuotraukų, spalvų ir klausimų. Prieš renkantis sofą ar sienų atspalvį verta pradėti nuo to, kaip namuose gyvenate. Interjero planavimas nėra vien estetikos sprendimai: pirmiausia tai pokalbis apie kasdienius įpročius, prioritetus ir ribas.",
      "Pirmiausia susirašykite, kas jūsų dabartinėje erdvėje veikia gerai ir ko norėtumėte išvengti. Pagalvokite apie ryto rutiną, maisto ruošimą, darbą namuose, svečių priėmimą ir daiktų laikymą. Kiekvienas gyventojas turi savo poreikių, todėl ankstyvas jų aptarimas sumažina vėlesnių pakeitimų riziką.",
      "Antras žingsnis – tikslūs pradiniai duomenys. Išmatuokite patalpas arba paprašykite profesionalių matavimų, patikrinkite langų, durų, radiatorių ir inžinerinių įvadų vietas. Jei perkate naują būstą, išsiaiškinkite, kokie planai yra galutiniai, o kokie dar gali keistis. Net kelių centimetrų netikslumas gali turėti įtakos virtuvės ar integruotų baldų sprendiniams.",
      "Toliau nusistatykite projekto prioritetus ir biudžeto ribas. Atskirai įvertinkite apdailą, baldus, apšvietimą, rangos darbus ir nenumatytų išlaidų rezervą. Susidarykite įkvėpimo rinkinį, bet nebandykite aklai kopijuoti atskiro vaizdo: svarbiau suprasti, kas jame jums patinka – šviesa, proporcijos, medžiaga ar nuotaika.",
      "Galiausiai susidėliokite darbų seką. Išplanavimas ir inžineriniai sprendimai turi būti apgalvoti prieš užsakant galutines apdailos medžiagas. Interjero dizaineris padeda šiuos poreikius paversti vieninga koncepcija, brėžiniais ir aiškiu įgyvendinimo planu. Kuo anksčiau įsitraukia visi svarbūs dalyviai, tuo mažiau sprendimų tenka priimti skubant.",
      "Geri namai prasideda ne nuo konkretaus stiliaus pavadinimo, o nuo aiškumo, kas juose svarbiausia jums. Skirkite laiko klausimams, susitarkite dėl prioritetų ir tik tada rinkitės konkrečius sprendimus. Toks pagrindas padeda sukurti ne tik gražų, bet ir ilgai patogų interjerą.",
      "Prieš pirmą susitikimą naudinga pasidalinti planu, keliomis įkvepiančiomis nuotraukomis ir svarbiausiais klausimais. Nebūtina turėti galutinių atsakymų – pokalbio metu galima kartu įvertinti galimybes, išsigryninti poreikius ir numatyti, kokių duomenų dar trūksta. Taip pirmieji sprendimai remsis ne spėjimais, o tikra jūsų kasdienybe.",
    ],
  },
  {
    title: "Kaip rinktis ilgaamžes medžiagas savo namams?",
    category: "Medžiagos · tvarumas",
    readingTime: "2 min. skaitymo",
    paragraphs: [
      "Ilgaamžė medžiaga nėra vien ta, kuri atrodo tvirta salone. Ji turi tikti konkrečiai vietai, jūsų gyvenimo būdui ir priežiūros galimybėms. Virtuvėje, prieškambaryje ar šeimos vonios kambaryje paviršiai patiria visai kitokį krūvį nei miegamajame.",
      "Pirmiausia įvertinkite paskirtį. Paklauskite tiekėjo apie atsparumą drėgmei, įbrėžimams, karščiui ir valymo priemonėms. Paprašykite techninių duomenų bei priežiūros instrukcijos, o nepasikliaukite vien pavadinimu ar reklaminiu aprašymu. Jei medžiaga bus naudojama intensyviai, verta apžiūrėti didesnį pavyzdį ir išbandyti jį realiame apšvietime.",
      "Antras kriterijus – taisomumas ir prieinamumas. Natūralus medis gali būti atnaujinamas, kai kurie akmens paviršiai – restauruojami, o atskiros grindlentės ar apdailos plokštės – pakeičiamos. Pasidomėkite, ar po kelerių metų galėsite gauti tokio paties gaminio atsarginių dalių. Vienkartinis, bet sunkiai pakeičiamas sprendimas nebūtinai bus tvaresnis už paprastą, lengvai remontuojamą alternatyvą.",
      "Natūralios medžiagos sensta skirtingai. Medis gali keisti atspalvį ir įgyti naudojimo žymių, o natūralaus akmens raštas iš prigimties bus nevienodas. Tai nebūtinai trūkumas – svarbu iš anksto suprasti, kokio paviršiaus išvaizdos tikėtis po kelerių metų. Jei jums artima lygi, nekintanti apdaila, parinkite kitą paviršių, kurio priežiūra atitinka lūkesčius.",
      "Tvarumą lemia ne tik žaliava, bet ir visas sprendimo gyvavimo ciklas: transportavimo atstumas, gamintojo skaidrumas, sertifikatai, montavimo būdas ir galimybė medžiagą pakartotinai panaudoti. Rinkitės tiekėjus, kurie pateikia aiškią informaciją, ir venkite nepatikrintų ekologinių teiginių.",
      "Palyginkite kelis pavyzdžius vietoje, pasižymėkite realias eksploatacijos sąlygas ir atsižvelkite į priežiūros laiką. Tinkama medžiaga yra ta, kuri ne tik gražiai atrodo šiandien, bet ir išlieka praktiška jums.",
      "Galiausiai vertinkite medžiagą visame interjero kontekste: jos spalva ir faktūra kinta priklausomai nuo šviesos, gretimų paviršių bei patalpos proporcijų. Paprašykite pavyzdį apžiūrėti būtent tame kambaryje, kuriame jis bus naudojamas, ir skirkite laiko kelių alternatyvų palyginimui. Apgalvotas pasirinkimas leidžia išvengti vienadienių tendencijų ir kuria harmoningą, prižiūrėti nesudėtingą erdvę.",
    ],
  },
  {
    title: "Kokius klausimus užduoti prieš pradedant remontą?",
    category: "Biudžetas · darbų planas",
    readingTime: "2 min. skaitymo",
    paragraphs: [
      "Remonto pradžioje lengva susitelkti į įkvepiančius vaizdus, tačiau sklandžią eigą labiausiai lemia aiškūs atsakymai į praktinius klausimus. Prieš pasirašydami sutartis ar užsakydami medžiagas, skirkite laiko darbų riboms, terminams ir atsakomybėms aptarti.",
      "Pirmiausia paklauskite: kokia yra tiksli projekto darbų apimtis ir kas joje neįtraukta? Išsiaiškinkite, ar sąmatoje numatyti paruošiamieji darbai, išvežimas, pristatymas, montavimas, pajungimas ir baigiamasis valymas. Paprašykite atskirai pažymėti, kurios sumos yra preliminarios, o kurios jau patvirtintos tiekėjų pasiūlymais.",
      "Antras klausimas – kas priima sprendimus ir kaip jie dokumentuojami? Sutarkite, kas tvirtina medžiagas, kaip fiksuojami pakeitimai ir per kiek laiko rangovas pateikia papildomų darbų kainą. Žodinis susitarimas statybvietėje vėliau gali būti suprastas skirtingai, todėl svarbiausias detales verta patvirtinti raštu.",
      "Pasidomėkite darbų grafiku: kokia darbų seka, kurios užduotys priklauso viena nuo kitos, kada reikia užsakyti baldus ar šviestuvus ir kiek laiko skiriama medžiagų pristatymui? Iš anksto įvardykite rizikas, pavyzdžiui, nepatvirtintą pastato planą ar ilgą gamybos terminą. Realistiškas grafikas numato ne tik optimistinę, bet ir galimų vėlavimų eigą.",
      "Taip pat paklauskite, kas tikrina darbų kokybę ir kaip fiksuojami defektai. Sutarkite dėl vizitų, tarpinių etapų priėmimo, nuotraukų, garantijų ir atsakingų kontaktų. Jei dirba keli rangovai, iš anksto nustatykite, kas koordinuoja jų eiliškumą ir sprendžia persidengiančias užduotis.",
      "Galiausiai pasilikite rezervą nenumatytoms aplinkybėms. Jis nėra planavimo nesėkmė – tai atsakingo biudžeto dalis. Užduokite klausimus dabar, kai sprendimus dar galima ramiai suderinti; tai dažnai padeda sutaupyti laiko ir išvengti bereikalingo streso.",
      "Prieš darbų pradžią visus susitarimus sudėkite į vieną lengvai pasiekiamą vietą: patvirtintus brėžinius, medžiagų specifikacijas, kontaktus, grafiką ir pakeitimų istoriją. Pažymėkite, kas turi teisę patvirtinti papildomas išlaidas, kad sprendimai nebūtų priimami be jūsų žinios. Aiškus dokumentavimas saugo ir užsakovą, ir darbus atliekančią komandą, o kilus klausimams leidžia greitai patikrinti, dėl ko buvo sutarta.",
    ],
  },
];

const articleDialog = document.querySelector("#article-dialog");
document.querySelectorAll(".article-open").forEach((button) => {
  button.addEventListener("click", () => {
    const article = articles[Number(button.dataset.article)];
    if (!article) return;
    document.querySelector("#article-category").textContent = article.category;
    document.querySelector("#article-title").textContent = article.title;
    document.querySelector("#article-reading-time").textContent = article.readingTime;
    const articleBody = document.querySelector("#article-body");
    articleBody.replaceChildren(...article.paragraphs.map((text) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      return paragraph;
    }));
    articleDialog.showModal();
    document.body.classList.add("dialog-open");
  });
});
articleDialog.querySelector(".dialog-close").addEventListener("click", () => articleDialog.close());
articleDialog.addEventListener("close", () => document.body.classList.remove("dialog-open"));
articleDialog.addEventListener("click", (event) => {
  if (event.target === articleDialog) articleDialog.close();
});
document.querySelector("#article-contact").addEventListener("click", () => articleDialog.close());

const revealElements = [...document.querySelectorAll(".reveal")];
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element, index) => {
    if (element.classList.contains("project-card")) {
      element.style.setProperty("--reveal-delay", `${(index % 2) * 90}ms`);
    }
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const fieldRules = [
  { name: "name", errorId: "name-error", validate: (value) => value.trim().length >= 2, message: "Įrašykite bent 2 simbolių vardą." },
  { name: "email", errorId: "email-error", validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), message: "Įrašykite galiojantį el. pašto adresą." },
  { name: "projectType", errorId: "project-type-error", validate: (value) => value !== "", message: "Pasirinkite projekto tipą." },
  { name: "area", errorId: "area-error", optional: true, validate: (value) => value === "" || (Number(value) >= 1 && Number(value) <= 10000), message: "Plotas turi būti nuo 1 iki 10 000 m²." },
  { name: "city", errorId: "city-error", optional: true, validate: (value) => value.trim().length <= 80, message: "Vietos pavadinimas per ilgas." },
  { name: "message", errorId: "message-error", validate: (value) => value.trim().length >= 10, message: "Žinutę turi sudaryti bent 10 simbolių." },
  { name: "privacyConsent", errorId: "privacy-consent-error", validate: (_, field) => field.checked, message: "Pažymėkite sutikimą, kad galėtume atsakyti į užklausą." },
];

fieldRules.forEach(({ name, errorId }) => {
  const field = contactForm.elements.namedItem(name);
  field.addEventListener("input", () => {
    field.removeAttribute("aria-invalid");
    document.getElementById(errorId).textContent = "";
    formStatus.textContent = "";
    formStatus.classList.remove("is-error");
  });
  field.addEventListener("change", () => {
    field.removeAttribute("aria-invalid");
    document.getElementById(errorId).textContent = "";
  });
});

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  formStatus.textContent = "";
  formStatus.classList.remove("is-error");
  let firstInvalidField;

  fieldRules.forEach(({ name, errorId, validate, message }) => {
    const field = contactForm.elements.namedItem(name);
    const valid = validate(field.value, field);
    field.setAttribute("aria-invalid", String(!valid));
    document.getElementById(errorId).textContent = valid ? "" : message;
    if (!valid && !firstInvalidField) firstInvalidField = field;
  });

  if (firstInvalidField) {
    formStatus.textContent = "Patikrinkite pažymėtus laukus ir bandykite dar kartą.";
    formStatus.classList.add("is-error");
    firstInvalidField.focus();
    return;
  }

  if (contactForm.elements.namedItem("_gotcha").value.trim()) {
    formStatus.textContent = "Užklausos duomenų patikrinti nepavyko. Atnaujinkite puslapį ir bandykite dar kartą.";
    formStatus.classList.add("is-error");
    return;
  }

  if (!/^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(SITE_CONFIG.formspreeEndpoint)) {
    formStatus.textContent = "Forma dar nesukonfigūruota. Studija turi įrašyti savo „Formspree“ formos adresą.";
    formStatus.classList.add("is-error");
    return;
  }

  const submitButton = contactForm.querySelector('[type="submit"]');
  submitButton.disabled = true;
  formStatus.textContent = "Siunčiama…";
  try {
    const response = await fetch(SITE_CONFIG.formspreeEndpoint, {
      method: "POST",
      body: new FormData(contactForm),
      headers: { Accept: "application/json" },
    });
    if (!response.ok) {
      formStatus.textContent = "Užklausos išsiųsti nepavyko. Patikrinkite formos nustatymus arba susisiekite el. paštu.";
      formStatus.classList.add("is-error");
      return;
    }

    formStatus.textContent = "Ačiū – jūsų užklausa išsiųsta. Susisieksime per dvi darbo dienas.";
    contactForm.reset();
    contactForm.querySelectorAll("[aria-invalid]").forEach((field) => field.removeAttribute("aria-invalid"));
    fieldRules.forEach(({ errorId }) => { document.getElementById(errorId).textContent = ""; });
  } catch (error) {
    formStatus.textContent = "Nepavyko prisijungti prie formos paslaugos. Patikrinkite interneto ryšį ir bandykite dar kartą.";
    formStatus.classList.add("is-error");
    console.error("Nepavyko išsiųsti kontaktinės formos per Formspree.", error);
  } finally {
    submitButton.disabled = false;
  }
});

const estimatorForm = document.querySelector("#estimator-form");
const estimatorStatus = document.querySelector("#estimator-status");
const estimatorResult = document.querySelector("#estimator-result");
const estimatorContactButton = document.querySelector("#estimator-contact-button");
estimatorForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const object = document.querySelector("#estimate-object");
  const packageField = document.querySelector("#estimate-package");
  const area = document.querySelector("#estimate-area");
  const city = document.querySelector("#estimate-city");
  const budget = document.querySelector("#estimate-budget");
  const invalid = [
    [object, object.value !== ""],
    [packageField, packageField.value !== ""],
    [area, Number(area.value) >= 1 && Number(area.value) <= 10000],
    [city, city.value.trim().length > 0],
    [budget, budget.value !== ""],
  ].find(([, valid]) => !valid);

  [object, packageField, area, city, budget].forEach((field) => {
    const valid = field === area ? Number(field.value) >= 1 && Number(field.value) <= 10000 : field.value.trim() !== "";
    field.setAttribute("aria-invalid", String(!valid));
  });

  if (invalid) {
    estimatorStatus.textContent = "Užpildykite visus laukus, kad galėtume paruošti užklausą.";
    estimatorResult.hidden = true;
    estimatorContactButton.hidden = true;
    invalid[0].focus();
    return;
  }

  const rate = PRICING_RATES[object.value]?.[packageField.value];
  if (!rate) {
    estimatorStatus.textContent = "Šiam objekto ir paslaugos deriniui kainos intervalas dar nesukonfigūruotas. Parašykite mums dėl individualaus pasiūlymo.";
    estimatorResult.hidden = true;
    estimatorContactButton.hidden = true;
    return;
  }

  const areaValue = Number(area.value);
  const money = new Intl.NumberFormat("lt-LT", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  });
  estimatorResult.textContent = `Nuo ${money.format(areaValue * rate.min)} iki ${money.format(areaValue * rate.max)} · apie ${money.format(rate.min)}–${money.format(rate.max)} / m²`;
  estimatorResult.hidden = false;
  estimatorContactButton.hidden = false;
  estimatorStatus.textContent = "Orientacinis intervalas apskaičiuotas pagal šiuo metu svetainėje sukonfigūruotus tarifus.";
});

estimatorContactButton.addEventListener("click", () => {
  const object = document.querySelector("#estimate-object");
  const packageField = document.querySelector("#estimate-package");
  const area = document.querySelector("#estimate-area");
  const city = document.querySelector("#estimate-city");
  const budget = document.querySelector("#estimate-budget");
  const typeMap = {
    butas: "Butas",
    house: "Privatus namas",
    commercial: "Komercinė erdvė",
  };
  const packageMap = {
    full: "Pilnas projektas",
    technical: "Techninis projektas",
    supervision: "Autorinė priežiūra",
    consultation: "Konsultacija",
  };
  contactForm.elements.namedItem("projectType").value = typeMap[object.value];
  contactForm.elements.namedItem("servicePackage").value = packageMap[packageField.value];
  contactForm.elements.namedItem("area").value = area.value;
  contactForm.elements.namedItem("city").value = city.value.trim();
  contactForm.elements.namedItem("budget").value = budget.value;
  const message = contactForm.elements.namedItem("message");
  message.value = `Norėčiau individualaus pasiūlymo.\nObjekto tipas: ${object.value}.\nPaslaugų paketas: ${packageField.value}.\nPlotas: ${area.value} m².\nVieta: ${city.value.trim()}.\nNumatomas biudžetas: ${budget.value}.`;
  estimatorStatus.textContent = "Duomenys paruošti. Pridėkite vardą ir el. paštą kontaktų formoje.";
  document.querySelector("#kontaktai").scrollIntoView({ behavior: "smooth" });
  contactForm.elements.namedItem("name").focus({ preventScroll: true });
});

estimatorForm.querySelectorAll("input, select").forEach((field) => {
  field.addEventListener("input", () => field.removeAttribute("aria-invalid"));
  field.addEventListener("change", () => field.removeAttribute("aria-invalid"));
});

document.querySelectorAll(".package-select").forEach((button) => {
  button.addEventListener("click", () => {
    contactForm.elements.namedItem("servicePackage").value = button.dataset.package;
    document.querySelector("#kontaktai").scrollIntoView({ behavior: "smooth" });
    contactForm.elements.namedItem("name").focus({ preventScroll: true });
  });
});

document.querySelectorAll("[data-inquiry-type]").forEach((link) => {
  link.addEventListener("click", () => {
    contactForm.elements.namedItem("projectType").value = link.dataset.inquiryType;
  });
});

const quizQuestions = [...document.querySelectorAll(".quiz-question")];
const quizChoices = [];
let quizStep = 0;
const quizStyles = {
  natural: {
    title: "Natūralus minimalizmas",
    description: "Jums artimos ramios spalvos, natūralios tekstūros ir paprasti, funkcionalūs sprendimai. Ieškokite balanso tarp šviesos, medžio ir laisvos erdvės.",
  },
  modern: {
    title: "Šiuolaikinė ramybė",
    description: "Jus traukia aiški struktūra, švarios linijos ir apgalvotas funkcionalumas. Charakterį gali suteikti viena kokybiška medžiaga ar išraiškinga detalė.",
  },
  classic: {
    title: "Šiuolaikinė klasika",
    description: "Vertinate jaukumą ir laikui nepavaldžias formas. Derinkite šiltas medžiagas, subtilias detales ir šiuolaikišką planavimą.",
  },
};

function renderQuizStep() {
  quizQuestions.forEach((question, index) => {
    question.hidden = index !== quizStep;
  });
  document.querySelector("#quiz-progress-bar").style.width = `${(quizStep / quizQuestions.length) * 100}%`;
  document.querySelector("#quiz-step-label").textContent = `${quizStep + 1} klausimas iš ${quizQuestions.length}`;
}

document.querySelectorAll(".quiz-option").forEach((option) => {
  option.addEventListener("click", () => {
    quizChoices[quizStep] = option.dataset.style;
    quizStep += 1;
    if (quizStep < quizQuestions.length) {
      renderQuizStep();
      return;
    }

    const scores = quizChoices.reduce((result, style) => {
      result[style] = (result[style] || 0) + 1;
      return result;
    }, {});
    const winningStyle = Object.keys(scores).sort((a, b) => scores[b] - scores[a])[0];
    document.querySelector("#quiz-result-title").textContent = quizStyles[winningStyle].title;
    document.querySelector("#quiz-result-description").textContent = quizStyles[winningStyle].description;
    quizQuestions.forEach((question) => { question.hidden = true; });
    document.querySelector("#quiz-result").hidden = false;
    document.querySelector("#quiz-progress-bar").style.width = "100%";
    document.querySelector("#quiz-step-label").textContent = "Rezultatas";
  });
});

document.querySelector("#quiz-restart").addEventListener("click", () => {
  quizChoices.length = 0;
  quizStep = 0;
  document.querySelector("#quiz-result").hidden = true;
  renderQuizStep();
});

document.querySelector("#quiz-contact").addEventListener("click", () => {
  const result = document.querySelector("#quiz-result-title").textContent;
  contactForm.elements.namedItem("message").value = `Atlikau interjero stiliaus testą. Mano artimiausia kryptis: ${result}. Norėčiau aptarti savo projektą.`;
});

document.querySelector("#portal-demo-button").addEventListener("click", () => {
  document.querySelector("#portal-demo-status").textContent = "Tai tik vaizdinis maketas – tikro prisijungimo, failų ar klientų duomenų saugojimo prototipe nėra. Tam reikalingas saugus serveris ir individuali prieiga.";
});

const privacyDialog = document.querySelector("#privacy-dialog");
const cookieBanner = document.querySelector("#cookie-banner");
const analyticsConsent = document.querySelector("#analytics-consent");
const marketingConsent = document.querySelector("#marketing-consent");
const cookieKey = "forma-cookie-preferences";

function openPrivacyDialog() {
  privacyDialog.showModal();
}

document.querySelectorAll("[data-open-privacy]").forEach((button) => button.addEventListener("click", openPrivacyDialog));
document.querySelector("#close-privacy").addEventListener("click", () => privacyDialog.close());
privacyDialog.querySelector(".dialog-close").addEventListener("click", () => privacyDialog.close());

privacyDialog.addEventListener("click", (event) => {
  if (event.target === privacyDialog) privacyDialog.close();
});

function saveCookiePreferences(analytics, marketing) {
  try {
    cookiePreferences = {
      necessary: true,
      analytics,
      marketing,
      savedAt: new Date().toISOString(),
    };
    localStorage.setItem(cookieKey, JSON.stringify(cookiePreferences));
    cookieBanner.hidden = true;
    privacyDialog.close();
    updateAnalyticsConsent();
  } catch (error) {
    const cookieStatus = document.querySelector("#cookie-status");
    cookieStatus.textContent = "Naršyklė neleido išsaugoti pasirinkimo. Galite tęsti, tačiau pasirinkimą reikės nustatyti iš naujo.";
    cookieStatus.classList.add("is-error");
    console.error("Nepavyko išsaugoti slapukų pasirinkimo naršyklėje.", error);
  }
}

document.querySelector("#cookie-necessary").addEventListener("click", () => saveCookiePreferences(false, false));
document.querySelector("#save-cookie-preferences").addEventListener("click", () => {
  saveCookiePreferences(analyticsConsent.checked, marketingConsent.checked);
});
document.querySelector("#cookie-customize").addEventListener("click", openPrivacyDialog);
document.querySelector("#cookie-settings-button").addEventListener("click", openPrivacyDialog);

let cookiePreferences;
try {
  const storedPreferences = localStorage.getItem(cookieKey);
  if (storedPreferences) cookiePreferences = JSON.parse(storedPreferences);
} catch (error) {
  console.error("Nepavyko perskaityti slapukų pasirinkimo iš naršyklės.", error);
}
if (cookiePreferences && typeof cookiePreferences.analytics === "boolean" && typeof cookiePreferences.marketing === "boolean") {
  analyticsConsent.checked = cookiePreferences.analytics;
  marketingConsent.checked = cookiePreferences.marketing;
} else {
  window.setTimeout(() => { cookieBanner.hidden = false; }, 700);
}

function updateAnalyticsConsent() {
  const consentGranted = cookiePreferences?.analytics === true;
  if (window.gtag) {
    window.gtag("consent", "update", {
      analytics_storage: consentGranted ? "granted" : "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
  }
  if (!consentGranted) {
    window.clarity?.("consent", false);
    return;
  }

  if (/^G-[A-Z0-9]+$/.test(SITE_CONFIG.googleAnalyticsId) && !document.querySelector("[data-consent-analytics='ga']")) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", SITE_CONFIG.googleAnalyticsId, { anonymize_ip: true });
    const analyticsScript = document.createElement("script");
    analyticsScript.async = true;
    analyticsScript.dataset.consentAnalytics = "ga";
    analyticsScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(SITE_CONFIG.googleAnalyticsId)}`;
    document.head.append(analyticsScript);
  }

  if (/^[A-Za-z0-9]{6,20}$/.test(SITE_CONFIG.microsoftClarityId) && !document.querySelector("[data-consent-analytics='clarity']")) {
    window.clarity = window.clarity || function clarity() {
      (window.clarity.q = window.clarity.q || []).push(arguments);
    };
    const clarityScript = document.createElement("script");
    clarityScript.async = true;
    clarityScript.dataset.consentAnalytics = "clarity";
    clarityScript.src = `https://www.clarity.ms/tag/${encodeURIComponent(SITE_CONFIG.microsoftClarityId)}`;
    document.head.append(clarityScript);
  }
}

updateAnalyticsConsent();

function setSignupStatus(status, message, isError = false) {
  status.textContent = message;
  status.classList.toggle("is-error", isError);
}

async function submitLeadForm(form, status, type) {
  const email = form.querySelector('input[type="email"]');
  const consent = form.querySelector('input[name="consent"]');
  if (!email.checkValidity() || !consent.checked) {
    setSignupStatus(status, "Įrašykite galiojantį el. pašto adresą ir pažymėkite sutikimą.", true);
    (!email.checkValidity() ? email : consent).focus();
    return;
  }
  if (form.elements.namedItem("_gotcha").value.trim()) {
    setSignupStatus(status, "Pateikti formos duomenys netinkami.", true);
    return;
  }
  if (!/^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(SITE_CONFIG.formspreeEndpoint)) {
    setSignupStatus(status, "Prenumeratos forma dar nesukonfigūruota. Studija turi nustatyti „Formspree“ formos adresą.", true);
    return;
  }

  const submitButton = form.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  setSignupStatus(status, "Siunčiama…");
  const data = new FormData(form);
  data.set("_subject", type === "guide" ? "Naujakurio gido užklausa" : "Naujienlaiškio prenumerata");
  data.set("form_type", type);
  try {
    const response = await fetch(SITE_CONFIG.formspreeEndpoint, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    });
    if (!response.ok) {
      setSignupStatus(status, "Pateikti užklausos nepavyko. Patikrinkite nustatymus arba bandykite vėliau.", true);
      return;
    }

    if (type === "guide") {
      setSignupStatus(status, "Ačiū! Gidas paruoštas atsisiųsti.");
      const download = document.createElement("a");
      download.href = SITE_CONFIG.guidePdfUrl;
      download.download = "naujakurio-gidas.pdf";
      download.className = "text-link";
      download.textContent = "Atsisiųsti PDF gidą";
      status.append(document.createElement("br"), download);
    } else {
      setSignupStatus(status, "Ačiū – jūsų prenumerata patvirtinta.");
    }
    form.reset();
  } catch (error) {
    setSignupStatus(status, "Nepavyko prisijungti prie formos paslaugos. Patikrinkite interneto ryšį ir bandykite dar kartą.", true);
    console.error(`Nepavyko išsiųsti ${type} formos per Formspree.`, error);
  } finally {
    submitButton.disabled = false;
  }
}

const newsletterForm = document.querySelector("#newsletter-form");
const guideForm = document.querySelector("#guide-form");
newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  submitLeadForm(newsletterForm, document.querySelector("#newsletter-status"), "newsletter");
});
guideForm.addEventListener("submit", (event) => {
  event.preventDefault();
  submitLeadForm(guideForm, document.querySelector("#guide-status"), "guide");
});

const calendlyLink = document.querySelector(".calendly-link");
const calendlyFrame = document.querySelector("#calendly-frame");
if (/^https:\/\/calendly\.com\/[A-Za-z0-9/_-]+$/.test(SITE_CONFIG.calendlyUrl)) {
  calendlyLink.href = SITE_CONFIG.calendlyUrl;
  calendlyLink.removeAttribute("aria-disabled");
  calendlyLink.textContent = "Atidaryti rezervavimo kalendorių";
  calendlyLink.addEventListener("click", (event) => {
    event.preventDefault();
    calendlyFrame.src = `${SITE_CONFIG.calendlyUrl}?hide_gdpr_banner=1`;
    calendlyFrame.hidden = false;
    calendlyFrame.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
} else {
  calendlyLink.addEventListener("click", (event) => event.preventDefault());
}

const chatLauncher = document.querySelector("#chat-launcher");
const chatPanel = document.querySelector("#chat-panel");
const chatMessages = document.querySelector("#chat-messages");
const chatForm = document.querySelector("#chat-form");
const chatInput = document.querySelector("#chat-input");

function addChatMessage(text, sender) {
  const message = document.createElement("p");
  message.className = `chat-message ${sender}-message`;
  message.textContent = text;
  chatMessages.append(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function answerChat(question) {
  const query = question.toLocaleLowerCase("lt");
  if (/kain|kaina|kainuoja|biudžet/.test(query)) {
    return "Kaina priklauso nuo objekto ir paslaugos apimties. Skiltyje „Kainos“ rasite preliminarią skaičiuoklę; tikslią sąmatą pateikiame po pokalbio.";
  }
  if (/termin|trunka|laik/.test(query)) {
    return "Projektavimo trukmė priklauso nuo ploto, apimties ir derinimų. Individualų grafiką pasiūlome po pirmo pokalbio.";
  }
  if (/paslaug|projekt|brėž|vizual/.test(query)) {
    return "Teikiame pilno projektavimo, techninio projekto, autorinės priežiūros ir konsultacijų paslaugas. Apie jas daugiau skaitykite skiltyje „Paslaugos“.";
  }
  if (/miest|kur|vilni|kaun|klaipėd/.test(query)) {
    return "Dirbame Vilniuje ir kituose Lietuvos miestuose. Dalis projektavimo etapų vyksta nuotoliniu būdu.";
  }
  if (/medžiag|tvar|bald/.test(query)) {
    return "Renkamės ilgaamžes, lengvai prižiūrimas medžiagas ir projektuojame atsižvelgdami į ergonomiką bei jūsų kasdienius įpročius.";
  }
  return "Šiuo klausimu tiksliausiai atsakysime asmeniškai. Parašykite mums per kontaktų formą arba užsiregistruokite konsultacijai.";
}

function sendChatQuestion(question) {
  const text = question.trim().slice(0, 240);
  if (!text) return;
  addChatMessage(text, "user");
  addChatMessage(answerChat(text), "assistant");
}

chatLauncher.addEventListener("click", () => {
  const open = chatLauncher.getAttribute("aria-expanded") === "true";
  chatLauncher.setAttribute("aria-expanded", String(!open));
  chatPanel.hidden = open;
  if (!open) chatInput.focus();
});
document.querySelector("#chat-close").addEventListener("click", () => {
  chatPanel.hidden = true;
  chatLauncher.setAttribute("aria-expanded", "false");
  chatLauncher.focus();
});
chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  sendChatQuestion(chatInput.value);
  chatInput.value = "";
});
document.querySelectorAll("[data-chat-question]").forEach((button) => {
  button.addEventListener("click", () => sendChatQuestion(button.dataset.chatQuestion));
});

const languageSelect = document.querySelector("#language-select");
const languageStorageKey = "forma-language";
let translations = {};

function applyLanguage(language) {
  const dictionary = translations[language];
  if (!dictionary) return;
  document.documentElement.lang = language;
  document.title = dictionary["meta.title"] || document.title;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = dictionary[element.dataset.i18n];
    if (value) element.innerHTML = value;
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const value = dictionary[element.dataset.i18nAria];
    if (value) element.setAttribute("aria-label", value);
  });
  languageSelect.value = language;
  try {
    localStorage.setItem(languageStorageKey, language);
  } catch (error) {
    console.error("Nepavyko išsaugoti kalbos pasirinkimo naršyklėje.", error);
  }
}

languageSelect.addEventListener("change", () => applyLanguage(languageSelect.value));
fetch("translations.json")
  .then((response) => {
    if (!response.ok) throw new Error(`Vertimų failo nepavyko įkelti (${response.status}).`);
    return response.json();
  })
  .then((data) => {
    translations = data;
    let savedLanguage = "lt";
    try {
      const storedLanguage = localStorage.getItem(languageStorageKey);
      if (storedLanguage === "en" || storedLanguage === "lt") savedLanguage = storedLanguage;
    } catch (error) {
      console.error("Nepavyko perskaityti kalbos pasirinkimo.", error);
    }
    applyLanguage(savedLanguage);
  })
  .catch((error) => {
    languageSelect.disabled = true;
    console.error("Nepavyko įkelti svetainės vertimų.", error);
  });

