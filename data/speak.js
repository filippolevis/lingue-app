// Parlato spagnolo a livelli, per chi parte da zero nel parlato.
// Livello 1: rispondi con UNA frase (20 s), dopo aver ripetuto la risposta modello.
// Livello 2: tre frasi con gli inizi già pronti (45 s).
// Livello 3: un minuto con 4 spunti.
// Livello 4: monologo libero di 2 minuti.
window.SPEAK = { es: [
  { n: 1, name: 'Una frase', sec: 20, items: [
    { q: '¿Cómo te llamas?', it: 'Come ti chiami?', a: 'Me llamo Marco.', tpl: 'Me llamo ...' },
    { q: '¿De dónde eres?', it: 'Di dove sei?', a: 'Soy de Italia, de Milán.', tpl: 'Soy de ...' },
    { q: '¿Dónde vives?', it: 'Dove vivi?', a: 'Vivo en Italia, en una ciudad pequeña.', tpl: 'Vivo en ...' },
    { q: '¿A qué te dedicas?', it: 'Che lavoro fai?', a: 'Trabajo en tecnología.', tpl: 'Trabajo en ... / Soy ...' },
    { q: '¿Qué idiomas hablas?', it: 'Che lingue parli?', a: 'Hablo italiano, inglés y un poco de español.', tpl: 'Hablo ...' },
    { q: '¿Por qué estudias español?', it: 'Perché studi spagnolo?', a: 'Estudio español porque me gusta mucho.', tpl: 'Estudio español porque ...' },
    { q: '¿Qué te gusta hacer?', it: 'Cosa ti piace fare?', a: 'Me gusta escuchar pódcast de tecnología.', tpl: 'Me gusta ...' },
    { q: '¿Qué has hecho hoy?', it: 'Cosa hai fatto oggi?', a: 'Hoy he trabajado y he estudiado chino.', tpl: 'Hoy he ...' },
    { q: '¿Qué vas a hacer este fin de semana?', it: 'Cosa farai questo fine settimana?', a: 'Voy a descansar y ver una serie.', tpl: 'Voy a ...' },
    { q: '¿Qué aplicación usas más?', it: 'Che app usi di più?', a: 'Uso mucho una aplicación para aprender idiomas.', tpl: 'Uso mucho ...' },
    { q: '¿Has estado en España?', it: 'Sei stato in Spagna?', a: 'Sí, he estado en Barcelona. / No, todavía no.', tpl: 'Sí, he estado en ... / No, todavía no.' },
    { q: '¿Qué tiempo hace hoy?', it: 'Che tempo fa oggi?', a: 'Hoy hace frío y está nublado.', tpl: 'Hoy hace ...' },
    { q: '¿Tienes hermanos?', it: 'Hai fratelli?', a: 'Sí, tengo un hermano. / No, no tengo hermanos.', tpl: 'Sí, tengo ... / No, no tengo ...' },
    { q: '¿Qué has desayunado?', it: 'Cosa hai mangiato a colazione?', a: 'He desayunado un café y unas galletas.', tpl: 'He desayunado ...' },
    { q: '¿Cuánto tiempo viviste en Australia?', it: 'Quanto tempo hai vissuto in Australia?', a: 'Viví en Australia dos años.', tpl: 'Viví en Australia ...' }
  ]},
  { n: 2, name: 'Tre frasi', sec: 45, items: [
    { q: 'Preséntate.', it: 'Presentati.', s: ['Me llamo ... y soy de ...', 'Trabajo en ... / Soy ...', 'Me gusta ... y estudio ...'] },
    { q: 'Describe tu casa.', it: 'Descrivi casa tua.', s: ['Vivo en un piso / una casa ...', 'Tiene ... habitaciones.', 'Lo que más me gusta es ...'] },
    { q: 'Describe un día normal.', it: 'Descrivi una giornata normale.', s: ['Por la mañana ...', 'Por la tarde ...', 'Por la noche ...'] },
    { q: 'Habla de tu móvil.', it: 'Parla del tuo telefono.', s: ['Tengo un ...', 'Lo uso para ...', 'Lo que no me gusta es ...'] },
    { q: '¿Qué hiciste ayer?', it: 'Cosa hai fatto ieri?', s: ['Ayer por la mañana ...', 'Después ...', 'Por la noche ...'] },
    { q: 'Habla de un amigo.', it: 'Parla di un amico.', s: ['Mi amigo se llama ...', 'Es ... (simpático, alto...)', 'Nos gusta ...'] },
    { q: 'Tu comida favorita.', it: 'Il tuo cibo preferito.', s: ['Mi comida favorita es ...', 'La como cuando ...', 'Nunca como ...'] },
    { q: '¿Por qué aprendes idiomas?', it: 'Perché impari le lingue?', s: ['Aprendo idiomas porque ...', 'Ahora estudio ...', 'En el futuro quiero ...'] }
  ]},
  { n: 3, name: 'Un minuto', sec: 60, items: [
    { q: 'Tu experiencia en Australia', it: 'La tua esperienza in Australia', s: ['cuándo y dónde (viví en ...)', 'qué hacías (trabajaba / estudiaba)', 'lo que más te gustó', 'lo que echas de menos'] },
    { q: 'Una aplicación que usas mucho', it: 'Un\'app che usi molto', s: ['cómo se llama', 'para qué sirve', 'por qué te gusta', 'qué cambiarías'] },
    { q: 'Tu trabajo', it: 'Il tuo lavoro', s: ['qué haces', 'con quién trabajas', 'lo bueno', 'lo difícil'] },
    { q: 'Un viaje que recuerdas', it: 'Un viaggio che ricordi', s: ['adónde fuiste', 'con quién', 'qué hiciste', 'qué te gustó más'] },
    { q: 'La inteligencia artificial', it: 'L\'intelligenza artificiale', s: ['cómo la usas', 'para qué es útil', 'qué te preocupa', 'qué pasará en el futuro'] },
    { q: 'Tu ciudad', it: 'La tua città', s: ['dónde está', 'cómo es', 'qué se puede hacer', 'qué no te gusta'] }
  ]},
  { n: 4, name: 'Due minuti', sec: 120, items: null }
],
de: [
  { n: 1, name: 'Ein Satz', sec: 20, items: [
    { q: 'Wie heißt du?', it: 'Come ti chiami?', a: 'Ich heiße Marco.', tpl: 'Ich heiße ...' },
    { q: 'Woher kommst du?', it: 'Da dove vieni?', a: 'Ich komme aus Italien.', tpl: 'Ich komme aus ...' },
    { q: 'Wo wohnst du?', it: 'Dove abiti?', a: 'Ich wohne in Italien, in einer kleinen Stadt.', tpl: 'Ich wohne in ...' },
    { q: 'Was machst du beruflich?', it: 'Che lavoro fai?', a: 'Ich arbeite in der IT.', tpl: 'Ich arbeite ... / Ich bin ...' },
    { q: 'Welche Sprachen sprichst du?', it: 'Che lingue parli?', a: 'Ich spreche Italienisch, Englisch und ein bisschen Deutsch.', tpl: 'Ich spreche ...' },
    { q: 'Warum lernst du Deutsch?', it: 'Perché studi tedesco?', a: 'Ich lerne Deutsch, weil ich Sprachen mag.', tpl: 'Ich lerne Deutsch, weil ich ... (verbo in fondo)' },
    { q: 'Was machst du gern?', it: 'Cosa ti piace fare?', a: 'Ich höre gern Podcasts über Technik.', tpl: 'Ich ... gern ...' },
    { q: 'Was hast du heute gemacht?', it: 'Cosa hai fatto oggi?', a: 'Heute habe ich gearbeitet und Chinesisch gelernt.', tpl: 'Heute habe ich ... (participio in fondo)' },
    { q: 'Was machst du am Wochenende?', it: 'Cosa fai nel fine settimana?', a: 'Am Wochenende ruhe ich mich aus.', tpl: 'Am Wochenende ... (verbo al 2° posto)' },
    { q: 'Wie ist das Wetter heute?', it: 'Che tempo fa oggi?', a: 'Heute ist es kalt und bewölkt.', tpl: 'Heute ist es ...' },
    { q: 'Hast du Geschwister?', it: 'Hai fratelli?', a: 'Ja, ich habe einen Bruder. / Nein, ich habe keine Geschwister.', tpl: 'Ja, ich habe ... / Nein, ich habe keine ...' },
    { q: 'Was hast du gefrühstückt?', it: 'Cosa hai mangiato a colazione?', a: 'Ich habe einen Kaffee getrunken.', tpl: 'Ich habe ... gegessen / getrunken.' }
  ]},
  { n: 2, name: 'Drei Sätze', sec: 45, items: [
    { q: 'Stell dich vor.', it: 'Presentati.', s: ['Ich heiße ... und komme aus ...', 'Ich arbeite ... / Ich bin ...', 'In meiner Freizeit ...'] },
    { q: 'Beschreib deine Wohnung.', it: 'Descrivi casa tua.', s: ['Ich wohne in einer Wohnung / einem Haus ...', 'Sie hat ... Zimmer.', 'Am liebsten mag ich ...'] },
    { q: 'Dein normaler Tag.', it: 'La tua giornata normale.', s: ['Am Morgen ...', 'Am Nachmittag ...', 'Am Abend ...'] },
    { q: 'Was hast du gestern gemacht?', it: 'Cosa hai fatto ieri?', s: ['Gestern habe ich ...', 'Danach bin ich ...', 'Am Abend habe ich ...'] },
    { q: 'Dein Handy.', it: 'Il tuo telefono.', s: ['Ich habe ein ...', 'Ich benutze es für ...', 'Was mir nicht gefällt: ...'] }
  ]},
  { n: 3, name: 'Eine Minute', sec: 60, items: [
    { q: 'Deine Zeit in Australien', it: 'Il tuo periodo in Australia', s: ['wann und wo (ich habe in ... gewohnt)', 'was du gemacht hast', 'was dir gefallen hat', 'was du vermisst'] },
    { q: 'Eine App, die du oft benutzt', it: 'Un\'app che usi spesso', s: ['wie sie heißt', 'wofür du sie benutzt', 'warum sie gut ist', 'was du ändern würdest'] },
    { q: 'Deine Arbeit', it: 'Il tuo lavoro', s: ['was du machst', 'mit wem du arbeitest', 'was dir gefällt', 'was schwierig ist'] },
    { q: 'Künstliche Intelligenz', it: 'L\'intelligenza artificiale', s: ['wie du sie benutzt', 'wofür sie nützlich ist', 'was dir Sorgen macht', 'die Zukunft'] }
  ]},
  { n: 4, name: 'Zwei Minuten', sec: 120, items: null }
]};
