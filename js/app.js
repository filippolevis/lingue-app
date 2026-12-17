'use strict';
{
const L={
 zh:{n:'Cinese',c:'var(--zh)',goal:2000,base:15,lv:[[0,'Principiante'],[100,'HSK 1'],[250,'HSK 2'],[500,'HSK 3'],[1000,'HSK 4'],[2000,'HSK 5 · B2']],st:'Lingua difficile in costruzione'},
 es:{n:'Spagnolo',c:'var(--es)',goal:200,base:0,lv:[[0,'Parlato A1'],[40,'Parlato A2'],[110,'Parlato B1'],[200,'B2']],st:'Lingua facile in costruzione'},
 de:{n:'Tedesco',c:'var(--de)',goal:525,base:0,lv:[[0,'A2'],[250,'B1'],[525,'B2']],st:'In pausa: ascolto passivo, attiva dopo lo spagnolo'},
 en:{n:'Inglese',c:'var(--en)',goal:0,base:0,lv:[[0,'C1']],st:'Mantenimento passivo'}
};
const R=(l,m,a,h,u,ul)=>({l,m,a,h,u,ul});
const ANKI=R('zh',10,'Ripasso carte','Le carte in scadenza e 10 nuove: i minuti si registrano da soli','#ripasso','Apri il ripasso');
const DAYS=[
 [ANKI,R('zh',15,'Grammatica e frasi','Ripassa le frasi in scadenza, poi il punto consigliato','#frasi','Apri Frasi e grammatica'),R('zh',10,'Caratteri a mano','Scrittura guidata: 5 caratteri delle carte viste','#scrittura','Apri la scrittura'),R('zh',10,'Mini-test','10 frasi della settimana: traduci dall\'italiano e controlla','#test','Apri i Test')],
 [ANKI,R('zh',15,'Lezione HSK','Una lezione di Chinese Zero to Hero, con pausa e ripetizione','https://www.youtube.com/@ChineseZeroToHero/playlists','Chinese Zero to Hero'),R('zh',5,'Frasi','Costruisci 3-4 frasi con la grammatica della lezione','#frasi','Apri Frasi e grammatica')],
 [ANKI,R('zh',10,'Caratteri a mano','Scrittura guidata: 5 caratteri dalla lezione di lunedì','#scrittura','Apri la scrittura'),R('es',10,'Shadowing','Ripeti in sovrapposizione 3 minuti di Español con Juan','https://www.youtube.com/@espanolconjuan','Español con Juan')],
 [ANKI,R('zh',20,'Input comprensibile','Un video di Mandarin Corner al tuo livello, prima senza poi con sottotitoli','https://www.youtube.com/@MandarinCorner2','Mandarin Corner')],
 [ANKI,R('es',15,'Parlato','Monologo registrato di 2 minuti su un tema tech, poi riascolta','#parlato','Apri il parlato'),R('es',5,'Frasi spagnolo','Un punto di grammatica spagnola: traduci e confronta','#frasi','Apri Frasi e grammatica')],
 [ANKI,R('zh',10,'Toni e pinyin','Allenamento toni: ascolta e scegli il pinyin giusto','#toni','Apri i toni'),R('zh',10,'Lettura','Un testo breve graduato (Du Chinese gratis o Pleco)','https://duchinese.net','Du Chinese')],
 [ANKI,R('es',35,'Tandem','Videochiamata su Tandem o HelloTalk: metà in spagnolo, metà in italiano','https://www.hellotalk.com','HelloTalk')]
];
// Passi concreti per ogni attività ("Come si fa")
const STEPS={
 'Ripasso carte':['Apri Ripasso e fai prima tutte le carte in scadenza.','Poi le nuove: per ognuna leggi ad alta voce e premi Ascolta.','Sii onesto: «Di nuovo» se hai esitato più di 3 secondi.','Fermati a 10 minuti anche se restano carte: tornano domani.'],
 'Lezione HSK':['Apri Chinese Zero to Hero su YouTube e cerca la lezione indicata (playlist HSK 1).','Guardala una volta senza fermarti.','Riguardala mettendo in pausa a ogni frase e ripeti ad alta voce.','Scrivi 3-5 parole nuove: le trovi già nel mazzo HSK 1 o le aggiungi con Importa carte.'],
 'Grammatica e frasi':['Apri Pratica › Frasi e grammatica, lingua cinese.','Prima premi «Ripassa le frasi in scadenza», se c\'è.','Poi apri il punto consigliato: leggi la spiegazione, ascolta gli esempi.','Costruisci le frasi: all\'inizio riordini le parole, poi le scrivi da solo.','Per approfondire un punto: Chinese Grammar Wiki, livello A1.'],
 'Frasi':['Apri Pratica › Frasi e grammatica.','Scegli il punto più vicino a quello che hai visto nella lezione (o il consigliato).','Fai 3-4 frasi. Se sbagli, leggi bene la soluzione e ascoltala.'],
 'Frasi spagnolo':['Apri Pratica › Frasi e grammatica e scegli spagnolo.','Fai il punto consigliato: traduci, poi confronta con la soluzione.','Se la tua frase è diversa ma corretta, premi «Il mio era giusto».'],
 'Caratteri a mano':['Apri Pratica › Caratteri.','Fai 5 caratteri: ognuno finché lo scrivi senza errori.','Se sbagli l\'ordine dei tratti, premi «Mostra i tratti» e rifallo.'],
 'Mini-test':['Prendi 10 frasi dalle lezioni della settimana.','Coprile, guarda solo l\'italiano e dille in cinese ad alta voce.','Controlla e segna in Test quante ne hai fatte giuste (es. 7/10).'],
 'Input comprensibile':['Apri Mandarin Corner e scegli un video «beginner» o «HSK 1-2» di 5-10 minuti.','Prima visione senza sottotitoli: capisci il senso, non ogni parola.','Seconda visione con sottotitoli cinesi e pinyin.','Una parola utile? Aggiungila al ripasso.'],
 'Shadowing':['Apri un video di Español con Juan.','Scegli 3 minuti e ripeti in sovrapposizione, mezzo secondo dopo di lui.','Imita ritmo e intonazione, non solo le parole. Rifallo 2-3 volte.'],
 'Parlato':['Apri Pratica › Parlato e scegli spagnolo: parti dal tuo livello (all\'inizio il livello 1, una frase sola).','Ascolta la domanda e la risposta modello, ripetila 2 volte ad alta voce.','Registra la tua risposta, riascoltala e datti un voto da 1 a 5.','Rifai 4-5 domande diverse. Quando per 3 volte ti dai 4 o 5, l\'app ti propone il livello successivo.'],
 'Parlato guidato':['Apri Pratica › Parlato, spagnolo, al tuo livello.','Fai 3-4 domande: ascolta, ripeti il modello, registra, riascolta.'],
 'Vocali su HelloTalk':['Su HelloTalk scrivi a un madrelingua spagnolo che studia italiano.','Manda 3 vocali brevi usando le frasi del parlato guidato (Me llamo..., Trabajo en..., Me gusta...).','Ascolta le sue risposte anche 2-3 volte: non devi rispondere subito.'],
 'Ascolto attivo':['Apri Dreaming Spanish e scegli un video di livello Beginner.','Quando capisci una frase intera, metti in pausa e ripetila ad alta voce.','Niente sottotitoli italiani.'],
 'Toni e pinyin':['Apri Pratica › Toni e fai 15-20 parole.','Quando sbagli, riascolta lentamente e ripeti la parola ad alta voce 3 volte.','Attenzione ai due terzi toni di fila: il primo diventa secondo.'],
 'Lettura':['Apri Du Chinese (le lezioni gratuite) o il lettore di Pleco, livello HSK 1.','Leggi un testo breve ad alta voce.','Tocca solo le parole che non capisci e salvane al massimo 3.'],
 'Tandem':['Su Tandem o HelloTalk cerca un madrelingua spagnolo che studia italiano.','Videochiamata di 35 minuti: 15 in spagnolo, 15 in italiano, 5 per le correzioni.','Prepara 3 domande su un tema tech prima della chiamata.','Alla fine chiedi di scriverti le 3 correzioni più importanti.'],
 'Recupero spagnolo':['10 minuti di shadowing con Español con Juan,','oppure un vocale di 2 minuti a un partner di HelloTalk.']
};
// Se hai tempo extra: in ordine di utilità
const EXTRA=[
 [R('zh',10,'Altre carte nuove','Alza di 5 le nuove al giorno solo per oggi, se il ripasso è a zero','#ripasso','Apri il ripasso'),R('es',15,'Dreaming Spanish','Un video «Intermediate» su un tema che ti interessa','https://www.dreaming.com','Dreaming Spanish'),R('de',10,'Easy German','Un episodio di strada con sottotitoli tedeschi','https://www.youtube.com/@EasyGerman','Easy German')],
 [R('zh',10,'Diario in cinese','5 frasi con la grammatica della settimana','#diario','Apri il diario'),R('zh',10,'Riguarda la lezione','Ripeti la lezione di oggi a velocità 0,75 e fai shadowing','https://www.youtube.com/@ChineseZeroToHero/playlists','Chinese Zero to Hero'),R('zh',10,'Toni','Altre 20 parole di toni','#toni','Apri i toni'),R('es',15,'Xataka','Un video tech in spagnolo','https://www.youtube.com/@xataka','Xataka')],
 [R('zh',15,'Mandarin Corner','Un video breve per principianti, solo ascolto','https://www.youtube.com/@MandarinCorner2','Mandarin Corner'),R('es',10,'Parlato','Un monologo di 2 minuti','#parlato','Apri il parlato'),R('zh',10,'Scrittura','Altri 5 caratteri','#scrittura','Apri la scrittura')],
 [R('zh',10,'Ripasso in ascolto','Ripasso in modo «Ascoltare»','#ripasso','Apri il ripasso'),R('es',15,'Hoy Hablamos','Un episodio breve, poi riassumilo ad alta voce','https://www.hoyhablamos.com','Hoy Hablamos'),R('de',10,'Nicos Weg','Un episodio del corso gratuito DW','https://www.youtube.com/@dwlearngerman','DW Deutsch lernen'),R('de',5,'Parlato tedesco','Due-tre domande al tuo livello (scegli Tedesco)','#parlato','Apri il parlato')],
 [R('zh',15,'Lezione HSK','Anticipa la prossima lezione di Chinese Zero to Hero','https://www.youtube.com/@ChineseZeroToHero/playlists','Chinese Zero to Hero'),R('es',10,'Carte di spagnolo','Ripasso del mazzo «primi passi»: leggi ogni frase ad alta voce','#ripasso','Apri il ripasso'),R('zh',10,'Toni','Altre 20 parole di toni','#toni','Apri i toni')],
 [R('zh',15,'Mandarin Corner','Un video tech o di vita quotidiana, con sottotitoli','https://www.youtube.com/@MandarinCorner2','Mandarin Corner'),R('es',20,'Tandem extra','Una chiamata breve o messaggi vocali su HelloTalk','https://www.hellotalk.com','HelloTalk'),R('de',15,'Easy German','Un episodio podcast nei momenti morti','https://www.easygerman.org/podcast','Easy German')],
 [R('es',15,'Diario','Scrivi 5-8 frasi su un tema e fattele correggere su HelloTalk','#diario','Apri il diario'),R('zh',15,'Ripasso settimana','Riguarda gli appunti e rifai le carte sbagliate','#ripasso','Apri il ripasso'),R('es',15,'Dreaming Spanish','Un video su un tema che ti interessa','https://www.dreaming.com','Dreaming Spanish'),R('en',20,'Inglese tech','Un episodio di Hard Fork o Acquired','https://www.youtube.com/@hardfork','Hard Fork')]
];
const CH={ // canali di ascolto, link verificati
 zh:[['Chinese Zero to Hero','https://www.youtube.com/@ChineseZeroToHero/playlists'],['Mandarin Corner','https://www.youtube.com/@MandarinCorner2']],
 es:[['Dreaming Spanish','https://www.dreaming.com'],['Español con Juan','https://www.youtube.com/@espanolconjuan'],['Hoy Hablamos','https://www.hoyhablamos.com'],['Xataka','https://www.youtube.com/@xataka']],
 de:[['Easy German','https://www.youtube.com/@EasyGerman'],['Easy German Podcast','https://www.easygerman.org/podcast'],['DW Deutsch lernen','https://www.youtube.com/@dwlearngerman']],
 en:[['Hard Fork','https://www.youtube.com/@hardfork'],['Acquired','https://www.acquired.fm']]
};
// servizi esterni: ovunque un passo li nomina, compare un bottone (link verificati)
const EXT=[[/HelloTalk/,'HelloTalk','https://www.hellotalk.com'],[/\bTandem\b/,'Tandem','https://tandem.net'],[/Du Chinese/,'Du Chinese','https://duchinese.net'],[/Pleco/,'Pleco','https://www.pleco.com'],[/Chinese Grammar Wiki/,'Chinese Grammar Wiki','https://resources.allsetlearning.com/chinese/grammar/Main_Page'],[/Chinese Zero to Hero/,'Chinese Zero to Hero','https://www.youtube.com/@ChineseZeroToHero/playlists'],[/Mandarin Corner/,'Mandarin Corner','https://www.youtube.com/@MandarinCorner2'],[/Español con Juan/,'Español con Juan','https://www.youtube.com/@espanolconjuan'],[/Dreaming Spanish/,'Dreaming Spanish','https://www.dreaming.com'],[/Hoy Hablamos/,'Hoy Hablamos','https://www.hoyhablamos.com'],[/Xataka/,'Xataka','https://www.youtube.com/@xataka'],[/Easy German/,'Easy German','https://www.youtube.com/@EasyGerman'],[/Nicos Weg|\bDW\b/,'DW Deutsch lernen','https://www.youtube.com/@dwlearngerman'],[/Hard Fork/,'Hard Fork','https://www.youtube.com/@hardfork'],[/Acquired/,'Acquired','https://www.acquired.fm']];
const extBtns=(txt,skip)=>EXT.filter(([re,n,u])=>re.test(txt)&&!(skip||'').includes(u)&&!(skip||'').includes(n)).map(([re,n,u])=>`<a class="btn" href="${u}" target="_blank" rel="noopener">${esc(n)} ↗</a>`).join('');
const goBtn=(a,fill)=>a.u?`<a class="btn${fill?' fill':''}" href="${a.u}"${a.u[0]==='#'?'':' target="_blank" rel="noopener"'}>${a.u[0]==='#'?esc(a.ul||'Inizia'):esc(a.ul)+' ↗'}</a>`:'';
const chBtns=l=>CH[l].map(([n,u])=>`<a class="btn" href="${u}" target="_blank" rel="noopener">${esc(n)} ↗</a>`).join('');
const PASS=['zh','zh','es','zh','de','zh','en'];
const PASSHINT={zh:'Cinese: riascolta la lezione della settimana o un video di Mandarin Corner',es:'Spagnolo: Hoy Hablamos, Dreaming Spanish o Xataka',de:'Tedesco: Easy German o i video lenti di DW',en:'Inglese: un episodio di Hard Fork o Acquired'};
const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parse=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const KEY='lingue-v1';
let S={logs:{},tests:{},meta:{base:{},self:{}}};
try{const c=JSON.parse(localStorage.getItem(KEY));if(c)S=Object.assign(S,c)}catch(e){}
const saveLocal=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
let db=null;
const toast=t=>{const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),1800)};

async function put(coll,obj){
 S[coll][obj.id]=obj;saveLocal();render();
 if(db){try{await db.doc(coll+'/'+obj.id).set(obj)}catch(e){toast('Non salvato online: '+(e.message||e))}}
}
async function del(coll,id){
 delete S[coll][id];saveLocal();render();
 if(db){try{await db.doc(coll+'/'+id).delete()}catch(e){toast('Non cancellato online')}}
}
async function putMeta(){
 saveLocal();render();
 if(db){try{await db.doc('meta/settings').set(S.meta)}catch(e){toast('Impostazioni non salvate online')}}
}

const logs=()=>Object.values(S.logs);
const base=l=>+(S.meta.base?.[l]??L[l].base)||0;
const eff=(arr)=>arr.reduce((s,x)=>s+(x.t==='p'?x.m/2:x.m),0)/60;
function level(l,h){let r=L[l].lv[0][1];for(const[t,n]of L[l].lv)if(h>=t)r=n;return r}
function monday(d){const x=new Date(d);const w=(x.getDay()+6)%7;x.setDate(x.getDate()-w);x.setHours(0,0,0,0);return x}

function streak(){
 const days=new Set(logs().map(x=>x.d));
 const d=new Date();let n=0;
 if(!days.has(ymd(d)))d.setDate(d.getDate()-1);
 while(days.has(ymd(d))){n++;d.setDate(d.getDate()-1)}
 return n;
}

const LESSON={zh:{name:'Chinese Zero to Hero',u:'https://www.youtube.com/@ChineseZeroToHero'}};
function todayPlan(now){
 const dow=now.getDay(),td=ymd(now),why=[];
 const items=DAYS[dow].map(a=>Object.assign({},a));
 const cx=window.STUDY?.ctx?.()||{};
 const take=(want)=>{ // toglie minuti alle attività di cinese più lunghe (non al ripasso), lasciandone almeno 5
  let got=0;const from=[];
  while(got<want){const c=items.filter(a=>a.l==='zh'&&a.a!=='Ripasso carte'&&a.m>5).sort((x,y)=>y.m-x.m)[0];if(!c)break;
   const t=Math.min(5,want-got,c.m-5);c.m-=t;got+=t;if(!from.includes(c.a))from.push(c.a)}
  return got?{m:got,a:from.join('» e «')}:null};
 // 1. lezione HSK: quale fare
 const les=+S.meta.lesson||1;
 items.forEach(a=>{if(a.a==='Lezione HSK'){a.h=`Lezione ${les} di ${LESSON.zh.name}: guardala con pausa e ripeti ad alta voce`;a.lesson=1}});
 // 4. spagnolo indietro in settimana
 const mon=monday(now),all=logs();let exp=0;
 for(let d=new Date(mon);ymd(d)<td;d.setDate(d.getDate()+1))DAYS[d.getDay()].forEach(a=>{if(a.l==='es')exp+=a.m});
 const esDone=all.filter(x=>x.l==='es'&&x.t==='a'&&x.d>=ymd(mon)&&x.d<td).reduce((s,x)=>s+x.m,0);
 if(exp-esDone>=20&&!items.some(a=>a.l==='es')){const c=take(10);if(c){items.push(R('es',c.m,'Recupero spagnolo','Shadowing o un vocale su HelloTalk: 10 minuti','#parlato','Apri il parlato'));why.push(`Lo spagnolo è indietro di ${Math.round(exp-esDone)} minuti questa settimana: ${c.m} minuti di recupero (presi da «${c.a}»).`)}}
 // parlato spagnolo da principiante: niente tandem lungo prima del livello 3
 const spl=window.STUDY?.speakLevel?.('es')||1;
 items.forEach(a=>{if(a.a==='Parlato')a.h=`Parlato guidato, livello ${spl}: ${['','una frase alla volta','tre frasi con gli inizi pronti','un minuto con 4 spunti','due minuti liberi'][spl]}`});
 const ti=items.findIndex(a=>a.a==='Tandem');
 if(ti>=0&&spl<3){items.splice(ti,1,R('es',10,'Parlato guidato',`Livello ${spl}: ascolta, ripeti il modello, registra`,'#parlato','Apri il parlato'),R('es',10,'Vocali su HelloTalk','3 vocali brevi a un madrelingua, con le frasi che sai già'),R('es',15,'Ascolto attivo','Un video Beginner, ripetendo ad alta voce le frasi che capisci','https://www.dreaming.com','Dreaming Spanish'));
  why.push(`Il tandem in videochiamata arriva quando nel parlato sei al livello 3 (ora sei al ${spl}). Per adesso: parlato guidato, vocali brevi e ascolto attivo.`)}
 // 2. carte accumulate
 const due=cx.zhDue||0,srs=items.find(a=>a.a==='Ripasso carte');
 if(srs&&due>=cx.backlog){const c=take(10);if(c)srs.m+=c.m;why.push(`Hai ${due} carte di cinese da ripassare: ${c?`oggi ${c.m} minuti in più di ripasso (presi da «${c.a}») e `:''}nessuna carta nuova finché non scendi sotto ${cx.backlog}.`)
  srs.h='Smaltisci le carte in scadenza, niente carte nuove oggi'}
 else if(srs&&due===0&&cx.zhNew===0&&cx.zhSeen)srs.h='Nessuna carta in scadenza: ripassa le difficili o importa un mazzo nuovo';
 // 3. toni
 if(cx.toneN>=10&&cx.toneAcc<0.7&&!items.some(a=>a.a==='Toni e pinyin')){
  const c=take(5);if(c){items.push(R('zh',c.m,'Toni e pinyin','Esercizio extra sui toni','#toni','Apri i toni'));why.push(`Nei toni sei al ${Math.round(cx.toneAcc*100)}% nelle ultime ${cx.toneN} risposte: ${c.m} minuti di toni in più (presi da «${c.a}»).`)}}
 else if(cx.toneN>=20&&cx.toneAcc>=0.9){const t=items.find(a=>a.a==='Toni e pinyin'),r=items.find(a=>a.a==='Lettura');if(t&&r&&t.m>5){t.m-=5;r.m+=5;why.push(`Nei toni sei al ${Math.round(cx.toneAcc*100)}%: meno toni e più lettura.`)}}
 // 5. giorni saltati
 const y=new Date(now);y.setDate(y.getDate()-1);
 if(all.length&&!all.some(x=>x.d===ymd(y)))why.push('Ieri non hai registrato nulla: non recuperare tutto oggi, fai il piano normale. Conta la costanza, non le ore.');
 return{items,why};
}
function renderToday(){
 const now=new Date(),td=ymd(now),dow=now.getDay();
 $('today').textContent=now.toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
 const all=logs();
 const wk=ymd(monday(now));
 const weekA=all.filter(x=>x.d>=wk&&x.d<=td&&x.t==='a');
 const wmin=weekA.reduce((s,x)=>s+x.m,0);
 $('s-streak').textContent=streak();
 $('s-week').textContent=Math.round(wmin);
 $('s-today').textContent=Math.round(all.filter(x=>x.d===td).reduce((s,x)=>s+x.m,0));
 const by={};weekA.forEach(x=>by[x.l]=(by[x.l]||0)+x.m);
 $('weekbar').innerHTML=Object.keys(L).map(l=>by[l]?`<i style="width:${Math.min(100,by[l]/240*100)}%;background:${L[l].c}" title="${L[l].n}"></i>`:'').join('');
 const P=todayPlan(now);window._plan=P.items;
 $('why').innerHTML=P.why.length?'<h3>Perché oggi è diverso</h3>'+P.why.map(w=>`<p>${esc(w)}</p>`).join(''):'';$('why').hidden=!P.why.length;
 const cx=window.STUDY?.ctx?.()||{};let t0=0,nDone=0;
 const detail=a=>{ // cosa fare esattamente, con i contenuti di oggi
  if(a.a==='Ripasso carte')return cx.zhDue||cx.zhNew?`Oggi: ${cx.zhDue||0} carte da ripassare e ${cx.zhNew||0} nuove del mazzo HSK 1.`:'Oggi non hai carte in scadenza: fai le nuove o ripassa in modo «Ascoltare».';
  if(a.lesson)return`Oggi: lezione ${+S.meta.lesson||1} di Chinese Zero to Hero (HSK 1).`;
  if(/^(Grammatica e frasi|Frasi)$/.test(a.a)){const r=window.STUDY?.rec?.('zh');return r?`Oggi: «${r}»${cx.gramDueZh?`, dopo le ${cx.gramDueZh} frasi da ripassare`:''}.`:''}
  if(a.a==='Frasi spagnolo'){const r=window.STUDY?.rec?.('es');return r?`Oggi: «${r}».`:''}
  if(a.a==='Caratteri a mano')return'Oggi: 5 caratteri delle parole che hai già visto.';
  if(a.a==='Toni e pinyin')return'Oggi: 15-20 parole, riascoltando quelle sbagliate.';
  return'';};
 $('plan').innerHTML=`<ol class="lesson">${P.items.map((a,i)=>{
  const k='r'+dow+'-'+a.a.replace(/\W+/g,'');const auto={'Parlato guidato':'parlato','Ripasso carte':'srs','Toni e pinyin':'toni','Caratteri a mano':'scrittura','Parlato':'parlato','Grammatica e frasi':'frasi','Frasi':'frasi','Frasi spagnolo':'frasi'}[a.a];const done=all.find(x=>x.d===td&&(x.k===k||(auto&&x.k===auto&&x.l===a.l)));
  if(done)nDone++;const from=t0;t0+=a.m;const d=detail(a);
  const steps=(STEPS[a.a]||[a.h]).map(x=>a.lesson&&/lezione indicata/.test(x)?x.replace('la lezione indicata','la lezione '+(+S.meta.lesson||1)):x);
  return `<li class="ls${done?' done':''}"><div class="lh"><span class="lt">min ${from}–${t0}</span><h3><span class="dot" style="background:${L[a.l].c}"></span>${esc(a.a)} · ${L[a.l].n}</h3></div>
   ${d?`<p class="today">${esc(d)}</p>`:''}<ol class="lsteps">${steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
   <div class="row">${a.u?`<a class="btn${done?'':' fill'}" href="${a.u}"${a.u[0]==='#'?'':' target="_blank" rel="noopener"'}>${a.u[0]==='#'?'Inizia':esc(a.ul)+' ↗'}</a>`:''}${extBtns(steps.join(' ')+' '+a.h,a.u+' '+a.ul)}<button data-k="${k}" data-i="${i}" aria-pressed="${!!done}">${done?'✓ Fatto':'Segna fatto · '+a.m+' min'}</button></div></li>`}).join('')}</ol>`;
 $('lesson-head').textContent=nDone===P.items.length?`Lezione completata: ${t0} minuti. Se hai tempo, guarda gli extra qui sotto.`:`${P.items.length} passi, ${t0} minuti. Falli in quest'ordine${nDone?`: ${nDone} di ${P.items.length} fatti`:''}.`;
 $('extra').innerHTML=EXTRA[dow].map((a,i)=>{const k='x'+dow+'-'+i,done=all.find(x=>x.d===td&&x.k===k);
  return `<div class="act"><span class="dot" style="background:${L[a.l].c}"></span><div><h3>${esc(a.a)} · ${L[a.l].n}</h3><p>${esc(a.h)}</p>${a.u||extBtns(a.h+' '+a.a,a.u+' '+a.ul)?`<div class="row xr">${goBtn(a)}${extBtns(a.h+' '+a.a,a.u+' '+a.ul)}</div>`:''}</div><button data-x="${i}" aria-pressed="${!!done}">${done?'Fatto':'+'+a.m+' min'}</button></div>`}).join('');
 const pl=PASS[dow];
 $('passive-hint').textContent='Oggi: '+PASSHINT[pl]+'. Poi registra quanto hai ascoltato.';
 $('passive-ch').innerHTML=chBtns(pl);
 $('channels').innerHTML=Object.keys(CH).map(l=>`<div class="chl"><h3 style="color:${L[l].c}">${L[l].n}</h3><div class="row">${chBtns(l)}</div></div>`).join('');
 $('passive').innerHTML=[10,20,30].map(m=>`<button data-p="${pl}" data-m="${m}">+${m} min ${L[pl].n.toLowerCase()}</button>`).join('')+
  `<select id="p-other" aria-label="Altra lingua" style="width:auto">${Object.keys(L).map(l=>`<option value="${l}" ${l===pl?'selected':''}>${L[l].n}</option>`).join('')}</select>`;
}

function renderProgress(){
 const all=logs(),now=new Date(),cut=new Date(now);cut.setDate(cut.getDate()-28);const cs=ymd(cut);
 $('langs').innerHTML=Object.keys(L).map(l=>{
  const g=L[l],mine=all.filter(x=>x.l===l);
  const act=mine.filter(x=>x.t==='a').reduce((s,x)=>s+x.m,0)/60,pas=mine.filter(x=>x.t==='p').reduce((s,x)=>s+x.m,0)/60;
  const h=base(l)+eff(mine);
  const pace=eff(mine.filter(x=>x.d>=cs))/4;
  let eta='—';
  if(g.goal){if(h>=g.goal)eta='Raggiunto';else if(pace>0){const d=new Date();d.setDate(d.getDate()+Math.ceil((g.goal-h)/pace*7));eta=d.toLocaleDateString('it-IT',{month:'short',year:'numeric'})}else eta='Serve ritmo'}
  const pct=g.goal?Math.min(100,h/g.goal*100):100;
  return `<div class="lang"><div class="top"><h3 style="color:${g.c}">${g.n}</h3><span class="lvl">${esc(level(l,h))}${S.meta.self?.[l]?` · per te: ${esc(S.meta.self[l])}`:''}</span></div>
  <p class="meta">${g.st}</p>
  <div class="bar" style="margin-top:10px"><i style="width:${pct}%;background:${g.c}"></i></div>
  <div class="kv"><div><b>${h.toFixed(1)} h</b>ore utili${g.goal?' su '+g.goal:''}</div><div><b>${act.toFixed(1)} h</b>attive</div><div><b>${pas.toFixed(1)} h</b>ascolto</div><div><b>${pace.toFixed(1)} h</b>a settimana</div><div><b>${eta}</b>${g.goal?'B2 previsto':''}</div></div>
  <label style="margin-top:10px;max-width:260px">Il tuo livello percepito<input data-self="${l}" id="self-${l}" value="${esc(S.meta.self?.[l]||'')}" placeholder="Es. HSK 2, B1 parlato"></label></div>`
 }).join('');
 $('legend').innerHTML=Object.keys(L).map(l=>`<span><i style="background:${L[l].c}"></i>${L[l].n}</span>`).join('');
 const m0=monday(now),rows=[];let mx=240;
 for(let w=7;w>=0;w--){const a=new Date(m0);a.setDate(a.getDate()-7*w);const b=new Date(a);b.setDate(b.getDate()+6);
  const s=ymd(a),e=ymd(b),by={};let t=0;all.filter(x=>x.d>=s&&x.d<=e).forEach(x=>{by[x.l]=(by[x.l]||0)+x.m;t+=x.m});mx=Math.max(mx,t);rows.push({a,by,t})}
 $('weeks').innerHTML=rows.map(r=>`<div class="wk"><span>${r.a.toLocaleDateString('it-IT',{day:'numeric',month:'short'})}</span><div class="bar">${Object.keys(L).map(l=>r.by[l]?`<i style="width:${r.by[l]/mx*100}%;background:${L[l].c}"></i>`:'').join('')}</div><span>${Math.round(r.t)} min</span></div>`).join('');
 $('f-base').innerHTML=Object.keys(L).map(l=>`<label>${L[l].n} (ore)<input type="number" min="0" step="1" id="base-${l}" data-base="${l}" value="${base(l)}"></label>`).join('')+`<label>Prossima lezione di Chinese Zero to Hero<input type="number" min="1" step="1" id="lesson-n" data-lesson="1" value="${+S.meta.lesson||1}"></label>`;
}

function renderLog(){
 const arr=logs().sort((a,b)=>b.d.localeCompare(a.d)||(b.ts||0)-(a.ts||0));
 $('logrows').innerHTML=arr.slice(0,100).map(x=>`<tr><td>${esc(x.d)}</td><td>${esc(L[x.l]?.n||x.l)}</td><td>${Math.round(x.m)}</td><td>${x.t==='p'?'Ascolto':'Attivo'}</td><td>${esc(x.a)}</td><td><button class="ghost" data-dl="${esc(x.id)}" aria-label="Elimina">Elimina</button></td></tr>`).join('');
 $('logrows').closest('table').hidden=!arr.length;
 $('lognote').textContent=arr.length?`${arr.length} sessioni registrate${arr.length>100?', mostrate le ultime 100':''}.`:'Nessuna sessione ancora: segna la prima attività di oggi.';
 const ts=Object.values(S.tests).sort((a,b)=>b.d.localeCompare(a.d));
 $('testrows').innerHTML=ts.map(x=>`<tr><td>${esc(x.d)}</td><td>${esc(L[x.l]?.n||x.l)}</td><td>${esc(x.n)}</td><td>${esc(x.s)}</td><td>${esc(x.o)}</td><td><button class="ghost" data-dt="${esc(x.id)}">Elimina</button></td></tr>`).join('');
 $('testrows').closest('table').hidden=!ts.length;$('testnote').textContent=ts.length?'':'Nessun test ancora. Il primo controllo mensile è la prima domenica del mese.';
}

let render=function(){renderToday();renderProgress();renderLog()}

const opts=Object.keys(L).map(l=>`<option value="${l}">${L[l].n}</option>`).join('');
$('l-l').innerHTML=opts;$('t-l').innerHTML=opts;
$('l-d').value=ymd(new Date());$('t-d').value=ymd(new Date());

function route(){
 let v=(location.hash.slice(1))||'oggi';
 if(['frasi','toni','scrittura','parlato','diario'].includes(v)){window._pmode=v;v='pratica'}const ok=['oggi','ripasso','pratica','progressi','registro','test'].includes(v)?v:'oggi';
 for(const s of['oggi','ripasso','pratica','progressi','registro','test'])$('v-'+s).hidden=s!==ok;
 document.querySelectorAll('#nav a').forEach(a=>a.toggleAttribute('aria-current',a.getAttribute('href')==='#'+ok));
 window.dispatchEvent(new CustomEvent('view',{detail:ok}));
}
addEventListener('hashchange',route);route();

$('plan').addEventListener('click',e=>{
 const b=e.target.closest('button[data-k]');if(!b)return;
 const td=ymd(new Date()),k=b.dataset.k,ex=logs().find(x=>x.d===td&&x.k===k);
 if(!ex&&b.getAttribute('aria-pressed')==='true'){toast('Registrato dalla pratica in app: lo trovi nel Registro');return}
 if(ex){if(ex.les){S.meta.lesson=Math.max(1,(+S.meta.lesson||1)-1);putMeta()}del('logs',ex.id);return}
 const a=window._plan[+b.dataset.i];
 if(a.lesson){S.meta.lesson=(+S.meta.lesson||1)+1;putMeta()}
 put('logs',{id:uid(),d:td,l:a.l,m:a.m,t:'a',a:a.a,k,ts:Date.now(),les:a.lesson?1:undefined});toast(`${a.a}: ${a.m} min registrati`);
});
$('extra').addEventListener('click',e=>{
 const b=e.target.closest('button[data-x]');if(!b)return;const dow=new Date().getDay(),td=ymd(new Date()),k='x'+dow+'-'+b.dataset.x;
 const ex=logs().find(x=>x.d===td&&x.k===k);if(ex){del('logs',ex.id);return}
 const a=EXTRA[dow][+b.dataset.x];put('logs',{id:uid(),d:td,l:a.l,m:a.m,t:'a',a:'Extra: '+a.a,k,ts:Date.now()});toast(`Extra: ${a.m} min registrati`);
});
$('passive').addEventListener('click',e=>{
 const b=e.target.closest('button[data-m]');if(!b)return;
 const l=$('p-other')?.value||b.dataset.p,m=+b.dataset.m;
 put('logs',{id:uid(),d:ymd(new Date()),l,m,t:'p',a:'Ascolto',ts:Date.now()});toast(`+${m} min di ascolto in ${L[l].n.toLowerCase()}`);
});
$('passive').addEventListener('change',e=>{if(e.target.id==='p-other'){const l=e.target.value;document.querySelectorAll('#passive button').forEach(b=>{b.textContent=`+${b.dataset.m} min ${L[l].n.toLowerCase()}`})}});
$('f-log').addEventListener('submit',e=>{e.preventDefault();
 const m=+$('l-m').value;if(!m)return;
 put('logs',{id:uid(),d:$('l-d').value||ymd(new Date()),l:$('l-l').value,m,t:$('l-t').value,a:$('l-a').value.trim(),ts:Date.now()});
 $('l-m').value='';$('l-a').value='';toast('Sessione registrata');
});
$('f-test').addEventListener('submit',e=>{e.preventDefault();
 put('tests',{id:uid(),d:$('t-d').value,l:$('t-l').value,n:$('t-n').value.trim(),s:$('t-s').value.trim(),o:$('t-o').value.trim()});
 $('t-n').value='';$('t-s').value='';$('t-o').value='';toast('Test salvato');
});
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-dl]');if(a){del('logs',a.dataset.dl);toast('Sessione eliminata')}
 const t=e.target.closest('[data-dt]');if(t){del('tests',t.dataset.dt);toast('Test eliminato')}
});
document.addEventListener('change',e=>{
 const s=e.target.dataset?.self,b=e.target.dataset?.base;
 if(s){S.meta.self=Object.assign({},S.meta.self,{[s]:e.target.value.trim()});putMeta()}
 if(b){S.meta.base=Object.assign({},S.meta.base,{[b]:Math.max(0,+e.target.value||0)});putMeta()}
 if(e.target.dataset?.lesson){S.meta.lesson=Math.max(1,Math.round(+e.target.value||1));putMeta()}
});
const copy=async(t,msg)=>{try{await navigator.clipboard.writeText(t);toast(msg)}catch(e){$('imp').value=t;toast('Copia non consentita: il testo è nel riquadro sotto')}};
$('cp-csv').addEventListener('click',()=>{
 const q=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
 const rows=logs().sort((a,b)=>a.d.localeCompare(b.d)).map(x=>[x.d,x.l,x.m,x.t==='p'?'passivo':'attivo',x.a].map(q).join(','));
 copy(['data,lingua,minuti,tipo,attivita',...rows].join('\n'),'CSV copiato');
});
$('cp-json').addEventListener('click',()=>{S.meta.lastBackup=ymd(new Date());saveLocal();copy(JSON.stringify({logs:logs(),tests:Object.values(S.tests),meta:S.meta,study:window.STUDY?.export?.()}),'Backup copiato: incollalo in Note o in un file')});
$('do-imp').addEventListener('click',async()=>{
 let d;try{d=JSON.parse($('imp').value)}catch(e){toast('JSON non valido');return}
 const ok=x=>x&&typeof x.id==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x.d);
 const ls=(d.logs||[]).filter(x=>ok(x)&&L[x.l]&&+x.m>0).map(x=>({id:x.id,d:x.d,l:x.l,m:+x.m,t:x.t==='p'?'p':'a',a:String(x.a||''),k:x.k?String(x.k):undefined,ts:+x.ts||0,les:x.les?1:undefined}));
 const ts=(d.tests||[]).filter(ok).map(x=>({id:x.id,d:x.d,l:String(x.l),n:String(x.n||''),s:String(x.s||''),o:String(x.o||'')}));
 for(const x of ls){if(x.k===undefined)delete x.k;if(x.les===undefined)delete x.les;await put('logs',x)}
 for(const x of ts)await put('tests',x);
 if(d.meta&&typeof d.meta==='object'){S.meta=Object.assign({},S.meta,{base:Object.assign({},d.meta.base),self:Object.assign({},d.meta.self)},d.meta.lesson?{lesson:+d.meta.lesson||1}:{});await putMeta()}
 if(d.study)window.STUDY?.import?.(d.study);
 $('imp').value='';toast(`Importate ${ls.length} sessioni e ${ts.length} test`);
});

function addMinutes(l,k,a,min){
 if(min<=0)return;const td=ymd(new Date());
 const ex=logs().find(x=>x.d===td&&x.k===k&&x.l===l);
 if(ex)put('logs',Object.assign({},ex,{m:Math.round((ex.m+min)*10)/10}));
 else put('logs',{id:uid(),d:td,l,m:Math.round(min*10)/10,t:'a',a,k,ts:Date.now()});
}
window.APP={L,$,esc,ymd,uid,toast,render:()=>render(),addMinutes,addTest:o=>put('tests',Object.assign({id:uid(),d:ymd(new Date())},o)),
 onRender:[]};
const _render=render;render=function(){_render();(window.APP?.onRender||[]).forEach(f=>{try{f()}catch(e){console.error(e)}})};
render();

(async()=>{
 const sync=$('sync');
 let p=false;try{p=await navigator.storage?.persist?.()}catch(e){}
 const last=S.meta.lastBackup;
 sync.textContent='I dati sono salvati su questo dispositivo'+(p?' in modo persistente':'')+'. Fai un backup dal Registro una volta al mese'+(last?' (ultimo: '+last+')':'')+'.';
 let reg=null;if('serviceWorker' in navigator)try{reg=await navigator.serviceWorker.register('sw.js',{updateViaCache:'none'})}catch(e){}
 const APP_V='12';$('ver').textContent='Versione '+APP_V;
 const check=async()=>{try{const r=await fetch('version.json?t='+Date.now(),{cache:'no-store'});const j=await r.json();if(j.v&&j.v!==APP_V)$('upd').hidden=false;reg?.update?.()}catch(e){}};
 $('upd-go').addEventListener('click',async()=>{$('upd-go').textContent='Aggiorno…';try{const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)));await reg?.update?.()}catch(e){}location.reload()});
 check();document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});
})();
}
