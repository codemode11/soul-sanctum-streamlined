export type DoctorTradition = 'West' | 'East';

export type DoctorEra =
  | 'Patristic (2nd–8th c.)'
  | 'Medieval & Scholastic (10th–14th c.)'
  | 'Reformation & Baroque (16th–18th c.)'
  | 'Modern (19th–20th c.)';

export interface DoctorOfTheChurch {
  id: string;
  orderNumber: number;
  name: string;
  honorificTitle: string;
  ecclesialState: string;
  tradition: DoctorTradition;
  isWoman?: boolean;
  isPope?: boolean;
  era: DoctorEra;
  birthYearSort: number;
  lifespan: string;
  feastDay: string;
  origin: string;
  proclaimedYear: number;
  proclaimedDate: string;
  proclaimingPope: string;
  papalDocument: string;
  biography: string[];
  whyChosen: string;
  contributions: string[];
  majorWorks: string[];
  notableQuote: {
    text: string;
    source: string;
  };
  patronage: string[];
}

export interface DoctorCriterion {
  number: string;
  latinTerm: string;
  englishTitle: string;
  explanation: string;
}

export const DOCTOR_CANONICAL_CRITERIA: DoctorCriterion[] = [
  {
    number: 'I',
    latinTerm: 'Eminens Doctrina',
    englishTitle: 'Eminent & Enduring Learning',
    explanation:
      'The saint must have produced a body of theological, spiritual, biblical, or pastoral teaching of extraordinary depth, orthodoxy, and universal usefulness to the entire Church across the centuries—not merely for one local region or passing controversy.',
  },
  {
    number: 'II',
    latinTerm: 'Insignis Vitae Sanctitas',
    englishTitle: 'Heroic Sanctity of Life',
    explanation:
      'The candidate must already be a canonized Saint of the Catholic Church (or canonized simultaneously with the proclamation, as with St. Peter Canisius and St. Albert the Great). True Catholic wisdom unites intellect with holiness.',
  },
  {
    number: 'III',
    latinTerm: 'Ecclesiae Declaratio',
    englishTitle: 'Formal Declaration by the Supreme Pontiff',
    explanation:
      'Only the Pope (or an Ecumenical Council in union with the Pope) can confer the title Doctor Ecclesiae Universalis, following rigorous examination by both the Dicastery for the Causes of Saints and the Dicastery for the Doctrine of the Faith.',
  },
];

export const DOCTOR_HISTORY_MILESTONES = [
  {
    year: '1298',
    title: 'Pope Boniface VIII Formalizes the Four Great Latin Doctors',
    detail:
      'In the Liber Sextus of Decretals, Pope Boniface VIII raised the feasts of Sts. Ambrose, Augustine, Jerome, and Gregory the Great to double feasts throughout the Latin Church, establishing the formal liturgical honor of the Doctors of the Church.',
  },
  {
    year: '1567–1568',
    title: 'Pope St. Pius V Adds St. Thomas Aquinas & the Four Eastern Doctors',
    detail:
      'Following the Council of Trent, Pope St. Pius V proclaimed St. Thomas Aquinas the fifth Latin Doctor (1567) and confirmed the Four Great Eastern Doctors—Sts. Athanasius, Basil the Great, Gregory of Nazianzus, and John Chrysostom—in the reformed Roman Breviary (1568).',
  },
  {
    year: '1740–1758',
    title: 'Pope Benedict XIV Defines the Three Canonical Criteria',
    detail:
      'In his monumental treatise De Servorum Dei Beatificatione, Cardinal Prospero Lambertini (later Pope Benedict XIV) codified the three enduring criteria still used today: eminent doctrine, heroic sanctity, and papal proclamation.',
  },
  {
    year: '1970',
    title: 'Pope St. Paul VI Proclaims the First Women Doctors',
    detail:
      'Within a single week in autumn 1970, Pope St. Paul VI named St. Teresa of Ávila (Sept 27) and St. Catherine of Siena (Oct 4) Doctors of the Church—later joined by St. Thérèse of Lisieux (1997) and St. Hildegard of Bingen (2012).',
  },
  {
    year: '2015–2025',
    title: 'Ecumenical Unity & Catholic Education in the Third Millennium',
    detail:
      'Pope Francis proclaimed St. Gregory of Narek (2015) and St. Irenaeus of Lyons as Doctor of Unity (2022), and on All Saints’ Day, November 1, 2025, Pope Leo XIV proclaimed St. John Henry Newman the 38th Doctor of the Church and Co-Patron of Catholic Education.',
  },
];

export const DOCTORS_OF_THE_CHURCH: DoctorOfTheChurch[] = [
  {
    id: 'gregory-the-great',
    orderNumber: 1,
    name: 'Pope St. Gregory the Great',
    honorificTitle: 'Doctor of Christian Worship & Pastoral Care (Consul of God)',
    ecclesialState: 'Pope, Benedictine Monk & Church Father',
    tradition: 'West',
    isPope: true,
    era: 'Patristic (2nd–8th c.)',
    birthYearSort: 540,
    lifespan: 'c. 540 – 604',
    feastDay: 'September 3',
    origin: 'Rome, Italy',
    proclaimedYear: 1298,
    proclaimedDate: '1298 (Confirmed 1568)',
    proclaimingPope: 'Pope Boniface VIII',
    papalDocument: 'Liber Sextus Decretalium (1298); confirmed in the Roman Breviary by Pope St. Pius V (1568)',
    biography: [
      'Born into a noble Roman senatorial family, Gregory served as Prefect of Rome before renouncing secular office to turn his family palace on the Caelian Hill into the Benedictine Abbey of St. Andrew. Elected Pope in 590 during plague, famine, and Lombard invasions, he styled himself Servus Servorum Dei—"Servant of the Servants of God"—a title Popes still bear.',
      'As Supreme Pontiff, he defended Rome, ransomed captives, organized relief for the poor, sent St. Augustine of Canterbury to evangelize Anglo-Saxon England, and shaped medieval Western liturgy, chant, and monastic life.'
    ],
    whyChosen:
      'Named one of the original Four Great Latin Doctors for his unmatched synthesis of contemplative monasticism and active pastoral leadership. His Pastoral Rule became the foundational handbook for bishops throughout Christendom for a thousand years.',
    contributions: [
      'Authored the Liber Regulae Pastoralis (Pastoral Rule), the classic Catholic guide for bishops and shepherds of souls.',
      'Sent the Gregorian Mission (597) that brought the Gospel to Anglo-Saxon England.',
      'Consolidated Western liturgical traditions and sacred chant (Gregorian Chant) and popularized Benedictine monasticism through his Dialogues.',
      'Wrote the Moralia in Job, a monumental 35-book ascetical and biblical commentary.'
    ],
    majorWorks: [
      'Liber Regulae Pastoralis (Pastoral Rule)',
      'Moralia in Job',
      'Dialogues (including the Life of St. Benedict)',
      'Homilies on the Gospels & Ezekiel'
    ],
    notableQuote: {
      text: 'The proof of love is in the works. Where love exists, it works great things. But when it ceases to act, it ceases to exist.',
      source: 'Homilies on the Gospels, Homily 30'
    },
    patronage: ['Musicians & Singers', 'Teachers & Students', 'Popes', 'England']
  },
  {
    id: 'ambrose-of-milan',
    orderNumber: 2,
    name: 'St. Ambrose of Milan',
    honorificTitle: 'Doctor of the Incarnation & Honey-Tongued Shepherd',
    ecclesialState: 'Archbishop of Milan & Church Father',
    tradition: 'West',
    era: 'Patristic (2nd–8th c.)',
    birthYearSort: 339,
    lifespan: 'c. 339 – 397',
    feastDay: 'December 7',
    origin: 'Trier (Roman Gaul) / Milan, Italy',
    proclaimedYear: 1298,
    proclaimedDate: '1298 (Confirmed 1568)',
    proclaimingPope: 'Pope Boniface VIII',
    papalDocument: 'Liber Sextus Decretalium (1298); confirmed by Pope St. Pius V (1568)',
    biography: [
      'While serving as imperial governor of Aemilia and Liguria in northern Italy, Ambrose intervened to keep peace during a bitter dispute between Catholics and Arians over the election of the Bishop of Milan. Though still an unbaptized catechumen, he was acclaimed bishop by the crowd—reportedly led by a child crying "Ambrose for bishop!"—and within eight days was baptized, ordained, and consecrated in 374.',
      'Ambrose immediately gave his wealth to the poor, immersed himself in Scripture and Greek patristics, defended the Nicene Faith against imperial Arian pressure, and famously mentored and baptized St. Augustine of Hippo at the Easter Vigil of 387.'
    ],
    whyChosen:
      'Venerated as one of the Four Great Latin Doctors for his courageous defense of the independence of the Church from imperial interference, his luminous exposition of the Sacraments, and his decisive role in overcoming Arianism in the West.',
    contributions: [
      'Established the principle that "the Emperor is within the Church, not above the Church," calling Emperor Theodosius I to public penance after the Massacre of Thessalonica.',
      'Introduced congregational antiphonal hymnody to the Western Church, composing timeless liturgical hymns still sung in the Divine Office.',
      'Authored foundational sacramental catecheses (De Mysteriis and De Sacramentis) affirming Christ’s Real Presence in the Eucharist.',
      'Guided St. Augustine out of Manichaeism and skepticism into the Catholic Church.'
    ],
    majorWorks: [
      'De Fide (On the Faith)',
      'De Mysteriis & De Sacramentis',
      'De Officiis Ministrorum (On the Duties of the Clergy)',
      'Exameron & Liturgical Hymns (Aeterne Rerum Conditor)'
    ],
    notableQuote: {
      text: 'Where Peter is, there is the Church; and where the Church is, there is no death, but life eternal.',
      source: 'Commentary on Psalm 40:30'
    },
    patronage: ['Beekeepers & Candle Makers', 'Milan', 'Bishops', 'Students']
  },
  {
    id: 'augustine-of-hippo',
    orderNumber: 3,
    name: 'St. Augustine of Hippo',
    honorificTitle: 'Doctor Gratiae (Doctor of Grace)',
    ecclesialState: 'Bishop of Hippo & Church Father',
    tradition: 'West',
    era: 'Patristic (2nd–8th c.)',
    birthYearSort: 354,
    lifespan: '354 – 430',
    feastDay: 'August 28',
    origin: 'Thagaste, Roman North Africa (Algeria)',
    proclaimedYear: 1298,
    proclaimedDate: '1298 (Confirmed 1568)',
    proclaimingPope: 'Pope Boniface VIII',
    papalDocument: 'Liber Sextus Decretalium (1298); confirmed by Pope St. Pius V (1568)',
    biography: [
      'Born in North Africa to a pagan father and the saintly St. Monica, Augustine spent his youth chasing rhetoric, sensual pleasure, and Manichaean philosophy before arriving in Milan. Moved by St. Monica’s tears, St. Ambrose’s preaching, and the voice in a Milan garden urging "Tolle, lege" (Take up and read), he was baptized in 387.',
      'Returning to Africa, he was ordained priest and became Bishop of Hippo in 395. Over thirty-five tireless years of preaching, writing, and debate, he defended Catholic orthodoxy against Manichaeism, Donatism, and Pelagianism, dying as Vandals besieged his city in 430.'
    ],
    whyChosen:
      'Universally honored as the preeminent Western Church Father and Doctor of Grace. His theological vision of divine grace, the Trinity, sacramental validity, and the theology of history shaped the entire subsequent architecture of Western Catholic thought.',
    contributions: [
      'Defended the absolute necessity of divine grace against Pelagianism, earning the title Doctor Gratiae.',
      'Refuted Donatism by clarifying that the Sacraments work by Christ’s power (ex opere operato), regardless of the minister’s personal sinfulness.',
      'Authored The City of God, establishing the Christian theology of history after the sack of Rome (410).',
      'Wrote the Confessions—the fountainhead of Christian spiritual autobiography—and the Rule of St. Augustine guiding dozens of religious orders.'
    ],
    majorWorks: [
      'Confessions (Confessiones)',
      'The City of God (De Civitate Dei)',
      'On the Trinity (De Trinitate)',
      'On Christian Doctrine & Tractates on the Gospel of John'
    ],
    notableQuote: {
      text: 'You have made us for yourself, O Lord, and our heart is restless until it rests in you.',
      source: 'Confessions, Book I, Chapter 1'
    },
    patronage: ['Theologians', 'Brewers', 'Printers', 'Sore Eyes', 'Augustinians']
  },
  {
    id: 'jerome',
    orderNumber: 4,
    name: 'St. Jerome',
    honorificTitle: 'Doctor Maximus in Explanandis Scripturis (Greatest Doctor of Scripture)',
    ecclesialState: 'Priest, Hermit & Biblical Scholar',
    tradition: 'West',
    era: 'Patristic (2nd–8th c.)',
    birthYearSort: 347,
    lifespan: 'c. 347 – 420',
    feastDay: 'September 30',
    origin: 'Stridon, Dalmatia / Bethlehem',
    proclaimedYear: 1298,
    proclaimedDate: '1298 (Confirmed 1568)',
    proclaimingPope: 'Pope Boniface VIII',
    papalDocument: 'Liber Sextus Decretalium (1298); confirmed by Pope St. Pius V (1568)',
    biography: [
      'Eusebius Sophronius Hieronymus studied Latin and Greek classics in Rome before embracing radical asceticism in the Syrian desert, where he mastered Hebrew. Returning to Rome, he served as secretary and theological adviser to Pope St. Damasus I, who commissioned him to produce an authoritative Latin revision of the Scriptures.',
      'Following Damasus’s death, Jerome settled in a monastic cave beside the Basilica of the Nativity in Bethlehem alongside St. Paula and St. Eustochium, dedicating the last thirty-four years of his life to translating the Old and New Testaments and composing exhaustive biblical commentaries.'
    ],
    whyChosen:
      'Recognized among the original Four Great Latin Doctors for his monumental Latin Vulgate translation of the Bible—the authoritative Scriptural text of the Western Church for over fifteen centuries—and his passionate defense of the Perpetual Virginity of Mary and veneration of relics.',
    contributions: [
      'Translated the Scriptures directly from Hebrew and Greek into the Latin Vulgate, uniting Western Christendom around one biblical language.',
      'Authored commentaries on nearly every book of the Old and New Testaments.',
      'Defended the Perpetual Virginity of Mary (Against Helvidius) and the veneration of saints and relics (Against Vigilantius).',
      'Compiled De Viris Illustribus (On Illustrious Men), the first Christian patristic literary history.'
    ],
    majorWorks: [
      'The Latin Vulgate Bible (Biblia Sacra Vulgata)',
      'Commentaries on the Prophets and Gospels',
      'Against Helvidius & Against Jovinianus',
      'De Viris Illustribus (On Illustrious Men)'
    ],
    notableQuote: {
      text: 'Ignorance of Scripture is ignorance of Christ.',
      source: 'Commentary on Isaiah, Prologue'
    },
    patronage: ['Biblical Scholars', 'Translators', 'Librarians', 'Archaeologists']
  },
  {
    id: 'thomas-aquinas',
    orderNumber: 5,
    name: 'St. Thomas Aquinas',
    honorificTitle: 'Doctor Angelicus & Doctor Communis (The Angelic & Universal Doctor)',
    ecclesialState: 'Dominican Friar, Priest & Theologian',
    tradition: 'West',
    era: 'Medieval & Scholastic (10th–14th c.)',
    birthYearSort: 1225,
    lifespan: '1225 – 1274',
    feastDay: 'January 28',
    origin: 'Roccasecca, Kingdom of Sicily (Italy)',
    proclaimedYear: 1567,
    proclaimedDate: 'April 11, 1567',
    proclaimingPope: 'Pope St. Pius V',
    papalDocument: 'Bull Mirabilis Deus (1567); Patron of Catholic Schools by Pope Leo XIII (Aeterni Patris, 1879)',
    biography: [
      'Son of Count Landulf of Aquino, Thomas resisted his family’s year-long house arrest to join the newly founded Order of Preachers (Dominicans). Studying under St. Albert the Great in Paris and Cologne—where fellow students nicknamed the quiet giant the "Dumb Ox"—he rose to become the greatest master of theology at the University of Paris and papal theologian in Italy.',
      'Deeply contemplative before the Blessed Sacrament, he experienced a mystical vision during Mass in Naples on December 6, 1273, after which he stopped writing, saying all he had written seemed like straw compared to what God had revealed. He died on March 7, 1274 at Fossanova Abbey while journeying to the Second Council of Lyons.'
    ],
    whyChosen:
      'Proclaimed by Pope St. Pius V right after the Council of Trent—where the Summa Theologiae had been placed on the altar beside Sacred Scripture—because he achieved the supreme harmony between Catholic faith and human reason.',
    contributions: [
      'Authored the Summa Theologiae, the most comprehensive and lucid synthesis of Catholic theology ever written.',
      'Harmonized Aristotelian philosophy with Christian revelation, demonstrating that faith and reason can never contradict one another.',
      'Composed the Office and Hymns of the Feast of Corpus Christi (Pange Lingua, Tantum Ergo, O Salutaris Hostia, Adoro Te Devote) at the request of Pope Urban IV.',
      'Formulated the Five Ways (Quinque Viae) demonstrating the existence of God by natural reason.'
    ],
    majorWorks: [
      'Summa Theologiae',
      'Summa contra Gentiles',
      'Catena Aurea (Golden Chain of Patristic Gospel Commentaries)',
      'Office & Hymns for the Solemnity of Corpus Christi'
    ],
    notableQuote: {
      text: 'To one who has faith, no explanation is necessary. To one without faith, no explanation is possible.',
      source: 'Traditional attribution reflecting Summa Theologiae II-II, q. 2'
    },
    patronage: ['Catholic Schools & Universities', 'Students', 'Theologians', 'Booksellers', 'Chastity']
  },
  {
    id: 'john-chrysostom',
    orderNumber: 6,
    name: 'St. John Chrysostom',
    honorificTitle: 'Doctor of the Eucharist & "Golden-Mouthed" Preacher',
    ecclesialState: 'Archbishop of Constantinople & Eastern Father',
    tradition: 'East',
    era: 'Patristic (2nd–8th c.)',
    birthYearSort: 347,
    lifespan: 'c. 347 – 407',
    feastDay: 'September 13',
    origin: 'Antioch, Syria',
    proclaimedYear: 1568,
    proclaimedDate: '1568 (Roman Breviary)',
    proclaimingPope: 'Pope St. Pius V',
    papalDocument: 'Reformed Roman Breviary (Quod a Nobis, 1568) recognizing the Four Great Eastern Doctors',
    biography: [
      'Trained in rhetoric under the pagan master Libanius in Antioch, John chose monastic solitude in the Syrian mountains until austere fasting damaged his health. Ordained a priest in Antioch, his dazzling biblical homilies earned him the title Chrysostomos ("Golden-Mouthed").',
      'Summoned against his will to become Archbishop of Constantinople in 398, he reformed clergy extravagance, built hospitals for the poor, and fearlessly denounced injustice at the imperial court of Empress Eudoxia. Twice exiled for his fidelity, he died from exhaustion on a forced march in Pontus, whispering, "Glory be to God for all things."'
    ],
    whyChosen:
      'Honored alongside Sts. Athanasius, Basil, and Gregory of Nazianzus as one of the Four Great Eastern Doctors for his unsurpassed biblical exegesis, fearless moral preaching on charity toward the poor, and profound Eucharistic devotion.',
    contributions: [
      'Gave his name to the Divine Liturgy of St. John Chrysostom, the primary Eucharistic liturgy of the Byzantine Catholic and Eastern Orthodox Churches.',
      'Preached over 600 surviving verse-by-verse homilies on St. Matthew, St. John, Acts, and all fourteen Epistles of St. Paul.',
      'Wrote On the Priesthood (De Sacerdotio), the classic patristic treatise on the sublimity and responsibility of Holy Orders.',
      'Championed care for the poor as seeing the "altar of Christ" in the suffering neighbor.'
    ],
    majorWorks: [
      'Divine Liturgy of St. John Chrysostom',
      'On the Priesthood (De Sacerdotio)',
      'Homilies on St. Matthew & the Epistles of St. Paul',
      'Homilies on the Statues'
    ],
    notableQuote: {
      text: 'If you cannot find Christ in the beggar at the church door, you will not find Him in the chalice.',
      source: 'Homilies on the Gospel of St. Matthew, Homily 50'
    },
    patronage: ['Preachers', 'Orators', 'Constantinople', 'Epilepsy Sufferers']
  },
  {
    id: 'basil-the-great',
    orderNumber: 7,
    name: 'St. Basil the Great',
    honorificTitle: 'Father of Eastern Monasticism & Champion of the Holy Spirit',
    ecclesialState: 'Archbishop of Caesarea & Cappadocian Father',
    tradition: 'East',
    era: 'Patristic (2nd–8th c.)',
    birthYearSort: 329,
    lifespan: 'c. 329 – 379',
    feastDay: 'January 2',
    origin: 'Caesarea in Cappadocia (Turkey)',
    proclaimedYear: 1568,
    proclaimedDate: '1568 (Roman Breviary)',
    proclaimingPope: 'Pope St. Pius V',
    papalDocument: 'Reformed Roman Breviary (Quod a Nobis, 1568) recognizing the Four Great Eastern Doctors',
    biography: [
      'Born into a remarkable family of saints—including his grandmother St. Macrina the Elder, sister St. Macrina the Younger, and brother St. Gregory of Nyssa—Basil studied in Constantinople and Athens alongside St. Gregory of Nazianzus. Renouncing a brilliant rhetorical career, he visited the monks of Egypt and Syria before founding monastic communities in Pontus.',
      'Elected Bishop of Caesarea in 370, he stood firm against the Arian Emperor Valens, built the "Basiliad"—a vast charitable city containing a hospital, hospice, and leprosarium—and articulated the precise Trinitarian language that secured the Council of Constantinople (381).'
    ],
    whyChosen:
      'Named one of the Four Great Eastern Doctors for establishing orthodox Trinitarian terminology (one ousia, three hypostases), defending the full divinity of the Holy Spirit, and founding cenobitic Eastern monasticism.',
    contributions: [
      'Distinguished ousia (divine essence) from hypostasis (divine person), resolving decades of Trinitarian confusion after Nicaea.',
      'Authored On the Holy Spirit (De Spiritu Sancto), defending the full divinity of the Third Person of the Trinity and the authority of unwritten Apostolic Tradition.',
      'Composed the Longer and Shorter Monastic Rules that govern Eastern monasticism to this day and deeply influenced St. Benedict.',
      'Pioneered the first large-scale Christian hospital complex (the Basiliad) and authored the Divine Liturgy of St. Basil.'
    ],
    majorWorks: [
      'On the Holy Spirit (De Spiritu Sancto)',
      'Hexaemeron (Nine Homilies on Creation)',
      'The Long and Short Monastic Rules (Asceticon)',
      'Address to Young Men on Classical Literature'
    ],
    notableQuote: {
      text: 'The bread in your cupboard belongs to the hungry; the coat unused in your closet belongs to the one who needs it.',
      source: 'Homily 6 (Against the Rich)'
    },
    patronage: ['Hospital Administrators', 'Reformers', 'Eastern Monastics', 'Cappadocia']
  },
  {
    id: 'gregory-of-nazianzus',
    orderNumber: 8,
    name: 'St. Gregory of Nazianzus',
    honorificTitle: 'The Theologian (Doctor of the Most Holy Trinity)',
    ecclesialState: 'Archbishop of Constantinople & Cappadocian Father',
    tradition: 'East',
    era: 'Patristic (2nd–8th c.)',
    birthYearSort: 329,
    lifespan: 'c. 329 – 390',
    feastDay: 'January 2',
    origin: 'Arianzus, Cappadocia (Turkey)',
    proclaimedYear: 1568,
    proclaimedDate: '1568 (Roman Breviary)',
    proclaimingPope: 'Pope St. Pius V',
    papalDocument: 'Reformed Roman Breviary (Quod a Nobis, 1568) recognizing the Four Great Eastern Doctors',
    biography: [
      'Lifelong friend of St. Basil the Great, Gregory longed for a quiet life of contemplation and poetry, yet answered the Church’s urgent plea at the height of the Arian crisis. In 379, when nearly every church in Constantinople was in Arian hands, Gregory arrived to preach in a small house chapel named Anastasia ("Resurrection").',
      'There he delivered his immortal Five Theological Orations, restoring Nicene orthodoxy to the imperial capital. He briefly presided over the First Council of Constantinople (381) before resigning his see to preserve Church peace and returning to Cappadocia to write poetry and theology.'
    ],
    whyChosen:
      'One of only three figures in Christian history given the singular title "The Theologian" (with St. John the Evangelist and St. Symeon). Recognized by Pope St. Pius V among the Four Great Eastern Doctors for his crystalline defense of the Trinity and the full humanity of Christ.',
    contributions: [
      'Delivered the Five Theological Orations, the gold standard of orthodox Trinitarian theology for both East and West.',
      'Refuted Apollinarianism with the immortal axiom: "What has not been assumed has not been healed; but that which is united to His Godhead is also saved."',
      'Defended the title Theotokos (Mother of God) for the Blessed Virgin Mary decades before the Council of Ephesus.',
      'Composed thousands of lines of theological poetry and 45 masterful orations.'
    ],
    majorWorks: [
      'Five Theological Orations (Orations 27–31)',
      'Oration 2 (In Defense of His Flight — on the Priesthood)',
      'Epistle 101 to Cledonius (Christology)',
      'Autobiographical Poem (De Vita Sua)'
    ],
    notableQuote: {
      text: 'No sooner do I conceive of the One than I am illumined by the splendor of the Three; no sooner do I distinguish Them than I am carried back to the One.',
      source: 'Oration 40 (On Holy Baptism), 41'
    },
    patronage: ['Poets', 'Theologians', 'Harvests']
  },
  {
    id: 'athanasius-of-alexandria',
    orderNumber: 9,
    name: 'St. Athanasius of Alexandria',
    honorificTitle: 'Pillar of the Church & Father of Orthodoxy',
    ecclesialState: 'Patriarch of Alexandria & Church Father',
    tradition: 'East',
    era: 'Patristic (2nd–8th c.)',
    birthYearSort: 296,
    lifespan: 'c. 296 – 373',
    feastDay: 'May 2',
    origin: 'Alexandria, Egypt',
    proclaimedYear: 1568,
    proclaimedDate: '1568 (Roman Breviary)',
    proclaimingPope: 'Pope St. Pius V',
    papalDocument: 'Reformed Roman Breviary (Quod a Nobis, 1568) recognizing the Four Great Eastern Doctors',
    biography: [
      'As a young deacon and secretary to Bishop Alexander of Alexandria, Athanasius attended the First Council of Nicaea (325) and became the fiercest defender of the dogma that Jesus Christ is homoousios ("consubstantial") with God the Father. Succeeding as Patriarch of Alexandria in 328, he endured five separate exiles totaling seventeen years under Arian emperors.',
      'Whether hiding among Egyptian desert monks or appealing to Pope Julius I in Rome, Athanasius stood unyielding—giving rise to the proverb Athanasius contra mundum ("Athanasius against the world")—until Nicene orthodoxy triumphed.'
    ],
    whyChosen:
      'Proclaimed among the Four Great Eastern Doctors because, humanly speaking, his heroic constancy saved the Church from Arianism and safeguarded the full divinity of Jesus Christ.',
    contributions: [
      'Defended the Nicene Creed and Christ’s consubstantiality with the Father against imperial Arianism.',
      'Authored On the Incarnation, articulating the patristic theology of redemption and divinization (theosis).',
      'In his 39th Festal Letter (367 AD), listed the exact 27 books of the New Testament canon used by the Catholic Church today.',
      'Wrote the Life of St. Anthony of Egypt, sparking the spread of monasticism across the Western Roman Empire.'
    ],
    majorWorks: [
      'On the Incarnation (De Incarnatione)',
      'Orations Against the Arians',
      'Life of St. Anthony of Egypt (Vita Antonii)',
      '39th Festal Letter (367 AD — New Testament Canon)'
    ],
    notableQuote: {
      text: 'The Son of God became man so that we might become God.',
      source: 'On the Incarnation, Chapter 54'
    },
    patronage: ['Theologians', 'Defenders of Orthodoxy', 'Alexandria']
  },
  {
    id: 'bonaventure',
    orderNumber: 10,
    name: 'St. Bonaventure',
    honorificTitle: 'Doctor Seraphicus (The Seraphic Doctor)',
    ecclesialState: 'Franciscan Minister General, Cardinal & Bishop',
    tradition: 'West',
    era: 'Medieval & Scholastic (10th–14th c.)',
    birthYearSort: 1221,
    lifespan: '1221 – 1274',
    feastDay: 'July 15',
    origin: 'Bagnoregio, Italy',
    proclaimedYear: 1588,
    proclaimedDate: 'March 14, 1588',
    proclaimingPope: 'Pope Sixtus V',
    papalDocument: 'Bull Triumphantis Hierusalem (March 14, 1588)',
    biography: [
      'Born Giovanni di Fidanza in Tuscany and healed as a child through the intercession of St. Francis of Assisi, Bonaventure entered the Franciscan Order and studied in Paris alongside St. Thomas Aquinas. Both friends received their doctorates at the University of Paris on the same day.',
      'Elected Minister General of the Franciscans at thirty-five, he unified the growing order, wrote the official biography of St. Francis, and was created Cardinal-Bishop of Albano by Pope Gregory X. While helping negotiate East–West reunion at the Second Council of Lyons, he died in 1274.'
    ],
    whyChosen:
      'Proclaimed the Seraphic Doctor by the Franciscan Pope Sixtus V as the great complement to St. Thomas Aquinas: whereas Aquinas excelled in scholastic clarity, Bonaventure united lofty intellect with fiery Franciscan charity and mystical contemplation.',
    contributions: [
      'Synthesized Augustinian and Franciscan theology into a Christ-centered vision where all creation reflects the Trinity.',
      'Wrote The Journey of the Mind to God (Itinerarium Mentis in Deum), one of the supreme classics of Christian mysticism.',
      'Stabilized the Franciscan Order as its "Second Founder" through wise constitutions and the Legenda Maior of St. Francis.',
      'Played a decisive theological role in the reunion decree at the Second Council of Lyons (1274).'
    ],
    majorWorks: [
      'Itinerarium Mentis in Deum (The Journey of the Mind to God)',
      'Breviloquium',
      'The Tree of Life (Lignum Vitae)',
      'Legenda Maior (Life of St. Francis)'
    ],
    notableQuote: {
      text: 'If you ask how these things come to pass, ask grace, not instruction; desire, not understanding; the groaning of prayer, not diligent reading.',
      source: 'Itinerarium Mentis in Deum, Chapter 7'
    },
    patronage: ['Franciscan Theologians', 'Bagnoregio', 'Porters']
  },
  {
    id: 'anselm-of-canterbury',
    orderNumber: 11,
    name: 'St. Anselm of Canterbury',
    honorificTitle: 'Doctor Magnificus (Father of Scholasticism)',
    ecclesialState: 'Benedictine Abbot & Archbishop of Canterbury',
    tradition: 'West',
    era: 'Medieval & Scholastic (10th–14th c.)',
    birthYearSort: 1033,
    lifespan: '1033 – 1109',
    feastDay: 'April 21',
    origin: 'Aosta, Piedmont (Italy) / Bec, Normandy / Canterbury',
    proclaimedYear: 1720,
    proclaimedDate: 'February 3, 1720',
    proclaimingPope: 'Pope Clement XI',
    papalDocument: 'Decree of Pope Clement XI (February 3, 1720)',
    biography: [
      'Born in Aosta in the Italian Alps, Anselm became a Benedictine monk and later Abbot of the famous Abbey of Bec in Normandy, where his gentle pedagogy and profound theological treatises drew scholars from across Europe.',
      'Reluctantly appointed Archbishop of Canterbury in 1093, he spent much of his episcopate defending the Church’s liberty against English kings William Rufus and Henry I during the Investiture Controversy, enduring two exiles before achieving a lasting concordat.'
    ],
    whyChosen:
      'Declared Doctor of the Church by Pope Clement XI as the pioneer of Scholastic theology—giving the Church the enduring motto fides quaerens intellectum ("faith seeking understanding") and clarifying the theology of the Redemption.',
    contributions: [
      'Articulated "Faith seeking understanding" (Fides quaerens intellectum), founding the Scholastic theological method.',
      'Authored Cur Deus Homo ("Why God Became Man"), explaining the fittingness and saving satisfaction of Christ’s Incarnation and Cross.',
      'Formulated the celebrated Ontological Argument for God’s existence in the Proslogion.',
      'Defended the papal primacy and the freedom of episcopal elections in England.'
    ],
    majorWorks: [
      'Proslogion & Monologion',
      'Cur Deus Homo (Why God Became Man)',
      'De Veritate (On Truth)',
      'Prayers and Meditations (including Marian prayers)'
    ],
    notableQuote: {
      text: 'I do not seek to understand in order that I may believe, but I believe in order to understand.',
      source: 'Proslogion, Chapter 1'
    },
    patronage: ['Philosophers', 'Theologians', 'Canterbury']
  },
  {
    id: 'isidore-of-seville',
    orderNumber: 12,
    name: 'St. Isidore of Seville',
    honorificTitle: 'Last of the Western Church Fathers & Schoolmaster of the Middle Ages',
    ecclesialState: 'Archbishop of Seville',
    tradition: 'West',
    era: 'Patristic (2nd–8th c.)',
    birthYearSort: 560,
    lifespan: 'c. 560 – 636',
    feastDay: 'April 4',
    origin: 'Cartagena / Seville, Visigothic Spain',
    proclaimedYear: 1722,
    proclaimedDate: 'April 25, 1722',
    proclaimingPope: 'Pope Innocent XIII',
    papalDocument: 'Decree of Pope Innocent XIII (April 25, 1722)',
    biography: [
      'Raised by his elder brother St. Leander of Seville alongside saintly siblings St. Fulgentius and St. Florentina, Isidore succeeded Leander as Archbishop of Seville around 600. He presided over the Fourth Council of Toledo (633), which mandated cathedral seminaries in every diocese of Spain.',
      'Bridging the collapse of Roman antiquity and the birth of medieval Europe, Isidore labored to convert the Arian Visigoths to Catholic unity and preserved vast treasures of classical, patristic, and scientific knowledge.'
    ],
    whyChosen:
      'Proclaimed Doctor of the Church by Pope Innocent XIII for preserving Christian and classical learning through the Dark Ages, shaping the Mozarabic liturgy, and establishing diocesan seminaries centuries before the Council of Trent.',
    contributions: [
      'Compiled the Etymologiae—a 20-book encyclopedia of human and divine knowledge that served as Europe’s standard reference work for nine centuries.',
      'Presided over the Fourth Council of Toledo (633), decreeing the creation of seminaries and unified liturgical discipline across Spain.',
      'Completed the conversion and integration of the Visigoths into the Catholic Church.',
      'Authored the Sententiae, the first systematic medieval manual of Catholic dogmatic and moral theology.'
    ],
    majorWorks: [
      'Etymologiae (Origins — 20 Books)',
      'Sententiae (Three Books of Christian Doctrine)',
      'De Ecclesiasticis Officiis (On Liturgical Offices)',
      'History of the Goths, Vandals, and Suevi'
    ],
    notableQuote: {
      text: 'Prayer purifies us; reading instructs us. Both are good when both are possible.',
      source: 'Sententiae, Book III, Chapter 8'
    },
    patronage: ['The Internet & Computer Users', 'Programmers', 'Students', 'Seville']
  },
  {
    id: 'peter-chrysologus',
    orderNumber: 13,
    name: 'St. Peter Chrysologus',
    honorificTitle: 'Doctor of Homilies ("Golden-Worded" Bishop)',
    ecclesialState: 'Archbishop of Ravenna',
    tradition: 'West',
    era: 'Patristic (2nd–8th c.)',
    birthYearSort: 380,
    lifespan: 'c. 380 – 450',
    feastDay: 'July 30',
    origin: 'Imola / Ravenna, Italy',
    proclaimedYear: 1729,
    proclaimedDate: 'February 10, 1729',
    proclaimingPope: 'Pope Benedict XIII',
    papalDocument: 'Decree of Pope Benedict XIII (February 10, 1729)',
    biography: [
      'Educated by Bishop Cornelius of Imola, Peter was appointed Archbishop of Ravenna—then the capital of the Western Roman Empire—around 433 by Pope St. Sixtus III. His brief, vivid, crystal-clear sermons earned him the epithet Chrysologus ("Golden-Worded") from Empress Galla Placidia.',
      'When the heretic Eutyches appealed to Peter for support in the Monophysite controversy, Peter firmly refused and directed him to obey the Bishop of Rome, declaring that St. Peter continues to teach the truth of faith in his See.'
    ],
    whyChosen:
      'Named Doctor of the Church by Pope Benedict XIII for his model pastoral preaching—concise, deeply scriptural, and accessible to ordinary laity—and his ringing patristic witness to papal teaching authority.',
    contributions: [
      'Left nearly 180 short, masterful sermons on the Gospel parables, the Apostles’ Creed, the Our Father, and the Incarnation.',
      'Provided one of the clearest fifth-century testimonies to the supreme teaching authority of the Bishop of Rome (Letter to Eutyches, 449).',
      'Encouraged frequent reception of Holy Communion and unified fasting, prayer, and almsgiving as inseparable works of mercy.',
      'Rooted out lingering pagan customs in northern Italy through compassionate catechesis.'
    ],
    majorWorks: [
      'Sermons on the Apostles’ Creed & Lord’s Prayer',
      'Sermons on the Gospel Parables & Incarnation',
      'Epistle 25 to Eutyches (On Roman Primacy)'
    ],
    notableQuote: {
      text: 'Prayer knocks at the door, fasting obtains, mercy receives. Prayer, mercy, and fasting: these three are one, and they give life to each other.',
      source: 'Sermon 43 (On Prayer, Fasting, and Almsgiving)'
    },
    patronage: ['Preachers', 'Imola', 'Ravenna']
  },
  {
    id: 'leo-the-great',
    orderNumber: 14,
    name: 'Pope St. Leo the Great',
    honorificTitle: 'Doctor of the Church’s Unity & Petrine Primacy',
    ecclesialState: 'Pope & Church Father',
    tradition: 'West',
    isPope: true,
    era: 'Patristic (2nd–8th c.)',
    birthYearSort: 400,
    lifespan: 'c. 400 – 461',
    feastDay: 'November 10',
    origin: 'Tuscany / Rome, Italy',
    proclaimedYear: 1754,
    proclaimedDate: 'October 15, 1754',
    proclaimingPope: 'Pope Benedict XIV',
    papalDocument: 'Apostolic Constitution Militantis Ecclesiae (October 15, 1754)',
    biography: [
      'Archdeacon of Rome under Popes Celestine I and Sixtus III, Leo was unanimously elected Pope in 440 while away on a diplomatic peace mission in Gaul. One of only two Popes honored with the title "the Great," he guided the Church through the collapse of the Western Roman Empire.',
      'In 452, Leo famously rode out unarmed to Mantua to confront Attila the Hun, persuading the dreaded conqueror to spare Rome. Simultaneously, his theological Tome to Flavian defined the true faith of Christ at the Council of Chalcedon (451).'
    ],
    whyChosen:
      'Proclaimed Doctor of the Church by Pope Benedict XIV for defining the classic dogma of Christ’s two natures (divine and human) in one Divine Person and articulating the enduring theology of the Petrine office.',
    contributions: [
      'Authored the Tome of Leo (449), read aloud at the Council of Chalcedon (451), where the bishops cried out: "Peter has spoken through Leo!"',
      'Articulated the theology of papal primacy: the Pope acts as the unworthy heir of St. Peter, whose authority endures in the See of Rome.',
      'Composed 96 solemn liturgical sermons (especially for Christmas, Lent, and Easter) that shaped the Roman Missal and Liturgy of the Hours.',
      'Defended Rome against Attila the Hun (452) and negotiated mercy during the Vandal sack (455).'
    ],
    majorWorks: [
      'Tome to Flavian (Epistle 28 — Christology of Chalcedon)',
      '96 Liturgical Sermons (Christmas, Passion & Easter)',
      '143 Papal Letters on Church Discipline & Doctrine'
    ],
    notableQuote: {
      text: 'Christian, recognize your dignity! Since you have been made a partner in the divine nature, do not return to your former base condition by sinning.',
      source: 'Sermon 21 (First Sermon on the Nativity of the Lord)'
    },
    patronage: ['Popes', 'Singers & Musicians', 'Confessors']
  },
  {
    id: 'peter-damian',
    orderNumber: 15,
    name: 'St. Peter Damian',
    honorificTitle: 'Doctor of Monastic & Clerical Reform',
    ecclesialState: 'Camaldolese Hermit, Cardinal-Bishop of Ostia',
    tradition: 'West',
    era: 'Medieval & Scholastic (10th–14th c.)',
    birthYearSort: 1007,
    lifespan: 'c. 1007 – 1072',
    feastDay: 'February 21',
    origin: 'Ravenna, Italy',
    proclaimedYear: 1828,
    proclaimedDate: 'September 27, 1828',
    proclaimingPope: 'Pope Leo XII',
    papalDocument: 'Decree of Pope Leo XII (September 27, 1828)',
    biography: [
      'Orphaned young and neglected until his priest-brother Damian educated him, Peter became a brilliant teacher of rhetoric before entering the austere Benedictine hermitage of Fonte Avellana. As Prior, he revitalized monastic discipline across Italy.',
      'Reluctantly named Cardinal-Bishop of Ostia in 1057, he served seven successive Popes as a fearless papal legate, spearheading the eleventh-century Gregorian Reform against simony, clerical corruption, and lay interference.'
    ],
    whyChosen:
      'Named Doctor of the Church by Pope Leo XII for his unflinching zeal for the holiness of the priesthood, his defense of papal authority, and his spiritual writings uniting penitential austerity with tender devotion to Christ and the Blessed Virgin Mary.',
    contributions: [
      'Anchored the Gregorian Reform alongside Hildebrand (Pope St. Gregory VII), uprooting simony and restoring priestly celibacy.',
      'Authored Book of Gomorrah and over 170 letters calling clergy and laity to moral integrity.',
      'Defended the priority of divine omnipotence and revelation over rationalism (De Divina Omnipotentia).',
      'Promoted the Little Office of the Blessed Virgin Mary and Saturday devotions in honor of Our Lady.'
    ],
    majorWorks: [
      'De Divina Omnipotentia (On Divine Omnipotence)',
      'Liber Gratissimus (On Valid Sacraments)',
      'Letters on Clerical & Monastic Reform',
      'Hymns and Sermons on the Blessed Virgin Mary'
    ],
    notableQuote: {
      text: 'Christ is the whole of our hope, the whole of our wisdom, and the whole of our peace.',
      source: 'Letters & Opuscula'
    },
    patronage: ['Headache Sufferers', 'Clerical Reformers', 'Faenza']
  },
  {
    id: 'bernard-of-clairvaux',
    orderNumber: 16,
    name: 'St. Bernard of Clairvaux',
    honorificTitle: 'Doctor Mellifluus (The Honey-Sweet Doctor)',
    ecclesialState: 'Cistercian Abbot & Mystic',
    tradition: 'West',
    era: 'Medieval & Scholastic (10th–14th c.)',
    birthYearSort: 1090,
    lifespan: '1090 – 1153',
    feastDay: 'August 20',
    origin: 'Fontaine-lès-Dijon, Burgundy, France',
    proclaimedYear: 1830,
    proclaimedDate: 'August 20, 1830',
    proclaimingPope: 'Pope Pius VIII',
    papalDocument: 'Decree of Pope Pius VIII (August 20, 1830); later celebrated in Pope Pius XII’s Encyclical Doctor Mellifluus (1953)',
    biography: [
      'At twenty-two, Bernard knocked on the door of the struggling Cistercian Abbey of Cîteaux accompanied by thirty companions, including four of his own brothers and an uncle. Three years later he founded Clairvaux Abbey, which grew into a spiritual powerhouse radiating over 160 daughter monasteries across Europe.',
      'Though frail from penance and longing for monastic quiet, Bernard became the conscience of twelfth-century Christendom—healing the papal schism of 1130, advising Popes (including his former monk, Bl. Eugene III), and writing sermons of extraordinary sweetness on the love of God and Mary.'
    ],
    whyChosen:
      'Proclaimed Doctor Mellifluus by Pope Pius VIII as the "Last of the Fathers," whose luminous mystical theology on loving God, devotion to the Holy Name of Jesus, and Marian intercession nourished centuries of Catholic spirituality.',
    contributions: [
      'Composed 86 Sermons on the Song of Songs, a summit of Catholic nuptial mysticism.',
      'Deepened Marian devotion through his homilies "In Praise of the Virgin Mother," coining the beloved invocation "Look to the Star, call upon Mary!"',
      'Wrote On Consideration (De Consideratione) for Pope Eugene III—a timeless mirror of humility and contemplation for Popes and pastors.',
      'Authored On Loving God (De Diligendo Deo), tracing the four degrees of love leading to total union with God.'
    ],
    majorWorks: [
      'Sermons on the Song of Songs (86 Sermons)',
      'On Loving God (De Diligendo Deo)',
      'On Consideration (De Consideratione)',
      'Homilies in Praise of the Virgin Mother (Super Missus Est)'
    ],
    notableQuote: {
      text: 'The measure of loving God is to love Him without measure.',
      source: 'On Loving God (De Diligendo Deo), Chapter 1'
    },
    patronage: ['Beekeepers & Candle Makers', 'Cistercians', 'Gibraltar', 'Burgundy']
  },
  {
    id: 'hilary-of-poitiers',
    orderNumber: 17,
    name: 'St. Hilary of Poitiers',
    honorificTitle: 'Athanasius of the West (Hammer of the Arians)',
    ecclesialState: 'Bishop of Poitiers & Church Father',
    tradition: 'West',
    era: 'Patristic (2nd–8th c.)',
    birthYearSort: 315,
    lifespan: 'c. 315 – 367',
    feastDay: 'January 13',
    origin: 'Poitiers, Gaul (France)',
    proclaimedYear: 1851,
    proclaimedDate: 'May 13, 1851',
    proclaimingPope: 'Pope Pius IX',
    papalDocument: 'Decree of Pope Pius IX (May 13, 1851)',
    biography: [
      'Born into a distinguished pagan family in Gaul, Hilary was married with a daughter (St. Abra) when his philosophical search for life’s meaning led him to the opening of the Gospel of St. John and Exodus ("I AM WHO AM"). Baptized around age thirty, he was chosen Bishop of Poitiers shortly thereafter.',
      'Exiled to Phrygia in the East by the pro-Arian Emperor Constantius II for refusing to condemn St. Athanasius, Hilary used his banishment to master Greek theology, write his twelve-book masterpiece On the Trinity, and build a bridge between Eastern and Western Nicene bishops.'
    ],
    whyChosen:
      'Proclaimed Doctor of the Church by Pope Pius IX because he stood as the "Athanasius of the West," defending the full divinity of Jesus Christ in Gaul and uniting Eastern and Western bishops around the Creed of Nicaea.',
    contributions: [
      'Authored De Trinitate (12 Books), the first major Latin systematic treatise on the Most Holy Trinity.',
      'Served as an indispensable bridge between Greek and Latin theologians during the fourth-century Arian crisis.',
      'Wrote the earliest surviving Latin commentary on the Gospel of St. Matthew and pioneering Latin liturgical hymns.',
      'Mentored St. Martin of Tours, launching monasticism in France.'
    ],
    majorWorks: [
      'De Trinitate (On the Trinity — 12 Books)',
      'De Synodis (On the Councils)',
      'Commentary on the Gospel of St. Matthew',
      'Tractates on the Psalms'
    ],
    notableQuote: {
      text: 'The ears of the people are holier than the hearts of the priests.',
      source: 'Against Auxentius, 6 (on the sensus fidelium during the Arian crisis)'
    },
    patronage: ['Children with Learning Difficulties', 'Against Snakebites', 'Poitiers']
  },
  {
    id: 'alphonsus-liguori',
    orderNumber: 18,
    name: 'St. Alphonsus Maria de’ Liguori',
    honorificTitle: 'Doctor Zelantissimus (The Most Zealous Doctor & Patron of Moral Theologians)',
    ecclesialState: 'Bishop, Founder of the Redemptorists & Moral Theologian',
    tradition: 'West',
    era: 'Reformation & Baroque (16th–18th c.)',
    birthYearSort: 1696,
    lifespan: '1696 – 1787',
    feastDay: 'August 1',
    origin: 'Marianella, Naples, Italy',
    proclaimedYear: 1871,
    proclaimedDate: 'March 23, 1871',
    proclaimingPope: 'Pope Pius IX',
    papalDocument: 'Decree of Pope Pius IX (March 23, 1871); Patron of Confessors & Moralists by Pope Pius XII (1950)',
    biography: [
      'A prodigy who earned dual doctorates in civil and canon law at sixteen, Alphonsus left a brilliant legal career in Naples after realizing how easily worldly ambition corrupted justice. Ordained a priest in 1726, he dedicated himself to the most abandoned rural poor of southern Italy, founding the Congregation of the Most Holy Redeemer (Redemptorists) in 1732.',
      'Appointed Bishop of Sant’Agata dei Goti at sixty-six, he governed with extraordinary mercy despite crippling arthritis that permanently bent his neck to his chest. He made a vow never to waste a moment of time, authoring over 110 devotional, theological, and musical works.'
    ],
    whyChosen:
      'Proclaimed the Most Zealous Doctor by Pope Pius IX for liberating Catholic moral theology from the harsh rigorism of Jansenism—steering the faithful along the prudent, merciful path of Equiprobabilism—and defending Papal Infallibility and Marian mediation.',
    contributions: [
      'Authored Theologia Moralis, the landmark system of Catholic moral theology balancing fidelity to God’s law with tender pastoral mercy in the confessional.',
      'Wrote The Glories of Mary, Visits to the Blessed Sacrament, Uniformity with God’s Will, and the classic Stations of the Cross text prayed in parishes worldwide.',
      'Composed the beloved Italian Christmas carol Tu Scendi dalle Stelle ("From Starry Skies Thou Comest").',
      'Taught clearly on the universal call to prayer: "He who prays is certainly saved; he who does not pray is certainly lost."'
    ],
    majorWorks: [
      'Theologia Moralis (Moral Theology)',
      'The Glories of Mary',
      'The Great Means of Salvation and of Perfection (On Prayer)',
      'The Way of the Cross & Visits to the Blessed Sacrament'
    ],
    notableQuote: {
      text: 'He who prays is certainly saved; he who does not pray is certainly lost.',
      source: 'The Great Means of Salvation and of Perfection'
    },
    patronage: ['Confessors', 'Moral Theologians', 'Arthritis Sufferers', 'Lay Apostolates']
  },
  {
    id: 'francis-de-sales',
    orderNumber: 19,
    name: 'St. Francis de Sales',
    honorificTitle: 'Doctor of Charity & Gentleman Saint',
    ecclesialState: 'Bishop of Geneva & Co-Founder of the Visitation Order',
    tradition: 'West',
    era: 'Reformation & Baroque (16th–18th c.)',
    birthYearSort: 1567,
    lifespan: '1567 – 1622',
    feastDay: 'January 24',
    origin: 'Château de Sales, Duchy of Savoy (France)',
    proclaimedYear: 1877,
    proclaimedDate: 'November 16, 1877',
    proclaimingPope: 'Pope Pius IX',
    papalDocument: 'Bull Dives in Misericordia (November 16, 1877); Patron of Catholic Writers & Journalists by Pope Pius XI (1923)',
    biography: [
      'Educated in Paris and Padua in law and theology, Francis gave up a noble inheritance and senatorial career to become a priest. Volunteering for the dangerous mission to the Calvinist Chablais region near Geneva, he braved freezing winters, wolves, and assassins—slipping handwritten broadsheets under doors until tens of thousands returned to the Catholic Faith.',
      'Consecrated Bishop of Geneva (residing in Annecy) in 1602, he became the era’s most sought-after spiritual director, co-founding the Order of the Visitation with St. Jane Frances de Chantal and inspiring St. Vincent de Paul and St. John Bosco.'
    ],
    whyChosen:
      'Named Doctor of Charity by Pope Pius IX for teaching—centuries before Vatican II—that genuine holiness is not reserved for monasteries, but is meant for married couples, soldiers, artisans, and every layperson living in the world.',
    contributions: [
      'Authored Introduction to the Devout Life (Philothea), the foundational Catholic manual showing laypeople how to achieve deep sanctity amid ordinary duties.',
      'Wrote the Treatise on the Love of God (Theotimus), an acclaimed classic of Salesian mystical theology.',
      'Pioneered Catholic print evangelization through his Chablais leaflets (The Catholic Controversy), earning him patronage of journalists and writers.',
      'Modeled Christ-like gentleness in apologetics: "A spoonful of honey attracts more flies than a barrelful of vinegar."'
    ],
    majorWorks: [
      'Introduction to the Devout Life',
      'Treatise on the Love of God',
      'The Catholic Controversy',
      'Spiritual Conferences & Letters'
    ],
    notableQuote: {
      text: 'Be who you are and be that well, to give honor to the Master Craftsman whose handiwork you are.',
      source: 'Letters of Spiritual Direction'
    },
    patronage: ['Catholic Writers & Journalists', 'The Deaf', 'Adult Education', 'Salesians']
  },
  {
    id: 'cyril-of-alexandria',
    orderNumber: 20,
    name: 'St. Cyril of Alexandria',
    honorificTitle: 'Doctor of the Incarnation & Pillar of Faith',
    ecclesialState: 'Patriarch of Alexandria & Church Father',
    tradition: 'East',
    era: 'Patristic (2nd–8th c.)',
    birthYearSort: 376,
    lifespan: 'c. 376 – 444',
    feastDay: 'June 27',
    origin: 'Alexandria, Egypt',
    proclaimedYear: 1882,
    proclaimedDate: 'July 28, 1882',
    proclaimingPope: 'Pope Leo XIII',
    papalDocument: 'Decree of Pope Leo XIII (July 28, 1882); celebrated in Pope Pius XII’s Encyclical Orientalis Ecclesiae (1944)',
    biography: [
      'Nephew and successor of Patriarch Theophilus of Alexandria, Cyril became the foremost champion of orthodox Christology when Nestorius, Patriarch of Constantinople, refused to call the Blessed Virgin Mary Theotokos ("God-Bearer / Mother of God") and divided Christ into two separate subjects.',
      'Acting as papal representative of Pope St. Celestine I, Cyril presided over the Ecumenical Council of Ephesus (431), which solemnly defined the unity of Christ’s Person and Mary’s title as Mother of God, and later signed the 433 Formula of Reunion to heal divisions with Antioch.'
    ],
    whyChosen:
      'Proclaimed Doctor of the Church by Pope Leo XIII for safeguarding the hypostatic union of Jesus Christ and defending the Marian dogma of Theotokos (Mother of God) at the Third Ecumenical Council (Ephesus, 431).',
    contributions: [
      'Presided over the Council of Ephesus (431), securing the solemn definition of the Blessed Virgin Mary as Theotokos (Mother of God).',
      'Articulated the hypostatic union: Jesus Christ is one single Divine Person—the Eternal Word—truly God and truly man.',
      'Authored rich Christological commentaries on the Gospel of St. John, St. Luke, and the Pentateuch.',
      'Defended the life-giving, divinizing reality of Christ’s Flesh in the Holy Eucharist.'
    ],
    majorWorks: [
      'Letters to Nestorius & Twelve Anathemas',
      'On the Unity of Christ',
      'Commentary on the Gospel of St. John',
      'Thesaurus on the Holy and Consubstantial Trinity'
    ],
    notableQuote: {
      text: 'Hail, Mary, Mother of God, majestic treasure of the whole world, inextinguishable lamp, crown of virginity, scepter of orthodoxy!',
      source: 'Homily 4 at the Council of Ephesus (431 AD)'
    },
    patronage: ['Alexandria', 'Defenders of Christology & Marian Dogma']
  },
  {
    id: 'cyril-of-jerusalem',
    orderNumber: 21,
    name: 'St. Cyril of Jerusalem',
    honorificTitle: 'Doctor of Catechesis & Sacramental Initiation',
    ecclesialState: 'Bishop of Jerusalem & Church Father',
    tradition: 'East',
    era: 'Patristic (2nd–8th c.)',
    birthYearSort: 313,
    lifespan: 'c. 313 – 386',
    feastDay: 'March 18',
    origin: 'Jerusalem, Holy Land',
    proclaimedYear: 1882,
    proclaimedDate: 'July 28, 1882',
    proclaimingPope: 'Pope Leo XIII',
    papalDocument: 'Decree of Pope Leo XIII (July 28, 1882)',
    biography: [
      'Born near Jerusalem just as Constantine legalized Christianity, Cyril was ordained priest and became Bishop of Jerusalem around 350. He ministered beside the newly built Basilica of the Holy Sepulchre, on the very ground of Calvary and the Empty Tomb.',
      'Because he steadfastly resisted Arianism—and even sold church gold vessels during a famine to feed the starving—he was exiled three times for a total of sixteen years before returning to participate in the First Council of Constantinople (381).'
    ],
    whyChosen:
      'Named Doctor of the Church by Pope Leo XIII because his Catechetical and Mystagogical Lectures provide the Church’s greatest fourth-century blueprint for Christian initiation (OCIA/RCIA) and explicit patristic testimony to the Real Presence in the Eucharist.',
    contributions: [
      'Delivered the 24 Catechetical Lectures preparing catechumens for Baptism, Confirmation, and First Holy Communion in Jerusalem.',
      'Left crystal-clear fourth-century witness to Eucharistic conversion ("Do not see in the bread and wine merely natural elements, for the Lord has expressly said that they are His Body and Blood").',
      'Explained the Creed article by article and the four marks of the Church, including why the Church is called "Catholic."',
      'Shaped Holy Week liturgical processions in Jerusalem that spread across the entire Christian world.'
    ],
    majorWorks: [
      'Procatechesis & 18 Catechetical Lectures',
      '5 Mystagogical Catecheses (On Baptism, Chrismation & Eucharist)',
      'Letter to Emperor Constantius (On the Luminous Cross over Jerusalem)'
    ],
    notableQuote: {
      text: 'When you approach Holy Communion, make your left hand a throne for your right, as for that which is to receive a King.',
      source: 'Mystagogical Catechesis V, 21'
    },
    patronage: ['Catechists', 'Catechumens', 'Jerusalem']
  },
  {
    id: 'john-of-damascus',
    orderNumber: 22,
    name: 'St. John of Damascus (Damascene)',
    honorificTitle: 'Chrysorrhoas ("Gold-Streaming") & Last of the Eastern Fathers',
    ecclesialState: 'Monk, Priest & Eastern Father',
    tradition: 'East',
    era: 'Patristic (2nd–8th c.)',
    birthYearSort: 675,
    lifespan: 'c. 675 – 749',
    feastDay: 'December 4',
    origin: 'Damascus, Syria / Mar Saba Monastery (Judea)',
    proclaimedYear: 1890,
    proclaimedDate: 'August 19, 1890',
    proclaimingPope: 'Pope Leo XIII',
    papalDocument: 'Decree of Pope Leo XIII (August 19, 1890)',
    biography: [
      'Born into a prominent Christian Arab family serving as chief financial administrators for the Umayyad Caliph in Damascus, John resigned his high civil post around 716 to become a monk and priest at the desert Laura of Mar Saba near Jerusalem.',
      'From the safety of Mar Saba outside Byzantine imperial reach, John wrote three brilliant treatises defending sacred icons against the Iconoclast Emperor Leo III the Isaurian, grounding Christian art in the Incarnation of the Son of God.'
    ],
    whyChosen:
      'Proclaimed Doctor of the Church by Pope Leo XIII for his masterly synthesis of all Greek patristic theology (The Fount of Knowledge), his decisive defense of sacred images affirmed at Nicaea II (787), and his profound homilies on the Assumption of Mary.',
    contributions: [
      'Authored An Exact Exposition of the Orthodox Faith, the Eastern counterpart to Aquinas’s Summa—quoted extensively by St. Thomas Aquinas.',
      'Defended the veneration of sacred icons against Iconoclasm, distinguishing adoration due to God alone (latria) from honor shown to saints and images (dulia).',
      'Preached three classic homilies on the Dormition and bodily Assumption of the Blessed Virgin Mary.',
      'Composed enduring Byzantine liturgical hymns, including the Paschal Canon ("The Day of Resurrection") and the Octoechos.'
    ],
    majorWorks: [
      'The Fount of Knowledge (including Exact Exposition of the Orthodox Faith)',
      'Three Treatises on the Divine Images (Against Iconoclasts)',
      'Three Homilies on the Dormition of the Virgin Mary',
      'Paschal Canon & Byzantine Liturgical Hymns'
    ],
    notableQuote: {
      text: 'I do not worship matter; I worship the Creator of matter, who became matter for my sake and deigned to inhabit matter, who worked out my salvation through matter.',
      source: 'First Treatise on the Divine Images, 16'
    },
    patronage: ['Iconographers & Sacred Artists', 'Pharmacists', 'Theology Students']
  },
  {
    id: 'bede-the-venerable',
    orderNumber: 23,
    name: 'St. Bede the Venerable',
    honorificTitle: 'Anglorum Doctor (Father of English History)',
    ecclesialState: 'Benedictine Monk, Priest & Historian',
    tradition: 'West',
    era: 'Patristic (2nd–8th c.)',
    birthYearSort: 672,
    lifespan: 'c. 672 – 735',
    feastDay: 'May 25',
    origin: 'Wearmouth–Jarrow, Northumbria, England',
    proclaimedYear: 1899,
    proclaimedDate: 'November 13, 1899',
    proclaimingPope: 'Pope Leo XIII',
    papalDocument: 'Decree of Pope Leo XIII (November 13, 1899)',
    biography: [
      'Entrusted at age seven to St. Benedict Biscop at the twin Benedictine monasteries of Wearmouth and Jarrow in northern England, Bede spent his entire sixty-two years within the cloister—praying the Divine Office, teaching monks, and writing over sixty works of Scripture, history, and science.',
      'Even on his deathbed on the Eve of the Ascension in 735, he dictated the final sentence of his Old English translation of the Gospel of St. John, sang the Glory Be, and peacefully gave up his spirit.'
    ],
    whyChosen:
      'Proclaimed the first English-born Doctor of the Church by Pope Leo XIII for his unrivaled patristic biblical commentaries, his faithfulness to the Roman See, and his foundational Ecclesiastical History of the English People.',
    contributions: [
      'Authored the Ecclesiastical History of the English People (731), establishing the standard of careful, source-cited historical scholarship.',
      'Popularized the Anno Domini (A.D.) dating system reckoning history from the Incarnation of Christ.',
      'Wrote extensive Gospel and Epistle commentaries that became core textbooks for the Carolingian Renaissance and medieval Europe.',
      'Pioneered vernacular Scripture translation into Old English and scientific reckoning of Easter (De Temporum Ratione).'
    ],
    majorWorks: [
      'Ecclesiastical History of the English People (Historia Ecclesiastica)',
      'Commentaries on the Gospels of Luke & Mark and the Catholic Epistles',
      'De Temporum Ratione (The Reckoning of Time)',
      'Homilies on the Gospels'
    ],
    notableQuote: {
      text: 'It has always been my delight to learn, to teach, and to write.',
      source: 'Ecclesiastical History of the English People, Book V, Chapter 24'
    },
    patronage: ['Historians', 'English Writers & Scholars', 'Jarrow & Durham']
  },
  {
    id: 'ephrem-the-syrian',
    orderNumber: 24,
    name: 'St. Ephrem the Syrian',
    honorificTitle: 'Harp of the Holy Spirit (Doctor of the Syrians)',
    ecclesialState: 'Deacon, Poet & Hymnographer',
    tradition: 'East',
    era: 'Patristic (2nd–8th c.)',
    birthYearSort: 306,
    lifespan: 'c. 306 – 373',
    feastDay: 'June 9',
    origin: 'Nisibis & Edessa, Mesopotamia (Syria/Turkey)',
    proclaimedYear: 1920,
    proclaimedDate: 'October 5, 1920',
    proclaimingPope: 'Pope Benedict XV',
    papalDocument: 'Encyclical Principi Apostolorum Petro (October 5, 1920)',
    biography: [
      'Born in Nisibis in Mesopotamia, Ephrem served humbly as a deacon—refusing priestly or episcopal ordination out of deep reverence—and taught at the famous theological School of Nisibis. When Nisibis fell to Persia in 363, he relocated with Christian refugees to Edessa.',
      'Confronting Gnostic and Arian heresies that spread through catchy popular songs, Ephrem answered by training choirs of consecrated women to sing orthodox theology set to radiant Syriac poetry. He died in 373 after nursing plague victims in Edessa.'
    ],
    whyChosen:
      'Proclaimed the only Deacon among the Doctors of the Church by Pope Benedict XV in 1920 to honor the spiritual riches of the Syriac Eastern Catholic tradition and his luminous poetic theology of Mary’s Immaculate sinlessness, the Eucharist, and the Incarnation.',
    contributions: [
      'Composed over 400 theological hymns (Madrashe) turning orthodox dogma into sung prayer.',
      'Provided striking fourth-century witness to the Immaculate sinlessness of the Blessed Virgin Mary ("You alone and Your Mother are more beautiful than any others, for there is no blemish in You nor any stain in Your Mother").',
      'Authored classic commentaries on Genesis, Exodus, and Tatian’s Diatessaron (Gospel harmony).',
      'Demonstrated the pastoral power of sacred music and women’s liturgical choirs in defending Catholic truth.'
    ],
    majorWorks: [
      'Hymns on Paradise & Hymns on Faith',
      'Hymns on the Nativity & Unleavened Bread (Eucharist)',
      'Carmina Nisibena (Nisibene Hymns)',
      'Commentary on the Diatessaron'
    ],
    notableQuote: {
      text: 'In Your Bread there is hidden the Spirit who is not consumed; in Your Wine there dwells the Fire that is not drunk.',
      source: 'Hymns on Faith, Hymn 10:8'
    },
    patronage: ['Spiritual Directors', 'Spiritual Leaders', 'Deacons', 'Poets']
  },
  {
    id: 'peter-canisius',
    orderNumber: 25,
    name: 'St. Peter Canisius',
    honorificTitle: 'Second Apostle of Germany & Hammer of Heresy',
    ecclesialState: 'Jesuit Priest, Catechist & Reformer',
    tradition: 'West',
    era: 'Reformation & Baroque (16th–18th c.)',
    birthYearSort: 1521,
    lifespan: '1521 – 1597',
    feastDay: 'December 21',
    origin: 'Nijmegen, Netherlands / Germany & Switzerland',
    proclaimedYear: 1925,
    proclaimedDate: 'May 21, 1925',
    proclaimingPope: 'Pope Pius XI',
    papalDocument: 'Canonization & Doctor Proclamation by Pope Pius XI (May 21, 1925)',
    biography: [
      'Born in Nijmegen in the Netherlands, Peter Canisius made the Spiritual Exercises under St. Peter Faber in 1543 and became the first Dutch Jesuit. Sent by St. Ignatius of Loyola to central Europe during the peak of the Protestant Reformation, he traveled tens of thousands of miles on foot and horseback across Germany, Austria, Bohemia, and Switzerland.',
      'He attended the Council of Trent as papal theologian, founded Jesuit colleges across Bavaria and Switzerland (including Fribourg), and revitalized Catholic life through charity, clarity, and calm, non-abusive dialogue.'
    ],
    whyChosen:
      'Canonized and simultaneously proclaimed a Doctor of the Church by Pope Pius XI for preserving the Catholic Faith in Germany, Austria, and Switzerland through his bestselling Catechisms and his charitable spirit of Catholic Reform.',
    contributions: [
      'Authored the Triple Catechism (Summa Doctrinae Christianae — Large, Small, and Children’s editions), translated into 15 languages with over 200 editions in his lifetime.',
      'Helped add the beloved closing petition to the Hail Mary in Catholic catechesis: "Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death."',
      'Established seminaries, universities, and printing presses that implemented the reforms of the Council of Trent across central Europe.',
      'Modeled firm doctrinal fidelity paired with deep charity toward separated Christians.'
    ],
    majorWorks: [
      'Summa Doctrinae Christianae (Greater & Lesser Catechisms)',
      'De Maria Virgine Incomparabili (On the Incomparable Virgin Mary)',
      'Notae in Evangelicas Lectiones (Notes on Sunday Gospels)'
    ],
    notableQuote: {
      text: 'If you have too much to do, with God’s help you will find time to do it all.',
      source: 'Spiritual Testament & Letters'
    },
    patronage: ['Catechists', 'Catholic Press in Germany', 'Germany']
  },
  {
    id: 'john-of-the-cross',
    orderNumber: 26,
    name: 'St. John of the Cross',
    honorificTitle: 'Doctor Mysticus (The Mystical Doctor)',
    ecclesialState: 'Discalced Carmelite Friar, Priest & Poet',
    tradition: 'West',
    era: 'Reformation & Baroque (16th–18th c.)',
    birthYearSort: 1542,
    lifespan: '1542 – 1591',
    feastDay: 'December 14',
    origin: 'Fontiveros, Ávila, Spain',
    proclaimedYear: 1926,
    proclaimedDate: 'August 24, 1926',
    proclaimingPope: 'Pope Pius XI',
    papalDocument: 'Apostolic Letter Quod S. Ioannes a Cruce (August 24, 1926)',
    biography: [
      'Born Juan de Yepes into severe poverty in Castile, John became a Carmelite friar and studied theology at Salamanca. About to transfer to the silent Carthusians, he met St. Teresa of Ávila in 1567, who enlisted him to launch the Discalced Carmelite reform among the friars.',
      'Opponents of the reform kidnapped and imprisoned him for nine months in a tiny, dark, airless closet in Toledo, where he was scourged weekly. In that dungeon—with nothing but God—he composed the most sublime mystical poetry in the Spanish language before making a daring midnight escape.'
    ],
    whyChosen:
      'Proclaimed the Mystical Doctor by Pope Pius XI as the supreme master of Catholic contemplative theology, charting the soul’s purification through the "Dark Night of the Senses and Spirit" into transforming union with the Trinity.',
    contributions: [
      'Mapped the stages of mystical purification and union with God in four prose-and-poetry masterpieces.',
      'Coined the enduring spiritual concept of the "Dark Night of the Soul"—showing that spiritual dryness can be God’s loving work purifying faith, hope, and charity.',
      'Co-founded the Discalced Carmelite Friars alongside St. Teresa of Ávila.',
      'Taught that God has spoken His complete, final Word in Jesus Christ—grounding mysticism firmly in Gospel orthodoxy.'
    ],
    majorWorks: [
      'Ascent of Mount Carmel',
      'Dark Night of the Soul',
      'The Spiritual Canticle',
      'The Living Flame of Love'
    ],
    notableQuote: {
      text: 'In the evening of life, we will be judged on love alone.',
      source: 'Sayings of Light and Love (Dichos de Luz y Amor), 59'
    },
    patronage: ['Contemplatives', 'Mystics', 'Spanish Poets', 'Discalced Carmelites']
  },
  {
    id: 'robert-bellarmine',
    orderNumber: 27,
    name: 'St. Robert Bellarmine',
    honorificTitle: 'Doctor of Controversial Theology & Defender of the Faith',
    ecclesialState: 'Jesuit Cardinal, Archbishop of Capua & Theologian',
    tradition: 'West',
    era: 'Reformation & Baroque (16th–18th c.)',
    birthYearSort: 1542,
    lifespan: '1542 – 1621',
    feastDay: 'September 17',
    origin: 'Montepulciano, Tuscany, Italy',
    proclaimedYear: 1931,
    proclaimedDate: 'September 17, 1931',
    proclaimingPope: 'Pope Pius XI',
    papalDocument: 'Decretal Letter Providus Dei (September 17, 1931)',
    biography: [
      'Nephew of Pope Marcellus II, Robert joined the Society of Jesus at eighteen and taught theology at Louvain and the Roman College, where he served as spiritual director to St. Aloysius Gonzaga. Created Cardinal in 1599 by Pope Clement VIII—"because the Church of God has not his equal in learning"—he lived in strict personal poverty, giving even his tapestries to clothe the poor.',
      'He served as Archbishop of Capua, helped revise the Sixto-Clementine Vulgate Bible, corresponded respectfully with Galileo Galilei, and spent his final years writing beloved spiritual classics.'
    ],
    whyChosen:
      'Proclaimed Doctor of the Church by Pope Pius XI for producing the single most thorough, fair-minded defense of Catholic doctrine during the Counter-Reformation (Disputationes de Controversiis) and clarifying the nature of the Church and civil authority.',
    contributions: [
      'Authored the monumental Controversies (Disputationes de Controversiis), systematically answering every theological objection of the sixteenth century with fairness and erudition.',
      'Formulated the classic Catholic definition of the visible Church and the theology of civil government deriving legitimate authority from God through the consent of the people.',
      'Wrote two widely translated Catechisms approved by Pope Clement VIII for universal use.',
      'Authored luminous devotional treatises including The Mind’s Ascent to God and The Art of Dying Well.'
    ],
    majorWorks: [
      'Disputationes de Controversiis Christianae Fidei',
      'Small & Large Catechisms (Dottrina Cristiana)',
      'The Mind’s Ascent to God (De Ascensione Mentis in Deum)',
      'The Seven Words Spoken by Christ on the Cross'
    ],
    notableQuote: {
      text: 'The school of Christ is the school of charity. On the last day, when the general examination takes place, there will be no question at all on the text of Aristotle, the aphorisms of Hippocrates, or the paragraphs of Justinian. Charity will be the whole syllabus.',
      source: 'Sermon on Christian Charity'
    },
    patronage: ['Catechists', 'Canon Lawyers', 'Apologists', 'Cincinnati']
  },
  {
    id: 'albert-the-great',
    orderNumber: 28,
    name: 'St. Albert the Great',
    honorificTitle: 'Doctor Universalis (The Universal Doctor)',
    ecclesialState: 'Dominican Friar, Bishop of Regensburg & Polymath',
    tradition: 'West',
    era: 'Medieval & Scholastic (10th–14th c.)',
    birthYearSort: 1200,
    lifespan: 'c. 1200 – 1280',
    feastDay: 'November 15',
    origin: 'Lauingen, Swabia (Germany)',
    proclaimedYear: 1931,
    proclaimedDate: 'December 16, 1931',
    proclaimingPope: 'Pope Pius XI',
    papalDocument: 'Decretal Letter In Thesauris Sapientiae (December 16, 1931 — canonized & named Doctor simultaneously)',
    biography: [
      'Born to a noble Bavarian family, Albert studied at Padua where he joined the Dominicans under Bl. Jordan of Saxony. Teaching at Paris and Cologne, he mastered virtually every field of human learning—theology, philosophy, astronomy, botany, chemistry, zoology, and mineralogy—earning the title "the Great" even during his lifetime.',
      'He recognized the hidden genius of his quiet pupil St. Thomas Aquinas, declaring that "the bellowing of this Dumb Ox will one day be heard throughout the world." After serving humbly as Bishop of Regensburg, he walked on foot back to Paris in old age to defend Aquinas’s orthodoxy after his pupil’s death.'
    ],
    whyChosen:
      'Canonized and declared Universal Doctor by Pope Pius XI in 1931—and later named Patron of Natural Scientists by Pope Pius XII (1941)—to show the modern world that rigorous empirical science and Catholic faith belong together in harmony.',
    contributions: [
      'Introduced the complete works of Aristotle to Western Christian universities while distinguishing natural science from divine revelation.',
      'Pioneered empirical observation in botany, zoology, geology, and chemistry (first to isolate the element arsenic).',
      'Mentored St. Thomas Aquinas and laid the foundations of the Dominican intellectual tradition.',
      'Authored profound treatises on the Eucharist, the Blessed Virgin Mary, and union with God (De Adhaerendo Deo).'
    ],
    majorWorks: [
      'Summa Theologiae & Commentary on the Sentences',
      'De Animalibus & De Vegetabilibus (Natural Sciences)',
      'On the Mystery of the Mass & Commentary on the Gospels',
      'De Intellectu et Intelligibili'
    ],
    notableQuote: {
      text: 'The aim of natural science is not simply to accept the statements of others, but to investigate the causes that are at work in nature.',
      source: 'De Mineralibus, Book II, Tract 2'
    },
    patronage: ['Natural Scientists', 'Medical Technicians', 'Philosophers', 'Students of Science']
  },
  {
    id: 'anthony-of-padua',
    orderNumber: 29,
    name: 'St. Anthony of Padua',
    honorificTitle: 'Doctor Evangelicus (The Evangelical Doctor & Hammer of Heretics)',
    ecclesialState: 'Franciscan Friar, Priest & Preacher',
    tradition: 'West',
    era: 'Medieval & Scholastic (10th–14th c.)',
    birthYearSort: 1195,
    lifespan: '1195 – 1231',
    feastDay: 'June 13',
    origin: 'Lisbon, Portugal / Padua, Italy',
    proclaimedYear: 1946,
    proclaimedDate: 'January 16, 1946',
    proclaimingPope: 'Pope Pius XII',
    papalDocument: 'Apostolic Letter Exulta, Lusitania Felix (January 16, 1946)',
    biography: [
      'Born Fernando Martins de Bulhões in Lisbon, he first became an Augustinian canon and deep biblical scholar before joining the Franciscans in 1220, hoping for martyrdom in Morocco. Forced by illness to Italy, his astonishing scriptural eloquence was discovered unexpectedly at an ordination in Forlì.',
      'St. Francis of Assisi personally commissioned him as the Franciscan Order’s very first lector in theology. Preaching across northern Italy and southern France with miraculous signs, he drew crowds of thirty thousand to open fields, reformed usury laws in Padua, and died at just thirty-five; his tongue remains incorrupt in Padua.'
    ],
    whyChosen:
      'Proclaimed the Evangelical Doctor by Pope Pius XII because his surviving Sermons are woven so seamlessly from the Old and New Testaments that Pope Gregory IX called him the "Ark of the Testament."',
    contributions: [
      'Authored the Sermones Dominicales and Sermones Festivi, treasuries of Gospel preaching uniting Scripture, theology, and moral conversion.',
      'Established the Franciscan intellectual tradition with St. Francis’s personal blessing ("provided that such study does not extinguish the spirit of prayer and devotion").',
      'Defended the Real Presence in the Eucharist and converted Cathar/Albigensian heretics through lucid preaching and holiness.',
      'Championed social justice for debtors and the poor in Padua.'
    ],
    majorWorks: [
      'Sermones Dominicales (Sunday Sermons)',
      'Sermones Festivi (Feast Day Sermons)',
      'Sermons on the Blessed Virgin Mary'
    ],
    notableQuote: {
      text: 'Actions speak louder than words; let your words teach and your actions speak.',
      source: 'Sermones Dominicales (Second Sunday after Pentecost)'
    },
    patronage: ['Lost Items & Lost Souls', 'The Poor', 'Travelers', 'Portugal & Padua']
  },
  {
    id: 'lawrence-of-brindisi',
    orderNumber: 30,
    name: 'St. Lawrence of Brindisi',
    honorificTitle: 'Doctor Apostolicus (The Apostolic Doctor)',
    ecclesialState: 'Capuchin Friar, Priest & Diplomat',
    tradition: 'West',
    era: 'Reformation & Baroque (16th–18th c.)',
    birthYearSort: 1559,
    lifespan: '1559 – 1619',
    feastDay: 'July 21',
    origin: 'Brindisi, Kingdom of Naples (Italy)',
    proclaimedYear: 1959,
    proclaimedDate: 'March 19, 1959',
    proclaimingPope: 'Pope St. John XXIII',
    papalDocument: 'Apostolic Letter Celsitudo ex Humilitate (March 19, 1959)',
    biography: [
      'Born Giulio Cesare Russo in Brindisi, Lawrence entered the Capuchin Franciscans at sixteen and possessed a photographic memory for Sacred Scripture along with fluency in Hebrew, Greek, Aramaic, Latin, German, Bohemian, Spanish, and French.',
      'Elected Minister General of the Capuchins, he preached in Jewish synagogues in Rome with deep respect for Hebrew Scripture, served as chaplain rallying Christian forces with only a crucifix at the Battle of Székesfehérvár (1601), and died in Lisbon in 1619 on a diplomatic peace mission defending the oppressed people of Naples.'
    ],
    whyChosen:
      'Proclaimed the Apostolic Doctor by Pope St. John XXIII for his vast 15-volume corpus of biblical sermons, his pioneering Mariology (Mariale), and his tireless apostolic ministry across Europe.',
    contributions: [
      'Authored the Mariale, one of the richest post-Tridentine collections of Mariological sermons exploring Mary’s Immaculate Conception, spiritual motherhood, and cooperation in redemption.',
      'Composed over 800 sermons grounded in the original Hebrew and Greek biblical texts.',
      'Led Catholic renewal in Austria, Bohemia, and Germany while defending the poor against corrupt imperial taxation.',
      'Demonstrated profound Eucharistic mysticism—often weeping in ecstasy during Holy Mass.'
    ],
    majorWorks: [
      'Mariale (84 Sermons on the Blessed Virgin Mary)',
      'Explanatio in Genesim (Commentary on Genesis)',
      'Lutheranismi Hypotyposis (3-Volume Apologetic Treatise)',
      'Advent & Lenten Sermons (15-Volume Opera Omnia)'
    ],
    notableQuote: {
      text: 'The Word of God is a light to the mind and a fire to the will; it enables man to know God and to love Him.',
      source: 'Sermons on Sacred Scripture'
    },
    patronage: ['Brindisi', 'Capuchin Preachers', 'Diplomats']
  },
  {
    id: 'teresa-of-avila',
    orderNumber: 31,
    name: 'St. Teresa of Ávila (of Jesus)',
    honorificTitle: 'Doctor of Prayer (First Woman Doctor of the Church)',
    ecclesialState: 'Discalced Carmelite Nun, Mystic & Reformer',
    tradition: 'West',
    isWoman: true,
    era: 'Reformation & Baroque (16th–18th c.)',
    birthYearSort: 1515,
    lifespan: '1515 – 1582',
    feastDay: 'October 15',
    origin: 'Ávila, Castile, Spain',
    proclaimedYear: 1970,
    proclaimedDate: 'September 27, 1970',
    proclaimingPope: 'Pope St. Paul VI',
    papalDocument: 'Apostolic Letter Multiformis Sapientia Dei (September 27, 1970)',
    biography: [
      'Born Teresa Sánchez de Cepeda y Ahumada in Ávila, she entered the Carmelite Convent of the Incarnation at twenty and spent nearly two decades struggling with lukewarmness before a profound second conversion before a statue of the wounded Christ.',
      'Guided by extraordinary mystical graces—including the Transverberation of her heart—she launched the Discalced Carmelite Reform in 1562, founding seventeen convents across Spain amid fierce opposition while writing some of the greatest spiritual prose ever composed.'
    ],
    whyChosen:
      'Proclaimed by Pope St. Paul VI on September 27, 1970 as the very first woman Doctor of the Church, recognizing her unsurpassed psychological clarity and experiential mastery of mental prayer and contemplative union with Christ.',
    contributions: [
      'Authored The Interior Castle, mapping the soul’s seven "mansions" from initial conversion to Spiritual Marriage with the Trinity.',
      'Defined mental prayer simply and universally as "nothing else than an intimate sharing between friends; taking time frequently to be alone with Him who we know loves us."',
      'Reformed the Carmelite Order alongside St. John of the Cross, restoring contemplative silence and apostolic intercession for the Church.',
      'Insisted that genuine mysticism always remains centered on the Sacred Humanity of Jesus Christ and bears fruit in humility and practical charity.'
    ],
    majorWorks: [
      'The Interior Castle (El Castillo Interior)',
      'The Way of Perfection (Camino de Perfección)',
      'The Book of Her Life (Autobiography)',
      'The Book of Foundations'
    ],
    notableQuote: {
      text: 'Let nothing disturb you, let nothing frighten you; all things are passing away; God never changes. Patience obtains all things. Whoever has God lacks nothing; God alone suffices.',
      source: 'Bookmark Poem (Nada te turbe)'
    },
    patronage: ['Headache Sufferers', 'Spanish Writers', 'Chess Players', 'Lace Makers', 'Spain']
  },
  {
    id: 'catherine-of-siena',
    orderNumber: 32,
    name: 'St. Catherine of Siena',
    honorificTitle: 'Doctor of the Mystical Body & Spiritual Mother of Rome',
    ecclesialState: 'Lay Dominican Tertiary & Mystic',
    tradition: 'West',
    isWoman: true,
    era: 'Medieval & Scholastic (10th–14th c.)',
    birthYearSort: 1347,
    lifespan: '1347 – 1380',
    feastDay: 'April 29',
    origin: 'Siena, Tuscany, Italy',
    proclaimedYear: 1970,
    proclaimedDate: 'October 4, 1970',
    proclaimingPope: 'Pope St. Paul VI',
    papalDocument: 'Apostolic Letter Mirabilis in Ecclesia Deus (October 4, 1970)',
    biography: [
      'The twenty-fourth of twenty-five children of a Sienese wool dyer, Catherine consecrated her virginity to Christ at age seven and joined the Mantellate (Lay Dominicans) as a teenager. After years of prayer in her small room, Christ called her out to care for plague victims, reconcile warring Italian cities, and renew the Church.',
      'Uneducated in formal schools yet burning with supernatural wisdom, she traveled to Avignon in 1376 and boldly persuaded Pope Gregory XI to return the papacy to Rome. Worn out by fasting and offering her life for Church unity during the Great Western Schism, she died in Rome at thirty-three.'
    ],
    whyChosen:
      'Proclaimed the second woman Doctor of the Church—and the first layperson—by Pope St. Paul VI just one week after St. Teresa of Ávila, honoring her profound mystical theology of the Precious Blood, self-knowledge, and fearless devotion to the Pope as "Sweet Christ on Earth."',
    contributions: [
      'Dictated The Dialogue of Divine Providence, a towering conversation between the soul and God the Father on Christ as the Bridge between heaven and earth.',
      'Played a decisive historical role in ending the 70-year Avignon Papacy and returning the Supreme Pontiff to Rome (1377).',
      'Left over 380 fiery, tender letters addressed to Popes, kings, queens, cardinals, prisoners, and ordinary laity.',
      'Named Co-Patroness of Europe by Pope St. John Paul II (1999) and Patroness of Italy.'
    ],
    majorWorks: [
      'The Dialogue of Divine Providence',
      '380+ Letters to Popes, Rulers, and Disciples',
      '26 Recorded Mystical Prayers'
    ],
    notableQuote: {
      text: 'Be who God meant you to be and you will set the world on fire.',
      source: 'Adapted from Letter 368 (to Stefano Maconi)'
    },
    patronage: ['Europe (Co-Patroness)', 'Italy', 'Nurses', 'Fire Prevention', 'Lay Dominicans']
  },
  {
    id: 'therese-of-lisieux',
    orderNumber: 33,
    name: 'St. Thérèse of Lisieux (of the Child Jesus)',
    honorificTitle: 'Doctor of the Science of Love (Doctor Amoris & The Little Way)',
    ecclesialState: 'Discalced Carmelite Nun',
    tradition: 'West',
    isWoman: true,
    era: 'Modern (19th–20th c.)',
    birthYearSort: 1873,
    lifespan: '1873 – 1897',
    feastDay: 'October 1',
    origin: 'Alençon / Lisieux, Normandy, France',
    proclaimedYear: 1997,
    proclaimedDate: 'October 19, 1997',
    proclaimingPope: 'Pope St. John Paul II',
    papalDocument: 'Apostolic Letter Divini Amoris Scientia (October 19, 1997 — World Mission Sunday)',
    biography: [
      'Youngest daughter of Sts. Louis and Zélie Martin, Thérèse entered the Carmelite monastery of Lisieux at fifteen after appealing directly to Pope Leo XIII in Rome. She lived nine hidden, ordinary years behind the cloister grille without ever traveling as a missionary or writing academic treatises.',
      'Enduring an eighteen-month interior trial of darkness against faith while dying of tuberculosis at twenty-four, she surrendered completely to Merciful Love, promising: "I will spend my heaven doing good on earth." After her death, her autobiography Story of a Soul swept the entire world.'
    ],
    whyChosen:
      'Proclaimed the youngest Doctor of the Church by Pope St. John Paul II on World Mission Sunday 1997 because her "Little Way" of spiritual childhood distills the very heart of the Gospel—proving that ordinary people can reach the summit of holiness through tiny acts done with extraordinary love.',
    contributions: [
      'Gave the Church the "Little Way" of spiritual childhood: radical trust in God’s merciful love like a child lifted in the Father’s arms.',
      'Articulated the heart of ecclesiology in Manuscript B: "In the heart of the Church, my Mother, I shall be Love!"',
      'Became Co-Patroness of the Missions (with St. Francis Xavier) by demonstrating the infinite missionary power of hidden contemplative prayer and suffering.',
      'Authored Story of a Soul, one of the most widely read Catholic spiritual works in history, translated into over 50 languages.'
    ],
    majorWorks: [
      'Story of a Soul (Manuscripts A, B, and C)',
      'Act of Oblation to Merciful Love',
      'Letters, Poems & Pious Recreations',
      'Last Conversations (Novissima Verba)'
    ],
    notableQuote: {
      text: 'Miss no single opportunity of making some small sacrifice, here by a smiling look, there by a kindly word; always doing the smallest right and doing it all for love.',
      source: 'Story of a Soul'
    },
    patronage: ['Missions & Missionaries', 'Florists', 'Aviators', 'France (Co-Patroness)', 'HIV/AIDS & Tuberculosis Sufferers']
  },
  {
    id: 'john-of-avila',
    orderNumber: 34,
    name: 'St. John of Ávila',
    honorificTitle: 'Apostle of Andalusia & Patron of Spanish Secular Clergy',
    ecclesialState: 'Diocesan Priest, Preacher & Spiritual Master',
    tradition: 'West',
    era: 'Reformation & Baroque (16th–18th c.)',
    birthYearSort: 1500,
    lifespan: '1500 – 1569',
    feastDay: 'May 10',
    origin: 'Almodóvar del Campo / Andalusia, Spain',
    proclaimedYear: 2012,
    proclaimedDate: 'October 7, 2012',
    proclaimingPope: 'Pope Benedict XVI',
    papalDocument: 'Apostolic Letter proclaiming St. John of Ávila Doctor of the Church (October 7, 2012 — Opening of the Year of Faith)',
    biography: [
      'Born in La Mancha and educated at Salamanca and Alcalá, John was preparing to sail as a missionary to Mexico when the Archbishop of Seville recognized his extraordinary preaching gifts and kept him to evangelize southern Spain. For forty years he crisscrossed Andalusia preaching, reforming clergy, and founding fifteen colleges and the University of Baeza.',
      'Even after being falsely denounced and briefly imprisoned by the Inquisition—where he composed his spiritual classic Audi, Filia—he emerged completely vindicated and became the trusted spiritual mentor of St. Teresa of Ávila, St. John of God, St. Francis Borgia, and St. Peter of Alcántara.'
    ],
    whyChosen:
      'Proclaimed Doctor of the Church by Pope Benedict XVI at the opening of the Year of Faith (2012) as a luminous model of the New Evangelization, priestly sanctity, and Christ-centered preaching grounded in Scripture.',
    contributions: [
      'Authored Audi, Filia ("Listen, Daughter"), a masterwork of spiritual discernment and union with Christ Crucified.',
      'Drafted Memorials for the Council of Trent that directly shaped the Church’s landmark decrees establishing diocesan seminaries for priestly formation.',
      'Mentored an entire generation of Golden Age Spanish saints, including St. Teresa of Ávila and St. John of God.',
      'Left over 250 letters and profound treatises on the priesthood and the love of God.'
    ],
    majorWorks: [
      'Audi, Filia (Listen, Daughter)',
      'Treatises on the Priesthood & Memorials for the Council of Trent',
      'Treatise on the Love of God',
      'Epistolario Espiritual (Spiritual Letters)'
    ],
    notableQuote: {
      text: 'One single "Blessed be God" in times of adversity is worth more than a thousand acts of thanksgiving in times of prosperity.',
      source: 'Spiritual Letters'
    },
    patronage: ['Diocesan / Secular Clergy of Spain', 'Preachers', 'Seminary Formators']
  },
  {
    id: 'hildegard-of-bingen',
    orderNumber: 35,
    name: 'St. Hildegard of Bingen',
    honorificTitle: 'Sibyl of the Rhine & Prophetess of Creation',
    ecclesialState: 'Benedictine Abbess, Mystic, Composer & Polymath',
    tradition: 'West',
    isWoman: true,
    era: 'Medieval & Scholastic (10th–14th c.)',
    birthYearSort: 1098,
    lifespan: '1098 – 1179',
    feastDay: 'September 17',
    origin: 'Bermersheim / Rupertsberg (Bingen), Germany',
    proclaimedYear: 2012,
    proclaimedDate: 'October 7, 2012',
    proclaimingPope: 'Pope Benedict XVI',
    papalDocument: 'Apostolic Letter proclaiming St. Hildegard of Bingen Doctor of the Church (October 7, 2012)',
    biography: [
      'Tenth child of a noble Rhineland family, Hildegard was offered to God as a child under Bl. Jutta of Sponheim and later became Abbess, founding two vibrant Benedictine monasteries at Rupertsberg and Eibingen. From childhood she received luminous visions of the "Living Light," which she kept hidden until God commanded her at age forty-two to write them down.',
      'Approved by Pope Eugene III and St. Bernard of Clairvaux at the Synod of Trier (1147), she became an extraordinary spiritual counselor to Popes, Emperor Frederick Barbarossa, bishops, and ordinary people—even undertaking four public preaching tours across Germany in her sixties and seventies.'
    ],
    whyChosen:
      'Formally canonized (via equivalent canonization) and proclaimed the fourth woman Doctor of the Church by Pope Benedict XVI in 2012 for her sweeping theology of creation ("viriditas"—God’s life-giving greenness), sacred music, holistic medicine, and courageous prophetic witness.',
    contributions: [
      'Authored a monumental visionary trilogy (Scivias, Liber Vitae Meritorum, Liber Divinorum Operum) linking the Trinity, cosmos, human body, and Church.',
      'Composed over 70 hauntingly beautiful liturgical chants (Symphonia) and the Ordo Virtutum—the oldest surviving medieval morality play with music.',
      'Wrote pioneering treatises on natural history and holistic medicine (Physica and Causae et Curae).',
      'Spoke prophetically for clerical reform and the sacred dignity of God’s creation.'
    ],
    majorWorks: [
      'Scivias (Know the Ways of the Lord)',
      'Liber Divinorum Operum (Book of Divine Works)',
      'Symphonia Armonie Celestium Revelationum & Ordo Virtutum',
      'Physica & Causae et Curae (Natural Medicine)'
    ],
    notableQuote: {
      text: 'Glance at the sun. See the moon and the stars. Gaze at the beauty of earth’s greenings. Now, think: what delight God gives to humankind with all these things!',
      source: 'Book of Divine Works (Liber Divinorum Operum)'
    },
    patronage: ['Musicians & Composers', 'Writers', 'Naturalists & Herbalists', 'Linguists']
  },
  {
    id: 'gregory-of-narek',
    orderNumber: 36,
    name: 'St. Gregory of Narek',
    honorificTitle: 'Doctor of Mercy, Peace & Armenian Mysticism',
    ecclesialState: 'Armenian Monk, Priest & Poet',
    tradition: 'East',
    era: 'Medieval & Scholastic (10th–14th c.)',
    birthYearSort: 951,
    lifespan: 'c. 951 – 1003',
    feastDay: 'February 27',
    origin: 'Monastery of Narek, Vaspurakan (Historic Armenia)',
    proclaimedYear: 2015,
    proclaimedDate: 'April 12, 2015',
    proclaimingPope: 'Pope Francis',
    papalDocument: 'Papal Proclamation in St. Peter’s Basilica (April 12, 2015 — Divine Mercy Sunday)',
    biography: [
      'Entrusted as a boy with his brothers to the renowned Monastery of Narek on the southern shore of Lake Van, Gregory spent nearly his entire life there as a monk, priest, scholar, and master of sacred music and poetry.',
      'Revered for over a millennium by both the Armenian Catholic Church and the Armenian Apostolic Church as the "Watchful Angel in Human Form," he poured the deepest sorrows and hopes of sinful humanity into his masterpiece, the Book of Lamentations (Narek)—treasured in Armenian homes right beside the Bible.'
    ],
    whyChosen:
      'Proclaimed the 36th Doctor of the Church by Pope Francis on Divine Mercy Sunday (April 12, 2015) as an ecumenical bridge to the Armenian Christian heritage and a supreme teacher of contrition, Marian devotion, and boundless trust in the Divine Mercy of Christ.',
    contributions: [
      'Authored the Book of Lamentations (95 lyrical prayers "Speaking with God from the Depths of the Heart"), acclaimed as one of world literature’s summits of penitential mysticism.',
      'Bears glowing tenth-century witness to the holiness of the Mother of God, the Real Presence in the Eucharist, and the healing power of Confession.',
      'Wrote the first major Armenian commentary on the Song of Songs and luminous panegyrics on the Holy Cross and Apostles.',
      'Serves as a profound bridge of spiritual unity between the Catholic Church and the Armenian Apostolic Church.'
    ],
    majorWorks: [
      'Book of Lamentations (Matean Oghbergut’ean — 95 Prayers)',
      'Commentary on the Song of Songs',
      'Panegyric on the Blessed Virgin Mary & the Holy Cross',
      'Liturgical Odes (Taghs) & Melodies'
    ],
    notableQuote: {
      text: 'I do not despair of Your mercy, O Lord, for even if my sins are like the sands of the sea, Your compassion is an infinite ocean.',
      source: 'Book of Lamentations (Speaking with God from the Depths of the Heart)'
    },
    patronage: ['Armenia', 'Poets', 'Penitents & Those Seeking Mercy']
  },
  {
    id: 'irenaeus-of-lyons',
    orderNumber: 37,
    name: 'St. Irenaeus of Lyons',
    honorificTitle: 'Doctor Unitatis (Doctor of Unity)',
    ecclesialState: 'Bishop of Lyons, Martyr & Church Father',
    tradition: 'East',
    era: 'Patristic (2nd–8th c.)',
    birthYearSort: 130,
    lifespan: 'c. 130 – 202',
    feastDay: 'June 28',
    origin: 'Smyrna (Asia Minor) / Lyons, Gaul (France)',
    proclaimedYear: 2022,
    proclaimedDate: 'January 21, 2022',
    proclaimingPope: 'Pope Francis',
    papalDocument: 'Decree of Pope Francis (January 21, 2022) conferring the title Doctor Unitatis',
    biography: [
      'Born in Smyrna in Asia Minor, young Irenaeus sat at the feet of St. Polycarp—who himself had been a personal disciple of the Apostle St. John! Sent west as a missionary to Gaul, he became Bishop of Lyons in 177 after the bloody martyrdom of St. Pothinus and St. Blandina.',
      'True to his Greek name Eirenaios ("Peacemaker"), he bridged Eastern and Western Christianity, intervening with Pope St. Victor I to preserve communion during the Easter-date controversy while writing the earliest comprehensive refutation of Gnosticism.'
    ],
    whyChosen:
      'Proclaimed the 37th Doctor of the Church—with the special title Doctor Unitatis (Doctor of Unity)—by Pope Francis on January 21, 2022, honoring him as the first great systematic Catholic theologian, the earliest champion of Apostolic Succession and Roman Primacy, and a living bridge between East and West.',
    contributions: [
      'Authored Against Heresies (Adversus Haereses), dismantling Gnosticism by defending the goodness of creation, the unity of the Old and New Testaments, and the bodily Resurrection.',
      'Articulated the doctrine of Apostolic Succession and explicitly cited the Church of Rome as the standard with which "every Church must agree on account of its preeminent authority."',
      'Developed the theology of Recapitulation (all things summed up in Christ) and Mary as the New Eve ("the knot of Eve’s disobedience was untied by Mary’s obedience").',
      'Defended the fourfold Gospel canon (Matthew, Mark, Luke, and John) as early as AD 180.'
    ],
    majorWorks: [
      'Against Heresies (Adversus Haereses — 5 Books)',
      'Demonstration of the Apostolic Preaching (Epideixis)',
      'Letter to Pope St. Victor I (On Easter Unity)'
    ],
    notableQuote: {
      text: 'The glory of God is man fully alive; and the life of man is the vision of God.',
      source: 'Against Heresies, Book IV, Chapter 20:7'
    },
    patronage: ['Christian Unity & Ecumenism', 'Catechists', 'Lyons']
  },
  {
    id: 'john-henry-newman',
    orderNumber: 38,
    name: 'St. John Henry Newman',
    honorificTitle: 'Doctor of Conscience & Development of Doctrine (Co-Patron of Catholic Education)',
    ecclesialState: 'Cardinal, Oratorian Priest & Convert',
    tradition: 'West',
    era: 'Modern (19th–20th c.)',
    birthYearSort: 1801,
    lifespan: '1801 – 1890',
    feastDay: 'October 9',
    origin: 'London / Oxford / Birmingham, England',
    proclaimedYear: 2025,
    proclaimedDate: 'November 1, 2025',
    proclaimingPope: 'Pope Leo XIV',
    papalDocument: 'Solemn Proclamation by Pope Leo XIV in St. Peter’s Square on All Saints’ Day (November 1, 2025 — Jubilee of the World of Education), naming him 38th Doctor of the Church & Co-Patron of Catholic Education with St. Thomas Aquinas',
    biography: [
      'Born in London, John Henry Newman became the most brilliant Anglican priest, scholar, and preacher at Oxford University, leading the Oxford Movement to recover the Church’s patristic roots. Deep historical study of the Church Fathers led him to recognize that the Catholic Church of the nineteenth century was the living continuation of the Church of the Apostles and Councils—prompting his famous remark, "To be deep in history is to cease to be a Protestant."',
      'Received into full communion with the Catholic Church by Bl. Dominic Barberi on October 9, 1845, he was ordained a Catholic priest in Rome, established the Oratory of St. Philip Neri in England, founded the Catholic University of Ireland in Dublin, and was created a Cardinal by Pope Leo XIII in 1879. His motto—Cor ad cor loquitur ("Heart speaks to heart")—captured his lifelong devotion to truth and friendship in Christ.'
    ],
    whyChosen:
      'Proclaimed the 38th Doctor of the Universal Church—and Co-Patron of Catholic Education alongside St. Thomas Aquinas—by Pope Leo XIV on All Saints’ Day, November 1, 2025, recognizing how his prophetic insights on the organic development of doctrine, the primacy of truth-formed conscience, the role of the laity, and university education shaped Vatican II and illuminate the Church’s mission in the modern world.',
    contributions: [
      'Authored An Essay on the Development of Christian Doctrine (1845), explaining how revealed dogma grows organically over time without ever altering its apostolic essence.',
      'Defined conscience in his Letter to the Duke of Norfolk not as subjective whim, but as "the aboriginal Vicar of Christ"—echoing God’s objective truth within the human soul.',
      'Wrote The Idea of a University, the classic Catholic vision of liberal education integrating theology with all sciences and humanities.',
      'Championed an educated, faithful laity (On Consulting the Faithful in Matters of Doctrine) and wrote the timeless hymn "Lead, Kindly Light" and poem The Dream of Gerontius.'
    ],
    majorWorks: [
      'Apologia Pro Vita Sua',
      'An Essay on the Development of Christian Doctrine',
      'The Idea of a University',
      'An Essay in Aid of a Grammar of Assent & Parochial and Plain Sermons'
    ],
    notableQuote: {
      text: 'God has created me to do Him some definite service. He has committed some work to me which He has not committed to another. I have my mission.',
      source: 'Meditations and Devotions (March 7, 1848)'
    },
    patronage: ['Catholic Education (Co-Patron with St. Thomas Aquinas)', 'Converts', 'University Students', 'Newman Centers']
  },
];

export interface PapalSelectionGroup {
  pope: string;
  reign: string;
  historicalContext: string;
  doctorIds: string[];
}

export const PAPAL_SELECTION_GROUPS: PapalSelectionGroup[] = [
  {
    pope: 'Pope Boniface VIII',
    reign: '1294–1303',
    historicalContext:
      'Formally established the liturgical rank of the original Four Great Latin Doctors in his Liber Sextus (1298), creating the historical foundation for the universal title.',
    doctorIds: ['gregory-the-great', 'ambrose-of-milan', 'augustine-of-hippo', 'jerome'],
  },
  {
    pope: 'Pope St. Pius V',
    reign: '1566–1572',
    historicalContext:
      'Implementing the Council of Trent, he proclaimed St. Thomas Aquinas the fifth Latin Doctor (1567) and confirmed the Four Great Eastern Doctors in the reformed Roman Breviary (1568).',
    doctorIds: [
      'thomas-aquinas',
      'john-chrysostom',
      'basil-the-great',
      'gregory-of-nazianzus',
      'athanasius-of-alexandria',
    ],
  },
  {
    pope: 'Pope Sixtus V',
    reign: '1585–1590',
    historicalContext:
      'A Conventual Franciscan, he elevated the Seraphic Doctor St. Bonaventure (1588) to stand beside St. Thomas Aquinas as twin pillars of Scholastic theology.',
    doctorIds: ['bonaventure'],
  },
  {
    pope: 'Pope Clement XI',
    reign: '1700–1721',
    historicalContext:
      'Honored St. Anselm of Canterbury (1720), pioneer of "faith seeking understanding" and the Scholastic synthesis.',
    doctorIds: ['anselm-of-canterbury'],
  },
  {
    pope: 'Pope Innocent XIII',
    reign: '1721–1724',
    historicalContext:
      'Proclaimed St. Isidore of Seville (1722), recognizing Spain’s great encyclopedic bishop and father of cathedral seminaries.',
    doctorIds: ['isidore-of-seville'],
  },
  {
    pope: 'Pope Benedict XIII',
    reign: '1724–1730',
    historicalContext:
      'Elevated St. Peter Chrysologus (1729), extolling concise, deeply scriptural pastoral preaching.',
    doctorIds: ['peter-chrysologus'],
  },
  {
    pope: 'Pope Benedict XIV',
    reign: '1740–1758',
    historicalContext:
      'Codified the three canonical requirements for Doctors of the Church and proclaimed Pope St. Leo the Great (1754) for his Christology and defense of Petrine primacy.',
    doctorIds: ['leo-the-great'],
  },
  {
    pope: 'Pope Leo XII',
    reign: '1823–1829',
    historicalContext:
      'Proclaimed St. Peter Damian (1828) to inspire clerical holiness and monastic renewal in post-Napoleonic Europe.',
    doctorIds: ['peter-damian'],
  },
  {
    pope: 'Pope Pius VIII',
    reign: '1829–1830',
    historicalContext:
      'Honored St. Bernard of Clairvaux (1830) as Doctor Mellifluus, the honey-sweet herald of divine love and Marian intercession.',
    doctorIds: ['bernard-of-clairvaux'],
  },
  {
    pope: 'Pope Pius IX',
    reign: '1846–1878',
    historicalContext:
      'Named three major Doctors during the era of the First Vatican Council—defending Christ’s divinity (Hilary), merciful moral theology (Alphonsus Liguori), and lay holiness (Francis de Sales).',
    doctorIds: ['hilary-of-poitiers', 'alphonsus-liguori', 'francis-de-sales'],
  },
  {
    pope: 'Pope Leo XIII',
    reign: '1878–1903',
    historicalContext:
      'A champion of Eastern Catholic heritage, patristic revival, and historical scholarship, he added four great Fathers spanning East and West (1882–1899).',
    doctorIds: ['cyril-of-alexandria', 'cyril-of-jerusalem', 'john-of-damascus', 'bede-the-venerable'],
  },
  {
    pope: 'Pope Benedict XV',
    reign: '1914–1922',
    historicalContext:
      'Elevated St. Ephrem the Syrian (1920), the sole Deacon among the Doctors, honoring Syriac Christian spirituality and unity after World War I.',
    doctorIds: ['ephrem-the-syrian'],
  },
  {
    pope: 'Pope Pius XI',
    reign: '1922–1939',
    historicalContext:
      'Proclaimed four Doctors (1925–1931) uniting Catholic catechesis, mystical theology, apologetics, and harmony between faith and natural science.',
    doctorIds: ['peter-canisius', 'john-of-the-cross', 'robert-bellarmine', 'albert-the-great'],
  },
  {
    pope: 'Pope Pius XII',
    reign: '1939–1958',
    historicalContext:
      'Honored St. Anthony of Padua as the Evangelical Doctor (1946) for his biblical preaching and spiritual renewal.',
    doctorIds: ['anthony-of-padua'],
  },
  {
    pope: 'Pope St. John XXIII',
    reign: '1958–1963',
    historicalContext:
      'Named St. Lawrence of Brindisi the Apostolic Doctor (1959) on the eve of the Second Vatican Council.',
    doctorIds: ['lawrence-of-brindisi'],
  },
  {
    pope: 'Pope St. Paul VI',
    reign: '1963–1978',
    historicalContext:
      'Opened a historic chapter in 1970 by proclaiming the first two Women Doctors of the Church: St. Teresa of Ávila and St. Catherine of Siena.',
    doctorIds: ['teresa-of-avila', 'catherine-of-siena'],
  },
  {
    pope: 'Pope St. John Paul II',
    reign: '1978–2005',
    historicalContext:
      'Proclaimed St. Thérèse of Lisieux (1997) the youngest Doctor of the Church for her universal Gospel message of the "Little Way" of love.',
    doctorIds: ['therese-of-lisieux'],
  },
  {
    pope: 'Pope Benedict XVI',
    reign: '2005–2013',
    historicalContext:
      'At the opening of the Year of Faith (2012), he elevated St. John of Ávila and St. Hildegard of Bingen to guide priestly renewal and creation-centered mysticism.',
    doctorIds: ['john-of-avila', 'hildegard-of-bingen'],
  },
  {
    pope: 'Pope Francis',
    reign: '2013–2025',
    historicalContext:
      'Highlighted Divine Mercy and East–West Christian unity by proclaiming St. Gregory of Narek (2015) and St. Irenaeus of Lyons as Doctor of Unity (2022).',
    doctorIds: ['gregory-of-narek', 'irenaeus-of-lyons'],
  },
  {
    pope: 'Pope Leo XIV',
    reign: '2025–Present',
    historicalContext:
      'On All Saints’ Day (November 1, 2025), during the Jubilee of the World of Education, he proclaimed St. John Henry Newman the 38th Doctor of the Church and Co-Patron of Catholic Education alongside St. Thomas Aquinas.',
    doctorIds: ['john-henry-newman'],
  },
];
