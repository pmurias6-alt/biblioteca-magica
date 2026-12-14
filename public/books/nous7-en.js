/* New 6th-grade book · English · «The Secret of Gull Island» · 5 chapters
   Illustrations: cover img/en6-gull-cover.jpg · scenes img/en6-gull-<chapter>.jpg */
window.NEW6 = (window.NEW6 || []).concat([{
  id: "en6-gull", lang: "en", subject: "English", course: "6th", cover: "#2a6fb0", motif: "kite",
  coverImg: "img/en6-gull-cover.jpg", coverPos: "50% 30%",
  title: "The Secret of Gull Island",
  blurb: "Sam spends a week with his aunt, the lighthouse keeper of Gull Island. When the light goes out on the stormiest night of the year, a very strange gull starts bringing him clues.",
  totalChapters: 5,
  curriculum: {decret: "Decret 175/2022", area: "Llengua Estrangera (Anglès)", cicle: "Cicle superior"},
  chapters: [
  {
    n: 1, title: "The Island of a Thousand Gulls", minutes: 3,
    image: "img/en6-gull-1.jpg", imageAlt: "Sam arrives by boat at Gull Island and sees the lighthouse for the first time.",
    tags: {competencies: "CE2 Reading comprehension · CE5 Literary reading", criteris: "2.1 · 2.2", tipus: "Narrative (mystery)", vocabulari: "lighthouse, keeper, harbour, gull, luggage"},
    paragraphs: [
      "The boat was small, the sea was big, and Sam was eleven years old and trying very hard not to drop his luggage into the water. «Careful with that bag,» laughed the captain. «The gulls will steal it. They steal everything on Gull Island.»",
      "Gull Island was a green rock in the middle of the sea, with one tiny harbour, twelve houses, and about a thousand white gulls sitting on every roof, every boat and every fence, like noisy white hats.",
      "At the end of the harbour stood the lighthouse: tall, white, with a red stripe, and a little house at its feet. In the door of the little house, with her arms open and flour on her hands, stood Aunt Marta, the lighthouse keeper.",
      "«You are taller than your photos,» she said, hugging him with one arm and holding a hot pie with the other. «This week you are my assistant keeper. The light is old, the stairs are long, and the gulls,» she looked up at the screaming sky, «the gulls are up to something. They always are.»",
      "That night, Sam wrote in his notebook: «Day one. The island is beautiful. Aunt Marta makes the best pie in the world. One strange thing: a gull with a black spot on its wing watched me all day. It followed me from the boat to the lighthouse. I think it knows something.»"
    ],
    vocab: [
      {w: "lighthouse", def: "A tall tower with a strong light that helps ships find the coast at night."},
      {w: "keeper", def: "The person who looks after something, for example a lighthouse."},
      {w: "harbour", def: "A place by the sea where boats are safe from the waves."},
      {w: "gull", def: "A white sea bird with a loud cry that lives near the coast."},
      {w: "luggage", def: "The bags and suitcases you take with you when you travel."}
    ],
    questions: [
      {type: "literal", p: 2, q: "What is Aunt Marta's job?", options: [
        {t: "She is the lighthouse keeper", ok: true, why: "Aunt Marta stands at the door of the lighthouse house: she is the keeper."},
        {t: "She is the boat captain", why: "The captain brings Sam to the island, but he does not live there."},
        {t: "She is a baker in the village", why: "She has flour on her hands and a pie, but her job is the lighthouse."}]},
      {type: "infer", p: 4, q: "Why does Sam write that the gull «knows something»?", options: [
        {t: "Because the gull with the black spot followed him and watched him all day", ok: true, why: "The gull followed him from the boat to the lighthouse and watched him: that is strange behaviour."},
        {t: "Because the gull spoke to him", why: "The gull never speaks in the story."},
        {t: "Because Aunt Marta told him the gull's name", why: "Aunt Marta only says the gulls are «up to something»."}]},
      {type: "vocab", p: 1, q: "What is a «harbour»?", options: [
        {t: "A place by the sea where boats are safe from the waves", ok: true, why: "That is the definition in the chapter vocabulary."},
        {t: "A tall tower with a light for ships", why: "That is a lighthouse, not a harbour."},
        {t: "A white bird that lives near the sea", why: "That is a gull."}]}
    ]
  },
  {
    n: 2, title: "A Gift from the Sky", minutes: 3,
    image: "img/en6-gull-2.jpg", imageAlt: "The gull with the black spot drops a shiny brass key at Sam's feet.",
    tags: {competencies: "CE2 Reading comprehension · CE5 Literary reading", criteris: "2.1 · 2.2", tipus: "Narrative (mystery)", vocabulari: "brass, key, shiny, drop, wink"},
    paragraphs: [
      "On the second morning, Sam was cleaning the big lamp of the lighthouse, which was his favourite job in the whole world, when something small and shiny fell from the sky: CLINK!, on the stone floor of the tower.",
      "It was a key. An old brass key, heavy and warm from the sun, with a tiny fish drawn on its head. Sam looked up. On the railing, very proud of himself, sat the gull with the black spot on its wing.",
      "«Did you bring me this?» asked Sam. The gull opened one eye, then closed it slowly, like a wink. Then it screamed something in gull language and flew away towards the village.",
      "Aunt Marta turned the key in her hands for a long time. «I know this key,» she said at last. «It is the key of the old logbook cupboard. But that cupboard has been empty for thirty years, and this key was lost at sea before you were born. Where did that bird find it?»",
      "That night the wind started to sing around the tower, first softly, then louder. Aunt Marta looked at the black clouds coming from the north and said the words Sam will never forget: «Tomorrow night there will be a storm. A real one. And the light must not fail. It must not.»"
    ],
    vocab: [
      {w: "brass", def: "A yellow-gold metal used to make keys, bells and instruments."},
      {w: "key", def: "A small metal object that opens a lock."},
      {w: "shiny", def: "Bright, reflecting the light, like a mirror or a new coin."},
      {w: "drop", def: "To let something fall from your hand or from the sky."},
      {w: "wink", def: "To close one eye quickly to show a secret or a joke."}
    ],
    questions: [
      {type: "literal", p: 1, q: "What does the gull drop at Sam's feet?", options: [
        {t: "An old brass key with a tiny fish on its head", ok: true, why: "The shiny thing that falls from the sky is a heavy brass key with a fish drawn on it."},
        {t: "A small silver coin", why: "It is not a coin: it is a key."},
        {t: "A fish for Sam's dinner", why: "The fish is only a drawing on the key."}]},
      {type: "infer", p: 3, q: "Why is Aunt Marta surprised by the key?", options: [
        {t: "Because the key was lost at sea thirty years ago, before Sam was born", ok: true, why: "She says the key was lost at sea and the cupboard has been empty for thirty years."},
        {t: "Because she has never seen a key", why: "She knows the key very well: it is the logbook cupboard key."},
        {t: "Because the key is made of gold", why: "The key is brass, not gold, and that is not her surprise."}]},
      {type: "literal", p: 4, q: "What does Aunt Marta say about the next night?", options: [
        {t: "There will be a real storm, and the light must not fail", ok: true, why: "She sees the black clouds and says the storm is coming and the light must not fail."},
        {t: "The gulls will leave the island", why: "She does not say that; she talks about the storm."},
        {t: "A big ship will visit the harbour", why: "No ship is mentioned; the danger is the storm."}]},
      {type: "vocab", p: 0, q: "What does «shiny» mean, in «something small and shiny fell from the sky»?", options: [
        {t: "Bright, reflecting the light", ok: true, why: "That is the definition in the chapter vocabulary: shiny things shine like a mirror or a new coin."},
        {t: "Very heavy and made of stone", why: "The key is heavy, but «shiny» talks about light, not about weight."},
        {t: "Old and covered in dust", why: "It is the opposite: something shiny looks bright and clean."}]}
    ]
  },
  {
    n: 3, title: "The Night the Light Died", minutes: 4,
    tags: {competencies: "CE2 Reading comprehension · CE5 Literary reading", criteris: "2.1 · 2.2", tipus: "Narrative (mystery)", vocabulari: "storm, fail, darkness, logbook, cupboard"},
    paragraphs: [
      "The storm arrived at nine o'clock, with rain like stones and a wind that pushed the sea against the rocks. Sam and Aunt Marta were at the top of the lighthouse, watching the light turn, turn, turn, painting the black water gold.",
      "And then, at half past nine, the light coughed twice, like an old man, and died.",
      "Darkness. Total darkness, and outside, the biggest waves of the year. «The lamp is finished,» said Aunt Marta, very calm, too calm. «The new lamps arrive next week. Sam, listen to me: somewhere in this tower there is a spare lamp. Your grandfather hid it «for the worst night of all». But I never found it.»",
      "Sam's heart was beating like a drum. The worst night of all was tonight. He took the brass key from his pocket, and his hand was shaking. «Aunt,» he said, «the logbook cupboard. The keepers wrote everything in the logbook. Everything.»",
      "They ran down the stairs with a torch. The old cupboard was in the little room at the bottom of the tower, behind thirty years of boxes and fishing nets. Sam put the key in the lock. It turned like it was new.",
      "Inside there was only one thing: the logbook, thick as a brick, with a hundred years of keepers' handwriting. Sam opened it at the last page, where his grandfather's writing, big and round, said: «For the worst night of all: look where the gulls sleep.»"
    ],
    vocab: [
      {w: "storm", def: "Very bad weather with strong wind, rain and big waves."},
      {w: "fail", def: "To stop working; to not do what you must do."},
      {w: "darkness", def: "The absence of light; when everything is black."},
      {w: "logbook", def: "A book where the keeper writes everything that happens, day by day."},
      {w: "cupboard", def: "A piece of furniture with doors where you keep things."}
    ],
    questions: [
      {type: "literal", p: 2, q: "What does Aunt Marta say about the spare lamp?", options: [
        {t: "Sam's grandfather hid it somewhere in the tower, but she never found it", ok: true, why: "She says the grandfather hid a spare lamp «for the worst night of all» and she never found it."},
        {t: "It is in the village, in the captain's house", why: "She says it is somewhere in the tower, not in the village."},
        {t: "There is no spare lamp on the island", why: "There is one: the grandfather hid it."}]},
      {type: "infer", p: 3, q: "Why does Sam think of the logbook in that moment?", options: [
        {t: "Because the keepers wrote everything in it, so the secret of the lamp can be there", ok: true, why: "Sam reasons: the keepers wrote everything in the logbook, so the hiding place can be written there."},
        {t: "Because he wants to read a story to pass the time", why: "There is no time for stories: a storm is outside and the light is dead."},
        {t: "Because the gull told him to open it", why: "The gull brought the key, but the idea of the logbook is Sam's."}]},
      {type: "literal", p: 5, q: "What does the grandfather's writing say?", options: [
        {t: "«For the worst night of all: look where the gulls sleep»", ok: true, why: "That is the message on the last page of the logbook, in the grandfather's big, round writing."},
        {t: "«The lamp is under the stairs»", why: "The message does not say that; it talks about the gulls."},
        {t: "«Never open this cupboard»", why: "Quite the opposite: the message helps them find the lamp."}]},
      {type: "vocab", p: 2, q: "What is «darkness», in «Darkness. Total darkness»?", options: [
        {t: "The absence of light, when everything is black", ok: true, why: "That is the definition in the chapter vocabulary: when the lamp dies, there is no light at all."},
        {t: "A very strong light at the top of a tower", why: "That is the lamp when it works; darkness is exactly the opposite."},
        {t: "The noise of the wind in a storm", why: "The storm makes noise, but «darkness» is about not seeing, not about sound."}]}
    ]
  },
  {
    n: 4, title: "Where the Gulls Sleep", minutes: 3,
    image: "img/en6-gull-4.jpg", imageAlt: "Sam and Aunt Marta light the spare lamp while the storm rages outside the lighthouse.",
    tags: {competencies: "CE2 Reading comprehension · CE5 Literary reading", criteris: "2.1 · 2.2", tipus: "Narrative (mystery)", vocabulari: "nest, beam, spare, brave, dawn"},
    paragraphs: [
      "«Where the gulls sleep,» repeated Sam. «Where do gulls sleep, Aunt?» Aunt Marta smiled for the first time that night. «On the beams, Sam. On the big wooden beams under the roof of the tower. Nobody looks up there. Nobody except the gulls.»",
      "They climbed the stairs with the torch, slowly, because the wind was shaking the whole tower like a tree. At the top, under the roof, the white gulls were sleeping in a long line on the beams, with their heads under their wings, very quiet, as if there was no storm in the world.",
      "And there, behind the biggest beam, in a box covered with an old sail, was the spare lamp: clean, full of oil, ready. Grandfather had even left a dry box of matches and a little note: «Oil checked every spring. A keeper plans ahead.»",
      "Carrying the lamp up the last stairs was the hardest part. The tower moved, the rain came in through the little windows, and Sam's arms were shaking. But the gull with the black spot was there, on the railing, wet and serious, watching them work, like a tiny captain.",
      "At eleven o'clock, the light of Gull Island was born again. It turned, and turned, and painted the black water gold, and somewhere in the storm, a ship's horn said thank you, three long times.",
      "«You see?» said Aunt Marta, hugging Sam with her wet coat. «The gulls were not stealing. They were keeping the island's secrets. And this week, they chose a new keeper to share them with.»"
    ],
    vocab: [
      {w: "nest", def: "The «house» that birds build to lay eggs and raise their babies."},
      {w: "beam", def: "A long, thick piece of wood that holds the roof of a building."},
      {w: "spare", def: "Extra, kept in reserve for when the main one fails."},
      {w: "brave", def: "Not afraid to do difficult or dangerous things."},
      {w: "dawn", def: "The moment in the morning when the day begins and the sun comes up."}
    ],
    questions: [
      {type: "literal", p: 2, q: "Where is the spare lamp hidden?", options: [
        {t: "Behind the biggest beam under the roof, in a box covered with an old sail", ok: true, why: "The lamp is there, clean and full of oil, where the gulls sleep."},
        {t: "Inside the logbook cupboard", why: "The cupboard only had the logbook with the clue."},
        {t: "Under Sam's bed in the little house", why: "Nobody looks for it in the house: it is in the tower, under the roof."}]},
      {type: "infer", p: 5, q: "Why does Aunt Marta say the gulls «chose a new keeper»?", options: [
        {t: "Because the gull brought Sam the key, so the island's secrets are now shared with him", ok: true, why: "The gull gave Sam the key: the gulls were keeping the secrets and now Sam is part of them."},
        {t: "Because Sam will live on the island forever", why: "Sam is only visiting for a week; the «new keeper» is about the secret, not a job forever."},
        {t: "Because Aunt Marta is leaving the island", why: "Aunt Marta is not leaving; she is still the keeper."}]},
      {type: "vocab", p: 1, q: "What is a «beam»?", options: [
        {t: "A long, thick piece of wood that holds the roof", ok: true, why: "That is the definition in the chapter vocabulary."},
        {t: "A light that turns at the top of a tower", why: "That is the lamp of the lighthouse, not a beam."},
        {t: "A baby bird that cannot fly", why: "That would be a chick, not a beam."}]}
    ]
  },
  {
    n: 5, title: "Keeper for a Week", minutes: 3,
    tags: {competencies: "CE2 Reading comprehension · CE5 Literary reading", criteris: "2.1 · 2.2", tipus: "Narrative (mystery)", vocabulari: "proud, secret, notebook, wave, promise"},
    paragraphs: [
      "The morning after the storm, the sea was flat and blue, as if nothing had happened. But in the village, everybody was talking about the night the light died and was born again, and the captain himself came to the lighthouse to shake Sam's hand, very seriously, like a sailor to a sailor.",
      "On the last day, Aunt Marta gave Sam a present: a new logbook, small, with white pages. «The old one is full,» she said. «This island needs a new book. And every keeper writes the first page.»",
      "Sam thought for a long time. Then he wrote, in his best handwriting: «I, Sam, keeper for a week, write this: the gulls of Gull Island do not steal. They keep secrets and they bring keys. If you are reading this on the worst night of all, do not be afraid. Look where the gulls sleep.»",
      "He put the new logbook in the cupboard and locked it with the brass key. Then, after thinking for a moment, he took the key to the top of the tower and left it on the railing, in the sun.",
      "«Why?» asked Aunt Marta. Sam smiled. «Because it is not my key. It belongs to the island. And the gull knows where it is, if a keeper needs it again.» From the sky came a loud, happy scream, and a white shadow with a black spot on its wing passed over the tower, very close, like a wave goodbye.",
      "On the boat home, Sam wrote the last line of his notebook: «Next summer I will come back. An island with a thousand gulls and one secret is the best place in the world. And I am its keeper. For a week. Or maybe for always, one week every year.»"
    ],
    vocab: [
      {w: "proud", def: "Feeling happy and satisfied because you did something well."},
      {w: "secret", def: "Something that only a few people know."},
      {w: "notebook", def: "A small book where you write your ideas and memories."},
      {w: "wave", def: "To move your hand in the air to say hello or goodbye; also the big movement of the sea."},
      {w: "promise", def: "To say seriously that you will do something in the future."}
    ],
    questions: [
      {type: "literal", p: 3, q: "Where does Sam leave the brass key at the end?", options: [
        {t: "On the railing at the top of the tower, in the sun", ok: true, why: "Sam leaves the key on the railing because it belongs to the island and the gull knows where it is."},
        {t: "In his pocket, to take it home", why: "He does not take it home: «It is not my key.»"},
        {t: "Inside the new logbook", why: "The logbook goes in the cupboard; the key stays on the railing."}]},
      {type: "infer", p: 2, q: "Why does Sam write «do not be afraid» in the new logbook?", options: [
        {t: "To help a future keeper on a stormy night, the way the old logbook helped him", ok: true, why: "The grandfather's message helped Sam in the worst night; now Sam leaves help for the next keeper."},
        {t: "Because he is afraid of the gulls", why: "Sam is not afraid of the gulls: they are his friends now."},
        {t: "Because Aunt Marta told him the exact words", why: "The words are Sam's idea; Aunt Marta only gave him the book."}]},
      {type: "literal", p: 0, q: "Who comes to shake Sam's hand after the storm?", options: [
        {t: "The captain, very seriously, like a sailor to a sailor", ok: true, why: "The captain comes to the lighthouse to shake Sam's hand after the night of the storm."},
        {t: "The teacher of the village school", why: "No teacher appears in this chapter."},
        {t: "Sam's grandfather", why: "The grandfather is only present through his old writing."}]},
      {type: "vocab", p: 5, q: "What is a «secret», in «an island with a thousand gulls and one secret»?", options: [
        {t: "Something that only a few people know", ok: true, why: "That is the definition in the chapter vocabulary: only the keepers and the gulls know where the spare lamp sleeps."},
        {t: "Something everybody in the village talks about", why: "If everybody knows it, it is not a secret any more."},
        {t: "A book where the keeper writes every day", why: "That is the logbook, not a secret."}]}
    ]
  }
  ]
}]);
