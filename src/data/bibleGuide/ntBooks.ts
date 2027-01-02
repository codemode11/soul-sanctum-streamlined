import type { BibleGuideBook } from './types';

export const NT_BOOKS: BibleGuideBook[] = [
  {
    order: 47,
    slug: 'matthew',
    name: 'Matthew',
    latinName: 'Evangelium secundum Matthaeum',
    abbreviation: 'Mt',
    testament: 'New Testament',
    section: 'Gospels',
    isDeuterocanonical: false,
    chaptersCount: 28,
    imageSlug: '47-matthew',
    imageWikiTitle: 'The Calling of Saint Matthew (Caravaggio)',
    imageFallbackTitles: ['San Luigi dei Francesi', 'Gospel of Matthew'],
    imageLocalFallback: '/public/images/sacred-art/calling_of_matthew.jpg',
    imageTitle: 'The Calling of St. Matthew in Capernaum — Matthew 9:9',
    imageAttribution: 'First-century tax booth with bronze and silver coins as Jesus, accompanied by Peter, summons Matthew.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'St. Matthew (Levi), tax collector and Apostle of Jesus Christ',
    dateWritten: 'c. AD 50–80 (composed for Jewish-Christian communities, likely in Antioch or Judea)',
    quotation: {
      text: 'You are Peter, and upon this rock I will build my church, and the gates of the netherworld shall not prevail against it. I will give you the keys to the kingdom of heaven.',
      reference: 'Matthew 16:18–19'
    },
    summary:
      'Placed first in the New Testament as the majestic bridge from the Old Covenant, Matthew reveals Jesus as the promised Son of David, Son of Abraham, and New Moses. Mirroring Moses’ five books of the Torah, Matthew arranges Jesus’ teaching into five great discourses: the Sermon on the Mount (Ch. 5–7), Missionary Discourse (Ch. 10), Parables of the Kingdom (Ch. 13), Church Community & Forgiveness (Ch. 18), and Olivet Discourse & Final Judgment (Ch. 24–25). Framing these are the Virgin Birth and Magi (Ch. 1–2), healing miracles, Peter’s confession at Caesarea Philippi (Ch. 16), the Last Supper, Calvary, Resurrection, and the Trinitarian Great Commission (28:18–20).',
    mainMessage:
      'Jesus is Emmanuel (“God with us”)—the Davidic King who fulfills all Law and Prophets, establishes His visible Church upon Peter, and commands His disciples to baptize all nations.',
    pointsToJesus:
      'Matthew unveils Jesus as the New Moses ascending the mountain to give the Beatitudes, the Royal Messiah worshipped by Gentile Magi, the Divine Bridegroom, and the Risen Lord holding all authority in heaven and on earth (“I am with you always, until the end of the age,” 28:20).',
    usedInNewTestament:
      'Matthew is the most ecclesial and liturgical Gospel, containing over sixty Old Testament fulfillment citations, the full Lord’s Prayer (Mt 6:9–13), the Beatitudes, and the Trinitarian baptismal formula (Mt 28:19) echoed throughout Acts, the Epistles, and the 1st-century Didache.',
    mainCharacters: [
      'Jesus Christ — Son of David, New Moses, Emmanuel, and Risen King of Heaven and Earth',
      'Mary & St. Joseph — Virgin Mother and righteous Davidic foster father guarding the Christ Child',
      'St. Peter — Chief Apostle named the Rock and entrusted with the Keys of the Kingdom',
      'The Twelve Apostles & The Magi — First fruits of Israel and the Gentile nations'
    ],
    majorChapters: [
      'Ch. 1–2: Royal genealogy, Virgin Birth, Magi, Flight to Egypt, and Massacre of the Innocents',
      'Ch. 5–7: Sermon on the Mount — Beatitudes, fulfillment of the Law, and the Lord’s Prayer',
      'Ch. 16: Peter’s confession, “Upon this rock I will build my church,” and the Keys of the Kingdom',
      'Ch. 25: Parables of the Ten Virgins, Talents, and Last Judgment (“Whatever you did for the least”)',
      'Ch. 26–28: Last Supper, Passion, Resurrection, and Great Commission in the Name of the Trinity'
    ],
    difficultPassages:
      'Why does Matthew 23:9 say “Call no one on earth your father” when Catholics address priests as “Father”? Jesus uses classic Semitic hyperbole (just as in the very next verse He forbids calling anyone “teacher” or “master,” though Paul calls himself “teacher” in 1 Tim 2:7 and “your father in Christ Jesus” in 1 Cor 4:15!). Jesus warns against arrogant vanity usurping God’s supreme Fatherhood—not against honoring biological or spiritual fatherhood.',
    catholicBeliefsAndDogmas:
      'Papal Primacy & Indefectibility of the Church—Jesus founds ONE visible Church on Peter (Rock) with the Davidic Keys of binding and loosing (Mt 16:18–19; CCC 551–553); Church Authority to resolve disputes (“Tell the church,” Mt 18:17–18); Trinitarian Baptism (Mt 28:19); Real Presence in the Eucharist (“This is my body… this is my blood,” Mt 26:26–28); Corporal Works of Mercy as criteria of Final Judgment (Mt 25:31–46); and Perpetual Virginity & Voluntary Celibacy for the Kingdom (Mt 19:12).',
    inspirationalLines: [
      '“Come to me, all you who labor and are burdened, and I will give you rest.” (Mt 11:28)',
      '“Blessed are the clean of heart, for they will see God.” (Mt 5:8)',
      '“Behold, I am with you always, until the end of the age.” (Mt 28:20)'
    ],
    timelinePeriod: 11,
    timelineEra: 'Messianic Fulfillment',
    timelineDate: 'c. 6 BC – AD 33',
    timelineEvent: 'Nativity, Sermon on the Mount, Church Built on Peter & Great Commission',
    timelineTransition: 'Peter’s rapid, urgent eyewitness memoirs of the Servant-Son in Rome → Mark'
  },
  {
    order: 48,
    slug: 'mark',
    name: 'Mark',
    latinName: 'Evangelium secundum Marcum',
    abbreviation: 'Mk',
    testament: 'New Testament',
    section: 'Gospels',
    isDeuterocanonical: false,
    chaptersCount: 16,
    imageSlug: '48-mark',
    imageWikiTitle: 'St Mark\'s Basilica',
    imageFallbackTitles: ['Lion of Saint Mark', 'Saint Mark'],
    imageTitle: 'Jesus Calming the Storm on the Sea of Galilee (Mark 4:37–41)',
    imageAttribution: 'Standing calmly in the stern of a storm-tossed first-century wooden fishing boat on the Sea of Galilee, Jesus raises his hand beneath parting moonlight as frightened disciples cling to the hull.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'St. John Mark, disciple and interpreter of St. Peter in Rome (attested by Papias, c. AD 120)',
    dateWritten: 'c. AD 55–68 (widely recognized as the earliest Gospel, written for persecuted Roman Christians)',
    quotation: {
      text: 'The Son of Man did not come to be served but to serve and to give his life as a ransom for many… Truly this man was the Son of God!',
      reference: 'Mark 10:45; 15:39'
    },
    summary:
      'Fast-paced, vivid, and cinematic—using the word “immediately” over forty times—Mark’s Gospel reads like St. Peter’s breathless eyewitness preaching to Christians facing Nero’s persecution in Rome. Chapters 1–8 move rapidly across Galilee as Jesus exorcises demons, heals lepers, calms raging seas, forgives sins, and feeds multitudes, provoking the question: “Who then is this?” At the exact midpoint (8:27–31), Peter confesses “You are the Christ!”—and Jesus immediately unveils the Cross. Chapters 9–16 march resolutely toward Jerusalem, culminating in the Transfiguration, Last Supper, Gethsemane agony, Roman centurion’s confession beneath the Cross, empty tomb, and Great Commission.',
    mainMessage:
      'Jesus’ true royal identity as Son of God is revealed fully only on the Cross—and authentic discipleship means denying oneself, taking up the cross daily, and following Him in humble service.',
    pointsToJesus:
      'Mark opens with a bold declaration—“The beginning of the gospel of Jesus Christ, the Son of God” (1:1)—and presents Jesus as the mighty Suffering Servant who commands winds and demons, bears human grief and compassion, and gives His life as “a ransom for many” (10:45).',
    usedInNewTestament:
      'Mark provides the narrative backbone shared by Matthew and Luke (over 90% of Mark’s episodes appear in Matthew) and preserves vivid Petrine eyewitness details—like Jesus sleeping on a cushion in the stern (4:38) and Aramaic words Jesus spoke aloud: Talitha koum, Ephphatha, Abba (5:41, 7:34, 14:36).',
    mainCharacters: [
      'Jesus Christ — Tireless Miracle-Worker, Suffering Servant, and crucified Son of God',
      'St. Peter — Candid, impetuous chief disciple whose mistakes Mark honestly records',
      'The Twelve & The Women Disciples — Struggling to grasp the Cross until Easter dawn',
      'The Roman Centurion — First human being in Mark to confess Jesus as “Son of God” (15:39)'
    ],
    majorChapters: [
      'Ch. 1–2: Baptism, temptation, calling fishermen, and healing/forgiving the paralytic',
      'Ch. 4–5: Calming the storm, Gerasene demoniac, hemorrhaging woman, and Jairus’ daughter',
      'Ch. 8–9: Peter’s confession, Three Passion Predictions, and the Transfiguration',
      'Ch. 10: Indissolubility of Marriage (10:2–12), Rich Young Man, and “Ransom for many”',
      'Ch. 14–16: Anointing at Bethany, Last Supper, Gethsemane, Crucifixion, and Empty Tomb'
    ],
    difficultPassages:
      'Why do some oldest Greek manuscripts end Mark at 16:8 (“for they were afraid”), while Catholic Bibles include the Longer Ending (16:9–20)? Catholic exegesis notes that while scholars debate whether Mark’s original scroll broke off or was completed by an early apostolic hand, Mark 16:9–20 was already cited as Scripture by St. Irenaeus (c. AD 180) and was solemnly defined as inspired and canonical by the Council of Trent (Session 4, 1546).',
    catholicBeliefsAndDogmas:
      'Absolute Indissolubility of Christian Marriage—Mark 10:11–12 allows zero divorce-and-remarriage exceptions (CCC 1614); Sacrament of Anointing of the Sick—the Apostles “anointed with oil many who were sick and cured them” (Mk 6:13; CCC 1506); Sacrament of Baptism necessary for salvation (“Whoever believes and is baptized will be saved,” Mk 16:16); Sacramental Authority to Forgive Sins (Mk 2:5–12); and the Sacramental Principle (Jesus uses spittle, touch, and Ephphatha to heal, Mk 7:33–35).',
    inspirationalLines: [
      '“Everything is possible to one who has faith… I do believe, help my unbelief!” (Mk 9:23–24)',
      '“What profit is there for one to gain the whole world and forfeit his life?” (Mk 8:36)',
      '“The Son of Man did not come to be served but to serve and to give his life as a ransom for many.” (Mk 10:45)'
    ],
    timelinePeriod: 11,
    timelineEra: 'Messianic Fulfillment',
    timelineDate: 'c. AD 29–33 (Written c. AD 55–68)',
    timelineEvent: 'Petrine Eyewitness Gospel of Miracles, Cross & Resurrection',
    timelineTransition: 'The beloved Greek physician investigates from the very beginning with Mary’s memories → Luke'
  },
  {
    order: 49,
    slug: 'luke',
    name: 'Luke',
    latinName: 'Evangelium secundum Lucam',
    abbreviation: 'Lk',
    testament: 'New Testament',
    section: 'Gospels',
    isDeuterocanonical: false,
    chaptersCount: 24,
    imageSlug: '49-luke',
    imageWikiTitle: 'The Return of the Prodigal Son (Rembrandt)',
    imageFallbackTitles: ['Annunciation (Fra Angelico, Cortona)', 'Gospel of Luke'],
    imageLocalFallback: '/public/images/sacred-art/return_prodigal_son.jpg',
    imageTitle: 'The Annunciation to Mary at Nazareth (Luke 1:26–38)',
    imageAttribution: 'Inside a humble first-century Galilean home bathed in golden dusk light, the Archangel Gabriel kneels holding a white lily before young Mary, whose hands rest over her heart in startled humility.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'St. Luke, Gentile physician, historian, and missionary companion of St. Paul (Col 4:14)',
    dateWritten: 'c. AD 60–80 (first volume of his two-part masterwork Luke–Acts addressed to Theophilus)',
    quotation: {
      text: 'Hail, full of grace! The Lord is with you… Behold, I am the handmaid of the Lord. May it be done to me according to your word.',
      reference: 'Luke 1:28, 38'
    },
    summary:
      'Dante hailed Luke as “the scribe of the gentleness of Christ.” Writing with classical Greek elegance for Gentile believers, Luke investigated eyewitnesses—above all the Blessed Virgin Mary, who “kept all these things, reflecting on them in her heart” (2:19). Luke alone preserves the Annunciation, Visitation, Magnificat, Benedictus, Shepherds of Bethlehem, Presentation, Finding in the Temple, Good Samaritan, Martha and Mary, Prodigal Son, Zacchaeus, Good Thief (“Today you will be with me in Paradise”), and the Road to Emmaus—where the risen Jesus opens the Scriptures and reveals Himself “in the breaking of the bread” before ascending into heaven.',
    mainMessage:
      'Jesus is the Universal Savior of boundless mercy who seeks out the poor, women, Samaritans, tax collectors, and repentant sinners—inviting all humanity into the Father’s joyous banquet.',
    pointsToJesus:
      'Luke traces Jesus’ genealogy all the way back to Adam (“son of God,” 3:38), revealing Christ as Savior of the entire human race—the Compassionate Physician, the Good Samaritan binding humanity’s wounds, and the Risen Priest recognized in Scripture and the Eucharist at Emmaus (Ch. 24).',
    usedInNewTestament:
      'Luke forms Part One of a unified narrative with Acts (accounting for over a quarter of the entire New Testament!), shares Paul’s exact Eucharistic words of institution (“Do this in memory of me,” Lk 22:19; 1 Cor 11:24), and supplies the three great Gospel Canticles chanted daily in the Church’s Liturgy of the Hours.',
    mainCharacters: [
      'Jesus Christ — Merciful Savior of sinners, poor, and Gentiles; man of constant prayer',
      'The Blessed Virgin Mary — Full of Grace (Kecharitomene), Ark of the New Covenant, first disciple',
      'St. John the Baptist, Zechariah & Elizabeth — Bridge between Old Covenant prophecy and Christ',
      'The Prodigal Son, Good Samaritan, Zacchaeus & St. Dismas — Icons of mercy and conversion'
    ],
    majorChapters: [
      'Ch. 1–2: Infancy Narrative — Annunciation, Visitation, Magnificat, Nativity, and Temple',
      'Ch. 10: Parable of the Good Samaritan and contemplative listening of Mary of Bethany',
      'Ch. 15: Trilogy of Mercy — Lost Sheep, Lost Coin, and the Prodigal Son',
      'Ch. 22–23: Last Supper (“Do this in memory of me”), Peter’s strengthening, and Good Thief',
      'Ch. 24: Road to Emmaus (“in the breaking of the bread”) and the Ascension'
    ],
    difficultPassages:
      'What does Jesus mean in Luke 14:26 (“If anyone comes to me without hating his father and mother… he cannot be my disciple”)? In classic Semitic idiom (identical to Gen 29:31 and Mal 1:2–3), “to hate” means “to love less by comparison.” Jesus—who explicitly commands honoring father and mother—is declaring that love for God must hold absolute first place above every earthly attachment so that all lesser loves are ordered rightly.',
    catholicBeliefsAndDogmas:
      'Marian Dogmas & the Hail Mary—Gabriel’s Greek greeting Kecharitomene (“Having been completely filled with grace,” Lk 1:28), Elizabeth’s “Blessed are you among women… Mother of my Lord” (Lk 1:42–43), and “All generations will call me blessed” (Lk 1:48) ground the Immaculate Conception, Mother of God, and Rosary (CCC 490–495); Apostolic Authority (“Whoever listens to you listens to me,” Lk 10:16); Papal Infallibility/Strengthening (“I have prayed that your own faith may not fail; strengthen your brothers,” Lk 22:31–32); and Mass Structure at Emmaus (Scripture + Eucharist, Lk 24).',
    inspirationalLines: [
      '“My soul proclaims the greatness of the Lord; my spirit rejoices in God my savior.” (Lk 1:46–47)',
      '“For nothing will be impossible for God.” (Lk 1:37)',
      '“Were not our hearts burning within us while he spoke to us on the way and opened the scriptures to us?” (Lk 24:32)'
    ],
    timelinePeriod: 11,
    timelineEra: 'Messianic Fulfillment',
    timelineDate: 'c. 6 BC – AD 33',
    timelineEvent: 'Annunciation, Parables of Mercy, Road to Emmaus & Ascension',
    timelineTransition: 'The Eagle of Theology soars from eternity past into the pierced Heart of Christ → John'
  },
  {
    order: 50,
    slug: 'john',
    name: 'John',
    latinName: 'Evangelium secundum Ioannem',
    abbreviation: 'Jn',
    testament: 'New Testament',
    section: 'Gospels',
    isDeuterocanonical: false,
    chaptersCount: 21,
    imageSlug: '50-john',
    imageWikiTitle: 'The Incredulity of Saint Thomas (Caravaggio)',
    imageFallbackTitles: ['Supper at Emmaus (Caravaggio, London)', 'Gospel of John'],
    imageLocalFallback: '/public/images/sacred-art/incredulity_of_thomas.jpg',
    imageTitle: 'The Baptism of Jesus at Dawn — John 1:29–34',
    imageAttribution: 'In bright early-morning light along the Jordan, John the Baptist pours water over Jesus as the Spirit descends like a dove through parted dawn clouds.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'St. John the Apostle (“the disciple whom Jesus loved,” son of Zebedee)',
    dateWritten: 'c. AD 90–100 (composed in Ephesus as the culminating “Spiritual Gospel”)',
    quotation: {
      text: 'In the beginning was the Word, and the Word was with God, and the Word was God… And the Word became flesh and made his dwelling among us.',
      reference: 'John 1:1, 14'
    },
    summary:
      'Known since Clement of Alexandria as “the Spiritual Gospel,” John penetrates the deepest divine mystery of who Jesus is. Following the soaring Prologue (1:1–18), Chapters 1–12 (“The Book of Signs”) revolve around seven miraculous Signs—from Cana’s water turned to wine to raising Lazarus from the dead—paired with Jesus’ seven divine “I AM” declarations (Bread of Life, Light of the World, Gate, Good Shepherd, Resurrection and Life, Way/Truth/Life, True Vine). Chapters 13–21 (“The Book of Glory”) unveil the washing of feet, the Farewell Discourse promising the Holy Spirit, the High Priestly Prayer for Christian unity (Ch. 17), the Crucifixion giving Mary as Mother of the Church, the Resurrection, and Peter’s threefold restoration as Chief Shepherd.',
    mainMessage:
      'Jesus of Nazareth is the Eternal Word made flesh, one in being with the Father: those who believe in Him, abide in His love, and eat His Eucharistic Flesh receive eternal life right now.',
    pointsToJesus:
      'John is pure Christology from first word to last: Jesus is the Eternal Logos (1:1), Lamb of God (1:29), Living Temple (2:19), Bread of Life (6:35), Good Shepherd (10:11), “I AM” before Abraham (8:58), and Thomas’ supreme confession: “My Lord and my God!” (20:28).',
    usedInNewTestament:
      'Complements the three Synoptic Gospels (over 90% unique material!), anchors the theology of 1–3 John and Revelation, and provides the Church’s clearest New Testament testimony to the Divinity of Christ, the Person of the Holy Spirit (Paraclete), and the Sacraments.',
    mainCharacters: [
      'Jesus Christ — Eternal Word (Logos) made flesh revealing the Father’s glory and love',
      'Mary, Mother of Jesus — Intercessor at Cana (“Do whatever he tells you”) and Mother at the Cross',
      'St. John (“The Beloved Disciple”) — Intimate eyewitness resting on Jesus’ breast at the Last Supper',
      'St. Peter, St. Mary Magdalene & St. Thomas — Eyewitnesses of the Risen Lord',
      'Lazarus, Martha & Mary of Bethany — Beloved friends of Jesus in the raising of Lazarus (Ch. 11–12)'
    ],
    majorChapters: [
      'Ch. 1 & 2: The Word Made Flesh; Wedding at Cana and Cleansing the Temple',
      'Ch. 3–4: Nicodemus (“Born of water and Spirit,” “God so loved the world”) and Samaritan Woman',
      'Ch. 6: Bread of Life Discourse — explicit teaching on the Real Presence in the Eucharist',
      'Ch. 11 & 13–17: Raising of Lazarus; Washing Feet, Promise of the Paraclete, and Prayer for Unity',
      'Ch. 19–21: Blood and Water from Christ’s side, “Behold your mother,” Confession power (20:23), and “Feed my sheep”'
    ],
    difficultPassages:
      'In John 6:63 (“It is the spirit that gives life, while the flesh is of no avail”), did Jesus retract His literal Bread of Life teaching? Not at all! Notice that when disciples walked away disgusted because He insisted on eating His real Flesh (using the ultra-graphic Greek verb trogo, “gnaw/chew,” in 6:54–58!), Jesus did NOT call them back to say “It’s just a metaphor!” Instead He asked the Twelve, “Do you also want to leave?” In 6:63 “flesh” means unaided human skepticism (just as in Jn 3:6), whereas the Spirit reveals how Christ’s glorified Flesh truly gives life in the Eucharist.',
    catholicBeliefsAndDogmas:
      'Real Presence of Christ in the Eucharist (“My flesh is true food, and my blood is true drink,” Jn 6:51–58; CCC 1338); Baptismal Regeneration (“born of water and Spirit,” Jn 3:5; CCC 1215); Sacrament of Confession—Jesus breathes the Spirit on the Apostles saying “Whose sins you forgive are forgiven them” (Jn 20:22–23; CCC 1441); Marian Intercession & Spiritual Motherhood (Cana Jn 2:1–5; Calvary Jn 19:26–27); Papal Shepherding Primacy (“Feed my lambs… tend my sheep,” Jn 21:15–17); and Sacred Tradition alongside Scripture (Jn 21:25).',
    inspirationalLines: [
      '“For God so loved the world that he gave his only Son, so that everyone who believes in him might not perish but might have eternal life.” (Jn 3:16)',
      '“I am the way and the truth and the life.” (Jn 14:6)',
      '“In the world you will have trouble, but take courage, I have conquered the world.” (Jn 16:33)'
    ],
    timelinePeriod: 11,
    timelineEra: 'Messianic Fulfillment',
    timelineDate: 'Eternity & c. AD 29–33 (Written c. AD 90–100)',
    timelineEvent: 'Word Made Flesh, Bread of Life, Calvary & “Feed My Sheep”',
    timelineTransition: 'The Risen Lord ascends; ten days later fire falls at Pentecost → Acts of the Apostles'
  },
  {
    order: 51,
    slug: 'acts',
    name: 'Acts of the Apostles',
    latinName: 'Actus Apostolorum',
    abbreviation: 'Acts',
    testament: 'New Testament',
    section: 'Acts of the Apostles',
    isDeuterocanonical: false,
    chaptersCount: 28,
    imageSlug: '51-acts',
    imageWikiTitle: 'The Conversion of Saint Paul (Caravaggio)',
    imageFallbackTitles: ['Basilica of Saint Paul Outside the Walls', 'Pentecost'],
    imageTitle: 'Pentecost in the Upper Room (Acts 2:1–4)',
    imageAttribution: 'Gathered in prayer around the Virgin Mary inside Jerusalem’s upper room, the apostles lift their faces and weathered hands as tongues as of fire descend through rushing light from above.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'St. Luke, missionary companion of St. Paul (Volume Two of Luke–Acts)',
    dateWritten: 'c. AD 62–80 (ending while Paul is preaching freely under house arrest in Rome, c. AD 62)',
    quotation: {
      text: 'You will receive power when the Holy Spirit comes upon you, and you will be my witnesses in Jerusalem, throughout Judea and Samaria, and to the ends of the earth.',
      reference: 'Acts 1:8'
    },
    summary:
      'Acts is the thrilling birth-certificate of the Catholic Church—often called “the Gospel of the Holy Spirit.” Following Christ’s Ascension and Peter’s election of Matthias to replace Judas (Ch. 1), Pentecost unleashes wind and tongues of fire upon Mary and the Apostles, converting three thousand in one day (Ch. 2). Chapters 1–12 follow St. Peter’s leadership in Jerusalem, Judea, and Samaria—healing the lame, defending the faith before the Sanhedrin, ordaining the first seven deacons, witnessing St. Stephen’s martyrdom, and welcoming the first Gentile household (Cornelius). Chapters 13–28 trace St. Paul’s conversion on the Damascus road, the first Ecumenical Council of Jerusalem (Ch. 15), and three bold missionary journeys carrying the Gospel all the way to Rome.',
    mainMessage:
      'The Risen Jesus continues acting powerfully through His visible Apostolic Church empowered by the Holy Spirit—unstoppable by prisons, shipwrecks, or empires.',
    pointsToJesus:
      'Jesus is not absent after the Ascension: He pours out the Spirit (2:33), speaks directly from heaven to Saul (“Why are you persecuting me?”—identifying Himself with His Church!, 9:4), stands at the Father’s right hand to welcome martyr Stephen (7:56), and reigns as “Lord of all” (10:36).',
    usedInNewTestament:
      'Acts provides the essential historical timeline for nearly all of St. Paul’s Epistles—showing how the churches of Galatia, Philippi, Thessalonica, Corinth, and Ephesus were founded, and demonstrating the complete harmony between Peter and Paul.',
    mainCharacters: [
      'St. Peter — Undisputed spokesman of the Twelve opening the Church to both Jews and Gentiles',
      'St. Paul (Saul of Tarsus) — Former persecutor transformed into fearless Apostle to the Gentiles',
      'St. Stephen — First deacon and first Christian martyr (Acts 6–7)',
      'St. Philip — Deacon and evangelist of Samaria and the Ethiopian eunuch (Acts 8)',
      'St. Barnabas, St. James of Jerusalem, Timothy, Priscilla & Aquila — Pillars of early mission'
    ],
    majorChapters: [
      'Ch. 1–2: Ascension, Apostolic Succession of Matthias, Pentecost, and life of the first Church (2:42)',
      'Ch. 6–8: Ordination of the Seven Deacons, St. Stephen’s martyrdom, and Ethiopian eunuch’s Baptism',
      'Ch. 9–10: Conversion of St. Paul and St. Peter’s vision welcoming Gentile Cornelius',
      'Ch. 15: Council of Jerusalem — Peter speaks, Council defines binding doctrine (“It seemed good to the Holy Spirit and to us”)',
      'Ch. 17 & 27–28: Paul at the Athenian Areopagus, shipwreck on Malta, and Gospel proclaimed in Rome'
    ],
    difficultPassages:
      'Why were Ananias and Sapphira struck dead for holding back part of their land sale proceeds (Acts 5:1–11)? Peter explicitly points out that they were completely free to keep their property or give only part (5:4); their grave sin was calculated, deceitful hypocrisy—lying to the Holy Spirit to purchase spiritual prestige inside the infant Church, threatening its integrity at birth just as Achan did at Jericho.',
    catholicBeliefsAndDogmas:
      'Apostolic Succession & the Threefold Ministry—replacing Judas by office (“Let another take his office,” Acts 1:20), ordaining Deacons (Acts 6:6), Presbyters/Priests (14:23), and Bishops (20:28) by laying on of hands; Ecumenical Council & Magisterial Authority (Council of Jerusalem, Acts 15:28; CCC 884); Confirmation as distinct laying on of hands conferring the Holy Spirit after Baptism (Acts 8:14–17, 19:5–6; CCC 1288); Sunday Eucharist (“breaking bread” on the first day of the week, Acts 2:42, 20:7); Infant/Household Baptism (Acts 16:15, 33); and Veneration of Relics/Healing through Peter’s shadow and Paul’s handkerchiefs (Acts 5:15, 19:12).',
    inspirationalLines: [
      '“They devoted themselves to the teaching of the apostles and to the communal life, to the breaking of the bread and to the prayers.” (Acts 2:42)',
      '“In him we live and move and have our being.” (Acts 17:28)',
      '“We must obey God rather than men.” (Acts 5:29)'
    ],
    timelinePeriod: 12,
    timelineEra: 'Birth & Mission of the Church',
    timelineDate: 'AD 33–62',
    timelineEvent: 'Pentecost, Council of Jerusalem & Spread of the Church to Rome',
    timelineTransition: 'Before arriving in Rome, Paul sends his monumental theological masterpiece ahead → Romans'
  },
  {
    order: 52,
    slug: 'romans',
    name: 'Romans',
    latinName: 'Epistula ad Romanos',
    abbreviation: 'Rom',
    testament: 'New Testament',
    section: 'Pauline Epistles',
    isDeuterocanonical: false,
    chaptersCount: 16,
    imageSlug: '52-romans',
    imageWikiTitle: 'Basilica of Saint Paul Outside the Walls',
    imageFallbackTitles: ['St. Peter\'s Basilica', 'Paul the Apostle'],
    imageTitle: 'Paul Dictating the Letter to the Romans to Tertius (Romans 16:1, 22; 1:16–17)',
    imageAttribution: 'Beneath a hanging oil lamp in Corinth, the Apostle Paul gestures emphatically as his scribe Tertius writes on papyrus and Phoebe waits holding a leather scroll case ready to carry the epistle to Rome.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'St. Paul the Apostle (dictated to his scribe Tertius, Rom 16:22)',
    dateWritten: 'c. AD 57–58 (written from Corinth during Paul’s third missionary journey)',
    quotation: {
      text: 'I am convinced that neither death, nor life, nor angels, nor principalities… nor any other creature will be able to separate us from the love of God in Christ Jesus our Lord.',
      reference: 'Romans 8:38–39'
    },
    summary:
      'Romans is St. Paul’s cathedral of Christian theology—the fullest, deepest exposition of the Gospel in the entire Bible. Writing to prepare for his visit to the vibrant Roman Church, Paul demonstrates that both Gentiles and Jews stand in desperate need of grace (Ch. 1–3). He unveils justification by grace through faith in Christ’s atoning death (Ch. 3–5), contrasts Adam’s sin with Christ the New Adam (Ch. 5), explains how Baptism unites us to Christ’s Death and Resurrection (Ch. 6), celebrates life in the Holy Spirit culminating in the unconquerable love of God (Ch. 8), ponders God’s irrevocable fidelity to Israel (Ch. 9–11), and concludes with radiant practical ethics: offering our bodies as “a living sacrifice” in humble charity (Ch. 12–16).',
    mainMessage:
      'No human being earns salvation by Mosaic rituals or self-reliance: God’s righteous mercy freely justifies Jews and Gentiles alike through Christ’s Cross, pouring His love into our hearts by the Spirit.',
    pointsToJesus:
      'Romans presents Jesus as the New Adam whose single obedience undoes Adam’s fall (5:12–21), the true Mercy Seat (hilasterion, 3:25) reconciling the cosmos, the Risen Lord interceding at the Father’s right hand (8:34), and “God blessed forever” (9:5).',
    usedInNewTestament:
      'Placed first among all thirteen Pauline letters because of its supreme theological scope and length; it profoundly harmonizes with Galatians, 1 Corinthians, and James, and sparked the conversion of St. Augustine (Rom 13:13–14) and countless saints.',
    mainCharacters: [
      'St. Paul — Apostle to the Gentiles preparing to reach Rome and Spain',
      'Phoebe — Deaconess of Cenchreae entrusted to deliver this precious letter to Rome (16:1)',
      'Priscilla, Aquila & the Roman Christian Community — Beloved co-workers of Paul (Ch. 16)'
    ],
    majorChapters: [
      'Ch. 1–3: Natural knowledge of God, universal human sinfulness, and justification by grace',
      'Ch. 5–6: Adam vs. Christ (Original Sin) and Baptism as dying and rising with Christ',
      'Ch. 8: Summit of Scripture — “No condemnation,” adopted children crying Abba, unconquerable love',
      'Ch. 9–11: God’s sovereign mercy and Israel’s enduring place in salvation history',
      'Ch. 12–15: “Living sacrifice,” spiritual gifts, loving enemies, and welcoming the weak'
    ],
    difficultPassages:
      'Does Romans 3:28 (“a person is justified by faith apart from works of the law”) contradict James 2:24 (“justified by works and not by faith alone”)? Not at all! Notice St. Paul says “works of the Law” (Mosaic boundary markers like circumcision and kosher rules, NOT Christian charity!)—and in Romans 2:6–7, 13 Paul explicitly affirms God “will repay everyone according to his works!” As the Council of Trent and CCC 1993 teach, initial justification is 100% unearned grace, which then produces active “obedience of faith” (Rom 1:5) and charity that truly sanctify us.',
    catholicBeliefsAndDogmas:
      'Original Sin transmitted from Adam to all humanity (Rom 5:12–19; CCC 388–402); Natural Law & Natural Knowledge of God accessible to human reason (Rom 1:19–20, 2:14–15; CCC 32, 1954); Baptismal Regeneration burying us into Christ’s Death (Rom 6:3–4; CCC 1227); Justification by Grace transforming us interiorly by the Spirit’s charity (Rom 5:5, 8:1–17); and Reverence for Civil Authority alongside conscience (Rom 13:1–7).',
    inspirationalLines: [
      '“We know that all things work for good for those who love God.” (Rom 8:28)',
      '“Do not be conquered by evil, but conquer evil with good.” (Rom 12:21)',
      '“Where sin increased, grace overflowed all the more.” (Rom 5:20)'
    ],
    timelinePeriod: 12,
    timelineEra: 'Apostolic Church & Epistles',
    timelineDate: 'c. AD 57–58',
    timelineEvent: 'Paul’s Cathedral of Grace, Baptism & Unconquerable Divine Love',
    timelineTransition: 'From serene theology to urgent pastoral rescue in a divided port city → 1 Corinthians'
  },
  {
    order: 53,
    slug: '1-corinthians',
    name: '1 Corinthians',
    latinName: 'Epistula I ad Corinthios',
    abbreviation: '1 Cor',
    testament: 'New Testament',
    section: 'Pauline Epistles',
    isDeuterocanonical: false,
    chaptersCount: 16,
    imageSlug: '53-1-corinthians',
    imageWikiTitle: 'Ancient Corinth',
    imageFallbackTitles: ['Temple of Apollo (Corinth)', 'Corinth'],
    imageTitle: 'The Breaking of Bread in the Corinthian House Church (1 Corinthians 10:16; 11:23–26)',
    imageAttribution: 'Around a simple wooden table lit by a flickering clay lamp, diverse early Christians gather in quiet unity as an elder breaks the unleavened bread beside a hammered bronze chalice.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'St. Paul the Apostle (joined by Sosthenes, 1:1)',
    dateWritten: 'c. AD 53–55 (written from Ephesus during Paul’s three-year ministry there)',
    quotation: {
      text: 'Love is patient, love is kind. It is not jealous, love is not pompous… So faith, hope, love remain, these three; but the greatest of these is love.',
      reference: '1 Corinthians 13:4, 13'
    },
    summary:
      'If any believer ever idealizes the early Church as trouble-free, 1 Corinthians offers a bracing reality check! Bustling, wealthy, morally lax Corinth was torn by rival party cliques (“I belong to Paul… I belong to Apollos”), lawsuits, sexual immorality, marital confusion, disorderly liturgies, and even doubts about bodily resurrection. With pastoral fire and tenderness, Paul heals every crisis through the Cross: the Church is ONE Body of Christ (Ch. 12), the human body is a sacred Temple of the Holy Spirit (Ch. 6), the Eucharist is the literal Body and Blood of the Lord (Ch. 10–11), self-giving Love (Agape) surpasses every charismatic gift (Ch. 13), and Christ’s bodily Resurrection guarantees our victory over death (Ch. 15).',
    mainMessage:
      'Every division, moral compromise, and spiritual rivalry in the Church is healed only at the foot of the Cross, around the One Eucharistic Bread, and through self-giving Charity.',
    pointsToJesus:
      'Paul vows to know nothing “except Jesus Christ, and him crucified” (2:2)—the Wisdom of God, our Paschal Lamb sacrificed for us (5:7), the spiritual Rock following Israel (10:4), Head of the Mystical Body (12:27), and the Firstfruits of the Resurrection who destroys death forever (15:20–26).',
    usedInNewTestament:
      'Contains the earliest written account of the Last Supper in the entire New Testament (1 Cor 11:23–26—written years before the Gospels!) and the earliest formal Christian Creed received by Tradition (1 Cor 15:3–8).',
    mainCharacters: [
      'St. Paul — Spiritual father correcting, weeping over, and defending his Corinthian children',
      'Apollos & Cephas (Peter) — Respected apostolic leaders invoked by rival factions',
      'Chloe’s Household, Stephanas & Timothy — Faithful messengers carrying news and counsel'
    ],
    majorChapters: [
      'Ch. 1–3: Folly of the Cross vs. worldly wisdom; Purifying Fire testing every believer’s work (3:13–15)',
      'Ch. 6–7: Body as Temple of the Holy Spirit; Indissolubility of Marriage and gift of Celibacy',
      'Ch. 10–11: Explicit Eucharistic Realism (“participation in the blood/body of Christ,” unworthy reception)',
      'Ch. 12–14: One Body, Many Gifts, and the Immortal Hymn to Love (Ch. 13)',
      'Ch. 15: Earliest Easter Creed and triumphant theology of Bodily Resurrection'
    ],
    difficultPassages:
      'Why does Paul write “women should keep silent in the churches” (14:34) when just three chapters earlier he explicitly permits women to pray and prophesy aloud in liturgical assemblies (11:5)? Catholic scholars note that 14:34–35 addresses disruptive chatter/unauthorized questioning during charismatic discernment in chaotic Corinthian worship (or judging prophetic utterances reserved to ordained elders), never silencing women’s dignity or active ministry—as Paul himself honors women co-workers like Phoebe, Priscilla, and Junia!',
    catholicBeliefsAndDogmas:
      'Real Presence & Worthy Reception of Holy Communion—eating unworthily makes one “guilty of the body and blood of the Lord,” proving it is truly Christ, not mere bread (1 Cor 10:16, 11:27–29; CCC 1385); Purgatory—“he himself will be saved, but only as through fire” after his work is burned up (1 Cor 3:12–15; CCC 1031); Consecrated Celibacy for undivided devotion to the Lord (1 Cor 7:32–35; CCC 1579); Sacred Tradition (“Hold fast to the traditions just as I handed them on to you,” 1 Cor 11:2, 15:3); and Bodily Resurrection (Ch. 15).',
    inspirationalLines: [
      '“Love bears all things, believes all things, hopes all things, endures all things. Love never fails.” (1 Cor 13:7–8)',
      '“Where, O death, is your victory? Where, O death, is your sting?” (1 Cor 15:55)',
      '“Whether you eat or drink, or whatever you do, do everything for the glory of God.” (1 Cor 10:31)'
    ],
    timelinePeriod: 12,
    timelineEra: 'Apostolic Church & Epistles',
    timelineDate: 'c. AD 53–55',
    timelineEvent: 'Earliest Written Last Supper Account, Hymn of Love & Easter Creed',
    timelineTransition: 'After a painful crisis and joyful reconciliation, Paul bares his wounded apostolic heart → 2 Corinthians'
  },
  {
    order: 54,
    slug: '2-corinthians',
    name: '2 Corinthians',
    latinName: 'Epistula II ad Corinthios',
    abbreviation: '2 Cor',
    testament: 'New Testament',
    section: 'Pauline Epistles',
    isDeuterocanonical: false,
    chaptersCount: 13,
    imageSlug: '54-2-corinthians',
    imageWikiTitle: 'Saint Paul (El Greco)',
    imageFallbackTitles: ['Paul the Apostle', 'Acrocorinth'],
    imageTitle: 'Treasure in Earthen Vessels (2 Corinthians 4:7–10; 12:9)',
    imageAttribution: 'In a shadowed tentmaker’s workshop beside bone needles and parchment scrolls, the scarred Apostle Paul meditates upon a bright flame shining inside a visibly cracked terracotta jar—God’s power made perfect in weakness.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'St. Paul the Apostle (with Timothy, 1:1)',
    dateWritten: 'c. AD 55–57 (written from Macedonia shortly after Titus brought comforting news from Corinth)',
    quotation: {
      text: 'My grace is sufficient for you, for power is made perfect in weakness… Therefore, I am content with weaknesses, insults, hardships, persecutions, and constraints, for the sake of Christ; for when I am weak, then I am strong.',
      reference: '2 Corinthians 12:9–10'
    },
    summary:
      '2 Corinthians is St. Paul’s most intensely personal, raw, and autobiographically revealing letter. False boastful “super-apostles” had infiltrated Corinth, sneering at Paul’s unimpressive appearance, beatings, shipwrecks, and poverty as proof he lacked spiritual power. Turning worldly triumphalism upside down, Paul celebrates the paradox of the Cross: Christian ministers hold divine glory inside fragile “earthen vessels” (4:7) so all power clearly belongs to God! Chapters 1–7 unveil the “ministry of reconciliation” and our glorious New Creation in Christ; Chapters 8–9 champion cheerful almsgiving for the poor in Jerusalem; and Chapters 10–13 recount Paul’s catalog of sufferings, rapture to the third heaven, and “thorn in the flesh.”',
    mainMessage:
      'God’s supreme power does not eliminate human weakness—it shines most brilliantly through our fragility, suffering, and humble service.',
    pointsToJesus:
      'Christ is the “Yes” to every single promise of God (1:20), the One who “though he was rich, for your sake became poor” (8:9), and “for our sake he made him to be sin who did not know sin, so that we might become the righteousness of God in him” (5:21).',
    usedInNewTestament:
      'Closes with the beloved Trinitarian Blessing still used to open every Catholic Mass: “The grace of the Lord Jesus Christ and the love of God and the fellowship of the Holy Spirit be with all of you” (2 Cor 13:13).',
    mainCharacters: [
      'St. Paul — Vulnerable, battered Apostle boasting only in Christ’s Cross and his own weakness',
      'Titus — Loyal peacemaker who helps restore unity between Paul and Corinth',
      'The Corinthian Faithful — Reconciled believers called to generous solidarity with Jerusalem’s poor'
    ],
    majorChapters: [
      'Ch. 1 & 3–4: God of all comfort; New Covenant of the Spirit; “Treasure in earthen vessels” (4:7)',
      'Ch. 5: “New creation,” “We walk by faith, not by sight,” and the “Ministry of Reconciliation”',
      'Ch. 8–9: Theology of generous Christian almsgiving (“God loves a cheerful giver”)',
      'Ch. 11–13: Paul’s catalog of hardships, “thorn in the flesh,” “My grace is sufficient,” and Trinitarian Blessing'
    ],
    difficultPassages:
      'What does Paul mean in 2 Corinthians 5:21 (“he made him to be sin who did not know sin”)? Jesus never became personally sinful or morally corrupt! In Greek Septuagint vocabulary (Lev 4:21, Isa 53:10), the word for “sin” (hamartia) directly translates Hebrew hattat, meaning “sin-offering.” Christ, utterly spotless, offered Himself as the supreme Sin-Offering so that we might be genuinely transformed into God’s holiness.',
    catholicBeliefsAndDogmas:
      'Sacrament of Reconciliation & Priestly Absolution—Christ entrusted Apostles with “the ministry of reconciliation” as His ambassadors, and Paul explicitly forgives a repentant sinner “in the presence (person) of Christ” (2 Cor 2:10, 5:18–20; CCC 1442); Liturgical Greeting of the Holy Trinity at Mass (2 Cor 13:13); Redemptive Suffering united to Jesus’ dying (2 Cor 4:10); and Cheerful Charity toward the poor Church (Ch. 8–9).',
    inspirationalLines: [
      '“My grace is sufficient for you, for power is made perfect in weakness.” (2 Cor 12:9)',
      '“We hold this treasure in earthen vessels, that the surpassing power may be of God.” (2 Cor 4:7)',
      '“Whoever is in Christ is a new creation: the old things have passed away; behold, new things have come.” (2 Cor 5:17)'
    ],
    timelinePeriod: 12,
    timelineEra: 'Apostolic Church & Epistles',
    timelineDate: 'c. AD 55–57',
    timelineEvent: 'Treasure in Earthen Vessels, Ministry of Reconciliation & Strength in Weakness',
    timelineTransition: 'Fighting fiercely for Gospel freedom in central Asia Minor → Galatians'
  },
  {
    order: 55,
    slug: 'galatians',
    name: 'Galatians',
    latinName: 'Epistula ad Galatas',
    abbreviation: 'Gal',
    testament: 'New Testament',
    section: 'Pauline Epistles',
    isDeuterocanonical: false,
    chaptersCount: 6,
    imageSlug: '55-galatians',
    imageWikiTitle: 'Saints Peter and Paul (El Greco)',
    imageFallbackTitles: ['Galatia', 'Paul the Apostle'],
    imageTitle: 'Paul Confronting Peter at Antioch for the Freedom of the Gospel (Galatians 2:11–14; 5:1)',
    imageAttribution: 'In a colonnaded courtyard of Antioch beside a shared fellowship table, Paul speaks boldly with open hands to Peter under a raking diagonal shaft of afternoon sunlight as Jewish and Gentile believers listen.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'St. Paul the Apostle (signing off in his own large handwriting, Gal 6:11)',
    dateWritten: 'c. AD 49–55 (one of Paul’s earliest, most urgent letters)',
    quotation: {
      text: 'I have been crucified with Christ; yet I live, no longer I, but Christ lives in me… For freedom Christ set us free; so stand firm and do not submit again to the yoke of slavery.',
      reference: 'Galatians 2:19–20; 5:1'
    },
    summary:
      'Known as “the Magna Carta of Christian Freedom,” Galatians is Paul at white-hot apostolic urgency—the only letter where he skips his usual opening thanksgiving! Judaizing teachers had convinced Gentile converts in Galatia that trusting Christ wasn’t enough: they also had to undergo Mosaic circumcision and kosher observance to join Abraham’s family. Paul thunders that adding Mosaic rituals as necessary for salvation nullifies the Cross (Ch. 1–2). Using Abraham, Sinai, and the Incarnation (“born of a woman,” 4:4), Paul proves Baptism clothes us in Christ as adopted sons and daughters crying “Abba, Father!” (Ch. 3–4), liberating us not for selfishness, but for “faith working through love” and the nine Fruits of the Holy Spirit (Ch. 5–6).',
    mainMessage:
      'Christ has freed us from Mosaic legalism and sin’s slavery—not to indulge selfish desires, but to live as adopted children of God bearing the Fruits of the Spirit in self-giving love.',
    pointsToJesus:
      'When “the fullness of time had come, God sent his Son, born of a woman, born under the law” (4:4)—the one promised Seed of Abraham (3:16) who absorbed the Law’s curse on the Cross (3:13) so that every nation might receive the Spirit of divine sonship.',
    usedInNewTestament:
      'Provides crucial firsthand witness to the Apostolic Church’s unity at Jerusalem (Ch. 2, complementing Acts 15), defines “faith working through love” (5:6)—the exact bridge harmonizing Romans and James—and delivers the classic catalog of the Fruits of the Spirit (5:22–23).',
    mainCharacters: [
      'St. Paul — Fierce defender of Gospel freedom and Gentile inclusion',
      'St. Peter (Cephas), St. James & St. John — Recognized “pillars” of the Jerusalem Church (2:9)',
      'Titus — Uncircumcised Greek disciple accepted as a full brother in Christ'
    ],
    majorChapters: [
      'Ch. 1–2: One unchanging Gospel; Jerusalem pillars; “No longer I, but Christ lives in me” (2:20)',
      'Ch. 3: Abraham justified by faith; Baptism clothes us in Christ (“neither Jew nor Greek”)',
      'Ch. 4: “Born of a woman” (4:4); Abba Father; Sarah and Hagar allegory of the two covenants',
      'Ch. 5–6: “Faith working through love” (5:6), Fruits of the Spirit (5:22–23), and bearing one another’s burdens'
    ],
    difficultPassages:
      'Does Paul correcting Peter at Antioch (Gal 2:11–14) disprove Papal Infallibility? On the contrary! Catholic theology points out that Peter’s doctrine was 100% orthodox (he already taught Gentile freedom at Acts 10 & 15!); his fault at Antioch was a personal moral failure of social timidity—withdrawing from eating with Gentiles when strict visitors arrived. Papal infallibility guards solemn doctrinal teaching, never claiming popes are personally sinless—and Paul’s respectful fraternal correction honors Peter’s unique prominence.',
    catholicBeliefsAndDogmas:
      'Justification by “Faith Working Through Love” (fides caritate formata, Gal 5:6; Council of Trent; CCC 1815); the Twelve Fruits of the Holy Spirit in Catholic Tradition (Vulgate Gal 5:22–23; CCC 1832); Baptismal Sonship & Equality in Christ (Gal 3:27–28); Mary’s True Divine Motherhood (“God sent his Son, born of a woman,” Gal 4:4—proclaimed every January 1 on the Solemnity of Mary, Mother of God); and the Stigmata (“I bear the marks of Jesus on my body,” Gal 6:17).',
    inspirationalLines: [
      '“Yet I live, no longer I, but Christ lives in me.” (Gal 2:20)',
      '“The fruit of the Spirit is love, joy, peace, patience, kindness, generosity, faithfulness, gentleness, self-control.” (Gal 5:22–23)',
      '“Let us not grow tired of doing good, for in due time we shall reap our harvest, if we do not give up.” (Gal 6:9)'
    ],
    timelinePeriod: 12,
    timelineEra: 'Apostolic Church & Epistles',
    timelineDate: 'c. AD 49–55',
    timelineEvent: 'Charter of Christian Freedom, Faith Working Through Love & Fruits of the Spirit',
    timelineTransition: 'From a Roman prison chain, Paul unveils the cosmic mystery of Christ’s Bride → Ephesians'
  },
  {
    order: 56,
    slug: 'ephesians',
    name: 'Ephesians',
    latinName: 'Epistula ad Ephesios',
    abbreviation: 'Eph',
    testament: 'New Testament',
    section: 'Pauline Epistles',
    isDeuterocanonical: false,
    chaptersCount: 6,
    imageSlug: '56-ephesians',
    imageWikiTitle: 'Library of Celsus',
    imageFallbackTitles: ['Ephesus', 'House of the Virgin Mary'],
    imageTitle: 'Paul Writing of the Armor of God in Chains (Ephesians 6:10–17; 3:1)',
    imageAttribution: 'Chained by the wrist inside a Roman prison chamber, the Apostle Paul pauses beside his scroll to regard the guard’s iron armor, shield, and helmet illuminated by diagonal afternoon light.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'St. Paul the Apostle (Prison Epistle, likely circulated across Ephesus and sister churches in Asia)',
    dateWritten: 'c. AD 60–62 (written during Paul’s first Roman imprisonment)',
    quotation: {
      text: 'One Lord, one faith, one baptism; one God and Father of all… Husbands, love your wives, even as Christ loved the church and handed himself over for her.',
      reference: 'Ephesians 4:5–6; 5:25'
    },
    summary:
      'Ephesians is the jewel-box of Catholic ecclesiology—a breathtaking meditation on the cosmic Church as the Body and spotless Bride of Christ. Chapters 1–3 soar in liturgical blessing: before the foundation of the world, the Father chose us to be holy, redeemed us through Christ’s Blood, tore down the dividing wall between Jew and Gentile, and raised us up by sheer grace to walk in good works prepared for us. Chapters 4–6 apply this mystery to concrete daily holiness: safeguarding visible Church unity (“one Body, one Spirit, one Lord, one faith, one baptism”), putting on the New Self, living Christian Marriage as a great Sacrament mirroring Christ and the Church (Ch. 5), and strapping on the full Armor of God for spiritual warfare (Ch. 6).',
    mainMessage:
      'God’s eternal master plan is to unite all things in heaven and on earth under Christ the Head—and the visible, unified Catholic Church is His living Body and beloved Bride.',
    pointsToJesus:
      'Jesus is the Cosmic Head uniting heaven and earth (1:10), our Peace who shatters every wall of hostility on the Cross (2:14), the Cornerstone of the Apostolic Temple (2:20), and the sacrificial Bridegroom who bathes His Bride the Church in Baptismal water to present her radiant and spotless (5:25–27).',
    usedInNewTestament:
      'Closely twinned with Colossians as a sister Prison Epistle; its soaring Trinitarian blessing (1:3–14) and Bridal Church theology prepare directly for the Marriage Supper of the Lamb in Revelation 19 and 21.',
    mainCharacters: [
      'St. Paul — “Prisoner for the Lord” beholding the cosmic breadth of God’s grace',
      'Tychicus — Faithful messenger carrying the letter from Rome to Asia Minor (6:21)',
      'The Church as Christ’s Bride & Body — Built upon the foundation of Apostles and Prophets (2:20)'
    ],
    majorChapters: [
      'Ch. 1: Cosmic hymn of eternal election, adoption, and summing up all things in Christ',
      'Ch. 2: Saved by grace for good works (2:8–10); Jew and Gentile reconciled into One Household',
      'Ch. 4: Sevenfold Unity of the Church (“One Lord, one faith, one baptism”) and ordained ministries',
      'Ch. 5: Christian Matrimony as “a great mystery / sacrament” imaging Christ and the Church (5:21–33)',
      'Ch. 6: Spiritual Warfare and putting on the Full Armor of God (6:10–18)'
    ],
    difficultPassages:
      'Does Ephesians 5:22 (“Wives should be subordinate to their husbands”) demean women? Look at verse 21 right before it: “Be subordinate to ONE ANOTHER out of reverence for Christ!” Paul revolutionizes first-century Roman patriarchy by demanding mutual self-gift—and places an infinitely heavier, cruciform duty on husbands: “Love your wives, even as Christ loved the church and handed himself over to death for her” (5:25)! True Christian headship means dying to oneself for one’s wife’s holiness, never domination.',
    catholicBeliefsAndDogmas:
      'Sacrament of Matrimony—the Latin Vulgate translates mega mysterion in Eph 5:32 as magnum sacramentum (“a great sacrament”), grounding marriage as an indissoluble sacrament of Christ and His Church (CCC 1616); Four Marks of the Church—especially Unity and Apostolicity built on Apostles and Prophets (Eph 2:20, 4:4–6); Grace & Good Works working in harmony—saved by grace specifically “created in Christ Jesus for the good works that God has prepared in advance” (Eph 2:8–10; CCC 2001); and Spiritual Warfare against real demonic powers (Eph 6:12).',
    inspirationalLines: [
      '“For by grace you have been saved through faith… we are his handiwork, created in Christ Jesus for the good works that God has prepared in advance.” (Eph 2:8, 10)',
      '“Put on the armor of God so that you may be able to stand firm against the tactics of the devil.” (Eph 6:11)',
      '“May Christ dwell in your hearts through faith, that you, rooted and grounded in love, may comprehend the breadth and length and height and depth.” (Eph 3:17–18)'
    ],
    timelinePeriod: 12,
    timelineEra: 'Apostolic Church & Epistles',
    timelineDate: 'c. AD 60–62',
    timelineEvent: 'One Body & Bride of Christ, Sacrament of Marriage & Armor of God',
    timelineTransition: 'From the same Roman prison cell bursts Paul’s sunniest letter of joy → Philippians'
  },
  {
    order: 57,
    slug: 'philippians',
    name: 'Philippians',
    latinName: 'Epistula ad Philippenses',
    abbreviation: 'Phil',
    testament: 'New Testament',
    section: 'Pauline Epistles',
    isDeuterocanonical: false,
    chaptersCount: 4,
    imageSlug: '57-philippians',
    imageWikiTitle: 'Philippi',
    imageFallbackTitles: ['Via Egnatia', 'Macedonia (ancient kingdom)'],
    imageTitle: 'The Midnight Earthquake Freeing Paul and Silas (Philippians 4:4; Acts 16:25–26)',
    imageAttribution: 'As violent tremors crack the dungeon walls, chains snap open and heavy doors burst wide, Paul and Silas leap joyfully from shattered stocks into blazing light before the trembling jailer.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'St. Paul the Apostle (joined by Timothy, 1:1)',
    dateWritten: 'c. AD 61–62 (written from Roman imprisonment to Paul’s most cherished congregation)',
    quotation: {
      text: 'Rejoice in the Lord always. I shall say it again: rejoice!… I have the strength for everything through him who empowers me.',
      reference: 'Philippians 4:4, 13'
    },
    summary:
      'Though written chained to a Roman imperial guard awaiting possible execution, Philippians overflows with radiant joy—using “joy” or “rejoice” sixteen times in four short chapters! Written to thank the generous Christians of Philippi (the very first church Paul planted in Europe, Acts 16), the letter transforms suffering into evangelization (“My chains have advanced the Gospel,” 1:12). Chapter 2 preserves the sublime early Christian Christological hymn of Kenosis (Christ’s humble self-emptying unto death on a cross and cosmic exaltation). Chapter 3 counts every earthly achievement as sheer loss beside knowing Christ, and Chapter 4 invites us to trade anxiety for prayerful peace and dwell on all that is true, noble, and lovely.',
    mainMessage:
      'Unshakable Christian joy never depends on comfortable circumstances—it flows from knowing Christ Jesus, imitating His humble self-emptying love, and entrusting every worry to God in prayer.',
    pointsToJesus:
      'Philippians 2:6–11 is one of the highest peaks of Christology in all Scripture: though “in the form of God,” Jesus did not cling to divine privilege, emptied Himself (kenosis) taking the form of a slave, obeyed unto death on a cross, and was exalted so that “at the name of Jesus every knee should bend” and every tongue confess “Jesus Christ is Lord!”',
    usedInNewTestament:
      'Demonstrates that worship of Jesus as equal with God (using Isaiah 45:23’s exclusive worship of YHWH!) was already sung in Christian hymns within twenty years of the Resurrection. Its address to “overseers (bishops) and deacons” (1:1) confirms the early hierarchical structure of local Catholic churches.',
    mainCharacters: [
      'St. Paul — Joyful prisoner yearning either to depart and be with Christ or remain to serve',
      'Epaphroditus — Courageous Philippian envoy who nearly died bringing charity to Paul',
      'Timothy — Selfless young co-worker genuinely caring for the flock',
      'Euodia & Syntyche — Dedicated women evangelists gently urged by Paul to reconcile (4:2)'
    ],
    majorChapters: [
      'Ch. 1: “For to me life is Christ, and death is gain”; chains advancing the Gospel',
      'Ch. 2: The Kenosis Hymn of Christ’s humility and cosmic Lordship (2:6–11); “Work out your salvation”',
      'Ch. 3: Counting all things rubbish to gain Christ and straining toward the heavenly prize',
      'Ch. 4: Gaudete Sunday joy (“Rejoice in the Lord always!”), peace beyond understanding, and 4:13'
    ],
    difficultPassages:
      'How does Philippians 2:12–13 (“Work out your salvation with fear and trembling; for God is the one who works in you”) fit with salvation by grace? It gives the exact Catholic synthesis of Grace and Free Will! Salvation is NOT a passive magic spell where human cooperation vanishes, nor is it self-made pride: God’s grace initiates and empowers every good desire, while we must freely, reverently cooperate with His grace all our lives (CCC 2002).',
    catholicBeliefsAndDogmas:
      'Cooperation of Grace & Free Will in Sanctification (“Work out your salvation… for God works in you,” Phil 2:12–13; CCC 2001–2002); Full Divinity and Incarnation of Christ (Phil 2:6–11—proclaimed every Palm Sunday); Hierarchical Church Structure naming Bishops (episkopoi) and Deacons (diakonoi) in the very first verse (Phil 1:1); and Gaudete Sunday Liturgy (Third Sunday of Advent takes its very name from Philippians 4:4, Gaudete in Domino semper!).',
    inspirationalLines: [
      '“I have the strength for everything through him who empowers me.” (Phil 4:13)',
      '“Have no anxiety at all, but in everything, by prayer and petition, with thanksgiving, make your requests known to God.” (Phil 4:6)',
      '“Whatever is true, whatever is honorable, whatever is just, whatever is pure, whatever is lovely… think about these things.” (Phil 4:8)'
    ],
    timelinePeriod: 12,
    timelineEra: 'Apostolic Church & Epistles',
    timelineDate: 'c. AD 61–62',
    timelineEvent: 'Hymn of Christ’s Self-Emptying Humility & Unconquerable Joy in Chains',
    timelineTransition: 'Affirming Christ’s absolute cosmic supremacy over every angelic power → Colossians'
  },
  {
    order: 58,
    slug: 'colossians',
    name: 'Colossians',
    latinName: 'Epistula ad Colossenses',
    abbreviation: 'Col',
    testament: 'New Testament',
    section: 'Pauline Epistles',
    isDeuterocanonical: false,
    chaptersCount: 4,
    imageSlug: '58-colossians',
    imageWikiTitle: 'Christ Pantocrator (Sinai)',
    imageFallbackTitles: ['Colossae', 'Christ Pantocrator'],
    imageTitle: 'Paul Entrusting the Letter to Tychicus and Onesimus (Colossians 4:7–9; 1:15–18)',
    imageAttribution: 'In shadowed lamplight, the aged Apostle Paul hands a wax-sealed scroll to Tychicus as faithful Onesimus stands beside him—a quiet witness to reconciliation and Christ’s supremacy over all creation.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'St. Paul the Apostle (with Timothy, 1:1)',
    dateWritten: 'c. AD 60–62 (Prison Epistle written from Rome alongside Ephesians and Philemon)',
    quotation: {
      text: 'He is the image of the invisible God, the firstborn of all creation. For in him were created all things in heaven and on earth… In him dwells the whole fullness of the deity bodily.',
      reference: 'Colossians 1:15–16; 2:9'
    },
    summary:
      'Though Paul had never visited Colossae (evangelized by his disciple Epaphras), a subtle heresy threatened the young church—blending Jewish food/festival rules, severe man-made asceticism, and superstitious veneration of cosmic elemental spirits as if Christ were merely one mediator among many. Paul answers with a thunderbolt of cosmic Christology: Chapter 1 proclaims Christ as Creator, Sustainer, and Head of the Church in whom all fullness dwells; Chapter 2 declares that in Baptism we are spiritually circumcised and risen with Christ, who nailed our debt to the Cross and triumphed over every demonic power; Chapters 3–4 summon believers to set their hearts on things above, clothe themselves in compassion and forgiveness, and sanctify family and daily work.',
    mainMessage:
      'Christ is utterly sufficient and supreme over every universe, angel, and philosophy: seek nothing apart from Him, for in Him dwells the entire fullness of God bodily.',
    pointsToJesus:
      'Colossians 1:15–20 unveils the Cosmic Christ: “image (eikon) of the invisible God,” Creator through whom and for whom every galaxy exists, who holds the cosmos together every instant, and makes peace through the blood of His Cross.',
    usedInNewTestament:
      'Colossians 1:15–20 is chanted every week in the Catholic Liturgy of the Hours (Evening Prayer); its Baptismal theology (2:11–12) illuminates Romans 6 and shows Baptism directly replacing Old Testament circumcision as entry into the New Covenant.',
    mainCharacters: [
      'St. Paul — Prisoner rejoicing to unite his sufferings to Christ’s for the Church (1:24)',
      'Epaphras — Zealous founder of Colossae praying constantly for his flock',
      'St. Luke (“the beloved physician,” 4:14), Mark, Tychicus & Onesimus — Paul’s faithful team in Rome'
    ],
    majorChapters: [
      'Ch. 1: Cosmic Hymn of Christ Pantocrator (1:15–20) and Redemptive Suffering (1:24)',
      'Ch. 2: Fullness of Deity bodily (2:9); Baptism as Christian Circumcision (2:11–12); triumph of the Cross',
      'Ch. 3: “Seek what is above”; putting on compassion, humility, forgiveness, and peace of Christ',
      'Ch. 4: Persevering in prayer, speaking with grace seasoned with salt, and personal greetings'
    ],
    difficultPassages:
      'Wait—what does Paul mean in Colossians 1:24 (“In my flesh I am filling up what is lacking in the afflictions of Christ on behalf of his body, the church”)? Surely nothing was lacking in the infinite value of Christ’s Cross! St. Thomas Aquinas and St. John Paul II (Salvifici Doloris) give the beloved Catholic answer: nothing is lacking in Christ’s objective merit, yet Christ mysteriously wills to apply His redemption through the loving, united suffering of His Mystical Body—inviting every Christian to “offer up” our sufferings in union with His Cross for the salvation of souls! Likewise, “firstborn of all creation” (1:15) means supreme Heir and Sovereign (like Ps 89:28), NOT “first creature”—proven by the very next verse: “in him were created ALL things.”',
    catholicBeliefsAndDogmas:
      'Redemptive Suffering (“Offering It Up”)—joining our trials to Christ’s Passion for the Church (Col 1:24; CCC 618, 1505); Infant Baptism supported by Baptism as “the circumcision of Christ” entering the covenant (Col 2:11–12; CCC 1252); Full Divinity of Christ (“fullness of deity bodily,” Col 2:9); and Sunday Replacing the Jewish Sabbath as a “shadow of things to come” (Col 2:16–17; CCC 2175).',
    inspirationalLines: [
      '“Think of what is above, not of what is on earth.” (Col 3:2)',
      '“And over all these put on love, that is, the bond of perfection.” (Col 3:14)',
      '“Whatever you do, in word or in deed, do everything in the name of the Lord Jesus.” (Col 3:17)'
    ],
    timelinePeriod: 12,
    timelineEra: 'Apostolic Church & Epistles',
    timelineDate: 'c. AD 60–62',
    timelineEvent: 'Cosmic Supremacy of Christ & Mystery of Redemptive Suffering',
    timelineTransition: 'Traveling back in time to Paul’s very earliest surviving New Testament letter → 1 Thessalonians'
  },
  {
    order: 59,
    slug: '1-thessalonians',
    name: '1 Thessalonians',
    latinName: 'Epistula I ad Thessalonicenses',
    abbreviation: '1 Thess',
    testament: 'New Testament',
    section: 'Pauline Epistles',
    isDeuterocanonical: false,
    chaptersCount: 5,
    imageSlug: '59-1-thessalonians',
    imageWikiTitle: 'Arch of Galerius and Rotunda',
    imageFallbackTitles: ['Thessaloniki', 'Via Egnatia'],
    imageTitle: 'Watching in Hope as Sons of the Light (1 Thessalonians 5:1–8; 4:13–17)',
    imageAttribution: 'Beneath a vaulted stone portico as sunrise breaks across the dark hills, Paul comforts grieving believers beside a glowing clay lamp, calling them to wait in hope for the coming day of the Lord.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'St. Paul the Apostle (joined by Silvanus/Silas and Timothy, 1:1)',
    dateWritten: 'c. AD 50–51 (written from Corinth — the oldest complete document of the New Testament!)',
    quotation: {
      text: 'Rejoice always. Pray without ceasing. In all circumstances give thanks, for this is the will of God for you in Christ Jesus.',
      reference: '1 Thessalonians 5:16–18'
    },
    summary:
      'Written less than twenty years after Christ’s Resurrection, 1 Thessalonians is our earliest surviving window into living Apostolic Christianity. Driven out of Thessalonica by mob violence after only a few weeks (Acts 17), Paul had feared his young converts would crumble under persecution. Overjoyed when Timothy reports their vibrant faith and love, Paul writes with deep maternal and paternal affection (Ch. 1–3), calls them to sexual purity and quiet, honorable work (Ch. 4:1–12), comforts grieving believers who worried their deceased loved ones would miss Christ’s return (4:13–18), and exhorts them to live as “children of light”—praying without ceasing and ready for the Day of the Lord (Ch. 5).',
    mainMessage:
      'This is God’s clear will for every believer: live in holiness, chastity, unceasing prayer, and steadfast hope—because Christ is coming again to reunite the living and the dead forever.',
    pointsToJesus:
      'Jesus is the risen Son who “delivers us from the coming wrath” (1:10), whose Death and Resurrection guarantee that believers who “have fallen asleep” will rise with Him to live with the Lord forever (4:14–17).',
    usedInNewTestament:
      'Proves that core Catholic truths—the Trinity, Resurrection, Second Coming (Parousia), Christian chastity, and Sacred Word received as God’s Word (2:13)—were fully proclaimed from the very dawn of the Church, long before the Gospels were written.',
    mainCharacters: [
      'St. Paul — Tender pastor comparing himself both to a nursing mother (2:7) and an encouraging father (2:11)',
      'Timothy & Silvanus (Silas) — Loyal companions strengthening the Macedonian churches',
      'The Thessalonian Converts — Model congregation shining across Macedonia and Achaia despite persecution'
    ],
    majorChapters: [
      'Ch. 1–2: Model faith of Thessalonica; receiving Apostolic preaching “not as human word, but as the word of God” (2:13)',
      'Ch. 4:1–12: “This is the will of God, your holiness” — call to chastity and brotherly love',
      'Ch. 4:13–18: Comfort for the bereaved — the dead in Christ shall rise first at His Second Coming',
      'Ch. 5: Living alert as children of light; “Rejoice always, pray without ceasing, give thanks”'
    ],
    difficultPassages:
      'Does 1 Thessalonians 4:17 (“caught up in the clouds to meet the Lord in the air”) teach a modern “Secret Rapture” seven years before the Tribulation? Not at all! That 19th-century theory misreads the Greek word apantesis (“to meet”): in antiquity, when an Emperor approached a city, loyal citizens rushed outside the gates to meet him and immediately escort him back into the city! Paul describes the single, public, trumpet-heralded Second Coming of Christ (just as the Catholic Church has taught for 2,000 years; CCC 673–677).',
    catholicBeliefsAndDogmas:
      'Oral Sacred Tradition as the Word of God—“when you received the word of God from hearing us, you received not a human word but, as it truly is, the word of God” (1 Thess 2:13; CCC 81); Universal Call to Holiness & Chastity (1 Thess 4:3–8); Christian Hope in the Funeral Liturgy (1 Thess 4:13–18); and Contemplative Unceasing Prayer (1 Thess 5:17; CCC 2742).',
    inspirationalLines: [
      '“Rejoice always. Pray without ceasing. In all circumstances give thanks.” (1 Thess 5:16–18)',
      '“This is the will of God, your holiness.” (1 Thess 4:3)',
      '“The one who calls you is faithful, and he will also accomplish it.” (1 Thess 5:24)'
    ],
    timelinePeriod: 12,
    timelineEra: 'Apostolic Church & Epistles',
    timelineDate: 'c. AD 50–51',
    timelineEvent: 'Oldest New Testament Letter: Holiness, Unceasing Prayer & Second Coming',
    timelineTransition: 'Months later, Paul steadies Thessalonica against end-times panic and upholds Tradition → 2 Thessalonians'
  },
  {
    order: 60,
    slug: '2-thessalonians',
    name: '2 Thessalonians',
    latinName: 'Epistula II ad Thessalonicenses',
    abbreviation: '2 Thess',
    testament: 'New Testament',
    section: 'Pauline Epistles',
    isDeuterocanonical: false,
    chaptersCount: 3,
    imageSlug: '60-2-thessalonians',
    imageWikiTitle: 'White Tower of Thessaloniki',
    imageFallbackTitles: ['Thessaloniki', 'Byzantine walls of Thessaloniki'],
    imageTitle: 'Laboring Night and Day as a Model of Steadfast Faith (2 Thessalonians 3:7–12; 2:15)',
    imageAttribution: 'Wearing a leather apron beside rolled scrolls and flatbread in warm lamplight, Paul stitches coarse goat-hair tent cloth with a bone needle while two young apprentices watch and learn.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'St. Paul the Apostle (with Silvanus and Timothy, 1:1)',
    dateWritten: 'c. AD 51–52 (written from Corinth shortly after 1 Thessalonians)',
    quotation: {
      text: 'Therefore, brothers, stand firm and hold fast to the traditions that you were taught, either by an oral statement or by a letter of ours.',
      reference: '2 Thessalonians 2:15'
    },
    summary:
      'In three crisp, stabilizing chapters, St. Paul calms an outbreak of end-times hysteria in Thessalonica. Rumors—and even a forged letter falsely claiming Paul’s name (2:2)—had convinced some believers that the Day of the Lord had already dawned, prompting them to quit their jobs and meddle idly in others’ affairs. Paul encourages them under persecution (Ch. 1), clarifies that before Christ returns in glory there must first occur a great apostasy and the revelation of the “lawless one” (Antichrist, Ch. 2), commands them to hold fast to BOTH oral and written Apostolic Tradition (2:15), and lays down the bracing work ethic of Ch. 3: “If anyone was unwilling to work, neither should that one eat” (3:10).',
    mainMessage:
      'Never let end-times speculation or fear derail steady Christian faithfulness: stand firm on Apostolic Tradition, pray faithfully, and honor God through honest daily labor.',
    pointsToJesus:
      'At His glorious return, the Lord Jesus will be marveled at in all His saints (1:10) and effortlessly destroy the ultimate Antichrist “with the breath of his mouth” and “the manifestation of his coming” (2:8).',
    usedInNewTestament:
      'Pairs with Jesus’ Olivet Discourse (Mt 24), 1 John’s teaching on the Antichrist, and Revelation 13 to form the Church’s balanced, sober eschatology—neither panicking nor growing spiritually drowsy.',
    mainCharacters: [
      'St. Paul — Grounded, practical shepherd modeling honest tent-making labor (3:8)',
      'The “Lawless One” (Man of Lawlessness) — Eschatological figure of supreme anti-Christian deception',
      'The Idle Busybody Faction — Gently but firmly summoned back to quiet, productive service'
    ],
    majorChapters: [
      'Ch. 1: Steadfastness amid persecution and God’s just vindication at Christ’s revelation',
      'Ch. 2: Signs before the Parousia (Apostasy & Lawless One) and “Hold fast to the traditions” (2:15)',
      'Ch. 3: Prayer for the Gospel’s rapid spread and the dignity of honest daily work (3:6–13)'
    ],
    difficultPassages:
      'Who is the mysterious “restrainer” holding back the Lawless One (2 Thess 2:6–7)? Church Fathers like Tertullian, St. John Chrysostom, and St. Augustine offered thoughtful possibilities—civil legal order (historically the Roman Empire), the preaching of the Gospel, or St. Michael the Archangel—while prudently avoiding date-setting. The Catechism (CCC 675–677) distills its vital warning: before Christ’s Second Coming, the Church must pass through a final Passover trial of supreme religious deception.',
    catholicBeliefsAndDogmas:
      'Sacred Tradition & Sacred Scripture Together—2 Thessalonians 2:15 (“Hold fast to the traditions… either by an oral statement or by a letter of ours”) is the single clearest New Testament refutation of Sola Scriptura, proving God’s Word is handed on in BOTH oral Tradition and written Scripture (CCC 81–82; Dei Verbum 9); Catholic Teaching on the Final Trial and Antichrist (CCC 675); and Catholic Social Teaching on the Dignity of Human Work (2 Thess 3:10; CCC 2427).',
    inspirationalLines: [
      '“Hold fast to the traditions that you were taught, either by an oral statement or by a letter of ours.” (2 Thess 2:15)',
      '“The Lord is faithful; he will strengthen you and guard you from the evil one.” (2 Thess 3:3)',
      '“May the Lord of peace himself give you peace at all times and in every way.” (2 Thess 3:16)'
    ],
    timelinePeriod: 12,
    timelineEra: 'Apostolic Church & Epistles',
    timelineDate: 'c. AD 51–52',
    timelineEvent: 'Call to Hold Fast to Oral & Written Tradition and Honest Daily Labor',
    timelineTransition: 'Paul now mentors his spiritual sons governing local churches as Bishops → 1 Timothy'
  },
  {
    order: 61,
    slug: '1-timothy',
    name: '1 Timothy',
    latinName: 'Epistula I ad Timotheum',
    abbreviation: '1 Tim',
    testament: 'New Testament',
    section: 'Pauline Epistles',
    isDeuterocanonical: false,
    chaptersCount: 6,
    imageSlug: '61-1-timothy',
    imageWikiTitle: 'Basilica of St. John',
    imageFallbackTitles: ['Ephesus', 'Saint Timothy'],
    imageTitle: 'The Laying On of Hands on Young Timothy (1 Timothy 4:12–14; 3:1–7)',
    imageAttribution: 'Inside a quiet Ephesian house-church bathed in diagonal window light, aged Paul and three elders lay solemn hands on kneeling young Timothy’s bowed head in prayerful commissioning.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'St. Paul the Apostle (First of the three “Pastoral Epistles”)',
    dateWritten: 'c. AD 63–65 (between Paul’s first and second Roman imprisonments)',
    quotation: {
      text: 'I am writing you… so that you should know how to behave in the household of God, which is the church of the living God, the pillar and foundation of truth.',
      reference: '1 Timothy 3:14–15'
    },
    summary:
      '1 Timothy is St. Paul’s essential handbook for bishops and parish leadership, written to his beloved spiritual son Timothy—whom Paul installed as bishop over the strategic Church of Ephesus. Paul urges Timothy to guard sound apostolic doctrine against speculative myths (Ch. 1), command liturgical prayer for all people including emperors because “God wills everyone to be saved” (Ch. 2), outline strict moral qualifications for ordained Bishops (episkopoi) and Deacons (diakonoi, Ch. 3), honor his sacramental ordination received through laying on of hands (4:14), care lovingly for widows and worthy elders/priests (Ch. 5), and flee greed (“the love of money is the root of all evils”) while fighting the good fight of faith (Ch. 6).',
    mainMessage:
      'The Church of the living God is “the pillar and foundation of truth”: its bishops and ministers must guard the Deposit of Faith with integrity, sound liturgy, and unblemished charity.',
    pointsToJesus:
      'Jesus Christ is the sole, supreme Mediator between God and humanity who gave Himself as a ransom for all (2:5–6)—“manifested in the flesh, vindicated in the spirit, seen by angels, proclaimed to the Gentiles, believed in throughout the world, taken up in glory” (3:16).',
    usedInNewTestament:
      'Remarkably, 1 Timothy 5:18 quotes Jesus’ words from Luke 10:7 (“The laborer deserves his payment”) right alongside Deuteronomy 25:4 and calls BOTH “Scripture”—proving that New Testament Gospels were already recognized as inspired Scripture during the Apostolic era!',
    mainCharacters: [
      'St. Paul — Aging spiritual father mentoring the next generation of bishops',
      'St. Timothy — Devout young Bishop of Ephesus encouraged not to let anyone despise his youth (4:12)'
    ],
    majorChapters: [
      'Ch. 1: Guarding sound doctrine; Paul’s humble gratitude as “foremost of sinners” shown mercy',
      'Ch. 2: Universal intercessory prayer; God wills everyone to be saved; One Mediator Jesus Christ',
      'Ch. 3: Moral qualifications of Bishops and Deacons; “Church… pillar and foundation of truth” (3:15)',
      'Ch. 4: Charism of Ordination conferred through laying on of hands (4:14)',
      'Ch. 5–6: Caring for consecrated widows and presbyters; “Love of money is the root of all evils” (6:10)'
    ],
    difficultPassages:
      'Does 1 Timothy 2:5 (“There is one mediator between God and the human race, Christ Jesus”) forbid asking Mary and the saints to pray for us? Read the very four verses right above it (1 Tim 2:1–4)! Paul commands Christians to offer “supplications, prayers, petitions, and thanksgivings for everyone”—which is literally intercessory mediation! Christ alone is the unique Mediator of redemption, and in Him every member of His Body—on earth and alive in heaven—participates in subordinate intercessory prayer (CCC 970).',
    catholicBeliefsAndDogmas:
      'Authority & Infallibility of the Church—Scripture explicitly calls the Church (not private opinion) “the pillar and foundation of truth” (1 Tim 3:15; CCC 85–88); Sacrament of Holy Orders conferring objective grace through the laying on of hands (1 Tim 4:14, 5:22; CCC 1538); Threefold Ordained Hierarchy of Bishops (3:1), Presbyters/Priests (5:17), and Deacons (3:8); Universal Salvific Will of God (1 Tim 2:4); and Consecrated Vows of Widows (1 Tim 5:9–12).',
    inspirationalLines: [
      '“Compete well for the faith. Lay hold of eternal life, to which you were called.” (1 Tim 6:12)',
      '“Let no one have contempt for your youth, but set an example for those who believe, in speech, conduct, love, faith, and purity.” (1 Tim 4:12)',
      '“Christ Jesus came into the world to save sinners. Of these I am the foremost.” (1 Tim 1:15)'
    ],
    timelinePeriod: 12,
    timelineEra: 'Apostolic Church & Epistles',
    timelineDate: 'c. AD 63–65',
    timelineEvent: 'The Church as Pillar of Truth, Bishops & Deacons, and Apostolic Ordination',
    timelineTransition: 'Chained in a cold Roman dungeon awaiting martyrdom, Paul writes his final farewell → 2 Timothy'
  },
  {
    order: 62,
    slug: '2-timothy',
    name: '2 Timothy',
    latinName: 'Epistula II ad Timotheum',
    abbreviation: '2 Tim',
    testament: 'New Testament',
    section: 'Pauline Epistles',
    isDeuterocanonical: false,
    chaptersCount: 4,
    imageSlug: '62-2-timothy',
    imageWikiTitle: 'Mamertine Prison',
    imageFallbackTitles: ['Basilica of Saint Paul Outside the Walls', 'Paul the Apostle'],
    imageTitle: 'Paul’s Final Letter from the Dungeon: “I Have Fought the Good Fight” (2 Timothy 4:6–8, 13)',
    imageAttribution: 'Chained in a dark Roman dungeon beneath a single high beam of light, aged Paul writes his farewell beside his cloak and codices as faithful Luke holds a clay oil lamp.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'St. Paul the Apostle (Paul’s final surviving letter, his spiritual last will and testament)',
    dateWritten: 'c. AD 66–67 (written from a Roman dungeon shortly before Paul’s beheading under Emperor Nero)',
    quotation: {
      text: 'I have competed well; I have finished the race; I have kept the faith. From now on the crown of righteousness awaits me.',
      reference: '2 Timothy 4:7–8'
    },
    summary:
      '2 Timothy is one of the most deeply moving documents in human history: the farewell testament of St. Paul shivering in a Roman dungeon, abandoned by fair-weather friends, asking Timothy to hurry before winter with his cloak and parchments (4:13). Knowing his martyrdom is imminent, Paul passes the Apostolic torch across four generations (2:2): stir into flame the sacramental grace of ordination (1:6), guard the “rich deposit” of faith (1:14), endure hardship like a good soldier of Christ (2:3), cherish all God-breathed Scripture (3:16), and preach the Word faithfully “whether it is convenient or inconvenient” even when crowds itch for flattering lies (4:2–4).',
    mainMessage:
      'Pass on the unbroken Apostolic Deposit of Faith faithfully to the next generation—never ashamed of the Cross, persevering until the finish line for the crown of righteousness.',
    pointsToJesus:
      'Jesus Christ—descended from David and risen from the dead (2:8)—has “destroyed death and brought life and immortality to light through the gospel” (1:10), remains faithful even when we are weak (2:13), and stands beside Paul in court when every human ally deserts him (4:17).',
    usedInNewTestament:
      'Provides the Bible’s classic definition of Scriptural Inspiration (“All scripture is inspired by God,” 3:16) AND the classic four-generation chain of Apostolic Succession (Paul → Timothy → reliable men → others, 2:2).',
    mainCharacters: [
      'St. Paul — Triumphant soon-to-be martyr poured out like a libation for Christ',
      'St. Timothy — Tearful spiritual son summoned to courage and fidelity',
      'Lois & Eunice — Timothy’s faithful grandmother and mother who taught him Scripture from infancy',
      'Onesiphorus — Loyal friend who searched Rome for Paul’s cell and for whose departed soul Paul prays (1:16–18)',
      'St. Luke — The single companion remaining faithfully beside Paul to the end (“Luke is the only one with me,” 4:11)'
    ],
    majorChapters: [
      'Ch. 1: Stirring up the gift of Ordination (1:6); “Spirit of power, love, and self-control”; Prayer for Onesiphorus',
      'Ch. 2: Four-generation Apostolic Succession (2:2); “The word of God is not chained” (2:9)',
      'Ch. 3: Perils of the last days and divine inspiration of Sacred Scripture (3:14–17)',
      'Ch. 4: “Proclaim the word… convenient or inconvenient”; “I have finished the race, kept the faith”'
    ],
    difficultPassages:
      'Does 2 Timothy 3:16–17 (“All scripture is inspired by God and is useful… so that one who belongs to God may be competent, equipped for every good work”) prove “Scripture alone” (Sola Scriptura)? Look closely! Paul says Scripture is useful (Greek ophelimos, “profitable”), NOT “all you need by itself”—and in the exact same letter (1:13–14, 2:2) Paul explicitly commands Timothy to guard the oral Deposit of Faith handed down through Apostolic Tradition! Scripture + Tradition + Magisterium work together seamlessly.',
    catholicBeliefsAndDogmas:
      'Divine Inspiration of Sacred Scripture (2 Tim 3:16; CCC 105); Apostolic Succession across generations (2 Tim 2:2; CCC 77); Sacrament of Holy Orders conferring permanent grace (“Stir into flame the gift of God that you have through the imposition of my hands,” 2 Tim 1:6; CCC 1585); and Prayer for the Dead—St. Paul himself prays for his deceased friend Onesiphorus: “May the Lord grant him to find mercy from the Lord on that day!” (2 Tim 1:18; CCC 1032).',
    inspirationalLines: [
      '“For God did not give us a spirit of cowardice but rather of power and love and self-control.” (2 Tim 1:7)',
      '“I have competed well; I have finished the race; I have kept the faith.” (2 Tim 4:7)',
      '“If we are unfaithful he remains faithful, for he cannot deny himself.” (2 Tim 2:13)'
    ],
    timelinePeriod: 12,
    timelineEra: 'Apostolic Church & Epistles',
    timelineDate: 'c. AD 66–67',
    timelineEvent: 'Paul’s Final Testament in Rome, Apostolic Succession & Inspired Scripture',
    timelineTransition: 'Across the Mediterranean on the island of Crete, another trusted bishop organizes parishes → Titus'
  },
  {
    order: 63,
    slug: 'titus',
    name: 'Titus',
    latinName: 'Epistula ad Titum',
    abbreviation: 'Titus',
    testament: 'New Testament',
    section: 'Pauline Epistles',
    isDeuterocanonical: false,
    chaptersCount: 3,
    imageSlug: '63-titus',
    imageWikiTitle: 'Gortyn',
    imageFallbackTitles: ['Crete', 'Knossos'],
    imageTitle: 'Titus Appointing Presbyters in Crete (Titus 1:5–9; 2:11–14)',
    imageAttribution: 'Framed by dark olive branches and terracotta amphorae in a Cretan stone courtyard, Titus holds Paul’s letter and clasps the forearm of an elder being commissioned as presbyter.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'St. Paul the Apostle (Third Pastoral Epistle)',
    dateWritten: 'c. AD 63–65 (written shortly after Paul and Titus evangelized Crete)',
    quotation: {
      text: 'He saved us, not because of any righteous deeds we had done but because of his mercy, through the bath of rebirth and renewal by the Holy Spirit.',
      reference: 'Titus 3:5'
    },
    summary:
      'Compact yet packed with doctrinal gold, Titus is Paul’s commission to his battle-tested Greek disciple St. Titus—left on the rugged Mediterranean island of Crete to organize local parishes and “appoint presbyters (priests/elders) in every town” (1:5). Chapter 1 details the high moral integrity required of ordained bishops and presbyters who must defend sound doctrine against profiteering deceivers. Chapter 2 sketches a radiant vision of daily Christian holiness across every age—older men, older women mentoring younger wives and mothers, young men—all awaiting “the glorious appearance of our great God and savior Jesus Christ” (2:13). Chapter 3 delivers one of the clearest baptismal salvation confessions in all of Scripture (3:4–7).',
    mainMessage:
      'Sound doctrine and beautiful daily charity are inseparable: God’s saving grace—poured out in the bath of Baptism—trains believers of every age to be eager to do what is good.',
    pointsToJesus:
      'Titus 2:13 contains one of the most explicit affirmations of Christ’s full Divinity in the Greek New Testament: awaiting “our great God and savior Jesus Christ” (tou megalou Theou kai soteros hemon Iesou Christou)—who “gave himself for us to deliver us from all lawlessness and to cleanse for himself a people as his own” (2:14).',
    usedInNewTestament:
      'Directly complements 1–2 Timothy in establishing the permanent ordained governance of the universal Church, and Titus 2:11–14 and 3:4–7 are proclaimed globally at Christmas Midnight Mass and Dawn Mass!',
    mainCharacters: [
      'St. Paul — Apostolic architect organizing diocesan structures across the Mediterranean',
      'St. Titus — Trusted Gentile bishop of Crete, veteran peacemaker of Corinth and Jerusalem'
    ],
    majorChapters: [
      'Ch. 1: Appointing presbyters/bishops in every town and silencing divisive profiteers',
      'Ch. 2: Holiness across every generation; “Our great God and savior Jesus Christ” (2:13)',
      'Ch. 3: Saved by mercy “through the bath of rebirth and renewal by the Holy Spirit” (3:5)'
    ],
    difficultPassages:
      'Why does Paul quote a Cretan poet calling Cretans “always liars, vicious beasts, lazy gluttons” (1:12)? Paul is quoting Crete’s own famous 6th-century BC philosopher Epimenides ironically—not as ethnic bigotry, but to remind Titus of the rough pagan moral culture his Cretan converts came out of so he will shepherd them with steady clarity and firm pastoral care.',
    catholicBeliefsAndDogmas:
      'Baptismal Regeneration—Titus 3:5 explicitly teaches God “saved us… through the bath (washing) of rebirth and renewal by the Holy Spirit,” proving Baptism is a real regenerating sacrament, never a mere empty symbol (CCC 1215, 1257); Explicit Divinity of Jesus Christ (“our great God and savior,” Titus 2:13); Ordained Apostolic Appointment of Presbyters/Bishops (Titus 1:5–9); and Christmas Liturgy (Titus 2:11–14, 3:4–7).',
    inspirationalLines: [
      '“The grace of God has appeared, saving all and training us to reject godless ways… and to live temperately, justly, and devoutly.” (Titus 2:11–12)',
      '“He saved us… because of his mercy, through the bath of rebirth and renewal by the Holy Spirit.” (Titus 3:5)',
      '“To the clean all things are clean.” (Titus 1:15)'
    ],
    timelinePeriod: 12,
    timelineEra: 'Apostolic Church & Epistles',
    timelineDate: 'c. AD 63–65',
    timelineEvent: 'Ordaining Presbyters in Crete & the Bath of Baptismal Rebirth',
    timelineTransition: 'A single tender postcard from chains quietly dismantles ancient slavery from within → Philemon'
  },
  {
    order: 64,
    slug: 'philemon',
    name: 'Philemon',
    latinName: 'Epistula ad Philemonem',
    abbreviation: 'Phlm',
    testament: 'New Testament',
    section: 'Pauline Epistles',
    isDeuterocanonical: false,
    chaptersCount: 1,
    imageSlug: '64-philemon',
    imageWikiTitle: 'Hierapolis',
    imageFallbackTitles: ['Laodicea on the Lycus', 'Colossae'],
    imageTitle: 'Philemon Welcoming Onesimus as a Beloved Brother (Philemon 1:15–17)',
    imageAttribution: 'Stepping forward from Paul’s scroll in diagonal afternoon sunlight, dignified Philemon bows in mercy to embrace kneeling Onesimus as a brother in Christ while household witnesses look on.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'St. Paul the Apostle (written in his own hand, v. 19)',
    dateWritten: 'c. AD 60–62 (sent from Roman imprisonment alongside Colossians)',
    quotation: {
      text: 'Perhaps this is why he was away from you for a while, that you might have him back forever, no longer as a slave but more than a slave, a brother, beloved especially to me, but even more so to you.',
      reference: 'Philemon 1:15–16'
    },
    summary:
      'At just twenty-five verses, Philemon is Paul’s shortest and most winsome personal letter—and a social revolution in miniature. Onesimus, a runaway slave belonging to wealthy Colossian Christian Philemon, had fled to Rome, met imprisoned Paul, been baptized (“my child, whose father I have become in my imprisonment,” v. 10), and become dear as Paul’s “own heart.” Under Roman law a fugitive slave faced crucifixion or branding. Sending Onesimus back to Colossae, Paul refuses to pull apostolic rank; instead he appeals gently in love: welcome Onesimus back “no longer as a slave, but as a beloved brother”—and if he owes you anything, “charge it to my account!” Early Church tradition (St. Ignatius of Antioch, AD 107) celebrates a Bishop Onesimus of Ephesus—the very former slave freed and ordained!',
    mainMessage:
      'The Gospel transforms human relationships from the inside out: in Christ’s family, every social wall dissolves into genuine brotherhood, mercy, and sacrificial forgiveness.',
    pointsToJesus:
      'Paul’s loving offer to Philemon—“If he has wronged you in any way, or owes you anything, charge that to my account. I, Paul, write this in my own hand: I will pay” (vv. 18–19)—is an exquisite living icon of Jesus Christ taking humanity’s infinite debt upon Himself on the Cross so that enslaved sinners are welcomed home as beloved brothers and sisters.',
    usedInNewTestament:
      'Travels hand-in-hand with Colossians (where Onesimus is proudly introduced as “a trustworthy and beloved brother,” Col 4:9), proving how Paul’s grand theology of “neither slave nor free” (Gal 3:28) worked out in real flesh-and-blood pastoral courage.',
    mainCharacters: [
      'St. Paul — Aging “ambassador in chains” pleading with diplomatic wit and fatherly love',
      'Philemon — Generous Colossian homeowner hosting a local church in his house',
      'St. Onesimus — Runaway slave (name means “Useful”) reborn in Baptism as Paul’s spiritual son'
    ],
    majorChapters: [
      'vv. 1–7: Warm thanksgiving for Philemon’s love and refreshment of the saints’ hearts',
      'vv. 8–16: Paul’s tender plea — receive Onesimus “no longer as a slave, but a beloved brother”',
      'vv. 17–25: “Charge it to my account” — Christlike substitution and trust Philemon will do “even more”'
    ],
    difficultPassages:
      'Why didn’t Paul launch a political decree immediately abolishing slavery across the Roman Empire? Because a tiny, persecuted underground church had zero political power over imperial law—and violent slave revolts (like Spartacus) ended in mass crucifixions. Instead, Paul planted a Gospel seed far deadlier to slavery than any riot: once a master kneels beside his slave at the same Eucharistic altar calling him “beloved brother” (v. 16), the institution of slavery is fatally undermined from within, ultimately leading Christendom to outlaw it.',
    catholicBeliefsAndDogmas:
      'Equal Human Dignity & Catholic Social Teaching—every human person redeemed by Christ possesses inviolable dignity as brother or sister, dismantling chattel slavery (Phlm 16; CCC 2414); Spiritual Fatherhood of Priests/Apostles (“my child, whose father I have become,” v. 10); Vicarious Intercession & Substitutionary Love (vv. 18–19); and Domestic House Churches (v. 2).',
    inspirationalLines: [
      '“No longer as a slave but more than a slave, a brother, beloved.” (Phlm 16)',
      '“The hearts of the holy ones have been refreshed by you.” (Phlm 7)',
      '“If he has done you any injustice or owes you anything, charge it to me.” (Phlm 18)'
    ],
    timelinePeriod: 12,
    timelineEra: 'Apostolic Church & Epistles',
    timelineDate: 'c. AD 60–62',
    timelineEvent: 'Christian Brotherhood Overcomes Slavery in Colossae',
    timelineTransition: 'A soaring homily unveils Christ our Eternal High Priest in the heavenly Sanctuary → Hebrews'
  },
  {
    order: 65,
    slug: 'hebrews',
    name: 'Hebrews',
    latinName: 'Epistula ad Hebraeos',
    abbreviation: 'Heb',
    testament: 'New Testament',
    section: 'Pauline Epistles',
    isDeuterocanonical: false,
    chaptersCount: 13,
    imageSlug: '65-hebrews',
    imageWikiTitle: 'San Vitale, Ravenna',
    imageFallbackTitles: ['Basilica of San Vitale', 'Melchizedek'],
    imageTitle: 'Christ Our Great High Priest Entering the Sanctuary (Hebrews 4:14–16; 9:11–12)',
    imageAttribution: 'Bearing faint nail scars upon his hands and clad in pure unbleached priestly linen, Jesus passes calmly through the parted crimson-gold veil beside rising incense smoke into golden heavenly light.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'Anonymous inspired first-century master theologian within St. Paul’s circle (traditionally associated with Paul, Barnabas, Apollos, or Luke)',
    dateWritten: 'c. AD 64–69 (clearly written before Jerusalem’s Temple fell in AD 70, as present-tense Temple sacrifices still continue, 10:1–2)',
    quotation: {
      text: 'Jesus Christ is the same yesterday, today, and forever… Faith is the realization of what is hoped for and evidence of things not seen.',
      reference: 'Hebrews 13:8; 11:1'
    },
    summary:
      'Hebrews is the supreme liturgical bridge uniting the Old Testament Levitical Temple with the Heavenly Liturgy of the Catholic Mass. Written to discouraged Jewish Christians tempted under persecution to drift back to the visible splendor of Jerusalem’s Temple, this soaring sermon proves Jesus is infinitely superior to everything that foreshadowed Him: superior to Angels (Ch. 1–2), superior to Moses (Ch. 3–4), superior to Aaron as eternal High Priest in the royal order of Melchizedek (Ch. 5–7), offering His own Blood once-for-all inside the true Heavenly Sanctuary (Ch. 8–10). Chapter 11 celebrates the majestic “Hall of Faith” from Abel to the Maccabean martyrs, and Chapters 12–13 lift our eyes to the Heavenly Jerusalem surrounded by “so great a cloud of witnesses.”',
    mainMessage:
      'Never turn back from Christ: every shadow of the Old Covenant finds eternal, heavenly fulfillment in Jesus, our compassionate High Priest who continually intercedes for us before the Father.',
    pointsToJesus:
      'Jesus is the “refulgence of God’s glory and exact imprint of his being” (1:3), a compassionate High Priest tested in every way like us yet without sin (4:15), eternal Priest-King like Melchizedek (7:17), and “the leader and perfecter of faith” (12:2).',
    usedInNewTestament:
      'Quotes the Old Testament (especially Psalms, Jeremiah 31, Leviticus 16, and Genesis 14) more densely than almost any other book—demonstrating the Catholic allegorical/typological reading of the entire Old Testament as a living shadow pointing to Christ.',
    mainCharacters: [
      'Jesus Christ — Eternal High Priest and spotless Victim entering Heaven’s Holy of Holies',
      'Melchizedek — Mysterious Priest-King of Salem prefiguring Christ’s eternal Eucharistic priesthood',
      'The Great Cloud of Witnesses (Ch. 11) — Abel, Noah, Abraham, Sarah, Moses, Rahab, Gideon, David, and Maccabean martyrs'
    ],
    majorChapters: [
      'Ch. 1 & 4: Supreme Divinity of the Son; Living Word sharper than a two-edged sword; Compassionate High Priest',
      'Ch. 7–9: Eternal Priesthood of Melchizedek and Christ entering the Heavenly Sanctuary',
      'Ch. 11: The Hall of Faith (“Faith is the realization of what is hoped for,” including 2 Maccabees 7 in 11:35!)',
      'Ch. 12: “So great a cloud of witnesses” and approaching Heavenly Mount Zion with angels and saints',
      'Ch. 13: “We have an altar” (13:10), “Jesus Christ is the same yesterday, today, and forever,” obeying Church leaders (13:17)'
    ],
    difficultPassages:
      'Does Hebrews 10:10–12 (Christ offered “one sacrifice for sins… once for all”) contradict the Catholic Mass as a sacrifice? Not in the slightest! Catholic dogma (Council of Trent; CCC 1367) vigorously affirms Christ died ONCE and is NEVER re-sacrificed or killed again! Read Hebrews 7:24–25 and 8:3: Jesus lives forever as an active eternal High Priest continually presenting that ONE Calvary offering before the Father in heaven—and in the Mass (note Heb 13:10, “We have an altar!”), earth joins that single eternal heavenly offering!',
    catholicBeliefsAndDogmas:
      'The Sacrifice of the Mass & Eternal Priesthood of Christ—Christ is Priest forever in Melchizedek’s order of bread and wine (Heb 5–8) and “we have an altar” (Heb 13:10; CCC 1362–1372); Communion of Saints—“so great a cloud of witnesses” and “spirits of the just made perfect” surrounding us in worship (Heb 12:1, 22–24; CCC 957); Sacramental Mediation & Obedience to Bishops (“Obey your leaders and defer to them, for they keep watch over you,” Heb 13:17); and Hospitality to strangers (“entertained angels unawares,” Heb 13:2).',
    inspirationalLines: [
      '“Jesus Christ is the same yesterday, today, and forever.” (Heb 13:8)',
      '“Since we are surrounded by so great a cloud of witnesses, let us persevere in running the race… keeping our eyes fixed on Jesus.” (Heb 12:1–2)',
      '“Let us confidently approach the throne of grace to receive mercy and to find grace for timely help.” (Heb 4:16)'
    ],
    timelinePeriod: 12,
    timelineEra: 'Apostolic Church & Epistles',
    timelineDate: 'c. AD 64–69',
    timelineEvent: 'Christ Our Eternal High Priest of Melchizedek & the Heavenly Liturgy',
    timelineTransition: 'We now enter the seven Universal (“Catholic”) Epistles, beginning with Jerusalem’s first Bishop → James'
  },
  {
    order: 66,
    slug: 'james',
    name: 'James',
    latinName: 'Epistula Iacobi',
    abbreviation: 'Jas',
    testament: 'New Testament',
    section: 'Catholic Epistles',
    isDeuterocanonical: false,
    chaptersCount: 5,
    imageSlug: '66-james',
    imageWikiTitle: 'Cathedral of St. James, Jerusalem',
    imageFallbackTitles: ['James, brother of Jesus', 'Epistle of James'],
    imageTitle: 'Faith Without Works Is Dead: Caring for the Widow and Orphan (James 2:14–17; 1:27)',
    imageAttribution: 'In a shadowed Jerusalem stone doorway pierced by morning sunlight, a husband wraps a warm cloak around a shivering orphan while his wife gives bread and warm broth to a weary widow.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'St. James “the Just,” kinsman of the Lord and first Bishop of Jerusalem (martyred AD 62)',
    dateWritten: 'c. AD 48–62 (one of the earliest New Testament letters, addressed to “the twelve tribes in the dispersion”)',
    quotation: {
      text: 'See how a person is justified by works and not by faith alone… For just as a body without a spirit is dead, so also faith without works is dead.',
      reference: 'James 2:24, 26'
    },
    summary:
      'Often called “the Proverbs of the New Testament,” James reads like a direct, razor-sharp echo of Jesus’ Sermon on the Mount. Writing to Jewish-Christian believers scattered across the empire, Jerusalem’s first bishop insists that authentic faith can never stay merely theoretical—it must reshape our hands, wallets, and tongues! Across five vivid chapters he teaches how to find joy in trials (Ch. 1), care for orphans and widows without favoring the rich in worship (Ch. 2), prove living faith through concrete works of mercy (2:14–26), tame the wildfire of the tongue (Ch. 3), resist worldly envy with humble prayer (Ch. 4), and call the priests of the Church to anoint the sick and confess sins (Ch. 5).',
    mainMessage:
      'Real Christian faith is never lazy lip-service: “Be doers of the word and not hearers only,” proving living faith through mercy to the poor, disciplined speech, and sacramental prayer.',
    pointsToJesus:
      'James calls Jesus “our glorious Lord Jesus Christ” (2:1), echoes more direct teachings of Jesus’ Sermon on the Mount than any other epistle (peace, oaths, mercy, judging, poverty), and looks forward to “the coming of the Lord” standing right at the doors (5:7–9).',
    usedInNewTestament:
      'First of the seven Catholic (“Universal”) Epistles; balances and protects St. Paul’s teaching on grace against distorted “cheap grace” by explicitly ruling out dead “faith alone” (2:24), and richly incorporates Sirach and Wisdom.',
    mainCharacters: [
      'St. James the Just — Revered first Bishop of Jerusalem and spokesman at the Council of Jerusalem (Acts 15)',
      'Abraham, Rahab, Job & Elijah — Old Testament models of active faith, endurance, and fervent prayer'
    ],
    majorChapters: [
      'Ch. 1: Joy in trials, asking God for wisdom, “Be doers of the word,” and pure religion caring for widows/orphans',
      'Ch. 2: Rejecting favoritism toward the rich and “Faith without works is dead” (2:14–26)',
      'Ch. 3: Taming the tongue (rudder, spark, fountain) and heavenly wisdom vs. selfish ambition',
      'Ch. 4: “Resist the devil and he will flee”; “Draw near to God, and he will draw near to you”',
      'Ch. 5: Warning to oppressive rich; Anointing of the Sick by presbyters and Confession of sins (5:14–16)'
    ],
    difficultPassages:
      'Martin Luther famously struggled with James (calling it an “epistle of straw”) because James 2:24 is the ONLY verse in the entire Bible containing the phrase “faith alone”—and it explicitly rejects it (“not by faith alone”)! Catholic exegesis effortlessly reconciles Paul and James: Paul rejects trying to earn initial justification by Mosaic Law works (Rom 3:28), while James rejects dead intellectual belief devoid of love (Jas 2:19—even demons “believe”!). Both Apostles agree 100%: we are justified by living “faith working through love” (Gal 5:6).',
    catholicBeliefsAndDogmas:
      'Sacrament of Anointing of the Sick—“Is anyone among you sick? He should summon the presbyters (priests) of the church, and they should pray over him and anoint him with oil in the name of the Lord… if he has committed any sins, he will be forgiven” (Jas 5:14–15; Council of Trent; CCC 1510); Justification by Faith AND Works of Charity (Jas 2:14–26; CCC 1993); Oral Confession of Sins (“Confess your sins to one another,” Jas 5:16); and Intercessory Prayer of the Righteous (“The fervent prayer of a righteous person is very powerful,” Jas 5:16).',
    inspirationalLines: [
      '“Draw near to God, and he will draw near to you.” (Jas 4:8)',
      '“Every worthwhile gift, every genuine benefit comes from above, descending from the Father of lights.” (Jas 1:17)',
      '“Be quick to hear, slow to speak, slow to anger.” (Jas 1:19)'
    ],
    timelinePeriod: 12,
    timelineEra: 'Apostolic Church & Epistles',
    timelineDate: 'c. AD 48–62',
    timelineEvent: 'Faith Active in Works of Mercy, Anointing of the Sick & Confession',
    timelineTransition: 'From Rome (“Babylon”), the first Pope strengthens persecuted Christians across Asia → 1 Peter'
  },
  {
    order: 67,
    slug: '1-peter',
    name: '1 Peter',
    latinName: 'Epistula I Petri',
    abbreviation: '1 Pet',
    testament: 'New Testament',
    section: 'Catholic Epistles',
    isDeuterocanonical: false,
    chaptersCount: 5,
    imageSlug: '67-1-peter',
    imageWikiTitle: 'St. Peter\'s Basilica',
    imageFallbackTitles: ['Saint Peter\'s tomb', 'Statue of Saint Peter'],
    imageTitle: 'Shepherd the Flock of God: St. Peter Writing from Rome (1 Peter 5:1–4; 1:6–9)',
    imageAttribution: 'Beneath the warm flame of a terracotta oil lamp in a Roman stone room, aged Apostle Peter rests his weathered hands upon a parchment scroll while Silvanus writes and Mark holds a second scroll.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'St. Peter the Apostle, Bishop of Rome (assisted by Silvanus/Silas, 5:12)',
    dateWritten: 'c. AD 62–64 (written from Rome—cryptically named “Babylon,” 5:13—just before Nero’s persecution)',
    quotation: {
      text: 'You are “a chosen race, a royal priesthood, a holy nation, a people of his own”… Always be ready to give an explanation to anyone who asks you for a reason for your hope, but do it with gentleness and reverence.',
      reference: '1 Peter 2:9; 3:15–16'
    },
    summary:
      'Written by the first Pope from Rome to suffering Gentile and Jewish believers across five provinces of Asia Minor, 1 Peter is often called “the Epistle of Baptismal Hope.” Addressing Christians slandered as “strangers and sojourners” in a pagan empire, Peter reminds them of their dazzling royal identity: reborn through Christ’s Resurrection into an imperishable inheritance (Ch. 1), built as “living stones” upon Christ the Cornerstone into a spiritual house and royal priesthood (Ch. 2), winning over hostile neighbors through quiet goodness, marital tenderness, and gentle apologetics (Ch. 3), rejoicing to share Christ’s fiery trials (Ch. 4), and tending the flock humbly under the Chief Shepherd while staying alert against the roaring lion, the devil (Ch. 5).',
    mainMessage:
      'You are royal pilgrims reborn in Baptism: answer slander with radiant holiness, unite your suffering to Christ the spotless Lamb, and stand firm in humble, joyful hope.',
    pointsToJesus:
      'Peter—eyewitness of Christ’s Passion (5:1)—portrays Jesus as the unblemished Passover Lamb (1:19), the rejected Cornerstone (2:7), the Isaiah 53 Suffering Servant who bore our sins on the wood of the Cross (2:22–24), the Shepherd and Guardian of our souls (2:25), and Victor descending to preach even to the dead (3:19).',
    usedInNewTestament:
      'Deeply fulfills Jesus’ command to Peter in Luke 22:32 (“Strengthen your brothers”) and John 21:16 (“Tend my sheep” — echoed verbatim in 1 Pet 5:2!), while confirming Peter’s presence in Rome alongside St. Mark (“my son Mark,” 5:13).',
    mainCharacters: [
      'St. Peter — First Pope writing pastorally from Rome (“Babylon”) to the universal Church',
      'Silvanus (Silas) & St. Mark — Faithful co-workers linking Peter and Paul in Rome'
    ],
    majorChapters: [
      'Ch. 1: Living hope through the Resurrection; redeemed by the precious Blood of the spotless Lamb',
      'Ch. 2: Living Stones, Royal Priesthood, and Christ our Suffering Servant on the Cross',
      'Ch. 3: Gentle Catholic Apologetics (3:15), Descent into Hell (3:19), and “Baptism now saves you” (3:21)',
      'Ch. 4–5: Sharing Christ’s sufferings; “Charity covers a multitude of sins”; Shepherding the flock & resisting the devil'
    ],
    difficultPassages:
      'What does 1 Peter 3:19 mean when it says Christ “went to preach to the spirits in prison”? This is the exact biblical foundation of the Apostles’ Creed article: “He descended into hell” (Sheol/Limbo of the Fathers, CCC 632–635)! Between Good Friday and Easter Sunday, Christ’s human soul descended to the abode of the righteous Old Testament dead—Adam, Eve, Abraham, Noah’s era, Moses—not to offer a second chance to the damned, but to proclaim victory and lead the awaiting righteous into Heaven!',
    catholicBeliefsAndDogmas:
      'Baptism Really Saves—“Baptism, which corresponds to Noah’s Ark, now saves you, not as a removal of dirt from the body but as an appeal to God for a clear conscience” (1 Pet 3:20–21; CCC 1219); Christ’s Descent into Hell (Sheol) (1 Pet 3:19, 4:6; CCC 632); Common Priesthood of all the Baptized alongside ordained Presbyters (1 Pet 2:9, 5:1–2; CCC 1546); Peter’s Historic Ministry in Rome (“Babylon,” 1 Pet 5:13); and Catholic Apologetics conducted with gentleness and reverence (1 Pet 3:15).',
    inspirationalLines: [
      '“Cast all your worries upon him because he cares for you.” (1 Pet 5:7)',
      '“Above all, let your love for one another be intense, because love covers a multitude of sins.” (1 Pet 4:8)',
      '“Be sober and vigilant. Your opponent the devil is prowling around like a roaring lion looking for someone to devour.” (1 Pet 5:8)'
    ],
    timelinePeriod: 12,
    timelineEra: 'Apostolic Church & Epistles',
    timelineDate: 'c. AD 62–64',
    timelineEvent: 'Peter’s Encyclical from Rome: Baptismal Hope, Descent to the Dead & Apologetics',
    timelineTransition: 'Facing imminent martyrdom, Peter warns against private twisting of Scripture → 2 Peter'
  },
  {
    order: 68,
    slug: '2-peter',
    name: '2 Peter',
    latinName: 'Epistula II Petri',
    abbreviation: '2 Pet',
    testament: 'New Testament',
    section: 'Catholic Epistles',
    isDeuterocanonical: false,
    chaptersCount: 3,
    imageSlug: '68-2-peter',
    imageWikiTitle: 'Transfiguration (Raphael)',
    imageFallbackTitles: ['Mount Tabor', 'Church of the Transfiguration'],
    imageTitle: 'The Transfiguration on the Holy Mountain (2 Peter 1:16–19)',
    imageAttribution: 'Radiant in dazzling white garments above the rocky summit, Jesus stands between Moses and Elijah as Peter, James, and John fall back in awe amid swirling night clouds.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'St. Peter the Apostle (his farewell testament shortly before martyrdom in Rome)',
    dateWritten: 'c. AD 65–68 (or completed by his close Petrine school shortly thereafter)',
    quotation: {
      text: 'Through these, he has bestowed on us the precious and very great promises, so that through them you may come to share in the divine nature… There is no prophecy of scripture that is a matter of personal interpretation.',
      reference: '2 Peter 1:4, 20'
    },
    summary:
      'Just as 2 Timothy is St. Paul’s dying testament, 2 Peter is St. Peter’s urgent farewell (“the putting off of my tent is imminent,” 1:14). Chapter 1 opens with one of the most breathtaking declarations in Christian mysticism—by grace we become “partakers of the divine nature” (theosis/divinization, 1:4)—then invokes Peter’s eyewitness testimony atop the Mount of Transfiguration and warns that no Scripture is a matter of isolated private interpretation (1:20). Chapter 2 forcefully exposes immoral false teachers promising fake freedom while leading souls back into slavery. Chapter 3 answers scoffers who mock Christ’s delayed Second Coming (“With the Lord one day is like a thousand years” because He patiently desires all to repent!) and points toward “new heavens and a new earth in which righteousness dwells.”',
    mainMessage:
      'Grow diligently in virtue as sharers in God’s divine nature, reject private distortions of Scripture, and live in radiant holiness while awaiting the Day of the Lord.',
    pointsToJesus:
      'Jesus is explicitly confessed as “our God and savior Jesus Christ” (1:1), whose dazzling divine majesty Peter witnessed with his own eyes on the Holy Mountain of Transfiguration (1:16–18), and whose glorious Second Coming will renew the entire cosmos (3:13).',
    usedInNewTestament:
      'Contains a priceless canonical landmark: Peter explicitly refers to “all the letters” of “our beloved brother Paul” and classifies them right alongside “the rest of the scriptures” (3:15–16)—proving that New Testament letters were already revered as Sacred Scripture within the Apostolic generation!',
    mainCharacters: [
      'St. Peter — Eyewitness of the Transfiguration passing on sure Apostolic memory before death',
      'St. Paul — Honored by Peter as “our beloved brother” whose deep letters unlearned people distort'
    ],
    majorChapters: [
      'Ch. 1: Sharing in the divine nature (1:4); ladder of virtues; Transfiguration witness; No private interpretation of Scripture (1:20)',
      'Ch. 2: Stern warning against destructive heresies, fallen angels, and false moral libertinism',
      'Ch. 3: Why Christ’s return seems delayed (God’s patience); Paul’s letters as Scripture; New Heavens and New Earth'
    ],
    difficultPassages:
      'Why does Peter say “our beloved brother Paul wrote to you… in which there are some things hard to understand that the ignorant and unstable distort to their own destruction, as they do the other scriptures” (3:15–16)? This single sentence demolishes the myth that the Bible is self-interpreting for every isolated reader! Because Sacred Scripture is deep and easily twisted—even to a soul’s destruction—Christ established the living Magisterium of the Church to guard and interpret His Word faithfully (CCC 85, 100).',
    catholicBeliefsAndDogmas:
      'Divinization / Sanctifying Grace (Theosis)—by grace we truly “share in the divine nature” (2 Pet 1:4; CCC 460); Rejection of Isolated Private Interpretation of Scripture (“No prophecy of scripture is a matter of personal interpretation,” 2 Pet 1:20–21 & 3:16; CCC 100); Inspiration of Scripture through human authors “moved by the Holy Spirit” (2 Pet 1:21); Possibility of Losing Salvation through grave apostasy (2 Pet 2:20–22); and Explicit Divinity of Jesus Christ (2 Pet 1:1).',
    inspirationalLines: [
      '“You may come to share in the divine nature.” (2 Pet 1:4)',
      '“With the Lord one day is like a thousand years and a thousand years like one day… He is patient with you, not wishing that any should perish.” (2 Pet 3:8–9)',
      '“Grow in grace and in the knowledge of our Lord and savior Jesus Christ.” (2 Pet 3:18)'
    ],
    timelinePeriod: 12,
    timelineEra: 'Apostolic Church & Epistles',
    timelineDate: 'c. AD 65–68',
    timelineEvent: 'Partaking in the Divine Nature & Warning Against Distorting Scripture',
    timelineTransition: 'The last surviving Apostle writes tenderly to his spiritual children from Ephesus → 1 John'
  },
  {
    order: 69,
    slug: '1-john',
    name: '1 John',
    latinName: 'Epistula I Ioannis',
    abbreviation: '1 Jn',
    testament: 'New Testament',
    section: 'Catholic Epistles',
    isDeuterocanonical: false,
    chaptersCount: 5,
    imageSlug: '69-1-john',
    imageWikiTitle: 'John the Evangelist',
    imageFallbackTitles: ['Last Supper (Leonardo da Vinci)', 'First Epistle of John'],
    imageLocalFallback: '/public/images/sacred-art/leonardo_last_supper.jpg',
    imageTitle: '“God Is Love”: Aged St. John Teaching in Ephesus (1 John 4:7–12; 1:1–5)',
    imageAttribution: 'In warm Ephesian lamplight, ancient white-haired Apostle John rests his thin weathered hands tenderly over the clasped hands of young disciples kneeling to hear his message of abiding charity.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'St. John the Apostle, the Beloved Disciple in his serene old age at Ephesus',
    dateWritten: 'c. AD 90–100 (written to Asian churches combatting early Docetist/Gnostic denials of the Incarnation)',
    quotation: {
      text: 'Beloved, let us love one another, because love is of God… Whoever is without love does not know God, for God is love.',
      reference: '1 John 4:7–8'
    },
    summary:
      'Simple as crystal yet deep as the ocean, 1 John is the Beloved Disciple’s pastoral masterpiece against early heretics (Docetists) who claimed Jesus only seemed to have a real physical body and claimed spiritual enlightenment excused them from moral obedience and loving their brothers. Opening with tactile eyewitness testimony—“what we have heard, what we have seen with our eyes, what we looked upon and touched with our hands” (1:1)—John weaves three spiraling tests of authentic Christian communion: Truth (confessing Jesus Christ truly came in the flesh), Righteousness (walking in the light and confessing our sins), and Love (laying down our lives for one another, because “God is love,” 4:8, 16).',
    mainMessage:
      '“God is love”: whoever claims to love the invisible God while hating a visible brother is a liar—real communion with Christ shines through orthodox faith in the Incarnation, moral purity, and concrete charity.',
    pointsToJesus:
      'Jesus is the Eternal Word of Life touched by human hands (1:1), our “Advocate with the Father” and “expiation for our sins, and not for our sins only but for those of the whole world” (2:1–2), who came “by water and blood” (Baptism and Calvary/Eucharist, 5:6) so we may have eternal life in Him.',
    usedInNewTestament:
      'Directly accompanies the Gospel of John, introduces the exact term “Antichrist” into Scripture (2:18, 22; 4:3) for anyone denying the Incarnation, and contains the Bible’s highest two-word definition of the Creator: “God is love” (4:8, 16).',
    mainCharacters: [
      'St. John the Apostle — Aged spiritual father lovingly calling his flock “my little children”',
      'The Secessionist False Teachers (2:19) — Early Gnostics who broke away from Apostolic communion'
    ],
    majorChapters: [
      'Ch. 1: Eyewitness of the Incarnate Word; walking in light; confessing sins to be cleansed (1:9)',
      'Ch. 2: Jesus our Advocate; “Do not love the world”; warning against Antichrists who leave the Church',
      'Ch. 3: “See what love the Father has bestowed on us that we may be called children of God!”; Beatific Vision (3:2)',
      'Ch. 4: Testing the spirits by the Incarnation; “God is love” and “Perfect love drives out fear”',
      'Ch. 5: Victory of faith, “Water and blood,” and Mortal vs. Venial Sin (“deadly sin” vs. “not deadly,” 5:16–17)'
    ],
    difficultPassages:
      'Why does 1 John 3:9 say “No one who is begotten by God commits sin,” when 1 John 1:8 says “If we say ‘We are without sin,’ we deceive ourselves”? The Greek verb tense resolves this instantly! 1 John 1:8 refers to committing acts of sin (aorist), whereas 3:9 uses the continuous present tense (“does not keep on living in habitual, unrepentant mortal sin”). Then 5:16–17 confirms the exact Catholic distinction between mortal sin (“deadly sin,” destroying divine life) and venial sin (“not deadly,” wounding but not killing charity)!',
    catholicBeliefsAndDogmas:
      'Distinction Between Mortal & Venial Sin—1 John 5:16–17 explicitly defines “sin that is deadly” vs. “sin that is not deadly” (CCC 1854); the Beatific Vision (“we shall see him as he is,” 1 Jn 3:2; CCC 1028); Confession of Sins (1 Jn 1:9); the Church’s Visible Apostolic Unity (“They went out from us, but they were not really of our number,” 1 Jn 2:19); and “God Is Love” (Pope Benedict XVI’s landmark encyclical Deus Caritas Est).',
    inspirationalLines: [
      '“God is love, and whoever remains in love remains in God and God in him.” (1 Jn 4:16)',
      '“There is no fear in love, but perfect love drives out fear.” (1 Jn 4:18)',
      '“We love because he first loved us.” (1 Jn 4:19)'
    ],
    timelinePeriod: 12,
    timelineEra: 'Apostolic Church & Epistles',
    timelineDate: 'c. AD 90–100',
    timelineEvent: '“God Is Love,” Confession of the Incarnation & Mortal vs. Venial Sin',
    timelineTransition: 'A concise, affectionate note warns a local sister church to guard Truth and Love together → 2 John'
  },
  {
    order: 70,
    slug: '2-john',
    name: '2 John',
    latinName: 'Epistula II Ioannis',
    abbreviation: '2 Jn',
    testament: 'New Testament',
    section: 'Catholic Epistles',
    isDeuterocanonical: false,
    chaptersCount: 1,
    imageSlug: '70-2-john',
    imageWikiTitle: 'Ephesus',
    imageFallbackTitles: ['Basilica of St. John', 'Second Epistle of John'],
    imageTitle: 'Walking in Truth and Love: The Elect Lady and Her Children (2 John 1:1–6)',
    imageAttribution: 'Gathered around an oak table by bronze oil lamp, a dignified Christian matron reads the unrolled letter of the Elder aloud to her attentive children, calling them to walk faithfully in truth and love.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'St. John (“The Presbyter / Elder” — venerable title of the last surviving Apostle)',
    dateWritten: 'c. AD 90–100 (written from Ephesus on a single sheet of papyrus)',
    quotation: {
      text: 'This is love, that we walk according to his commandments… Many deceivers have gone out into the world, those who do not acknowledge Jesus Christ as coming in the flesh.',
      reference: '2 John 1:6–7'
    },
    summary:
      'At just thirteen verses, 2 John is the shortest book in the entire Bible—yet its balance of truth and charity is razor-sharp. Writing to “the chosen Lady and her children” (a tender metaphor for a sister local Catholic church and its parishioners), St. John rejoices that her children are walking in the truth and repeats the foundational command: “love one another” (v. 5). Yet genuine charity is never gullible! Because itinerant Gnostic deceivers are traveling from house church to house church denying that Jesus Christ came in real human flesh, John warns believers not to sponsor or host active heretical teachers who would poison the flock—and closes hoping soon to speak “face to face” (v. 12).',
    mainMessage:
      'Truth without love becomes harsh, and love without truth becomes destructive: authentic Christian charity walks hand-in-hand with unwavering fidelity to the Incarnation of Christ.',
    pointsToJesus:
      'The non-negotiable touchstone of Christianity is confessing “Jesus Christ as coming in the flesh” (v. 7): whoever remains in the genuine teaching of Christ possesses both the Father and the Son (v. 9).',
    usedInNewTestament:
      'Illustrates how early Apostolic churches stayed tightly networked through personal pastoral letters, traveling preachers, and oral “face-to-face” teaching rather than relying on ink and paper alone (v. 12).',
    mainCharacters: [
      'The Presbyter (St. John) — Revered apostolic overseer guarding orthodoxy in Asia Minor',
      'The Chosen Lady & Her Children — A faithful local church greeted by “your chosen sister” church (v. 13)'
    ],
    majorChapters: [
      'vv. 1–6: Rejoicing in truth and the command to love one another by keeping Christ’s commandments',
      'vv. 7–11: Guarding the Incarnation against traveling deceivers (“Anyone who does not remain in the teaching of Christ…”)',
      'vv. 12–13: Preferring living “face-to-face” fellowship over paper and ink alone'
    ],
    difficultPassages:
      'Does 2 John 10–11 (“do not receive him in your house or even greet him”) command Christians to be rude or unkind to non-believers? Not at all! In the 1st century, churches met inside private homes and gave traveling missionaries room, board, and pulpit hospitality. John is specifically forbidding congregations from giving an official platform, financial support, and liturgical endorsement to active heretical missionaries spreading Christ-denying doctrine inside the parish—while always praying for sinners’ conversion.',
    catholicBeliefsAndDogmas:
      'Inseparable Unity of Orthodoxy (Truth) and Charity (Love)—love means obeying Christ’s real commandments and holding fast to sound doctrine (2 Jn 6–9); Oral Living Tradition Preferred Over Writing Alone (“Although I have much to write to you, I do not intend to use paper and ink; instead I hope to visit you and speak face to face,” 2 Jn 12—directly echoing Catholic Tradition alongside Scripture!); and True Humanity/Incarnation of Christ.',
    inspirationalLines: [
      '“This is love, that we walk according to his commandments.” (2 Jn 6)',
      '“Grace, mercy, and peace will be with us from God the Father and from Jesus Christ the Father’s Son in truth and love.” (2 Jn 3)',
      '“I hope to visit you and to speak face to face so that our joy may be complete.” (2 Jn 12)'
    ],
    timelinePeriod: 12,
    timelineEra: 'Apostolic Church & Epistles',
    timelineDate: 'c. AD 90–100',
    timelineEvent: 'Guarding the Incarnation in Truth and Love Among Sister Churches',
    timelineTransition: 'A personal note praises generous hospitality while confronting proud ambition → 3 John'
  },
  {
    order: 71,
    slug: '3-john',
    name: '3 John',
    latinName: 'Epistula III Ioannis',
    abbreviation: '3 Jn',
    testament: 'New Testament',
    section: 'Catholic Epistles',
    isDeuterocanonical: false,
    chaptersCount: 1,
    imageSlug: '71-3-john',
    imageWikiTitle: 'Priene',
    imageFallbackTitles: ['Miletus', 'Third Epistle of John'],
    imageTitle: 'Beloved Gaius Showing Hospitality to Traveling Missionaries (3 John 1:5–8)',
    imageAttribution: 'In golden lamplight at his stone doorway, joyful Gaius welcomes two dusty young traveling messengers with warm flatbread, a linen towel, and a foot-washing basin—a living portrait of Christian hospitality.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'St. John (“The Presbyter / Elder”)',
    dateWritten: 'c. AD 90–100 (written from Ephesus on a single sheet of papyrus)',
    quotation: {
      text: 'I have no greater joy than to hear that my children are walking in the truth… Beloved, do not imitate evil but imitate good. Whoever does what is good is of God.',
      reference: '3 John 1:4, 11'
    },
    summary:
      'If 2 John warns against welcoming false preachers, its companion 3 John celebrates welcoming true Catholic missionaries! Addressed personally to beloved layman Gaius, this brief fourteen-verse gem paints a vivid three-person portrait inside an early parish: (1) generous Gaius, praised for opening his home and wallet to traveling evangelists so that he becomes a “co-worker in the truth” (v. 8); (2) arrogant Diotrephes, a power-hungry local leader “who loves to dominate,” gossips maliciously against St. John’s apostolic authority, refuses to welcome missionaries, and expels faithful parishioners who do; and (3) upright Demetrius, attested by everyone and by the truth itself.',
    mainMessage:
      'Humble hospitality makes every lay believer a true “co-worker in the truth,” whereas ego-driven clericalism or rebellion against Apostolic authority wounds the Body of Christ.',
    pointsToJesus:
      'Missionaries go forth “for the sake of the Name” (v. 7)—the saving Name of Jesus Christ—relying not on pagan patronage but on the sacrificial generosity of Christ’s brothers and sisters.',
    usedInNewTestament:
      'Gives an invaluable candid snapshot of real first-century church politics—showing that even while an Apostle still lived, local leaders could abuse power (Diotrephes) and needed higher Apostolic oversight (St. John coming in person, v. 10) to protect the flock!',
    mainCharacters: [
      'Gaius — Beloved, hospitable Christian supporting traveling Gospel missionaries',
      'Diotrephes — Proud local leader rejecting Apostolic authority and expelling hospitable believers',
      'Demetrius — Exemplary believer carrying St. John’s letter and praised by all'
    ],
    majorChapters: [
      'vv. 1–8: Prayer for Gaius’ health and soul; praising hospitality to missionaries (“co-workers in the truth”)',
      'vv. 9–10: Exposing Diotrephes’ arrogant refusal of Apostolic authority',
      'vv. 11–15: “Imitate good, not evil”; commending Demetrius; closing hope to speak “face to face”'
    ],
    difficultPassages:
      'Why does Diotrephes refuse to acknowledge St. John’s letter (v. 9)? Scholars note this shows the concrete tension during the transition to universal episcopal communion: local leaders tempted by pride ("who loves to be first") resisted supra-local Apostolic authority. St. John’s firm promise to intervene personally (“when I come, I will draw attention to what he is doing,” v. 10) illustrates the vital necessity of higher hierarchical communion in the Catholic Church.',
    catholicBeliefsAndDogmas:
      'Lay Mission & Support of Evangelization—laypeople who generously support missionaries become real “co-workers in the truth” (3 Jn 5–8; CCC 900); Necessity of Supra-Local Apostolic Oversight to check local abuses of power (3 Jn 9–10); Oral Living Tradition (“I do not wish to write to you with pen and ink… we shall talk face to face,” 3 Jn 13–14); and Imitation of Good as the mark of belonging to God (v. 11).',
    inspirationalLines: [
      '“I have no greater joy than to hear that my children are walking in the truth.” (3 Jn 4)',
      '“Beloved, do not imitate evil but imitate good. Whoever does what is good is of God.” (3 Jn 11)',
      '“Beloved, I hope you are prospering in every respect and are in good health, just as your soul is prospering.” (3 Jn 2)'
    ],
    timelinePeriod: 12,
    timelineEra: 'Apostolic Church & Epistles',
    timelineDate: 'c. AD 90–100',
    timelineEvent: 'Christian Hospitality, Co-Workers in Truth & Apostolic Oversight',
    timelineTransition: 'One fiery trumpet blast defends “the faith once for all handed down to the holy ones” → Jude'
  },
  {
    order: 72,
    slug: 'jude',
    name: 'Jude',
    latinName: 'Epistula Iudae',
    abbreviation: 'Jude',
    testament: 'New Testament',
    section: 'Catholic Epistles',
    isDeuterocanonical: false,
    chaptersCount: 1,
    imageSlug: '72-jude',
    imageWikiTitle: 'Saint Jude Thaddeus',
    imageFallbackTitles: ['Archangel Michael', 'Epistle of Jude'],
    imageTitle: 'Contend for the Faith Once Delivered (Jude 1:3, 20–25)',
    imageAttribution: 'Holding his scroll beneath storm clouds parted by moonlight, Jude lifts a burning clay oil lamp high beside braced faithful believers, urging them to persevere steadfastly in the apostolic faith.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'St. Jude (Judas), “brother of James” and kinsman of the Lord (traditionally identified with Apostle St. Jude Thaddeus)',
    dateWritten: 'c. AD 65–80 (sharing striking parallels with 2 Peter 2)',
    quotation: {
      text: 'I now feel a need to write to encourage you to contend for the faith that was once for all handed down to the holy ones.',
      reference: 'Jude 1:3'
    },
    summary:
      'Jude wanted to write a peaceful meditation on our shared salvation—but an emergency forced him to pick up a battle trumpet instead! Smooth-talking intruders had slipped into Christian Eucharistic “love feasts” (agape meals, v. 12), twisting God’s grace into an excuse for sexual immorality and despising spiritual authority. Drawing on vivid Old Testament warnings (unbelieving Israel, fallen angels, Sodom, Cain, Balaam, and Korah’s schism against the priesthood), Jude rallies believers to “contend for the faith once for all handed down” (v. 3), build themselves up by praying in the Holy Spirit, snatch doubting souls out of the fire with tender mercy (vv. 22–23), and erupts into one of the most soaring Doxologies in the entire Bible (vv. 24–25)!',
    mainMessage:
      'God’s grace is NEVER a license for immorality or schism: defend the unchanging Deposit of Faith courageously while rescuing wavering sinners with compassionate mercy.',
    pointsToJesus:
      'Jesus Christ is “our only Master and Lord” (v. 4)—remarkably, ancient manuscripts of verse 5 even read “Jesus saved a people out of the land of Egypt,” identifying the pre-existent Christ as the Savior active in the Exodus!—and the merciful Lord who keeps us from stumbling to present us blameless in joy (v. 24).',
    usedInNewTestament:
      'Stands immediately before Revelation as the final Catholic Epistle, defining the unalterable Deposit of Public Revelation (“the faith once for all handed down,” v. 3) and concluding with a grand liturgical Doxology.',
    mainCharacters: [
      'St. Jude — Courageous defender of orthodox faith and moral purity',
      'Archangel Michael — Reverent heavenly guardian contending with the devil over Moses’ body (v. 9)',
      'The Intruders — Libertine teachers dividing the Church and twisting grace into license'
    ],
    majorChapters: [
      'vv. 1–4: Urgent call to “contend for the faith once for all handed down to the holy ones”',
      'vv. 5–16: Warning examples (Exodus, Fallen Angels, Archangel Michael, Cain, Balaam, Korah)',
      'vv. 17–23: Remembering Apostolic teaching, praying in the Spirit, and showing mercy to doubters',
      'vv. 24–25: Sublime Closing Doxology to the only God our Savior through Jesus Christ'
    ],
    difficultPassages:
      'Why does Jude cite non-canonical Jewish traditions—Archangel Michael disputing with Satan over Moses’ body (v. 9, from the Assumption of Moses) and a prophecy of Enoch (vv. 14–15, from 1 Enoch)? Catholic exegesis clarifies that quoting a true historical or theological statement from an outside source (just as St. Paul quoted pagan Greek poets in Acts 17:28 and Titus 1:12!) affirms the truth of that specific point, without making the entire outside book inspired Scripture. Notably, Jude 9 also shows how God honored Moses’ sacred relics!',
    catholicBeliefsAndDogmas:
      'Closure & Unchangeability of Public Revelation (Deposit of Faith)—“the faith once for all handed down (traditioned) to the saints” cannot be reinvented by modern trends (Jude 3; CCC 66, 84); Sin of Schism against God-given priesthood (“perished in the rebellion of Korah,” Jude 11); Veneration of Archangel Michael & Reverence for Sacred Bodies/Relics (Jude 9); and Grace Never Permits Sin (Jude 4).',
    inspirationalLines: [
      '“Contend for the faith that was once for all handed down to the holy ones.” (Jude 3)',
      '“Keep yourselves in the love of God and wait for the mercy of our Lord Jesus Christ that leads to eternal life.” (Jude 21)',
      '“To the one who is able to keep you from stumbling and to present you unblemished and exultant, in the presence of his glory… be glory, majesty, power, and authority.” (Jude 24–25)'
    ],
    timelinePeriod: 12,
    timelineEra: 'Apostolic Church & Epistles',
    timelineDate: 'c. AD 65–80',
    timelineEvent: 'Defending the Unchanging Deposit of Faith & Doxology of Glory',
    timelineTransition: 'Exiled on the rocky Aegean island of Patmos, heaven’s curtain parts on the Lord’s Day → Revelation'
  },
  {
    order: 73,
    slug: 'revelation',
    name: 'Revelation',
    latinName: 'Apocalypsis Ioannis',
    abbreviation: 'Rev',
    testament: 'New Testament',
    section: 'Prophetic Apocalypse',
    isDeuterocanonical: false,
    chaptersCount: 22,
    imageSlug: '73-revelation',
    imageWikiTitle: 'Ghent Altarpiece',
    imageFallbackTitles: ['Cave of the Apocalypse', 'Patmos'],
    imageTitle: 'The Vision of the Heavenly Jerusalem — Revelation 21:1–4, 10–23',
    imageAttribution: 'From a rugged mountaintop, John and an angel holding a golden measuring rod behold the foursquare golden city with pearly gates, jeweled foundations, and the river of life.',

    imageMedium: 'Illustration (Caravaggio Style)',
    author: 'St. John the Apostle (exiled on the island of Patmos “because of God’s word,” Rev 1:9)',
    dateWritten: 'c. AD 95 (during Emperor Domitian’s persecution; some date parts earlier c. AD 68–70)',
    quotation: {
      text: 'Behold, God’s dwelling is with the human race… He will wipe every tear from their eyes, and there shall be no more death or mourning, wailing or pain, for the old order has passed away. “Behold, I make all things new.”',
      reference: 'Revelation 21:3–5'
    },
    summary:
      'Far from a gloomy puzzle of doom, Revelation (Greek Apokalypsis, “Unveiling”) is the Bible’s radiant liturgical finale—unveiling heaven’s victory over every earthly beast and empire so persecuted Christians never lose heart! Caught up in the Spirit “on the Lord’s day” (Sunday, 1:10), St. John sees the glorified Christ walking among seven golden lampstands and dictating seven letters to the churches of Asia (Ch. 1–3). Heaven’s door opens to a cosmic Liturgy: twenty-four elders, four living creatures, golden incense bowls holding “the prayers of the saints,” and the Lamb “standing as though slain” opening the Seven Seals (Ch. 4–7). Seven Trumpets and Seven Bowls expose idolatrous Babylon, while Chapter 12 unveils the Woman Clothed with the Sun—the Ark of the Covenant in heaven—defeating the Dragon. Chapters 19–22 climax in the Marriage Supper of the Lamb, the destruction of Death, and the descent of the New Jerusalem where Eden’s Tree of Life blooms forever!',
    mainMessage:
      'No matter how fiercely persecutors roar, the Slain-and-Risen Lamb has already conquered: persevere in faithful worship, and God will wipe away every tear in the New Jerusalem.',
    pointsToJesus:
      'Jesus is “the Alpha and the Omega, the first and the last” (1:8, 22:13), the Lion of Judah who conquers precisely by appearing as the Slain Passover Lamb (5:5–6), the Divine Word riding in victory as “King of kings and Lord of lords” (19:16), and the luminous Lamp and Bridegroom of the New Jerusalem (21:23).',
    usedInNewTestament:
      'Gathers every single thread of the preceding 72 books into one grand symphony! Genesis’ Eden, Tree of Life, and defeated Serpent return in Revelation 12 and 22; Exodus’ Passover, Plagues, and Ark return in Chapters 8–16; Isaiah, Ezekiel, Daniel, and Zechariah shine on every page—over 500 Old Testament allusions!',
    mainCharacters: [
      'Jesus Christ, the Lamb & Alpha-Omega — Glorious Priest-King worshipped across heaven and earth',
      'St. John on Patmos — Exiled Apostle witnessing the Heavenly Liturgy on Sunday',
      'The Woman Clothed with the Sun (Ch. 12) — Mary, Mother of the Messiah & Queen of Heaven, and the Church',
      'Archangel Michael & the Angels — Casting down the ancient Serpent in heavenly battle (12:7)',
      'The Great Multitude in White Robes — Redeemed saints of every tribe and tongue worshipping the Lamb'
    ],
    majorChapters: [
      'Ch. 1–3: Vision of the Glorified Son of Man and Seven Letters to the Churches of Asia',
      'Ch. 4–5: Heavenly Throne-Room Liturgy — “Holy, Holy, Holy” and the Slain Lamb',
      'Ch. 7 & 11–12: White-robed saints; Heavenly Ark of the Covenant (11:19) immediately revealed as the Woman Clothed with the Sun (12:1)',
      'Ch. 19–20: Marriage Supper of the Lamb, King of kings, and defeat of Satan and Death',
      'Ch. 21–22: New Heaven and New Earth, Tree of Life, River of Life, and “Amen! Come, Lord Jesus!”'
    ],
    difficultPassages:
      'What about the “thousand-year reign” (Rev 20:4) and the number “666” (Rev 13:18)? Catholic exegesis—following St. Augustine and CCC 676 (which rejects literal “millenarianism”)—recognizes Revelation as rich symbolic apocalyptic literature: “1,000 years” (10×10×10) symbolizes the entire present era of the Church between Christ’s Resurrection and His Second Coming, during which saints already reign with Christ in heaven! Likewise, “666” (threefold falling short of 7, divine perfection) coded Emperor Nero Caesar in Hebrew gematria (NRWN QSR = 666)—representing every totalitarian regime that demands divine worship.',
    catholicBeliefsAndDogmas:
      'The Catholic Mass as Participation in the Heavenly Liturgy—white vestments, altar, incense, Sanctus, Lamb of God, Alleluia, and Marriage Supper of the Lamb (Rev 4–5, 8, 19; CCC 1137–1139); Intercession of the Saints in Heaven—angels and elders literally offer golden bowls of incense “which are the prayers of the holy ones” before God (Rev 5:8, 8:3–4; CCC 956); Mary as Ark of the New Covenant, Assumption & Queenship—Rev 11:19 sees the Ark in heaven and the very next verse (12:1) reveals “a woman clothed with the sun, crowned with twelve stars,” mother of the Messiah (CCC 966); Sunday as “the Lord’s Day” (Rev 1:10); and Purgatory’s necessity because “nothing unclean will enter” Heaven (Rev 21:27).',
    inspirationalLines: [
      '“He will wipe every tear from their eyes, and there shall be no more death or mourning, wailing or pain.” (Rev 21:4)',
      '“Behold, I stand at the door and knock. If anyone hears my voice and opens the door, then I will enter his house and dine with him.” (Rev 3:20)',
      '“Behold, I make all things new… Amen! Come, Lord Jesus!” (Rev 21:5; 22:20)'
    ],
    timelinePeriod: 12,
    timelineEra: 'Eternal Consummation',
    timelineDate: 'c. AD 95 – Eternity',
    timelineEvent: 'Heavenly Liturgy of the Lamb, Victory Over Evil & New Jerusalem',
    timelineTransition: 'The Circle of Salvation History closes in eternal glory: Amen! Come, Lord Jesus!'
  }
];
