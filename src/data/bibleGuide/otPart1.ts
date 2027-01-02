import type { BibleGuideBook } from './types';

export const OT_PART_1_BOOKS: BibleGuideBook[] = [
  {
    order: 1,
    slug: 'genesis',
    name: 'Genesis',
    latinName: 'Liber Genesis',
    abbreviation: 'Gen',
    testament: 'Old Testament',
    section: 'Pentateuch',
    isDeuterocanonical: false,
    chaptersCount: 50,
    imageSlug: '01-genesis',
    imageWikiTitle: 'The Creation of Adam',
    imageFallbackTitles: ['Sistine Chapel ceiling'],
    imageTitle: 'The Sacrifice of Isaac on Mount Moriah — Genesis 22:9–13',
    imageAttribution: 'Angel stays Abraham’s knife over the bound Isaac on the stone altar as the ram stands caught in thorns.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'Traditionally Moses (compiled and shaped from inspired patriarchal traditions)',
    dateWritten: 'c. 1450–1250 BC (final canonical form by the post-exilic era)',
    quotation: {
      text: 'In the beginning, when God created the heavens and the earth… God created mankind in his image; in the image of God he created them; male and female he created them.',
      reference: 'Genesis 1:1, 27'
    },
    summary:
      'Genesis opens the drama of salvation in two sweeping movements. Chapters 1–11 recount primeval history: God speaks a good cosmos into being as a cosmic temple, crowns creation with man and woman, and responds to Adam and Eve’s Fall with mercy—promising a Redeemer in the Protoevangelium (3:15), renewing creation after the Flood through Noah, and scattering proud Babel. Chapters 12–50 trace God’s covenant family through Abraham, Isaac, Jacob (renamed Israel), and Joseph, whose suffering in Egypt turns to providence that saves the twelve tribes from famine.',
    mainMessage:
      'One transcendent, loving God created all things good out of nothing; human sin shattered communion, yet God immediately initiates a covenantal rescue plan to bless every family on earth through Abraham’s seed.',
    pointsToJesus:
      'Jesus is the New Adam who obeys where the first Adam fell (Rom 5:14), the seed of the Woman who crushes the serpent’s head (Gen 3:15), the beloved Son carrying wood up Mount Moriah like Isaac (Gen 22), the true Ladder between heaven and earth (Gen 28:12; Jn 1:51), and the rejected brother Joseph who forgives his betrayers to save the world.',
    usedInNewTestament:
      'Quoted or echoed over 200 times across the New Testament: John 1:1 mirrors Genesis 1:1; Jesus grounds the indissolubility of marriage in Genesis 1:27 and 2:24 (Mt 19:4–6); Paul builds his theology of faith and justification on Abraham (Rom 4; Gal 3); and Hebrews 7 reveals Christ as High Priest forever in the order of Melchizedek (Gen 14:18).',
    mainCharacters: [
      'Adam & Eve — First parents of humanity created in God’s image',
      'Noah — Righteous patriarch saved with his household through the Ark',
      'Abraham & Sarah — Father and mother of the covenant of faith',
      'Isaac — Child of promise offered by Abraham on Mount Moriah',
      'Rebekah — Faithful wife of Isaac and mother of Esau and Jacob',
      'Jacob (Israel) — Father of the twelve tribes who wrestled with God',
      'Joseph — Sold into Egypt, exalted to save Israel from famine'
    ],
    majorChapters: [
      'Ch. 1–2: Seven-day creation, Imago Dei, Sabbath, and institution of Marriage',
      'Ch. 3: The Fall, Original Sin, and the Protoevangelium (3:15)',
      'Ch. 6–9: The Flood, Noah’s Ark, and the Rainbow Covenant',
      'Ch. 12, 15, 17: Call of Abraham and the threefold covenant oath',
      'Ch. 22: The Akedah — Abraham’s sacrifice of Isaac on Mount Moriah',
      'Ch. 37–50: Joseph’s betrayal, rise in Egypt, forgiveness, and Judah’s royal blessing (49:10)'
    ],
    difficultPassages:
      'The six days of creation (Gen 1) and the differing sequence of Genesis 2 do not clash with modern science. Following St. Augustine, St. Thomas Aquinas, and the Pontifical Biblical Commission, Catholic exegesis recognizes Genesis 1 as a liturgical hymn presenting the universe as a sacred temple ordered in two triads (forming realms Days 1–3, filling them Days 4–6) culminating in Sabbath worship. The Church affirms real monogenism and a real historical Fall (CCC 390) without demanding a literal 144-hour clock.',
    catholicBeliefsAndDogmas:
      'Creation ex nihilo (Gen 1:1; CCC 296); Original Sin and its transmission (Gen 3; CCC 396–409); Mary as the New Eve and the Immaculate Conception prefigured in the total enmity of Gen 3:15 (Ineffabilis Deus); Sacrament of Matrimony as one indissoluble flesh (Gen 2:24); Baptism prefigured by Noah’s Ark (1 Pt 3:20–21); and the Eucharistic priesthood of bread and wine prefigured by Melchizedek (Gen 14:18).',
    inspirationalLines: [
      '“God looked at everything he had made, and found it very good.” (Gen 1:31)',
      '“Even though you meant harm to me, God meant it for good, to achieve this present end, the survival of many people.” (Gen 50:20)',
      '“Look up at the sky and count the stars, if you can. Just so shall your descendants be.” (Gen 15:5)'
    ],
    timelinePeriod: 1,
    timelineEra: 'Early World & Patriarchs',
    timelineDate: 'Creation – c. 1650 BC',
    timelineEvent: 'Creation, Fall, Flood & Covenants with Abraham, Isaac, Jacob',
    timelineTransition: 'Israel’s seventy souls dwell in Egypt → Exodus'
  },
  {
    order: 2,
    slug: 'exodus',
    name: 'Exodus',
    latinName: 'Liber Exodus',
    abbreviation: 'Ex',
    testament: 'Old Testament',
    section: 'Pentateuch',
    isDeuterocanonical: false,
    chaptersCount: 40,
    imageSlug: '02-exodus',
    imageWikiTitle: 'Moses (Michelangelo)',
    imageFallbackTitles: ['San Pietro in Vincoli'],
    imageTitle: 'The Parting of the Red Sea — Exodus 14:21–22',
    imageAttribution: 'Moses lifts his staff over the glistening seabed as towering walls of sea water part beneath a shaft of light and Israelites surge safely across.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'Traditionally Moses (incorporating ancient Sinai liturgical and legal codes)',
    dateWritten: 'c. 1446–1250 BC (preserved and edited through the monarchy and exile)',
    quotation: {
      text: 'God replied to Moses: “I am who I am.” Then he added: “This is what you will tell the Israelites: I AM has sent me to you.”',
      reference: 'Exodus 3:14'
    },
    summary:
      'Exodus narrates how the enslaved descendants of Jacob are transformed into God’s priestly nation. Chapters 1–18 recount Moses’ birth, the Burning Bush revelation of God’s Name (YHWH), the Ten Plagues judging Egypt’s false gods, the Passover Lamb, the parting of the Red Sea, and heavenly manna in the desert. Chapters 19–40 chronicle the Covenant at Mount Sinai: the Ten Commandments, the golden calf crisis and Moses’ heroic intercession, and the construction of the Tabernacle and Ark of the Covenant filled with God’s Glory cloud.',
    mainMessage:
      'Liberation is never an end in itself: God frees His people from slavery specifically so they may worship Him in truth and become “a kingdom of priests, a holy nation” (Ex 19:6).',
    pointsToJesus:
      'Jesus is the New Moses who delivers humanity from sin’s bondage; He is the unblemished Passover Lamb whose blood saves from eternal death (Ex 12; Jn 1:29); the true Manna come down from heaven (Ex 16; Jn 6:32–35); the Struck Rock pouring living water (Ex 17; 1 Cor 10:4); and His flesh is the true Tabernacle dwelling among us (Ex 40; Jn 1:14).',
    usedInNewTestament:
      'Foundational to Christian liturgy and Christology: at the Transfiguration Moses and Elijah discuss Jesus’ “exodus” in Jerusalem (Lk 9:31); Jesus institutes the Eucharist during Passover using Sinai’s “blood of the covenant” language (Ex 24:8; Mt 26:28); and 1 Corinthians 10 interprets the Red Sea and manna as direct types of Baptism and Eucharist.',
    mainCharacters: [
      'Moses — Prophet, lawgiver, and covenant mediator who speaks with God face to face',
      'Aaron — Moses’ brother and Israel’s first High Priest',
      'Miriam — Prophetess who protects infant Moses and leads the Victory Song',
      'Pharaoh — Hardened ruler of Egypt opposing the sovereignty of YHWH',
      'Joshua — Moses’ faithful lieutenant who leads Israel in battle against Amalek'
    ],
    majorChapters: [
      'Ch. 3: The Burning Bush and revelation of the Divine Name (I AM)',
      'Ch. 12: Institution of the Passover Lamb and Unleavened Bread',
      'Ch. 14–15: Crossing of the Red Sea and Song of Moses',
      'Ch. 16–17: Manna from heaven and water from the rock at Horeb',
      'Ch. 19–20, 24: Sinai Covenant, Ten Commandments, and Covenant Meal',
      'Ch. 25–40: Ark of the Covenant, Golden Calf, and Glory filling the Tabernacle'
    ],
    difficultPassages:
      'Why does Exodus say God “hardened Pharaoh’s heart” (Ex 9:12)? Catholic theology—echoing St. Thomas Aquinas and the Catechism—observes that Exodus first states ten times that Pharaoh hardened his own heart (Ex 7:13, 8:15, 8:32). God’s “hardening” is permissive: by withdrawing unearned restraining grace and confronting Pharaoh with mercy and truth, the same sun that melts wax hardens clay—God respects human free will while overruling evil for redemption.',
    catholicBeliefsAndDogmas:
      'The Eucharist as the New Passover and New Covenant blood (Ex 12, 24:8; CCC 1334); Baptism prefigured in the Red Sea (CCC 1221); the Ten Commandments as binding moral law (Ex 20; CCC 2056); Real Presence prefigured in the Ark and Bread of the Presence (Ex 25); sacred images commanded for liturgical worship—the golden cherubim on the Ark (Ex 25:18–22) proving Ex 20:4 forbids idols, not sacred art; and Mary as Ark of the New Covenant (Ex 40:35; Lk 1:35).',
    inspirationalLines: [
      '“The LORD will fight for you; you have only to keep still.” (Ex 14:14)',
      '“The LORD is my strength and my refuge; he has become my savior.” (Ex 15:2)',
      '“I myself will go along, to give you rest.” (Ex 33:14)'
    ],
    timelinePeriod: 3,
    timelineEra: 'Egypt & Exodus',
    timelineDate: 'c. 1446 / 1280 BC',
    timelineEvent: 'Passover, Red Sea Crossing & Covenant at Mount Sinai',
    timelineTransition: 'God dwells in the Tabernacle; worship laws follow → Leviticus'
  },
  {
    order: 3,
    slug: 'leviticus',
    name: 'Leviticus',
    latinName: 'Liber Leviticus',
    abbreviation: 'Lev',
    testament: 'Old Testament',
    section: 'Pentateuch',
    isDeuterocanonical: false,
    chaptersCount: 27,
    imageSlug: '03-leviticus',
    imageWikiTitle: 'Arch of Titus',
    imageFallbackTitles: ['Menorah (Temple)', 'Tabernacle'],
    imageTitle: 'Fire from the Lord Consuming the Altar Offering — Leviticus 9:23–24',
    imageAttribution: 'A blazing pillar of fire descends from heaven onto the bronze altar as Moses and Aaron raise their hands in blessing and the astonished assembly falls in awe.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'Moses and the Aaronic Priestly Tradition',
    dateWritten: 'Sinai legal core c. 1446–1250 BC; compiled in priestly form by 6th century BC',
    quotation: {
      text: 'Be holy, for I, the LORD, your God, am holy… You shall love your neighbor as yourself. I am the LORD.',
      reference: 'Leviticus 19:2, 18'
    },
    summary:
      'Set entirely at the foot of Mount Sinai during a single month, Leviticus is Israel’s liturgical manual answering one urgent question: how can a sinful people dwell near an infinitely holy God? Chapters 1–7 prescribe the five great sacrifices (holocaust, grain, peace, sin, and guilt offerings). Chapters 8–10 narrate Aaron’s priestly ordination. Chapters 11–16 govern ritual purity and climax in Yom Kippur (the Day of Atonement). Chapters 17–27 form the Holiness Code—uniting liturgy, sexual integrity, care for the poor, sacred feasts, and the Jubilee Year.',
    mainMessage:
      'Holiness is not merely ritual separation; it is active communion with the Holy One that radiates outward into reverent worship, bodily purity, and radical love of neighbor.',
    pointsToJesus:
      'Jesus fulfills every Levitical sacrifice and priesthood at once: He is both High Priest and spotless Victim entering the heavenly Holy of Holies on the ultimate Day of Atonement (Lev 16; Heb 9:11–14), the Peace Offering shared in Eucharistic communion, and the Proclaimer of the eternal Jubilee Year of liberation (Lev 25; Lk 4:18–19).',
    usedInNewTestament:
      'Jesus selects Leviticus 19:18 (“Love your neighbor as yourself”) as the second greatest commandment (Mt 22:39). The Letter to the Hebrews serves as a sustained Christological commentary on Leviticus 16, showing why animal blood was a shadow pointing to Christ’s once-for-all sacrifice, while 1 Peter 1:16 summons Christians with Leviticus’ refrain: “Be holy, for I am holy.”',
    mainCharacters: [
      'Moses — Mediator receiving God’s liturgical and moral instructions from the Tent',
      'Aaron — High Priest anointed to offer atonement for all Israel',
      'Nadab & Abihu — Priests struck down for offering unauthorized liturgical fire',
      'Eleazar & Ithamar — Faithful surviving sons of Aaron sustaining the priesthood'
    ],
    majorChapters: [
      'Ch. 1–7: The Five Sacrificial Offerings and altar liturgy',
      'Ch. 8–10: Consecration of Aaron and lessons on liturgical reverence',
      'Ch. 16: Yom Kippur — Day of Atonement and the scapegoat',
      'Ch. 19: The Holiness Code and “Love your neighbor as yourself”',
      'Ch. 23: Israel’s Liturgical Calendar (Passover, Pentecost, Booths)',
      'Ch. 25: Sabbatical Year and the Jubilee of debt release and liberty'
    ],
    difficultPassages:
      'Why do Catholics obey Leviticus’ moral laws (like 19:18) while no longer keeping kosher dietary laws or animal sacrifices (Lev 11)? St. Thomas Aquinas (Summa Theologiae I–II, q. 99–104) clarifies the classic threefold distinction in Mosaic Law: Ceremonial precepts (diet, sacrifice, ritual uncleanness) prefigured Christ and ceased when He fulfilled them (Mk 7:19; Acts 10:15); Judicial precepts governed ancient Israel’s civil state; Moral precepts reflect eternal natural law and remain binding forever.',
    catholicBeliefsAndDogmas:
      'Sacrificial nature of the Mass and ministerial priesthood (Lev 1–8; CCC 1539); Confession of specific sins to a priest for forgiveness and atonement (Lev 5:5–6; CCC 1446); the Liturgical Year structured around sacred feasts (Lev 23); Catholic Social Teaching on care for the poor, fair wages, and economic justice (Lev 19:9–15, 25); and the sacredness of life and blood (Lev 17:11).',
    inspirationalLines: [
      '“You shall love your neighbor as yourself. I am the LORD.” (Lev 19:18)',
      '“I will walk among you; I will be your God, and you shall be my people.” (Lev 26:12)',
      '“Proclaim liberty throughout the land for all its inhabitants.” (Lev 25:10)'
    ],
    timelinePeriod: 3,
    timelineEra: 'Egypt & Exodus',
    timelineDate: 'c. 1445 / 1279 BC',
    timelineEvent: 'Aaronic Priesthood, Day of Atonement & Holiness Code at Sinai',
    timelineTransition: 'Israel breaks camp at Sinai to march toward Canaan → Numbers'
  },
  {
    order: 4,
    slug: 'numbers',
    name: 'Numbers',
    latinName: 'Liber Numeri',
    abbreviation: 'Num',
    testament: 'Old Testament',
    section: 'Pentateuch',
    isDeuterocanonical: false,
    chaptersCount: 36,
    imageSlug: '04-numbers',
    imageWikiTitle: 'Mount Nebo',
    imageFallbackTitles: ['Nehushtan', 'Wadi Rum'],
    imageTitle: 'The Bronze Serpent in the Wilderness — Numbers 21:8–9',
    imageAttribution: 'Moses lifts his gaze and points upward to the bronze serpent gleaming atop an acacia pole as a kneeling mother raises her bitten son in faith.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'Traditionally Moses (preserving desert itineraries, censuses, and oracles)',
    dateWritten: 'c. 1406–1210 BC (shaped into final canonical form by the 6th century BC)',
    quotation: {
      text: 'The LORD bless you and keep you! The LORD let his face shine upon you, and be gracious to you! The LORD look upon you kindly and give you peace!',
      reference: 'Numbers 6:24–26'
    },
    summary:
      'Known in Hebrew as Bemidbar (“In the Wilderness”), Numbers traces Israel’s thirty-eight-year pilgrimage from Mount Sinai to the plains of Moab. Chapters 1–10 organize the twelve tribes around the Tabernacle like a liturgical army. Chapters 11–25 chronicle painful rebellions—murmuring for Egypt, refusing to enter Canaan at Kadesh-barnea, Korah’s schism against Aaron’s priesthood, Moses striking the rock, the fiery serpents, and Balaam’s involuntary messianic prophecies. Chapters 26–36 number the new generation ready to inherit the Promised Land.',
    mainMessage:
      'Unbelief turns an eleven-day journey into forty years of wandering, yet God’s covenant fidelity outlasts every human rebellion and brings a renewed generation to the border of promise.',
    pointsToJesus:
      'Jesus explicitly identifies Himself with the Bronze Serpent lifted up by Moses in the desert: “Just as Moses lifted up the serpent in the desert, so must the Son of Man be lifted up” (Num 21:8–9; Jn 3:14). Balaam’s oracle of “a star advancing from Jacob” (Num 24:17) points to the Star of Bethlehem and Christ’s royal scepter, while Aaron’s blossoming rod (Num 17) prefigures Christ’s resurrection.',
    usedInNewTestament:
      'Paul warns the Corinthians using Numbers’ wilderness failures (1 Cor 10:1–11); John 3:14 invokes the bronze serpent to explain the Cross; Hebrews 3–4 reflects on the Kadesh-barnea unbelief to urge Christians to enter God’s Sabbath rest; and Jude 11 warns against repeating Korah’s rebellion against God-given apostolic authority.',
    mainCharacters: [
      'Moses — Intercessor who pleads for Israel’s pardon despite personal weariness',
      'Joshua & Caleb — The only two spies whose faith trusted God to conquer Canaan',
      'Aaron — Confirmed as God’s chosen High Priest when his almond staff blossoms',
      'Balaam — Pagan seer compelled by the Spirit to bless Israel and prophesy the Star',
      'Phinehas — Zealous grandson of Aaron granted a covenant of perpetual priesthood'
    ],
    majorChapters: [
      'Ch. 6: The Nazirite vow and the Aaronic Priestly Blessing',
      'Ch. 13–14: The twelve spies at Kadesh-barnea and sentence of forty years',
      'Ch. 16–17: Korah’s rebellion and Aaron’s blossoming staff',
      'Ch. 20–21: Water at Meribah and the Bronze Serpent of healing',
      'Ch. 22–24: Balaam’s donkey and the messianic prophecy of the Star of Jacob'
    ],
    difficultPassages:
      'Why was Moses barred from entering the Promised Land merely for striking the rock twice (Num 20:11–12)? Catholic exegetes explain that Moses committed a public sin of unbelief and misrepresenting God’s holiness before the assembly—claiming “must we bring water for you?” and striking when told to speak. Yet God’s mercy shone even greater: on Mount Tabor at the Transfiguration, Moses finally stood inside the Promised Land conversing with Jesus Himself.',
    catholicBeliefsAndDogmas:
      'Ordained hierarchical priesthood and the gravity of schism (Korah’s rebellion in Num 16; CCC 1539); the Catholic sacramental principle that God heals through material signs like the Bronze Serpent (Num 21:8–9) and blessed water; the Aaronic Blessing still prayed at Mass on the Solemnity of Mary, Mother of God (Num 6:22–27); and the universal call to intercessory prayer modeled by Moses (Num 14:13–20).',
    inspirationalLines: [
      '“The LORD bless you and keep you! The LORD let his face shine upon you, and be gracious to you!” (Num 6:24–25)',
      '“God is not a human being who speaks falsely, nor a mortal, who feels regret. Is he one to speak and not act?” (Num 23:19)',
      '“A star shall advance from Jacob, and a scepter shall rise from Israel.” (Num 24:17)'
    ],
    timelinePeriod: 4,
    timelineEra: 'Desert Wanderings',
    timelineDate: 'c. 1445–1406 / 1279–1240 BC',
    timelineEvent: 'Forty Years in the Wilderness, Bronze Serpent & Balaam’s Star',
    timelineTransition: 'Israel camps on the plains of Moab facing Jericho → Deuteronomy'
  },
  {
    order: 5,
    slug: 'deuteronomy',
    name: 'Deuteronomy',
    latinName: 'Liber Deuteronomii',
    abbreviation: 'Deut',
    testament: 'Old Testament',
    section: 'Pentateuch',
    isDeuterocanonical: false,
    chaptersCount: 34,
    imageSlug: '05-deuteronomy',
    imageWikiTitle: 'Dead Sea Scrolls',
    imageFallbackTitles: ['Nash Papyrus', 'Shrine of the Book'],
    imageTitle: 'Moses Viewing the Promised Land from Mount Nebo — Deuteronomy 34:1–5',
    imageAttribution: 'At twilight atop the wind-scoured ridge of Mount Nebo, aged Moses leans on his staff gazing down across the Jordan Valley toward Jericho.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'Moses (with chapter 34 recording Moses’ death added by Joshua or a later prophet)',
    dateWritten: 'Mosaic addresses c. 1406 / 1240 BC; rediscovered under King Josiah in 622 BC',
    quotation: {
      text: 'Hear, O Israel! The LORD is our God, the LORD alone! Therefore, you shall love the LORD, your God, with your whole heart, and with your whole being, and with your whole strength.',
      reference: 'Deuteronomy 6:4–5'
    },
    summary:
      'Deuteronomy (“Second Law”) presents Moses’ impassioned farewell testament on the plains of Moab just before his death. Structured like an ancient royal suzerainty treaty, Moses delivers three monumental discourses: recalling God’s faithful guidance across the desert (Ch. 1–4), renewing the Ten Commandments and the Shema with practical laws for a single central sanctuary, just kingship, and care for widows and orphans (Ch. 5–26), and setting before Israel the solemn choice of life or death, blessing or curse (Ch. 27–30). Moses commissions Joshua, views the Promised Land from Mount Nebo, and dies in the Lord’s embrace (Ch. 31–34).',
    mainMessage:
      'True obedience flows not from slavish fear but from wholehearted love of the God who first loved Israel—and every generation must freely choose life through covenant fidelity.',
    pointsToJesus:
      'Moses explicitly prophesies: “A prophet like me will the LORD, your God, raise up for you from among your own kindred; that is the one to whom you shall listen” (Deut 18:15). Peter applies this directly to Jesus (Acts 3:22). Furthermore, by becoming a curse for us hanging on a tree (Deut 21:23; Gal 3:13), Christ lifts the Deuteronomic curse and opens the promised blessing to all nations.',
    usedInNewTestament:
      'Deuteronomy is Jesus’ most frequently quoted Old Testament book. During His forty-day wilderness temptation, every single reply Christ gives Satan is drawn from Deuteronomy (8:3; 6:16; 6:13 in Mt 4:4–10). Jesus proclaims the Shema (Deut 6:4–5) as the First and Greatest Commandment (Mk 12:29–30).',
    mainCharacters: [
      'Moses — Dying lawgiver pouring out his final paternal exhortation to Israel',
      'Joshua — Chosen successor upon whom Moses lays hands to impart the spirit of wisdom',
      'The New Generation of Israel — Sons and daughters entering the covenant anew'
    ],
    majorChapters: [
      'Ch. 5–6: Renewal of the Decalogue and the Shema (“Hear, O Israel”)',
      'Ch. 8: “Not by bread alone” — lessons of humility in the wilderness',
      'Ch. 17–18: Laws for Israel’s future king and promise of the Prophet like Moses',
      'Ch. 28–30: Covenant blessings, curses, and “Choose life” (30:19)',
      'Ch. 32–34: Song of Moses, Blessing of the Tribes, and Moses’ death on Mount Nebo'
    ],
    difficultPassages:
      'Why does Deuteronomy 24:1–4 permit a certificate of divorce when Jesus forbids it? Jesus Himself gives the definitive Catholic exegetical key in Matthew 19:8: “Because of the hardness of your hearts Moses allowed you to divorce your wives, but from the beginning it was not so.” Divine pedagogy accommodates sinful human frailty temporarily in the Old Covenant to restrain worse cruelty, before Christ restores marriage to its original sacramental indissolubility.',
    catholicBeliefsAndDogmas:
      'The primacy of love of God above all things (Deut 6:5; CCC 2083); Human Free Will (“I have set before you life and death… choose life,” Deut 30:19; CCC 1730); Apostolic laying on of hands to transmit authority (Moses laying hands on Joshua, Deut 34:9; CCC 1538); veneration of Sacred Scripture in family education (Deut 6:6–9); and the moral duty to protect the unborn, poor, widow, and stranger (Deut 24:17–22).',
    inspirationalLines: [
      '“I have set before you life and death, the blessing and the curse. Choose life, then, that you and your descendants may live.” (Deut 30:19)',
      '“Be strong and steadfast; have no fear or dread of them, for it is the LORD, your God, who marches with you; he will never fail you or forsake you.” (Deut 31:6)',
      '“Not by bread alone does one live, but by every word that comes forth from the mouth of the LORD.” (Deut 8:3)'
    ],
    timelinePeriod: 4,
    timelineEra: 'Desert Wanderings',
    timelineDate: 'c. 1406 / 1240 BC',
    timelineEvent: 'Moses’ Farewell Covenant Renewal & Death on Mount Nebo',
    timelineTransition: 'Joshua leads Israel across the Jordan River → Joshua'
  },
  {
    order: 6,
    slug: 'joshua',
    name: 'Joshua',
    latinName: 'Liber Iosue',
    abbreviation: 'Josh',
    testament: 'Old Testament',
    section: 'Historical Books',
    isDeuterocanonical: false,
    chaptersCount: 24,
    imageSlug: '06-joshua',
    imageWikiTitle: 'Jericho',
    imageFallbackTitles: ['Tell es-Sultan', 'Jordan River'],
    imageTitle: 'The Ark of the Covenant Crossing the Jordan — Joshua 3:14–17',
    imageAttribution: 'Barefoot Levitical priests carry the Ark with its golden cherubim across the exposed riverbed as Jordan’s waters stand piled back under Joshua’s command.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'Traditionally Joshua (compiled with archival tribal records by a Deuteronomic historian)',
    dateWritten: 'Events c. 1400–1200 BC; compiled during the early monarchy to Babylonian Exile',
    quotation: {
      text: 'I command you: be strong and steadfast! Do not fear nor be dismayed, for the LORD, your God, is with you wherever you go… As for me and my household, we will serve the LORD.',
      reference: 'Joshua 1:9; 24:15'
    },
    summary:
      'Joshua records the fulfillment of God’s ancient land promise to Abraham. Chapters 1–5 recount Joshua’s commissioning, the faith of Rahab the Canaanite in Jericho, and the miraculous parting of the Jordan River as the priests carry the Ark of the Covenant across. Chapters 6–12 narrate the fall of Jericho through liturgical procession and the southern and northern campaigns in Canaan. Chapters 13–21 allot tribal territories and Cities of Refuge, culminating in Joshua’s covenant assembly at Shechem (Ch. 22–24).',
    mainMessage:
      'God keeps every single word He swears: victory belongs not to military might, but to liturgical obedience, courageous faith, and wholehearted rejection of idolatry.',
    pointsToJesus:
      'Joshua literally shares Jesus’ exact Hebrew name—Yeshua (“The LORD saves”). Whereas Moses (the Law) could bring Israel only to the border, Joshua (Jesus) leads God’s people through the waters of Jordan (Baptism) into their heavenly inheritance. Rahab’s scarlet cord hanging from Jericho’s wall (Josh 2:18) is revered by the Church Fathers as a prophetic sign of Christ’s saving Blood.',
    usedInNewTestament:
      'Rahab appears by name in Jesus’ royal genealogy (Mt 1:5), is praised for faith in Hebrews 11:31, and is cited by St. James (Jas 2:25) to show that faith works through charity. Hebrews 4:8 contrasts Joshua’s earthly rest in Canaan with the greater eternal Sabbath rest won by Jesus.',
    mainCharacters: [
      'Joshua — Faithful military leader and covenant successor to Moses',
      'Rahab — Canaanite woman of Jericho whose faith saves her household and places her in Messiah’s lineage',
      'Caleb — Steadfast elder who claims Hebron at age eighty-five',
      'Achan — Israelite whose hidden greed brings defeat at Ai',
      'Eleazar — High Priest supervising the allotment of the land'
    ],
    majorChapters: [
      'Ch. 1–2: God’s charge to Joshua and Rahab’s scarlet cord of faith',
      'Ch. 3–4: The Ark of the Covenant parts the Jordan River',
      'Ch. 6: Liturgical seven-day procession and fall of Jericho’s walls',
      'Ch. 10: Battle of Gibeon where the sun stands still',
      'Ch. 24: Covenant renewal at Shechem (“We will serve the LORD”)'
    ],
    difficultPassages:
      'The commands of herem (“ban” or total destruction of Canaanite cities) are among the hardest passages in Scripture. Catholic scholars (including the Pontifical Biblical Commission’s The Inspiration and Truth of Sacred Scripture, 2014) note three crucial keys: (1) Joshua uses standard Ancient Near Eastern hyperbolic war rhetoric—evident because supposedly “utterly destroyed” peoples immediately reappear alive in Judges 1; (2) Canaanite cults practiced child sacrifice and extreme depravity (Deut 18:9–12); and (3) spiritually, Church Fathers like Origen read herem as the uncompromising uprooting of mortal sin from the soul.',
    catholicBeliefsAndDogmas:
      'Justification by faith working through loving deeds—demonstrated by Rahab (Josh 2; Jas 2:25); the power of liturgical procession and sacred relics/vessels (the Ark at Jericho, Josh 6); Baptism prefigured in crossing the Jordan into the Promised Land (Josh 3); and the domestic church consecrated to God (“As for me and my household, we will serve the LORD,” Josh 24:15; CCC 1656).',
    inspirationalLines: [
      '“Be strong and steadfast! Do not fear nor be dismayed, for the LORD, your God, is with you wherever you go.” (Josh 1:9)',
      '“As for me and my household, we will serve the LORD.” (Josh 24:15)',
      '“Not a single promise that the LORD made to the house of Israel was broken; every one was fulfilled.” (Josh 21:45)'
    ],
    timelinePeriod: 5,
    timelineEra: 'Conquest & Judges',
    timelineDate: 'c. 1406–1200 BC',
    timelineEvent: 'Crossing the Jordan, Fall of Jericho & Covenant at Shechem',
    timelineTransition: 'After Joshua’s death, Israel enters turbulent cycles → Judges'
  },
  {
    order: 7,
    slug: 'judges',
    name: 'Judges',
    latinName: 'Liber Iudicum',
    abbreviation: 'Jdg',
    testament: 'Old Testament',
    section: 'Historical Books',
    isDeuterocanonical: false,
    chaptersCount: 21,
    imageSlug: '07-judges',
    imageWikiTitle: 'Samson and Delilah (Rubens)',
    imageFallbackTitles: ['Samson and Delilah (Van Dyck)', 'Gideon'],
    imageTitle: 'Samson Pulling Down the Pillars of the Temple — Judges 16:28–30',
    imageAttribution: 'Chained and blinded, Samson braces between the massive carved columns of the Philistine temple as stones shatter downward and daylight bursts through the collapsing roof.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'Traditionally the Prophet Samuel (finalized during the early monarchy)',
    dateWritten: 'Events c. 1200–1050 BC; composed c. 1050–1000 BC (edited in the 6th century BC)',
    quotation: {
      text: 'In those days there was no king in Israel; everyone did what was right in their own sight.',
      reference: 'Judges 21:25'
    },
    summary:
      'Judges portrays Israel’s darkest spiritual spiral between Joshua’s death and the rise of kingship. Seven repeating cycles unfold: Israel abandons God for Canaanite Baals, suffers foreign oppression, cries out in repentance, receives a charismatic deliverer (“Judge”), enjoys brief peace, and lapses again. Iconic saviors arise—Othniel, Ehud, the prophetess Deborah and Jael, timid Gideon routing Midian with three hundred men, tragic Jephthah, and mighty yet flawed Samson. Chapters 17–21 conclude with shocking moral chaos, proving Israel’s desperate need for a righteous King.',
    mainMessage:
      'Moral relativism (“everyone did what was right in their own sight”) breeds slavery and violence, yet God’s mercy never tires of raising up deliverers—even deeply flawed ones—when His people cry out.',
    pointsToJesus:
      'Every judge is a partial shadow of the true Deliverer: Gideon’s fleece and 300-man victory show God saving through weakness; Samson—whose miraculous birth is announced by an angel to a barren mother—breaks death’s gates (Jdg 16:3) and triumphs over God’s enemies by stretching out his arms in self-sacrificial death between two pillars (Jdg 16:30), prefiguring Christ on the Cross.',
    usedInNewTestament:
      'Hebrews 11:32–34 honors Gideon, Barak, Samson, and Jephthah in the Hall of Faith for winning strength out of weakness. The Angel of the Lord announcing Samson’s birth to Manoah’s barren wife (Jdg 13) closely prefigures Gabriel’s Annunciations to Zechariah and Mary in Luke 1.',
    mainCharacters: [
      'Deborah — Wise prophetess and judge who rallies Israel to victory over Sisera',
      'Gideon — Reluctant farmer transformed by God into a fearless deliverer',
      'Jephthah — Outcast warrior remembered for faith and a tragic, rash vow',
      'Samson — Nazirite strongman betrayed by Delilah yet redeemed in his final sacrifice',
      'Jael — Courageous woman hailed “blessed among women” for defeating Sisera'
    ],
    majorChapters: [
      'Ch. 2: The theological cycle of sin, oppression, repentance, and deliverance',
      'Ch. 4–5: Deborah, Barak, Jael, and the ancient Song of Deborah',
      'Ch. 6–7: Gideon’s call, the fleece, and victory with 300 lamps and trumpets',
      'Ch. 13–16: Samson’s angelic annunciation, riddles, Delilah, and final triumph',
      'Ch. 19–21: Moral collapse illustrating the peril of kingless anarchy'
    ],
    difficultPassages:
      'Did Jephthah truly offer his daughter as a burnt sacrifice (Jdg 11:30–40)? Catholic exegetes emphasize that Scripture strictly condemns human sacrifice as an abomination (Deut 12:31; Lev 18:21) and never approves Jephthah’s rash vow—reporting a sin is never endorsing it. Many Fathers (like St. Thomas Aquinas and St. Ephrem) also noted that her mourning “her virginity” (11:37) may indicate lifelong consecrated celibacy at the sanctuary, or else a tragic paganized vow recorded as a warning against Israel’s Canaanite corruption.',
    catholicBeliefsAndDogmas:
      'The necessity of legitimate spiritual authority to prevent relativism and schism (Jdg 21:25); Marian typology in Jael’s triumph over the enemy’s head and the greeting “blessed among women” (Jdg 5:24; Lk 1:42); the reality of God’s mercy upon sincere repentance; and the sacramental grace that works even through imperfect human ministers.',
    inspirationalLines: [
      '“The LORD is with you, you mighty warrior! Go with the strength you have… Is it not I who send you?” (Jdg 6:12, 14)',
      '“May those who love you be like the sun rising in its might!” (Jdg 5:31)',
      '“The LORD does not save by large numbers, lest Israel boast that its own power saved it.” (cf. Jdg 7:2)'
    ],
    timelinePeriod: 5,
    timelineEra: 'Conquest & Judges',
    timelineDate: 'c. 1200–1050 BC',
    timelineEvent: 'Cycles of Apostasy & Charismatic Deliverers (Deborah, Gideon, Samson)',
    timelineTransition: 'During those same dark days, quiet fidelity blooms in Bethlehem → Ruth'
  },
  {
    order: 8,
    slug: 'ruth',
    name: 'Ruth',
    latinName: 'Liber Ruth',
    abbreviation: 'Ruth',
    testament: 'Old Testament',
    section: 'Historical Books',
    isDeuterocanonical: false,
    chaptersCount: 4,
    imageSlug: '08-ruth',
    imageWikiTitle: 'Ruth (biblical figure)',
    imageFallbackTitles: ['Book of Ruth', 'Bethlehem'],
    imageTitle: 'Ruth Gleaning in the Barley Field of Boaz — Ruth 2:4–16',
    imageAttribution: 'Kneeling beside a terracotta water jug in Bethlehem’s harvest field, Ruth gathers bearded barley as Boaz quietly instructs his reapers to leave sheaves behind.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'Anonymous inspired author (Jewish tradition attributes it to the Prophet Samuel)',
    dateWritten: 'Set during the Judges (c. 1150 BC); written c. 1000–500 BC',
    quotation: {
      text: 'Wherever you go I will go, wherever you lodge I will lodge. Your people shall be my people and your God, my God.',
      reference: 'Ruth 1:16'
    },
    summary:
      'A luminous four-chapter jewel set “in the days when the judges ruled,” Ruth contrasts Judges’ violence with intimate covenant faithfulness (hesed). After famine drives Naomi and her family from Bethlehem (“House of Bread”) to Moab, her husband and sons die. Naomi urges her Moabite daughters-in-law to stay home, but Ruth clings to her in self-giving love and returns to Bethlehem. Gleaning barley for the poor, Ruth meets Boaz, a noble kinsman-redeemer (go’el), who legally redeems Naomi’s land and marries Ruth. Their son Obed becomes grandfather of King David.',
    mainMessage:
      'Even in society’s darkest ages, quiet sacrificial love in ordinary family life becomes the hidden workshop of God’s Providence—and Gentiles who trust the God of Israel are welcomed into the heart of His royal family.',
    pointsToJesus:
      'Boaz is one of Scripture’s clearest portraits of Christ our Kinsman-Redeemer (Go’el): to rescue bankrupt humanity, Jesus took our flesh to become our blood relative, paid the full redemption price on the Cross, and espoused the Gentile-and-Jewish Church as His Bride. Remarkably, Ruth’s story unfolds in Bethlehem—the exact town where her descendant Jesus, the Bread of Life, will be born.',
    usedInNewTestament:
      'St. Matthew explicitly names Ruth (alongside Tamar, Rahab, and Bathsheba) in the genealogy of Jesus Christ (Mt 1:5)—highlighting God’s universal plan to unite Jew and Gentile in the Messiah from the very first page of the New Testament.',
    mainCharacters: [
      'Ruth — Faithful Moabite widow whose selfless loyalty makes her great-grandmother of King David',
      'Naomi — Grieving Israelite widow whose bitterness (“Mara”) turns into overflowing joy',
      'Boaz — Upright landowner of Bethlehem and generous Kinsman-Redeemer (Go’el)',
      'Obed — Child of Boaz and Ruth, grandfather of King David'
    ],
    majorChapters: [
      'Ch. 1: Tragedy in Moab and Ruth’s immortal covenant vow to Naomi',
      'Ch. 2: Ruth gleans in Boaz’s barley field under the wings of the LORD',
      'Ch. 3: Ruth’s modest midnight appeal at the threshing floor',
      'Ch. 4: Legal redemption at Bethlehem’s gate, wedding, and genealogy of David'
    ],
    difficultPassages:
      'Modern readers sometimes wonder about Ruth “uncovering Boaz’s feet” at the threshing floor (Ruth 3:7). Catholic biblical scholars clarify that while the idiom carried a delicate nuance of vulnerability, the narrator stresses absolute chastity: Boaz immediately honors Ruth as a “worthy woman” (eshet hayil, 3:11—the exact title of Proverbs 31), refrains from intimacy, and settles the marriage publicly and lawfully before ten elders at the city gate the very next morning.',
    catholicBeliefsAndDogmas:
      'The Catholicity (universality) of the Church embracing all nations (CCC 831); the nobility of faithful Christian Marriage and family piety (Ruth 1:16 is frequently proclaimed at Catholic weddings); the theology of Christ as Redeemer (Go’el) purchasing us back from sin (CCC 606); and works of mercy toward the poor and migrants enshrined in gleaning laws (Ruth 2).',
    inspirationalLines: [
      '“Your people shall be my people and your God, my God.” (Ruth 1:16)',
      '“May you receive a full reward from the LORD, the God of Israel, under whose wings you have come for refuge.” (Ruth 2:12)',
      '“Blessed is the LORD, who has not failed to provide a redeemer for you today!” (Ruth 4:14)'
    ],
    timelinePeriod: 5,
    timelineEra: 'Conquest & Judges',
    timelineDate: 'c. 1150 BC',
    timelineEvent: 'Ruth’s Fidelity in Bethlehem & Lineage of King David',
    timelineTransition: 'Israel’s last Judge anoints Israel’s first Kings → 1 Samuel'
  },
  {
    order: 9,
    slug: '1-samuel',
    name: '1 Samuel',
    latinName: 'Liber I Samuelis',
    abbreviation: '1 Sam',
    testament: 'Old Testament',
    section: 'Historical Books',
    isDeuterocanonical: false,
    chaptersCount: 31,
    imageSlug: '09-1-samuel',
    imageWikiTitle: 'David (Michelangelo)',
    imageFallbackTitles: ['Galleria dell\'Accademia'],
    imageTitle: 'Samuel Anointing Young David at Bethlehem — 1 Samuel 16:11–13',
    imageAttribution: 'Aged Prophet Samuel pours golden olive oil from a curved ram’s horn over kneeling young shepherd David while Jesse and his elder brothers watch from shadow.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'Inspired prophetic historians drawing on records of Samuel, Nathan, and Gad (1 Chr 29:29)',
    dateWritten: 'Events c. 1070–1010 BC; compiled c. 930–550 BC',
    quotation: {
      text: 'Not as man sees does God see, because man sees the appearance but the LORD looks into the heart.',
      reference: '1 Samuel 16:7'
    },
    summary:
      '1 Samuel narrates Israel’s dramatic transition from tribal judges to the royal monarchy. Chapters 1–7 introduce barren Hannah’s prayer, the child Samuel hearing God’s voice in Shiloh, the Ark’s capture by the Philistines, and Samuel’s prophetic leadership. Chapters 8–15 trace Israel’s demand for a king like the nations and the tragic rise and disobedience of King Saul. Chapters 16–31 unveil the anointing of the shepherd boy David, his faith-filled triumph over Goliath, his noble friendship with Jonathan, Saul’s murderous jealousy, and Saul’s death on Mount Gilboa.',
    mainMessage:
      'Obedience is better than sacrifice (1 Sam 15:22): God rejects outward show and crowns the humble shepherd whose heart is wholly turned toward Him.',
    pointsToJesus:
      'David—anointed (“Messiah” / Christos) shepherd from Bethlehem who defeats the giant enemy of God’s people with humble weapons and suffers persecution before ascending the throne—is the supreme Old Testament type of Jesus Christ, the Good Shepherd and Son of David. Even David eating the consecrated Bread of the Presence (1 Sam 21:6) is cited by Jesus to illuminate His lordship over the Sabbath and His gift of the Eucharist.',
    usedInNewTestament:
      'Hannah’s Canticle of Praise (1 Sam 2:1–10) directly inspires Mary’s Magnificat in Luke 1:46–55. Jesus cites David eating the sacred showbread in Mark 2:25–26, and Paul invokes David as “a man after my own heart” (1 Sam 13:14) in Acts 13:22 to introduce Jesus as Israel’s promised Savior.',
    mainCharacters: [
      'Samuel — Last judge, prophet, and kingmaker consecrated from infancy',
      'Hannah — Prayerful mother whose canticle celebrates God exalting the lowly',
      'King Saul — Tall first king ruined by impatience, disobedience, and envy',
      'David — Anointed shepherd of Bethlehem, psalmist, and conqueror of Goliath',
      'Jonathan — Saul’s selfless son and loyal covenant friend of David'
    ],
    majorChapters: [
      'Ch. 1–3: Hannah’s prayer, her Canticle, and young Samuel’s call (“Speak, LORD”)',
      'Ch. 8–10: Israel demands a king; Samuel anoints Saul',
      'Ch. 15–16: Saul’s rejection and Samuel’s secret anointing of David in Bethlehem',
      'Ch. 17: David defeats Goliath in the name of the LORD of hosts',
      'Ch. 24 & 26: David spares Saul’s life out of reverence for the LORD’s anointed'
    ],
    difficultPassages:
      'Why does Saul’s consultation with the medium of Endor appear to summon Samuel’s spirit (1 Sam 28)? Catholic theology firmly condemns necromancy and occult divination (Deut 18:11; CCC 2116), noting that the text itself explicitly blames Saul’s death on this sin (1 Chr 10:13). Church Fathers like St. Augustine explain that God either miraculously permitted Samuel’s actual soul to pronounce judgment—terrifying even the medium who had no power over him—or allowed a divine apparition to show that no occult art controls God’s prophets.',
    catholicBeliefsAndDogmas:
      'The Marian Magnificat prefigured by Hannah’s Canticle (1 Sam 2); Sacred Anointing (Chrism) conferring the Holy Spirit for royal and priestly service (1 Sam 16:13; CCC 1289); the real holiness of liturgical sanctuary objects like the Ark (1 Sam 4–6); the grave sin of occultism and consulting mediums (1 Sam 28; CCC 2116); and listening prayer (“Speak, LORD, for your servant is listening,” 1 Sam 3:9).',
    inspirationalLines: [
      '“Speak, LORD, for your servant is listening.” (1 Sam 3:9)',
      '“The LORD does not save with sword and spear. For the battle belongs to the LORD.” (1 Sam 17:47)',
      '“Obedience is better than sacrifice, to listen, better than the fat of rams.” (1 Sam 15:22)'
    ],
    timelinePeriod: 6,
    timelineEra: 'The Royal Kingdom',
    timelineDate: 'c. 1070–1010 BC',
    timelineEvent: 'Prophet Samuel, King Saul & Anointing of Shepherd David',
    timelineTransition: 'David ascends the throne and captures Jerusalem → 2 Samuel'
  },
  {
    order: 10,
    slug: '2-samuel',
    name: '2 Samuel',
    latinName: 'Liber II Samuelis',
    abbreviation: '2 Sam',
    testament: 'Old Testament',
    section: 'Historical Books',
    isDeuterocanonical: false,
    chaptersCount: 24,
    imageSlug: '10-2-samuel',
    imageWikiTitle: 'City of David (historic)',
    imageFallbackTitles: ['Tower of David', 'King David'],
    imageTitle: 'The Prophet Nathan Confronting King David — 2 Samuel 12:1–7',
    imageAttribution: 'Prophet Nathan stretches an accusing finger across the light toward conscience-stricken King David on his throne beside oil lamp and scroll.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'Inspired prophetic court historians (traditionally Nathan and Gad)',
    dateWritten: 'Events c. 1010–970 BC; composed c. 930–550 BC',
    quotation: {
      text: 'Your house and your kingdom are firm forever before me; your throne shall be firmly established forever.',
      reference: '2 Samuel 7:16'
    },
    summary:
      '2 Samuel chronicles the forty-year reign of King David in unflinching honesty—both its golden summit and its devastating fall. Chapters 1–10 celebrate David’s unification of all twelve tribes, his conquest of Jerusalem as Israel’s sacred capital, his joyful dance bringing the Ark into Zion, and the crowning Davidic Covenant (Ch. 7) promising an everlasting royal Son. Chapters 11–20 narrate David’s grave sin of adultery with Bathsheba and murder of Uriah, Nathan’s prophetic rebuke, David’s contrition, and the bitter family tragedies climaxing in Absalom’s revolt. Chapters 21–24 close with David’s psalms and his purchase of the threshing floor—future site of Solomon’s Temple.',
    mainMessage:
      'God’s covenant promise of an eternal Kingdom rests on divine faithfulness, not human flawlessness; when a sinner confesses humbly (“I have sinned against the LORD”), God forgives immediately—even while temporal consequences purify the soul.',
    pointsToJesus:
      '2 Samuel 7 is the linchpin of Old Testament messianism: God promises David a Son who will be God’s own Son (“I will be a father to him, and he shall be a son to me,” 7:14), build God’s true House (the Church and Christ’s Body), and reign over an eternal Kingdom. Even David weeping as he climbs the Mount of Olives betrayed by his counselor Ahithophel (2 Sam 15) vividly prefigures Jesus weeping in Gethsemane betrayed by Judas.',
    usedInNewTestament:
      'At the Annunciation, Archangel Gabriel directly cites 2 Samuel 7:12–16 to Mary: “The Lord God will give him the throne of David his father, and he will rule over the house of Jacob forever, and of his kingdom there will be no end” (Lk 1:32–33). Hebrews 1:5 applies 2 Samuel 7:14 to Christ’s divine sonship.',
    mainCharacters: [
      'King David — Unifier of Israel, repentant sinner, and model of covenant trust',
      'Prophet Nathan — Courageous voice of God delivering both the Covenant promise and the rebuke',
      'Bathsheba — Wife of Uriah who later becomes queen mother of Solomon',
      'Absalom — Handsome, ambitious son whose rebellion breaks David’s heart',
      'Joab — Fierce, ruthless commander of David’s armies'
    ],
    majorChapters: [
      'Ch. 5–6: Capture of Jerusalem and joyful procession of the Ark into Zion',
      'Ch. 7: The Davidic Covenant — promise of an eternal royal dynasty',
      'Ch. 11–12: David’s sin with Bathsheba, Nathan’s parable, and David’s repentance',
      'Ch. 15–18: Absalom’s rebellion, flight across the Kidron, and David’s grief',
      'Ch. 24: David purchases Araunah’s threshing floor (Mount Moriah / Temple Mount)'
    ],
    difficultPassages:
      'Why was Uzzah struck dead merely for reaching out to steady the Ark of the Covenant (2 Sam 6:6–7)? Catholic commentators observe that David had transported the Ark on a pagan-style ox cart instead of on the shoulders of consecrated Levites as God commanded (Num 4:15). Uzzah’s shockingly sudden death taught Israel that God’s Real Presence is utterly holy and cannot be approached casually or reduced to human manipulation—deepening reverence for liturgical obedience.',
    catholicBeliefsAndDogmas:
      'Distinction between Eternal Guilt and Temporal Punishment of Sin (Nathan tells David, “The LORD has forgiven your sin,” yet temporal discipline remains—the exact biblical basis for Penance and Purgatory, 2 Sam 12:13–14; CCC 1472–1473); Marian Ark of the Covenant typology (David’s “How can the ark of the LORD come to me?” in 2 Sam 6:9 echoed word-for-word by Elizabeth in Lk 1:43, with the Ark staying three months just like Mary); and Christ’s eternal Davidic Kingship.',
    inspirationalLines: [
      '“The LORD is my rock, my fortress, my deliverer, my God, my rock of refuge.” (2 Sam 22:2–3)',
      '“I will not offer to the LORD my God holocausts that cost me nothing.” (2 Sam 24:24)',
      '“Let us fall into the hand of the LORD, for his mercy is great.” (2 Sam 24:14)'
    ],
    timelinePeriod: 6,
    timelineEra: 'The Royal Kingdom',
    timelineDate: 'c. 1010–970 BC',
    timelineEvent: 'Jerusalem Capital, Ark Enthroned & Eternal Davidic Covenant',
    timelineTransition: 'Elderly David crowns his son Solomon → 1 Kings'
  },
  {
    order: 11,
    slug: '1-kings',
    name: '1 Kings',
    latinName: 'Liber I Regum',
    abbreviation: '1 Kgs',
    testament: 'Old Testament',
    section: 'Historical Books',
    isDeuterocanonical: false,
    chaptersCount: 22,
    imageSlug: '11-1-kings',
    imageWikiTitle: 'The Judgment of Solomon (Raphael)',
    imageFallbackTitles: ['Solomon\'s Temple', 'Mount Carmel'],
    imageTitle: 'Elijah on Mount Carmel — 1 Kings 18:31–39',
    imageAttribution: 'As Elijah prays beside the twelve-stone altar surrounded by a water-filled trench, heavenly fire crashes down and the elders fall face-down in reverence.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'Inspired Deuteronomic historian (traditionally Jeremiah) using royal chronicles',
    dateWritten: 'Events c. 970–853 BC; compiled c. 560–540 BC during the Babylonian Exile',
    quotation: {
      text: 'Give your servant, therefore, a listening heart to judge your people and to distinguish between good and evil.',
      reference: '1 Kings 3:9'
    },
    summary:
      '1 Kings opens at the dazzling zenith of Israel’s monarchy and ends in tragic division and prophetic confrontation. Chapters 1–11 trace King Solomon’s anointing, his humble prayer for wisdom, the magnificent building and dedication of the First Temple in Jerusalem, the Queen of Sheba’s visit, and Solomon’s tragic fall into polygamy and idolatry. Chapters 12–16 chronicle the 930 BC schism tearing the kingdom into ten northern tribes (Israel under Jeroboam) and southern Judah (under Rehoboam). Chapters 17–22 introduce the fiery Prophet Elijah confronting King Ahab, Jezebel, and 450 prophets of Baal on Mount Carmel, and encountering God in the “tiny whispering sound” at Mount Horeb.',
    mainMessage:
      'Even the wisest king and the grandest temple collapse when the heart drifts toward idols; yet God raises fearless prophets to call His people back to undivided fidelity.',
    pointsToJesus:
      'Jesus declares Himself “greater than Solomon” (Mt 12:42)—the incarnate Wisdom of God whose own resurrected Body is the true Temple (Jn 2:19–21). Solomon’s Queen Mother (Gebirah) enthroned at the king’s right hand interceding for subjects (1 Kgs 2:19–20) directly prefigures Mary, Queen Mother of the Messianic Kingdom. Elijah’s triumph over Baal and his miraculous multiplication of flour and oil prefigure Christ’s miracles and John the Baptist.',
    usedInNewTestament:
      'Jesus cites Elijah’s sojourn with the Gentile widow of Zarephath (1 Kgs 17) in Nazareth (Lk 4:25–26); St. James holds up Elijah’s fervent prayer for rain (1 Kgs 18) as the model of righteous intercession (Jas 5:17–18); and Paul quotes God’s word to Elijah about the 7,000 faithful remnant in Romans 11:2–4.',
    mainCharacters: [
      'King Solomon — Builder of the Temple, legendary sage whose divided heart sparks schism',
      'Bathsheba — First Davidic Queen Mother (Gebirah) enthroned at Solomon’s right hand',
      'Rehoboam & Jeroboam — Rival kings whose harshness, pride, and golden-calf idolatry fracture Israel',
      'Prophet Elijah — Tishbite champion of YHWH on Mount Carmel and Mount Horeb',
      'King Ahab & Jezebel — Wicked northern monarchs promoting Baal worship and injustice'
    ],
    majorChapters: [
      'Ch. 2–3: Bathsheba’s Queen Mother throne; Solomon’s prayer for wisdom and judgment',
      'Ch. 6–8: Construction and Glory-filled Dedication of Solomon’s Temple',
      'Ch. 11–12: Solomon’s apostasy and the 930 BC division of the Kingdom',
      'Ch. 18: Elijah’s dramatic showdown with the prophets of Baal on Mount Carmel',
      'Ch. 19: Elijah hears God in the “tiny whispering sound” on Mount Horeb'
    ],
    difficultPassages:
      'In 1 Kings 22:19–23, Micaiah sees a vision of a “lying spirit” sent from God’s heavenly court to entice Ahab. Catholic exegesis recognizes this as dramatic prophetic imagery illustrating God’s sovereign permission over evil spirits: God never authors falsehood, yet He permits stubborn sinners who hate the truth (like Ahab hating Micaiah) to be deceived by the flattering lies they themselves crave.',
    catholicBeliefsAndDogmas:
      'Mary as Queen Mother (Gebirah) and Intercessor—just as Solomon rose, bowed, seated Bathsheba at his right hand, and promised “I will not refuse you” (1 Kgs 2:19–20; CCC 966); Contemplative Prayer encountering God in silence (“tiny whispering sound,” 1 Kgs 19:12; CCC 2583); Sacred Architecture and beauty in Catholic churches inspired by Solomon’s Temple (1 Kgs 6–8); and the Eucharist prefigured by the angelic hearth-cake strengthening Elijah for his 40-day journey to Horeb (1 Kgs 19:5–8).',
    inspirationalLines: [
      '“How long will you straddle the issue? If the LORD is God, follow him!” (1 Kgs 18:21)',
      '“After the fire there was a tiny whispering sound… and the LORD was there.” (1 Kgs 19:12)',
      '“Give your servant a listening heart to distinguish between good and evil.” (1 Kgs 3:9)'
    ],
    timelinePeriod: 7,
    timelineEra: 'United & Divided Kingdom',
    timelineDate: '970–853 BC',
    timelineEvent: 'Solomon’s Temple Built, Kingdom Divides (930 BC) & Elijah on Carmel',
    timelineTransition: 'Elijah ascends in a fiery chariot, passing his mantle to Elisha → 2 Kings'
  },
  {
    order: 12,
    slug: '2-kings',
    name: '2 Kings',
    latinName: 'Liber II Regum',
    abbreviation: '2 Kgs',
    testament: 'Old Testament',
    section: 'Historical Books',
    isDeuterocanonical: false,
    chaptersCount: 25,
    imageSlug: '12-2-kings',
    imageWikiTitle: 'Lachish reliefs',
    imageFallbackTitles: ['Hezekiah\'s Tunnel', 'Sennacherib\'s Annals'],
    imageTitle: 'Elijah Taken Up in a Chariot of Fire — 2 Kings 2:11–12',
    imageAttribution: 'A blazing chariot drawn by horses of fire sweeps Elijah heavenward in a whirlwind as Elisha tears his tunic beside the prophet’s fallen mantle.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'Inspired Deuteronomic historian (traditionally Jeremiah)',
    dateWritten: 'Events 853–561 BC; finalized c. 560–540 BC during the Babylonian Exile',
    quotation: {
      text: 'Do not be afraid! Our side outnumbers theirs… O LORD, open his eyes, that he may see. And the servant saw the mountainside filled with horses and fiery chariots around Elisha.',
      reference: '2 Kings 6:16–17'
    },
    summary:
      '2 Kings traces the centuries-long decline of both Israelite kingdoms despite heroic prophetic miracles and royal reforms. Chapters 1–13 open with Elijah taken up to heaven in a whirlwind of fire and Elisha’s double-portion ministry—healing Naaman the Syrian leper, raising the Shunammite’s son, and multiplying twenty loaves for a hundred men. Chapters 14–17 recount the northern kingdom’s persistent idolatry culminating in Assyria’s destruction of Samaria in 722 BC. Chapters 18–25 follow Judah through the faithful reforms of Hezekiah and Josiah before unrepentant kings bring Nebuchadnezzar’s Babylonians to burn Jerusalem and Solomon’s Temple in 587 BC.',
    mainMessage:
      'History is governed neither by imperial armies nor blind fate, but by covenant fidelity: sin eventually topples thrones and temples, yet even in exile the Davidic lamp is never extinguished (2 Kgs 25:27–30).',
    pointsToJesus:
      'Elisha’s miracles are direct rehearsals of Jesus’ public ministry: cleansing the Gentile leper Naaman in the Jordan (2 Kgs 5; Lk 4:27), raising a mother’s dead son (2 Kgs 4:32–37; Lk 7:11–17), and multiplying twenty barley loaves with leftovers (2 Kgs 4:42–44; Jn 6:9–13). Elijah’s bodily assumption prefigures Christ’s Ascension and appears with Moses at the Transfiguration.',
    usedInNewTestament:
      'Jesus cites Naaman’s cleansing in Luke 4:27 to proclaim God’s mercy toward Gentiles; John 6 intentionally mirrors Elisha’s barley-loaf multiplication to reveal Jesus as infinitely greater; and Elijah’s mantle and spirit rest upon John the Baptist (Lk 1:17; Mt 17:10–13).',
    mainCharacters: [
      'Prophet Elisha — Heir to Elijah’s double spirit and worker of healing miracles',
      'Naaman — Syrian general humbled and healed by washing seven times in the Jordan',
      'King Hezekiah — Righteous king of Judah miraculously delivered from Assyria’s siege',
      'King Josiah — Boy-king who rediscovers the Book of the Law and purges idolatry',
      'King Nebuchadnezzar — Babylonian emperor who destroys Jerusalem and exiles Judah'
    ],
    majorChapters: [
      'Ch. 2: Elijah’s fiery ascent to heaven and Elisha receiving the double spirit',
      'Ch. 4–5: Elisha raises the Shunammite’s son, multiplies loaves, and heals Naaman',
      'Ch. 17: Fall of the Northern Kingdom (Samaria) to Assyria in 722 BC',
      'Ch. 18–19: Hezekiah’s faithful prayer and angelic deliverance from Sennacherib',
      'Ch. 22–25: Josiah’s great reform and the 587 BC Destruction of Jerusalem and Temple'
    ],
    difficultPassages:
      'Why did two she-bears maul forty-two youths who mocked Elisha’s baldness (2 Kgs 2:23–24)? The Hebrew phrase na‘arim qetannim denotes aggressive young men (not toddlers) emerging from Bethel—center of Jeroboam’s golden-calf cult. Their taunt “Go up, baldhead!” mocked Elijah’s heavenly ascent and threatened the Lord’s prophet with death. The startling judgment vindicated Elisha’s prophetic office at the heart of Israel’s idolatrous stronghold.',
    catholicBeliefsAndDogmas:
      'Veneration of Relics—a dead man thrown into Elisha’s tomb immediately springs back to life upon touching Elisha’s bones (2 Kgs 13:21; CCC 1674); Baptismal regeneration prefigured by Naaman washing seven times in the Jordan (2 Kgs 5:14; CCC 1222); Bodily Assumption into heaven prefigured by Elijah (2 Kgs 2:11); and the real existence of Guardian Angels and heavenly armies protecting the faithful (2 Kgs 6:17).',
    inspirationalLines: [
      '“Do not be afraid! Our side outnumbers theirs.” (2 Kgs 6:16)',
      '“Now I know that there is no God in all the earth, except in Israel.” (2 Kgs 5:15)',
      '“He trusted in the LORD, the God of Israel, and clung to the LORD without turning away.” (2 Kgs 18:5–6)'
    ],
    timelinePeriod: 8,
    timelineEra: 'Divided Kingdom & Exile',
    timelineDate: '853–561 BC',
    timelineEvent: 'Elisha’s Miracles, Fall of Israel (722 BC) & Fall of Jerusalem (587 BC)',
    timelineTransition: 'After exile, Israel retells its sacred liturgical story → 1 Chronicles'
  },
  {
    order: 13,
    slug: '1-chronicles',
    name: '1 Chronicles',
    latinName: 'Liber I Paralipomenon',
    abbreviation: '1 Chr',
    testament: 'Old Testament',
    section: 'Historical Books',
    isDeuterocanonical: false,
    chaptersCount: 29,
    imageSlug: '13-1-chronicles',
    imageWikiTitle: 'King David',
    imageFallbackTitles: ['Ark of the Covenant', 'Harp'],
    imageTitle: 'David Bringing the Ark into Jerusalem — 1 Chronicles 15:25–28',
    imageAttribution: 'Clad in a humble white linen ephod, King David plays the ten-stringed kinnor lyre before the golden Ark as Levites sound silver trumpets, shofars, and cymbals.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'The Chronicler (ancient Jewish and Catholic tradition identifies Ezra the Scribe)',
    dateWritten: 'c. 450–400 BC (post-exilic Persian period)',
    quotation: {
      text: 'Yours, LORD, are grandeur and power, majesty, splendor, and glory. For all in heaven and on earth is yours; yours, LORD, is the sovereignty.',
      reference: '1 Chronicles 29:11'
    },
    summary:
      'Written for Jews returning from Babylon who wondered whether God’s promises still stood, 1 Chronicles retells salvation history from a priestly, liturgical perspective. Chapters 1–9 trace nine chapters of genealogies from Adam to the post-exilic community—proving unbroken continuity with God’s covenant. Chapters 10–29 spotlight King David not primarily as a flawed politician, but as the liturgical architect of Israel: uniting all tribes, transferring the Ark to Jerusalem with choirs and Levitical musicians, receiving the eternal Davidic Covenant (Ch. 17), organizing the twenty-four priestly courses, and assembling vast treasures for Solomon’s Temple.',
    mainMessage:
      'The heartbeat of God’s people is true liturgical worship: empires rise and fall, but the Davidic covenant and Temple praise endure forever.',
    pointsToJesus:
      '1 Chronicles 17 sharpens the messianic focus of the Davidic Covenant: God promises to seat David’s Son “in my house and in my kingdom forever” (17:14)—uniting kingship and Temple priesthood in one Person, fulfilled uniquely in Jesus Christ, eternal King and High Priest of the New Jerusalem.',
    usedInNewTestament:
      'The Chronicler’s genealogies stand behind Luke 3 and Matthew 1; David’s division of priests into twenty-four courses (1 Chr 24:10) explains why St. John the Baptist’s father Zechariah served in “the priestly division of Abijah” (Lk 1:5); and David’s magnificent doxology (1 Chr 29:11) echoes in the liturgy and Revelation 5:12–13.',
    mainCharacters: [
      'King David — Liturgical organizer, psalmist, and generous preparer of the Temple',
      'Jabez — Faithful descendant of Judah remembered for his humble prayer of blessing',
      'Asaph, Heman & Jeduthun — Chief Levitical choir directors of sacred music',
      'Zadok — Faithful High Priest establishing the enduring priestly line',
      'Solomon — Chosen “man of peace” entrusted with building God’s House'
    ],
    majorChapters: [
      'Ch. 1–9: Genealogies linking Adam, Abraham, Judah, Levi, and the returning exiles',
      'Ch. 15–16: Solemn liturgical transfer of the Ark with Levitical choirs and thanksgiving',
      'Ch. 17: The Eternal Davidic Covenant in God’s own House and Kingdom',
      'Ch. 22–26: David’s plans for the Temple and organization of 24 priestly and musical courses',
      'Ch. 29: Generous freewill offering and David’s Doxology of Praise'
    ],
    difficultPassages:
      'Why does 1 Chronicles 21:1 say “Satan rose up against Israel and incited David to take a census,” whereas 2 Samuel 24:1 says “the anger of the LORD flared up… and incited David”? Catholic exegesis recognizes a classic biblical complementarity between primary and secondary causality: Satan was the immediate malicious tempter (1 Chr), yet Satan can never act outside God’s sovereign permissive will (2 Sam), which uses even temptation to chasten and bring Israel to build the altar on Mount Moriah.',
    catholicBeliefsAndDogmas:
      'Sacred Music and Solemn Liturgy—David’s divinely mandated choirs, instruments, and vestments (1 Chr 15–16, 25) ground Catholic liturgical beauty (CCC 1156); the Church’s Eucharistic Doxology (“For the kingdom, the power, and the glory are yours,” echoing 1 Chr 29:11); and the Communion of Saints rooted in God’s unbroken generational memory (1 Chr 1–9).',
    inspirationalLines: [
      '“Look to the LORD in his strength; seek to serve him constantly.” (1 Chr 16:11)',
      '“Yours, LORD, are grandeur and power, majesty, splendor, and glory.” (1 Chr 29:11)',
      '“Be strong and steadfast and go to work; do not fear or be dismayed, for the LORD God, my God, is with you.” (1 Chr 28:20)'
    ],
    timelinePeriod: 6,
    timelineEra: 'The Royal Kingdom (Priestly Retrospect)',
    timelineDate: 'c. 1010–970 BC (Written c. 430 BC)',
    timelineEvent: 'David Organizes Israel’s Priesthood, Choirs & Temple Plans',
    timelineTransition: 'Solomon builds the Temple; Judah journeys through exile to Cyrus’ decree → 2 Chronicles'
  },
  {
    order: 14,
    slug: '2-chronicles',
    name: '2 Chronicles',
    latinName: 'Liber II Paralipomenon',
    abbreviation: '2 Chr',
    testament: 'Old Testament',
    section: 'Historical Books',
    isDeuterocanonical: false,
    chaptersCount: 36,
    imageSlug: '14-2-chronicles',
    imageWikiTitle: 'Western Wall',
    imageFallbackTitles: ['Temple Mount', 'Solomon\'s Temple'],
    imageTitle: 'Dedication of Solomon’s Temple — 2 Chronicles 7:1–3',
    imageAttribution: 'Before the bronze altar and the pillars Jachin and Boaz, King Solomon kneels with palms lifted as the radiant glory cloud fills the sanctuary and priests bow face-down.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'The Chronicler (traditionally Ezra the Scribe)',
    dateWritten: 'c. 450–400 BC (post-exilic Persian period)',
    quotation: {
      text: 'If my people, upon whom my name has been pronounced, humble themselves and pray, and seek my face and turn from their evil ways, I will hear them from heaven and pardon their sins and heal their land.',
      reference: '2 Chronicles 7:14'
    },
    summary:
      '2 Chronicles focuses exclusively on the Davidic kingdom of Judah and the destiny of Jerusalem’s Temple. Chapters 1–9 radiate with the building of Solomon’s Temple on Mount Moriah, where fire descends from heaven to consume the sacrifice and God’s Glory fills the sanctuary. Chapters 10–35 trace Judah’s kings—spotlighting five great spiritual revivals under Asa, Jehoshaphat (who defeats invading armies with a liturgical choir singing “Give thanks to the LORD”), Joash, Hezekiah, and Josiah, alongside even wicked Manasseh’s startling repentance in prison. Chapter 36 ends not in despair, but with King Cyrus’ 538 BC decree: “Let him go up!” to rebuild the Temple.',
    mainMessage:
      'No nation or soul is ever beyond the reach of humble repentance: seek the Lord in worship and prayer, and He will pardon, fight your battles, and rebuild what sin destroyed.',
    pointsToJesus:
      'The Temple built on Mount Moriah—where Isaac was bound and fire fell from heaven (2 Chr 3:1; 7:1)—directly prefigures Christ’s Cross and Pentecost fire. Jesus invokes the martyrdom of Zechariah son of Jehoiada (2 Chr 24:20–22) as the closing martyr of the Hebrew Bible (Mt 23:35), standing right before His own supreme martyrdom.',
    usedInNewTestament:
      'In Matthew 23:35 (“from the blood of righteous Abel to the blood of Zechariah”), Jesus treats Genesis and 2 Chronicles as the bookends of the Hebrew Scriptures. God’s promise in 2 Chronicles 7:14 undergirds New Testament calls to humble prayer and national conversion.',
    mainCharacters: [
      'King Solomon — Builder of the Glorious Temple on Mount Moriah',
      'King Jehoshaphat — Ruler who leads Judah into battle preceded by singing Levites',
      'King Hezekiah — Reformer who invites even northern tribes back to a grand Passover',
      'King Manasseh — Wicked monarch whose humble repentance proves God’s boundless mercy',
      'King Josiah — Passionate restorer of the Law and Passover liturgy'
    ],
    majorChapters: [
      'Ch. 3–7: Building Solomon’s Temple on Mount Moriah; fire from heaven; God’s promise (7:14)',
      'Ch. 20: Jehoshaphat’s prayer and victory won by liturgical praise',
      'Ch. 26: King Uzziah’s leprosy for usurping the priestly altar of incense',
      'Ch. 29–31: Hezekiah’s cleansing of the Temple and national Passover revival',
      'Ch. 36: Exile in Babylon and King Cyrus’ liberating decree to rebuild Jerusalem'
    ],
    difficultPassages:
      'Why does 2 Chronicles omit David’s adultery and Solomon’s idolatry while adding Manasseh’s repentance (2 Chr 33:12–13)? Rather than whitewashing history, the Chronicler assumes his readers already know 1–2 Samuel and 1–2 Kings. Writing to a discouraged post-exilic community, he selects episodes demonstrating the theology of immediate repentance, liturgical worship, and unbroken hope in the Davidic promise.',
    catholicBeliefsAndDogmas:
      'Distinction between Royal/Lay authority and Ordained Priesthood—King Uzziah is struck with leprosy for usurping the priestly office of burning incense (2 Chr 26:16–21; CCC 1546); the power of liturgical praise and intercession in spiritual warfare (2 Chr 20); the unbounded mercy of Confession even for grave sinners like Manasseh (2 Chr 33); and God’s real, sacramental dwelling in consecrated churches (2 Chr 7:16).',
    inspirationalLines: [
      '“The battle is not yours, but God’s… Stand firm and see the victory of the LORD.” (2 Chr 20:15, 17)',
      '“The eyes of the LORD roam over the whole earth, to encourage those who are devoted to him wholeheartedly.” (2 Chr 16:9)',
      '“Humble themselves and pray, and seek my face… I will hear from heaven and heal their land.” (2 Chr 7:14)'
    ],
    timelinePeriod: 9,
    timelineEra: 'Temple Era to Cyrus’ Decree',
    timelineDate: '970–538 BC',
    timelineEvent: 'Solomon’s Temple Glory, Judah’s Revivals & Cyrus’ Decree of Return',
    timelineTransition: 'Exiles return from Babylon to rebuild the Temple → Ezra'
  },
  {
    order: 15,
    slug: 'ezra',
    name: 'Ezra',
    latinName: 'Liber Esdrae',
    abbreviation: 'Ezra',
    testament: 'Old Testament',
    section: 'Historical Books',
    isDeuterocanonical: false,
    chaptersCount: 10,
    imageSlug: '15-ezra',
    imageWikiTitle: 'Cyrus Cylinder',
    imageFallbackTitles: ['Persepolis', 'Second Temple'],
    imageTitle: 'Ezra’s Penitential Prayer before the Temple — Ezra 9:3–6',
    imageAttribution: 'In a torn dark-blue tunic beside unrolled Torah scrolls and a clay oil lamp, Ezra lifts his hands in tearful intercession amid humbled returned exiles.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'Ezra the Priest-Scribe (originally united with Nehemiah as one scroll)',
    dateWritten: 'Events 538–457 BC; composed c. 440–400 BC',
    quotation: {
      text: 'For Ezra had set his heart on studying the law of the LORD, practicing it, and teaching its statutes and ordinances in Israel.',
      reference: 'Ezra 7:10'
    },
    summary:
      'Ezra chronicles the miraculous rebirth of Judah after seventy years of Babylonian exile. Chapters 1–6 recount the first wave of returnees under Zerubbabel and High Priest Jeshua following Persian King Cyrus’ 538 BC edict: rebuilding the altar, laying the Second Temple’s foundation amid mingled shouts of joy and tears, enduring sixteen years of hostile opposition, and finally completing and dedicating the Temple in 516 BC. Chapters 7–10 introduce Ezra—priest and scholar of the Law—leading a second return in 458 BC to renew Scripture teaching, liturgical fidelity, and covenant purity.',
    mainMessage:
      'God’s providence moves even pagan emperors to fulfill His Word; rebuilding physical stones is never enough unless God’s people rebuild their hearts upon Sacred Scripture and faithful worship.',
    pointsToJesus:
      'Zerubbabel (David’s royal heir in Jesus’ genealogy, Mt 1:12) and Jeshua (Hebrew Yeshua, the High Priest) jointly restore the Temple and Passover—prefiguring Jesus, who unites royal Davidic sonship and eternal High Priesthood to raise up the imperishable Temple of His Body and Church.',
    usedInNewTestament:
      'Zerubbabel appears in both Matthew’s (1:12) and Luke’s (3:27) genealogies of Christ; Ezra’s model of studying, living, and teaching the Law shapes apostolic catechesis; and the post-exilic synagogue culture Ezra fostered became the very place where Jesus and St. Paul proclaimed the Gospel.',
    mainCharacters: [
      'Ezra — Priest, master scribe, and reformer devoted to Scripture and prayer',
      'Zerubbabel — Davidic governor who leads the first return and rebuilds the Temple',
      'Jeshua (Joshua) — High Priest restoring daily sacrifice and Passover',
      'King Cyrus & King Darius — Persian emperors moved by God to fund the Temple',
      'Haggai & Zechariah — Prophets rallying the builders to finish God’s House'
    ],
    majorChapters: [
      'Ch. 1: Decree of Cyrus releasing exiles and returning Temple vessels (538 BC)',
      'Ch. 3: Rebuilding the altar and laying the Second Temple foundation',
      'Ch. 6: Completion and joyous Passover dedication of the Second Temple (516 BC)',
      'Ch. 7: Ezra’s royal commission and dedication to study, practice, and teach the Law',
      'Ch. 9–10: Ezra’s penitential prayer for Israel’s covenant fidelity'
    ],
    difficultPassages:
      'Ezra 9–10’s dissolution of marriages with foreign women shocks modern ears. Catholic commentators emphasize that this was never racial prejudice (Ruth the Moabite was already honored as David’s ancestor!), but a desperate survival crisis: pagan wives who refused to abandon Canaanite idols were extinguishing the faith of the tiny restored remnant (just as Solomon’s foreign wives caused idolatry). In the New Covenant, Christ heals this tension: St. Paul instructs Christians NOT to divorce unbelieving spouses who wish to stay (1 Cor 7:12–14).',
    catholicBeliefsAndDogmas:
      'The unity of Priesthood, Magisterial Teaching, and Sacred Scripture modeled by Ezra (Ezra 7:10; CCC 85); the primacy of corporate liturgical sacrifice—the returnees built the Altar first even before walls or homes (Ezra 3:2–3); vicarious penitential prayer for the sins of the community (Ezra 9:6–15); and God’s providential hand guiding secular history.',
    inspirationalLines: [
      '“The hand of our God is upon all who seek him, for their good.” (Ezra 8:22)',
      '“Ezra had set his heart on studying the law of the LORD, practicing it, and teaching it.” (Ezra 7:10)',
      '“The people praised and gave thanks to the LORD: ‘For he is good, for his mercy to Israel endures forever.’” (Ezra 3:11)'
    ],
    timelinePeriod: 9,
    timelineEra: 'Return & Restoration',
    timelineDate: '538–457 BC',
    timelineEvent: 'Cyrus’ Decree, Second Temple Consecrated (516 BC) & Ezra’s Reform',
    timelineTransition: 'The Temple stands, yet Jerusalem’s walls lie in ruins → Nehemiah'
  },
  {
    order: 16,
    slug: 'nehemiah',
    name: 'Nehemiah',
    latinName: 'Liber Nehemiae',
    abbreviation: 'Neh',
    testament: 'Old Testament',
    section: 'Historical Books',
    isDeuterocanonical: false,
    chaptersCount: 13,
    imageSlug: '16-nehemiah',
    imageWikiTitle: 'Walls of Jerusalem',
    imageFallbackTitles: ['Damascus Gate', 'Old City (Jerusalem)'],
    imageTitle: 'Rebuilding the Walls of Jerusalem — Nehemiah 4:16–18',
    imageAttribution: 'Under Nehemiah’s watch, Judean masons lay mortar with bronze trowels while keeping short iron swords strapped at their waists and spears within arm’s reach.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'Nehemiah’s firsthand memoirs edited together with Ezra’s chronicles',
    dateWritten: 'Events 445–430 BC; completed c. 430–400 BC',
    quotation: {
      text: 'Do not be saddened this day, for rejoicing in the LORD must be your strength!',
      reference: 'Nehemiah 8:10'
    },
    summary:
      'Nehemiah is a gripping memoir of prayerful leadership, courage, and civic-spiritual renewal. Cupbearer to Persian King Artaxerxes in Susa, Nehemiah weeps upon hearing that Jerusalem’s walls lie burned and broken. Armed with prayer and royal permission, he rides to Judea in 445 BC, inspects the ruins by night, mobilizes every guild and family to rebuild side by side—trowel in one hand, sword in the other—and finishes the entire city wall in an astonishing fifty-two days despite mockery and assassination plots (Ch. 1–6). Chapters 7–13 climax with Ezra’s solemn public reading and explanation of Scripture, national confession, joyful dedication of the walls, and Sabbath and tithing reforms.',
    mainMessage:
      'Fervent prayer joined with disciplined action overcomes relentless opposition—and the enduring strength of God’s people is joyful fidelity to His Word.',
    pointsToJesus:
      'Nehemiah leaves a royal palace to share the affliction of his people and rebuild the broken walls of Jerusalem—prefiguring Christ who leaves heavenly glory to restore the ruined walls of humanity into the New Jerusalem, while defending His Church with spiritual armor.',
    usedInNewTestament:
      'Nehemiah 8:8—where Ezra reads the Book of the Law and Levites “interpret it so that all could understand”—sets the exact liturgical pattern of the Liturgy of the Word practiced by Jesus in Nazareth (Lk 4:16–21) and at every Catholic Mass. Daniel 9:25’s messianic timeline even begins from the decree to rebuild Jerusalem’s walls.',
    mainCharacters: [
      'Nehemiah — Prayerful lay governor, cupbearer, and master organizer',
      'Ezra — Priest-scribe proclaiming and interpreting Sacred Scripture to the assembly',
      'Sanballat & Tobiah — Neighboring governors scheming to halt Jerusalem’s rebuilding',
      'King Artaxerxes I — Persian monarch granting Nehemiah authority and timber'
    ],
    majorChapters: [
      'Ch. 1–2: Nehemiah’s fasting prayer, silent arrow-prayer before the king, and midnight inspection',
      'Ch. 4 & 6: Building with trowel and sword; finishing Jerusalem’s walls in 52 days',
      'Ch. 8: Solemn Liturgy of the Word — Ezra reads and explains the Law (“Joy of the LORD”)',
      'Ch. 9: Great penitential recital of all salvation history',
      'Ch. 12–13: Twin choirs dedicating the walls and reforms for the Temple and Sabbath'
    ],
    difficultPassages:
      'Nehemiah’s blunt final prayers (“Remember them, O my God!”) and sharp physical zeal pulling the hair of covenant-breakers (Neh 13:25) reflect passionate Near Eastern civic governance by a Persian-appointed governor enforcing sworn oaths (Neh 10:29). Catholic readers see in Nehemiah an honest human saint whose intense zeal for God’s house is purified in the Gospel by Christ’s call to forgive enemies.',
    catholicBeliefsAndDogmas:
      'Scripture needs living ecclesiastical interpretation—not solitary private guesswork: “They read from the book of the law of God clearly, interpreting it so that all could understand” (Neh 8:8; CCC 85–87); the Liturgy of the Word (standing in reverence for Scripture, saying “Amen, Amen,” and listening to a homily, Neh 8:5–8); spontaneous ejaculatory prayer (“I prayed to the God of heaven” in a split second before speaking to the king, Neh 2:4); and Catholic Social Teaching condemning usury against the poor (Neh 5:1–13).',
    inspirationalLines: [
      '“Rejoicing in the LORD must be your strength!” (Neh 8:10)',
      '“I am engaged in a great enterprise and cannot come down.” (Neh 6:3)',
      '“You are a God of pardons, gracious and compassionate, slow to anger and rich in mercy.” (Neh 9:17)'
    ],
    timelinePeriod: 9,
    timelineEra: 'Return & Restoration',
    timelineDate: '445–430 BC',
    timelineEvent: 'Jerusalem’s Walls Rebuilt in 52 Days & Public Liturgy of the Word',
    timelineTransition: 'Among the exiled tribes of Nineveh, angelic providence watches over a faithful family → Tobit'
  },
  {
    order: 17,
    slug: 'tobit',
    name: 'Tobit',
    latinName: 'Liber Tobiae',
    abbreviation: 'Tob',
    testament: 'Old Testament',
    section: 'Historical Books',
    isDeuterocanonical: true,
    chaptersCount: 14,
    imageSlug: '17-tobit',
    imageWikiTitle: 'Tobias and the Angel (Verrocchio)',
    imageFallbackTitles: ['Tobias and the Angel (Filippino Lippi)', 'Raphael (archangel)'],
    imageTitle: 'Tobias and the Archangel Raphael at the Tigris — Tobit 6:1–6',
    imageAttribution: 'By the riverside campfire, Tobias holds the freshly caught fish while the disguised wingless Archangel Raphael counsels him beside their loyal traveling dog.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'Inspired Jewish sage of the Diaspora (Aramaic and Hebrew fragments found at Qumran)',
    dateWritten: 'Set in 8th–7th century BC Nineveh; composed c. 225–175 BC',
    quotation: {
      text: 'Prayer with fasting is good. Almsgiving with righteousness is better than wealth with wickedness… Almsgiving saves from death, and purges all sin.',
      reference: 'Tobit 12:8–9'
    },
    summary:
      'One of the seven treasured Deuterocanonical books of the Catholic Bible, Tobit is a radiant domestic drama of providence, angels, marriage, and mercy. In Assyrian exile in Nineveh, righteous Tobit risks his life to bury murdered fellow Israelites and gives generously to the poor—yet is mysteriously struck blind. Meanwhile in Ecbatana, pious Sarah is tormented by the demon Asmodeus, who has killed seven husbands on their wedding nights. Both pray in anguish at the exact same hour, and God dispatches Archangel Raphael (“God heals”) in disguise to guide Tobit’s son Tobias, bind the demon, unite Tobias and Sarah in chaste prayerful marriage, and restore Tobit’s sight.',
    mainMessage:
      'Even when righteous people suffer inexplicably, God hears every tear in heaven and sends His holy angels to weave hidden mercies, heal broken homes, and reward prayer, fasting, and almsgiving.',
    pointsToJesus:
      'Tobias walking beside the disguised heavenly Guide who heals blindness, casts out a deadly demon, and uses a fish’s gall and heart to bring life vividly prefigures Jesus—the Divine Physician who restores sight to the blind, vanquishes Satan, and is symbolized by the early Christian Ichthys (Fish).',
    usedInNewTestament:
      'Tobit 4:15 states the Golden Rule (“Do to no one what you yourself dislike”), positively elevated by Jesus in Matthew 7:12; Jesus’ triad of Lenten disciplines—prayer, fasting, and almsgiving (Mt 6:1–18)—directly echoes Tobit 12:8; and Revelation 8:2–4 mirrors Archangel Raphael presenting the prayers of the saints before God’s throne (Tob 12:12, 15).',
    mainCharacters: [
      'Tobit — Blind exile of Naphtali renowned for burying the dead and almsgiving',
      'Anna — Devoted wife who labors to sustain the household during Tobit’s blindness',
      'Tobias — Obedient son who journeys with Raphael and marries Sarah in chaste prayer',
      'Sarah — Virtuous daughter of Raguel delivered from the demon Asmodeus',
      'Archangel Raphael — One of the seven angels before God’s throne, patron of travelers and healing'
    ],
    majorChapters: [
      'Ch. 1–3: Tobit’s charity and blindness; Sarah’s anguish; simultaneous prayers answered',
      'Ch. 4: Tobit’s paternal wisdom on almsgiving, purity, and the Golden Rule',
      'Ch. 5–6: Archangel Raphael joins Tobias and guides him to the healing fish',
      'Ch. 8: Tobias and Sarah’s wedding-night prayer defeating Asmodeus',
      'Ch. 11–13: Tobit’s sight restored, Raphael’s self-revelation, and Song of New Jerusalem'
    ],
    difficultPassages:
      'Why do Protestant Bibles omit Tobit? Because rabbinic Judaism later standardized a narrower Hebrew canon after AD 70, whereas ancient Christians received Tobit through the Septuagint and Councils of Rome (382), Hippo (393), Carthage (397), and Trent (1546). Remarkably, five Dead Sea Scroll manuscripts of Tobit (four Aramaic, one Hebrew) discovered at Qumran prove its authentic Palestinian antiquity. Its stylized geography reflects an inspired sapiential novella teaching real theology.',
    catholicBeliefsAndDogmas:
      'Existence and Intercession of Angels—Archangel Raphael presents our prayers to God (Tob 12:12, 15; CCC 335); the Three Pillars of Lent (prayer, fasting, almsgiving, Tob 12:8; CCC 1434); the Corporal Work of Mercy of burying the dead (Tob 1:17); Catholic Matrimony as a sacred covenant entered in prayer and purity rather than lust (Tob 8:4–8—read frequently at Catholic weddings; CCC 1611); and Spiritual Warfare/Exorcism.',
    inspirationalLines: [
      '“Bless the Lord, my soul… Praise him for his kindness and mercy!” (cf. Tob 13:1–2)',
      '“Grant that she and I may find mercy and that we may grow old together.” (Tob 8:7)',
      '“I am Raphael, one of the seven angels who stand and serve before the Glory of the Lord.” (Tob 12:15)'
    ],
    timelinePeriod: 8,
    timelineEra: 'Assyrian & Babylonian Dispersion',
    timelineDate: 'Set c. 720–680 BC (Written c. 200 BC)',
    timelineEvent: 'Archangel Raphael Heals Tobit & Unites Tobias and Sarah in Exile',
    timelineTransition: 'Another crisis threatens Israel’s survival; a fearless widow steps forward → Judith'
  },
  {
    order: 18,
    slug: 'judith',
    name: 'Judith',
    latinName: 'Liber Iudith',
    abbreviation: 'Jdt',
    testament: 'Old Testament',
    section: 'Historical Books',
    isDeuterocanonical: true,
    chaptersCount: 16,
    imageSlug: '18-judith',
    imageWikiTitle: 'Judith Beheading Holofernes (Caravaggio)',
    imageFallbackTitles: ['Judith Slaying Holofernes (Artemisia Gentileschi, Florence)', 'Judith and Holofernes (Donatello)'],
    imageTitle: 'Judith Praying in Bethulia Before Her Mission — Judith 9:1–14',
    imageAttribution: 'Kneeling on ash-dusted stone in widow’s sackcloth, Judith lifts her hands in prayer as her maidservant bows behind and her festive linen waits nearby.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'Inspired Second Temple Jewish author (preserved in the Greek Septuagint)',
    dateWritten: 'c. 150–100 BC (Maccabean period, set in a composite stylized imperial crisis)',
    quotation: {
      text: 'Blessed are you, daughter, by the Most High God, above all the women on earth… Your hope will never depart from the hearts of those who remember the power of God.',
      reference: 'Judith 13:18–19'
    },
    summary:
      'Judith (meaning “Jewess,” personifying faithful Israel) is a dramatic Deuterocanonical masterpiece of spiritual courage. When the ruthless general Holofernes besieges the mountain town of Bethulia to destroy Jerusalem’s Temple and force worship of King Nebuchadnezzar as a god, the elders lose heart and give God a five-day ultimatum. Rebuking their presumption, the chaste, fasting widow Judith prays fervently, enters the enemy camp relying solely on God, outwits drunken Holofernes, strikes off his head, and rallies Israel to shatter the imperial army—singing a triumphant hymn to the Lord who crushes empires by the hand of a woman.',
    mainMessage:
      'God cannot be boxed into human ultimatums, nor does He rely on vast armies; He delights in toppling proud tyrants through humble prayer, fasting, and the courageous fidelity of a single consecrated soul.',
    pointsToJesus:
      'Judith’s triumph over the proud tyrant who claims divine worship prefigures Christ—and His Mother Mary—crushing the head of the ancient serpent (Gen 3:15). Just as Judith descends into the enemy camp at the risk of her life to save the city of God, Christ enters the domain of death to disarm the powers of darkness.',
    usedInNewTestament:
      'Uzziah’s acclamation of Judith—“Blessed are you, daughter, by the Most High God, above all the women on earth” (Jdt 13:18)—is echoed almost verbatim in Elizabeth’s Spirit-filled greeting to the Virgin Mary: “Blessed are you among women” (Lk 1:42). St. Clement of Rome (c. AD 96) already praised Judith as a canonical model of Christian heroism.',
    mainCharacters: [
      'Judith — Pious, wise, fasting widow whose trust in God saves Bethulia and spares Jerusalem',
      'Holofernes — Arrogant imperial general demanding divine worship for his king',
      'Uzziah — Town elder of Bethulia humbled by Judith’s theological rebuke',
      'Achior — Ammonite commander who speaks truth about Israel and converts to God'
    ],
    majorChapters: [
      'Ch. 4–7: Siege of Bethulia and the elders’ faithless five-day ultimatum',
      'Ch. 8–9: Judith’s rebuke (“Who are you to put God to the test?”) and fervent prayer',
      'Ch. 10–13: Judith enters the camp, beheads Holofernes, and returns in triumph',
      'Ch. 15–16: Universal acclaim (“You are the glory of Jerusalem”) and Judith’s Victory Canticle'
    ],
    difficultPassages:
      'Why does Judith open with “Nebuchadnezzar, who ruled over the Assyrians in Nineveh”—a deliberate historical impossibility since Nebuchadnezzar was Babylonian after Nineveh fell? Catholic scholarship explains that this opening sentence was an intentional literary signal to ancient readers, like “Once upon a time,” alerting them that Judith is a sacred historical parable uniting Israel’s past oppressors (Assyria, Babylon, Persia, Seleucids) into one timeless portrait of fidelity against totalitarian idolatry.',
    catholicBeliefsAndDogmas:
      'Marian Liturgy and Dogma—the Catholic Church explicitly applies Judith 15:9 (“You are the glory of Jerusalem, the surpassing joy of Israel, the splendid boast of our people”) to the Blessed Virgin Mary in the liturgy of the Immaculate Conception and Our Lady of Sorrows; the power of fasting, penance, and consecrated widowhood (Jdt 8:4–6); and the sin of putting God to the test (Jdt 8:12).',
    inspirationalLines: [
      '“You are the glory of Jerusalem, the surpassing joy of Israel; you are the splendid boast of our people.” (Jdt 15:9)',
      '“Your strength is not in numbers, nor does your might depend upon the powerful; you are God of the lowly, helper of the oppressed.” (Jdt 9:11)',
      '“No one can fathom the human heart… How then can you search out God, who made all these things?” (Jdt 8:14)'
    ],
    timelinePeriod: 8,
    timelineEra: 'Imperial Crisis & Exile',
    timelineDate: 'Stylized Exilic Setting (Written c. 150–100 BC)',
    timelineEvent: 'Judith’s Fasting, Prayer & Deliverance of Jerusalem',
    timelineTransition: 'Inside the Persian royal palace, another courageous queen saves her people → Esther'
  },
  {
    order: 19,
    slug: 'esther',
    name: 'Esther',
    latinName: 'Liber Esther',
    abbreviation: 'Esth',
    testament: 'Old Testament',
    section: 'Historical Books',
    isDeuterocanonical: false,
    chaptersCount: 10,
    imageSlug: '19-esther',
    imageWikiTitle: 'Ahasuerus and Haman at the Feast of Esther',
    imageFallbackTitles: ['Esther (Millais)', 'Susa'],
    imageTitle: 'Queen Esther Before King Ahasuerus — Esther 5:1–2',
    imageAttribution: 'Weakened from three days of fasting, Esther steps into the palace light as King Ahasuerus extends his golden scepter in mercy.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'Inspired Jewish historian (expanded in the Catholic Greek Septuagint canon with prayers of Mordecai and Esther)',
    dateWritten: 'Events c. 483–473 BC (reign of Xerxes I); Hebrew c. 400 BC; Greek additions c. 114 BC',
    quotation: {
      text: 'Who knows—perhaps it was for a time like this that you became queen… If I perish, I perish!',
      reference: 'Esther 4:14, 16'
    },
    summary:
      'Set in the dazzling Persian winter palace of Susa, Esther narrates how hidden providence averts genocide against the Jewish people. After Queen Vashti is deposed, the Jewish orphan Hadassah (Esther), guided by her cousin Mordecai, becomes Queen of Persia. When the wicked vizier Haman secures a royal edict to annihilate all Jews because Mordecai refuses idolatrous obeisance, Esther calls a three-day fast, prays deeply (in the Catholic Deuterocanonical Additions C–D), risks death by approaching King Ahasuerus uninvited, and exposes Haman’s plot at a banquet. Haman is hanged on his own gallows, the Jews are saved, and the Feast of Purim is instituted.',
    mainMessage:
      'Even when God seems invisible behind the politics of worldly empires, His sovereign Providence reverses every evil plot and calls courageous intercessors to stand in the breach for their people.',
    pointsToJesus:
      'Esther risking her own life to enter the King’s inner throne room as advocate for a people condemned to death prefigures both Christ our Eternal Mediator before the Father and Mary, Queen of Heaven, who intercedes unceasingly for the Church. Haman hoisted on the very wooden gallows he built for righteous Mordecai prefigures Satan defeated by the very Cross he engineered for Jesus.',
    usedInNewTestament:
      'While not directly quoted verbatim, Esther’s royal banquet motif (“even to half my kingdom,” Esth 5:3) is echoed by Herod in Mark 6:23, and the Catholic Greek prayers of Esther (Esth C:14–30) deeply shape Christian theology of trusting God alone amid hostile secular powers.',
    mainCharacters: [
      'Queen Esther (Hadassah) — Courageous Jewish queen risking death to intercede for her people',
      'Mordecai — Upright elder who refuses idolatrous homage and guides Esther’s vocation',
      'King Ahasuerus (Xerxes I) — Impulsive Persian monarch whose royal scepter spares Esther',
      'Haman — Proud, genocidal vizier undone by his own malice'
    ],
    majorChapters: [
      'Ch. 1–2: Esther chosen as Queen of Persia; Mordecai uncovers an assassination plot',
      'Ch. 3–4: Haman’s decree of annihilation and Mordecai’s challenge (“for a time like this”)',
      'Addition C (Deuterocanonical): The deeply moving prayers of Mordecai and Queen Esther',
      'Ch. 5–7: Esther’s golden-scepter audience, royal banquet, and Haman’s downfall',
      'Ch. 8–10: Reversal of the edict and institution of the joyous Feast of Purim'
    ],
    difficultPassages:
      'Why does the shorter Hebrew text of Esther never once mention the name of God? The Hebrew text intentionally displays God’s hidden hand operating through “coincidences” like a king’s sleepless night (Esth 6:1). The Catholic Bible preserves the fuller Septuagint edition containing six Deuterocanonical sections (A–F)—including Mordecai’s dream and Esther’s heartfelt prayers—making the spiritual theology of divine Providence unmistakably explicit, as affirmed at Trent.',
    catholicBeliefsAndDogmas:
      'Marian Queenly Intercession—the Church Fathers and Catholic liturgy see Queen Esther approaching the royal throne on behalf of her condemned people (while exempted from the king’s death-decree, Esth D:10) as a luminous type of Mary’s Immaculate Conception and intercessory Queenship; the spiritual power of three-day fasting and prayer (Esth 4:16); and the canonical authority of the full Septuagint text.',
    inspirationalLines: [
      '“Perhaps it was for a time like this that you became queen.” (Esth 4:14)',
      '“Help me, who am alone and have no help but you, O Lord, for I am taking my life in my hand.” (Esth C:14)',
      '“O Lord, King and Master of all, everything is in your power, and there is no one to oppose you.” (Esth C:2)'
    ],
    timelinePeriod: 9,
    timelineEra: 'Return & Restoration (Persian Empire)',
    timelineDate: 'c. 483–473 BC',
    timelineEvent: 'Queen Esther Saves the Jewish People in Susa & Feast of Purim',
    timelineTransition: 'Three centuries later, Greek persecution tests Israel’s fidelity unto death → 1 Maccabees'
  },
  {
    order: 20,
    slug: '1-maccabees',
    name: '1 Maccabees',
    latinName: 'Liber I Machabaeorum',
    abbreviation: '1 Macc',
    testament: 'Old Testament',
    section: 'Historical Books',
    isDeuterocanonical: true,
    chaptersCount: 16,
    imageSlug: '20-1-maccabees',
    imageWikiTitle: 'Hanukkah menorah',
    imageFallbackTitles: ['Maccabees', 'Modi\'in'],
    imageTitle: 'The Rededication of the Temple Altar — 1 Maccabees 4:47–54',
    imageAttribution: 'Beside the newly built altar of uncut stones, priests kindle the seven-branched golden menorah while Judas Maccabeus stands watch with sheathed sword.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'Anonymous pious Palestinian Jewish historian (originally written in Hebrew, preserved in Greek)',
    dateWritten: 'Events 175–134 BC; written c. 100 BC',
    quotation: {
      text: 'It is easy for many to be overcome by a few; in the sight of Heaven there is no difference between deliverance by many or by few; for victory in war does not depend upon the size of the army, but on strength that comes from Heaven.',
      reference: '1 Maccabees 3:18–19'
    },
    summary:
      '1 Maccabees bridges the historical gap between the Persian era and the New Testament world of Rome, Pharisees, Sadducees, and Hanukkah. When Seleucid Greek tyrant Antiochus IV Epiphanes outlaws Judaism, burns Torah scrolls, and erects a pagan altar (“the abomination of desolation”) inside Jerusalem’s Temple in 167 BC, the aged priest Mattathias and his five sons—led by Judas Maccabeus (“the Hammer”)—spark a heroic struggle for religious liberty. Judas wins stunning underdog victories, cleanses and rededicates the Temple on Kislev 25, 164 BC (instituting Hanukkah), and his brothers Jonathan and Simon secure Judean independence and an alliance with Rome.',
    mainMessage:
      'When earthly rulers command betrayal of God’s Law, believers must refuse compromise with unshakable courage—trusting that victory always comes from Heaven.',
    pointsToJesus:
      '1 Maccabees 4:52–59 records the origin of Hanukkah—the Feast of the Dedication of the Temple. In John 10:22–36, Jesus Himself walks in Solomon’s Portico specifically during “the Feast of the Dedication” and reveals that He is the One “whom the Father has consecrated and sent into the world”—the true living Temple consecrated forever.',
    usedInNewTestament:
      'John 10:22 explicitly presupposes the Feast of Dedication established in 1 Maccabees 4:59. Jesus’ warning about “the desolating abomination” (Mt 24:15) draws on both Daniel and the Maccabean Temple desecration (1 Macc 1:54). Moreover, 1 Maccabees explains the exact political landscape of Rome and Judea that Jesus is born into.',
    mainCharacters: [
      'Mattathias — Aged priest of Modein who refuses pagan sacrifice and ignites resistance',
      'Judas Maccabeus — Brilliant warrior-leader who liberates and rededicates the Temple',
      'Antiochus IV Epiphanes — Megalomaniacal Greek tyrant attempting to eradicate Judaism',
      'Jonathan & Simon — Surviving Maccabean brothers securing Judea’s freedom and high priesthood'
    ],
    majorChapters: [
      'Ch. 1: Hellenization crisis and Antiochus IV’s desecration of the Temple (167 BC)',
      'Ch. 2: Mattathias’ defiance at Modein and dying charge to his five sons',
      'Ch. 3–4: Judas’ victories at Emmaus and Beth-zur; Rededication of the Temple (Hanukkah, 164 BC)',
      'Ch. 6: Eleazar’s self-sacrifice beneath the war elephant and Antiochus’ remorseful death',
      'Ch. 8–14: Judean treaty with Rome and peaceful leadership under Simon'
    ],
    difficultPassages:
      'How should Christians reconcile the armed resistance of the Maccabees with Jesus’ command to “turn the other cheek”? Catholic moral theology honors the Maccabees as Old Covenant heroes defending basic religious freedom against total extermination (just as Catholic Just War doctrine recognizes legitimate collective defense against tyrannical annihilation), while recognizing that Christ calls His Church to fight primarily with the spiritual weapons of martyrdom, charity, and truth.',
    catholicBeliefsAndDogmas:
      'Religious Liberty and refusal to obey unjust civil laws contradicting God’s Law (“We will not obey the words of the king,” 1 Macc 2:22; CCC 2242); Liturgical Tradition—even feasts not commanded in Moses’ Law, like Hanukkah, hold sacred authority when established by God’s community (1 Macc 4:59; Jn 10:22); and the canonical reliability of the Deuterocanonical Scriptures confirmed by ancient Church councils.',
    inspirationalLines: [
      '“Victory in war does not depend upon the size of the army, but on strength that comes from Heaven.” (1 Macc 3:19)',
      '“Even if all the nations obey the king… yet I and my sons and my kindred will keep to the covenant of our ancestors.” (1 Macc 2:19–20)',
      '“Remember the deeds that our ancestors did in their times, and you shall win great honor and an everlasting name.” (1 Macc 2:51)'
    ],
    timelinePeriod: 10,
    timelineEra: 'Maccabean Revolt',
    timelineDate: '175–134 BC',
    timelineEvent: 'Religious Persecution, Maccabean Resistance & Temple Rededication (164 BC)',
    timelineTransition: 'The deeper theological meaning of martyrdom, resurrection & prayer for the dead → 2 Maccabees'
  },
  {
    order: 21,
    slug: '2-maccabees',
    name: '2 Maccabees',
    latinName: 'Liber II Machabaeorum',
    abbreviation: '2 Macc',
    testament: 'Old Testament',
    section: 'Historical Books',
    isDeuterocanonical: true,
    chaptersCount: 15,
    imageSlug: '21-2-maccabees',
    imageWikiTitle: 'The Expulsion of Heliodorus from the Temple',
    imageFallbackTitles: ['Seven Maccabean Brothers', 'Raphael Rooms'],
    imageTitle: 'The Courage of the Mother and Her Youngest Son — 2 Maccabees 7:1–29',
    imageAttribution: 'Steadying her son beside the platter of forbidden meat, the mother urges faithfulness to God under the gaze of King Antiochus IV and his guards.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'Inspired Alexandrian Jewish epitomatist abridging Jason of Cyrene’s five-volume history',
    dateWritten: 'Events 180–161 BC; written in Greek c. 124 BC',
    quotation: {
      text: 'Thus he made atonement for the dead that they might be absolved from their sin… It is a holy and pious thought to pray for the dead.',
      reference: '2 Maccabees 12:46'
    },
    summary:
      'Not a sequel to 1 Maccabees, 2 Maccabees is an independent, intensely theological account of the opening fifteen years of the Maccabean struggle (180–161 BC). It opens with the miraculous angelic expulsion of the pagan plunderer Heliodorus from Jerusalem’s Temple (Ch. 3) and reaches its unforgettable spiritual peak in Chapters 6–7: the torture and martyrdom of aged scribe Eleazar and a heroic mother with her seven sons, who defy King Antiochus because they believe God creates out of nothing and will raise their bodies to eternal life. Chapter 12 concludes the battle against Gorgias with Judas offering prayers and Temple sacrifices for fallen Jewish soldiers who died wearing pagan amulets, and Chapter 15 shows the deceased Prophet Jeremiah interceding in heaven for Israel.',
    mainMessage:
      'Fidelity to God is worth dying for, because the Creator who made heaven and earth out of nothing will raise the martyrs’ bodies—and the communion of God’s people stretches across death through prayer and intercession.',
    pointsToJesus:
      'The seven brothers voluntarily offering their bodies to torture so that “through me and my brothers” God’s wrath may turn to mercy (2 Macc 7:37–38) powerfully anticipate Christ’s redemptive Passion and bodily Resurrection on the third day.',
    usedInNewTestament:
      'Hebrews 11:35 directly alludes to 2 Maccabees 7: “Others were tortured and would not accept deliverance, in order to obtain a better resurrection.” Its doctrine of creation ex nihilo (2 Macc 7:28) echoes in Romans 4:17 and Hebrews 11:3, and its martyrdom spirituality directly inspired the early Roman and North African Christian martyrs.',
    mainCharacters: [
      'Eleazar — Ninety-year-old scribe who refuses even to pretend to eat forbidden meat',
      'The Mother & Her Seven Sons — Heroic Old Testament martyrs confessing the Resurrection',
      'Judas Maccabeus — Pious commander who offers sacrifice and prayer for fallen soldiers',
      'Onias III & Prophet Jeremiah — Righteous deceased saints interceding from heaven',
      'Heliodorus — Seleucid official struck down by a heavenly rider inside the Temple'
    ],
    majorChapters: [
      'Ch. 3: Heliodorus’ attempt to rob the Temple stopped by heavenly angels',
      'Ch. 6–7: Martyrdom of Eleazar and the Mother with her Seven Sons confessing Resurrection',
      'Ch. 10: Purification of the Temple and institution of the eight-day Festival of Lights',
      'Ch. 12: Judas Maccabeus’ sin-offering and prayers for the dead (12:39–46)',
      'Ch. 15: Vision of Onias and the Prophet Jeremiah praying in heaven for Israel'
    ],
    difficultPassages:
      'Why do some critics dismiss 2 Maccabees 12:46 on prayer for the dead? Because Protestant Reformers rejected Purgatory, they demoted 2 Maccabees from the Old Testament canon despite its 1,100-year acceptance since the Councils of Rome (382), Hippo (393), and Carthage (397). Even historically, 2 Maccabees proves beyond doubt that devout Jews already prayed and offered liturgical sacrifice for the dead over a century before Christ—and Jesus never once rebuked this universal Jewish practice.',
    catholicBeliefsAndDogmas:
      'Purgatory & Prayers/Masses for the Dead—explicit biblical proof that praying and offering sacrifice for departed believers who died in partial sin helps purify and free them (2 Macc 12:43–46; CCC 1032); Creation ex nihilo (“God did not make them out of existing things,” 2 Macc 7:28; CCC 296); Bodily Resurrection of the righteous (2 Macc 7:9–14); and Intercession of the Saints in heaven—deceased Jeremiah “prays much for the people and the holy city” (2 Macc 15:14; CCC 956).',
    inspirationalLines: [
      '“Look at heaven and earth and see all that is in them; then you will know that God did not make them out of existing things.” (2 Macc 7:28)',
      '“The King of the universe will raise us up to an everlasting renewal of life, because we have died for his laws.” (2 Macc 7:9)',
      '“This is a man who loves his kindred and prays much for the people and the holy city—Jeremiah, the prophet of God.” (2 Macc 15:14)'
    ],
    timelinePeriod: 10,
    timelineEra: 'Maccabean Revolt',
    timelineDate: '180–161 BC',
    timelineEvent: 'Martyrdom of the Seven Brothers, Resurrection Faith & Prayer for the Dead',
    timelineTransition: 'Having traced Israel’s history, we enter Israel’s Wisdom & Sacred Poetry → Job'
  }
];
