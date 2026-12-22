// Spreekwoorden: Stufe|Niederländisch|wörtlich|Bedeutung|1 = typisch niederländisch
window.REFRANES=`
A|Oefening baart kunst|Übung gebiert Kunst|Übung macht den Meister
A|Beter laat dan nooit|Besser spät als nie|Besser spät als nie
A|Oost west, thuis best|Ost, West, zu Hause am besten|Daheim ist es am schönsten
A|De appel valt niet ver van de boom|Der Apfel fällt nicht weit vom Baum|Kinder geraten nach den Eltern
A|Geen rozen zonder doornen|Keine Rosen ohne Dornen|Nichts Schönes ohne Mühe
A|Tijd is geld|Zeit ist Geld|Zeit ist Geld
A|Alle begin is moeilijk|Aller Anfang ist schwer|Aller Anfang ist schwer
A|Al doende leert men|Im Tun lernt man|Durch Übung wird man klug
A|Vele kleintjes maken een grote|Viele Kleine machen ein Großes|Kleinvieh macht auch Mist
A|Doe maar gewoon, dan doe je al gek genoeg|Sei einfach normal, das ist verrückt genug|Nicht auffallen, nicht angeben — das niederländische Grundgesetz|1
B|De kat uit de boom kijken|Die Katze aus dem Baum schauen|Erst mal abwarten, wie es läuft|1
B|Met de deur in huis vallen|Mit der Tür ins Haus fallen|Ohne Umschweife zur Sache kommen
B|Het regent pijpenstelen|Es regnet Pfeifenstiele|Es schüttet wie aus Eimern|1
B|Nu komt de aap uit de mouw|Jetzt kommt der Affe aus dem Ärmel|Jetzt zeigt sich die wahre Absicht|1
B|Dat is een storm in een glas water|Ein Sturm im Wasserglas|Viel Lärm um nichts
B|Wie het laatst lacht, lacht het best|Wer zuletzt lacht, lacht am besten|Wer zuletzt lacht, lacht am besten
B|Als de kat van huis is, dansen de muizen op tafel|Ist die Katze aus dem Haus, tanzen die Mäuse auf dem Tisch|Ohne Aufsicht wird es wild
B|Het zijn niet allemaal koks die lange messen dragen|Nicht alle, die lange Messer tragen, sind Köche|Nicht jeder, der so aussieht, kann es auch
B|Beter één vogel in de hand dan tien in de lucht|Besser ein Vogel in der Hand als zehn in der Luft|Der Spatz in der Hand
B|Over koetjes en kalfjes praten|Über Kühchen und Kälbchen reden|Smalltalk machen|1
C|Wie zijn billen brandt, moet op de blaren zitten|Wer sich den Hintern verbrennt, muss auf den Blasen sitzen|Jeder trägt die Folgen seines Tuns|1
C|De soep wordt niet zo heet gegeten als ze wordt opgediend|Die Suppe wird nicht so heiß gegessen, wie sie serviert wird|Es wird nichts so heiß gegessen, wie es gekocht wird
C|Er is geen land mee te bezeilen|Damit ist kein Land zu besegeln|Mit dem ist nicht auszukommen|1
C|Van een mug een olifant maken|Aus einer Mücke einen Elefanten machen|Aus einer Mücke einen Elefanten machen
C|Hoge bomen vangen veel wind|Hohe Bäume fangen viel Wind|Wer heraussticht, bekommt Gegenwind
C|Zoals het klokje thuis tikt, tikt het nergens|Wie das Ührchen zu Hause tickt, tickt es nirgends|Zu Hause ist es am besten|1
C|Praatjes vullen geen gaatjes|Geschwätz füllt keine Löcher|Reden allein bringt nichts|1
C|Dat is andere koek|Das ist anderer Kuchen|Das ist etwas ganz anderes|1
C|Iemand een hak zetten|Jemandem eine Hacke setzen|Jemandem eins auswischen|1
C|De handdoek in de ring gooien|Das Handtuch in den Ring werfen|Das Handtuch werfen
`.trim().split("\n").map(l=>{const p=l.split("|");return{lvl:p[0],nl:p[1],lit:p[2],de:p[3],pe:!!p[4]}});
