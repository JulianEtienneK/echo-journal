/* Spanisch, Ausbaustufe bis C2 (21.12.2026). Ergänzt window.ES_WORDS um weitere Bänder 1–6
   und window.ES_CTX um Kontextdrills für B2 bis C2. Wird nach es-data.js geladen.
   Bänder: 1 = A1, 2 = A2, 3 = B1, 4 = B2, 5 = C1, 6 = C2 und feste Wendungen. */
(function () {
  const W = window.ES_WORDS, C = window.ES_CTX; if (!W || !C) return;
  const more = [
    /* 1 · A1 */
    'el padre|der Vater;la madre|die Mutter;el hermano|der Bruder;la hermana|die Schwester;el hijo|der Sohn;la hija|die Tochter;la mano|die Hand;el ojo|das Auge;la cabeza|der Kopf;el pie|der Fuß;abrir|öffnen;cerrar|schließen;empezar|anfangen;terminar|beenden;llevar|tragen, bringen;dejar|lassen;poner|stellen, setzen;sacar|herausnehmen;subir|hinaufgehen;bajar|hinuntergehen;caro|teuer;barato|billig;fácil|leicht;difícil|schwierig;rápido|schnell;lento|langsam;limpio|sauber;sucio|schmutzig;el precio|der Preis;la tienda|der Laden;el pan|das Brot;la leche|die Milch;la carne|das Fleisch;la verdura|das Gemüse;la fruta|das Obst;el pescado|der Fisch;el huevo|das Ei;el queso|der Käse;la semana|die Woche;el mes|der Monat',
    /* 2 · A2 */
    'el barrio|das Viertel;el vecino|der Nachbar;el alquiler|die Miete;mudarse|umziehen;el horario|der Zeitplan;la cita|der Termin;reservar|reservieren;devolver|zurückgeben;apagar|ausschalten;encender|einschalten;prestar|leihen (geben);pedir prestado|leihen (nehmen);ahorrar|sparen;gastar|ausgeben;arreglar|reparieren, regeln;olvidar|vergessen;recordar|sich erinnern;parecerse|ähneln;quedar|sich verabreden;acabar de|gerade eben etwas getan haben;soler|pflegen zu;la costumbre|die Gewohnheit;el consejo|der Rat;la prisa|die Eile;el riesgo|das Risiko;seguro|sicher;peligroso|gefährlich;tranquilo|ruhig;ocupado|beschäftigt;harto|satt, genervt;el ánimo|die Stimmung, der Mut;el esfuerzo|die Anstrengung;la meta|das Ziel;el plazo|die Frist;cumplir|erfüllen;apoyar|unterstützen;quejarse|sich beschweren;enfadarse|sich ärgern;agradecer|danken;disculparse|sich entschuldigen',
    /* 3 · B1 */
    'el aprendizaje|das Lernen;la encuesta|die Umfrage;la muestra|die Stichprobe;el dato|das Datum (Angabe);la cifra|die Zahl;la tasa|die Rate;el promedio|der Durchschnitt;aumentar|steigen, erhöhen;disminuir|sinken, verringern;suponer|annehmen, bedeuten;señalar|hinweisen auf;destacar|hervorheben;resumir|zusammenfassen;plantear|aufwerfen (Frage);surgir|entstehen;durar|dauern;impedir|verhindern;permitir|erlauben;exigir|fordern;advertir|warnen;la ventaja|der Vorteil;la desventaja|der Nachteil;el propósito|der Zweck;el ámbito|der Bereich;el entorno|das Umfeld;la pauta|die Leitlinie;el patrón|das Muster;la herramienta|das Werkzeug;el enfoque|der Ansatz;el hallazgo|der Befund;fiable|zuverlässig;adecuado|angemessen;escaso|knapp;amplio|breit;previo|vorherig;actual|derzeitig;según|laut, gemäß;a pesar de|trotz;sin embargo|jedoch;por lo tanto|daher',
    /* 4 · B2 */
    'la sostenibilidad|die Nachhaltigkeit;el rendimiento|die Ausbeute, Leistung;la cadena de suministro|die Lieferkette;el residuo|der Abfall;el vertido|die Einleitung, das Abwasser;la huella de carbono|der CO₂-Fußabdruck;la materia prima|der Rohstoff;el envase|die Verpackung;la caducidad|das Haltbarkeitsdatum;el etiquetado|die Kennzeichnung;la normativa|die Vorschriften;la autorización|die Zulassung;el ensayo|der Versuch, Essay;la pauta terapéutica|das Therapieschema;la dosis|die Dosis;el sesgo|der Bias, die Verzerrung;el azar|der Zufall;el seguimiento|die Nachbeobachtung;el abandono|der Studienabbruch;la adherencia|die Therapietreue;la saciedad|die Sättigung;el ayuno|das Fasten;la ingesta|die Zufuhr;el aporte|der Beitrag, die Zufuhr;la carencia|der Mangel;el trastorno alimentario|die Essstörung;el estado de ánimo|die Stimmungslage;el bienestar|das Wohlbefinden;la inflamación|die Entzündung;el metabolismo|der Stoffwechsel;prever|vorhersehen;asumir|übernehmen, annehmen;descartar|ausschließen;respaldar|stützen, belegen;fomentar|fördern;restringir|einschränken;ajustar|anpassen;contrastar|gegenüberstellen;matizar|differenzieren;sopesar|abwägen',
    /* 5 · C1 */
    'el planteamiento|die Herangehensweise;la premisa|die Prämisse;la salvedad|der Vorbehalt;el matiz|die Nuance;la índole|die Art, Beschaffenheit;el alcance|die Reichweite, der Umfang;el umbral|die Schwelle;la brecha|die Kluft, Lücke;el sesgo de confirmación|der Bestätigungsfehler;la contundencia|die Durchschlagskraft;a la luz de|im Lichte von;en aras de|zugunsten von;habida cuenta de|in Anbetracht;por ende|folglich;no obstante|nichtsdestotrotz;si bien|wenngleich;en la medida en que|insofern als;de ahí que|daher (mit Subjuntivo);cabe destacar|hervorzuheben ist;conviene señalar|es sei darauf hingewiesen;entrañar|in sich bergen;conllevar|mit sich bringen;supeditar|unterordnen;ceñirse a|sich halten an;atenerse a|sich richten nach;incidir en|sich auswirken auf;redundar en|hinauslaufen auf;desvirtuar|entstellen, entkräften;socavar|untergraben;apuntalar|stützen, absichern;escueto|knapp, nüchtern;somero|oberflächlich;exhaustivo|erschöpfend;plausible|plausibel;sesgado|verzerrt;endeble|schwach, dürftig;rotundo|eindeutig;taxativo|kategorisch;salvedad hecha de|mit Ausnahme von;a tenor de|gemäß',
    /* 6 · C2 und feste Wendungen */
    'sentar las bases|die Grundlagen legen;poner en tela de juicio|in Zweifel ziehen;dar pie a|Anlass geben zu;hacer hincapié en|betonen;llevar la voz cantante|den Ton angeben;estar en ciernes|in den Anfängen stecken;a todas luces|offensichtlich;ni mucho menos|bei Weitem nicht;por si fuera poco|als ob das nicht genug wäre;a raíz de|infolge von;de buenas a primeras|aus heiterem Himmel;a ojos vistas|zusehends;con pelos y señales|haarklein;a regañadientes|widerwillig;sobre la marcha|aus dem Stegreif;de soslayo|aus dem Augenwinkel;a bombo y platillo|mit großem Tamtam;hacer de tripas corazón|sich überwinden;echar leña al fuego|Öl ins Feuer gießen;no dar su brazo a torcer|nicht nachgeben;la idiosincrasia|die Eigenart;el baremo|der Maßstab;el cariz|der Anschein, die Wendung;la salvaguarda|die Absicherung;el acervo|der Bestand, das Erbe;la mella|die Scharte, der Schaden;el desatino|der Fehlgriff;la injerencia|die Einmischung;el ardid|der Kniff;la merma|der Schwund;dirimir|schlichten, entscheiden;vislumbrarse|sich abzeichnen;enconarse|sich verhärten;granjearse|sich einhandeln;escatimar|knausern mit;soslayarse|umgangen werden;zanjar|beilegen, abschließen;aquilatar|genau bemessen;coartar|einschränken;refrendar|bestätigen, gegenzeichnen'
  ];
  more.forEach((band, i) => band.split(';').forEach(e => {
    const [es, de] = e.split('|');
    if (es && de && !W.some(w => w.es === es)) W.push({ es, de, b: i + 1, src: 'base' });
  }));

  /* Kontextdrills für die oberen Stufen. Form: [Satz mit ___, Lösung, Auswahl, Erklärung] */
  Object.assign(C, {
    sicond: [
      ['Si ___ tiempo, te ayudo con el informe.', 'tengo', ['tengo', 'tuviera', 'tendría'], 'Realer Fall: si + Presente de indicativo, Hauptsatz im Presente.'],
      ['Si ___ más dinero, me compraría un piso.', 'tuviera', ['tengo', 'tuviera', 'tendré'], 'Irrealer Gegenwartsfall: si + Imperfecto de subjuntivo, Hauptsatz im Condicional.'],
      ['Si lo ___ antes, no habría cometido ese error.', 'hubiera sabido', ['supiera', 'hubiera sabido', 'sabría'], 'Irrealer Vergangenheitsfall: si + Pluscuamperfecto de subjuntivo.'],
      ['Si me ___ caso, ahora no estaríamos así.', 'hubieras hecho', ['hicieras', 'hubieras hecho', 'harías'], 'Gemischter Fall: Bedingung in der Vergangenheit, Folge in der Gegenwart.'],
      ['Como no ___ a tiempo, empezaremos sin ti.', 'llegues', ['llegas', 'llegues', 'llegarás'], 'como mit Subjuntivo drückt eine warnende Bedingung aus.'],
      ['En caso de que ___ dudas, escríbeme.', 'surjan', ['surgen', 'surjan', 'surgirán'], 'en caso de que verlangt immer Subjuntivo.'],
      ['Yo que tú, ___ con el jefe primero.', 'hablaría', ['hablo', 'hablaría', 'hablara'], 'yo que tú + Condicional als Ratschlag.'],
      ['De ___ sabido la verdad, habría actuado de otro modo.', 'haber', ['haber', 'habiendo', 'habría'], 'de + Infinitiv compuesto ersetzt den si-Satz im gehobenen Register.']
    ],
    pasiva: [
      ['El informe ___ publicado por el ministerio en 2024.', 'fue', ['fue', 'estuvo', 'se'], 'Vorgangspassiv mit ser + Partizip, Urheber mit por.'],
      ['La puerta ___ cerrada cuando llegamos.', 'estaba', ['era', 'estaba', 'se'], 'Zustandspassiv mit estar: Ergebnis, nicht Vorgang.'],
      ['___ venden pisos en toda la zona.', 'Se', ['Se', 'Son', 'Están'], 'Pasiva refleja: se + Verb in 3. Person, im Spanischen weit üblicher als ser + Partizip.'],
      ['___ busca personal con experiencia.', 'Se', ['Se', 'Es', 'Está'], 'Unpersönliches se mit Singular, wenn kein Subjekt kongruiert.'],
      ['Los resultados ___ analizados por dos revisores.', 'fueron', ['fueron', 'estuvieron', 'se'], 'Ser-Passiv ist in wissenschaftlichen Texten üblich, sonst eher die pasiva refleja.'],
      ['En esta empresa ___ trabaja mucho.', 'se', ['se', 'es', 'está'], 'Unpersönliche Aussage ohne genannten Handelnden.'],
      ['El problema ___ resuelto hace semanas.', 'está', ['está', 'es', 'se'], 'estar + Partizip beschreibt den erreichten Zustand.'],
      ['___ dice que habrá cambios.', 'Se', ['Se', 'Es', 'Está'], 'se dice que entspricht dem deutschen „man sagt".']
    ],
    perifrasis: [
      ['___ de llegar, aún tiene el abrigo puesto.', 'Acaba', ['Acaba', 'Lleva', 'Viene'], 'acabar de + Infinitiv: etwas ist gerade geschehen.'],
      ['___ estudiando español tres años.', 'Llevo', ['Llevo', 'Acabo', 'Vuelvo'], 'llevar + Gerundio: Dauer bis in die Gegenwart.'],
      ['___ a llover en cualquier momento.', 'Va', ['Va', 'Viene', 'Deja'], 'ir a + Infinitiv: unmittelbare Zukunft.'],
      ['No ___ de repetir lo mismo.', 'deja', ['deja', 'vuelve', 'lleva'], 'no dejar de + Infinitiv: etwas hört nicht auf.'],
      ['___ a leer el capítulo porque no entendí nada.', 'Volví', ['Volví', 'Dejé', 'Llevé'], 'volver a + Infinitiv: etwas erneut tun.'],
      ['Tras el aviso, ___ por aceptar la oferta.', 'acabó', ['acabó', 'siguió', 'anduvo'], 'acabar por + Infinitiv: schließlich doch tun.'],
      ['___ pensando en cambiar de trabajo.', 'Ando', ['Ando', 'Doy', 'Pongo'], 'andar + Gerundio: umgangssprachlich für ein anhaltendes Beschäftigtsein.'],
      ['Nos ___ por terminar el proyecto esta semana.', 'ponemos', ['ponemos', 'echamos', 'damos'], 'ponerse a + Infinitiv wäre „anfangen"; hier passt die Variante mit ponerse.']
    ],
    relativos: [
      ['El investigador ___ artículo citamos ayer vendrá mañana.', 'cuyo', ['que', 'cuyo', 'quien'], 'cuyo zeigt Besitz und richtet sich nach dem folgenden Substantiv.'],
      ['La colega con ___ trabajo es de Sevilla.', 'la que', ['que', 'la que', 'cuya'], 'Nach Präposition steht el que / la que oder quien, nie das bloße que.'],
      ['Los datos, ___ fueron revisados, confirman la hipótesis.', 'los cuales', ['que', 'los cuales', 'quienes'], 'el cual / los cuales wirkt formell und trennt klar vom vorherigen Nomen.'],
      ['Fue entonces ___ entendí el problema.', 'cuando', ['que', 'cuando', 'donde'], 'Zeitangabe: cuando statt que im gepflegten Stil.'],
      ['Ese es el motivo por el ___ dimitió.', 'que', ['que', 'cual', 'cuyo'], 'por el que oder por el cual, beides korrekt; cuyo wäre falsch.'],
      ['Quien ___ la verdad, que hable ahora.', 'sepa', ['sabe', 'sepa', 'sabrá'], 'Relativsatz mit unbestimmtem Bezug verlangt Subjuntivo.'],
      ['Busco un piso que ___ luminoso.', 'sea', ['es', 'sea', 'será'], 'Gesuchtes, nicht identifiziertes Objekt: Subjuntivo.'],
      ['Tengo un piso que ___ muy luminoso.', 'es', ['es', 'sea', 'fuera'], 'Konkretes, existierendes Objekt: Indikativ.']
    ],
    indirecto: [
      ['Dijo: „Llegaré tarde." → Dijo que ___ tarde.', 'llegaría', ['llega', 'llegaría', 'llegara'], 'Futuro wird im Bericht zum Condicional.'],
      ['Dijo: „Estoy cansado." → Dijo que ___ cansado.', 'estaba', ['está', 'estaba', 'estuviera'], 'Presente wird zum Imperfecto.'],
      ['Dijo: „Lo hice ayer." → Dijo que lo ___ el día anterior.', 'había hecho', ['hizo', 'había hecho', 'haría'], 'Indefinido wird zum Pluscuamperfecto, ayer zu el día anterior.'],
      ['Me pidió: „Ven pronto." → Me pidió que ___ pronto.', 'fuera', ['voy', 'fuera', 'iría'], 'Aufforderung im Bericht: Imperfecto de subjuntivo.'],
      ['Preguntó: „¿Dónde vives?" → Preguntó dónde ___.', 'vivía', ['vives', 'vivía', 'vivieras'], 'Indirekte Frage ohne Fragezeichen, Zeitverschiebung wie oben.'],
      ['Dice: „Mañana vuelvo." → Dice que ___ mañana.', 'vuelve', ['vuelve', 'volvía', 'volvería'], 'Steht das einleitende Verb im Presente, bleibt die Zeit meist stehen.'],
      ['Dijo: „Habría ido." → Dijo que ___ ido.', 'habría', ['había', 'habría', 'hubiera'], 'Condicional compuesto bleibt erhalten.'],
      ['Nos advirtió: „No toquéis nada." → Nos advirtió que no ___ nada.', 'tocáramos', ['tocamos', 'tocáramos', 'tocaríamos'], 'Verneinter Imperativ wird zum Imperfecto de subjuntivo.']
    ],
    conectores: [
      ['El estudio es pequeño; ___, sus resultados son consistentes.', 'no obstante', ['no obstante', 'por ende', 'es decir'], 'Einschränkung: no obstante entspricht „nichtsdestotrotz".'],
      ['No se encontró efecto; ___, la hipótesis queda en entredicho.', 'por ende', ['por ende', 'si bien', 'en cambio'], 'Folge: por ende ist das formelle „folglich".'],
      ['___ el método es sólido, la muestra resulta escasa.', 'Si bien', ['Si bien', 'Por ende', 'Es decir'], 'si bien leitet ein Zugeständnis ein, gehobener als aunque.'],
      ['Se midió la adherencia, ___, cuántos pacientes tomaron la medicación.', 'es decir', ['es decir', 'no obstante', 'de ahí que'], 'Präzisierung: es decir erklärt den vorangehenden Begriff.'],
      ['Los datos eran escasos; ___ se repitiera el análisis.', 'de ahí que', ['de ahí que', 'por lo tanto', 'puesto que'], 'de ahí que verlangt Subjuntivo und nennt die Folge.'],
      ['___ los resultados preliminares, conviene ser cauto.', 'A tenor de', ['A tenor de', 'Pese a', 'Con tal de'], 'a tenor de heißt „gemäß, nach Maßgabe von".'],
      ['Aceptó el puesto ___ poder mudarse a Madrid.', 'con tal de', ['con tal de', 'a fin de que', 'pese a'], 'con tal de + Infinitiv: Bedingung, die man in Kauf nimmt.'],
      ['Se amplió el plazo ___ todos pudieran participar.', 'a fin de que', ['a fin de que', 'con tal de', 'a tenor de'], 'a fin de que + Subjuntivo: formeller Finalsatz.']
    ]
  });
})();
