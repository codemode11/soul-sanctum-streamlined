import type { CanonHistorySection, SalvationHistoryEra } from './types';

export const CANON_HISTORY_SECTIONS: CanonHistorySection[] = [
  {
    number: 'I',
    period: 'c. 250 BC – AD 33',
    title: 'The Septuagint & the Bible of Jesus and the Apostles',
    subtitle: 'How the Greek Old Testament shaped the living Scriptures of the early Church',
    body: [
      'Before the birth of Christ, the sacred writings of Israel circulated in two complementary streams: the Hebrew scrolls preserved in Judea and the Greek translation known as the Septuagint (abbreviated LXX), completed in Alexandria between the third and first centuries BC. The Septuagint gathered not only the Law and the Prophets, but also seven late Second Temple works—Tobit, Judith, Wisdom, Sirach (Ecclesiasticus), Baruch, 1 and 2 Maccabees—along with the Greek portions of Esther and Daniel.',
      'When the Apostles carried the Gospel across the Mediterranean world, the Septuagint was their Bible. Out of roughly three hundred fifty Old Testament quotations in the New Testament, more than two-thirds follow the wording of the Septuagint. Hebrews 11:35 directly echoes the martyrdom of the seven brothers in 2 Maccabees 7; Matthew 27:43 and Wisdom 2:18 share the same Greek mockery of the righteous Son of God; and the Epistle of James draws deeply upon Sirach and Wisdom.',
      'Crucially, first-century Judaism did not yet possess a single closed, universally fixed Old Testament list: the Sadducees accepted only the five books of Moses, the Pharisees held a narrower Hebrew collection, the Essenes at Qumran preserved Hebrew and Aramaic fragments of Tobit, Sirach, and the Letter of Jeremiah alongside Isaiah, and Diaspora synagogues read the wider Alexandrian Septuagint. The Church inherited the Bible that Christ and His Apostles actually prayed and cited.'
    ],
    keyFact: 'Dead Sea Scrolls discovered at Qumran (1947–1956) unearthed ancient Hebrew and Aramaic manuscripts of Sirach, Tobit, and Baruch 6—confirming that these Deuterocanonical books were treasured in Judea long before Christianity.',
    imageSlug: 'canon-dead-sea-scrolls',
    imageWikiTitle: 'Great Isaiah Scroll',
    imageTitle: 'The Great Isaiah Scroll (1QIsaᵃ), Qumran Cave 1, c. 125 BC',
    imageAttribution: 'Shrine of the Book, Israel Museum, Jerusalem (Public Domain)',
    imageMedium: 'Artifact & Manuscript'
  },
  {
    number: 'II',
    period: 'AD 33 – AD 350',
    title: 'Apostolic Tradition, New Testament Manuscripts & Early Fathers',
    subtitle: 'How the Church discerned the twenty-seven inspired books of the New Covenant',
    body: [
      'Jesus did not hand His Apostles a bound leather volume; He founded a living Church built upon Peter and the Twelve, promising the Holy Spirit to guide them into all truth (Jn 16:13). Between roughly AD 49 and AD 95, Apostles and apostolic companions composed Gospels, letters to local churches, the Acts of the Apostles, and the Apocalypse—each written inside the worshipping life of the Church to be read aloud during the Eucharistic liturgy.',
      'During the second and third centuries, counterfeit writings such as the Gospel of Thomas, the Gospel of Judas, and the Gospel of Peter appeared among Gnostic sects, forcing bishops to clarify which texts truly belonged to the liturgical canon. Three Apostolic criteria governed discernment: Apostolic origin (written by an Apostle or close associate like Mark or Luke), orthodoxy (harmony with the Rule of Faith handed down orally), and catholicity (liturgical reading across the universal Church from Rome and Antioch to Alexandria and Carthage).',
      'Early Fathers already witness to both Testaments: St. Clement of Rome (c. AD 96) quotes Judith and Wisdom alongside Paul; St. Irenaeus of Lyons (c. AD 180) defends the fourfold Gospel and quotes Baruch and Daniel’s Susanna; the Muratorian Fragment (c. AD 170) lists nearly all New Testament books together with the Wisdom of Solomon; and St. Athanasius of Alexandria’s 39th Festal Letter (AD 367) names all 27 New Testament books for the first time in a single surviving register.'
    ],
    keyFact: 'Codex Vaticanus (c. AD 325–350), preserved in the Vatican Apostolic Library since at least the fifteenth century, is one of the oldest complete Bibles on earth—and includes the Deuterocanonical books woven directly into its Old Testament.',
    imageSlug: 'canon-codex-vaticanus',
    imageWikiTitle: 'Codex Vaticanus',
    imageTitle: 'Codex Vaticanus (Vat. gr. 1209), Uncial Greek Manuscript, 4th Century',
    imageAttribution: 'Biblioteca Apostolica Vaticana, Vatican City (Public Domain)',
    imageMedium: 'Artifact & Manuscript'
  },
  {
    number: 'III',
    period: 'AD 382 – AD 419',
    title: 'Rome, Hippo, Carthage & St. Jerome’s Latin Vulgate',
    subtitle: 'The decisive councils that fixed the 73-book Christian Bible',
    body: [
      'After the Peace of Constantine ended Roman persecution, regional councils under papal authority formally settled the boundaries of the Christian Bible. In AD 382, Pope St. Damasus I presided over the Council of Rome, issuing a canonical list of 46 Old Testament books and 27 New Testament books—the exact 73 books printed in every Catholic Bible today.',
      'The North African councils, guided by St. Augustine of Hippo, ratified and promulgated this identical 73-book canon at the Synod of Hippo (AD 393), the Third Council of Carthage (AD 397), and the Council of Carthage (AD 419), explicitly submitting their decree to “the Church across the sea”—the Bishop of Rome—for universal confirmation. Pope St. Innocent I confirmed the exact same 73-book list in his letter Consulenti tibi to Bishop Exsuperius of Toulouse in AD 405.',
      'Simultaneously, Pope Damasus commissioned St. Jerome, the greatest biblical linguist of antiquity, to produce a unified Latin translation from the ancient Hebrew and Greek texts. Working in a Bethlehem cave beside the Basilica of the Nativity, Jerome completed the Latin Vulgate (Biblia Vulgata). Though Jerome personally favored the narrower Hebrew list in scholarly prefaces, he humbly submitted to the Church’s judgment and translated Tobit, Judith, and the full ecclesiastical canon.'
    ],
    keyFact: 'For over eleven centuries—from the Council of Rome in AD 382 until the sixteenth-century Reformation—all Western Christians read the exact same 73-book Bible ratified by Pope Damasus, St. Augustine, and the Councils of Hippo and Carthage.',
    imageSlug: 'canon-st-jerome',
    imageWikiTitle: 'Saint Jerome Writing (Caravaggio, Rome)',
    imageTitle: 'Saint Jerome Writing (c. 1605–1606), Oil on Canvas by Caravaggio',
    imageAttribution: 'Galleria Borghese, Rome (Public Domain)',
    imageMedium: 'Painting'
  },
  {
    number: 'IV',
    period: 'AD 1442 – Present',
    title: 'Florence, Trent, Dei Verbum & the Four Senses of Scripture',
    subtitle: 'Dogmatic definition of the 73-book canon and how Catholics read Sacred Scripture',
    body: [
      'When the Ecumenical Council of Florence met in 1442 to heal East-West division, its Bull of Union Cantate Domino solemnly repeated the 73-book canon received from antiquity. A century later, Martin Luther moved the seven Deuterocanonical books—plus Esther’s and Daniel’s Greek sections—into a separate appendix (“Apocrypha”), and even questioned Hebrews, James, Jude, and Revelation. In response, the Ecumenical Council of Trent (Fourth Session, April 8, 1546) dogmatically defined the complete 73-book canon as inspired by God and equal in reverence.',
      'The Second Vatican Council’s Dogmatic Constitution on Divine Revelation, Dei Verbum (1965), illuminated the harmony of Scripture, Sacred Tradition, and the Magisterium: “Sacred Tradition and Sacred Scripture form one sacred deposit of the word of God, committed to the Church” (DV 10). God is the primary Author of Scripture, working through human authors in their real languages, literary genres, and historical cultures without error in all that He asserts for our salvation.',
      'Guided by the Catechism of the Catholic Church (CCC 115–119), Catholics read every page through the Four Senses of Scripture: the Literal sense (what the human author intended through words, idiom, and genre) and three Spiritual senses grounded in Christ—the Allegorical (how Old Testament events signify Christ and the Church), the Moral (how Scripture guides upright living), and the Anagogical (how sacred signs point toward eternal glory in heaven).'
    ],
    keyFact: 'Because the Church preceded the New Testament and discerned the canon under the Holy Spirit, St. Augustine famously declared: “I would not believe the Gospel, had not the authority of the Catholic Church moved me” (Contra Epistolam Manichaei 5.6).',
    imageSlug: 'canon-council-trent',
    imageWikiTitle: 'Council of Trent',
    imageTitle: 'The Council of Trent in Session at Santa Maria Maggiore, 16th-Century Painting',
    imageAttribution: 'Museo Diocesano Tridentino / Public Domain Archive',
    imageMedium: 'Painting'
  }
];

export const FOUR_SENSES_OF_SCRIPTURE = [
  {
    name: '1. The Literal Sense',
    latin: 'Sensus Litteralis',
    summary:
      'The foundational meaning conveyed directly by the inspired words according to literary genre, historical context, and Hebrew or Greek idiom (CCC 116). All spiritual senses rest upon it.'
  },
  {
    name: '2. The Allegorical Sense',
    latin: 'Sensus Allegoricus',
    summary:
      'Recognizes the deeper Christological and ecclesial significance of events—such as the Crossing of the Red Sea prefiguring Christian Baptism and the Passover Lamb prefiguring Christ’s Sacrifice (CCC 117).'
  },
  {
    name: '3. The Moral Sense',
    latin: 'Sensus Moralis',
    summary:
      'Draws out how the events and precepts of Scripture instruct our conscience and shape just, charitable action in daily life (“written for our instruction,” 1 Cor 10:11).'
  },
  {
    name: '4. The Anagogical Sense',
    latin: 'Sensus Anagogicus',
    summary:
      'Lifts the mind toward eternity, seeing earthly realities like Jerusalem, the Temple, and the Sabbath as luminous signs of our heavenly homeland and the Marriage Supper of the Lamb.'
  }
];

export const SALVATION_HISTORY_ERAS: SalvationHistoryEra[] = [
  {
    period: 1,
    name: 'Early World',
    dateRange: 'Creation – c. 2000 BC',
    booksRange: 'Genesis 1–11',
    covenantMediator: 'Adam & Noah',
    summary: 'Creation of cosmos and humanity, the Fall and Protoevangelium (Gen 3:15), the Flood, Noahic Covenant, and Babel.',
    keyMilestone: 'First promise of a Redeemer born of the Woman (Gen 3:15)',
    color: '#0F766E',
    tint: '#F0FDFA',
    borderColor: '#0F766E',
    textColor: '#0F766E',
    onColor: '#FFFFFF'
  },
  {
    period: 2,
    name: 'The Patriarchs',
    dateRange: 'c. 2000 – 1650 BC',
    booksRange: 'Genesis 12–50 · Job',
    covenantMediator: 'Abraham, Isaac & Jacob',
    summary: 'God swears a threefold oath to Abraham—land, royal dynasty, and worldwide blessing—passed through Isaac, Jacob (Israel), and Joseph in Egypt.',
    keyMilestone: 'Abrahamic Covenant & binding of Isaac on Mount Moriah (Gen 22)',
    color: '#881337',
    tint: '#FFF1F2',
    borderColor: '#881337',
    textColor: '#881337',
    onColor: '#FFFFFF'
  },
  {
    period: 3,
    name: 'Egypt & Exodus',
    dateRange: 'c. 1446 / 1280 BC',
    booksRange: 'Exodus · Leviticus',
    covenantMediator: 'Moses & Aaron',
    summary: 'Deliverance through the Passover Lamb and Red Sea, Sinai Ten Commandments, Tabernacle worship, and Levitical priesthood.',
    keyMilestone: 'Passover sacrifice & the Covenant at Mount Sinai (Ex 12, 19–24)',
    color: '#B91C1C',
    tint: '#FEF2F2',
    borderColor: '#B91C1C',
    textColor: '#B91C1C',
    onColor: '#FFFFFF'
  },
  {
    period: 4,
    name: 'Desert Wanderings',
    dateRange: '40 Years in Sinai',
    booksRange: 'Numbers · Deuteronomy',
    covenantMediator: 'Moses',
    summary: 'Testing in the wilderness, the bronze serpent, and Moses’ farewell covenant renewal on the plains of Moab overlooking Canaan.',
    keyMilestone: 'Bronze serpent lifted up (Num 21) & the Shema (Deut 6:4)',
    color: '#92400E',
    tint: '#FEF3C7',
    borderColor: '#92400E',
    textColor: '#92400E',
    onColor: '#FFFFFF'
  },
  {
    period: 5,
    name: 'Conquest & Judges',
    dateRange: 'c. 1240 – 1050 BC',
    booksRange: 'Joshua · Judges · Ruth',
    covenantMediator: 'Joshua & the Judges',
    summary: 'Crossing the Jordan, inheriting the Promised Land, cycles of apostasy and deliverance, and Ruth’s faithful lineage toward David.',
    keyMilestone: 'Ark crosses the Jordan into Canaan; Moabite Ruth enters David’s line',
    color: '#3F6212',
    tint: '#F7FEE7',
    borderColor: '#3F6212',
    textColor: '#3F6212',
    onColor: '#FFFFFF'
  },
  {
    period: 6,
    name: 'The Royal Kingdom',
    dateRange: 'c. 1050 – 930 BC',
    booksRange: '1–2 Samuel · 1 Kgs 1–11 · 1–2 Chr · Psalms–Song · Wisdom · Sirach',
    covenantMediator: 'King David & Solomon',
    summary: 'Jerusalem becomes the city of God; God promises David an everlasting throne (2 Sam 7); Solomon builds the First Temple; Israel’s wisdom and liturgy flower.',
    keyMilestone: 'Davidic Covenant of an eternal royal Son (2 Sam 7:12–16)',
    color: '#6B21A8',
    tint: '#FAF5FF',
    borderColor: '#6B21A8',
    textColor: '#6B21A8',
    onColor: '#FFFFFF'
  },
  {
    period: 7,
    name: 'The Divided Kingdom',
    dateRange: '930 – 722 BC',
    booksRange: '1 Kgs 12–2 Kgs 17 · Hosea · Joel · Amos · Obadiah · Jonah · Micah · Isaiah',
    covenantMediator: 'Elijah, Elisha & Classical Prophets',
    summary: 'The kingdom splits into Israel (north) and Judah (south); prophets denounce idolatry and foretell a Virgin-born Emmanuel and Suffering Servant.',
    keyMilestone: 'Assyria conquers northern Israel (722 BC); Isaiah prophesies Emmanuel',
    color: '#18181B',
    tint: '#F4F4F5',
    borderColor: '#18181B',
    textColor: '#18181B',
    onColor: '#FFFFFF'
  },
  {
    period: 8,
    name: 'Exile in Babylon',
    dateRange: '587 – 538 BC',
    booksRange: '2 Kgs 18–25 · Jeremiah · Lamentations · Baruch · Ezekiel · Daniel · Nahum–Zephaniah · Tobit · Judith',
    covenantMediator: 'Jeremiah, Ezekiel & Daniel',
    summary: 'Jerusalem and Solomon’s Temple fall to Babylon (587 BC); prophets promise a New Covenant written on hearts and a heavenly Son of Man.',
    keyMilestone: 'New Covenant promised (Jer 31:31) & vision of the Son of Man (Dan 7:13)',
    color: '#1D4ED8',
    tint: '#EFF6FF',
    borderColor: '#1D4ED8',
    textColor: '#1D4ED8',
    onColor: '#FFFFFF'
  },
  {
    period: 9,
    name: 'Return & Restoration',
    dateRange: '538 – 430 BC',
    booksRange: 'Ezra · Nehemiah · Esther · Haggai · Zechariah · Malachi',
    covenantMediator: 'Ezra, Nehemiah & Post-Exilic Prophets',
    summary: 'Cyrus decrees the return; the Second Temple and Jerusalem’s walls rise; Malachi foretells a pure Gentile offering from east to west.',
    keyMilestone: 'Second Temple consecrated (516 BC); universal pure sacrifice foretold (Mal 1:11)',
    color: '#FACC15',
    tint: '#FEFCE8',
    borderColor: '#CA8A04',
    textColor: '#854D0E',
    onColor: '#1C1917'
  },
  {
    period: 10,
    name: 'Maccabean Revolt',
    dateRange: '167 – 63 BC',
    booksRange: '1 Maccabees · 2 Maccabees',
    covenantMediator: 'Judas Maccabeus & the Martyrs',
    summary: 'Antiochus IV desecrates the Temple; faithful Jews defend the Law, rededicate the altar (Hanukkah), confess bodily resurrection, and pray for the dead.',
    keyMilestone: 'Rededication of the Temple (164 BC) & prayer for fallen soldiers (2 Macc 12)',
    color: '#EA580C',
    tint: '#FFF7ED',
    borderColor: '#EA580C',
    textColor: '#C2410C',
    onColor: '#FFFFFF'
  },
  {
    period: 11,
    name: 'Messianic Fulfillment',
    dateRange: 'c. 6 BC – AD 33',
    booksRange: 'Matthew · Mark · Luke · John',
    covenantMediator: 'Jesus Christ, Son of God',
    summary: 'The Eternal Word becomes flesh of the Virgin Mary, proclaims the Kingdom, institutes the Eucharist and Petrine primacy, dies on Calvary, and rises on the third day.',
    keyMilestone: 'Incarnation, Last Supper, Crucifixion, and Resurrection of Jesus Christ',
    color: '#A17404',
    tint: '#FAF3D6',
    borderColor: '#855E03',
    textColor: '#785302',
    onColor: '#FFFFFF'
  },
  {
    period: 12,
    name: 'The Church & Eternal Glory',
    dateRange: 'AD 33 – Consummation',
    booksRange: 'Acts · Romans – Jude · Revelation',
    covenantMediator: 'The Apostles & the Holy Spirit',
    summary: 'Pentecost launches the Catholic Church to all nations; Apostolic letters unpack grace, sacraments, and charity; Revelation unveils the Lamb’s heavenly liturgy and New Jerusalem.',
    keyMilestone: 'Pentecost, universal mission to Rome, and the New Heaven and New Earth',
    color: '#FFFFFF',
    tint: '#FFFFFF',
    borderColor: '#78716C',
    textColor: '#3F3A34',
    onColor: '#1C1917'
  }
];

export function getSalvationEra(period: number): SalvationHistoryEra {
  return (
    SALVATION_HISTORY_ERAS.find((e) => e.period === period) ||
    SALVATION_HISTORY_ERAS[0]
  );
}
