export type KoineCategory =
  | 'all'
  | 'eucharist'
  | 'christology'
  | 'mary-saints'
  | 'church'
  | 'sacraments'
  | 'scripture'
  | 'worship';

export type PronunciationSystem = 'koine1st' | 'ecclesiastical' | 'erasmian';

export interface GreekSyllable {
  greek: string;
  koine: string;
  ecclesiastical: string;
  stressed: boolean;
}

export interface KoineGreekWord {
  id: string;
  greek: string;
  monotonicGreek: string;
  transliteration: string;
  strongs: string;
  category: Exclude<KoineCategory, 'all'>;
  categoryLabel: string;
  partOfSpeech: string;
  gloss: string;
  syllables: GreekSyllable[];
  pronunciations: {
    koine1st: {
      ipa: string;
      respelling: string;
      ttsPrompt: string;
    };
    ecclesiastical: {
      ipa: string;
      respelling: string;
      ttsText: string;
    };
    erasmian: {
      ipa: string;
      respelling: string;
    };
  };
  pronunciationTip: string;
  catholicSignificance: string;
  scriptureRef: string;
  scriptureGreek: string;
  scriptureGreekMonotonic: string;
  scriptureEnglish: string;
  catechismRefs: string[];
  liturgicalConnection: string;
}

export interface GreekAlphabetItem {
  upper: string;
  lower: string;
  name: string;
  greekName: string;
  koineSound: string;
  ecclesiasticalSound: string;
  ipaKoine: string;
  exampleGreek: string;
  exampleGloss: string;
  ttsSample: string;
}

export interface GreekSoundRule {
  id: string;
  symbol: string;
  title: string;
  koineValue: string;
  ecclesiasticalValue: string;
  explanation: string;
  exampleGreek: string;
  exampleRespelling: string;
  ttsSample: string;
}

export const KOINE_CATEGORIES: { id: KoineCategory; label: string }[] = [
  { id: 'all', label: 'All Words' },
  { id: 'eucharist', label: 'Eucharist & Liturgy' },
  { id: 'christology', label: 'Christology & Trinity' },
  { id: 'mary-saints', label: 'Mary & the Saints' },
  { id: 'church', label: 'Church & Authority' },
  { id: 'sacraments', label: 'Sacraments & Grace' },
  { id: 'scripture', label: 'Scripture & Salvation' },
  { id: 'worship', label: 'Worship & Eschatology' },
];

export const PRONUNCIATION_SYSTEM_META: Record<
  PronunciationSystem,
  { name: string; shortName: string; era: string; summary: string }
> = {
  koine1st: {
    name: '1st-Century Historical Koine',
    shortName: '1st-Century Koine',
    era: 'c. AD 30–100 (Apostolic Era)',
    summary:
      'Reconstructed Imperial Koine (Kantor / Buth) reflecting how Jesus’s Apostles, St. Paul, and St. Luke actually spoke Greek: rough breathing h-, distinct rounded υ/οι (/y/), close-mid η (/eː/), and natural stress accents.',
  },
  ecclesiastical: {
    name: 'Ecclesiastical / Liturgical Greek',
    shortName: 'Ecclesiastical Greek',
    era: 'Byzantine & Living Church Tradition',
    summary:
      'The unbroken living pronunciation of the Greek-speaking Christian East used in the Divine Liturgy today: voiced fricatives β/γ/δ (/v, ɣ, ð/), silent breathings, and unified /i/ vowels (η, ι, υ, ει, οι).',
  },
  erasmian: {
    name: 'Seminary Academic (Erasmian)',
    shortName: 'Seminary Erasmian',
    era: '16th-Century Western Classroom Standard',
    summary:
      'Standard Western seminary convention (Mounce, Zerwick, Croy) assigning each Greek letter and diphthong a distinct sound to help English-speaking students memorize spelling and morphology.',
  },
};

export const KOINE_GREEK_WORDS: KoineGreekWord[] = [
  // =========================================================================
  // 1. EUCHARIST & LITURGY
  // =========================================================================
  {
    id: 'eucharistia',
    greek: 'Εὐχαριστία',
    monotonicGreek: 'Ευχαριστία',
    transliteration: 'Eucharistía',
    strongs: 'G2169',
    category: 'eucharist',
    categoryLabel: 'Eucharist & Liturgy',
    partOfSpeech: 'Noun (fem.)',
    gloss: 'Thanksgiving; the Holy Eucharist',
    syllables: [
      { greek: 'Εὐ', koine: 'ef', ecclesiastical: 'ef', stressed: false },
      { greek: 'χα', koine: 'kha', ecclesiastical: 'kha', stressed: false },
      { greek: 'ρι', koine: 'ree', ecclesiastical: 'ree', stressed: false },
      { greek: 'στί', koine: 'STEE', ecclesiastical: 'STEE', stressed: true },
      { greek: 'α', koine: 'ah', ecclesiastical: 'ah', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/eɸ.kʰa.risˈti.a/',
        respelling: 'ef-kha-ree-STEE-ah',
        ttsPrompt: 'ef-kha-ree-STEE-ah',
      },
      ecclesiastical: {
        ipa: '/ef.xa.riˈsti.a/',
        respelling: 'ef-kha-ree-STEE-ah',
        ttsText: 'Ευχαριστία',
      },
      erasmian: {
        ipa: '/eu.kʰa.risˈti.a/',
        respelling: 'yoo-kha-ris-TEE-ah',
      },
    },
    pronunciationTip:
      'Before the voiceless χ (chi), the diphthong εὐ is pronounced “ef” (not “yoo”). The acute accent falls on the second-to-last syllable (-STEE-).',
    catholicSignificance:
      'From the verb eucharistéō (“to give thanks”), used by the Evangelists and St. Paul at the Last Supper (Lk 22:19; 1 Cor 11:24). By AD 107 St. Ignatius of Antioch already calls the consecrated Body and Blood simply “the Eucharist.”',
    scriptureRef: 'Luke 22:19',
    scriptureGreek: 'καὶ λαβὼν ἄρτον εὐχαριστήσας ἔκλασεν',
    scriptureGreekMonotonic: 'και λαβών άρτον ευχαριστήσας έκλασεν',
    scriptureEnglish: 'And he took bread, and when he had given thanks he broke it.',
    catechismRefs: ['CCC 1328', 'CCC 1359'],
    liturgicalConnection: 'The Eucharist — “source and summit of the Christian life” (LG 11); Preface dialogue: “Let us give thanks to the Lord our God.”',
  },
  {
    id: 'anamnesis',
    greek: 'Ἀνάμνησις',
    monotonicGreek: 'Ανάμνησις',
    transliteration: 'Anámnēsis',
    strongs: 'G364',
    category: 'eucharist',
    categoryLabel: 'Eucharist & Liturgy',
    partOfSpeech: 'Noun (fem.)',
    gloss: 'Sacramental memorial; making present in worship',
    syllables: [
      { greek: 'Ἀ', koine: 'ah', ecclesiastical: 'ah', stressed: false },
      { greek: 'νά', koine: 'NAH', ecclesiastical: 'NAH', stressed: true },
      { greek: 'μνη', koine: 'mneh', ecclesiastical: 'mnee', stressed: false },
      { greek: 'σις', koine: 'sis', ecclesiastical: 'sees', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/aˈnam.neː.sis/',
        respelling: 'ah-NAHM-neh-sis',
        ttsPrompt: 'ah-NAHM-nay-sis',
      },
      ecclesiastical: {
        ipa: '/aˈnam.ni.sis/',
        respelling: 'ah-NAHM-nee-sees',
        ttsText: 'Ανάμνησις',
      },
      erasmian: {
        ipa: '/aˈnam.neː.sis/',
        respelling: 'ah-NAHM-nay-sis',
      },
    },
    pronunciationTip:
      'Stress falls firmly on the second syllable (-NAHM-). In 1st-century Koine, η sounds like a long “eh/ay,” shifting to “ee” in Ecclesiastical Greek.',
    catholicSignificance:
      'Far deeper than mere mental recollection: in the Septuagint, anámnēsis translates Hebrew zikkaron—a liturgical memorial sacrifice before God (Lev 24:7; Num 10:10). When Jesus commands, “Do this in anámnēsis of me,” He institutes a sacramental memorial that makes His one Calvary sacrifice truly present.',
    scriptureRef: '1 Corinthians 11:24',
    scriptureGreek: 'τοῦτο ποιεῖτε εἰς τὴν ἐμὴν ἀνάμνησιν',
    scriptureGreekMonotonic: 'τούτο ποιείτε εις την εμήν ανάμνησιν',
    scriptureEnglish: 'Do this in remembrance [anamnesis] of me.',
    catechismRefs: ['CCC 1362', 'CCC 1363', 'CCC 1364'],
    liturgicalConnection: 'The Eucharistic Prayer’s Anamnesis immediately following the Consecration: “Therefore, O Lord, as we celebrate the memorial...”',
  },
  {
    id: 'trogo',
    greek: 'Τρώγω',
    monotonicGreek: 'Τρώγω',
    transliteration: 'Trṓgō',
    strongs: 'G5176',
    category: 'eucharist',
    categoryLabel: 'Eucharist & Liturgy',
    partOfSpeech: 'Verb (pres. act.)',
    gloss: 'To chew, gnaw, eat audibly and literally',
    syllables: [
      { greek: 'Τρώ', koine: 'TROH', ecclesiastical: 'TROH', stressed: true },
      { greek: 'γω', koine: 'goh', ecclesiastical: 'ghoh', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/ˈtro.go/',
        respelling: 'TROH-goh',
        ttsPrompt: 'TROH-goh',
      },
      ecclesiastical: {
        ipa: '/ˈtro.ɣo/',
        respelling: 'TROH-ghoh',
        ttsText: 'Τρώγω',
      },
      erasmian: {
        ipa: '/ˈtrɔː.ɡɔː/',
        respelling: 'TROH-goh',
      },
    },
    pronunciationTip:
      'Roll the ρ (rho) lightly. The first syllable carries the stress; in Ecclesiastical Greek, the intervocalic γ softens to a gentle voiced velar fricative (gh).',
    catholicSignificance:
      'When listeners object to Jesus saying “eat my flesh” (using the normal verb phagō in Jn 6:51–52), Jesus does NOT soften His words into a metaphor—He intensifies them four times by switching to trṓgō (“chew/gnaw” my flesh, Jn 6:54–58), confirming the literal Real Presence in the Eucharist.',
    scriptureRef: 'John 6:54',
    scriptureGreek: 'ὁ τρώγων μου τὴν σάρκα καὶ πίνων μου τὸ αἷμα ἔχει ζωὴν αἰώνιον',
    scriptureGreekMonotonic: 'ο τρώγων μου την σάρκα και πίνων μου το αίμα έχει ζωήν αιώνιον',
    scriptureEnglish: 'He who eats [chews] my flesh and drinks my blood has eternal life.',
    catechismRefs: ['CCC 1338', 'CCC 1384'],
    liturgicalConnection: 'Proclaimed on Corpus Christi and during the five-Sunday Bread of Life cycle in Ordinary Time (Year B).',
  },
  {
    id: 'epiousios',
    greek: 'Ἐπιούσιος',
    monotonicGreek: 'Επιούσιος',
    transliteration: 'Epiousios',
    strongs: 'G1967',
    category: 'eucharist',
    categoryLabel: 'Eucharist & Liturgy',
    partOfSpeech: 'Adjective',
    gloss: 'Supersubstantial; above all substance; daily',
    syllables: [
      { greek: 'Ἐ', koine: 'eh', ecclesiastical: 'eh', stressed: false },
      { greek: 'πι', koine: 'pee', ecclesiastical: 'pee', stressed: false },
      { greek: 'ού', koine: 'OO', ecclesiastical: 'OO', stressed: true },
      { greek: 'σι', koine: 'see', ecclesiastical: 'see', stressed: false },
      { greek: 'ος', koine: 'os', ecclesiastical: 'os', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/e.piˈu.si.os/',
        respelling: 'eh-pee-OO-see-os',
        ttsPrompt: 'eh-pee-OO-see-os',
      },
      ecclesiastical: {
        ipa: '/e.piˈu.si.os/',
        respelling: 'eh-pee-OO-see-os',
        ttsText: 'Επιούσιος',
      },
      erasmian: {
        ipa: '/e.piˈuː.si.os/',
        respelling: 'eh-pee-OO-see-os',
      },
    },
    pronunciationTip:
      'The diphthong ου is always a pure “oo” (as in “food”). Stress falls squarely on -OO-, and all five syllables are pronounced distinctly.',
    catholicSignificance:
      'A unique biblical word found only in the Lord’s Prayer (Mt 6:11; Lk 11:3). Composed of epí (“above/upon”) + ousía (“substance/being”), St. Jerome translated it supersubstantialem in Matthew’s Vulgate—pointing the Church Fathers directly to the Eucharistic Bread that surpasses all earthly food.',
    scriptureRef: 'Matthew 6:11',
    scriptureGreek: 'τὸν ἄρτον ἡμῶν τὸν ἐπιούσιον δὸς ἡμῖν σήμερον',
    scriptureGreekMonotonic: 'τον άρτον ημών τον επιούσιον δος ημίν σήμερον',
    scriptureEnglish: 'Give us this day our daily [supersubstantial] bread.',
    catechismRefs: ['CCC 2837'],
    liturgicalConnection: 'Prayed at every Holy Mass immediately before Holy Communion in the Lord’s Prayer.',
  },
  {
    id: 'leitourgia',
    greek: 'Λειτουργία',
    monotonicGreek: 'Λειτουργία',
    transliteration: 'Leitourgía',
    strongs: 'G3009',
    category: 'eucharist',
    categoryLabel: 'Eucharist & Liturgy',
    partOfSpeech: 'Noun (fem.)',
    gloss: 'Public sacred service; Divine Liturgy',
    syllables: [
      { greek: 'Λει', koine: 'lee', ecclesiastical: 'lee', stressed: false },
      { greek: 'τουρ', koine: 'toor', ecclesiastical: 'toor', stressed: false },
      { greek: 'γί', koine: 'GEE', ecclesiastical: 'YEE', stressed: true },
      { greek: 'α', koine: 'ah', ecclesiastical: 'ah', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/li.turˈgi.a/',
        respelling: 'lee-toor-GEE-ah',
        ttsPrompt: 'lee-toor-GEE-ah',
      },
      ecclesiastical: {
        ipa: '/li.turˈʝi.a/',
        respelling: 'lee-toor-YEE-ah',
        ttsText: 'Λειτουργία',
      },
      erasmian: {
        ipa: '/lei.tuːrˈɡi.a/',
        respelling: 'lay-toor-GEE-ah',
      },
    },
    pronunciationTip:
      'In both 1st-century Koine and Ecclesiastical Greek, ει is a pure “ee” sound (not “lay”). Before ι, Ecclesiastical γ softens to a “y” sound (lee-toor-YEE-ah).',
    catholicSignificance:
      'From laós (“people”) + érgon (“work”), used in the Septuagint for the Temple priesthood and in Hebrews 8:6 for Christ’s heavenly High Priesthood. Catholic liturgy is never merely private devotion; it is the public priestly work of Christ the Head together with His Body, the Church.',
    scriptureRef: 'Hebrews 8:6',
    scriptureGreek: 'νυνὶ δὲ διαφορωτέρας τέτυχεν λειτουργίας',
    scriptureGreekMonotonic: 'νυνί δε διαφορωτέρας τέτυχεν λειτουργίας',
    scriptureEnglish: 'But as it is, Christ has obtained a ministry [liturgy] which is much more excellent.',
    catechismRefs: ['CCC 1069', 'CCC 1070'],
    liturgicalConnection: 'The very word “Liturgy” and the Byzantine Catholic “Divine Liturgy of St. John Chrysostom.”',
  },
  {
    id: 'koinonia',
    greek: 'Κοινωνία',
    monotonicGreek: 'Κοινωνία',
    transliteration: 'Koinōnía',
    strongs: 'G2842',
    category: 'eucharist',
    categoryLabel: 'Eucharist & Liturgy',
    partOfSpeech: 'Noun (fem.)',
    gloss: 'Communion; real participation; fellowship',
    syllables: [
      { greek: 'Κοι', koine: 'ky', ecclesiastical: 'kee', stressed: false },
      { greek: 'νω', koine: 'noh', ecclesiastical: 'noh', stressed: false },
      { greek: 'νί', koine: 'NEE', ecclesiastical: 'NEE', stressed: true },
      { greek: 'α', koine: 'ah', ecclesiastical: 'ah', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/ky.noˈni.a/',
        respelling: 'kü-noh-NEE-ah',
        ttsPrompt: 'kee-noh-NEE-ah',
      },
      ecclesiastical: {
        ipa: '/ci.noˈni.a/',
        respelling: 'kee-noh-NEE-ah',
        ttsText: 'Κοινωνία',
      },
      erasmian: {
        ipa: '/koi.nɔːˈni.a/',
        respelling: 'koy-noh-NEE-ah',
      },
    },
    pronunciationTip:
      'In 1st-century Koine, οι was pronounced like German ü / French u (rounded lips saying “ee”), while in Ecclesiastical Greek it merges cleanly to “ee” (kee-noh-NEE-ah).',
    catholicSignificance:
      'St. Paul uses koinōnía in 1 Corinthians 10:16 to describe real ontological participation in the Body and Blood of Christ—grounding both the Catholic name “Holy Communion” and the Communion of Saints.',
    scriptureRef: '1 Corinthians 10:16',
    scriptureGreek: 'τὸν ἄρτον ὃν κλῶμεν, οὐχὶ κοινωνία τοῦ σώματος τοῦ Χριστοῦ ἐστιν;',
    scriptureGreekMonotonic: 'τον άρτον ον κλώμεν, ουχί κοινωνία του σώματος του Χριστού εστιν;',
    scriptureEnglish: 'The bread which we break, is it not a participation [communion] in the body of Christ?',
    catechismRefs: ['CCC 1331', 'CCC 948'],
    liturgicalConnection: 'The Communion Rite of the Mass and the Creed’s confession of the “Communion of Saints.”',
  },
  {
    id: 'thysia',
    greek: 'Θυσία',
    monotonicGreek: 'Θυσία',
    transliteration: 'Thysía',
    strongs: 'G2378',
    category: 'eucharist',
    categoryLabel: 'Eucharist & Liturgy',
    partOfSpeech: 'Noun (fem.)',
    gloss: 'Sacrifice; sacrificial offering',
    syllables: [
      { greek: 'Θυ', koine: 'thü', ecclesiastical: 'thee', stressed: false },
      { greek: 'σί', koine: 'SEE', ecclesiastical: 'SEE', stressed: true },
      { greek: 'α', koine: 'ah', ecclesiastical: 'ah', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/tʰyˈsi.a/',
        respelling: 'thü-SEE-ah',
        ttsPrompt: 'thee-SEE-ah',
      },
      ecclesiastical: {
        ipa: '/θiˈsi.a/',
        respelling: 'thee-SEE-ah',
        ttsText: 'Θυσία',
      },
      erasmian: {
        ipa: '/tʰyˈsi.a/',
        respelling: 'thoo-SEE-ah',
      },
    },
    pronunciationTip:
      'Θ (theta) is pronounced “th” as in “think.” Stress falls cleanly on -SEE-.',
    catholicSignificance:
      'Connects Old Testament temple offerings with Christ’s self-offering on the Cross (Eph 5:2) and the unbloody re-presentation of that one sacrifice in the Holy Mass, which Malachi 1:11 foretold as a “pure offering” (thysía kathará in the Septuagint).',
    scriptureRef: 'Ephesians 5:2',
    scriptureGreek: 'παρέδωκεν ἑαυτὸν ὑπὲρ ἡμῶν προσφορὰν καὶ θυσίαν τῷ Θεῷ',
    scriptureGreekMonotonic: 'παρέδωκεν εαυτόν υπέρ ημών προσφοράν και θυσίαν τω Θεώ',
    scriptureEnglish: 'He gave himself up for us, a fragrant offering and sacrifice to God.',
    catechismRefs: ['CCC 1365', 'CCC 1367'],
    liturgicalConnection: 'The Offertory prayer: “May the Lord accept the sacrifice at your hands...”',
  },
  {
    id: 'allelouia',
    greek: 'Ἀλληλούϊα',
    monotonicGreek: 'Αλληλούια',
    transliteration: 'Allēloúia',
    strongs: 'G239',
    category: 'eucharist',
    categoryLabel: 'Eucharist & Liturgy',
    partOfSpeech: 'Interjection',
    gloss: 'Praise the Lord! (from Hebrew Halleluyah)',
    syllables: [
      { greek: 'Ἀλ', koine: 'ahl', ecclesiastical: 'ahl', stressed: false },
      { greek: 'λη', koine: 'leh', ecclesiastical: 'lee', stressed: false },
      { greek: 'λού', koine: 'LOO', ecclesiastical: 'LOO', stressed: true },
      { greek: 'ϊ', koine: 'ee', ecclesiastical: 'ee', stressed: false },
      { greek: 'α', koine: 'ah', ecclesiastical: 'ah', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/al.leːˈlu.i.a/',
        respelling: 'ahl-leh-LOO-ee-ah',
        ttsPrompt: 'ahl-leh-LOO-ee-ah',
      },
      ecclesiastical: {
        ipa: '/a.liˈlu.i.a/',
        respelling: 'ah-lee-LOO-ee-ah',
        ttsText: 'Αλληλούια',
      },
      erasmian: {
        ipa: '/al.leːˈluː.i.a/',
        respelling: 'ahl-lay-LOO-yah',
      },
    },
    pronunciationTip:
      'The diaeresis (¨) over ϊ signals that ι is pronounced separately from ου—giving a flowing “LOO-ee-ah.”',
    catholicSignificance:
      'Preserved untranslated in Revelation 19 as the triumphant chant of the heavenly liturgy celebrating the Wedding Supper of the Lamb, uniting earthly worship with heaven.',
    scriptureRef: 'Revelation 19:6',
    scriptureGreek: 'Ἀλληλούϊα, ὅτι ἐβασίλευσεν Κύριος ὁ Θεὸς ἡμῶν ὁ παντοκράτωρ',
    scriptureGreekMonotonic: 'Αλληλούια, ότι εβασίλευσεν Κύριος ο Θεός ημών ο παντοκράτωρ',
    scriptureEnglish: 'Hallelujah! For the Lord our God the Almighty reigns.',
    catechismRefs: ['CCC 2642'],
    liturgicalConnection: 'The Gospel Acclamation before the proclamation of the Gospel outside of Lent, and the hallmark Eastertide antiphon.',
  },

  // =========================================================================
  // 2. CHRISTOLOGY & TRINITY
  // =========================================================================
  {
    id: 'logos',
    greek: 'Λόγος',
    monotonicGreek: 'Λόγος',
    transliteration: 'Lógos',
    strongs: 'G3056',
    category: 'christology',
    categoryLabel: 'Christology & Trinity',
    partOfSpeech: 'Noun (masc.)',
    gloss: 'The Word; Eternal Divine Reason',
    syllables: [
      { greek: 'Λό', koine: 'LOH', ecclesiastical: 'LOH', stressed: true },
      { greek: 'γος', koine: 'gos', ecclesiastical: 'ghos', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/ˈlo.gos/',
        respelling: 'LOH-gos',
        ttsPrompt: 'LOH-gos',
      },
      ecclesiastical: {
        ipa: '/ˈlo.ɣos/',
        respelling: 'LOH-ghos',
        ttsText: 'Λόγος',
      },
      erasmian: {
        ipa: '/ˈlo.ɡos/',
        respelling: 'LOH-gos',
      },
    },
    pronunciationTip:
      'Stress falls cleanly on the first syllable (LOH-). Keep both o-vowels short and crisp (like “law/lore” without trailing “w”).',
    catholicSignificance:
      'St. John’s Prologue reveals that the Word (Lógos) is eternally “with God” (pròs tòn Theón—face-to-face personal communion) and “was God,” yet became flesh (sárx egéneto) to dwell among us—anchoring both the Trinity and the Incarnation.',
    scriptureRef: 'John 1:1, 14',
    scriptureGreek: 'Ἐν ἀρχῇ ἦν ὁ Λόγος, καὶ ὁ Λόγος ἦν πρὸς τὸν Θεόν, καὶ Θεὸς ἦν ὁ Λόγος',
    scriptureGreekMonotonic: 'Εν αρχή ην ο Λόγος, και ο Λόγος ην προς τον Θεόν, και Θεός ην ο Λόγος',
    scriptureEnglish: 'In the beginning was the Word, and the Word was with God, and the Word was God.',
    catechismRefs: ['CCC 241', 'CCC 461'],
    liturgicalConnection: 'Proclaimed at Christmas Day Mass and traditionally read as the Last Gospel.',
  },
  {
    id: 'monogenes',
    greek: 'Μονογενής',
    monotonicGreek: 'Μονογενής',
    transliteration: 'Monogenḗs',
    strongs: 'G3439',
    category: 'christology',
    categoryLabel: 'Christology & Trinity',
    partOfSpeech: 'Adjective',
    gloss: 'Only-Begotten; unique in essence',
    syllables: [
      { greek: 'Μο', koine: 'moh', ecclesiastical: 'moh', stressed: false },
      { greek: 'νο', koine: 'noh', ecclesiastical: 'noh', stressed: false },
      { greek: 'γε', koine: 'geh', ecclesiastical: 'yeh', stressed: false },
      { greek: 'νής', koine: 'NEHS', ecclesiastical: 'NEES', stressed: true },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/mo.no.geˈneːs/',
        respelling: 'moh-noh-geh-NEHS',
        ttsPrompt: 'moh-noh-geh-NAYS',
      },
      ecclesiastical: {
        ipa: '/mo.no.ʝeˈnis/',
        respelling: 'moh-noh-yeh-NEES',
        ttsText: 'Μονογενής',
      },
      erasmian: {
        ipa: '/mo.no.ɡeˈneːs/',
        respelling: 'moh-noh-geh-NAYS',
      },
    },
    pronunciationTip:
      'Stress falls on the final syllable (-NEHS / -NEES). Before ε, Ecclesiastical Greek palatalizes γ into a soft “y” sound.',
    catholicSignificance:
      'Expresses Christ’s unique eternal generation from the Father—“begotten, not made” (gennēthénta, ou poiēthénta)—distinguishing the Son’s divine Sonship from our adoptive sonship by grace.',
    scriptureRef: 'John 3:16',
    scriptureGreek: 'ὥστε τὸν Υἱὸν τὸν μονογενῆ ἔδωκεν',
    scriptureGreekMonotonic: 'ώστε τον Υιόν τον μονογενή έδωκεν',
    scriptureEnglish: 'That he gave his only-begotten Son.',
    catechismRefs: ['CCC 454'],
    liturgicalConnection: 'The Nicene Creed: “the Only Begotten Son of God, born of the Father before all ages.”',
  },
  {
    id: 'homoousios',
    greek: 'Ὁμοούσιος',
    monotonicGreek: 'Ομοούσιος',
    transliteration: 'Homoousios',
    strongs: 'Nicene',
    category: 'christology',
    categoryLabel: 'Christology & Trinity',
    partOfSpeech: 'Adjective',
    gloss: 'Consubstantial; of the exact same divine substance',
    syllables: [
      { greek: 'Ὁ', koine: 'hoh', ecclesiastical: 'oh', stressed: false },
      { greek: 'μο', koine: 'moh', ecclesiastical: 'moh', stressed: false },
      { greek: 'ού', koine: 'OO', ecclesiastical: 'OO', stressed: true },
      { greek: 'σι', koine: 'see', ecclesiastical: 'see', stressed: false },
      { greek: 'ος', koine: 'os', ecclesiastical: 'os', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/ho.moˈu.si.os/',
        respelling: 'hoh-moh-OO-see-os',
        ttsPrompt: 'hoh-moh-OO-see-os',
      },
      ecclesiastical: {
        ipa: '/o.moˈu.si.os/',
        respelling: 'oh-moh-OO-see-os',
        ttsText: 'Ομοούσιος',
      },
      erasmian: {
        ipa: '/ho.moˈuː.si.os/',
        respelling: 'hoh-moh-OO-see-os',
      },
    },
    pronunciationTip:
      'Notice the rough breathing (῾) on Ὁ: pronounced with an audible “h-” in 1st-century Koine, silent in Ecclesiastical Greek. Stress falls cleanly on -OO-.',
    catholicSignificance:
      'Defined at the First Council of Nicaea (AD 325) against Arianism to safeguard the biblical testimony (Jn 10:30; Heb 1:3) that Jesus Christ is not a mere creature “similar” (homoiousios—differing by a single iota!) to God, but truly “consubstantial with the Father.”',
    scriptureRef: 'John 10:30 / Heb 1:3',
    scriptureGreek: 'ὁμοούσιον τῷ Πατρί (Nicene Creed)',
    scriptureGreekMonotonic: 'ομοούσιον τω Πατρί',
    scriptureEnglish: 'Consubstantial with the Father.',
    catechismRefs: ['CCC 242', 'CCC 465'],
    liturgicalConnection: 'Professed every Sunday and Solemnity in the Nicene Creed: “consubstantial with the Father.”',
  },
  {
    id: 'kyrios',
    greek: 'Κύριος',
    monotonicGreek: 'Κύριος',
    transliteration: 'Kýrios',
    strongs: 'G2962',
    category: 'christology',
    categoryLabel: 'Christology & Trinity',
    partOfSpeech: 'Noun (masc.)',
    gloss: 'LORD; sovereign translation of the Divine Name YHWH',
    syllables: [
      { greek: 'Κύ', koine: 'KÜ', ecclesiastical: 'KEE', stressed: true },
      { greek: 'ρι', koine: 'ree', ecclesiastical: 'ree', stressed: false },
      { greek: 'ος', koine: 'os', ecclesiastical: 'os', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/ˈky.ri.os/',
        respelling: 'KÜ-ree-os',
        ttsPrompt: 'KEE-ree-os',
      },
      ecclesiastical: {
        ipa: '/ˈci.ri.os/',
        respelling: 'KEE-ree-os',
        ttsText: 'Κύριος',
      },
      erasmian: {
        ipa: '/ˈky.ri.os/',
        respelling: 'KOO-ree-os',
      },
    },
    pronunciationTip:
      'Stress falls on the first syllable (KÜ- / KEE-). Notice its vocative form Kýrie (“O Lord!”) preserved in every Roman Mass.',
    catholicSignificance:
      'In the Greek Old Testament (Septuagint), Kýrios translates the ineffable Divine Name YHWH over 6,000 times. Proclaiming “Jesus is Kýrios” (Phil 2:11; Rom 10:9) is an unmistakable confession of Christ’s full divinity.',
    scriptureRef: 'Philippians 2:11',
    scriptureGreek: 'καὶ πᾶσα γλῶσσα ἐξομολογήσηται ὅτι Κύριος Ἰησοῦς Χριστός',
    scriptureGreekMonotonic: 'και πάσα γλώσσα εξομολογήσηται ότι Κύριος Ιησούς Χριστός',
    scriptureEnglish: 'And every tongue confess that Jesus Christ is Lord.',
    catechismRefs: ['CCC 446', 'CCC 448', 'CCC 455'],
    liturgicalConnection: 'The Penitential Act of every Mass: “Kýrie, eléison” (“Lord, have mercy”).',
  },
  {
    id: 'christos',
    greek: 'Χριστός',
    monotonicGreek: 'Χριστός',
    transliteration: 'Christós',
    strongs: 'G5547',
    category: 'christology',
    categoryLabel: 'Christology & Trinity',
    partOfSpeech: 'Adjective / Title',
    gloss: 'The Anointed One; Messiah',
    syllables: [
      { greek: 'Χρι', koine: 'khree', ecclesiastical: 'khree', stressed: false },
      { greek: 'στός', koine: 'STOS', ecclesiastical: 'STOS', stressed: true },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/kʰriˈstos/',
        respelling: 'khree-STOS',
        ttsPrompt: 'khree-STOS',
      },
      ecclesiastical: {
        ipa: '/xriˈstos/',
        respelling: 'khree-STOS',
        ttsText: 'Χριστός',
      },
      erasmian: {
        ipa: '/kʰriˈstos/',
        respelling: 'khris-TOS',
      },
    },
    pronunciationTip:
      'Begins with a breathy “kh” (as in Bach or Scottish loch), NOT English “k”, and the stress falls on the second syllable (-STOS).',
    catholicSignificance:
      'Translates Hebrew Mashiach (“Anointed One”). In Israel, kings, priests, and prophets were anointed with oil; Jesus fulfills all three offices through His anointing by the Holy Spirit as Eternal Priest, Prophet, and King.',
    scriptureRef: 'Matthew 16:16',
    scriptureGreek: 'Σὺ εἶ ὁ Χριστὸς ὁ Υἱὸς τοῦ Θεοῦ τοῦ ζῶντος',
    scriptureGreekMonotonic: 'Συ ει ο Χριστός ο Υιός του Θεού του ζώντος',
    scriptureEnglish: 'You are the Christ, the Son of the living God.',
    catechismRefs: ['CCC 436', 'CCC 438'],
    liturgicalConnection: '“Christe, eléison” (“Christ, have mercy”) and the ancient Chi-Rho (☧) monogram.',
  },
  {
    id: 'parakletos',
    greek: 'Παράκλητος',
    monotonicGreek: 'Παράκλητος',
    transliteration: 'Paráklētos',
    strongs: 'G3875',
    category: 'christology',
    categoryLabel: 'Christology & Trinity',
    partOfSpeech: 'Noun (masc.)',
    gloss: 'Advocate; Consoler; One called alongside to help',
    syllables: [
      { greek: 'Πα', koine: 'pah', ecclesiastical: 'pah', stressed: false },
      { greek: 'ρά', koine: 'RAH', ecclesiastical: 'RAH', stressed: true },
      { greek: 'κλη', koine: 'kleh', ecclesiastical: 'klee', stressed: false },
      { greek: 'τος', koine: 'tos', ecclesiastical: 'tos', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/paˈra.kleː.tos/',
        respelling: 'pah-RAH-kleh-tos',
        ttsPrompt: 'pah-RAH-klay-tos',
      },
      ecclesiastical: {
        ipa: '/paˈra.kli.tos/',
        respelling: 'pah-RAH-klee-tos',
        ttsText: 'Παράκλητος',
      },
      erasmian: {
        ipa: '/paˈra.kleː.tos/',
        respelling: 'pah-RAH-klay-tos',
      },
    },
    pronunciationTip:
      'Accent sits on the second syllable (-RAH-), not the first as in English “PAR-a-clete.”',
    catholicSignificance:
      'Literally “one called to one’s side” (pará + kaléō)—a legal advocate, defender, and comforter. Jesus promises “another Paraclete” (Jn 14:16)—revealing both Christ (1 Jn 2:1) and the Holy Spirit as distinct divine Persons sent to guide the Church into all truth.',
    scriptureRef: 'John 14:26',
    scriptureGreek: 'ὁ δὲ Παράκλητος, τὸ Πνεῦμα τὸ Ἅγιον',
    scriptureGreekMonotonic: 'ο δε Παράκλητος, το Πνεύμα το Άγιον',
    scriptureEnglish: 'But the Counselor [Paraclete], the Holy Spirit, whom the Father will send in my name.',
    catechismRefs: ['CCC 692'],
    liturgicalConnection: 'Invoked throughout Pentecost and the hymn Veni, Creator Spiritus (“O Paraclete, to Thee we cry”).',
  },
  {
    id: 'kenosis',
    greek: 'Κένωσις',
    monotonicGreek: 'Κένωσις',
    transliteration: 'Kénōsis',
    strongs: 'G2758',
    category: 'christology',
    categoryLabel: 'Christology & Trinity',
    partOfSpeech: 'Noun (fem., from κενόω)',
    gloss: 'Self-emptying; humble descent in love',
    syllables: [
      { greek: 'Κέ', koine: 'KEH', ecclesiastical: 'KEH', stressed: true },
      { greek: 'νω', koine: 'noh', ecclesiastical: 'noh', stressed: false },
      { greek: 'σις', koine: 'sis', ecclesiastical: 'sees', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/ˈke.no.sis/',
        respelling: 'KEH-noh-sis',
        ttsPrompt: 'KEH-noh-sis',
      },
      ecclesiastical: {
        ipa: '/ˈce.no.sis/',
        respelling: 'KEH-noh-sees',
        ttsText: 'Κένωσις',
      },
      erasmian: {
        ipa: '/ˈke.nɔː.sis/',
        respelling: 'KEH-noh-sis',
      },
    },
    pronunciationTip:
      'In Greek, the stress falls on the FIRST syllable (KEH-noh-sis), unlike the common English pronunciation “keh-NOH-sis.”',
    catholicSignificance:
      'Derived from St. Paul’s verb ekénōsen (“he emptied himself,” Phil 2:7). Catholic theology teaches that Christ did not surrender His divinity in the Incarnation, but humbled Himself by taking the form of a servant even unto death on a cross.',
    scriptureRef: 'Philippians 2:7',
    scriptureGreek: 'ἀλλὰ ἑαυτὸν ἐκένωσεν μορφὴν δούλου λαβών',
    scriptureGreekMonotonic: 'αλλά εαυτόν εκένωσεν μορφήν δούλου λαβών',
    scriptureEnglish: 'But emptied himself, taking the form of a servant.',
    catechismRefs: ['CCC 472', 'CCC 602'],
    liturgicalConnection: 'Chanted as the Second Reading on Palm Sunday and in Evening Prayer every Saturday.',
  },
  {
    id: 'pneuma',
    greek: 'Πνεῦμα',
    monotonicGreek: 'Πνεύμα',
    transliteration: 'Pneûma',
    strongs: 'G4151',
    category: 'christology',
    categoryLabel: 'Christology & Trinity',
    partOfSpeech: 'Noun (neut.)',
    gloss: 'Spirit; divine Breath; Wind',
    syllables: [
      { greek: 'Πνεῦ', koine: 'PNEV', ecclesiastical: 'PNEV', stressed: true },
      { greek: 'μα', koine: 'mah', ecclesiastical: 'mah', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/ˈpneβ.ma/',
        respelling: 'PNEV-mah',
        ttsPrompt: 'pnev-mah',
      },
      ecclesiastical: {
        ipa: '/ˈpnev.ma/',
        respelling: 'PNEV-mah',
        ttsText: 'Πνεύμα',
      },
      erasmian: {
        ipa: '/ˈpneu.ma/',
        respelling: 'PNOO-mah',
      },
    },
    pronunciationTip:
      'Pronounce BOTH initial consonants “pn-” (unlike English “pneumonia”!). Before the voiced consonant μ, ευ becomes “ev” (PNEV-mah).',
    catholicSignificance:
      'Translates Hebrew ruach (breath/wind/Spirit). When the Risen Christ breathes on the Apostles and says “Receive the Holy Pneûma” (Jn 20:22), He enacts a New Creation and confers the apostolic power to forgive sins.',
    scriptureRef: 'John 20:22',
    scriptureGreek: 'ἐνεφύσησεν καὶ λέγει αὐτοῖς· Λάβετε Πνεῦμα Ἅγιον',
    scriptureGreekMonotonic: 'ενεφύσησεν και λέγει αυτοίς· Λάβετε Πνεύμα Άγιον',
    scriptureEnglish: 'He breathed on them, and said to them, “Receive the Holy Spirit.”',
    catechismRefs: ['CCC 691', 'CCC 703'],
    liturgicalConnection: 'The Trinitarian Sign of the Cross and every liturgical Epiclesis invoking the Spirit over the altar.',
  },

  // =========================================================================
  // 3. MARY & THE SAINTS
  // =========================================================================
  {
    id: 'kecharitomene',
    greek: 'Κεχαριτωμένη',
    monotonicGreek: 'Κεχαριτωμένη',
    transliteration: 'Kecharitōménē',
    strongs: 'G5487',
    category: 'mary-saints',
    categoryLabel: 'Mary & the Saints',
    partOfSpeech: 'Perf. Pass. Participle (fem.)',
    gloss: 'Full of Grace; completely graced from the past with abiding effect',
    syllables: [
      { greek: 'Κε', koine: 'keh', ecclesiastical: 'keh', stressed: false },
      { greek: 'χα', koine: 'kha', ecclesiastical: 'kha', stressed: false },
      { greek: 'ρι', koine: 'ree', ecclesiastical: 'ree', stressed: false },
      { greek: 'τω', koine: 'toh', ecclesiastical: 'toh', stressed: false },
      { greek: 'μέ', koine: 'MEH', ecclesiastical: 'MEH', stressed: true },
      { greek: 'νη', koine: 'neh', ecclesiastical: 'nee', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/ke.kʰa.ri.toˈme.neː/',
        respelling: 'keh-kha-ree-toh-MEH-neh',
        ttsPrompt: 'keh-kha-ree-toh-MEH-nay',
      },
      ecclesiastical: {
        ipa: '/ce.xa.ri.toˈme.ni/',
        respelling: 'keh-kha-ree-toh-MEH-nee',
        ttsText: 'Κεχαριτωμένη',
      },
      erasmian: {
        ipa: '/ke.kʰa.ri.tɔːˈme.neː/',
        respelling: 'keh-kha-ree-toh-MEH-nay',
      },
    },
    pronunciationTip:
      'Six rhythmic syllables with clear stress on -MEH-. The χ (chi) is a gentle throat fricative “kh,” never a hard English “ch” as in church.',
    catholicSignificance:
      'Archangel Gabriel replaces Mary’s name with this astonishing Greek perfect passive participle (Lk 1:28)—signifying a completed action of God’s grace in the past whose fullness abides permanently in her soul. This singular biblical title is a cornerstone of the dogma of the Immaculate Conception.',
    scriptureRef: 'Luke 1:28',
    scriptureGreek: 'Χαῖρε, κεχαριτωμένη, ὁ Κύριος μετὰ σοῦ',
    scriptureGreekMonotonic: 'Χαίρε, κεχαριτωμένη, ο Κύριος μετά σου',
    scriptureEnglish: 'Hail, full of grace, the Lord is with you!',
    catechismRefs: ['CCC 490', 'CCC 491', 'CCC 2676'],
    liturgicalConnection: 'The opening words of every Hail Mary and the Angelus.',
  },
  {
    id: 'theotokos',
    greek: 'Θεοτόκος',
    monotonicGreek: 'Θεοτόκος',
    transliteration: 'Theotókos',
    strongs: 'Patristic',
    category: 'mary-saints',
    categoryLabel: 'Mary & the Saints',
    partOfSpeech: 'Noun / Title (fem.)',
    gloss: 'God-bearer; Mother of God',
    syllables: [
      { greek: 'Θε', koine: 'theh', ecclesiastical: 'theh', stressed: false },
      { greek: 'ο', koine: 'oh', ecclesiastical: 'oh', stressed: false },
      { greek: 'τό', koine: 'TOH', ecclesiastical: 'TOH', stressed: true },
      { greek: 'κος', koine: 'kos', ecclesiastical: 'kos', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/tʰe.oˈto.kos/',
        respelling: 'theh-oh-TOH-kos',
        ttsPrompt: 'theh-oh-TOH-kos',
      },
      ecclesiastical: {
        ipa: '/θe.oˈto.kos/',
        respelling: 'theh-oh-TOH-kos',
        ttsText: 'Θεοτόκος',
      },
      erasmian: {
        ipa: '/tʰe.oˈto.kos/',
        respelling: 'theh-oh-TOH-kos',
      },
    },
    pronunciationTip:
      'Keep Θε-ο as two clean syllables (“theh-oh”), and lift the stress strongly on -TOH-.',
    catholicSignificance:
      'Echoing Elizabeth’s inspired greeting in Luke 1:43 (“the mother of my Lord,” hē mḗtēr toû Kyríou), the Ecumenical Council of Ephesus (AD 431) solemnly affirmed Mary as Theotókos—because the Child born of her womb is not a separate human person, but the Eternal Son of God Himself.',
    scriptureRef: 'Luke 1:43',
    scriptureGreek: 'ἵνα ἔλθῃ ἡ μήτηρ τοῦ Κυρίου μου πρὸς ἐμέ;',
    scriptureGreekMonotonic: 'ίνα έλθη η μήτηρ του Κυρίου μου προς εμέ;',
    scriptureEnglish: 'That the mother of my Lord should come to me?',
    catechismRefs: ['CCC 495', 'CCC 466'],
    liturgicalConnection: 'Solemnity of Mary, the Holy Mother of God (January 1) and the ancient prayer Sub Tuum Praesidium (c. AD 250).',
  },
  {
    id: 'makarizo',
    greek: 'Μακαρίζω',
    monotonicGreek: 'Μακαρίζω',
    transliteration: 'Makarízō',
    strongs: 'G3106',
    category: 'mary-saints',
    categoryLabel: 'Mary & the Saints',
    partOfSpeech: 'Verb (pres. act.)',
    gloss: 'To pronounce blessed; to venerate as blessed',
    syllables: [
      { greek: 'Μα', koine: 'mah', ecclesiastical: 'mah', stressed: false },
      { greek: 'κα', koine: 'kah', ecclesiastical: 'kah', stressed: false },
      { greek: 'ρί', koine: 'REE', ecclesiastical: 'REE', stressed: true },
      { greek: 'ζω', koine: 'zoh', ecclesiastical: 'zoh', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/ma.kaˈri.zo/',
        respelling: 'mah-kah-REE-zoh',
        ttsPrompt: 'mah-kah-REE-zoh',
      },
      ecclesiastical: {
        ipa: '/ma.kaˈri.zo/',
        respelling: 'mah-kah-REE-zoh',
        ttsText: 'Μακαρίζω',
      },
      erasmian: {
        ipa: '/ma.kaˈrid.zɔː/',
        respelling: 'mah-kah-RID-zoh',
      },
    },
    pronunciationTip:
      'By the 1st century AD, ζ (zeta) had already simplified to a clean “z” sound (mah-kah-REE-zoh), with stress on -REE-.',
    catholicSignificance:
      'Mary’s prophetic Magnificat (Lk 1:48) uses future tense makarioûsín me—“all generations will call me blessed.” Catholic Marian devotion is directly fulfilling Scripture’s own prophecy.',
    scriptureRef: 'Luke 1:48',
    scriptureGreek: 'ἰδοὺ γὰρ ἀπὸ τοῦ νῦν μακαριοῦσίν με πᾶσαι αἱ γενεαί',
    scriptureGreekMonotonic: 'ιδού γαρ από του νυν μακαριούσιν με πάσαι αι γενεαί',
    scriptureEnglish: 'For behold, henceforth all generations will call me blessed.',
    catechismRefs: ['CCC 971', 'CCC 2675'],
    liturgicalConnection: 'Sung every evening worldwide in the Canticle of Mary (Magnificat) at Vespers.',
  },
  {
    id: 'hagios',
    greek: 'Ἅγιος',
    monotonicGreek: 'Άγιος',
    transliteration: 'Hágios',
    strongs: 'G40',
    category: 'mary-saints',
    categoryLabel: 'Mary & the Saints',
    partOfSpeech: 'Adjective / Noun',
    gloss: 'Holy; sacred; saint (one set apart for God)',
    syllables: [
      { greek: 'Ἅ', koine: 'HAH', ecclesiastical: 'AH', stressed: true },
      { greek: 'γι', koine: 'gee', ecclesiastical: 'yee', stressed: false },
      { greek: 'ος', koine: 'os', ecclesiastical: 'os', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/ˈha.gi.os/',
        respelling: 'HAH-gee-os',
        ttsPrompt: 'HAH-gee-os',
      },
      ecclesiastical: {
        ipa: '/ˈa.ʝi.os/',
        respelling: 'AH-yee-os',
        ttsText: 'Άγιος',
      },
      erasmian: {
        ipa: '/ˈha.ɡi.os/',
        respelling: 'HAH-gee-os',
      },
    },
    pronunciationTip:
      'Rough breathing on Ἅ gives an initial “h” in 1st-century Koine (HAH-gee-os); in Ecclesiastical Greek it is silent and γ before ι becomes “y” (AH-yee-os).',
    catholicSignificance:
      'Translates Hebrew qadosh (“set apart for God”). Used for the thrice-holy God (Rev 4:8), the Holy Spirit, and all believers called to holiness—reaching its perfection in the canonized Saints (hágioi) in heaven.',
    scriptureRef: 'Revelation 4:8',
    scriptureGreek: 'Ἅγιος ἅγιος ἅγιος Κύριος ὁ Θεὸς ὁ παντοκράτωρ',
    scriptureGreekMonotonic: 'Άγιος άγιος άγιος Κύριος ο Θεός ο παντοκράτωρ',
    scriptureEnglish: 'Holy, holy, holy, is the Lord God Almighty.',
    catechismRefs: ['CCC 823', 'CCC 946'],
    liturgicalConnection: 'The Sanctus of every Mass and the Good Friday Trisagion (“Hágios ho Theós”).',
  },
  {
    id: 'martys',
    greek: 'Μάρτυς',
    monotonicGreek: 'Μάρτυς',
    transliteration: 'Mártys',
    strongs: 'G3144',
    category: 'mary-saints',
    categoryLabel: 'Mary & the Saints',
    partOfSpeech: 'Noun (masc./fem.)',
    gloss: 'Witness; one who testifies even unto blood',
    syllables: [
      { greek: 'Μάρ', koine: 'MAHR', ecclesiastical: 'MAHR', stressed: true },
      { greek: 'τυς', koine: 'tüs', ecclesiastical: 'tees', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/ˈmar.tys/',
        respelling: 'MAHR-tüs',
        ttsPrompt: 'MAHR-tis',
      },
      ecclesiastical: {
        ipa: '/ˈmar.tis/',
        respelling: 'MAHR-tees',
        ttsText: 'Μάρτυς',
      },
      erasmian: {
        ipa: '/ˈmar.tys/',
        respelling: 'MAHR-toos',
      },
    },
    pronunciationTip:
      'Stress sits on the first syllable (MAHR-). Notice how υ shifts from rounded “ü” (1st-century Koine) to pure “ee” (Ecclesiastical).',
    catholicSignificance:
      'Originally meant a courtroom eyewitness. Because the Apostles and early Christians sealed their testimony to the Risen Christ with their lives (Acts 22:20; Rev 2:13), mártys became the Church’s supreme title of love: Martyr.',
    scriptureRef: 'Acts 1:8',
    scriptureGreek: 'καὶ ἔσεσθέ μου μάρτυρες ἔν τε Ἰερουσαλήμ',
    scriptureGreekMonotonic: 'και έσεσθέ μου μάρτυρες εν τε Ιερουσαλήμ',
    scriptureEnglish: 'And you shall be my witnesses [martyrs] in Jerusalem... and to the end of the earth.',
    catechismRefs: ['CCC 2473', 'CCC 2474'],
    liturgicalConnection: 'Red liturgical vestments on feasts of the Martyrs and the Roman Canon’s naming of the early martyrs.',
  },
  {
    id: 'proskynesis',
    greek: 'Προσκύνησις',
    monotonicGreek: 'Προσκύνησις',
    transliteration: 'Proskýnēsis',
    strongs: 'G4352',
    category: 'mary-saints',
    categoryLabel: 'Mary & the Saints',
    partOfSpeech: 'Noun (fem., from προσκυνέω)',
    gloss: 'Reverent bowing, kissing toward, or adoration',
    syllables: [
      { greek: 'Προ', koine: 'proh', ecclesiastical: 'proh', stressed: false },
      { greek: 'σκύ', koine: 'SKÜ', ecclesiastical: 'SKEE', stressed: true },
      { greek: 'νη', koine: 'neh', ecclesiastical: 'nee', stressed: false },
      { greek: 'σις', koine: 'sis', ecclesiastical: 'sees', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/proˈsky.neː.sis/',
        respelling: 'proh-SKÜ-neh-sis',
        ttsPrompt: 'proh-SKEE-nay-sis',
      },
      ecclesiastical: {
        ipa: '/proˈsci.ni.sis/',
        respelling: 'proh-SKEE-nee-sees',
        ttsText: 'Προσκύνησις',
      },
      erasmian: {
        ipa: '/proˈsky.neː.sis/',
        respelling: 'proh-SKOO-nay-sis',
      },
    },
    pronunciationTip:
      'Stress falls clearly on the second syllable (-SKÜ- / -SKEE-).',
    catholicSignificance:
      'In Scripture, proskynéō covers both supreme worship offered to God (Jn 4:24) and honor shown to kings or holy people (1 Chr 29:20; Rev 3:9). The Second Council of Nicaea (AD 787) used this exact biblical distinction to clarify that veneration (timētikē proskýnēsis / douleía) belongs to saints and icons, while true adoration (latreía) belongs to God alone.',
    scriptureRef: 'John 4:24',
    scriptureGreek: 'τοὺς προσκυνοῦντας αὐτὸν ἐν πνεύματι καὶ ἀληθείᾳ δεῖ προσκυνεῖν',
    scriptureGreekMonotonic: 'τους προσκυνούντας αυτόν εν πνεύματι και αληθεία δει προσκυνείν',
    scriptureEnglish: 'Those who worship him must worship in spirit and truth.',
    catechismRefs: ['CCC 2132', 'CCC 2096'],
    liturgicalConnection: 'Genuflecting before the Blessed Sacrament vs. venerating sacred relics and icons on Good Friday.',
  },

  // =========================================================================
  // 4. CHURCH & APOSTOLIC AUTHORITY
  // =========================================================================
  {
    id: 'ekklesia',
    greek: 'Ἐκκλησία',
    monotonicGreek: 'Εκκλησία',
    transliteration: 'Ekklēsía',
    strongs: 'G1577',
    category: 'church',
    categoryLabel: 'Church & Authority',
    partOfSpeech: 'Noun (fem.)',
    gloss: 'The Church; the assembly called forth by God',
    syllables: [
      { greek: 'Ἐκ', koine: 'ek', ecclesiastical: 'ek', stressed: false },
      { greek: 'κλη', koine: 'kleh', ecclesiastical: 'klee', stressed: false },
      { greek: 'σί', koine: 'SEE', ecclesiastical: 'SEE', stressed: true },
      { greek: 'α', koine: 'ah', ecclesiastical: 'ah', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/ek.kleːˈsi.a/',
        respelling: 'ek-kleh-SEE-ah',
        ttsPrompt: 'ek-klay-SEE-ah',
      },
      ecclesiastical: {
        ipa: '/e.kliˈsi.a/',
        respelling: 'eh-klee-SEE-ah',
        ttsText: 'Εκκλησία',
      },
      erasmian: {
        ipa: '/ek.kleːˈsi.a/',
        respelling: 'ek-klay-SEE-ah',
      },
    },
    pronunciationTip:
      'Stress falls on -SEE-. Notice how 1st-century Koine pronounces the double κκ slightly longer (ek-kleh-SEE-ah).',
    catholicSignificance:
      'From ek (“out of”) + kaléō (“to call”), translating the Septuagint’s qahal—Israel’s liturgical assembly before God at Sinai. Jesus says “I will build my Ekklēsía” (singular, Mt 16:18)—establishing one visible, indestructible Church as “the pillar and bulwark of the truth” (1 Tim 3:15).',
    scriptureRef: 'Matthew 16:18',
    scriptureGreek: 'καὶ ἐπὶ ταύτῃ τῇ πέτρᾳ οἰκοδομήσω μου τὴν ἐκκλησίαν',
    scriptureGreekMonotonic: 'και επί ταύτη τη πέτρα οικοδομήσω μου την εκκλησίαν',
    scriptureEnglish: 'And on this rock I will build my church.',
    catechismRefs: ['CCC 751', 'CCC 752'],
    liturgicalConnection: 'The source of “ecclesiastical” and the Creed’s confession of “one, holy, catholic, and apostolic Church.”',
  },
  {
    id: 'katholikos',
    greek: 'Καθολικός',
    monotonicGreek: 'Καθολικός',
    transliteration: 'Katholikós',
    strongs: 'cf. Acts 9:31',
    category: 'church',
    categoryLabel: 'Church & Authority',
    partOfSpeech: 'Adjective',
    gloss: 'Catholic; universal; according to the whole',
    syllables: [
      { greek: 'Κα', koine: 'kah', ecclesiastical: 'kah', stressed: false },
      { greek: 'θο', koine: 'thoh', ecclesiastical: 'thoh', stressed: false },
      { greek: 'λι', koine: 'lee', ecclesiastical: 'lee', stressed: false },
      { greek: 'κός', koine: 'KOS', ecclesiastical: 'KOS', stressed: true },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/ka.tʰo.liˈkos/',
        respelling: 'kah-thoh-lee-KOS',
        ttsPrompt: 'kah-thoh-lee-KOS',
      },
      ecclesiastical: {
        ipa: '/ka.θo.liˈkos/',
        respelling: 'kah-thoh-lee-KOS',
        ttsText: 'Καθολικός',
      },
      erasmian: {
        ipa: '/ka.tʰo.liˈkos/',
        respelling: 'kah-thoh-lee-KOS',
      },
    },
    pronunciationTip:
      'All four syllables are crisp and open, with stress on the final syllable (-KOS).',
    catholicSignificance:
      'Compound of katá (“according to”) + hólos (“the whole”). Echoes Acts 9:31 (“the Church throughout all [kath’ hólēs] Judea, Galilee, and Samaria”). First used as the Church’s name by St. Ignatius of Antioch around AD 107: “Wherever Jesus Christ is, there is the Catholic Church” (hē katholikē ekklēsía).',
    scriptureRef: 'Acts 9:31 (root)',
    scriptureGreek: 'ἡ μὲν οὖν ἐκκλησία καθ’ ὅλης τῆς Ἰουδαίας',
    scriptureGreekMonotonic: 'η μεν ουν εκκλησία καθ’ όλης της Ιουδαίας',
    scriptureEnglish: 'So the church throughout all Judea and Galilee and Samaria had peace.',
    catechismRefs: ['CCC 830', 'CCC 831'],
    liturgicalConnection: 'One of the four Marks of the Church professed in both the Nicene and Apostles’ Creeds.',
  },
  {
    id: 'petros-petra',
    greek: 'Πέτρος / Πέτρα',
    monotonicGreek: 'Πέτρος / Πέτρα',
    transliteration: 'Pétros / Pétra',
    strongs: 'G4074 / G4073',
    category: 'church',
    categoryLabel: 'Church & Authority',
    partOfSpeech: 'Noun (masc. / fem.)',
    gloss: 'Peter / Rock (rendering Aramaic Kepha)',
    syllables: [
      { greek: 'Πέ', koine: 'PEH', ecclesiastical: 'PEH', stressed: true },
      { greek: 'τρος', koine: 'tros', ecclesiastical: 'tros', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/ˈpe.tros/ · /ˈpe.tra/',
        respelling: 'PEH-tros / PEH-trah',
        ttsPrompt: 'PEH-tros. PEH-trah.',
      },
      ecclesiastical: {
        ipa: '/ˈpe.tros/ · /ˈpe.tra/',
        respelling: 'PEH-tros / PEH-trah',
        ttsText: 'Πέτρος. Πέτρα.',
      },
      erasmian: {
        ipa: '/ˈpe.tros/ · /ˈpe.tra/',
        respelling: 'PEH-tros / PEH-trah',
      },
    },
    pronunciationTip:
      'Both words stress the first syllable (PEH-) with a lightly tapped Greek ρ (rho).',
    catholicSignificance:
      'Jesus spoke Aramaic and named Simon “Kepha” (Rock, Jn 1:42)—the exact same word twice (“You are Kepha, and on this kepha...”). Because Greek pétra is grammatically feminine, Matthew used masculine Pétros for Simon’s personal name while preserving the seamless rock-foundation pun of the Papacy.',
    scriptureRef: 'Matthew 16:18',
    scriptureGreek: 'σὺ εἶ Πέτρος, καὶ ἐπὶ ταύτῃ τῇ πέτρᾳ οἰκοδομήσω μου τὴν ἐκκλησίαν',
    scriptureGreekMonotonic: 'συ ει Πέτρος, και επί ταύτη τη πέτρα οικοδομήσω μου την εκκλησίαν',
    scriptureEnglish: 'You are Peter, and on this rock I will build my church.',
    catechismRefs: ['CCC 552', 'CCC 881'],
    liturgicalConnection: 'Inscribed in giant golden mosaic letters inside the dome of St. Peter’s Basilica in Rome.',
  },
  {
    id: 'episkopos',
    greek: 'Ἐπίσκοπος',
    monotonicGreek: 'Επίσκοπος',
    transliteration: 'Epískopos',
    strongs: 'G1985',
    category: 'church',
    categoryLabel: 'Church & Authority',
    partOfSpeech: 'Noun (masc.)',
    gloss: 'Bishop; Overseer; Shepherd-Guardian',
    syllables: [
      { greek: 'Ἐ', koine: 'eh', ecclesiastical: 'eh', stressed: false },
      { greek: 'πί', koine: 'PEE', ecclesiastical: 'PEE', stressed: true },
      { greek: 'σκο', koine: 'skoh', ecclesiastical: 'skoh', stressed: false },
      { greek: 'πος', koine: 'pos', ecclesiastical: 'pos', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/eˈpi.sko.pos/',
        respelling: 'eh-PEE-skoh-pos',
        ttsPrompt: 'eh-PEE-skoh-pos',
      },
      ecclesiastical: {
        ipa: '/eˈpi.sko.pos/',
        respelling: 'eh-PEE-skoh-pos',
        ttsText: 'Επίσκοπος',
      },
      erasmian: {
        ipa: '/eˈpi.sko.pos/',
        respelling: 'eh-PIS-koh-pos',
      },
    },
    pronunciationTip:
      'All three traditions align remarkably closely here—stress firmly on the second syllable (-PEE-).',
    catholicSignificance:
      'From epí (“over”) + skopéō (“to watch/guard”), the direct etymological root of English “bishop” and “episcopal.” St. Paul warns the epískopoi at Ephesus that the Holy Spirit appointed them to shepherd the Church of God (Acts 20:28), grounding Apostolic Succession.',
    scriptureRef: 'Acts 20:28',
    scriptureGreek: 'ἐν ᾧ ὑμᾶς τὸ Πνεῦμα τὸ Ἅγιον ἔθετο ἐπισκόπους',
    scriptureGreekMonotonic: 'εν ω υμάς το Πνεύμα το Άγιον έθετο επισκόπους',
    scriptureEnglish: 'In which the Holy Spirit has made you overseers [bishops], to care for the church of God.',
    catechismRefs: ['CCC 1555', 'CCC 1558'],
    liturgicalConnection: 'The Rite of Ordination of a Bishop and the naming of the local Bishop in every Eucharistic Prayer.',
  },
  {
    id: 'presbyteros',
    greek: 'Πρεσβύτερος',
    monotonicGreek: 'Πρεσβύτερος',
    transliteration: 'Presbýteros',
    strongs: 'G4245',
    category: 'church',
    categoryLabel: 'Church & Authority',
    partOfSpeech: 'Noun (masc.)',
    gloss: 'Priest; Presbyter; Ordained Elder',
    syllables: [
      { greek: 'Πρε', koine: 'preh', ecclesiastical: 'preh', stressed: false },
      { greek: 'σβύ', koine: 'ZBÜ', ecclesiastical: 'ZVEE', stressed: true },
      { greek: 'τε', koine: 'teh', ecclesiastical: 'teh', stressed: false },
      { greek: 'ρος', koine: 'ros', ecclesiastical: 'ros', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/preˈzby.te.ros/',
        respelling: 'preh-ZBÜ-teh-ros',
        ttsPrompt: 'prehz-BEE-teh-ros',
      },
      ecclesiastical: {
        ipa: '/preˈzvi.te.ros/',
        respelling: 'preh-ZVEE-teh-ros',
        ttsText: 'Πρεσβύτερος',
      },
      erasmian: {
        ipa: '/presˈby.te.ros/',
        respelling: 'pres-BOO-teh-ros',
      },
    },
    pronunciationTip:
      'Before the voiced consonant β, σ naturally voices to “z” (preh-ZVEE-teh-ros in Ecclesiastical Greek). Stress falls on the second syllable.',
    catholicSignificance:
      'The direct linguistic ancestor of the English word “priest” (presbýteros → Latin presbyter → Old English preost → priest). In James 5:14, the sick call for the presbýteroi of the Church to anoint them with oil and forgive sins—proving the New Testament sacramental priesthood.',
    scriptureRef: 'James 5:14',
    scriptureGreek: 'ἀσθενεῖ τις ἐν ὑμῖν; προσκαλεσάσθω τοὺς πρεσβυτέρους τῆς ἐκκλησίας',
    scriptureGreekMonotonic: 'ασθενεί τις εν υμίν; προσκαλεσάσθω τους πρεσβυτέρους της εκκλησίας',
    scriptureEnglish: 'Is any among you sick? Let him call for the elders [priests] of the church.',
    catechismRefs: ['CCC 1554', 'CCC 1562'],
    liturgicalConnection: 'The Sacrament of Holy Orders (Presbyterate) and the Anointing of the Sick.',
  },
  {
    id: 'diakonos',
    greek: 'Διάκονος',
    monotonicGreek: 'Διάκονος',
    transliteration: 'Diákonos',
    strongs: 'G1249',
    category: 'church',
    categoryLabel: 'Church & Authority',
    partOfSpeech: 'Noun (masc./fem.)',
    gloss: 'Deacon; Servant; Minister of charity and the altar',
    syllables: [
      { greek: 'Δι', koine: 'dee', ecclesiastical: 'thee', stressed: false },
      { greek: 'ά', koine: 'AH', ecclesiastical: 'AH', stressed: true },
      { greek: 'κο', koine: 'koh', ecclesiastical: 'koh', stressed: false },
      { greek: 'νος', koine: 'nos', ecclesiastical: 'nos', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/diˈa.ko.nos/',
        respelling: 'dee-AH-koh-nos',
        ttsPrompt: 'dee-AH-koh-nos',
      },
      ecclesiastical: {
        ipa: '/ðiˈa.ko.nos/',
        respelling: 'thee-AH-koh-nos',
        ttsText: 'Διάκονος',
      },
      erasmian: {
        ipa: '/diˈa.ko.nos/',
        respelling: 'dee-AH-koh-nos',
      },
    },
    pronunciationTip:
      'Stress sits on the second syllable (-AH-). In Ecclesiastical Greek, δ (delta) is a voiced “th” as in “this” (thee-AH-koh-nos).',
    catholicSignificance:
      'Origin of the third degree of Holy Orders (Deacon), instituted by the laying on of apostolic hands (Acts 6:1–6; 1 Tim 3:8) to serve the altar, proclaim the Gospel, and minister to the poor in imitation of Christ who came “to serve” (diakonêsai, Mk 10:45).',
    scriptureRef: 'Philippians 1:1',
    scriptureGreek: 'πᾶσιν τοῖς ἁγίοις ἐν Χριστῷ Ἰησοῦ... σὺν ἐπισκόποις καὶ διακόνοις',
    scriptureGreekMonotonic: 'πάσιν τοις αγίοις εν Χριστώ Ιησού... συν επισκόποις και διακόνοις',
    scriptureEnglish: 'To all the saints in Christ Jesus... with the bishops and deacons.',
    catechismRefs: ['CCC 1569', 'CCC 1570'],
    liturgicalConnection: 'The Deacon’s proclamation of the Gospel and dismissal (“Go in peace”) at Holy Mass.',
  },
  {
    id: 'paradosis',
    greek: 'Παράδοσις',
    monotonicGreek: 'Παράδοσις',
    transliteration: 'Parádosis',
    strongs: 'G3862',
    category: 'church',
    categoryLabel: 'Church & Authority',
    partOfSpeech: 'Noun (fem.)',
    gloss: 'Sacred Tradition; that which is faithfully handed on',
    syllables: [
      { greek: 'Πα', koine: 'pah', ecclesiastical: 'pah', stressed: false },
      { greek: 'ρά', koine: 'RAH', ecclesiastical: 'RAH', stressed: true },
      { greek: 'δο', koine: 'doh', ecclesiastical: 'thoh', stressed: false },
      { greek: 'σις', koine: 'sis', ecclesiastical: 'sees', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/paˈra.do.sis/',
        respelling: 'pah-RAH-doh-sis',
        ttsPrompt: 'pah-RAH-doh-sis',
      },
      ecclesiastical: {
        ipa: '/paˈra.ðo.sis/',
        respelling: 'pah-RAH-thoh-sees',
        ttsText: 'Παράδοσις',
      },
      erasmian: {
        ipa: '/paˈra.do.sis/',
        respelling: 'pah-RAH-doh-sis',
      },
    },
    pronunciationTip:
      'Stress falls clearly on the second syllable (-RAH-). In Ecclesiastical Greek, δ is voiced “th” (as in “those”).',
    catholicSignificance:
      'Directly mirrors Latin traditio (“handing over”). While Jesus rejects merely human traditions that contradict God’s law, St. Paul commands Christians to “stand firm and hold to the traditions [paradóseis] which you were taught by us, either by word of mouth or by letter” (2 Thess 2:15)—showing Sacred Scripture and Sacred Tradition working together.',
    scriptureRef: '2 Thessalonians 2:15',
    scriptureGreek: 'στήκετε, καὶ κρατεῖτε τὰς παραδόσεις ἃς ἐδιδάχθητε',
    scriptureGreekMonotonic: 'στήκετε, και κρατείτε τας παραδόσεις ας εδιδάχθητε',
    scriptureEnglish: 'Stand firm and hold to the traditions which you were taught by us.',
    catechismRefs: ['CCC 78', 'CCC 83'],
    liturgicalConnection: 'The Deposit of Faith preserved by the living Magisterium across every generation.',
  },

  // =========================================================================
  // 5. SACRAMENTS & GRACE
  // =========================================================================
  {
    id: 'mysterion',
    greek: 'Μυστήριον',
    monotonicGreek: 'Μυστήριον',
    transliteration: 'Mystḗrion',
    strongs: 'G3466',
    category: 'sacraments',
    categoryLabel: 'Sacraments & Grace',
    partOfSpeech: 'Noun (neut.)',
    gloss: 'Sacrament; Sacred Mystery revealing God’s saving plan',
    syllables: [
      { greek: 'Μυ', koine: 'mü', ecclesiastical: 'mee', stressed: false },
      { greek: 'στή', koine: 'STEH', ecclesiastical: 'STEE', stressed: true },
      { greek: 'ρι', koine: 'ree', ecclesiastical: 'ree', stressed: false },
      { greek: 'ον', koine: 'on', ecclesiastical: 'on', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/myˈsteː.ri.on/',
        respelling: 'mü-STEH-ree-on',
        ttsPrompt: 'mee-STAY-ree-on',
      },
      ecclesiastical: {
        ipa: '/miˈsti.ri.on/',
        respelling: 'mee-STEE-ree-on',
        ttsText: 'Μυστήριον',
      },
      erasmian: {
        ipa: '/myˈsteː.ri.on/',
        respelling: 'moo-STAY-ree-on',
      },
    },
    pronunciationTip:
      'Stress sits on the second syllable (-STEH- / -STEE-), NOT the first syllable like English “MYS-tery.”',
    catholicSignificance:
      'Translated as sacramentum in the Latin Vulgate (e.g., Eph 5:32 on Christian marriage!). Eastern Catholics still call the Seven Sacraments the “Holy Mysteries”—visible signs communicating the invisible saving work of Christ.',
    scriptureRef: 'Ephesians 5:32',
    scriptureGreek: 'τὸ μυστήριον τοῦτο μέγα ἐστίν, ἐγὼ δὲ λέγω εἰς Χριστὸν καὶ εἰς τὴν ἐκκλησίαν',
    scriptureGreekMonotonic: 'το μυστήριον τούτο μέγα εστίν, εγώ δε λέγω εις Χριστόν και εις την εκκλησίαν',
    scriptureEnglish: 'This is a great mystery [sacrament], and I mean in reference to Christ and the church.',
    catechismRefs: ['CCC 774', 'CCC 1118'],
    liturgicalConnection: 'The acclamation “The Mystery of Faith” (Mysterium Fidei) immediately after the Consecration.',
  },
  {
    id: 'charis',
    greek: 'Χάρις',
    monotonicGreek: 'Χάρις',
    transliteration: 'Cháris',
    strongs: 'G5485',
    category: 'sacraments',
    categoryLabel: 'Sacraments & Grace',
    partOfSpeech: 'Noun (fem.)',
    gloss: 'Grace; unmerited favor; participation in God’s life',
    syllables: [
      { greek: 'Χά', koine: 'KHAH', ecclesiastical: 'KHAH', stressed: true },
      { greek: 'ρις', koine: 'ris', ecclesiastical: 'rees', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/ˈkʰa.ris/',
        respelling: 'KHAH-ris',
        ttsPrompt: 'KHAH-rees',
      },
      ecclesiastical: {
        ipa: '/ˈxa.ris/',
        respelling: 'KHAH-rees',
        ttsText: 'Χάρις',
      },
      erasmian: {
        ipa: '/ˈkʰa.ris/',
        respelling: 'KHAH-ris',
      },
    },
    pronunciationTip:
      'Starts with a breathy “kh-” sound, stressed on the first syllable (KHAH-). Notice its family link to Eukharistía and Kecharitōménē!',
    catholicSignificance:
      'Cháris is not merely external legal favor—it is the free, transformative gift of God’s own Trinitarian life poured into our souls (Rom 5:5), healing wounded nature and elevating us to eternal communion with Him.',
    scriptureRef: 'John 1:16–17',
    scriptureGreek: 'καὶ χάριν ἀντὶ χάριτος· ἡ χάρις καὶ ἡ ἀλήθεια διὰ Ἰησοῦ Χριστοῦ ἐγένετο',
    scriptureGreekMonotonic: 'και χάριν αντί χάριτος· η χάρις και η αλήθεια δια Ιησού Χριστού εγένετο',
    scriptureEnglish: 'Grace upon grace... grace and truth came through Jesus Christ.',
    catechismRefs: ['CCC 1996', 'CCC 1997'],
    liturgicalConnection: 'The opening Mass greeting from 2 Cor 13:13: “The grace of our Lord Jesus Christ...”',
  },
  {
    id: 'baptisma',
    greek: 'Βάπτισμα',
    monotonicGreek: 'Βάπτισμα',
    transliteration: 'Báptisma',
    strongs: 'G908',
    category: 'sacraments',
    categoryLabel: 'Sacraments & Grace',
    partOfSpeech: 'Noun (neut.)',
    gloss: 'Baptism; washing/plunge into Christ’s death and resurrection',
    syllables: [
      { greek: 'Βά', koine: 'BAH', ecclesiastical: 'VAH', stressed: true },
      { greek: 'πτι', koine: 'ptee', ecclesiastical: 'ptee', stressed: false },
      { greek: 'σμα', koine: 'zmah', ecclesiastical: 'zmah', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/ˈba.ptiz.ma/',
        respelling: 'BAH-ptee-zmah',
        ttsPrompt: 'BAHP-teez-mah',
      },
      ecclesiastical: {
        ipa: '/ˈva.ptiz.ma/',
        respelling: 'VAH-ptee-zmah',
        ttsText: 'Βάπτισμα',
      },
      erasmian: {
        ipa: '/ˈbap.tis.ma/',
        respelling: 'BAHP-tis-mah',
      },
    },
    pronunciationTip:
      'Before μ, the σ voices softly to “z” (-zmah). Notice β moves from “b” (1st-century Koine) to “v” (Ecclesiastical Greek).',
    catholicSignificance:
      'Not an empty symbol: St. Paul teaches that Baptism truly buries us with Christ so we rise in newness of life (Rom 6:3–4), and St. Peter declares plainly, “Baptism... now saves you” (1 Pet 3:21).',
    scriptureRef: 'Ephesians 4:5',
    scriptureGreek: 'εἷς Κύριος, μία πίστις, ἓν βάπτισμα',
    scriptureGreekMonotonic: 'εις Κύριος, μία πίστις, εν βάπτισμα',
    scriptureEnglish: 'One Lord, one faith, one baptism.',
    catechismRefs: ['CCC 1214', 'CCC 1215'],
    liturgicalConnection: 'The Easter Vigil renewal of Baptismal Promises and the Creed’s “one Baptism for the forgiveness of sins.”',
  },
  {
    id: 'chrisma',
    greek: 'Χρίσμα',
    monotonicGreek: 'Χρίσμα',
    transliteration: 'Chrísma',
    strongs: 'G5545',
    category: 'sacraments',
    categoryLabel: 'Sacraments & Grace',
    partOfSpeech: 'Noun (neut.)',
    gloss: 'Anointing; Sacred Chrism; Seal of the Holy Spirit',
    syllables: [
      { greek: 'Χρί', koine: 'KHREE', ecclesiastical: 'KHREE', stressed: true },
      { greek: 'σμα', koine: 'zmah', ecclesiastical: 'zmah', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/ˈkʰriz.ma/',
        respelling: 'KHREEZ-mah',
        ttsPrompt: 'KHREEZ-mah',
      },
      ecclesiastical: {
        ipa: '/ˈxriz.ma/',
        respelling: 'KHREEZ-mah',
        ttsText: 'Χρίσμα',
      },
      erasmian: {
        ipa: '/ˈkʰris.ma/',
        respelling: 'KHRIS-mah',
      },
    },
    pronunciationTip:
      'Same root as Christós (“Anointed One”)! Stress the first syllable (KHREEZ-mah) with σ voiced to “z” before μ.',
    catholicSignificance:
      'St. John reminds the faithful, “You have been anointed [chrísma] by the Holy One” (1 Jn 2:20). This gives us the Sacred Chrism consecrated by the bishop at the Chrism Mass and the Eastern name for Confirmation: Chrismation.',
    scriptureRef: '1 John 2:20',
    scriptureGreek: 'καὶ ὑμεῖς χρίσμα ἔχετε ἀπὸ τοῦ Ἁγίου',
    scriptureGreekMonotonic: 'και υμείς χρίσμα έχετε από του Αγίου',
    scriptureEnglish: 'But you have been anointed [have a chrism] by the Holy One.',
    catechismRefs: ['CCC 1289', 'CCC 1294'],
    liturgicalConnection: 'Consecration of Sacred Chrism during Holy Week and the anointing on the forehead in Confirmation.',
  },
  {
    id: 'metanoia',
    greek: 'Μετάνοια',
    monotonicGreek: 'Μετάνοια',
    transliteration: 'Metánoia',
    strongs: 'G3341',
    category: 'sacraments',
    categoryLabel: 'Sacraments & Grace',
    partOfSpeech: 'Noun (fem.)',
    gloss: 'Repentance; radical conversion of mind and heart',
    syllables: [
      { greek: 'Με', koine: 'meh', ecclesiastical: 'meh', stressed: false },
      { greek: 'τά', koine: 'TAH', ecclesiastical: 'TAH', stressed: true },
      { greek: 'νοι', koine: 'nü', ecclesiastical: 'nee', stressed: false },
      { greek: 'α', koine: 'ah', ecclesiastical: 'ah', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/meˈta.ny.a/',
        respelling: 'meh-TAH-nü-ah',
        ttsPrompt: 'meh-TAH-nee-ah',
      },
      ecclesiastical: {
        ipa: '/meˈta.ni.a/',
        respelling: 'meh-TAH-nee-ah',
        ttsText: 'Μετάνοια',
      },
      erasmian: {
        ipa: '/meˈta.noi.a/',
        respelling: 'meh-TAH-noy-ah',
      },
    },
    pronunciationTip:
      'Accent sits clearly on the second syllable (-TAH-), not on -noy- as in casual English usage.',
    catholicSignificance:
      'From metá (“change/beyond”) + noûs (“mind/heart”). Jesus’ first word in Mark’s Gospel is “Repent [metanoeîte] and believe in the Gospel!”—not mere passing regret, but a lifelong interior reorientation toward God realized sacramentally in Penance and Reconciliation.',
    scriptureRef: 'Mark 1:15',
    scriptureGreek: 'μετανοεῖτε καὶ πιστεύετε ἐν τῷ εὐαγγελίῳ',
    scriptureGreekMonotonic: 'μετανοείτε και πιστεύετε εν τω ευαγγελίω',
    scriptureEnglish: 'Repent, and believe in the gospel.',
    catechismRefs: ['CCC 1427', 'CCC 1431'],
    liturgicalConnection: 'Ash Wednesday imposition of ashes and the Sacrament of Penance and Reconciliation.',
  },
  {
    id: 'exomologeomai',
    greek: 'Ἐξομολογέομαι',
    monotonicGreek: 'Εξομολογέομαι',
    transliteration: 'Exomologéomai',
    strongs: 'G1843',
    category: 'sacraments',
    categoryLabel: 'Sacraments & Grace',
    partOfSpeech: 'Verb (mid. dep.)',
    gloss: 'To confess sins openly; to acknowledge in praise',
    syllables: [
      { greek: 'Ἐξ', koine: 'eks', ecclesiastical: 'eks', stressed: false },
      { greek: 'ο', koine: 'oh', ecclesiastical: 'oh', stressed: false },
      { greek: 'μο', koine: 'moh', ecclesiastical: 'moh', stressed: false },
      { greek: 'λο', koine: 'loh', ecclesiastical: 'loh', stressed: false },
      { greek: 'γέ', koine: 'GEH', ecclesiastical: 'YEH', stressed: true },
      { greek: 'ο', koine: 'oh', ecclesiastical: 'oh', stressed: false },
      { greek: 'μαι', koine: 'meh', ecclesiastical: 'meh', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/ek.so.mo.loˈge.o.mɛ/',
        respelling: 'ek-soh-moh-loh-GEH-oh-meh',
        ttsPrompt: 'ek-soh-moh-loh-GEH-oh-meh',
      },
      ecclesiastical: {
        ipa: '/e.kso.mo.loˈʝe.o.me/',
        respelling: 'ek-soh-moh-loh-YEH-oh-meh',
        ttsText: 'Εξομολογέομαι',
      },
      erasmian: {
        ipa: '/ek.so.mo.loˈɡe.o.mai/',
        respelling: 'ek-soh-moh-loh-GEH-oh-my',
      },
    },
    pronunciationTip:
      'In both 1st-century Koine and Ecclesiastical Greek, the ending -αι sounds like “eh” (not “eye”). Stress sits cleanly on -GEH- / -YEH-.',
    catholicSignificance:
      'Literally “to say the exact same word out loud” (ek + homós + légō)—agreeing truthfully with God about our sins and His mercy. Used in James 5:16 (“confess your sins to one another”) and in the Didache (c. AD 70) for liturgical confession before the Eucharist.',
    scriptureRef: 'James 5:16',
    scriptureGreek: 'ἐξομολογεῖσθε οὖν ἀλλήλοις τὰς ἁμαρτίας',
    scriptureGreekMonotonic: 'εξομολογείσθε ουν αλλήλοις τας αμαρτίας',
    scriptureEnglish: 'Therefore confess your sins to one another, and pray for one another, that you may be healed.',
    catechismRefs: ['CCC 1455', 'CCC 1456'],
    liturgicalConnection: 'The Confiteor (“I confess to almighty God...”) and the Sacrament of Confession.',
  },
  {
    id: 'theosis',
    greek: 'Θέωσις',
    monotonicGreek: 'Θέωσις',
    transliteration: 'Théōsis',
    strongs: 'cf. 2 Pet 1:4',
    category: 'sacraments',
    categoryLabel: 'Sacraments & Grace',
    partOfSpeech: 'Noun (fem.)',
    gloss: 'Divinization; sharing in the divine nature by grace',
    syllables: [
      { greek: 'Θέ', koine: 'THEH', ecclesiastical: 'THEH', stressed: true },
      { greek: 'ω', koine: 'oh', ecclesiastical: 'oh', stressed: false },
      { greek: 'σις', koine: 'sis', ecclesiastical: 'sees', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/ˈtʰe.o.sis/',
        respelling: 'THEH-oh-sis',
        ttsPrompt: 'THEH-oh-sis',
      },
      ecclesiastical: {
        ipa: '/ˈθe.o.sis/',
        respelling: 'THEH-oh-sees',
        ttsText: 'Θέωσις',
      },
      erasmian: {
        ipa: '/ˈtʰe.ɔː.sis/',
        respelling: 'THEH-oh-sis',
      },
    },
    pronunciationTip:
      'Stress falls on the first syllable (THEH-oh-sis), not the second! Keep “theh” and “oh” distinct.',
    catholicSignificance:
      'Rooted in 2 Peter 1:4 (“that you may become partakers of the divine nature,” theías koinōnoì phýseōs). As St. Athanasius and St. Thomas Aquinas teach (quoted in CCC 460), “The Son of God became man so that we might become God” by grace.',
    scriptureRef: '2 Peter 1:4',
    scriptureGreek: 'ἵνα διὰ τούτων γένησθε θείας κοινωνοὶ φύσεως',
    scriptureGreekMonotonic: 'ίνα δια τούτων γένησθε θείας κοινωνοί φύσεως',
    scriptureEnglish: 'That through these you may become partakers of the divine nature.',
    catechismRefs: ['CCC 460', 'CCC 1988'],
    liturgicalConnection: 'The priest’s quiet prayer mixing water and wine at the Offertory: “May we come to share in the divinity of Christ who humbled himself to share in our humanity.”',
  },

  // =========================================================================
  // 6. GOSPEL, SCRIPTURE & SALVATION
  // =========================================================================
  {
    id: 'euangelion',
    greek: 'Εὐαγγέλιον',
    monotonicGreek: 'Ευαγγέλιον',
    transliteration: 'Euangélion',
    strongs: 'G2098',
    category: 'scripture',
    categoryLabel: 'Scripture & Salvation',
    partOfSpeech: 'Noun (neut.)',
    gloss: 'Gospel; royal proclamation of Good News',
    syllables: [
      { greek: 'Εὐ', koine: 'ev', ecclesiastical: 'ev', stressed: false },
      { greek: 'αγ', koine: 'ahng', ecclesiastical: 'ahng', stressed: false },
      { greek: 'γέ', koine: 'GEH', ecclesiastical: 'GEH', stressed: true },
      { greek: 'λι', koine: 'lee', ecclesiastical: 'lee', stressed: false },
      { greek: 'ον', koine: 'on', ecclesiastical: 'on', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/eβ.aŋˈge.li.on/',
        respelling: 'ev-ahng-GEH-lee-on',
        ttsPrompt: 'ev-ahng-GEH-lee-on',
      },
      ecclesiastical: {
        ipa: '/ev.aŋˈɟe.li.on/',
        respelling: 'ev-ahng-GEH-lee-on',
        ttsText: 'Ευαγγέλιον',
      },
      erasmian: {
        ipa: '/eu.aŋˈɡe.li.on/',
        respelling: 'yoo-ahng-GEH-lee-on',
      },
    },
    pronunciationTip:
      'Two classic Koine rules in one word: (1) εὐ before a vowel is “ev-”; (2) double γγ (gamma-gamma) is ALWAYS pronounced “ng” (like “finger”), never “gg”!',
    catholicSignificance:
      'In the Roman world, an euangélion announced an emperor’s victory or enthronement. The Evangelists reclaim it for the royal reign of Jesus Christ crucified and risen—the living Good News handed down by the Apostles.',
    scriptureRef: 'Mark 1:1',
    scriptureGreek: 'Ἀρχὴ τοῦ εὐαγγελίου Ἰησοῦ Χριστοῦ Υἱοῦ Θεοῦ',
    scriptureGreekMonotonic: 'Αρχή του ευαγγελίου Ιησού Χριστού Υιού Θεού',
    scriptureEnglish: 'The beginning of the gospel of Jesus Christ, the Son of God.',
    catechismRefs: ['CCC 75', 'CCC 125'],
    liturgicalConnection: 'The solemn procession with the Book of the Gospels (Evangeliary) and the Gospel proclamation at Mass.',
  },
  {
    id: 'theopneustos',
    greek: 'Θεόπνευστος',
    monotonicGreek: 'Θεόπνευστος',
    transliteration: 'Theópneustos',
    strongs: 'G2315',
    category: 'scripture',
    categoryLabel: 'Scripture & Salvation',
    partOfSpeech: 'Adjective',
    gloss: 'God-breathed; divinely inspired',
    syllables: [
      { greek: 'Θε', koine: 'theh', ecclesiastical: 'theh', stressed: false },
      { greek: 'ό', koine: 'OH', ecclesiastical: 'OH', stressed: true },
      { greek: 'πνευ', koine: 'pnef', ecclesiastical: 'pnef', stressed: false },
      { greek: 'στος', koine: 'stos', ecclesiastical: 'stos', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/tʰeˈo.pneɸ.stos/',
        respelling: 'theh-OH-pnef-stos',
        ttsPrompt: 'theh-OH-pnef-stos',
      },
      ecclesiastical: {
        ipa: '/θeˈo.pnef.stos/',
        respelling: 'theh-OH-pnef-stos',
        ttsText: 'Θεόπνευστος',
      },
      erasmian: {
        ipa: '/tʰeˈo.pneus.tos/',
        respelling: 'theh-OH-pnyoos-tos',
      },
    },
    pronunciationTip:
      'Stress falls on -OH-, and ευ before the voiceless σ becomes “ef” (-pnef-stos). Keep the “p” audible before “n”!',
    catholicSignificance:
      'St. Paul’s luminous word in 2 Timothy 3:16 for the divine inspiration of Sacred Scripture: God is the primary Author breathing through human authors who wrote freely as true instruments of the Holy Spirit (Dei Verbum 11).',
    scriptureRef: '2 Timothy 3:16',
    scriptureGreek: 'πᾶσα γραφὴ θεόπνευστος καὶ ὠφέλιμος πρὸς διδασκαλίαν',
    scriptureGreekMonotonic: 'πάσα γραφή θεόπνευστος και ωφέλιμος προς διδασκαλίαν',
    scriptureEnglish: 'All scripture is inspired by God [God-breathed] and profitable for teaching.',
    catechismRefs: ['CCC 105', 'CCC 106'],
    liturgicalConnection: 'The response after every biblical reading at Mass: “The Word of the Lord — Thanks be to God.”',
  },
  {
    id: 'dikaiosyne',
    greek: 'Δικαιοσύνη',
    monotonicGreek: 'Δικαιοσύνη',
    transliteration: 'Dikaiosýnē',
    strongs: 'G1343',
    category: 'scripture',
    categoryLabel: 'Scripture & Salvation',
    partOfSpeech: 'Noun (fem.)',
    gloss: 'Righteousness; Justification that truly makes a soul just',
    syllables: [
      { greek: 'Δι', koine: 'dee', ecclesiastical: 'thee', stressed: false },
      { greek: 'και', koine: 'keh', ecclesiastical: 'keh', stressed: false },
      { greek: 'ο', koine: 'oh', ecclesiastical: 'oh', stressed: false },
      { greek: 'σύ', koine: 'SÜ', ecclesiastical: 'SEE', stressed: true },
      { greek: 'νη', koine: 'neh', ecclesiastical: 'nee', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/di.kɛ.oˈsy.neː/',
        respelling: 'dee-keh-oh-SÜ-neh',
        ttsPrompt: 'dee-keh-oh-SEE-nay',
      },
      ecclesiastical: {
        ipa: '/ði.ce.oˈsi.ni/',
        respelling: 'thee-keh-oh-SEE-nee',
        ttsText: 'Δικαιοσύνη',
      },
      erasmian: {
        ipa: '/di.kai.oˈsy.neː/',
        respelling: 'dee-kye-oh-SOO-nay',
      },
    },
    pronunciationTip:
      'In historical 1st-century Koine (and Ecclesiastical Greek), αι is pronounced “eh” (not “eye”). Stress sits on -SÜ- / -SEE-.',
    catholicSignificance:
      'At the heart of Romans and the Beatitudes (Mt 5:6). Catholic theology teaches that God’s dikaiosýnē does not merely declare a sinner legally righteous from outside—it truly renews and sanctifies the human heart through Christ’s grace.',
    scriptureRef: 'Matthew 5:6',
    scriptureGreek: 'μακάριοι οἱ πεινῶντες καὶ διψῶντες τὴν δικαιοσύνην',
    scriptureGreekMonotonic: 'μακάριοι οι πεινώντες και διψώντες την δικαιοσύνην',
    scriptureEnglish: 'Blessed are those who hunger and thirst for righteousness.',
    catechismRefs: ['CCC 1987', 'CCC 1992'],
    liturgicalConnection: 'The Beatitudes proclaimed on All Saints’ Day and in the Church’s teaching on Justification.',
  },
  {
    id: 'soteria',
    greek: 'Σωτηρία',
    monotonicGreek: 'Σωτηρία',
    transliteration: 'Sōtēría',
    strongs: 'G4991',
    category: 'scripture',
    categoryLabel: 'Scripture & Salvation',
    partOfSpeech: 'Noun (fem.)',
    gloss: 'Salvation; deliverance; spiritual healing and wholeness',
    syllables: [
      { greek: 'Σω', koine: 'soh', ecclesiastical: 'soh', stressed: false },
      { greek: 'τη', koine: 'teh', ecclesiastical: 'tee', stressed: false },
      { greek: 'ρί', koine: 'REE', ecclesiastical: 'REE', stressed: true },
      { greek: 'α', koine: 'ah', ecclesiastical: 'ah', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/so.teːˈri.a/',
        respelling: 'soh-teh-REE-ah',
        ttsPrompt: 'soh-tay-REE-ah',
      },
      ecclesiastical: {
        ipa: '/so.tiˈri.a/',
        respelling: 'soh-tee-REE-ah',
        ttsText: 'Σωτηρία',
      },
      erasmian: {
        ipa: '/sɔː.teːˈri.a/',
        respelling: 'soh-tay-REE-ah',
      },
    },
    pronunciationTip:
      'Stress falls clearly on -REE- with a crisp final “-ah.” Root of the theological term “soteriology.”',
    catholicSignificance:
      'Encompasses rescue from sin and death as well as total healing of body and soul (from sṓzō, “to save / make whole”). Catholic Scripture speaks of salvation in past, present, and future tenses: saved at Baptism, being saved daily in grace (Phil 2:12), and hoping in final glory.',
    scriptureRef: 'Luke 19:9',
    scriptureGreek: 'Σήμερον σωτηρία τῷ οἴκῳ τούτῳ ἐγένετο',
    scriptureGreekMonotonic: 'Σήμερον σωτηρία τω οίκω τούτω εγένετο',
    scriptureEnglish: 'Today salvation has come to this house.',
    catechismRefs: ['CCC 430', 'CCC 161'],
    liturgicalConnection: 'The Benedictus of Zechariah sung every morning at Lauds (“a horn of salvation for us”).',
  },
  {
    id: 'pistis',
    greek: 'Πίστις',
    monotonicGreek: 'Πίστις',
    transliteration: 'Pístis',
    strongs: 'G4102',
    category: 'scripture',
    categoryLabel: 'Scripture & Salvation',
    partOfSpeech: 'Noun (fem.)',
    gloss: 'Faith; steadfast fidelity; obedient trust',
    syllables: [
      { greek: 'Πί', koine: 'PEE', ecclesiastical: 'PEE', stressed: true },
      { greek: 'στις', koine: 'stis', ecclesiastical: 'stees', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/ˈpi.stis/',
        respelling: 'PEE-stis',
        ttsPrompt: 'PEE-stis',
      },
      ecclesiastical: {
        ipa: '/ˈpi.stis/',
        respelling: 'PEE-stees',
        ttsText: 'Πίστις',
      },
      erasmian: {
        ipa: '/ˈpis.tis/',
        respelling: 'PIS-tis',
      },
    },
    pronunciationTip:
      'Clean two-syllable word stressed on the first syllable (PEE-stis), with pure “ee” in the stressed vowel.',
    catholicSignificance:
      'In biblical Greek, pístis includes intellectual assent to revealed truth AND faithful, loving obedience (“the obedience of faith,” hypakoḕ písteōs, Rom 1:5). Thus St. Paul and St. James harmonize completely: saving faith is “faith working through love” (Gal 5:6).',
    scriptureRef: 'Galatians 5:6',
    scriptureGreek: 'ἀλλὰ πίστις δι’ ἀγάπης ἐνεργουμένη',
    scriptureGreekMonotonic: 'αλλά πίστις δι’ αγάπης ενεργουμένη',
    scriptureEnglish: 'Only faith working through love.',
    catechismRefs: ['CCC 143', 'CCC 1814'],
    liturgicalConnection: 'The first theological virtue infused at Baptism and professed in the Creed.',
  },
  {
    id: 'agape',
    greek: 'Ἀγάπη',
    monotonicGreek: 'Αγάπη',
    transliteration: 'Agápē',
    strongs: 'G26',
    category: 'scripture',
    categoryLabel: 'Scripture & Salvation',
    partOfSpeech: 'Noun (fem.)',
    gloss: 'Charity; self-giving divine love',
    syllables: [
      { greek: 'Ἀ', koine: 'ah', ecclesiastical: 'ah', stressed: false },
      { greek: 'γά', koine: 'GAH', ecclesiastical: 'GHAH', stressed: true },
      { greek: 'πη', koine: 'peh', ecclesiastical: 'pee', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/aˈga.peː/',
        respelling: 'ah-GAH-peh',
        ttsPrompt: 'ah-GAH-pay',
      },
      ecclesiastical: {
        ipa: '/aˈɣa.pi/',
        respelling: 'ah-GHAH-pee',
        ttsText: 'Αγάπη',
      },
      erasmian: {
        ipa: '/aˈɡa.peː/',
        respelling: 'ah-GAH-pay',
      },
    },
    pronunciationTip:
      'Three syllables stressed in the middle (-GAH-). Note how final η is long “eh/ay” in 1st-century Koine and “ee” in Ecclesiastical Greek.',
    catholicSignificance:
      'Rare in pagan Greek, elevated by the New Testament to name God’s own essence: Ho Theòs agápē estín (“God is love,” 1 Jn 4:8). Translated caritas in the Latin Vulgate—the queen of all virtues that endures forever (1 Cor 13:13).',
    scriptureRef: '1 John 4:8',
    scriptureGreek: 'ὁ Θεὸς ἀγάπη ἐστίν',
    scriptureGreekMonotonic: 'ο Θεός αγάπη εστίν',
    scriptureEnglish: 'God is love.',
    catechismRefs: ['CCC 1822', 'CCC 1826'],
    liturgicalConnection: 'Ubi Caritas chanted on Holy Thursday during the Washing of the Feet.',
  },
  {
    id: 'kerygma',
    greek: 'Κήρυγμα',
    monotonicGreek: 'Κήρυγμα',
    transliteration: 'Kḗrygma',
    strongs: 'G2782',
    category: 'scripture',
    categoryLabel: 'Scripture & Salvation',
    partOfSpeech: 'Noun (neut.)',
    gloss: 'The core apostolic proclamation of Christ crucified and risen',
    syllables: [
      { greek: 'Κή', koine: 'KEH', ecclesiastical: 'KEE', stressed: true },
      { greek: 'ρυ', koine: 'rü', ecclesiastical: 'ree', stressed: false },
      { greek: 'γμα', koine: 'gmah', ecclesiastical: 'ghmah', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/ˈkeː.ryg.ma/',
        respelling: 'KEH-rüg-mah',
        ttsPrompt: 'KAY-reeg-mah',
      },
      ecclesiastical: {
        ipa: '/ˈci.riɣ.ma/',
        respelling: 'KEE-reegh-mah',
        ttsText: 'Κήρυγμα',
      },
      erasmian: {
        ipa: '/ˈkeː.ryɡ.ma/',
        respelling: 'KAY-roog-mah',
      },
    },
    pronunciationTip:
      'Stress falls on the FIRST syllable (KEH- / KEE-), unlike the common English pronunciation “keh-RIG-ma.”',
    catholicSignificance:
      'A herald’s urgent public proclamation. In Catholic evangelization and catechesis, kḗrygma names the primary saving message of the Apostles: Jesus Christ died for our sins, rose on the third day, and calls every heart to conversion.',
    scriptureRef: '1 Corinthians 1:21',
    scriptureGreek: 'εὐδόκησεν ὁ Θεὸς διὰ τῆς μωρίας τοῦ κηρύγματος σῶσαι τοὺς πιστεύοντας',
    scriptureGreekMonotonic: 'ευδόκησεν ο Θεός δια της μωρίας του κηρύγματος σώσαι τους πιστεύοντας',
    scriptureEnglish: 'It pleased God through the folly of what we preach [the kerygma] to save those who believe.',
    catechismRefs: ['CCC 425', 'CCC 426'],
    liturgicalConnection: 'The Easter Vigil Exsultet and every proclamation of the Paschal Mystery.',
  },

  // =========================================================================
  // 7. WORSHIP, PRAYER & ESCHATOLOGY
  // =========================================================================
  {
    id: 'latreia',
    greek: 'Λατρεία',
    monotonicGreek: 'Λατρεία',
    transliteration: 'Latreía',
    strongs: 'G2999',
    category: 'worship',
    categoryLabel: 'Worship & Eschatology',
    partOfSpeech: 'Noun (fem.)',
    gloss: 'Adoration; sacrificial worship owed to God alone',
    syllables: [
      { greek: 'Λα', koine: 'lah', ecclesiastical: 'lah', stressed: false },
      { greek: 'τρεί', koine: 'TREE', ecclesiastical: 'TREE', stressed: true },
      { greek: 'α', koine: 'ah', ecclesiastical: 'ah', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/laˈtri.a/',
        respelling: 'lah-TREE-ah',
        ttsPrompt: 'lah-TREE-ah',
      },
      ecclesiastical: {
        ipa: '/laˈtri.a/',
        respelling: 'lah-TREE-ah',
        ttsText: 'Λατρεία',
      },
      erasmian: {
        ipa: '/laˈtrei.a/',
        respelling: 'lah-TRAY-ah',
      },
    },
    pronunciationTip:
      'In both historical 1st-century Koine and Ecclesiastical Greek, ει is a pure “ee” (lah-TREE-ah), stressed firmly on -TREE-.',
    catholicSignificance:
      'The decisive term in Catholic apologetics and the First Commandment (Mt 4:10; Rom 12:1): latreía (sacrificial adoration) is given ONLY to the Triune God, never to Mary or the Saints (who receive honoring veneration, douleía / hyperdouleía).',
    scriptureRef: 'Romans 12:1',
    scriptureGreek: 'παραστῆσαι τὰ σώματα ὑμῶν θυσίαν ζῶσαν... τὴν λογικὴν λατρείαν ὑμῶν',
    scriptureGreekMonotonic: 'παραστήσαι τα σώματα υμών θυσίαν ζώσαν... την λογικήν λατρείαν υμών',
    scriptureEnglish: 'Present your bodies as a living sacrifice... which is your spiritual worship [latreia].',
    catechismRefs: ['CCC 2096', 'CCC 2132'],
    liturgicalConnection: 'The Sacrifice of the Mass and Eucharistic Adoration before the Monstrance.',
  },
  {
    id: 'doxa',
    greek: 'Δόξα',
    monotonicGreek: 'Δόξα',
    transliteration: 'Dóxa',
    strongs: 'G1391',
    category: 'worship',
    categoryLabel: 'Worship & Eschatology',
    partOfSpeech: 'Noun (fem.)',
    gloss: 'Glory; radiant presence and majesty of God',
    syllables: [
      { greek: 'Δό', koine: 'DOH', ecclesiastical: 'THOH', stressed: true },
      { greek: 'ξα', koine: 'ksah', ecclesiastical: 'ksah', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/ˈdo.ksa/',
        respelling: 'DOH-ksah',
        ttsPrompt: 'DOH-ksah',
      },
      ecclesiastical: {
        ipa: '/ˈðo.ksa/',
        respelling: 'THOH-ksah',
        ttsText: 'Δόξα',
      },
      erasmian: {
        ipa: '/ˈdok.sa/',
        respelling: 'DOK-sah',
      },
    },
    pronunciationTip:
      'Ξ (xi) is always “ks.” In Ecclesiastical Greek, initial δ is a voiced “th” (as in “this”), giving THOH-ksah.',
    catholicSignificance:
      'Translates Hebrew kavod—the blazing visible presence of God in the pillar of fire and Temple cloud. St. John declares “we have beheld his dóxa” (Jn 1:14), and the word gives us both “Doxology” (Glory Be) and “Orthodoxy” (right glory/right worship).',
    scriptureRef: 'Luke 2:14',
    scriptureGreek: 'Δόξα ἐν ὑψίστοις Θεῷ καὶ ἐπὶ γῆς εἰρήνη',
    scriptureGreekMonotonic: 'Δόξα εν υψίστοις Θεώ και επί γης ειρήνη',
    scriptureEnglish: 'Glory to God in the highest, and on earth peace!',
    catechismRefs: ['CCC 293', 'CCC 294'],
    liturgicalConnection: 'The Gloria in Excelsis Deo at Sunday Mass and the “Glory Be” (Lesser Doxology) of the Rosary.',
  },
  {
    id: 'maranatha',
    greek: 'Μαραναθά',
    monotonicGreek: 'Μαραναθά',
    transliteration: 'Maranathá',
    strongs: 'G3134',
    category: 'worship',
    categoryLabel: 'Worship & Eschatology',
    partOfSpeech: 'Aramaic exclamation in Greek',
    gloss: 'Come, O Lord! (or Our Lord has come)',
    syllables: [
      { greek: 'Μα', koine: 'mah', ecclesiastical: 'mah', stressed: false },
      { greek: 'ρα', koine: 'rah', ecclesiastical: 'rah', stressed: false },
      { greek: 'να', koine: 'nah', ecclesiastical: 'nah', stressed: false },
      { greek: 'θά', koine: 'THAH', ecclesiastical: 'THAH', stressed: true },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/ma.ra.naˈtʰa/',
        respelling: 'mah-rah-nah-THAH',
        ttsPrompt: 'mah-rah-nah-THAH',
      },
      ecclesiastical: {
        ipa: '/ma.ra.naˈθa/',
        respelling: 'mah-rah-nah-THAH',
        ttsText: 'Μαραναθά',
      },
      erasmian: {
        ipa: '/ma.ra.naˈtʰa/',
        respelling: 'mah-rah-nah-THAH',
      },
    },
    pronunciationTip:
      'All four vowels are open “ah,” building gently to the final stressed syllable (-THAH).',
    catholicSignificance:
      'An Aramaic liturgical cry preserved verbatim in St. Paul’s Greek letter to Corinth (1 Cor 16:22) and the Didache’s Eucharistic prayer—expressing the Church’s ardent longing for Christ’s coming in the Eucharist and at the end of time.',
    scriptureRef: '1 Corinthians 16:22',
    scriptureGreek: 'Μαράνα θά',
    scriptureGreekMonotonic: 'Μαραναθά',
    scriptureEnglish: 'Our Lord, come!',
    catechismRefs: ['CCC 451', 'CCC 2817'],
    liturgicalConnection: 'The Advent cry of the Church and the closing sentence of the entire Bible (Rev 22:20).',
  },
  {
    id: 'parousia',
    greek: 'Παρουσία',
    monotonicGreek: 'Παρουσία',
    transliteration: 'Parousía',
    strongs: 'G3952',
    category: 'worship',
    categoryLabel: 'Worship & Eschatology',
    partOfSpeech: 'Noun (fem.)',
    gloss: 'Royal Presence; the Glorious Second Coming of Christ',
    syllables: [
      { greek: 'Πα', koine: 'pah', ecclesiastical: 'pah', stressed: false },
      { greek: 'ρου', koine: 'roo', ecclesiastical: 'roo', stressed: false },
      { greek: 'σί', koine: 'SEE', ecclesiastical: 'SEE', stressed: true },
      { greek: 'α', koine: 'ah', ecclesiastical: 'ah', stressed: false },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/pa.ruˈsi.a/',
        respelling: 'pah-roo-SEE-ah',
        ttsPrompt: 'pah-roo-SEE-ah',
      },
      ecclesiastical: {
        ipa: '/pa.ruˈsi.a/',
        respelling: 'pah-roo-SEE-ah',
        ttsText: 'Παρουσία',
      },
      erasmian: {
        ipa: '/pa.ruːˈsi.a/',
        respelling: 'pah-roo-SEE-ah',
      },
    },
    pronunciationTip:
      'Consistent across every pronunciation tradition: four flowing syllables with stress on -SEE-.',
    catholicSignificance:
      'In Greco-Roman antiquity, parousía meant the solemn royal visit of an emperor to a city, whose citizens went out to escort him back in triumph. St. Paul applies it to Christ’s Second Coming in glory to judge the living and the dead (1 Thess 4:15–17).',
    scriptureRef: 'Matthew 24:27',
    scriptureGreek: 'οὕτως ἔσται ἡ παρουσία τοῦ Υἱοῦ τοῦ ἀνθρώπου',
    scriptureGreekMonotonic: 'ούτως έσται η παρουσία του Υιού του ανθρώπου',
    scriptureEnglish: 'So will be the coming [Parousia] of the Son of man.',
    catechismRefs: ['CCC 673', 'CCC 677'],
    liturgicalConnection: 'The Embolism after the Our Father: “as we await the blessed hope and the coming of our Savior, Jesus Christ.”',
  },
  {
    id: 'amen',
    greek: 'Ἀμήν',
    monotonicGreek: 'Αμήν',
    transliteration: 'Amḗn',
    strongs: 'G281',
    category: 'worship',
    categoryLabel: 'Worship & Eschatology',
    partOfSpeech: 'Particle / Title',
    gloss: 'Truly; Firmly; So be it — and a title of Christ Himself',
    syllables: [
      { greek: 'Ἀ', koine: 'ah', ecclesiastical: 'ah', stressed: false },
      { greek: 'μήν', koine: 'MEHN', ecclesiastical: 'MEEN', stressed: true },
    ],
    pronunciations: {
      koine1st: {
        ipa: '/aˈmeːn/',
        respelling: 'ah-MEHN',
        ttsPrompt: 'ah-MAYN',
      },
      ecclesiastical: {
        ipa: '/aˈmin/',
        respelling: 'ah-MEEN',
        ttsText: 'Αμήν',
      },
      erasmian: {
        ipa: '/aˈmeːn/',
        respelling: 'ah-MAYN',
      },
    },
    pronunciationTip:
      'Stress falls on the second syllable (-MEHN in 1st-century Koine, -MEEN in Ecclesiastical Greek).',
    catholicSignificance:
      'From the same Hebrew root as “faith/steadfastness” (emunah). Uniquely, Jesus places Amḗn at the START of His solemn teachings (“Amen, amen, I say to you”), and Revelation 3:14 names Christ Himself “the Amen, the faithful and true witness.”',
    scriptureRef: 'Revelation 3:14',
    scriptureGreek: 'Τάδε λέγει ὁ Ἀμήν, ὁ μάρτυς ὁ πιστὸς καὶ ἀληθινός',
    scriptureGreekMonotonic: 'Τάδε λέγει ο Αμήν, ο μάρτυς ο πιστός και αληθινός',
    scriptureEnglish: 'The words of the Amen, the faithful and true witness.',
    catechismRefs: ['CCC 1061', 'CCC 1062', 'CCC 1065'],
    liturgicalConnection: 'The Great Amen ratifying the Eucharistic Prayer and the personal “Amen” spoken when receiving Holy Communion.',
  },
];

export const KOINE_ALPHABET: GreekAlphabetItem[] = [
  { upper: 'Α', lower: 'α', name: 'Alpha', greekName: 'Άλφα', koineSound: 'a as in father', ecclesiasticalSound: 'a as in father', ipaKoine: '/a/', exampleGreek: 'Ἀγάπη', exampleGloss: 'Love', ttsSample: 'Άλφα. Αγάπη.' },
  { upper: 'Β', lower: 'β', name: 'Beta', greekName: 'Βήτα', koineSound: 'b / soft bilabial v', ecclesiasticalSound: 'v as in vine', ipaKoine: '/b ~ β/', exampleGreek: 'Βάπτισμα', exampleGloss: 'Baptism', ttsSample: 'Βήτα. Βάπτισμα.' },
  { upper: 'Γ', lower: 'γ', name: 'Gamma', greekName: 'Γάμμα', koineSound: 'g (ng before γ/κ/χ)', ecclesiasticalSound: 'gh / y before ε,ι', ipaKoine: '/g ~ ɣ/', exampleGreek: 'Γραφή', exampleGloss: 'Scripture', ttsSample: 'Γάμμα. Γραφή.' },
  { upper: 'Δ', lower: 'δ', name: 'Delta', greekName: 'Δέλτα', koineSound: 'd / soft th (this)', ecclesiasticalSound: 'th as in this', ipaKoine: '/d ~ ð/', exampleGreek: 'Δόξα', exampleGloss: 'Glory', ttsSample: 'Δέλτα. Δόξα.' },
  { upper: 'Ε', lower: 'ε', name: 'Epsilon', greekName: 'Έψιλον', koineSound: 'e as in met', ecclesiasticalSound: 'e as in met', ipaKoine: '/e/', exampleGreek: 'Ἐκκλησία', exampleGloss: 'Church', ttsSample: 'Έψιλον. Εκκλησία.' },
  { upper: 'Ζ', lower: 'ζ', name: 'Zeta', greekName: 'Ζήτα', koineSound: 'z as in zeal', ecclesiasticalSound: 'z as in zeal', ipaKoine: '/z/', exampleGreek: 'Ζωή', exampleGloss: 'Life', ttsSample: 'Ζήτα. Ζωή.' },
  { upper: 'Η', lower: 'η', name: 'Eta', greekName: 'Ήτα', koineSound: 'long e (moving to ee)', ecclesiasticalSound: 'ee as in meet', ipaKoine: '/eː ~ i/', exampleGreek: 'Ἀμήν', exampleGloss: 'Amen', ttsSample: 'Ήτα. Αμήν.' },
  { upper: 'Θ', lower: 'θ', name: 'Theta', greekName: 'Θήτα', koineSound: 'th as in think (or tʰ)', ecclesiasticalSound: 'th as in think', ipaKoine: '/tʰ ~ θ/', exampleGreek: 'Θεοτόκος', exampleGloss: 'Mother of God', ttsSample: 'Θήτα. Θεοτόκος.' },
  { upper: 'Ι', lower: 'ι', name: 'Iota', greekName: 'Ιώτα', koineSound: 'ee as in machine', ecclesiasticalSound: 'ee as in machine', ipaKoine: '/i/', exampleGreek: 'Ἰησοῦς', exampleGloss: 'Jesus', ttsSample: 'Ιώτα. Ιησούς.' },
  { upper: 'Κ', lower: 'κ', name: 'Kappa', greekName: 'Κάππα', koineSound: 'k as in king', ecclesiasticalSound: 'k as in king', ipaKoine: '/k/', exampleGreek: 'Κύριος', exampleGloss: 'Lord', ttsSample: 'Κάππα. Κύριος.' },
  { upper: 'Λ', lower: 'λ', name: 'Lambda', greekName: 'Λάμδα', koineSound: 'l as in light', ecclesiasticalSound: 'l as in light', ipaKoine: '/l/', exampleGreek: 'Λόγος', exampleGloss: 'Word', ttsSample: 'Λάμδα. Λόγος.' },
  { upper: 'Μ', lower: 'μ', name: 'Mu', greekName: 'Μυ', koineSound: 'm as in mercy', ecclesiasticalSound: 'm as in mercy', ipaKoine: '/m/', exampleGreek: 'Μυστήριον', exampleGloss: 'Sacrament', ttsSample: 'Μυ. Μυστήριον.' },
  { upper: 'Ν', lower: 'ν', name: 'Nu', greekName: 'Νυ', koineSound: 'n as in name', ecclesiasticalSound: 'n as in name', ipaKoine: '/n/', exampleGreek: 'Ναός', exampleGloss: 'Temple', ttsSample: 'Νυ. Ναός.' },
  { upper: 'Ξ', lower: 'ξ', name: 'Xi', greekName: 'Ξι', koineSound: 'ks as in thanks', ecclesiasticalSound: 'ks as in thanks', ipaKoine: '/ks/', exampleGreek: 'Δόξα', exampleGloss: 'Glory', ttsSample: 'Ξι. Δόξα.' },
  { upper: 'Ο', lower: 'ο', name: 'Omicron', greekName: 'Όμικρον', koineSound: 'o as in cord (short)', ecclesiasticalSound: 'o as in cord (short)', ipaKoine: '/o/', exampleGreek: 'Ὁδός', exampleGloss: 'The Way', ttsSample: 'Όμικρον. Οδός.' },
  { upper: 'Π', lower: 'π', name: 'Pi', greekName: 'Πι', koineSound: 'p as in peace', ecclesiasticalSound: 'p as in peace', ipaKoine: '/p/', exampleGreek: 'Πίστις', exampleGloss: 'Faith', ttsSample: 'Πι. Πίστις.' },
  { upper: 'Ρ', lower: 'ρ', name: 'Rho', greekName: 'Ρω', koineSound: 'tapped/rolled r', ecclesiasticalSound: 'tapped/rolled r', ipaKoine: '/r/', exampleGreek: 'Ῥῆμα', exampleGloss: 'Spoken Word', ttsSample: 'Ρω. Ρήμα.' },
  { upper: 'Σ', lower: 'σ / ς', name: 'Sigma', greekName: 'Σίγμα', koineSound: 's (z before β,γ,δ,μ)', ecclesiasticalSound: 's (z before β,γ,δ,μ)', ipaKoine: '/s ~ z/', exampleGreek: 'Σωτηρία', exampleGloss: 'Salvation', ttsSample: 'Σίγμα. Σωτηρία.' },
  { upper: 'Τ', lower: 'τ', name: 'Tau', greekName: 'Ταυ', koineSound: 't as in truth', ecclesiasticalSound: 't as in truth', ipaKoine: '/t/', exampleGreek: 'Τρώγω', exampleGloss: 'Chew / Eat', ttsSample: 'Ταυ. Τρώγω.' },
  { upper: 'Υ', lower: 'υ', name: 'Upsilon', greekName: 'Ύψιλον', koineSound: 'rounded ü (French u)', ecclesiasticalSound: 'ee as in meet', ipaKoine: '/y/', exampleGreek: 'Θυσία', exampleGloss: 'Sacrifice', ttsSample: 'Ύψιλον. Θυσία.' },
  { upper: 'Φ', lower: 'φ', name: 'Phi', greekName: 'Φι', koineSound: 'f (or aspirated pʰ)', ecclesiasticalSound: 'f as in faith', ipaKoine: '/pʰ ~ f/', exampleGreek: 'Φῶς', exampleGloss: 'Light', ttsSample: 'Φι. Φως.' },
  { upper: 'Χ', lower: 'χ', name: 'Chi', greekName: 'Χι', koineSound: 'kh as in Bach', ecclesiasticalSound: 'kh as in Bach', ipaKoine: '/kʰ ~ x/', exampleGreek: 'Χάρις', exampleGloss: 'Grace', ttsSample: 'Χι. Χάρις.' },
  { upper: 'Ψ', lower: 'ψ', name: 'Psi', greekName: 'Ψι', koineSound: 'ps as in psalm', ecclesiasticalSound: 'ps as in psalm', ipaKoine: '/ps/', exampleGreek: 'Ψυχή', exampleGloss: 'Soul', ttsSample: 'Ψι. Ψυχή.' },
  { upper: 'Ω', lower: 'ω', name: 'Omega', greekName: 'Ωμέγα', koineSound: 'o as in cord', ecclesiasticalSound: 'o as in cord', ipaKoine: '/o/', exampleGreek: 'Ζωή', exampleGloss: 'Life', ttsSample: 'Ωμέγα. Ζωή.' },
];

export const KOINE_SOUND_RULES: GreekSoundRule[] = [
  {
    id: 'rule-ai',
    symbol: 'αι',
    title: 'Alpha-Iota Diphthong',
    koineValue: 'eh (/ɛ/) — as in “met”',
    ecclesiasticalValue: 'eh (/e/) — as in “met”',
    explanation: 'By the 1st century AD, αι had already monophthongized to “eh” (unlike Erasmian “eye”).',
    exampleGreek: 'Δικαιοσύνη',
    exampleRespelling: 'dee-keh-oh-SÜ-neh',
    ttsSample: 'Δικαιοσύνη',
  },
  {
    id: 'rule-ei',
    symbol: 'ει',
    title: 'Epsilon-Iota Diphthong',
    koineValue: 'ee (/i/) — as in “meet”',
    ecclesiasticalValue: 'ee (/i/) — as in “meet”',
    explanation: 'Always a pure “ee” in both 1st-century Koine and Ecclesiastical Greek—crucial for Λειτουργία and Λατρεία.',
    exampleGreek: 'Λατρεία',
    exampleRespelling: 'lah-TREE-ah',
    ttsSample: 'Λατρεία',
  },
  {
    id: 'rule-ou',
    symbol: 'ου',
    title: 'Omicron-Upsilon Diphthong',
    koineValue: 'oo (/u/) — as in “food”',
    ecclesiasticalValue: 'oo (/u/) — as in “food”',
    explanation: 'Universal across all pronunciation traditions: a clean, pure “oo.”',
    exampleGreek: 'Ἐπιούσιος',
    exampleRespelling: 'eh-pee-OO-see-os',
    ttsSample: 'Επιούσιος',
  },
  {
    id: 'rule-eu-au',
    symbol: 'ευ / αυ',
    title: 'Upsilon Glide Diphthongs',
    koineValue: 'ev / av (ef / af before κ,π,τ,χ,φ,θ,σ)',
    ecclesiasticalValue: 'ev / av (ef / af before voiceless)',
    explanation: 'The υ becomes a consonant-like f/v sound: Εὐχαριστία starts “ef-,” while Πνεῦμα is “PNEV-mah.”',
    exampleGreek: 'Εὐχαριστία · Πνεῦμα',
    exampleRespelling: 'ef-kha-ree-STEE-ah · PNEV-mah',
    ttsSample: 'Ευχαριστία. Πνεύμα.',
  },
  {
    id: 'rule-gg',
    symbol: 'γγ / γκ',
    title: 'Gamma Nasal',
    koineValue: 'ng (/ŋg/ or /ŋk/)',
    ecclesiasticalValue: 'ng (/ŋg/ or /ŋk/)',
    explanation: 'Before γ, κ, χ, or ξ, the first γ is pronounced “n/ng”—hence Ἄγγελος (Angel) and Εὐαγγέλιον (Gospel).',
    exampleGreek: 'Εὐαγγέλιον',
    exampleRespelling: 'ev-ahng-GEH-lee-on',
    ttsSample: 'Ευαγγέλιον',
  },
  {
    id: 'rule-breathing',
    symbol: '῾ vs ᾽',
    title: 'Rough & Smooth Breathings',
    koineValue: '῾ adds “h-” (Ἅγιος = HAH-); ᾽ is silent',
    ecclesiasticalValue: 'Both silent in Byzantine/Modern Greek',
    explanation: 'Every Greek word starting with a vowel or ρ carries a breathing mark. Rough breathing (facing right, ῾) sounded as “h” in the 1st century.',
    exampleGreek: 'Ἅγιος · Ὁμοούσιος',
    exampleRespelling: 'HAH-gee-os · hoh-moh-OO-see-os',
    ttsSample: 'Άγιος. Ομοούσιος.',
  },
  {
    id: 'rule-accents',
    symbol: '´  `  ῀',
    title: 'Stress Accents (Acute, Grave, Circumflex)',
    koineValue: 'Always marks the stressed syllable',
    ecclesiasticalValue: 'Always marks the stressed syllable',
    explanation: 'In Koine Greek, all three written accents indicate which syllable gets spoken stress—making Greek stress 100% predictable on sight.',
    exampleGreek: 'Κεχαριτωμένη',
    exampleRespelling: 'keh-kha-ree-toh-MEH-neh',
    ttsSample: 'Κεχαριτωμένη',
  },
];
