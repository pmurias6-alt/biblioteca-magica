/* Llibres nous d'àlbum (1r a 5è) · Català · format àlbum: una il·lustració i text per pàgina.
   Il·lustracions: img/<id>-<pàgina>.jpg (la pàgina 1 fa de portada). */
window.ALBUMS = (window.ALBUMS || []).concat([
{
  id: "ca1-pipa", lang: "ca", subject: "Català", course: "1r", grade: 1, cover: "#5b4bc4", ext: "jpg",
  title: "La Pipa i la lluna",
  blurb: "La Pipa és una gateta petita. Una nit veu la lluna i la vol abraçar.",
  curriculum: {decret: "Decret 175/2022", area: "Llengua Catalana i Literatura", cicle: "Cicle inicial"},
  tags: {competencies: "CE4 Comprensió escrita · CE8 Lectura literària", criteris: "4.1 · 8.1", tipus: "Conte curt de nit i descoberta", vocabulari: "lluna, gateta, teulada, abraçada"},
  pages: [
    {t: "Aquesta és la Pipa. La Pipa és una gateta grisa. Té un llaç groc.", alt: "Una gateta grisa petita amb un llaç groc, asseguda a la porta d'una casa, mirant el lector."},
    {t: "És de nit. La Pipa mira el cel. —Oh! La lluna! És rodona i brilla.", alt: "La gateta mira una lluna plena gran i brillant en un cel blau fosc amb estrelles."},
    {t: "—La lluna és una pilota! —diu la Pipa. —La vull! La vull abraçar!", alt: "La gateta s'estira cap amunt, amb les potes obertes, cap a la lluna."},
    {t: "La Pipa puja a la teulada. Puja, puja, puja. Però la lluna és molt lluny.", alt: "La gateta puja per una escala fins a una teulada de teules vermelles, sota la lluna."},
    {t: "La Pipa camina pel carrer. I la lluna camina amb ella! —La lluna em segueix! —riu la Pipa.", alt: "La gateta camina per un carrer de poble a la nit, i la lluna sembla caminar amb ella entre les cases."},
    {t: "L'àvia gata diu: —La lluna camina amb tots, petita. És l'amiga de la nit. La Pipa fa una abraçada a l'aire. —Bona nit, lluna!", alt: "Una gata gran abraça la gateta a la porta de casa, amb la lluna plena damunt d'elles."}
  ],
  vocab: [
    {w: "lluna", def: "El cercle brillant que es veu al cel de nit."},
    {w: "gateta", def: "Gata petita, una cria de gat."},
    {w: "teulada", def: "Part de dalt d'una casa, per on surt l'aigua quan plou."},
    {w: "abraçada", def: "Acció d'abraçar algú amb els braços per estimar-lo."}
  ],
  questions: [
    {type: "literal", q: "De quin color és el llaç de la Pipa?", options: [
      {t: "Groc", ok: true, why: "El conte diu que la Pipa té un llaç groc."},
      {t: "Vermell", why: "No és vermell: el llaç és groc."},
      {t: "Blau", why: "El cel és blau, però el llaç és groc."}]},
    {type: "literal", q: "On puja la Pipa per arribar a la lluna?", options: [
      {t: "A la teulada", ok: true, why: "La Pipa puja a la teulada, però la lluna és molt lluny."},
      {t: "A un arbre", why: "No puja a cap arbre: puja a la teulada."},
      {t: "A una muntanya", why: "No hi ha cap muntanya al conte."}]},
    {type: "vocab", q: "Què és una «abraçada»?", options: [
      {t: "Abraçar algú amb els braços per estimar-lo", ok: true, why: "És la definició del vocabulari del conte."},
      {t: "Un joc amb una pilota", why: "La pilota és una altra cosa; l'abraçada és amb els braços."},
      {t: "Un menjar de nit", why: "No és cap menjar."}]}
  ]
},
{
  id: "ca2-roc", lang: "ca", subject: "Català", course: "2n", grade: 2, cover: "#b8492f", ext: "jpg",
  title: "En Roc i el drac de fang",
  blurb: "Després de la pluja, en Roc troba un turó de fang amb forma de drac. És un drac de veritat?",
  curriculum: {decret: "Decret 175/2022", area: "Llengua Catalana i Literatura", cicle: "Cicle inicial"},
  tags: {competencies: "CE4 Comprensió escrita · CE8 Lectura literària", criteris: "4.1 · 4.2 · 8.1", tipus: "Conte d'imaginació i natura", vocabulari: "fang, drac, turó, bassa, pluja, fulla"},
  pages: [
    {t: "Ahir va ploure molt. Avui el parc és ple de basses. En Roc porta les botes verdes i salta: xap, xap, xap!", alt: "Un nen amb botes verdes i impermeable taronja salta en una bassa d'un parc, després de la pluja."},
    {t: "Al costat del riu, en Roc veu una cosa estranya. És un turó de fang. Un turó llarg, amb cua i amb cap. —És un drac! —diu en Roc.", alt: "Un turó de fang marró amb forma de drac dormit, amb cap i cua, a la vora d'un riu."},
    {t: "El drac de fang no es mou. En Roc li posa dos ulls de fulla i un somriure de branquillons. —Ara sí que ets un drac de veritat!", alt: "El nen posa ulls de fulla i un somriure de branquillons al turó de fang amb forma de drac."},
    {t: "Cada dia, en Roc visita el seu drac. Li porta flors. Li explica contes. I li diu: —Tu ets el meu amic secret.", alt: "El nen assegut davant del drac de fang, amb flors i un llibre, explicant-li un conte."},
    {t: "Però una nit torna la pluja. Plou molt i molt. En Roc mira per la finestra i pensa: —I el meu drac?", alt: "El nen mira per la finestra de casa seva com plou molt fort a la nit."},
    {t: "L'endemà, el turó de fang ja no hi és. El riu se l'ha emportat, a poc a poc. En Roc està una mica trist.", alt: "La vora del riu sense el turó de fang; el nen mira l'aigua amb les mans a les butxaques."},
    {t: "Aleshores en Roc somriu. Agafa fang de la vora i fa un drac petit, molt petit, en una pedra. —Els dracs canvien —diu—. Però els amics, no.", alt: "El nen somriu fent un drac petit de fang damunt d'una pedra plana, al costat del riu."}
  ],
  vocab: [
    {w: "fang", def: "Terra molla i tova que queda després de la pluja."},
    {w: "drac", def: "Animal de conte, gran i amb ales, que de vegades treu foc per la boca."},
    {w: "turó", def: "Muntanyeta petita, una elevació del terreny."},
    {w: "bassa", def: "Aigua acumulada en un forat a terra després de ploure."},
    {w: "pluja", def: "Aigua que cau del cel en forma de gotes."},
    {w: "fulla", def: "Part verda i plana de les plantes i dels arbres."}
  ],
  questions: [
    {type: "literal", q: "Què li posa en Roc al drac de fang?", options: [
      {t: "Dos ulls de fulla i un somriure de branquillons", ok: true, why: "En Roc li posa ulls de fulla i un somriure de branquillons."},
      {t: "Una corona de flors", why: "Li porta flors, però no li fa cap corona."},
      {t: "Un barret vermell", why: "No hi ha cap barret al conte."}]},
    {type: "literal", q: "Què li passa al turó de fang després de la segona pluja?", options: [
      {t: "El riu se l'emporta a poc a poc", ok: true, why: "L'endemà el turó ja no hi és: el riu se l'ha emportat."},
      {t: "Es fa més gran i més alt", why: "No creix: desapareix amb l'aigua."},
      {t: "Es converteix en un drac de veritat", why: "El drac és de fang i d'imaginació, no es fa real."}]},
    {type: "infer", q: "Per què diu en Roc que «els dracs canvien, però els amics, no»?", options: [
      {t: "Perquè el drac de fang ha desaparegut, però ell continua sent el seu amic", ok: true, why: "El fang canvia i se'n va amb el riu, però l'amistat d'en Roc continua: fa un drac nou."},
      {t: "Perquè els dracs no existeixen", why: "No és això: parla de canviar, no d'existir."},
      {t: "Perquè ja no vol jugar més al parc", why: "Al contrari: fa un drac petit i continua jugant."}]},
    {type: "vocab", q: "Què és una «bassa»?", options: [
      {t: "Aigua acumulada en un forat a terra després de ploure", ok: true, why: "És la definició del vocabulari del conte."},
      {t: "Una muntanya molt alta", why: "Això no és una bassa: la bassa és aigua a terra."},
      {t: "Una pedra gran del riu", why: "La bassa no és una pedra: és aigua."}]}
  ]
},
{
  id: "ca3-marta", lang: "ca", subject: "Català", course: "3r", grade: 3, cover: "#5b4bc4", ext: "jpg",
  title: "La Marta i el tren de mitjanit",
  blurb: "L'avi de la Marta és el cap d'estació. Una nit, algú s'oblida un osset de peluix al tren de mitjanit.",
  curriculum: {decret: "Decret 175/2022", area: "Llengua Catalana i Literatura", cicle: "Cicle mitjà"},
  tags: {competencies: "CE4 Comprensió escrita · CE8 Lectura literària", criteris: "4.1 · 4.2 · 8.1", tipus: "Conte amb problema i solució", vocabulari: "estació, cap d'estació, andana, peluix, vagó, objectes perduts"},
  pages: [
    {t: "La Marta té vuit anys i l'avi més important del poble: és el cap d'estació. L'estació és petita, amb un rellotge gran, dues andanes i un gat que es diu Senyor Bigotis.", alt: "Una estació de tren petita amb un rellotge gran; una nena de trenes i abric lila saluda un avi amb gorra de cap d'estació i un gat."},
    {t: "El tren més especial és el de mitjanit. Arriba quan tot el poble dorm, amb les finestres il·luminades com estrelles baixes. La Marta el mira des del llit, comptant els vagons: un, dos, tres...", alt: "Un tren nocturn amb les finestres il·luminades travessa el poble dormit; una nena mira des d'una finestra."},
    {t: "Una nit, l'avi arriba a casa amb una cosa als braços. —Mira què han oblidat al tren de mitjanit —diu. És un osset de peluix, amb una orella cosida i un llaç vermell.", alt: "L'avi ensenya a la nena un osset de peluix marró amb una orella cosida i un llaç vermell."},
    {t: "—Algú l'està buscant —diu la Marta—. Algú no pot dormir sense ell. L'avi assenteix. —Demà el posarem a objectes perduts. Però aquesta nit... Aquesta nit l'osset dormirà a l'estació, com un viatger més.", alt: "La nena i l'avi posen l'osset assegut en un banc de l'estació, amb una manteta petita."},
    {t: "La Marta té una idea. Escriu un cartell amb lletres ben grosses: «OSSET TROBAT. T'ESPEREM A L'ESTACIÓ». I el penja a la porta, on el veu tothom que passa.", alt: "La nena penja un cartell escrit a mà a la porta de l'estació, amb el dibuix d'un osset."},
    {t: "L'endemà, a l'hora del tren del matí, arriba corrent una nena petita amb la seva mare. —És el meu! És el Brum! —crida. I abraça l'osset com si fos un tresor.", alt: "Una nena petita abraça feliç l'osset de peluix a l'andana, amb la seva mare i la Marta somrient."},
    {t: "A la nit, la Marta mira el tren de mitjanit des del llit. Ara ja no compta només els vagons. També pensa: quines històries viatgen, aquesta nit, darrere de cada finestra il·luminada?", alt: "La nena, al llit, mira per la finestra el tren de mitjanit que passa amb les finestres il·luminades."}
  ],
  vocab: [
    {w: "estació", def: "Lloc on els trens paren perquè la gent hi pugi i hi baixi."},
    {w: "cap d'estació", def: "Persona responsable d'una estació de tren."},
    {w: "andana", def: "Plataforma al costat de les vies on la gent espera el tren."},
    {w: "peluix", def: "Joguina tova amb forma d'animal o de personatge, feta de tela suau."},
    {w: "vagó", def: "Cadascuna de les parts d'un tren on viatgen les persones."},
    {w: "objectes perduts", def: "Lloc on es guarden les coses que la gent oblida, per si les venen a buscar."}
  ],
  questions: [
    {type: "literal", q: "Què han oblidat al tren de mitjanit?", options: [
      {t: "Un osset de peluix amb una orella cosida i un llaç vermell", ok: true, why: "L'avi el porta a casa: és un osset de peluix amb l'orella cosida."},
      {t: "Una maleta plena de llibres", why: "No hi ha cap maleta al conte."},
      {t: "Un gat que es diu Senyor Bigotis", why: "El gat és de l'estació, no està perdut."}]},
    {type: "infer", q: "Per què fa la Marta un cartell amb lletres ben grosses?", options: [
      {t: "Perquè la persona que ha perdut l'osset el pugui trobar fàcilment", ok: true, why: "El cartell penjat a la porta anuncia que l'osset és a l'estació, perquè el seu amo el vegi."},
      {t: "Per vendre l'osset a algú altre", why: "No el vol vendre: vol tornar-lo."},
      {t: "Per decorar l'estació", why: "El cartell no és decoració: és un avís."}]},
    {type: "literal", q: "Com es diu l'osset de la nena petita?", options: [
      {t: "Brum", ok: true, why: "La nena crida: «És el meu! És el Brum!»."},
      {t: "Senyor Bigotis", why: "Senyor Bigotis és el gat de l'estació."},
      {t: "No té nom", why: "Sí que en té: es diu Brum."}]},
    {type: "vocab", q: "Què és una «andana»?", options: [
      {t: "La plataforma on la gent espera el tren", ok: true, why: "És la definició del vocabulari del conte."},
      {t: "Una part del tren on dorm el conductor", why: "Això no és l'andana: l'andana és a l'estació, no al tren."},
      {t: "El rellotge gran de l'estació", why: "El rellotge és una altra cosa."}]}
  ]
},
{
  id: "ca4-bernat", lang: "ca", subject: "Català", course: "4t", grade: 4, cover: "#2a6fb0", ext: "jpg",
  title: "En Bernat i el mapa dels vents",
  blurb: "A la caixa de l'avi, en Bernat troba un mapa que no marca tresors: marca els vents, cadascun amb el seu nom i el seu caràcter.",
  curriculum: {decret: "Decret 175/2022", area: "Llengua Catalana i Literatura", cicle: "Cicle mitjà"},
  tags: {competencies: "CE4 Comprensió escrita · CE8 Lectura literària", criteris: "4.1 · 4.2 · 8.1", tipus: "Conte d'aventura marinera", vocabulari: "tramuntana, garbí, vela, timó, cala, brúixola"},
  pages: [
    {t: "En Bernat viu en un poble de pescadors i té nou anys i les mans sempre una mica salades. El seu avi va ser el millor mariner de la costa, i a casa seva hi ha una caixa de fusta que fa olor de mar i de secrets.", alt: "Un nen de camisa de ratlles marineres obre una caixa de fusta vella en una casa de poble pescador, amb xarxes i cordes."},
    {t: "Un dia de pluja, l'avi li diu: —Avui obrirem la caixa. Dins no hi ha or, Bernat. Hi ha una cosa millor. I en treu un paper gros, groguenc, desplegat amb cura: un mapa. Però no és un mapa de terres: és un mapa de vents.", alt: "L'avi i el nen despleguen un mapa antic groguenc amb fletxes i noms escrits a mà."},
    {t: "Al mapa, cada vent té nom i dibuix. La tramuntana baixa de les muntanyes, freda i valenta, i neteja el cel. El garbí ve del mar, tebi i humit, i porta olor de tempesta llunyana. —Cada vent té el seu caràcter —diu l'avi—. Qui els coneix, coneix el mar.", alt: "Detall del mapa antic amb fletxes de colors que representen vents amb noms: tramuntana des de les muntanyes i garbí des del mar."},
    {t: "L'endemà, en Bernat surt amb la barca de la tieta Carme a buscar la cala de les Estrelles. El cel és clar i el mar, pla com un mirall. La tieta somriu: —Avui el mar està de bon humor.", alt: "El nen i una dona pescadora en una barca petita de fusta, navegant en un mar tranquil cap a una cala."},
    {t: "Però a mitja tarda, en Bernat mira el mapa i després mira les muntanyes. Uns núvols prims i llargs s'estiren com dits. —Tietà —diu—, això del mapa és la tramuntana que s'acosta. Primer neteja el cel, i després bufa molt fort.", alt: "El nen mira el mapa i després unes muntanyes amb núvols prims i llargs; la dona mira el cel preocupada."},
    {t: "La tieta Carme no s'ho pensa dues vegades: gira el timó i posa rumb al port. Quan arriben, el vent ja baixa rugint de les muntanyes i les barques ballen com boies. —El mapa t'ha llegit el cel, Bernat —diu la tieta, eixugant-se la cara.", alt: "La barca arriba al port mentre un vent fort fa ballar les barques; el nen i la dona estan sans i estalvis."},
    {t: "Aquella nit, en Bernat guarda el mapa a la caixa, però abans hi afegeix una cosa amb la seva lletra: un vent nou, petit, dibuixat amb llapis. «El vent de tornar a casa», escriu. «És el millor de tots».", alt: "El nen, a la nit amb un llum, dibuixa amb llapis una fletxa nova al mapa antic abans de guardar-lo."}
  ],
  vocab: [
    {w: "tramuntana", def: "Vent fred i fort que bufa des del nord, des de les muntanyes."},
    {w: "garbí", def: "Vent tebi i humit que ve del mar, del sud-oest."},
    {w: "vela", def: "Tela gran que es posa a les barques perquè el vent les empenyi."},
    {w: "timó", def: "Peça que serveix per dirigir una barca o un vaixell."},
    {w: "cala", def: "Badia petita i recollida a la costa, sovint amb una platja."},
    {w: "brúixola", def: "Instrument amb una agulla que sempre assenyala el nord."}
  ],
  questions: [
    {type: "literal", q: "Què hi ha dins la caixa de l'avi?", options: [
      {t: "Un mapa dels vents, amb cada vent amb el seu nom i caràcter", ok: true, why: "L'avi treu un paper gros i groguenc: un mapa de vents, no de terres."},
      {t: "Un tresor de monedes d'or", why: "L'avi ho diu clarament: dins no hi ha or."},
      {t: "Una brúixola trencada", why: "No hi ha cap brúixola a la caixa."}]},
    {type: "infer", q: "Com sap en Bernat que la tramuntana s'acosta?", options: [
      {t: "Pels núvols prims i llargs que s'estiren des de les muntanyes, com diu el mapa", ok: true, why: "En Bernat compara el cel amb el mapa: els núvols prims anuncien la tramuntana."},
      {t: "Perquè la tieta li ho diu", why: "És en Bernat qui avisa la tieta, no al revés."},
      {t: "Perquè comença a ploure molt fort", why: "Quan ell ho veu, el cel encara és clar; la pluja no és el senyal."}]},
    {type: "literal", q: "Quin vent nou dibuixa en Bernat al mapa?", options: [
      {t: "El vent de tornar a casa", ok: true, why: "Escriu: «El vent de tornar a casa. És el millor de tots»."},
      {t: "El vent de les tempestes", why: "No dibuixa cap vent de tempesta."},
      {t: "El vent dels tresors", why: "El mapa no és de tresors i el vent nou és el de tornar a casa."}]},
    {type: "vocab", q: "Què és la «tramuntana»?", options: [
      {t: "Un vent fred i fort que bufa des del nord", ok: true, why: "És la definició del vocabulari del conte."},
      {t: "Un vent tebi que ve del mar", why: "Això és el garbí, no la tramuntana."},
      {t: "Una barca de pescadors", why: "La tramuntana és un vent, no una barca."}]}
  ]
},
{
  id: "ca5-julia", lang: "ca", subject: "Català", course: "5è", grade: 5, cover: "#2f7d6b", ext: "jpg",
  title: "La Júlia i la biblioteca flotant",
  blurb: "Un matí, al riu del poble hi atraca una barca plena de llibres. Però la biblioteca flotant té una norma estranya: només torna si algú hi deixa una història pròpia.",
  curriculum: {decret: "Decret 175/2022", area: "Llengua Catalana i Literatura", cicle: "Cicle superior"},
  tags: {competencies: "CE4 Comprensió escrita · CE8 Lectura literària", criteris: "4.1 · 4.2 · 8.1", tipus: "Conte de lectura i creació", vocabulari: "atracar, prestatge, norma, manuscrit, retorn, coberta"},
  pages: [
    {t: "La Júlia té deu anys, unes ulleres rodones i un problema molt estrany: ja ha llegit tots els llibres de la biblioteca de l'escola. Tots. Fins i tot el de les serps, que no li agraden gens. «Necessito llibres nous», diu. I aquell mateix matí, com si el riu l'hagués sentida, una barca desconeguda atraca al moll del poble.", alt: "Una nena amb ulleres rodones i jersei vermell mira una barca gran i estranya que arriba al moll d'un poble de riu."},
    {t: "La barca és verda, amb les veles plenes de lletres cosides i una campaneta a la proa. Als prestatges de coberta hi ha centenars de llibres: d'aventures, de monstres, de mars llunyans. La capitana, una dona gran amb un barret de paper de diari, saluda: —Benvinguts a la biblioteca flotant. Agafeu el llibre que vulgueu. Però abans, heu de saber la norma.", alt: "La coberta d'una barca plena de prestatges de llibres, amb una capitana gran amb barret de paper de diari que saluda."},
    {t: "La norma és escrita en una pissarra, amb guix blanc: «Aquesta biblioteca no ven llibres ni els regala. Els intercanvia. Per cada llibre que marxa, una història escrita per vosaltres ha de quedar». La Júlia llegeix la pissarra dues vegades. Ella no ha escrit mai cap història. Ella llegeix històries. És diferent.", alt: "Una pissarra amb una norma escrita amb guix a la coberta de la barca; la nena la llegeix molt seriosa."},
    {t: "Tot el poble es posa a escriure. El forner escriu la història del pa que va aprendre a volar. La senyora Remei escriu els seus noranta anys en tres pàgines. I la Júlia... La Júlia seu al moll amb la llibreta oberta i la pàgina en blanc. El blanc fa una mica de por, la veritat.", alt: "La nena asseguda al moll amb una llibreta oberta i la pàgina en blanc, mirant la barca amb preocupació."},
    {t: "La capitana s'asseu al seu costat, sense pressa. —Saps quina és la primera frase de totes les històries? —diu—. «Hi havia una vegada algú com jo». Escriu de la teva àvia. Escriu del riu. Escriu de la nena que havia llegit tots els llibres i es va quedar sense. La Júlia la mira. —Aquesta sóc jo. —Doncs ja tens el començament.", alt: "La capitana i la nena assegudes al moll parlant, amb la llibreta oberta i el riu al fons, a la tarda."},
    {t: "La Júlia escriu tota la tarda. Escriu de la nena que es va quedar sense llibres i del dia que una biblioteca va arribar navegant per regalar-li'n un de molt especial: el que escriuria ella. Quan acaba, té les mans tacades de tinta i una alegria estranya, com de festa. Deixa el manuscrit a la barca i tria un llibre d'aventures amb una garsa a la portada.", alt: "La nena escriu concentrada en una taula de la barca, amb les mans una mica tacades de tinta i molts papers."},
    {t: "La primavera següent, la campaneta de la proa torna a sonar al moll. La Júlia corre cap a la barca amb el cor a mil. La capitana li allarga un llibre nou, encara calent d'impremta. A la portada hi diu: «La nena que es va quedar sense llibres. De Júlia». I a dins, la seva història, perquè la llegeixin els nens i nenes de tots els rius del món.", alt: "La capitana dona a la nena un llibre nou amb el seu nom a la portada, al moll, amb la barca verda al fons i llum de primavera."}
  ],
  vocab: [
    {w: "atracar", def: "Arribar una barca o un vaixell a un port o a un moll i quedar-s'hi quiet."},
    {w: "prestatge", def: "Post de fusta o de metall on es posen els llibres en una biblioteca."},
    {w: "norma", def: "Regla que s'ha de complir en un lloc o en un joc."},
    {w: "manuscrit", def: "Text escrit a mà, abans de ser imprès."},
    {w: "retorn", def: "Acció de tornar al lloc d'on has vingut."},
    {w: "coberta", def: "Part de dalt d'una barca, per on es camina."}
  ],
  questions: [
    {type: "literal", q: "Quina és la norma de la biblioteca flotant?", options: [
      {t: "Per cada llibre que marxa, s'hi ha de deixar una història escrita per tu", ok: true, why: "La pissarra ho diu: la biblioteca intercanvia; cada llibre que marxa es paga amb una història pròpia."},
      {t: "Només es pot agafar un llibre per persona i any", why: "La norma no limita els llibres: demana històries a canvi."},
      {t: "Els llibres s'han de tornar l'endemà mateix", why: "No hi ha cap termini escrit a la pissarra."}]},
    {type: "infer", q: "Per què la pàgina en blanc fa por a la Júlia?", options: [
      {t: "Perquè ella sempre ha llegit històries dels altres i no n'ha escrit mai cap de pròpia", ok: true, why: "El text ho diu: ella llegeix històries, no les escriu; començar de zero li fa respecte."},
      {t: "Perquè no sap escriure bé les lletres", why: "Sap escriure; el problema és començar una història pròpia."},
      {t: "Perquè la capitana li ha dit que ho fa molt malament", why: "La capitana l'ajuda, no la critica."}]},
    {type: "literal", q: "De què escriu, finalment, la Júlia?", options: [
      {t: "De la nena que es va quedar sense llibres, és a dir, d'ella mateixa", ok: true, why: "Escriu la seva pròpia història: la nena que havia llegit tots els llibres."},
      {t: "De les serps del riu", why: "El llibre de serps és dels que ja ha llegit, no del que escriu."},
      {t: "Dels noranta anys de la senyora Remei", why: "Aquesta és la història de la senyora Remei, no la de la Júlia."}]},
    {type: "vocab", q: "Què vol dir «atracar»?", options: [
      {t: "Arribar una barca a un moll i quedar-s'hi quieta", ok: true, why: "És la definició del vocabulari del conte."},
      {t: "Sortir corrents cap al mar", why: "Això seria salpar o fugir, no atracar."},
      {t: "Pintar una barca de colors", why: "Atracar no té res a veure amb pintar."}]}
  ]
}
]);
