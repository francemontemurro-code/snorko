/* Figure "di quota alta": per i 3-5 anni quando vanno forte. Quattro figure, la prima è quella giusta. */
const FIGURE_PIU = {
animali:`
Chi depone le uova?|🐔|🐶|🐴|🐱
Chi vive tra i ghiacci?|🐧|🦒|🐫|🐒
Chi ha le strisce bianche e nere?|🦓|🦁|🐘|🐻
Chi fa la ragnatela?|🕷️|🐞|🐜|🐝
Chi ci dà la lana?|🐑|🐷|🐔|🐸
Chi da piccolo era un bruco?|🦋|🐝|🐌|🐜
Chi vive nel deserto e ha le gobbe?|🐫|🐧|🐮|🐻
Chi vive nel mare ed è grandissimo?|🐳|🐸|🦆|🐭`,
natale:`
Che cosa serve per scivolare sulla neve?|🎿|🚲|🛹|🛶
Che cosa mettiamo al collo quando fa freddo?|🧣|🧢|🧦|🕶️
Quale si scioglie al sole?|⛄|🎁|🔔|🎄
Quale frutto si mangia d'inverno?|🍊|🍉|🍑|🍓
Che cosa ci scalda quando fa freddo?|☕|🍦|🍉|🍋
Che cosa seguono i Re Magi?|🌟|🌞|🌈|🌧️
Che cosa usa la Befana per volare?|🧹|🚲|🚀|🛴
Dove mette i dolci la Befana?|🧦|👒|🥁|☂️`,
fiabe:`
Chi corre sempre in ritardo nella storia di Alice?|🐰|🐱|🐭|🐸
In che cosa è trasformato il principe che aspetta un bacio?|🐸|🐷|🐔|🐟
Dove vive la principessa?|🏰|🏢|🚀|⛺
Chi fa la gara contro la lepre?|🐢|🐶|🐴|🦊
Che cosa pianta Jack per salire fino al cielo?|🌱|🌵|🍄|🌹
Chi si traveste da nonna in Cappuccetto Rosso?|🐺|🐻|🦊|🦁
Che cosa ha in testa il re?|👑|🎩|🧢|⛑️
Chi trova il tesoro con la nave?|🏴‍☠️|🚜|🎪|🚒`,
natura:`
Quale trovi in fondo al mare?|🐚|🌵|🍄|🌻
Che cosa cade dagli alberi in autunno?|🍂|❄️|⭐|🍕
Dove abitiamo noi?|🌍|🌙|☀️|🪐
Chi sputa fuoco e lava?|🌋|⛰️|🏝️|🌳
Chi cresce nel bosco e ha il cappello?|🍄|🌷|🌵|🥕
Che cosa cresce nel deserto e punge?|🌵|🌻|🌲|🍀
Che cosa vedi durante il temporale?|⚡|🌈|⭐|🌙
Che cosa innaffia le piante?|🌧️|🔥|🌙|🌪️`,
corpo:`
Con che cosa prendi la palla?|✋|👂|👃|👄
Che cosa usi per masticare?|🦷|👀|👂|🦶
Chi è triste?|😢|😂|😴|😡
Chi è arrabbiato?|😡|😀|😴|😍
Chi ha paura?|😱|😴|😋|😎
Con che cosa ti lavi le mani?|🧼|🍞|🧸|✏️
Chi ti visita quando stai male?|👩‍⚕️|👩‍🍳|👩‍🚒|👩‍🌾
Che cosa protegge gli occhi dal sole?|🕶️|🧤|🧦|👢`,
mondo:`
Quale è una verdura?|🥦|🍎|🍌|🍓
Quale cresce sotto terra?|🥕|🍒|🍋|🍇
Con che cosa si fa il pane?|🌾|🍫|🥩|🐟
Con che cosa si fa il formaggio?|🥛|🥚|🍎|🥕
Con che cosa mangi la minestra?|🥄|🔪|✂️|🖍️
Quale mangi alla festa di compleanno, con le candeline?|🎂|🥦|🍳|🥖
Quale è piccante?|🌶️|🍌|🥛|🍞
Con che cosa si fa la spremuta?|🍊|🥔|🥜|🧀`,
viaggi:`
Chi corre in ospedale con la sirena?|🚑|🚕|🚜|🚌
Quale usa il contadino nel campo?|🚜|🚀|🚓|⛵
Quale vola con le pale che girano?|🚁|✈️|🚂|🚲
Che cosa dice alle auto quando fermarsi?|🚦|🌳|🎈|📦
Quale è il più veloce di tutti?|🚀|🚲|🛴|🚜
Chi fa "ciuf ciuf"?|🚂|🚗|🚲|⛵
Che cosa usa l'esploratore per non perdersi?|🧭|🥄|🎈|🧸
Quale ha quattro ruote?|🚗|🚲|⛵|🛴`
};
/* Parole da mimare */
const MIMO = {
 p1:"🐰 Coniglio,🐘 Elefante,🐒 Scimmia,🐍 Serpente,🐸 Rana,🦁 Leone,🐔 Gallina,🐧 Pinguino,🦀 Granchio,🐻 Orso,😴 Dormire,🪥 Lavarsi i denti,🍦 Mangiare il gelato,🚗 Guidare,✈️ Aereo,⚽ Calciare,🎸 Suonare la chitarra,🏊 Nuotare,🎅 Babbo Natale,🤖 Robot,👻 Fantasma,👶 Neonato,📞 Telefonare,🤧 Starnutire,🐱 Gatto,🚂 Treno",
 p2:"Fare un pupazzo di neve,Scartare un regalo,Pescare un pesce,Andare in bici,La Befana,Un pirata,Un cavaliere,Una ballerina,Uno zombie,Un canguro,Montare la tenda,Fare la pizza,Pattinare sul ghiaccio,Lavare il cane,Un supereroe,Una strega,Soffiare le candeline,Un astronauta sulla Luna,Cadere da cavallo,Il maestro d'orchestra,Un dinosauro,Decorare l'albero,Un gorilla,Mangiare gli spaghetti",
 p3:"Un arbitro di calcio,Il mal di mare,Un vigile urbano,Un detective,Un mago,Un tuffo a bomba,Perdere l'autobus,Tirare con l'arco,Un camaleonte,Un gelato che cade,Un selfie,Lo scultore,Camminare controvento,Un domatore,Un paracadutista,Il fornaio,Una zanzara di notte,Un cameriere maldestro,Un ascensore bloccato,Un robot che si scarica",
 g1:"Montare un mobile,Parcheggiare,Fare la valigia,Stappare lo spumante,Il dentista,Stirare,Ballare il valzer,Cambiare un pannolino,Perdere le chiavi,Fare la fila,Titanic,Pinocchio,King Kong,Fare yoga,Il parrucchiere,Aprire l'ombrello col vento,Il torero,Tirare la pasta,Il controllo in aeroporto,Lo squalo",
 g2:"Il Gladiatore,Jurassic Park,Il commissario Montalbano,Una riunione noiosa,Il cenone infinito,Montare la tenda al buio,Il cambio gomme in Formula 1,Un'assemblea di condominio,Il direttore d'orchestra,La dieta dopo le feste,Il regalo sbagliato,La prova costume,Mission: Impossible,Il navigatore che sbaglia strada,La suocera a pranzo,Il tiro alla fune,Mamma ho perso l'aereo,La tombola",
 g3:"Il jet lag,La procrastinazione,Avere un déjà vu,Il silenzio degli innocenti,Rompere il ghiaccio,Prendere fischi per fiaschi,Avere la testa fra le nuvole,Cercare il pelo nell'uovo,La gravità,Il telelavoro,L'inflazione,Piangere sul latte versato,Quarto potere,Un segreto di Stato,Il Gattopardo,Vuotare il sacco,Mettere il carro davanti ai buoi,L'effetto farfalla"
};
