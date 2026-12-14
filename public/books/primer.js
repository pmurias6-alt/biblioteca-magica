/* Llibres de 1r · format àlbum: una il·lustració i una o dues frases curtes per pàgina */
window.ALBUMS = [
{
  id: "ca1-rita", coverPos: "20% 50%", lang: "ca", subject: "Català", course: "1r", grade: 1, cover: "#2f7d6b", ext: "jpg",
  title: "La Rita i el paraigua vermell",
  blurb: "Plou, i tothom té fred. Sort que la Rita té un paraigua ben gros.",
  curriculum: {decret: "Decret 175/2022", area: "Llengua Catalana i Literatura", cicle: "Cicle inicial"},
  tags: {competencies: "CE4 Comprensió escrita · CE8 Lectura literària", criteris: "4.1 · 8.1", tipus: "Conte acumulatiu amb repetició", vocabulari: "granota, paraigua, ratolí, ocell, conill, quatre"},
  pages: [
    {t: "Aquesta és la Rita. La Rita és una granota.", alt: "Una granota verda petita somriu al costat d'un estany."},
    {t: "La Rita té un paraigua vermell.", alt: "La granota ensenya un paraigua vermell tancat."},
    {t: "Plou! La Rita obre el paraigua.", alt: "Plou i la granota obre el paraigua vermell."},
    {t: "—Tinc fred! —diu el ratolí.\n—Vine! —diu la Rita.", alt: "Un ratolí gris moll s'acosta al paraigua de la granota."},
    {t: "—Tinc fred! —diu l'ocell.\n—Vine! —diu la Rita.", alt: "Un ocell blau moll s'acosta; la granota i el ratolí són sota el paraigua."},
    {t: "—Tinc fred! —diu el conill.\n—Vine! —diu la Rita.", alt: "Un conill blanc moll s'acosta; la granota, el ratolí i l'ocell són sota el paraigua."},
    {t: "Ara són quatre amics sota el paraigua.", alt: "La granota, el ratolí, l'ocell i el conill, ben junts i contents sota el paraigua vermell."},
    {t: "Surt el sol. Mira, l'arc de Sant Martí!", alt: "Surt el sol i els quatre amics miren l'arc de Sant Martí."}
  ],
  questions: [
    {type: "literal", q: "De quin color és el paraigua?", options: [
      {t: "Vermell", ok: true, why: "La Rita té un paraigua vermell."},
      {t: "Blau", why: "Mira el paraigua de la Rita. No és blau."},
      {t: "Groc", why: "Mira el paraigua de la Rita. No és groc."}]},
    {type: "literal", q: "Qui diu «Vine!»?", options: [
      {t: "La Rita", ok: true, why: "La Rita diu «Vine!» als seus amics."},
      {t: "El conill", why: "El conill diu «Tinc fred!»."},
      {t: "L'ocell", why: "L'ocell diu «Tinc fred!»."}]},
    {type: "literal", q: "Quants amics hi ha sota el paraigua?", options: [
      {t: "Quatre", ok: true, why: "La Rita, el ratolí, l'ocell i el conill: quatre."},
      {t: "Dos", why: "Compta'ls: la Rita, el ratolí, l'ocell i el conill."},
      {t: "Tres", why: "Compta'ls: la Rita, el ratolí, l'ocell i el conill."}]},
    {type: "vocab", q: "Què és un «paraigua»?", options: [
      {t: "Una cosa que et protegeix de la pluja", ok: true, why: "La Rita obre el paraigua quan plou i ningú no es mulla."},
      {t: "Un animal verd que salta", why: "Això és la granota, com la Rita."},
      {t: "Una cosa per menjar", why: "El paraigua no es menja: es fa servir quan plou."}]},
    {type: "infer", q: "Per què diu «Vine!» la Rita?", options: [
      {t: "Perquè els amics tenen fred i sota el paraigua estaran bé", ok: true, why: "El ratolí, l'ocell i el conill diuen «Tinc fred!» i la Rita els convida a posar-se amb ella."},
      {t: "Perquè vol jugar tota sola", why: "Al contrari: la Rita comparteix el paraigua amb tots els amics."},
      {t: "Perquè té son i vol dormir", why: "La Rita no té son: està ajudant els seus amics."}]}
  ]
},
{
  id: "es1-calcetin", lang: "es", subject: "Castellano", course: "1º", grade: 1, cover: "#b8492f", ext: "jpg",
  title: "¿Dónde está mi calcetín?",
  blurb: "Bruno tiene un calcetín azul. ¿Dónde está el otro?",
  curriculum: {decret: "Decret 175/2022", area: "Llengua Castellana i Literatura", cicle: "Cicle inicial"},
  tags: {competencies: "CE4 Comprensió escrita · CE8 Lectura literària", criteris: "4.1 · 8.1", tipus: "Conte amb pregunta i resposta repetides", vocabulari: "oso, calcetín, cama, caja, silla, perro, dos"},
  pages: [
    {t: "Este es Bruno. Bruno es un oso pequeño.", alt: "Un osito marrón saluda en su habitación."},
    {t: "Bruno tiene un calcetín azul. ¿Y el otro?", alt: "El osito sostiene un calcetín azul y tiene un pie descalzo."},
    {t: "¿Está en la cama? No.", alt: "El osito levanta la manta de la cama y no hay nada."},
    {t: "¿Está en la caja? No.", alt: "El osito mira dentro de una caja de juguetes."},
    {t: "¿Está en la silla? No.", alt: "El osito mira debajo de una silla."},
    {t: "Bruno mira a su perro Tito.", alt: "El osito mira a un perrito blanco que esconde algo en su cesta."},
    {t: "¡Tito tiene el calcetín!", alt: "El perrito blanco tiene el calcetín azul en la boca y mueve la cola."},
    {t: "Ahora Bruno tiene dos calcetines. ¡Gracias, Tito!", alt: "El osito, con dos calcetines azules, abraza al perrito."}
  ],
  questions: [
    {type: "literal", q: "¿De qué color es el calcetín?", options: [
      {t: "Azul", ok: true, why: "Bruno tiene un calcetín azul."},
      {t: "Rojo", why: "Mira el calcetín de Bruno. No es rojo."},
      {t: "Verde", why: "Mira el calcetín de Bruno. No es verde."}]},
    {type: "literal", q: "¿Quién tiene el calcetín?", options: [
      {t: "El perro Tito", ok: true, why: "¡Tito tiene el calcetín!"},
      {t: "Un gato", why: "En el cuento no hay ningún gato."},
      {t: "Un pájaro", why: "En el cuento no hay ningún pájaro."}]},
    {type: "literal", q: "¿Cuántos calcetines tiene Bruno al final?", options: [
      {t: "Dos", ok: true, why: "Ahora Bruno tiene dos calcetines."},
      {t: "Uno", why: "Al principio tiene uno. Al final tiene los dos."},
      {t: "Tres", why: "Cuéntalos: uno y otro. Son dos."}]},
    {type: "vocab", q: "¿Qué es un «calcetín»?", options: [
      {t: "Una prenda que te pones en el pie", ok: true, why: "Bruno se pone los calcetines en los pies, uno en cada pie."},
      {t: "Un mueble donde duermes", why: "Eso es la cama. Bruno mira en la cama y el calcetín no está."},
      {t: "Un animal que ladra", why: "Eso es el perro, como Tito."}]},
    {type: "infer", q: "¿Por qué dice Bruno «¡Gracias, Tito!»?", options: [
      {t: "Porque Tito tenía el calcetín que Bruno buscaba", ok: true, why: "Bruno busca el calcetín en la cama, en la caja y en la silla, y al final lo tiene Tito."},
      {t: "Porque Tito le da un juguete nuevo", why: "Tito no le da ningún juguete: tiene su calcetín."},
      {t: "Porque Tito abre la caja", why: "La caja la mira Bruno, y el calcetín no está dentro."}]}
  ]
},
{
  id: "en1-pip", lang: "en", subject: "English", course: "1r", grade: 1, cover: "#5b4bc4", ext: "jpg",
  title: "Pip and the Big Puddle",
  blurb: "Pip has got yellow boots. Look! A big puddle!",
  curriculum: {decret: "Decret 175/2022", area: "Llengua Estrangera (anglès)", cicle: "Cicle inicial"},
  tags: {competencies: "CE4 Comprensió escrita · CE7 Lectura autònoma", criteris: "4.1", tipus: "Conte amb repetició · is, has got, can", vocabulari: "duck, fox, boots, puddle, jump, wet, happy, yellow, red"},
  pages: [
    {t: "This is Pip. Pip is a little duck.", alt: "A little yellow duck smiles."},
    {t: "Pip has got yellow boots.", alt: "The little duck shows its yellow boots."},
    {t: "Look! A big puddle.", alt: "The little duck looks at a big puddle."},
    {t: "Pip can jump. One, two, three… splash!", alt: "The little duck jumps into the puddle with a big splash."},
    {t: "This is Tom. Tom is a fox.", alt: "A little fox waves hello."},
    {t: "Tom has got red boots.", alt: "The little fox shows its red boots."},
    {t: "Tom can jump too. Splash! Splash!", alt: "The fox jumps into the puddle and the duck laughs."},
    {t: "Pip and Tom are wet. They are happy!", alt: "The duck and the fox are wet and laughing together."}
  ],
  questions: [
    {type: "literal", q: "What is Pip?", options: [
      {t: "A duck", ok: true, why: "Pip is a little duck."},
      {t: "A fox", why: "Tom is a fox. Pip is a duck."},
      {t: "A cat", why: "There is no cat in this story."}]},
    {type: "literal", q: "What colour are Pip's boots?", options: [
      {t: "Yellow", ok: true, why: "Pip has got yellow boots."},
      {t: "Red", why: "Tom has got red boots. Pip's boots are yellow."},
      {t: "Blue", why: "Look at Pip's boots. They aren't blue."}]},
    {type: "literal", q: "How are Pip and Tom at the end?", options: [
      {t: "Happy", ok: true, why: "They are wet, and they are happy!"},
      {t: "Sad", why: "Look at them. They are laughing."},
      {t: "Cold", why: "The story says: “They are happy!”"}]},
    {type: "vocab", q: "What is a «puddle»?", options: [
      {t: "A small pool of water on the ground", ok: true, why: "Pip and Tom jump in the big puddle and splash."},
      {t: "Shoes for rain and mud", why: "Those are boots. Pip has got yellow boots."},
      {t: "A bird that swims and says quack", why: "That is a duck, like Pip."}]},
    {type: "infer", q: "Why are Pip and Tom happy at the end?", options: [
      {t: "Because they like jumping and splashing in the puddle", ok: true, why: "Pip jumps in, Tom jumps in too, and at the end they are wet and laughing together."},
      {t: "Because they are dry and quiet", why: "They are not dry: they are wet! And they are laughing, not quiet."},
      {t: "Because it is time to go to sleep", why: "Nobody goes to sleep in this story: they play in the puddle."}]}
  ]
}
];
