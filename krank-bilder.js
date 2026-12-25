/* Echo · echte Befundbilder zu den Krankheitsfällen (25.12.2026). Nur Bilder aus Artikeln mit Lizenz CC BY (geprüft über Europe PMC),
   gefunden über NLM Open-i, verkleinert bzw. zugeschnitten. Die Bilder zeigen nicht die beschriebene Person, sondern ein Beispiel.
   f = Datei in med-img/fall/, t = neutrale Bildunterschrift vor der Lösung, d = Erklärung nach der Lösung, q = Quelle, l = Lizenz, u = Artikel */
window.KRANKBILD = (() => {
  const p = (f, t, d, q, id) => ({ f: f + '.webp', t, d, q, l: 'CC BY', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC' + id + '/' });
  return {
    stemi: p('stemi', 'EKG', 'Infarkt der Vorderseitenwand mit ST-Hebungen', 'Oliveri et al., Eur Heart J Case Rep 2024', '10868541'),
    ptx: p('ptx', 'Röntgenbild des Brustkorbs (rechts im Körper ist links im Bild)', 'Rechts ist der Raum schwarz und ohne Lungengefäße. Die Person hat zusätzlich eine Skoliose', 'Hamada et al., Cureus 2024', '11416064'),
    le: p('le', 'CT des Brustkorbs mit Kontrastmittel', 'Der Pfeil zeigt das Gerinnsel als dunkle Aussparung in der hellen Lungenarterie', 'Nahidi et al., Cureus 2021', '8714042'),
    sichel: p('sichel', 'Blutausstrich unter dem Mikroskop', 'Der Pfeil zeigt eine Sichelzelle', 'Tokuno et al., Cureus 2025', '12263166'),
    zoel: p('zoel', 'Schleimhaut des Zwölffingerdarms unter dem Mikroskop', 'Die Zotten sind verkürzt und plump', 'Ventura et al., Sao Paulo Med J 2014', '10496779'),
    ms: p('ms', 'MRT des Gehirns, FLAIR', 'Helle Herde neben den Hirnkammern', 'Nouha et al., Iran J Neurol 2019', '6626605'),
    edh: p('edh', 'CT des Kopfes (die Linien stammen von einer Messung)', 'Linsenförmige Blutung zwischen Knochen und Dura', 'Liao et al., Cureus 2024', '10917467'),
    em: p('borreliose', 'Hautbefund am Bein', 'Wanderröte (Erythema migrans). Wie hier blasst die Mitte nicht immer ab', 'Földvári et al., Emerg Infect Dis 2005', '3367353'),
    ftd: p('ftd', 'MRT des Gehirns, T1', 'Mäßiger Schwund von Stirn- und Schläfenlappen, die Furchen sind erweitert', 'Li et al., BMC Psychiatry 2020', '7079379')
  };
})();
