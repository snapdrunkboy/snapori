/* =====================================================
   FILE INI SAJA YANG PERLU DIEDIT.
   - Ganti teks di dalam tanda kutip "..."
   - Foto: taruh di folder "foto", lalu tulis nama filenya
   - Jangan hapus koma, kurung [ ] dan { }
   ===================================================== */

/* ---------- 1. TABEL ----------
   Satu baris satu peserta:  Nama, Nilai
   Urutan dan rank dihitung otomatis. */
const ROUND = "Biophilic x Brutalism — Final Round Result";

const PESERTA = `
NyxSkyGray, 3.041
Nataco, 2.939
Fzcka, 2.348
Tyna666, 2.204
Nexneo, 2.161
Sowraa, 2.155
Pilapple, 2.034
FDV, 1.923
Baepsaee, 1.911
Hucg, 1.878
3stu, 1.802
Kissmis, 1.782
bbibbib, 1.722
vuuv, 1.684
Kaliza, 1.676
TinaKurosakii, 1.672
C4ND, 1.535
Baguette, 1.510
Iciss, 1.459
OoHanna, 1.451
hwyji, 1.408
euclarysm, 1.399
imhalreal1, 1.353
Caraa21, 1.212
Eclairs, 1.095
ekstaceyy, 1.083
CHUPPA, 1.035
jdrss, 0.803
iamAsher, 0.699
AWTHETIC, 0.653
`;

/* ---------- 2. JUDGES ---------- */
const JUDGES = [
  {
    nama: "Distressing",
    jabatan: "Fashion Designer · IMVU Top Model · Founder of AINTM",
    foto: "distressing.jpg",
    bio: [
      "With a journey in the IMVU fashion scene dating back to 2012, Distressing, better known as Zee, is a Fashion Designer and Model whose perspective on fashion goes far beyond visual aesthetics. His experience includes modelling with Mode Models Agency in 2018, and he is one of the founders of AINTM (Asia Imvu Next Top Model).",
      "Coming from a formal fashion design background, Zee approaches fashion as a medium of expression rather than simply a collection of beautiful clothes. To him, what we wear can communicate identity, emotion, ideas, social conditions, and even political perspectives.",
      "Zee has little interest in following trends simply because they are popular. He sees trends as temporary destinations where everyone gathers, while true fashion should be something more personal, intentional, and responsive. For Zee, “Fashion is not an island. Fashion is a response.” He believes fashion can become both a weapon and an armor—a visual language we use to navigate ourselves and the world around us. Because of this, he encourages every designer and model to think critically about their choices and the story behind every piece.",
      "As a Special Guest Judge of SNAPDRUNK RUNWAY 2026, Zee looks beyond whether a look is simply beautiful. He looks for concept, intention, identity, coherence, and meaning: the thought behind what is being presented."
    ]
  },
  {
    nama: "Erqy",
    jabatan: "Top Model",
    foto: "erqy.jpg",
    bio: [
      "Erqy is a top model from Mode Models, recognized for her distinctive strength in biophilic fashion and her refined understanding of organic aesthetics. Her approach explores the connection between fashion, nature, organic structures, natural materials, fluid movement, and the visual harmony between the human form and its environment.",
      "Her interpretation of biophilic fashion goes beyond simply incorporating natural references. Erqy understands how organic shapes, textures, earthy compositions, fluid silhouettes, botanical influences, and natural movement can be translated into a sophisticated fashion language.",
      "She possesses a refined eye for balance and harmony, allowing her to recognize when a design feels naturally connected to its concept. Her strength lies in understanding how individual elements — from fabric and texture to silhouette, styling, movement, and presentation — can work together to create a cohesive visual story.",
      "As a judge of Snapdrunk Runway, Erqy brings a perspective centered around harmony, originality, materiality, storytelling, elegance, and conceptual consistency. She pays close attention to whether a contestant is able to translate a theme into a complete visual narrative rather than relying solely on individual fashion pieces.",
      "Erqy also values the relationship between the model and the garment. For her, strong runway presentation comes from understanding how clothing moves, how the body interacts with the silhouette, and how the model can communicate the atmosphere behind the design.",
      "Her appreciation for biophilic aesthetics gives the judging panel a perspective that balances the more structural and experimental elements of runway fashion. She recognizes subtlety, organic composition, emotional atmosphere, and the ability to create beauty through connection rather than excess.",
      "For Erqy, an exceptional runway presentation should feel alive. It should have a clear identity while maintaining harmony between the model, garment, styling, environment, and concept.",
      "Her presence on the Snapdrunk Runway jury represents a more organic dimension of fashion — where elegance comes from balance, creativity comes from observation, and a powerful fashion statement can emerge through the relationship between nature, form, and human expression."
    ]
  },
  {
    nama: "Janitra",
    jabatan: "Top Model",
    foto: "janitra.jpg",
    bio: [
      "Janitra is a top model distinguished by her commanding presence, experimental approach, and strong understanding of fashion as a form of visual architecture. Her signature lies in the worlds of avant-garde and brutalism, where unconventional silhouettes, rigid structures, dramatic proportions, and raw visual elements become the foundation of her aesthetic language.",
      "With a distinctive ability to transform challenging concepts into powerful runway statements, Janitra approaches fashion with confidence and precision. She understands how silhouette, posture, movement, texture, and styling interact to create a complete visual identity. Her strength is not simply in wearing a look, but in giving the design a sense of character, attitude, and intention.",
      "Her affinity for brutalist fashion reflects her appreciation for structure, geometry, contrast, and controlled intensity. At the same time, her avant-garde sensibility allows her to appreciate experimentation, unconventional construction, unexpected styling choices, and concepts that challenge traditional ideas of beauty and fashion.",
      "As a judge of Snapdrunk Runway, Janitra brings a highly critical and discerning perspective to the competition. She looks beyond surface-level aesthetics, paying close attention to the relationship between concept and execution. Originality, styling discipline, silhouette, confidence, composition, and the ability to communicate a strong fashion identity are among the elements that define her perspective.",
      "For Janitra, a memorable runway look is more than something visually attractive. It should possess identity, intention, attitude, and presence. A successful model must be able to carry the concept, understand the character of the garment, and turn the runway into a space for visual expression.",
      "Her presence on the judging panel represents the uncompromising side of fashion — where creativity is expected to have purpose, confidence must support the concept, and every visual decision should contribute to the overall statement."
    ]
  },
  {
    nama: "Yupi",
    jabatan: "Top Model IMVU · 3D Blender Digital Art Specialist",
    foto: "yupi.jpg",
    bio: [
      "Yupi is a distinguished Top Model and 3D Blender Artist within the IMVU community, combining her experience in modelling with a strong understanding of digital art and 3D design.",
      "Her modelling background gives her a refined understanding of posing, silhouette, styling, composition, presence, and visual storytelling, while her expertise in Blender allows her to appreciate the technical aspects behind visual creation—including form, materials, details, lighting, and overall aesthetic execution.",
      "As a Snapdrunk Runway 2026 judge, Yupi brings a multidimensional perspective that bridges fashion modelling and digital artistry. She evaluates not only the model and outfit but also how effectively a contestant becomes part of a complete and compelling visual composition."
    ]
  },
  {
    nama: "Jawir",
    jabatan: "Style Enthusiast · IMVU Fashion Critic",
    foto: "jawir.jpg",
    bio: [
      "Jawir is a dedicated Style Enthusiast within the IMVU fashion community with a strong appreciation for evolving trends, aesthetics, and visual identity in virtual fashion. With a keen eye for detail, Jawir understands how styling can shape character, communicate a concept, and create a memorable visual impression.",
      "As a judge of Snapdrunk Runway 2026, Jawir brings a perspective centered around styling originality, visual coherence, and personal expression. Her evaluation goes beyond the beauty of an outfit, focusing on how effectively a contestant transforms a theme into a distinctive and recognizable fashion statement."
    ]
  },
  {
    nama: "Dhapuk",
    jabatan: "IMVU Furniture Designer · Virtual Interior Design",
    foto: "dhapuk.jpg",
    bio: [
      "Dhapuk is an IMVU Furniture Developer with an established presence in the field of virtual furniture design and creative development. His work centers around creating furniture and visual elements for virtual environments, giving him a strong understanding of form, proportion, materials, composition, detailing, and visual aesthetics.",
      "His background in furniture design provides a distinctive perspective on fashion. Dhapuk understands how structure, shape, materials, color, and intricate details can transform a design into a visually compelling piece with its own identity.",
      "As a judge of Snapdrunk Runway 2026, Dhapuk brings a creative designer's perspective, looking beyond the outfit itself to evaluate how the model, styling, environment, and visual elements work together to create a cohesive atmosphere and artistic experience."
    ]
  },
  {
    nama: "Soez",
    jabatan: "IMVU Modelling Agency · Talent Development",
    foto: "soez.jpg",
    bio: [
      "Soez is an experienced figure within the world of IMVU Modelling Agencies and Talent Development with a strong understanding of how virtual modelling talent is discovered, developed and guided within the industry.",
      "With a professional perspective on model development, professionalism, presentation, and runway performance, Soez recognizes that being a successful model requires far more than appearance. It requires confidence, adaptability, concept awareness, consistency, and the ability to bring a creative vision to life.",
      "At Snapdrunk Runway 2026, Soez serves as an industry-oriented judge evaluating each contestant's potential, professionalism, runway presence, and ability to grow into a competitive figure within the IMVU fashion industry."
    ]
  }
];

/* ---------- 3. MAGAZINE: BERITA ----------
   Berita pertama = cover story. */
const NEWS = [
  {
    label: "Cover story",
    judul: "NyxSkyGray takes the Biophilic x Brutalism final",
    isi: "NyxSkyGray finished first with 3.041, ahead of Nataco on 2.939 and Fzcka on 2.348. Thirty names made the final round result.",
    foto: "cover.jpg"
  },
  {
    label: "Results",
    judul: "Tyna666 lands just outside the top three",
    isi: "Fourth place and a winner spot with 2.204. Only 0.144 separated Tyna666 from Fzcka in third."
  },
  {
    label: "Photo finish",
    judul: "Sowraa misses the top five by 0.006",
    isi: "Sowraa scored 2.155 against Nexneo’s 2.161. It was the closest call at the winner line, and enough for sixth."
  },
  {
    label: "The judges",
    judul: "Three ways to read a runway",
    isi: "Distressing looks for concept and meaning, Erqy for organic harmony, and Janitra for brutalist structure. Together they ask the same thing: let every choice say something.",
    juri: ["Distressing", "Erqy", "Janitra"]
  }
];

/* ---------- 4. MAGAZINE: CAROUSEL ----------
   "nama" harus sama dengan nama di tabel. */
const CAROUSEL = [
  {
    nama: "Nataco",
    foto: "nataco.jpg",
    judul: "Concrete calm",
    isi: "A textured knit and black leather on a raw block, with a carpet of vines breaking up the grey. The look carried Nataco to second place."
  },
  {
    nama: "Baepsaee",
    foto: "baepsaee.jpg",
    judul: "Red thorns among the ruins",
    isi: "A sharp, pointed bodice and a long red column, set against chains, concrete and roses. Baepsaee closed inside the top ten."
  },
  {
    nama: "Kaliza",
    foto: "kaliza.jpg",
    judul: "Branches, butterflies and zebra lines",
    isi: "A flowering headpiece meets a dark mini dress and a striped sash, against cracked walls and hanging leaves."
  },
  {
    nama: "TinaKurosakii",
    foto: "tinakurosakii.jpg",
    judul: "The garden in a glass box",
    isi: "A gold corset and draped skirt on a suspended swing, surrounded by ivy, blossoms and concrete blocks."
  },
  {
    nama: "Baguette",
    foto: "baguette.jpg",
    judul: "Deep green on the cliff edge",
    isi: "One dramatic sleeve and a gathered skirt, posed between an ivy wall, raw rock and dark water."
  },
  {
    nama: "CHUPPA",
    foto: "chuppa.jpg",
    judul: "A bloom in motion",
    isi: "Layered petals, sweeping curls and tall tan boots, framed by bamboo and parasols."
  }
];
