// Ordsprog: Stufe|Dänisch|wörtlich|Bedeutung|1 = typisch dänisch, im Deutschen ohne Entsprechung
window.REFRANES=`
A|Øvelse gør mester|Übung macht den Meister|Übung macht den Meister
A|Bedre sent end aldrig|Besser spät als nie|Besser spät als nie
A|Ude godt, hjemme bedst|Draußen gut, zu Hause am besten|Daheim ist es am schönsten
A|Æblet falder ikke langt fra stammen|Der Apfel fällt nicht weit vom Stamm|Kinder geraten nach den Eltern
A|Ingen roser uden torne|Keine Rosen ohne Dornen|Nichts Schönes ohne Mühe
A|Tid er penge|Zeit ist Geld|Zeit ist Geld
A|Man skal ikke skue hunden på hårene|Man soll den Hund nicht nach den Haaren beurteilen|Nicht nach dem Äußeren urteilen
A|Alting har en ende|Alles hat ein Ende|Auch Schwieriges geht vorbei
A|Den, der venter på noget godt, venter aldrig for længe|Wer auf etwas Gutes wartet, wartet nie zu lange|Gut Ding will Weile haben
A|Mange bække små gør en stor å|Viele kleine Bäche machen einen großen Fluss|Kleinvieh macht auch Mist
B|Man skal smede, mens jernet er varmt|Man muss schmieden, solange das Eisen heiß ist|Die Gelegenheit nutzen
B|Man skal ikke sælge skindet, før bjørnen er skudt|Man soll das Fell nicht verkaufen, bevor der Bär geschossen ist|Den Tag nicht vor dem Abend loben
B|Der er ingen ko på isen|Es ist keine Kuh auf dem Eis|Kein Grund zur Sorge, alles im Griff|1
B|At have en ræv bag øret|Einen Fuchs hinter dem Ohr haben|Ein Schlitzohr sein, etwas im Schilde führen|1
B|Når katten er ude, spiller musene på bordet|Wenn die Katze draußen ist, tanzen die Mäuse auf dem Tisch|Ohne Aufsicht wird es wild
B|Brændt barn skyr ilden|Ein verbranntes Kind meidet das Feuer|Gebranntes Kind scheut das Feuer
B|Små gryder har også ører|Auch kleine Töpfe haben Ohren|Kinder hören mehr mit, als man denkt
B|Man kan ikke både blæse og have mel i munden|Man kann nicht gleichzeitig blasen und Mehl im Mund haben|Beides zugleich geht nicht|1
B|Enhver er sin egen lykkes smed|Jeder ist seines eigenen Glückes Schmied|Jeder ist seines Glückes Schmied
B|Hvad man ikke har i hovedet, må man have i benene|Was man nicht im Kopf hat, muss man in den Beinen haben|Wer nicht denkt, muss laufen
C|Som man reder, så ligger man|Wie man bettet, so liegt man|Jeder trägt die Folgen seiner Entscheidungen
C|Krage søger mage|Die Krähe sucht ihresgleichen|Gleich und gleich gesellt sich gern
C|Man skal ikke kaste med sten, når man selv bor i glashus|Man soll nicht mit Steinen werfen, wenn man selbst im Glashaus wohnt|Erst vor der eigenen Tür kehren
C|Nød lærer nøgen kvinde at spinde|Not lehrt die nackte Frau zu spinnen|Not macht erfinderisch
C|Den, der graver en grav for andre, falder selv i den|Wer anderen eine Grube gräbt, fällt selbst hinein|Wer anderen eine Grube gräbt …
C|Det er ikke alt guld, der glimter|Es ist nicht alles Gold, was glänzt|Der Schein trügt
C|Der er langt fra ord til handling|Von Worten zu Taten ist es weit|Reden ist leicht, handeln schwer
C|At gå planken ud|Die Planke zu Ende gehen|Etwas bis zum bitteren Ende durchziehen|1
C|At have rotter på loftet|Ratten auf dem Dachboden haben|Nicht ganz richtig im Kopf sein|1
C|Nu har jeg aldrig set så galt|So verrückt habe ich es noch nie gesehen|Ausruf des Staunens, halb empört, halb amüsiert|1
`.trim().split("\n").map(l=>{const p=l.split("|");return{lvl:p[0],da:p[1],lit:p[2],de:p[3],pe:!!p[4]}});
