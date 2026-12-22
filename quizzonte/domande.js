/* Archivio domande.
   Una riga = una domanda:  testo|giusta|sbagliata|sbagliata|sbagliata #curiosità (facoltativa)
   Vero o falso:            V:affermazione   oppure   F:affermazione #spiegazione
   Per ogni argomento tre blocchi: 1 = facile, 2 = media, 3 = difficile. */
const DOMANDE = {
grandi: {
storia: { nome:"Storia", 1:`
Chi arrivò in America nel 1492?|Cristoforo Colombo|Marco Polo|Amerigo Vespucci|Ferdinando Magellano
Quale città fu sepolta dall'eruzione del Vesuvio nel 79 d.C.?|Pompei|Siracusa|Paestum|Taranto
In che anno l'Italia è diventata una Repubblica?|1946|1861|1922|1948 #Il referendum si tenne il 2 e 3 giugno 1946.
Chi guidò la spedizione dei Mille?|Giuseppe Garibaldi|Giuseppe Mazzini|Camillo Cavour|Carlo Alberto
In quale anno è caduto il Muro di Berlino?|1989|1979|1991|1985
Chi era Cleopatra?|Una regina d'Egitto|Una dea greca|Un'imperatrice romana|Una regina persiana
V:Roma è stata la capitale di un impero.
Quale popolo costruì Machu Picchu?|Gli Inca|I Maya|Gli Aztechi|Gli Olmechi`, 2:`
Quale fu la prima capitale del Regno d'Italia?|Torino|Firenze|Roma|Milano #Poi toccò a Firenze e, nel 1871, a Roma.
In quale anno fu concessa la Magna Carta?|1215|1066|1492|1348
Chi fu il primo imperatore romano?|Augusto|Giulio Cesare|Nerone|Traiano
Dove morì Napoleone?|A Sant'Elena|All'Elba|A Waterloo|A Parigi
Quale guerra si concluse con la pace di Vestfalia?|La guerra dei Trent'anni|La guerra dei Cent'anni|La guerra delle Due Rose|La guerra di Crimea
F:La guerra dei Cent'anni durò esattamente cento anni. #Durò dal 1337 al 1453: 116 anni, con diverse tregue.
Come si chiamava Istanbul prima di chiamarsi Costantinopoli?|Bisanzio|Troia|Efeso|Antiochia
Chi fu la prima donna a vincere un premio Nobel?|Marie Curie|Rita Levi-Montalcini|Grazia Deledda|Madre Teresa`, 3:`
In quale battaglia del 216 a.C. Annibale travolse i Romani?|Canne|Zama|Trasimeno|Trebbia #Si combatté in Puglia, vicino all'attuale Barletta.
Quale imperatore bizantino fece costruire l'attuale Santa Sofia?|Giustiniano|Costantino|Teodosio|Eraclio
In che anno cadde Costantinopoli?|1453|1492|1204|1517
Quale trattato del 1494 divise il Nuovo Mondo tra Spagna e Portogallo?|Tordesillas|Utrecht|Cateau-Cambrésis|Campoformio
Chi era il re di Francia prima della Rivoluzione del 1789?|Luigi XVI|Luigi XIV|Luigi XV|Carlo X
Chi fu re di Sicilia e imperatore, detto "Stupor mundi"?|Federico II di Svevia|Ruggero II|Carlo d'Angiò|Manfredi
Con quale battaglia, nel 1066, i Normanni conquistarono l'Inghilterra?|Hastings|Azincourt|Bosworth|Crécy
F:I Vichinghi portavano elmi con le corna in battaglia. #È un'immagine nata nell'Ottocento, anche grazie ai costumi delle opere di Wagner.`},
geografia: { nome:"Geografia", 1:`
Qual è il fiume più lungo d'Italia?|Il Po|Il Tevere|L'Adige|L'Arno
In quale regione si trova l'Etna?|Sicilia|Campania|Calabria|Sardegna
Quale stato ha la forma di uno stivale?|L'Italia|La Grecia|La Spagna|Il Portogallo
Qual è l'oceano più grande?|Il Pacifico|L'Atlantico|L'Indiano|L'Artico
In quale continente si trova l'Egitto?|Africa|Asia|Europa|Oceania
Quante sono le regioni italiane?|20|18|21|22
In quale città si trova il Colosseo?|Roma|Verona|Napoli|Milano
F:Milano si affaccia sul mare.`, 2:`
Qual è il lago più grande d'Italia?|Il lago di Garda|Il lago Maggiore|Il lago di Como|Il Trasimeno
Quale stretto separa la Sicilia dalla Calabria?|Messina|Bonifacio|Gibilterra|Otranto
Qual è il paese più esteso del mondo?|Russia|Canada|Cina|Stati Uniti
In quale regione si trovano i trulli di Alberobello?|Puglia|Basilicata|Umbria|Molise
Qual è lo stato più piccolo del mondo?|Città del Vaticano|Monaco|San Marino|Liechtenstein
Quale catena montuosa separa Francia e Spagna?|I Pirenei|Le Alpi|I Carpazi|I Balcani
Quale fiume attraversa Parigi?|La Senna|La Loira|Il Rodano|Il Reno
V:Istanbul si trova su due continenti. #È divisa dal Bosforo tra Europa e Asia.`, 3:`
Qual è il lago più profondo del mondo?|Bajkal|Tanganica|Superiore|Titicaca #Supera i 1.600 metri di profondità.
Quale paese sudamericano non ha sbocco sul mare?|Bolivia|Ecuador|Uruguay|Perù
Qual è il capoluogo del Molise?|Campobasso|Isernia|Termoli|Potenza
Quale paese ha più fusi orari contando i territori d'oltremare?|Francia|Russia|Stati Uniti|Regno Unito #Sono 12, grazie alle isole sparse negli oceani.
In quale mare si trova l'isola di Gotland?|Mar Baltico|Mare del Nord|Mar di Norvegia|Mar Bianco
Quale stato è interamente circondato dal Sudafrica?|Lesotho|Eswatini|Botswana|Malawi
Qual è la montagna più alta d'Africa?|Kilimangiaro|Monte Kenya|Ruwenzori|Toubkal
F:La capitale dell'Australia è Sydney. #È Canberra, scelta come compromesso tra Sydney e Melbourne.`},
scienza: { nome:"Scienza", 1:`
Qual è il pianeta più vicino al Sole?|Mercurio|Venere|Marte|Terra
Di che cosa è fatta l'acqua?|Idrogeno e ossigeno|Idrogeno e azoto|Ossigeno e carbonio|Elio e ossigeno
Quale organo pompa il sangue?|Il cuore|Il fegato|I polmoni|I reni
Quale gas respiriamo per vivere?|Ossigeno|Elio|Idrogeno|Metano
Quante zampe ha un ragno?|8|6|10|12
Quale scienziato è legato alla storia della mela che cade?|Isaac Newton|Albert Einstein|Galileo Galilei|Charles Darwin
A quanti gradi bolle l'acqua al livello del mare?|100 °C|90 °C|80 °C|120 °C
V:La Luna gira intorno alla Terra.`, 2:`
Qual è l'organo più esteso del corpo umano?|La pelle|Il fegato|L'intestino|Il cervello
Quale pianeta ha la giornata più lunga del suo anno?|Venere|Marte|Giove|Mercurio #Un giro su se stesso dura 243 giorni terrestri, uno intorno al Sole 225.
Quale parte della cellula contiene il DNA?|Il nucleo|La membrana|Il ribosoma|Il vacuolo
Chi formulò la teoria della relatività?|Albert Einstein|Niels Bohr|Enrico Fermi|Max Planck
Quanto impiega circa la luce del Sole ad arrivare sulla Terra?|8 minuti|8 secondi|1 ora|1 giorno
Quale gas è il più abbondante nell'aria?|Azoto|Ossigeno|Anidride carbonica|Argon
F:Il vetro è un metallo.
V:I polpi hanno tre cuori. #E il loro sangue è blu, perché contiene rame.`, 3:`
Quale particella ha carica negativa?|Elettrone|Protone|Neutrone|Fotone
Quale vitamina produce la pelle con il sole?|Vitamina D|Vitamina C|Vitamina K|Vitamina B12
Qual è l'elemento più abbondante nell'universo?|Idrogeno|Elio|Ossigeno|Carbonio
Come si chiama la scala che misura la durezza dei minerali?|Mohs|Richter|Kelvin|Beaufort
Quale unità misura la resistenza elettrica?|Ohm|Ampere|Volt|Watt
Quante ossa ha di solito un adulto?|206|186|226|306 #Un neonato ne ha di più: molte si fondono crescendo.
Chi scoprì la penicillina?|Alexander Fleming|Louis Pasteur|Edward Jenner|Robert Koch
F:Il suono viaggia più veloce nell'aria che nell'acqua. #In acqua è più di quattro volte più veloce.`},
cinema: { nome:"Cinema e TV", 1:`
Nel film di James Cameron, contro cosa urta il Titanic?|Un iceberg|Uno scoglio|Una balena|Un'altra nave
Come si chiama il maghetto con la cicatrice a forma di saetta?|Harry Potter|Ron Weasley|Frodo|Merlino
In "La vita è bella" chi interpreta Guido?|Roberto Benigni|Massimo Troisi|Carlo Verdone|Nino Manfredi
Quale film parla di un parco con dinosauri viventi?|Jurassic Park|King Kong|Avatar|Lo squalo
Chi è il papà di Luke Skywalker?|Darth Vader|Obi-Wan Kenobi|Yoda|Han Solo
Quale agente segreto ha il numero 007?|James Bond|Jason Bourne|Ethan Hunt|Austin Powers
In "Mamma, ho perso l'aereo" come si chiama il bambino?|Kevin|Buzz|Peter|Billy
V:Bud Spencer e Terence Hill erano entrambi italiani. #Si chiamavano Carlo Pedersoli e Mario Girotti.`, 2:`
Quale film di Fellini ha la scena nella Fontana di Trevi?|La dolce vita|Amarcord|8½|La strada
Chi interpreta Forrest Gump?|Tom Hanks|Tom Cruise|Robin Williams|Kevin Costner
Chi ha composto le musiche di "Il buono, il brutto, il cattivo"?|Ennio Morricone|Nino Rota|Nicola Piovani|Hans Zimmer
In quale città è ambientata la serie "Friends"?|New York|Los Angeles|Chicago|Boston
Quale pillola sceglie Neo in "Matrix"?|Rossa|Blu|Verde|Gialla
Chi interpreta Fantozzi?|Paolo Villaggio|Lino Banfi|Renato Pozzetto|Alberto Sordi
Quali nomi in codice usano i rapinatori della "Casa di carta"?|Città|Colori|Animali|Pianeti
F:"Star Wars" è uscito al cinema prima di "2001: Odissea nello spazio". #"2001" è del 1968, il primo "Star Wars" del 1977.`, 3:`
Quale film vinse l'Oscar come miglior film nel 2020, primo in lingua non inglese?|Parasite|Roma|1917|La grande bellezza
Chi diresse "Ladri di biciclette"?|Vittorio De Sica|Roberto Rossellini|Luchino Visconti|Federico Fellini
Quale regista appare in piccoli cameo in quasi tutti i suoi film?|Alfred Hitchcock|Stanley Kubrick|Orson Welles|Billy Wilder
Come si chiama l'hotel di "Shining"?|Overlook|Bates|Continental|Grand Budapest
Quale film italiano vinse l'Oscar come miglior film straniero nel 1990?|Nuovo Cinema Paradiso|Mediterraneo|Il postino|La vita è bella
Che cosa significa "Rosebud" in "Quarto potere"?|È uno slittino|È una nave|È una villa|È un cavallo
Chi interpreta il Joker nel film del 2019?|Joaquin Phoenix|Heath Ledger|Jared Leto|Jack Nicholson
In quale isola greca fu girato gran parte di "Mamma Mia!"?|Skopelos|Santorini|Mykonos|Creta`},
musica: { nome:"Musica", 1:`
Quante corde ha di solito una chitarra?|6|4|5|8
Quale strumento ha tasti bianchi e neri?|Il pianoforte|Il violino|Il flauto|La tromba
Chi cantava nei Queen?|Freddie Mercury|David Bowie|Mick Jagger|Sting
Da quale città venivano i Beatles?|Liverpool|Londra|Manchester|Dublino
In quale città si svolge il Festival della canzone italiana?|Sanremo|Rimini|Napoli|Verona
Chi canta "Nel blu dipinto di blu", detta "Volare"?|Domenico Modugno|Claudio Villa|Adriano Celentano|Gianni Morandi
Quante sono le note musicali?|7|5|8|10
V:Beethoven continuò a comporre anche da sordo.`, 2:`
Chi ha scritto "Le quattro stagioni"?|Antonio Vivaldi|Giuseppe Verdi|Johann Sebastian Bach|Gioachino Rossini
Quale opera di Verdi è ambientata in Egitto?|Aida|Nabucco|Rigoletto|La traviata
Chi cantava "La canzone di Marinella"?|Fabrizio De André|Lucio Battisti|Lucio Dalla|Francesco Guccini
Quale artista era detto "il re del pop"?|Michael Jackson|Elvis Presley|Prince|Stevie Wonder
Quale gruppo ha inciso "The Dark Side of the Moon"?|Pink Floyd|Led Zeppelin|Genesis|Deep Purple
Quale gruppo italiano vinse l'Eurovision nel 2021?|Måneskin|Negramaro|Il Volo|Pinguini Tattici Nucleari
A quale famiglia di strumenti appartiene il sassofono?|Legni|Ottoni|Archi|Percussioni #È di metallo, ma suona grazie a un'ancia di legno.
F:Mozart era italiano. #Era nato a Salisburgo.`, 3:`
Quale opera di Puccini è rimasta incompiuta?|Turandot|Tosca|La bohème|Madama Butterfly
Quante sinfonie numerate ha composto Beethoven?|9|5|7|12
In quale città costruiva violini Stradivari?|Cremona|Brescia|Venezia|Mantova
Chi ha scritto il "Bolero"?|Maurice Ravel|Claude Debussy|Georges Bizet|Erik Satie
Che cosa indica "piano" su uno spartito?|Suonare a basso volume|Suonare lentamente|Suonare veloce|Fare una pausa
Quale jazzista era soprannominato "Satchmo"?|Louis Armstrong|Miles Davis|Duke Ellington|Charlie Parker
Chi scrisse il libretto del "Don Giovanni" di Mozart?|Lorenzo Da Ponte|Pietro Metastasio|Arrigo Boito|Francesco Maria Piave
Quante linee ha un pentagramma?|5|4|6|7`},
sport: { nome:"Sport", 1:`
Quanti giocatori ha in campo una squadra di calcio?|11|10|9|12
Di che colore è la maglia del leader al Giro d'Italia?|Rosa|Gialla|Verde|Rossa
Ogni quanti anni si tengono i Giochi olimpici estivi?|4|2|3|5
In quale sport si usa la racchetta e si gioca a Wimbledon?|Tennis|Badminton|Squash|Padel
Quanti cerchi ha il simbolo olimpico?|5|4|6|7
Di che colore è la carta che espelle un calciatore?|Rossa|Gialla|Blu|Nera
Quanti punti vale una schiacciata a basket?|2|1|3|4
V:La Nazionale italiana gioca in maglia azzurra.`, 2:`
In che anno l'Italia vinse il Mondiale di calcio in Germania?|2006|1998|2002|2010
Quanto è lunga una maratona?|42,195 km|40 km|38,5 km|45 km
In quale sport ha brillato Federica Pellegrini?|Nuoto|Scherma|Sci|Atletica
Quale squadra di Formula 1 ha sede a Maranello?|Ferrari|McLaren|Williams|Red Bull
Quanti giocatori ha in campo una squadra di pallavolo?|6|5|7|8
Chi vinse i 100 metri maschili ai Giochi di Tokyo?|Marcell Jacobs|Usain Bolt|Fred Kerley|Filippo Tortu
Quale pilota è soprannominato "il Dottore"?|Valentino Rossi|Max Biaggi|Marco Simoncelli|Loris Capirossi
F:Nel rugby si può passare la palla in avanti con le mani.`, 3:`
In quale città si tennero le prime Olimpiadi moderne, nel 1896?|Atene|Parigi|Londra|Roma
Chi vinse la maratona olimpica di Roma 1960 correndo scalzo?|Abebe Bikila|Haile Gebrselassie|Emil Zátopek|Dorando Pietri
Quante medaglie d'oro olimpiche ha vinto Michael Phelps?|23|18|28|14
Qual è il punteggio massimo in una partita di bowling?|300|200|250|400
Chi segnò tre gol al Brasile nel Mondiale 1982?|Paolo Rossi|Marco Tardelli|Bruno Conti|Alessandro Altobelli
Quale tennista ha vinto 14 volte il Roland Garros?|Rafael Nadal|Roger Federer|Novak Djokovic|Björn Borg
In quale sport si compete per l'America's Cup?|Vela|Golf|Polo|Canottaggio
Con quale mossa di boxe si colpisce dal basso verso l'alto?|Montante|Gancio|Diretto|Jab`},
cucina: { nome:"Cucina", 1:`
Qual è l'ingrediente principale del guacamole?|Avocado|Zucchina|Pisello|Cetriolo
Con quale formaggio si fa la pizza Margherita?|Mozzarella|Gorgonzola|Pecorino|Taleggio
Quale spezia dà il giallo al risotto alla milanese?|Zafferano|Curcuma|Curry|Paprica
Di quale città è tipico il panettone?|Milano|Verona|Siena|Napoli
Da quale frutto si ricava il vino?|Uva|Mela|Ciliegia|Fico
Da quale regione vengono i cannoli?|Sicilia|Liguria|Veneto|Lazio
Quale erba è la base del pesto genovese?|Basilico|Prezzemolo|Menta|Salvia
F:Nella carbonara tradizionale c'è la panna. #Bastano uova, guanciale, pecorino e pepe.`, 2:`
Quale pasta pugliese si serve con le cime di rapa?|Orecchiette|Trofie|Bigoli|Pici
Con che cosa si fanno le panelle palermitane?|Farina di ceci|Patate|Riso|Farina di castagne
Quale liquore si usa di solito nel tiramisù?|Marsala|Limoncello|Sambuca|Mirto
Da quale paese viene la paella?|Spagna|Messico|Portogallo|Cuba
Quale dolce natalizio è tipico di Verona?|Pandoro|Panforte|Struffoli|Torrone
Di che cosa è fatta la tahina?|Semi di sesamo|Ceci|Mandorle|Semi di girasole
Che cos'è il "roux"?|Burro e farina cotti insieme|Una marinatura|Un taglio di carne|Un pane francese
V:Il pomodoro è arrivato in Europa dalle Americhe.`, 3:`
Quale salsa si prepara con tuorli, burro chiarificato e limone?|Olandese|Besciamella|Vellutata|Tartara
Qual è la spezia più cara al mondo a peso?|Zafferano|Vaniglia|Cardamomo|Cannella #Per un chilo servono oltre centomila fiori, raccolti a mano.
Che cosa misura la scala di Scoville?|La piccantezza|L'acidità|La dolcezza|La sapidità
Di quale città è tipico il "pani ca' meusa", il panino con la milza?|Palermo|Cagliari|Bari|Reggio Calabria
Da quale pianta si ricava la tequila?|Agave|Canna da zucchero|Mais|Yucca
Qual è l'ingrediente base del miso giapponese?|Soia|Pesce|Alghe|Patata dolce
Quale formaggio si usa nella vera cacio e pepe?|Pecorino romano|Parmigiano Reggiano|Grana Padano|Provolone
Che cosa significa "brunoise"?|Taglio a cubetti piccolissimi|Cottura a vapore|Rosolatura nel burro|Taglio a bastoncini`},
arte: { nome:"Arte e libri", 1:`
Chi ha dipinto la Gioconda?|Leonardo da Vinci|Raffaello|Michelangelo|Botticelli
Chi ha scritto la "Divina Commedia"?|Dante Alighieri|Francesco Petrarca|Giovanni Boccaccio|Ludovico Ariosto
Dove si trova il David originale di Michelangelo?|Firenze|Roma|Pisa|Milano
Chi ha scritto "Pinocchio"?|Carlo Collodi|Gianni Rodari|Edmondo De Amicis|Emilio Salgari
Quale pittore si tagliò un orecchio?|Vincent van Gogh|Paul Gauguin|Claude Monet|Pablo Picasso
Chi sono gli innamorati di Verona nel dramma di Shakespeare?|Romeo e Giulietta|Paolo e Francesca|Otello e Desdemona|Renzo e Lucia
In quale città si trova il museo del Louvre?|Parigi|Londra|Madrid|New York
F:La Cappella Sistina si trova a Firenze. #Si trova in Vaticano.`, 2:`
Chi ha scritto "I promessi sposi"?|Alessandro Manzoni|Giovanni Verga|Ugo Foscolo|Italo Svevo
Chi ha dipinto "Guernica"?|Pablo Picasso|Salvador Dalí|Joan Miró|Francisco Goya
Chi è l'autore del commissario Montalbano?|Andrea Camilleri|Leonardo Sciascia|Gianrico Carofiglio|Carlo Lucarelli
Quale architetto progettò la Sagrada Família?|Antoni Gaudí|Le Corbusier|Renzo Piano|Santiago Calatrava
In "Moby Dick" che animale insegue il capitano Achab?|Una balena|Uno squalo|Un calamaro|Un'orca
Chi ha dipinto "La nascita di Venere"?|Sandro Botticelli|Tiziano|Giorgione|Caravaggio
Chi ha scritto "Il nome della rosa"?|Umberto Eco|Italo Calvino|Primo Levi|Dino Buzzati
V:Il Cenacolo di Leonardo si trova a Milano. #È nel refettorio di Santa Maria delle Grazie.`, 3:`
Chi scolpì "Apollo e Dafne"?|Gian Lorenzo Bernini|Antonio Canova|Donatello|Michelangelo
Quale scrittrice sarda vinse il Nobel nel 1926?|Grazia Deledda|Elsa Morante|Natalia Ginzburg|Matilde Serao
Chi progettò la cupola del Duomo di Firenze?|Filippo Brunelleschi|Leon Battista Alberti|Giotto|Donato Bramante
A quale movimento appartiene Umberto Boccioni?|Futurismo|Cubismo|Metafisica|Impressionismo
Come si chiama il cavallo di don Chisciotte?|Ronzinante|Bucefalo|Baiardo|Incitatus
Chi ha dipinto "Il bacio" conservato alla Pinacoteca di Brera?|Francesco Hayez|Gustav Klimt|Giovanni Fattori|Giacomo Balla
In "Cent'anni di solitudine" come si chiama il villaggio?|Macondo|Comala|Vigàta|Santa María
Chi scrisse "Il Gattopardo"?|Giuseppe Tomasi di Lampedusa|Luigi Pirandello|Federico De Roberto|Vitaliano Brancati`},
natale: { nome:"Natale", 1:`
Che cosa porta la Befana ai bambini cattivi?|Carbone|Patate|Sassi|Cipolle
Quanti sono i Re Magi secondo la tradizione?|3|4|2|7
In quale città è nato Gesù secondo i Vangeli?|Betlemme|Nazaret|Gerusalemme|Gerico
Quale animale traina la slitta di Babbo Natale?|La renna|Il cavallo|L'alce|Il cane
In che giorno si festeggia Santo Stefano?|26 dicembre|24 dicembre|31 dicembre|6 gennaio
Quale pianta si usa per baciarsi a Capodanno?|Il vischio|L'edera|Il pino|L'alloro
Quale legume si mangia a Capodanno per buon augurio?|Le lenticchie|I ceci|I fagioli|Le fave
V:Il pandoro classico non ha i canditi.`, 2:`
Quali doni portarono i Re Magi?|Oro, incenso e mirra|Oro, argento e rame|Pane, vino e olio|Seta, spezie e oro
Chi, secondo la tradizione, creò il primo presepe vivente?|San Francesco d'Assisi|San Nicola|Sant'Antonio|San Benedetto #Accadde a Greccio, nel 1223.
In quale città sono custodite le reliquie di San Nicola?|Bari|Napoli|Palermo|Lecce #San Nicola è la figura da cui è nato Babbo Natale.
Chi ha scritto "Canto di Natale"?|Charles Dickens|Oscar Wilde|Mark Twain|Lewis Carroll
Come si chiama l'avaro protagonista di "Canto di Natale"?|Scrooge|Marley|Cratchit|Fagin
Da quale paese viene la stella di Natale, la pianta rossa?|Messico|Olanda|Israele|Cina
Quale renna ha il naso rosso?|Rudolph|Cometa|Fulmine|Donner
F:In Australia il Natale cade in inverno. #A dicembre laggiù è estate: si festeggia anche in spiaggia.`, 3:`
Quale paese regala ogni anno l'albero di Trafalgar Square a Londra?|Norvegia|Svezia|Canada|Danimarca #È un ringraziamento per l'aiuto ricevuto nella Seconda guerra mondiale.
In quale via di Napoli si trovano le botteghe dei presepi?|San Gregorio Armeno|Via Toledo|Via Chiaia|Via Caracciolo
In quale paese è nata la canzone "Stille Nacht"?|Austria|Germania|Svizzera|Danimarca
In quale balletto di Čajkovskij la storia inizia la vigilia di Natale?|Lo schiaccianoci|Il lago dei cigni|La bella addormentata|Giselle
Che cosa è tradizione mangiare a Natale in Giappone?|Pollo fritto|Sushi|Ramen|Anatra laccata
Quale compositore scrisse "Tu scendi dalle stelle"?|Sant'Alfonso de' Liguori|Giuseppe Verdi|San Filippo Neri|Gioachino Rossini
Con quale nome gli spagnoli chiamano la notte della Vigilia?|Nochebuena|Nochevieja|Navidad|Reyes
In quale paese la notte di Natale scendono 13 "ragazzi di Yule", uno alla volta?|Islanda|Finlandia|Irlanda|Estonia`},
curiosita: { nome:"Curiosità", 1:`
Qual è l'animale terrestre più veloce?|Il ghepardo|Il leone|Il cavallo|L'antilope
Quale animale dorme spesso a testa in giù?|Il pipistrello|Il gufo|Il castoro|Lo scoiattolo
Quanti giorni ha un anno bisestile?|366|365|364|367
Che colore si ottiene mescolando giallo e blu?|Verde|Viola|Arancione|Marrone
Quanti lati ha un esagono?|6|5|7|8
Quale animale è simbolo della pace?|La colomba|L'aquila|Il cigno|Il delfino
V:La scatola nera degli aerei è arancione. #Così si ritrova più facilmente.
F:I pesci rossi ricordano solo per tre secondi. #Hanno una memoria che dura mesi.`, 2:`
Quale frutto è, per i botanici, una bacca?|La banana|La fragola|Il lampone|La mora
Quale uccello sa volare all'indietro?|Il colibrì|Il gabbiano|La rondine|Il falco
Quante caselle ha una scacchiera?|64|100|81|49
Quale animale produce feci a forma di cubo?|Il vombato|Il koala|L'istrice|Il tapiro
Di che colore è la pelle dell'orso polare sotto il pelo?|Nera|Bianca|Rosa|Grigia
Quale parte dell'aereo genera la portanza?|Le ali|La coda|Il muso|Il carrello
V:Il miele, ben conservato, può durare anche secoli.
Quale animale può girare la testa di circa 270 gradi?|Il gufo|Il pappagallo|Il gatto|La giraffa`, 3:`
Come si chiama la paura degli spazi chiusi?|Claustrofobia|Agorafobia|Acrofobia|Aracnofobia
A quale altitudine volano di solito gli aerei di linea?|10-12 km|3-4 km|20-25 km|6-7 km
Come si chiama un gruppo di parole che si legge uguale nei due sensi?|Palindromo|Anagramma|Ossimoro|Acrostico
Qual è la lettera più usata nella lingua italiana?|E|O|S|N
Quale animale australiano ha impronte digitali molto simili alle nostre?|Il koala|Il canguro|Il vombato|L'ornitorinco
Quanto dura circa la gestazione di un elefante?|22 mesi|9 mesi|12 mesi|30 mesi
Che cosa significa "SOS"?|Nulla: è solo un segnale semplice|Save Our Ship|Send Out Signals|Stop Or Sink #Fu scelto perché in codice Morse è facilissimo da riconoscere.
Quante sono le combinazioni possibili lanciando due dadi?|36|12|24|66`}
},

piccoli: {
animali: { nome:"Animali", 1:`
Chi fa "muuu"?|🐄|🐑|🐓
Chi fa "bau bau"?|🐶|🐱|🦆
Chi fa "miao"?|🐱|🐭|🐮
Chi ha il collo lunghissimo?|🦒|🐻|🐷
Chi ha la proboscide?|🐘|🦁|🐴
Chi vive nell'acqua?|🐟|🐔|🐰
Chi ha il guscio e va pianino?|🐌|🐎|🐿️
Chi salta e mangia la carota?|🐰|🐍|🐧
Chi fa il miele?|🐝|🐞|🦋
Chi ha la criniera?|🦁|🐸|🐷
Chi fa "cra cra" nello stagno?|🐸|🐥|🐶
Chi dorme di giorno e vola di notte?|🦉|🐓|🐮`, 2:`
Come si chiama il cucciolo della mucca?|Vitello|Agnello|Puledro|Pulcino
Quante zampe ha un insetto?|6|8|4|10
Quale animale cambia colore?|Il camaleonte|Il coccodrillo|La volpe|Il riccio
Che cosa diventa il bruco?|Una farfalla|Un'ape|Una rana|Un ragno
Che cosa mangia il panda?|Bambù|Pesce|Miele|Formaggio
Dove porta il cucciolo il canguro?|Nel marsupio|Sulla testa|In bocca|Sulla coda
F:I pinguini sanno volare. #Non volano, ma nuotano velocissimi!
Come si chiama la casa delle api?|Alveare|Tana|Nido|Cuccia`, 3:`
Qual è l'animale più grande del mondo?|La balenottera azzurra|L'elefante|Lo squalo bianco|La giraffa
Il delfino è...|Un mammifero|Un pesce|Un rettile|Un anfibio
Quale di questi animali va in letargo?|La marmotta|Il lupo|La renna|Il falco
Come si chiamano gli animali che mangiano solo piante?|Erbivori|Carnivori|Onnivori|Insettivori
Quante braccia ha un polpo?|8|6|10|12
Quale mammifero sa volare davvero?|Il pipistrello|Lo scoiattolo volante|Il pinguino|Il koala
V:Il cavalluccio marino papà porta le uova in una tasca.
Quale uccello depone l'uovo più grande?|Lo struzzo|L'aquila|Il pavone|Il pellicano`},
natale: { nome:"Natale", 1:`
Chi porta i regali a Natale?|🎅|🤡|👮
Che cosa mettiamo in casa a Natale con le palline?|🎄|🌵|🌻
Chi tira la slitta di Babbo Natale?|🦌|🐘|🐊
Che cosa trovi sotto l'albero?|🎁|🧦|🥕
Che cosa mettiamo in cima all'albero?|⭐|🍌|⚽
Che cosa cade dal cielo quando fa tanto freddo?|❄️|🍂|🍓
Chi è fatto di neve?|⛄|🤖|🧸
Che cosa suona "din don dan"?|🔔|🥁|🎺
Che cosa metti alle mani quando fa freddo?|🧤|👟|🩳`, 2:`
Di che colore è il vestito di Babbo Natale?|Rosso|Blu|Verde|Giallo
Su che cosa vola la Befana?|Su una scopa|Su una slitta|Su un drago|Su un tappeto
Dove si appende la calza della Befana?|Al camino|Al frigorifero|Alla porta del garage|Al balcone
Chi aiuta Babbo Natale a fare i giocattoli?|Gli elfi|I pirati|Le sirene|I draghi
Di che colore è il naso della renna Rudolph?|Rosso|Verde|Nero|Giallo
Che cosa usa il pupazzo di neve come naso?|Una carota|Una banana|Un bottone|Un fungo
In quale mese c'è il Natale?|Dicembre|Gennaio|Novembre|Agosto
V:La Befana arriva dopo Natale.`, 3:`
In che giorno arriva la Befana?|6 gennaio|1 gennaio|25 dicembre|13 dicembre
Quali animali scaldano Gesù nel presepe?|Il bue e l'asinello|Il gatto e il cane|La pecora e il cavallo|Il cammello e il leone
Che cosa seguirono i Re Magi?|Una stella cometa|Un fiume|Una mappa|Un cammello
Quante finestrelle ha di solito il calendario dell'Avvento?|24|12|31|10
Dove vive Babbo Natale secondo la leggenda?|Al Polo Nord|Nel deserto|Al Polo Sud|Sulla Luna
Che cosa c'è dentro il panettone classico?|Uvetta e canditi|Fragole|Pistacchi e menta|Marmellata
Quale notte si aspetta la mezzanotte con i fuochi d'artificio?|31 dicembre|24 dicembre|6 gennaio|1 novembre
F:Babbo Natale in inglese si chiama "Father Snow". #Si chiama Santa Claus o Father Christmas.`},
fiabe: { nome:"Fiabe e storie", 1:`
Che cosa porta Cappuccetto Rosso?|🧺|🎸|🔨
Chi vuole mangiare i tre porcellini?|🐺|🐑|🐢
Che cosa morde Biancaneve?|🍎|🍌|🍕
Che cosa perde Cenerentola?|👠|🧢|🧤
In che cosa si trasforma la zucca di Cenerentola?|Una carrozza 🎠|Una barca ⛵|Un aereo ✈️
Chi ha la coda di pesce?|🧜‍♀️|🧚|👸
Che cosa sputa il drago?|🔥|💧|🌸
Chi è il re della foresta?|🦁|🐭|🐥
Chi vola con le ali e la bacchetta?|🧚|🤠|👨‍🍳`, 2:`
Che cosa succede a Pinocchio quando dice le bugie?|Gli cresce il naso|Diventa blu|Si addormenta|Gli crescono i capelli
Quanti sono i nani di Biancaneve?|7|5|6|10
Di che cosa è la casetta che il lupo non riesce a buttare giù?|Mattoni|Paglia|Legno|Carta
Chi vive nella lampada magica di Aladino?|Un genio|Una fata|Un drago|Un topo
Che cosa vende Jack per avere i fagioli magici?|La mucca|Il cane|La casa|Il cappello
Di che cosa è fatta la casa della strega di Hansel e Gretel?|Dolci|Mattoni|Foglie|Ghiaccio
Che cosa ha di speciale Raperonzolo?|I capelli lunghissimi|Le scarpe d'oro|La voce da orso|Le ali
F:Peter Pan non vede l'ora di diventare grande. #Lui vuole restare bambino per sempre!`, 3:`
Come si chiama il papà di Pinocchio?|Geppetto|Mangiafuoco|Lucignolo|Mastro Ciliegia
Chi inghiotte Pinocchio?|Il Pesce-cane|Un drago|Un coccodrillo|Un gigante
Che cosa indossa il gatto della fiaba famosa?|Gli stivali|I guanti|Il mantello rosso|Gli occhiali
Che cosa sente la principessa sotto tanti materassi?|Un pisello|Un sassolino|Una noce|Una moneta
Chi vince la gara tra la lepre e la tartaruga?|La tartaruga|La lepre|Pareggiano|Nessuno
Come si chiama la scuola di magia di Harry Potter?|Hogwarts|Narnia|Neverland|Oz
In che cosa si trasforma il brutto anatroccolo?|Un cigno|Un'oca|Un pavone|Un'aquila
Chi insegue Alice all'inizio della sua avventura?|Il Bianconiglio|Il Cappellaio Matto|Lo Stregatto|La Regina di Cuori`},
numeri: { nome:"Numeri e forme", gen:true, 1:``, 2:`
Quanti lati ha un triangolo?|3|4|5|2
Quale forma ha una ruota?|Cerchio|Quadrato|Triangolo|Rettangolo
Quanti sono i giorni della settimana?|7|5|6|10
Quanto fa una dozzina di uova?|12 uova|10 uova|6 uova|20 uova
Quale numero viene dopo il 19?|20|18|21|29`, 3:`
Quanti minuti ci sono in un'ora?|60|100|30|24
Quanti lati ha un pentagono?|5|6|4|8
Qual è la metà di 50?|25|20|30|15
Quanti millimetri ci sono in un centimetro?|10|100|1000|5
Quale numero romano è X?|10|5|50|100
Quanti mesi hanno 31 giorni?|7|6|5|8`},
natura: { nome:"Natura e spazio", 1:`
Che cosa brilla nel cielo di giorno?|☀️|🌙|💡
Che cosa vedi nel cielo di notte?|🌙|🌈|☀️
Che cosa serve quando piove?|☂️|🕶️|🩴
Che cosa cresce nel prato?|🌷|🚗|🧦
Che cosa esce dopo la pioggia, tutto colorato?|🌈|🎈|🍭
Dove vola l'astronauta?|🚀|🚲|🚜
Che cosa fa cadere le foglie?|Il vento 🌬️|Il gatto 🐱|Il gelato 🍦
Dove andiamo a fare i castelli di sabbia?|🏖️|🏔️|🏫`, 2:`
Come si chiama il nostro pianeta?|Terra|Marte|Luna|Saturno
In quale stagione cadono le foglie?|Autunno|Estate|Primavera|Inverno
Che cosa serve a una pianta per crescere?|Acqua e luce|Cioccolato|Latte e biscotti|Buio e sale
Il ghiaccio è...|Acqua gelata|Vetro|Sale|Zucchero
Che cosa esce da un vulcano?|Lava|Neve|Sabbia|Miele
Quale pianeta ha gli anelli più famosi?|Saturno|Terra|Marte|Venere
Il Sole è...|Una stella|Un pianeta|Una luna|Una nuvola
F:La Luna è fatta di formaggio.`, 3:`
Quanti pianeti ha il Sistema solare?|8|7|9|10
Quale pianeta è chiamato "pianeta rosso"?|Marte|Venere|Giove|Mercurio
Chi fu il primo uomo a camminare sulla Luna?|Neil Armstrong|Jurij Gagarin|Buzz Lightyear|Samantha Cristoforetti
Quanto impiega la Terra a girare intorno al Sole?|Un anno|Un giorno|Un mese|Una settimana
Come si chiama lo studio dei dinosauri e dei fossili?|Paleontologia|Astronomia|Botanica|Geografia
Quale dinosauro aveva tre corna?|Triceratopo|Velociraptor|Tirannosauro|Diplodoco
Che gas prendono le piante dall'aria per nutrirsi?|Anidride carbonica|Elio|Metano|Idrogeno
Quale pianeta è il più grande?|Giove|Saturno|Terra|Nettuno`},
corpo: { nome:"Il corpo", 1:`
Con che cosa senti i profumi?|👃|👂|👀
Con che cosa ascolti la musica?|👂|👄|🦶
Con che cosa guardi?|👀|👃|✋
Con che cosa calci il pallone?|🦶|👂|👃
Con che cosa ti lavi i denti?|🪥|🍴|🖍️
Con che cosa mangi il gelato?|👅|👂|🦵
Che cosa metti ai piedi?|👟|🧢|🧤
Che cosa fai quando hai sonno?|😴|🤸|🍝`, 2:`
Quante dita hai in tutto tra mani e piedi?|20|10|15|24
Che cosa batte nel petto?|Il cuore|Lo stomaco|Il ginocchio|Il naso
Che cosa c'è dentro la testa e ti fa pensare?|Il cervello|Il cuore|La pancia|Il gomito
Come si chiamano i primi dentini che cadono?|Denti da latte|Denti da pane|Denti da neve|Denti da tigre
Quale parte unisce la mano al braccio?|Il polso|La caviglia|Il collo|Il ginocchio
Dove finisce il cibo quando lo ingoi?|Nello stomaco|Nei polmoni|Nel cuore|Nelle orecchie
Quale di questi è uno dei cinque sensi?|L'udito|Il sonno|La fame|Il solletico
V:Le ossa tengono in piedi il nostro corpo.`, 3:`
Con quale organo respiriamo?|I polmoni|Il fegato|I reni|Lo stomaco
Qual è l'osso più lungo del corpo?|Il femore|La tibia|L'omero|La costola
Quanti denti ha di solito un adulto?|32|28|20|40
Che cosa trasporta l'ossigeno nel corpo?|Il sangue|La saliva|Il sudore|Le unghie
Che cosa protegge il cervello?|Il cranio|Le costole|Il bacino|La rotula
Dove si trova l'osso più piccolo del corpo?|Nell'orecchio|Nel mignolo|Nel naso|Nel piede #È la staffa: è grande quanto un chicco di riso.
Che cosa ci fa piegare le gambe?|Il ginocchio|Il gomito|La spalla|Il polso
F:I capelli hanno i muscoli e si muovono da soli.`},
mondo: { nome:"Cibo e mondo", 1:`
Quale di questi è un frutto?|🍓|🥦|🧀
Che cosa è freddo e si mangia d'estate?|🍦|🍲|☕
Quale mangia il topolino?|🧀|🍋|🌶️
Che cosa è giallo e si sbuccia?|🍌|🍇|🍓
Quale è rotonda e ha il pomodoro?|🍕|🥐|🍟
Che cosa beviamo quando abbiamo sete?|💧|🧂|🍯
Che cosa fa la gallina?|🥚|🥛|🍞
Che cosa ti fa la mucca per la colazione?|🥛|🍊|🍪`, 2:`
Quali sono i colori della bandiera italiana?|Verde, bianco e rosso|Blu, bianco e rosso|Giallo e rosso|Verde e giallo
Qual è la capitale d'Italia?|Roma|Milano|Napoli|Venezia
In quale città si va in gondola?|Venezia|Torino|Bologna|Bari
Quale torre famosa è storta?|La torre di Pisa|La torre Eiffel|Il Big Ben|Il faro di Genova
Da che cosa si fa il vino, che bevono i grandi?|Uva|Mele|Arance|Pere
Con che cosa si fa la polenta?|Farina di mais|Patate|Riso|Uova
Dove vivono i canguri?|In Australia|In Italia|Al Polo Nord|In Cina
V:La pizza Margherita è nata a Napoli.`, 3:`
Dove si trovano le piramidi di Giza?|In Egitto|In Messico|In Grecia|In India
Qual è la capitale della Francia?|Parigi|Londra|Madrid|Berlino
Quale vulcano si trova in Sicilia?|L'Etna|Il Vesuvio|Il Fuji|Il Krakatoa
Quale lingua si parla in Brasile?|Portoghese|Spagnolo|Brasiliano|Francese
Qual è la montagna più alta del mondo?|Everest|Monte Bianco|K2|Kilimangiaro
In quale paese sono nati i samurai?|Giappone|Cina|Corea|India
Quanti sono i continenti, contando l'Antartide e un'unica America?|6|4|8|10
F:La Sardegna è una città. #È una regione, ed è anche un'isola.`},
viaggi: { nome:"Mezzi e viaggi", 1:`
Che cosa vola nel cielo?|✈️|🚗|🚂
Che cosa va sui binari?|🚂|🚁|🛵
Che cosa va sull'acqua?|⛵|🚌|🚲
Chi guida l'aereo?|🧑‍✈️|🧑‍🍳|🧑‍🌾
Che cosa arriva quando c'è un incendio?|🚒|🚜|🛶
Quale ha due ruote e i pedali?|🚲|🚗|🚚
Dove metti i vestiti per partire?|🧳|🗑️|🐷
Quale va nello spazio?|🚀|🛴|🚤`, 2:`
Dove atterra l'aereo?|In aeroporto|In stazione|Al porto|In garage
Che cosa bisogna allacciare sull'aereo?|La cintura|Le scarpe del pilota|Le tende|Il casco
Quante ruote ha un triciclo?|3|2|4|1
Di che colore è il semaforo quando si può passare?|Verde|Rosso|Giallo|Blu
Quale mezzo viaggia sott'acqua?|Il sottomarino|L'elicottero|Il tram|La mongolfiera
Che cosa solleva una mongolfiera?|L'aria calda|Le ali|Il motore a pedali|Gli uccelli
Chi porta da mangiare e aiuta i passeggeri in aereo?|L'assistente di volo|Il postino|Il bagnino|Il vigile
F:Il treno può volare se corre forte.`, 3:`
Chi comanda su una nave?|Il capitano|Il mozzo|Il cuoco|La vedetta
Quale strumento indica il nord?|La bussola|Il termometro|L'orologio|Il metro
Quali fratelli fecero volare il primo aereo a motore?|I fratelli Wright|I fratelli Grimm|I fratelli Mario|I fratelli Lumière
Come si chiama la pista dove l'aereo prende velocità?|Pista di decollo|Marciapiede|Binario|Molo
Quale documento serve per andare in molti paesi lontani?|Il passaporto|La pagella|La tessera della biblioteca|Lo scontrino
Quale nave famosa affondò nel 1912?|Il Titanic|La Santa Maria|La Perla Nera|L'Amerigo Vespucci
Che cosa usa l'elicottero per volare?|Le pale che girano|Le ali piumate|Le vele|Le ruote
V:L'aereo decolla meglio con il vento contro. #Più aria passa sulle ali, prima l'aereo si solleva.`}
}};

/* Tabelle: da ognuna nascono decine di domande, con le risposte sbagliate pescate dalla stessa tabella. */
const TABELLE = [
 {a:"grandi", t:"geografia", d:1, q:"Qual è la capitale di questo paese: @?", r:"Spagna=Madrid;Germania=Berlino;Regno Unito=Londra;Grecia=Atene;Portogallo=Lisbona;Austria=Vienna;Russia=Mosca;Giappone=Tokyo;Belgio=Bruxelles;Irlanda=Dublino;Egitto=Il Cairo;Cina=Pechino"},
 {a:"grandi", t:"geografia", d:2, q:"Qual è la capitale di questo paese: @?", r:"Svezia=Stoccolma;Norvegia=Oslo;Finlandia=Helsinki;Danimarca=Copenaghen;Polonia=Varsavia;Ungheria=Budapest;Croazia=Zagabria;Romania=Bucarest;Bulgaria=Sofia;Argentina=Buenos Aires;Cuba=L'Avana;Perù=Lima;Canada=Ottawa;Thailandia=Bangkok"},
 {a:"grandi", t:"geografia", d:3, q:"Qual è la capitale di questo paese: @?", r:"Kenya=Nairobi;Marocco=Rabat;Mongolia=Ulan Bator;Slovenia=Lubiana;Lettonia=Riga;Estonia=Tallinn;Lituania=Vilnius;Uruguay=Montevideo;Nuova Zelanda=Wellington;Senegal=Dakar;Georgia=Tbilisi;Nepal=Katmandu;Etiopia=Addis Abeba;Islanda=Reykjavík"},
 {a:"grandi", t:"geografia", d:2, q:"In quale regione si trova questa città: @?", r:"Matera=Basilicata;Trieste=Friuli-Venezia Giulia;Siena=Toscana;Lecce=Puglia;Perugia=Umbria;Ancona=Marche;Cuneo=Piemonte;Rimini=Emilia-Romagna;Agrigento=Sicilia;Cosenza=Calabria;Pescara=Abruzzo;Bergamo=Lombardia;Sassari=Sardegna;Caserta=Campania"},
 {a:"grandi", t:"scienza", d:2, q:"Quale elemento chimico ha il simbolo @?", r:"Fe=Ferro;Au=Oro;Ag=Argento;Na=Sodio;K=Potassio;Cu=Rame;Pb=Piombo;Ca=Calcio;He=Elio;N=Azoto"},
 {a:"grandi", t:"scienza", d:3, q:"Quale elemento chimico ha il simbolo @?", r:"Hg=Mercurio;Sn=Stagno;W=Tungsteno;Sb=Antimonio;Mn=Manganese;Mg=Magnesio;P=Fosforo;Si=Silicio;Co=Cobalto;Kr=Kripton"},
 {a:"grandi", t:"arte", d:2, q:"Chi ha dipinto «@»?", r:"Notte stellata=Vincent van Gogh;L'urlo=Edvard Munch;La ragazza col turbante=Jan Vermeer;La persistenza della memoria=Salvador Dalí;La ronda di notte=Rembrandt;La scuola di Atene=Raffaello;Impressione, levar del sole=Claude Monet;La zattera della Medusa=Théodore Géricault"},
 {a:"grandi", t:"arte", d:3, q:"Chi ha scritto «@»?", r:"Il fu Mattia Pascal=Luigi Pirandello;La coscienza di Zeno=Italo Svevo;Il barone rampante=Italo Calvino;Il deserto dei Tartari=Dino Buzzati;I Malavoglia=Giovanni Verga;La luna e i falò=Cesare Pavese;Il giorno della civetta=Leonardo Sciascia;La storia=Elsa Morante;Lessico famigliare=Natalia Ginzburg"},
 {a:"grandi", t:"cinema", d:2, q:"Chi ha diretto «@»?", r:"Pulp Fiction=Quentin Tarantino;E.T. l'extra-terrestre=Steven Spielberg;Il padrino=Francis Ford Coppola;Il gladiatore=Ridley Scott;Inception=Christopher Nolan;Per un pugno di dollari=Sergio Leone;Il signore degli anelli=Peter Jackson;Taxi Driver=Martin Scorsese"},
 {a:"grandi", t:"cinema", d:3, q:"Chi ha diretto «@»?", r:"La grande bellezza=Paolo Sorrentino;Gomorra=Matteo Garrone;Caro diario=Nanni Moretti;Mediterraneo=Gabriele Salvatores;Il gattopardo=Luchino Visconti;Blow-Up=Michelangelo Antonioni;Suspiria=Dario Argento;Roma città aperta=Roberto Rossellini"},
 {a:"grandi", t:"musica", d:1, q:"Chi canta «@»?", r:"Albachiara=Vasco Rossi;Certe notti=Ligabue;La solitudine=Laura Pausini;Azzurro=Adriano Celentano;Più bella cosa=Eros Ramazzotti;50 Special=Lùnapop;L'essenziale=Marco Mengoni;Zitti e buoni=Måneskin"},
 {a:"grandi", t:"musica", d:3, q:"Chi ha composto l'opera «@»?", r:"Il barbiere di Siviglia=Gioachino Rossini;Carmen=Georges Bizet;Norma=Vincenzo Bellini;Cavalleria rusticana=Pietro Mascagni;L'elisir d'amore=Gaetano Donizetti;Pagliacci=Ruggero Leoncavallo;Il flauto magico=Wolfgang Amadeus Mozart;Tristano e Isotta=Richard Wagner"},
 {a:"grandi", t:"cucina", d:2, q:"Di quale paese è tipico questo piatto: @?", r:"Moussaka=Grecia;Goulash=Ungheria;Ceviche=Perù;Kimchi=Corea;Pad thai=Thailandia;Fish and chips=Regno Unito;Couscous=Marocco;Feijoada=Brasile;Borsch=Ucraina;Tacos=Messico"},
 {a:"grandi", t:"storia", d:2, q:"In che anno accadde: @?", r:"Lo sbarco sulla Luna=1969;L'Unità d'Italia=1861;La presa della Bastiglia=1789;L'inizio della Prima guerra mondiale=1914;Lo sbarco in Normandia=1944;Il naufragio del Titanic=1912;Il crollo di Wall Street=1929"},
 {a:"piccoli", t:"animali", d:3, q:"Come si chiama il verso di questo animale: @?", r:"Il cavallo=Nitrito;L'asino=Raglio;Il lupo=Ululato;Il leone=Ruggito;L'elefante=Barrito;La pecora=Belato;La rana=Gracidio;Il maiale=Grugnito"},
 {a:"piccoli", t:"animali", d:2, q:"Come si chiama il cucciolo di questo animale: @?", r:"La pecora=Agnello;Il cavallo=Puledro;La gallina=Pulcino;Il cervo=Cerbiatto;Il cinghiale=Cinghialino;La rana=Girino;L'aquila=Aquilotto"},
 {a:"piccoli", t:"mondo", d:2, q:"Come si dice in inglese: @?", r:"cane=dog;gatto=cat;mela=apple;casa=house;sole=sun;rosso=red;acqua=water;libro=book;mamma=mum;blu=blue;uccello=bird;latte=milk"},
 {a:"piccoli", t:"mondo", d:3, q:"In quale paese si trova: @?", r:"la Torre Eiffel=Francia;il Big Ben=Regno Unito;la Statua della Libertà=Stati Uniti;la Grande Muraglia=Cina;il Partenone=Grecia;il Taj Mahal=India;Machu Picchu=Perù;la Sagrada Família=Spagna"}
];
