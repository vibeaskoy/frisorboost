const quotes = [
  "Du trenger ikke være perfekt. Du trenger bare å fortsette å vokse.",
  "Du skaper mer enn fine frisyrer. Du skaper gode opplevelser.",
  "Små fremskritt er også fremskritt. Stol på prosessen.",
  "Du er dyktigere enn du gir deg selv kreditt for.",
  "En ny dag gir nye muligheter til å lære, lykkes og skinne.",
  "Du fortjener den samme tålmodigheten som du gir andre.",
  "Ikke bli en bedre versjon av noen andre. Bli mer av den du egentlig er."
];
const $ = s => document.querySelector(s);
const dialog = $("#panelDialog");
const content = $("#panelContent");
let quoteIndex = Math.floor(Math.random() * quotes.length);
let timerInterval = null;
let secondsLeft = 120;
$("#dailyQuote").textContent = quotes[quoteIndex];
$("#todayLabel").textContent = new Intl.DateTimeFormat("nb-NO",{weekday:"long",day:"numeric",month:"long"}).format(new Date()).toUpperCase();
function getItems(key){try{return JSON.parse(localStorage.getItem("fb_"+key)||"[]")}catch{return []}}
function saveItems(key,items){localStorage.setItem("fb_"+key,JSON.stringify(items))}
function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200)}
const panels = {
 yourself:{title:"BOOST YOURSELF",intro:"Utvikle mennesket bak frisøren. Du trenger ikke bli noen andre – du kan bli tryggere på den du allerede er.",items:[
 ["Du er mer enn du tror","Se styrkene dine. Hva får andre ofte skryt av hos deg?"],
 ["Tankens kraft","Legg merke til tankene som holder deg tilbake, og prøv et mer støttende perspektiv."],
 ["Drøm stort, begynn smått","Velg én drøm og skriv ned det aller første steget."],
 ["Selvtillit bygges","Trygghet kommer ofte gjennom øvelse, erfaring og viljen til å prøve."],
 ["Gi slipp","Hva bruker du energi på som du faktisk kan velge å slippe?"],
 ["Takknemlighet","Skriv ned tre små ting som allerede er gode i livet ditt."],
 ["Bli hovedpersonen i ditt eget liv","Ta valg som stemmer med verdiene dine – også når de er små."]
 ]},
 motivation:{title:"BOOST MOTIVATION",intro:"Små påminnelser som kan gi mer mot, energi og arbeidsglede i hverdagen.",items:[
 ["Dagens påminnelse","Du trenger ikke ha en perfekt dag for å gjøre en god jobb."],
 ["Når du tviler","Minn deg selv på noe du har lært, mestret eller fått til."],
 ["Feir det lille","Legg merke til én ting du gjorde bra i dag – og gi deg selv kreditt."],
 ["Nytt mindset","Bytt «jeg får det ikke til» med «jeg kan øve meg på det»."]
 ]},
 customer:{title:"BOOST CUSTOMER",intro:"Gode kundeopplevelser handler om å få mennesker til å føle seg sett, hørt og trygge.",items:[
 ["Få kunden til å føle seg sett","Møt kunden med blikkontakt, et vennlig hei og et åpent spørsmål."],
 ["Lytt før du foreslår","La kunden forklare hva de ønsker. Oppsummer kort for å sjekke at du har forstått."],
 ["Trygg kommunikasjon","Forklar hva du foreslår og hvorfor. Unngå å love mer enn du kan vite."],
 ["Når kunden er misfornøyd","Lytt ferdig, anerkjenn opplevelsen og finn ut sammen hva som kan gjøres videre."],
 ["Kroppsspråk","Rolig tempo, åpen holdning og oppmerksomhet signaliserer at du har tid."]
 ]},
 business:{title:"BOOST BUSINESS",intro:"Salg med omtanke: finn behovet, vis en relevant løsning og la kunden velge uten press.",items:[
 ["Selg løsningen – ikke flasken","Knytt anbefalingen til noe kunden selv har fortalt om håret eller hverdagen."],
 ["Still ett godt spørsmål","«Hva ønsker du å få mer ut av i hårpleierutinen din?»"],
 ["Forklar hvorfor","Fortell kort hvorfor produktet kan passe til kundens behov. Vær konkret og ærlig."],
 ["Gjør det enkelt","Vis hvordan produktet brukes, og foreslå en enkel rutine kunden kan følge."],
 ["Når kunden nøler","Gi rom for å tenke. Oppsummer nytten og respekter svaret."],
 ["Dagens utfordring","Gi én kunde en personlig produktanbefaling basert på et behov kunden selv har nevnt."]
 ]},
 wellness:{title:"BOOST WELLNESS",intro:"Ta vare på kroppen og hodet i en jobb med mange inntrykk og mye ståing.",items:[
 ["Ett minutt med pust","Pust rolig inn og la utpusten være litt lengre. Gjenta uten å presse."],
 ["Senk skuldrene","Slipp armene ned langs siden og gjør tre rolige skulderrullinger."],
 ["Mikropause for hendene","Åpne og lukk hendene rolig. Beveg håndleddene mykt."],
 ["Finn balansen","Hva kan vente til senere? Hva trenger du akkurat nå?"],
 ["Avslutt arbeidsdagen","Velg et lite ritual som markerer overgangen fra jobb til fritid."]
 ]},
 together:{title:"BOOST TOGETHER",intro:"Et godt arbeidsmiljø skapes gjennom små handlinger, tydelighet og respekt – hver dag.",items:[
 ["Snakk med – ikke om","Ta opp ting direkte og respektfullt med den det gjelder."],
 ["Se kollegaen din","Tilby hjelp når du kan, og si takk når noen bidrar."],
 ["Gi gode tilbakemeldinger","Vær konkret: si hva som fungerte og hvilken forskjell det gjorde."],
 ["Trygghet i teamet","Det skal være mulig å stille spørsmål, gjøre feil og be om hjelp."],
 ["Ukentlig teamboost","Del én ting dere fikk til, og én ting dere vil gjøre litt bedre sammen."]
 ]},
 school:{title:"BOOST SCHOOL",intro:"Korte minikurs på 3–5 minutter. Lær én ting, prøv den i salongen og bygg erfaring litt etter litt.",items:[
 ["Få kunden til å føle seg sett","Start med et varmt hei. Legg bort distraksjoner, lytt aktivt og bruk kundens egne ord når du oppsummerer ønsket. Dagens utfordring: still ett åpent spørsmål før du foreslår noe."],
 ["Anbefal produkt naturlig","Ta utgangspunkt i kundens behov. Forklar hvorfor produktet kan passe, vis bruken og la kunden velge. Dagens utfordring: gi én relevant anbefaling uten å presse."],
 ["Bygg trygghet i stolen","Fortell kunden hva du gjør og hva som skjer videre. Sjekk inn underveis: «Kjennes dette riktig ut?» Dagens utfordring: gi kunden én tydelig forventningsavklaring."],
 ["Håndter en misfornøyd kunde","Lytt uten å avbryte. Anerkjenn opplevelsen, still spørsmål og avtal et realistisk neste steg. Dagens utfordring: øv på å svare rolig og løsningsorientert."],
 ["Ta initiativ med trygghet","Se etter én liten ting som kan gjøre dagen bedre for kunden eller teamet. Dagens utfordring: ta initiativ til én konkret handling."]
 ]}
};
function openPanel(kind){
 const simpleTitles={goals:"Mine mål",notes:"Mine notater",more:"Flere verktøy"};
 $("#panelEyebrow").textContent="FRISØRBOOST · DITT UNIVERS";
 $("#panelTitle").textContent=simpleTitles[kind]||panels[kind]?.title||"FRISØRBOOST";
 if(kind==="goals"||kind==="notes"){renderEditor(kind)}
 else if(panels[kind]){const p=panels[kind];content.innerHTML='<p class="muted">'+p.intro+'</p>'+p.items.map((x,i)=>'<article class="list-card"><strong>'+escapeHtml(x[0])+'</strong><p>'+escapeHtml(x[1])+'</p></article>').join("")+(kind==="yourself"?'<button class="primary-button" id="openGoals">Skriv ned et mål</button>':"");if(kind==="yourself")$("#openGoals").addEventListener("click",()=>openPanel("goals"))}
 else if(kind==="more"){content.innerHTML='<p class="muted">Dine egne verktøy for refleksjon og utvikling.</p><div class="list-card"><strong>Mine mål</strong><p>Sett en retning og skriv ned neste steg.</p><button class="text-button" id="moreGoals">Åpne mål ↗</button></div><div class="list-card"><strong>Mine notater</strong><p>Ta vare på ideer, refleksjoner og ting du vil huske.</p><button class="text-button" id="moreNotes">Åpne notater ↗</button></div>';$("#moreGoals").onclick=()=>openPanel("goals");$("#moreNotes").onclick=()=>openPanel("notes")}
 dialog.showModal();
}
function renderEditor(kind){
 const isGoal=kind==="goals",key=kind,title=isGoal?"Nytt mål":"Nytt notat",items=getItems(key);
 content.innerHTML='<form id="entryForm"><label class="field-label" for="entryTitle">'+(isGoal?"Hva vil du oppnå?":"Overskrift")+'</label><input class="field" id="entryTitle" maxlength="100" required placeholder="'+(isGoal?"Jeg vil bli tryggere i kundesamtalen":"Skriv en overskrift")+'">'+(isGoal?'<label class="field-label" for="entryDetail">Mitt neste steg</label><textarea class="field-area" id="entryDetail" placeholder="Hva kan jeg gjøre først?"></textarea><label class="field-label" for="entryDate">Når vil jeg nå målet?</label><input class="field" id="entryDate" type="date">':'<label class="field-label" for="entryCategory">Kategori</label><select class="field-select" id="entryCategory"><option>Personlig utvikling</option><option>Kunde</option><option>Salg og markedsføring</option><option>Arbeidsmiljø</option><option>Ideer</option><option>Huskeliste</option></select><label class="field-label" for="entryDetail">Notat</label><textarea class="field-area" id="entryDetail" placeholder="Skriv her ..."></textarea>')+'<button class="primary-button" type="submit">Lagre</button></form><div id="savedList"></div>';
 $("#entryForm").addEventListener("submit",e=>{e.preventDefault();const all=getItems(key);all.unshift({id:Date.now(),title:$("#entryTitle").value.trim(),detail:$("#entryDetail").value.trim(),meta:isGoal?$("#entryDate").value:$("#entryCategory").value,done:false});saveItems(key,all);renderEditor(kind);toast(isGoal?"Målet ditt er lagret":"Notatet er lagret")});
 const list=$("#savedList");if(!items.length){list.innerHTML='<p class="empty">Det du skriver her, lagres foreløpig bare på denne enheten. Synkronisering med konto og Supabase er ikke koblet til ennå.</p>';return}
 list.innerHTML='<h3>'+ (isGoal?"Dine mål":"Dine notater") +'</h3>'+items.map(x=>'<article class="list-card"><button data-delete="'+x.id+'" aria-label="Slett">×</button><strong>'+escapeHtml(x.title)+'</strong><p>'+escapeHtml(x.detail||"")+'</p><small>'+escapeHtml(x.meta||"")+'</small></article>').join("");
 list.querySelectorAll("[data-delete]").forEach(b=>b.addEventListener("click",()=>{saveItems(key,getItems(key).filter(x=>x.id!==Number(b.dataset.delete)));renderEditor(kind)}));
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
document.querySelectorAll("[data-open]").forEach(b=>b.addEventListener("click",()=>openPanel(b.dataset.open)));
document.querySelectorAll("[data-home]").forEach(b=>b.addEventListener("click",()=>{dialog.close();window.scrollTo({top:0,behavior:"smooth"})}));
$("#newQuoteButton").addEventListener("click",()=>{quoteIndex=(quoteIndex+1)%quotes.length;$("#dailyQuote").textContent=quotes[quoteIndex]});
$("#closeDialog").addEventListener("click",()=>dialog.close());
$("#pauseButton").addEventListener("click",()=>startPause());
function startPause(){
 secondsLeft=120;content.innerHTML='<p class="muted">Finn en behagelig stilling. Slipp skuldrene litt ned og la pusten gå rolig.</p><div class="timer" id="timerDisplay">02:00</div><p class="muted" style="text-align:center">To minutter til å hente deg inn.</p><button class="primary-button" id="stopTimer">Avslutt pause</button>';
 $("#panelEyebrow").textContent="BOOST WELLNESS · PUST";$("#panelTitle").textContent="Din pause";dialog.showModal();clearInterval(timerInterval);
 timerInterval=setInterval(()=>{secondsLeft--;const el=$("#timerDisplay");if(!el){clearInterval(timerInterval);return}el.textContent=String(Math.floor(secondsLeft/60)).padStart(2,"0")+":"+String(secondsLeft%60).padStart(2,"0");if(secondsLeft<=0){clearInterval(timerInterval);toast("Pausen er ferdig. Ta med deg roen videre.")}},1000);
 $("#stopTimer").addEventListener("click",()=>{clearInterval(timerInterval);dialog.close()});
}
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}))}
let deferredPrompt;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;$("#installButton").hidden=false});
$("#installButton").addEventListener("click",async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;$("#installButton").hidden=true});
