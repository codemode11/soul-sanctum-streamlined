export type ApologeticsEraId =
  | 'early-church'
  | 'councils'
  | 'medieval'
  | 'reformation'
  | 'modern'
  | 'present';

export type ApologeticsDomain =
  | 'Christology & Trinity'
  | 'Scripture & Authority'
  | 'Sacraments & Grace'
  | 'Faith & Reason'
  | 'Moral & Human Dignity';

export interface ApologeticsEra {
  id: ApologeticsEraId;
  roman: string;
  shortLabel: string;
  title: string;
  span: string;
  overview: string;
  centralTheme: string;
}

export interface ApologeticsControversy {
  id: string;
  eraId: ApologeticsEraId;
  number: string;
  title: string;
  period: string;
  domain: ApologeticsDomain;
  magisterialMilestone: string;
  keyFigures: string;
  theChallenge: string;
  churchResolution: string;
  defenders: string[];
  scriptureRefs: string[];
  catechismRefs: string[];
  modernEcho: string;
  apologeticReply: string;
}

export interface GreatApologist {
  id: string;
  name: string;
  era: string;
  dates: string;
  title: string;
  landmarkWork: string;
  contribution: string;
  signatureQuote: string;
}

export const APOLOGETICS_ERAS: ApologeticsEra[] = [
  {
    id: 'early-church',
    roman: 'I',
    shortLabel: 'Early Church',
    title: 'The Apostolic & Patristic Age',
    span: '33–313 AD',
    centralTheme: 'Apostolic Succession, the Canon of Scripture, and the True Humanity of Christ',
    overview:
      'Before Christianity was even legalized by Rome, the Church had to defend the Gospel on two fronts: outward persecution by pagan emperors and inward distortion by Judaizers, Gnostics, Marcionites, and rigorists. Under the guidance of the Apostles and Apostolic Fathers, the Church articulated the Rule of Faith, guarded the fourfold Gospel and Old Testament unity, and affirmed Christ’s mercy in the visible apostolic communion.'
  },
  {
    id: 'councils',
    roman: 'II',
    shortLabel: 'Ecumenical Councils',
    title: 'The Great Ecumenical Councils & Christological Age',
    span: '313–787 AD',
    centralTheme: 'One God in Three Persons; One Christ in Two Natures and Two Wills',
    overview:
      'Once imperial peace arrived, the most profound theological battles in Christian history erupted over who Jesus Christ and the Holy Spirit truly are, how grace heals fallen nature, and why the Incarnation sanctifies sacred art. Across the first seven Ecumenical Councils—from Nicaea I (325) to Nicaea II (787)—bishops in union with the Bishop of Rome hammered out the precise dogmas confessed in the Nicene Creed to this day.'
  },
  {
    id: 'medieval',
    roman: 'III',
    shortLabel: 'Medieval Age',
    title: 'The Medieval & Scholastic Synthesis',
    span: '787–1517 AD',
    centralTheme: 'Eucharistic Real Presence, Goodness of Creation, and Petrine Unity',
    overview:
      'In the High and Late Middle Ages, the Church confronted renewed Manichaean dualism (Catharism), early denials of the Real Presence, the tragic rupture of East-West communion, and radical challenges to the visible priesthood and papacy. Through the Lateran Councils, the preaching of St. Dominic and St. Francis, and the towering synthesis of St. Thomas Aquinas, Catholic theology achieved unprecedented philosophical clarity.'
  },
  {
    id: 'reformation',
    roman: 'IV',
    shortLabel: 'Reformation',
    title: 'The Protestant Reformation & Council of Trent',
    span: '1517–1648 AD',
    centralTheme: 'Scripture & Tradition, Justification by Grace Working in Love, and the Seven Sacraments',
    overview:
      'Sixteenth-century reformers challenged foundational pillars of Catholic Christianity: the Canon of Scripture, Sacred Tradition, justification, the sacrificial Mass, the seven sacraments, the priesthood, Purgatory, and the Communion of Saints. In one of the greatest reforming councils in history, the Council of Trent (1545–1563) eradicated pastoral abuses while defining Catholic doctrine with enduring precision.'
  },
  {
    id: 'modern',
    roman: 'V',
    shortLabel: 'Modern Age',
    title: 'Enlightenment, Rationalism & the Modernist Crisis',
    span: '1648–1965 AD',
    centralTheme: 'Harmony of Faith and Reason, Papal Infallibility, Objective Dogma, and Social Dignity',
    overview:
      'From Jansenist rigorism and Enlightenment Deism to state absolutism, Modernist skepticism, and twentieth-century totalitarianism, the modern era attacked the very possibility of supernatural Revelation and objective truth. Through Vatican I, Pope Leo XIII’s social encyclicals, Pope St. Pius X’s defense of dogma, and Vatican II, the Church defended both human reason and the changeless Gospel.'
  },
  {
    id: 'present',
    roman: 'VI',
    shortLabel: 'Present Day',
    title: 'Post-Vatican II to the Present Time',
    span: '1965–Present',
    centralTheme: 'Objective Moral Truth, Human Anthropology, Faith & Science, and the Unicity of Christ',
    overview:
      'In our own century, ancient heresies return in secular dress: moral relativism, the separation of body from identity, scientism claiming physics disproves God, religious indifferentism, and digital dehumanization. Through landmark teachings from Humanae Vitae and Veritatis Splendor to Fides et Ratio, Dominus Iesus, Dignitas Infinita, and Antiqua et Nova, the Church continues to propose the splendor of truth to every generation.'
  }
];

export const APOLOGETICS_CONTROVERSIES: ApologeticsControversy[] = [
  // =========================================================================
  // ERA I: THE APOSTOLIC & PATRISTIC AGE (33–313 AD)
  // =========================================================================
  {
    id: 'judaizing-controversy',
    eraId: 'early-church',
    number: '01',
    title: 'The Judaizing Controversy',
    period: 'c. 49 AD',
    domain: 'Sacraments & Grace',
    magisterialMilestone: 'Council of Jerusalem (Acts 15)',
    keyFigures: 'Certain Jewish converts from Judea demanding Mosaic circumcision',
    theChallenge:
      'Some early believers from the Pharisaic party insisted that Gentile converts could not be saved unless they were first circumcised and bound to observe the full ceremonial law of Moses alongside faith in Jesus Christ.',
    churchResolution:
      'The Apostles and presbyters convened the first Church council in Jerusalem (Acts 15). After St. Peter stood up to testify that God cleansed Gentile hearts by faith and gave them the Holy Spirit without distinction, St. James confirmed the judgment and the Apostles issued a binding decree freeing Gentile Christians from Mosaic ritual law, proclaiming: “We believe that we shall be saved through the grace of the Lord Jesus.”',
    defenders: ['St. Peter the Apostle', 'St. Paul the Apostle', 'St. James the Just'],
    scriptureRefs: ['Acts 15:1–29', 'Galatians 2:11–16', 'Romans 3:28–30'],
    catechismRefs: ['CCC 577–582', 'CCC 881', 'CCC 1963'],
    modernEcho:
      'Legalism that treats external ritual checkboxes or cultural membership as earning God’s favor, or conversely claims the Church has no apostolic authority to settle doctrinal disputes.',
    apologeticReply:
      'Acts 15 establishes two permanent Catholic truths at once: salvation begins entirely by Christ’s unmerited grace, and Christ gave the Apostles—led by Peter—a visible teaching council empowered to bind the universal Church in the Holy Spirit (“It has seemed good to the Holy Spirit and to us”).'
  },
  {
    id: 'gnosticism-docetism',
    eraId: 'early-church',
    number: '02',
    title: 'Gnosticism & Docetism',
    period: '1st–3rd Centuries',
    domain: 'Christology & Trinity',
    magisterialMilestone: 'Rule of Faith & Apostolic Succession (St. Irenaeus, c. 180 AD)',
    keyFigures: 'Simon Magus, Valentinus, Basilides, Cerinthus',
    theChallenge:
      'Gnostic sects taught a stark dualism claiming the material world was created by an evil lesser deity, that salvation came only through secret esoteric knowledge (gnosis) reserved for an elite, and—through Docetism—that Christ only “appeared” to have a physical body and never truly suffered, died, or rose in the flesh.',
    churchResolution:
      'St. Ignatius of Antioch insisted on the reality of Christ’s flesh in the Incarnation and Eucharist, while St. Irenaeus of Lyons dismantled every Gnostic system in his five-volume Adversus Haereses (c. 180 AD). The Church proved the unity of Creator and Redeemer, established the fourfold Gospel canon against forged “Gnostic gospels,” and pointed to unbroken Apostolic Succession—especially in the Church of Rome—as the public, verifiable guardian of true doctrine.',
    defenders: ['St. John the Apostle', 'St. Ignatius of Antioch', 'St. Irenaeus of Lyons', 'Tertullian'],
    scriptureRefs: ['1 John 4:2–3', 'John 1:14', 'Colossians 2:9', '1 Timothy 6:20'],
    catechismRefs: ['CCC 285', 'CCC 299', 'CCC 465', 'CCC 861–862'],
    modernEcho:
      'New Age spirituality, pop-culture claims about “suppressed Gnostic gospels” (such as the late Gospel of Judas or Thomas), and modern views treating the human body as a disposable shell disconnected from the “true inner self.”',
    apologeticReply:
      'The Gnostic texts were written a century or more after the Apostles and contradict the earliest eyewitness Gospels. Christianity is radically anti-Gnostic: God saw creation and called it very good, the Word truly became flesh, and Christ saves us body and soul through visible sacraments.'
  },
  {
    id: 'marcionism',
    eraId: 'early-church',
    number: '03',
    title: 'Marcionism',
    period: 'c. 144 AD',
    domain: 'Scripture & Authority',
    magisterialMilestone: 'Excommunication by the Roman Church (144 AD) & Canon Formation',
    keyFigures: 'Marcion of Sinope',
    theChallenge:
      'Marcion rejected the entire Old Testament, claiming the Creator God of Israel was a cruel, legalistic Demiurge completely distinct from the merciful Father revealed by Jesus. He invented the first truncated “bible,” keeping only a heavily edited Gospel of Luke and ten letters of Paul stripped of Jewish references.',
    churchResolution:
      'The presbyters of Rome formally excommunicated Marcion in 144 AD and returned his substantial financial donation. St. Polycarp called him “the firstborn of Satan,” while St. Irenaeus and Tertullian (Against Marcion) demonstrated the unbroken harmony of the Old and New Testaments: the same just and merciful God who spoke through Moses and the prophets sent His Son to fulfill the Law and the Covenants.',
    defenders: ['St. Polycarp of Smyrna', 'St. Justin Martyr', 'St. Irenaeus of Lyons', 'Tertullian'],
    scriptureRefs: ['Matthew 5:17', 'Luke 24:27', '2 Timothy 3:16', 'Hebrews 1:1–2'],
    catechismRefs: ['CCC 120–123', 'CCC 128–130'],
    modernEcho:
      'Popular slogans contrasting an “angry Old Testament God” with a “nice New Testament Jesus,” or attempts to unhitch Christianity from the moral teachings of the Old Testament.',
    apologeticReply:
      'Jesus Himself constantly quoted the Old Testament as the inspired Word of His Father and revealed that “the New Testament lies hidden in the Old and the Old is unveiled in the New” (St. Augustine). Justice and mercy are never rivals in God—both meet on the Cross.'
  },
  {
    id: 'montanism',
    eraId: 'early-church',
    number: '04',
    title: 'Montanism (The “New Prophecy”)',
    period: 'c. 170–210 AD',
    domain: 'Scripture & Authority',
    magisterialMilestone: 'Synods of Asia Minor & Condemnation by Pope St. Zephyrinus',
    keyFigures: 'Montanus, Priscilla, Maximilla (later joined by Tertullian)',
    theChallenge:
      'Montanus and two ecstatic prophetesses in Phrygia claimed the Holy Spirit spoke directly through them to inaugurate a new “Age of the Paraclete” superseding the Apostles, predicting Christ’s imminent descent in Pepuza and imposing extreme rigorism that forbade remarriage of widows and denied the Church’s power to forgive grave post-baptismal sins.',
    churchResolution:
      'Regional bishops in Asia Minor and Rome examined the prophecies and condemned Montanism. The Church clarified that Public Revelation was definitively completed in Jesus Christ and closed with the death of the last Apostle; private prophecies can never add to or override the Deposit of Faith, and the Church retains Christ’s merciful authority to absolve repentant sinners.',
    defenders: ['St. Apollinaris of Hierapolis', 'Pope St. Zephyrinus', 'St. Hippolytus of Rome'],
    scriptureRefs: ['Jude 1:3', 'Galatians 1:8–9', '1 John 4:1', 'John 20:22–23'],
    catechismRefs: ['CCC 66–67', 'CCC 982'],
    modernEcho:
      'Self-proclaimed modern prophets claiming fresh revelations that contradict Scripture or Church teaching, and date-setting apocalyptic movements.',
    apologeticReply:
      'Christ is the Father’s definitive Word; no new public revelation will ever come before His glorious return (CCC 66). Authentic movements of the Holy Spirit always submit humbly to the apostolic bishops and harmonize with the unchanging faith of the Church.'
  },
  {
    id: 'sabellianism-modalism',
    eraId: 'early-church',
    number: '05',
    title: 'Sabellianism (Modalism / Patripassianism)',
    period: '3rd Century',
    domain: 'Christology & Trinity',
    magisterialMilestone: 'Condemnation by Pope St. Callixtus I (c. 220 AD) & Pope St. Dionysius (262 AD)',
    keyFigures: 'Noetus, Praxeas, Sabellius',
    theChallenge:
      'Trying to protect strict monotheism, Modalists denied any real distinction of Persons in God, arguing that “Father,” “Son,” and “Holy Spirit” are merely three sequential roles, modes, or masks worn by one solitary Divine Person—which implied that God the Father Himself suffered on the Cross (Patripassianism).',
    churchResolution:
      'Pope St. Callixtus I excommunicated Sabellius, Tertullian coined enduring Trinitarian vocabulary (una substantia, tres personae—one substance, three Persons), and Pope St. Dionysius of Rome condemned both Sabellianism (collapsing the Three Persons into one) and Subordinationism (splitting the one Divine Nature into three gods).',
    defenders: ['Pope St. Callixtus I', 'Pope St. Dionysius', 'St. Hippolytus', 'Tertullian'],
    scriptureRefs: ['Matthew 3:16–17', 'Matthew 28:19', 'John 14:16–17', 'John 17:1–5'],
    catechismRefs: ['CCC 253–255'],
    modernEcho:
      'Oneness Pentecostalism and flawed pop analogies for the Trinity (like water being ice, liquid, and steam, or one man being a father, son, and husband)—all of which accidentally teach Modalism.',
    apologeticReply:
      'At Jesus’ Baptism in the Jordan, the Son stands in the river, the Holy Spirit descends as a dove, and the Father speaks from heaven simultaneously—proving they are not sequential masks of one Person, but three eternally distinct Persons sharing one undivided Divine Nature.'
  },
  {
    id: 'novatianism',
    eraId: 'early-church',
    number: '06',
    title: 'Novatianism',
    period: '251 AD',
    domain: 'Sacraments & Grace',
    magisterialMilestone: 'Roman Synod of 251 AD (Pope St. Cornelius) & Nicaea I Canon 8',
    keyFigures: 'Novatian (antipope)',
    theChallenge:
      'After the brutal Decian persecution, the Roman presbyter Novatian broke communion to form a rigorist “church of the pure,” teaching that Christians who had lapsed under torture (lapsi) could never be absolved or readmitted to Holy Communion by the Church on earth.',
    churchResolution:
      'Pope St. Cornelius summoned a synod of sixty bishops in Rome (251 AD) supported by St. Cyprian of Carthage, excommunicating Novatian and affirming that the Church holds the Keys of the Kingdom (Matthew 16:19; John 20:23) to forgive every sin—no matter how grave—when a sinner turns back with genuine repentance and penance.',
    defenders: ['Pope St. Cornelius', 'St. Cyprian of Carthage', 'St. Dionysius of Alexandria'],
    scriptureRefs: ['Matthew 16:19', 'John 20:22–23', 'Luke 15:11–32', '2 Corinthians 2:6–8'],
    catechismRefs: ['CCC 981–983', 'CCC 1441–1445'],
    modernEcho:
      'Despair that certain past sins are “unforgivable,” or sectarian perfectionism claiming the true Church cannot contain repentant sinners.',
    apologeticReply:
      'The Church is not a museum for flawless elites, but a hospital for sinners healed by Christ’s Blood. No sin is greater than the mercy of God when confessed with a contrite heart in the Sacrament of Reconciliation (CCC 982).'
  },

  // =========================================================================
  // ERA II: THE GREAT ECUMENICAL COUNCILS (313–787 AD)
  // =========================================================================
  {
    id: 'donatism',
    eraId: 'councils',
    number: '07',
    title: 'Donatism',
    period: '311–411 AD',
    domain: 'Sacraments & Grace',
    magisterialMilestone: 'Council of Arles (314 AD) & Conference of Carthage (411 AD)',
    keyFigures: 'Donatus of Casae Nigrae, Petilian of Cirta',
    theChallenge:
      'Following the Diocletian persecution in North Africa, Donatists claimed that sacraments (Baptism, Eucharist, Ordination) administered by priests or bishops who had committed grave sin or surrendered Scriptures (traditores) were completely invalid, requiring rebaptism.',
    churchResolution:
      'The Council of Arles (314) and St. Augustine of Hippo decisively refuted Donatism by proving that Jesus Christ Himself is the true Principal Minister of every sacrament. Sacraments act ex opere operato (“by the very work performed” by Christ’s power), not by the personal moral perfection of the human priest—just as sunlight remains pure even when shining through dusty glass.',
    defenders: ['St. Augustine of Hippo', 'St. Optatus of Milevis', 'Pope St. Miltiades'],
    scriptureRefs: ['Matthew 13:24–30', '1 Corinthians 3:5–7', 'John 1:33'],
    catechismRefs: ['CCC 1128', 'CCC 1584'],
    modernEcho:
      'People leaving the Catholic Church or doubting the validity of Mass and Confession because of the personal sins or scandals of individual priests or bishops.',
    apologeticReply:
      'Clerical sin is tragic and demands accountability, yet it never invalidates Christ’s grace. Even Judas was among the Twelve; when a priest celebrates Mass or absolves sins, it is Christ Himself who baptizes, consecrates, and forgives (CCC 1128).'
  },
  {
    id: 'arianism',
    eraId: 'councils',
    number: '08',
    title: 'Arianism',
    period: '318–381 AD',
    domain: 'Christology & Trinity',
    magisterialMilestone: 'First Council of Nicaea (325 AD) & Constantinople I (381 AD)',
    keyFigures: 'Arius of Alexandria, Eusebius of Nicomedia',
    theChallenge:
      'The Alexandrian priest Arius taught that Jesus Christ is not truly and eternally God, but the first and highest created being made out of nothing by the Father—coining the slogan “There was a time when the Son was not.” For decades, Arianism captured emperors and threatened to overtake Christendom.',
    churchResolution:
      'At the First Ecumenical Council of Nicaea (325 AD), 318 bishops solemnly defined that the Son is “begotten, not made, consubstantial (homoousios) with the Father”—true God from true God. Despite five exiles, St. Athanasius of Alexandria (“Athanasius contra mundum”) held the line alongside Pope St. Julius I and St. Hilary of Poitiers until Constantinople I (381 AD) sealed the Nicene victory.',
    defenders: ['St. Athanasius of Alexandria', 'St. Nicholas of Myra', 'St. Hilary of Poitiers', 'St. Ambrose of Milan'],
    scriptureRefs: ['John 1:1–3', 'John 8:58', 'John 10:30', 'Colossians 1:15–17', 'Hebrews 1:3–8'],
    catechismRefs: ['CCC 242', 'CCC 465'],
    modernEcho:
      'Jehovah’s Witnesses (who render John 1:1 as “a god”), Unitarianism, and secular claims that Jesus was merely a wise moral teacher or created prophet.',
    apologeticReply:
      'If Christ were merely a creature, He could never bridge the infinite chasm between fallen humanity and God. Only because Jesus is true God—consubstantial with the Father—can His sacrifice redeem the world and make us partakers of the divine nature (2 Peter 1:4).'
  },
  {
    id: 'macedonianism',
    eraId: 'councils',
    number: '09',
    title: 'Macedonianism (Pneumatomachians / “Spirit-Fighters”)',
    period: 'c. 360–381 AD',
    domain: 'Christology & Trinity',
    magisterialMilestone: 'First Council of Constantinople (381 AD)',
    keyFigures: 'Macedonius I of Constantinople, Marathonius',
    theChallenge:
      'Even after accepting the divinity of the Son, the Pneumatomachians denied the full divinity of the Holy Spirit, reducing Him to a created ministering angel or impersonal divine force subordinate to the Father and the Son.',
    churchResolution:
      'Led by the Cappadocian Fathers—St. Basil the Great (On the Holy Spirit), St. Gregory Nazianzen, and St. Gregory of Nyssa—the First Council of Constantinople (381 AD) expanded the Nicene Creed to proclaim the Holy Spirit as “the Lord, the Giver of life, who proceeds from the Father, who with the Father and the Son is adored and glorified.”',
    defenders: ['St. Basil the Great', 'St. Gregory Nazianzen', 'St. Gregory of Nyssa', 'Pope St. Damasus I'],
    scriptureRefs: ['Acts 5:3–4', '1 Corinthians 3:16', '2 Corinthians 3:17', 'Matthew 28:19'],
    catechismRefs: ['CCC 245', 'CCC 689'],
    modernEcho:
      'Groups portraying the Holy Spirit as an impersonal “active force” like electricity rather than the Third Divine Person of the Blessed Trinity.',
    apologeticReply:
      'Scripture attributes personal actions and divine majesty directly to the Holy Spirit: He teaches, intercedes, can be grieved, and lying to Him is explicitly called “lying to God” (Acts 5:3–4). Only God Himself can divinize and sanctify the human soul.'
  },
  {
    id: 'pelagianism',
    eraId: 'councils',
    number: '10',
    title: 'Pelagianism & Semi-Pelagianism',
    period: '411–529 AD',
    domain: 'Sacraments & Grace',
    magisterialMilestone: 'Council of Carthage (418), Ephesus (431) & Orange II (529 AD)',
    keyFigures: 'Pelagius, Celestius, Julian of Eclanum',
    theChallenge:
      'Pelagius denied Original Sin, claiming Adam harmed only himself by bad example and that human beings can avoid all sin and earn heaven through sheer moral willpower without interior sanctifying grace. Semi-Pelagians later admitted grace was needed to persevere, yet claimed man could take the very first step toward faith unaided.',
    churchResolution:
      'Guided by St. Augustine of Hippo (the Doctor of Grace) and Pope St. Innocent I, the Councils of Carthage (418), Ephesus (431), and Second Orange (529) defined that Adam’s sin wounded all human nature, that infants require Baptism for remission of Original Sin, and that even the initial desire to believe (initium fidei) is sparked by God’s prevenient grace.',
    defenders: ['St. Augustine of Hippo', 'Pope St. Innocent I', 'St. Jerome', 'St. Caesarius of Arles'],
    scriptureRefs: ['John 15:5', 'Romans 5:12–19', 'Ephesians 2:8–9', 'Philippians 2:13'],
    catechismRefs: ['CCC 405–406', 'CCC 1996–2001'],
    modernEcho:
      'Self-help moralism (“just be a good person and you don’t need Christ or the Church”), as well as Protestant caricatures accusing Catholics of teaching “works-salvation.”',
    apologeticReply:
      'The Catholic Church formally condemned works-salvation over a thousand years before the Reformation! As Orange II and Trent teach, nothing we do before grace can merit justification; every good work in Christ is itself the fruit of God’s prior grace working freely in us.'
  },
  {
    id: 'nestorianism',
    eraId: 'councils',
    number: '11',
    title: 'Nestorianism',
    period: '428–431 AD',
    domain: 'Christology & Trinity',
    magisterialMilestone: 'Council of Ephesus (431 AD)',
    keyFigures: 'Nestorius, Patriarch of Constantinople',
    theChallenge:
      'Nestorius split Jesus Christ into two loosely joined persons—a human person (Jesus of Nazareth) indwelt by the Divine Person (the Word)—and therefore forbade calling the Blessed Virgin Mary Theotokos (“Mother of God”), insisting she was merely Christotokos (“Mother of Christ”).',
    churchResolution:
      'At the Third Ecumenical Council of Ephesus (431 AD), St. Cyril of Alexandria and Pope St. Celestine I solemnly affirmed the Hypostatic Union: Jesus Christ is ONE single Divine Person who possesses both divine and human natures. Because a mother gives birth to a person—not merely an abstract nature—and the Person born of Mary is God the Son, Mary is truly Theotokos, Mother of God.',
    defenders: ['St. Cyril of Alexandria', 'Pope St. Celestine I'],
    scriptureRefs: ['Luke 1:43', 'Galatians 4:4', 'John 1:14', 'Matthew 1:23'],
    catechismRefs: ['CCC 466', 'CCC 495'],
    modernEcho:
      'Common objections saying “Mary is only the mother of Jesus’ human body, not the Mother of God.”',
    apologeticReply:
      'Calling Mary “Mother of God” never means she created God or existed before the Trinity; it guards the identity of Jesus Himself. Just as your mother is your mother—even though she did not create your immortal soul—Mary bore the Divine Person Jesus Christ in her womb, just as Elizabeth proclaimed: “Why is this granted to me, that the mother of my Lord should come to me?” (Luke 1:43).'
  },
  {
    id: 'monophysitism',
    eraId: 'councils',
    number: '12',
    title: 'Monophysitism (Eutychianism)',
    period: '448–451 AD',
    domain: 'Christology & Trinity',
    magisterialMilestone: 'Council of Chalcedon (451 AD) & Tome of Pope St. Leo the Great',
    keyFigures: 'Eutyches of Constantinople, Dioscorus of Alexandria',
    theChallenge:
      'Overreacting against Nestorius, the abbot Eutyches taught that after the Incarnation, Christ’s human nature was swallowed up and dissolved into His divine nature like a drop of vinegar in the sea—leaving only “one nature” (monos physis) that was neither truly human like us nor clearly distinct.',
    churchResolution:
      'At the Fourth Ecumenical Council of Chalcedon (451 AD), 630 bishops heard the Tome of Pope St. Leo the Great read aloud and exclaimed, “Peter has spoken through Leo!” The Council defined that the one Lord Jesus Christ is known “in two natures, without confusion, without change, without division, without separation”—fully God and fully man in one Divine Person.',
    defenders: ['Pope St. Leo the Great', 'St. Flavian of Constantinople'],
    scriptureRefs: ['Philippians 2:6–8', 'Hebrews 2:14–17', 'Hebrews 4:15'],
    catechismRefs: ['CCC 467'],
    modernEcho:
      'Subtle tendencies to treat Jesus’ suffering, tears, temptations, or human prayer as mere play-acting because He is God.',
    apologeticReply:
      'As St. Gregory Nazianzen taught, “What has not been assumed has not been healed.” Because Christ retained a complete, unconfused human nature alongside His full divinity, He truly wept, hungered, suffered, and redeemed every dimension of our humanity.'
  },
  {
    id: 'monothelitism',
    eraId: 'councils',
    number: '13',
    title: 'Monothelitism',
    period: '638–681 AD',
    domain: 'Christology & Trinity',
    magisterialMilestone: 'Third Council of Constantinople (680–681 AD)',
    keyFigures: 'Patriarch Sergius I of Constantinople, Emperor Heraclius',
    theChallenge:
      'Seeking a political compromise with Monophysites, imperial authorities promoted Monothelitism—conceding that Christ had two natures, yet claiming He possessed only “one divine will,” leaving Him without a genuine human will.',
    churchResolution:
      'Heroically resisted by St. Maximus the Confessor (whose tongue and right hand were severed for the truth) and Pope St. Martin I (martyred in exile), the heresy was solemnly condemned at the Sixth Ecumenical Council (Constantinople III, 680–681) upon the dogmatic letter of Pope St. Agatho. Christ possesses two distinct natural wills—divine and human—with His human will freely and lovingly submitting to the Father’s will.',
    defenders: ['St. Maximus the Confessor', 'Pope St. Martin I', 'Pope St. Agatho', 'St. Sophronius of Jerusalem'],
    scriptureRefs: ['Luke 22:42', 'John 6:38', 'Hebrews 10:7'],
    catechismRefs: ['CCC 475'],
    modernEcho:
      'Fatalistic spirituality suggesting human free will must be crushed or erased in order to obey God.',
    apologeticReply:
      'In Gethsemane, Jesus prayed: “Not my will, but Yours be done” (Luke 22:42)—proving His human will was real and free. Christ healed Adam’s disobedient human will by offering His own human will in perfect filial love.'
  },
  {
    id: 'iconoclasm',
    eraId: 'councils',
    number: '14',
    title: 'Iconoclasm (Destruction of Sacred Images)',
    period: '726–787 AD',
    domain: 'Christology & Trinity',
    magisterialMilestone: 'Second Council of Nicaea (787 AD)',
    keyFigures: 'Emperors Leo III the Isaurian & Constantine V',
    theChallenge:
      'Byzantine emperors ordered the smashing of sacred icons and frescoes of Christ, Mary, and the Saints, charging that any religious image violated the Old Testament prohibition against graven idols (Exodus 20:4).',
    churchResolution:
      'Drawing on St. John Damascene’s treatises On the Divine Images and Pope Hadrian I’s letters, the Seventh Ecumenical Council (Nicaea II, 787) solemnly distinguished between latria (true worship/adoration owed to God alone) and proskynesis / dulia (respectful veneration paid to images, which passes directly to the person depicted). Because the invisible God took visible human flesh in Christ, depicting Him affirms the reality of the Incarnation.',
    defenders: ['St. John Damascene', 'Pope St. Gregory II', 'Pope Hadrian I', 'St. Theodore the Studite'],
    scriptureRefs: ['Colossians 1:15', 'Exodus 25:18–20', 'Numbers 21:8–9', '1 Kings 6:23–29'],
    catechismRefs: ['CCC 1159–1162', 'CCC 2129–2132'],
    modernEcho:
      'Persistent accusations that Catholics “worship statues” or commit idolatry by honoring crucifixes, icons, and images of Mary and the Saints.',
    apologeticReply:
      'God commanded cherubim statues on the Ark of the Covenant (Exodus 25:18) and the bronze serpent (Numbers 21:8)—forbidding idols treated as gods, not sacred reminders. Honoring a crucifix or icon of Christ no more worships wood and paint than kissing a photograph of your mother worships paper.'
  },

  // =========================================================================
  // ERA III: THE MEDIEVAL & SCHOLASTIC AGE (787–1517 AD)
  // =========================================================================
  {
    id: 'berengarian-eucharist',
    eraId: 'medieval',
    number: '15',
    title: 'The Berengarian Eucharistic Controversy',
    period: '1050–1215 AD',
    domain: 'Sacraments & Grace',
    magisterialMilestone: 'Roman Synods (1059, 1079) & Fourth Lateran Council (1215)',
    keyFigures: 'Berengar of Tours',
    theChallenge:
      'Berengar of Tours argued from a narrow sensory logic that because bread and wine still look, smell, and taste like bread and wine after consecration, no real substantial change occurs—reducing the Eucharist to a purely figurative or spiritual symbol.',
    churchResolution:
      'Refuted by Lanfranc of Bec and St. Guitmund of Aversa, Berengar’s error prompted Pope St. Gregory VII’s Roman Synod (1079) and the Fourth Lateran Council (1215) to articulate the term Transubstantiation—later expounded with luminous precision by St. Thomas Aquinas: at consecration, the entire substance of bread and wine is truly changed into the Body and Blood of Christ, while the outward appearances (accidents) remain.',
    defenders: ['Pope St. Gregory VII', 'Bl. Lanfranc of Canterbury', 'St. Thomas Aquinas'],
    scriptureRefs: ['John 6:51–58', 'Matthew 26:26–28', '1 Corinthians 11:27–29'],
    catechismRefs: ['CCC 1374–1377'],
    modernEcho:
      'Symbolic-only views of Holy Communion (“it’s just a memorial wafer”) and widespread misunderstanding of the Real Presence even among Christians.',
    apologeticReply:
      'In John 6, when shocked listeners asked how Jesus could give His flesh to eat, He did not soften His words into metaphor—He intensified them four times and let dissenters walk away. Transubstantiation preserves Christ’s plain words “This IS My Body” while recognizing that His presence is sacramental and real, not cannibalistic.'
  },
  {
    id: 'east-west-filioque-primacy',
    eraId: 'medieval',
    number: '16',
    title: 'The East-West Schism, Filioque & Papal Primacy',
    period: '1054–1439 AD',
    domain: 'Scripture & Authority',
    magisterialMilestone: 'Second Council of Lyon (1274) & Council of Florence (1439)',
    keyFigures: 'Patriarch Photius (9th c.), Patriarch Michael Cerularius (1054), Cardinal Humbert',
    theChallenge:
      'Centuries of political alienation, linguistic misunderstanding, and liturgical differences culminated in the 1054 mutual excommunications, disputing the Western Creed’s Filioque clause (“proceeds from the Father and the Son”) and the universal pastoral primacy of the Bishop of Rome.',
    churchResolution:
      'The Second Council of Lyon (1274) and Council of Florence (1439) carefully distinguished Greek and Latin theological phrasing—showing that “from the Father through the Son” (Greek) and “from the Father and the Son as one principle” (Latin) express the same orthodox Trinitarian faith—while reaffirming the universal primacy of St. Peter’s successor and respecting the full dignity of Eastern Catholic liturgical traditions. In 1965, Pope St. Paul VI and Patriarch Athenagoras lifted the 1054 mutual excommunications in pursuit of full communion.',
    defenders: ['St. Anselm of Canterbury', 'St. Thomas Aquinas', 'Pope Eugene IV', 'St. John Paul II (Ut Unum Sint)'],
    scriptureRefs: ['John 15:26', 'John 16:14–15', 'Matthew 16:18–19', 'Luke 22:31–32', 'John 21:15–17'],
    catechismRefs: ['CCC 246–248', 'CCC 882', 'CCC 838'],
    modernEcho:
      'Online debates between Catholics and Eastern Orthodox over whether the Filioque alters the Creed or whether Rome holds merely an honorary primacy rather than genuine pastoral jurisdiction.',
    apologeticReply:
      'The Father remains the sole ultimate source (monarchia) of the Trinity, yet Scripture calls the Spirit “the Spirit of the Son” (Gal 4:6) whom Christ Himself sends. Likewise, the early Fathers and Ecumenical Councils repeatedly appealed to Rome as the decisive center of unity—a service of love, not domination, that protects Eastern and Western Churches alike.'
  },
  {
    id: 'catharism-albigensianism',
    eraId: 'medieval',
    number: '17',
    title: 'Catharism (Albigensianism)',
    period: '12th–13th Centuries',
    domain: 'Faith & Reason',
    magisterialMilestone: 'Third & Fourth Lateran Councils (1179, 1215) & Mendicant Renewal',
    keyFigures: 'Albigensian Perfecti of Languedoc, Southern France',
    theChallenge:
      'Reviving ancient Manichaean dualism, the Cathars taught there were two equal eternal gods—a good God of pure spirit and an evil god who created the physical universe. Consequently they condemned marriage and childbirth as evil, rejected the Incarnation and all physical sacraments, and praised ritual starvation (endura) as liberation from the body.',
    churchResolution:
      'The Fourth Lateran Council (1215) solemnly defined that the one true God created both spiritual and material realms good from the beginning of time, and that evil is a corruption of free will, not a rival god. Spiritually, the heresy was conquered above all by the evangelical poverty, joyful love of creation, and tireless public preaching of St. Dominic de Guzmán (Order of Preachers) and St. Francis of Assisi.',
    defenders: ['St. Dominic de Guzmán', 'St. Francis of Assisi', 'Pope Innocent III', 'St. Anthony of Padua'],
    scriptureRefs: ['Genesis 1:31', '1 Timothy 4:3–4', 'John 1:3', 'Hebrews 13:4'],
    catechismRefs: ['CCC 285', 'CCC 290–291', 'CCC 299', 'CCC 385'],
    modernEcho:
      'Anti-natalist ideologies portraying human children as a burden on the planet, assisted suicide framed as “liberation from the body,” and pop dualism portraying God and Satan as equal cosmic opposites.',
    apologeticReply:
      'Satan is not God’s equal counterpart—he is a fallen creature completely subject to Divine Providence. Because God created the physical world good and became incarnate within it, marriage, family life, and embodied existence are sacred gifts.'
  },
  {
    id: 'wycliffism-hussitism',
    eraId: 'medieval',
    number: '18',
    title: 'Wycliffism & Hussitism',
    period: '1376–1418 AD',
    domain: 'Scripture & Authority',
    magisterialMilestone: 'Council of Constance (1414–1418)',
    keyFigures: 'John Wycliffe (England), Jan Hus (Bohemia)',
    theChallenge:
      'Reacting against late-medieval clerical corruption and the chaos of rival popes, Wycliffe and Hus denied Transubstantiation, rejected the visible hierarchical Church in favor of an invisible “church of the predestined only,” denied valid authority to any priest or ruler in mortal sin (reviving Donatism), and rejected clerical celibacy and papal authority.',
    churchResolution:
      'The Council of Constance (1414–1418) healed the Western Schism by uniting Christendom under one universally recognized Pope (Martin V) and condemned the doctrinal errors of Wycliffe and Hus—reaffirming that Christ established one visible, sacramental Church containing both wheat and weeds until the harvest, and that sacramental validity rests on Christ rather than human sinlessness.',
    defenders: ['Jean Gerson', 'Council of Constance', 'St. John of Capistrano'],
    scriptureRefs: ['Matthew 13:24–30', 'Matthew 16:18', 'Ephesians 4:4–6', '1 Timothy 3:15'],
    catechismRefs: ['CCC 770–771', 'CCC 827', 'CCC 1376'],
    modernEcho:
      'The claim that “the true Church is only an invisible fellowship of true believers” with no visible apostolic hierarchy, liturgy, or binding authority.',
    apologeticReply:
      'Jesus compared His Church to a “city set on a hill” (Matthew 5:14) and commanded disciples to “tell it to the Church” (Matthew 18:17)—you cannot take a dispute to an invisible abstraction. The Church is both spiritual and visible, just like the Incarnate Christ Himself.'
  },
  {
    id: 'conciliarism',
    eraId: 'medieval',
    number: '19',
    title: 'Conciliarism',
    period: '1378–1449 AD',
    domain: 'Scripture & Authority',
    magisterialMilestone: 'Council of Florence (1439), Fifth Lateran (1516) & Vatican I (1870)',
    keyFigures: 'Marsilius of Padua, Council of Basel faction',
    theChallenge:
      'During the Great Western Schism (when two and briefly three claimants disputed the papacy), radical Conciliarists argued that an Ecumenical Council is permanently superior in authority to the Pope and may judge, override, or depose a valid Roman Pontiff.',
    churchResolution:
      'While an emergency council rightly helped resolve a disputed papal election at Constance, the Councils of Florence (1439), Fifth Lateran (1516), and First Vatican (1870) definitively rejected permanent Conciliarism: a valid Ecumenical Council exists only in union with its head, the Bishop of Rome, to whom Christ directly entrusted the keys of universal governance.',
    defenders: ['Pope Eugene IV', 'St. Antoninus of Florence', 'Cardinal Juan de Torquemada', 'Pope Pius II'],
    scriptureRefs: ['Matthew 16:18–19', 'Luke 22:32', 'John 21:15–17'],
    catechismRefs: ['CCC 882–884'],
    modernEcho:
      'Proposals to turn the Catholic Church into a parliamentary democracy where national synods or majority polls can overturn universal Catholic dogma.',
    apologeticReply:
      'Bishops share collegial responsibility for the universal Church, yet a body cannot function without its head. Christ built His Church on the rock of Peter in communion with the Twelve—ensuring unity across every culture and century without surrendering truth to shifting political majorities.'
  },

  // =========================================================================
  // ERA IV: PROTESTANT REFORMATION & COUNTER-REFORMATION (1517–1648 AD)
  // =========================================================================
  {
    id: 'sola-scriptura',
    eraId: 'reformation',
    number: '20',
    title: 'Sola Scriptura (“Scripture Alone”) & Truncation of the Canon',
    period: '1517–1546 AD',
    domain: 'Scripture & Authority',
    magisterialMilestone: 'Council of Trent, Session IV (1546)',
    keyFigures: 'Martin Luther, Ulrich Zwingli, John Calvin',
    theChallenge:
      'Protestant reformers asserted that the Bible alone—apart from Sacred Tradition and an authoritative Church Magisterium—is the sole infallible rule of Christian faith, and removed seven Old Testament deuterocanonical books (Tobit, Judith, Wisdom, Sirach, Baruch, 1 & 2 Maccabees) that Christians had read in the Septuagint since the Apostolic Age.',
    churchResolution:
      'In Session IV (April 8, 1546), the Council of Trent solemnly reaffirmed the complete 73-book Biblical Canon first settled by the Councils of Rome (382), Hippo (393), and Carthage (397), and defined that Gospel truth is handed down through both Sacred Scripture and Sacred Tradition, safeguarded and authentically interpreted by the Living Magisterium.',
    defenders: ['St. Robert Bellarmine', 'St. Peter Canisius', 'St. John Fisher', 'St. Thomas More'],
    scriptureRefs: ['2 Thessalonians 2:15', '1 Timothy 3:15', '2 Peter 1:20', '2 Peter 3:16', 'Acts 8:30–31'],
    catechismRefs: ['CCC 80–85', 'CCC 120'],
    modernEcho:
      'The most common Protestant objection to Catholicism (“Show me where that is in the Bible alone!”), even as private interpretation has splintered Protestantism into tens of thousands of conflicting denominations.',
    apologeticReply:
      'Sola Scriptura is ironically nowhere taught in the Bible—in fact, St. Paul commands believers to “hold fast to the traditions you were taught, either by word of mouth or by letter” (2 Thess 2:15), and calls the Church “the pillar and bulwark of the truth” (1 Tim 3:15). Moreover, the Bible has no inspired table of contents: every Christian relies on the Catholic Church’s Sacred Tradition just to know which books belong in the New Testament.'
  },
  {
    id: 'sola-fide-justification',
    eraId: 'reformation',
    number: '21',
    title: 'Sola Fide (“Faith Alone”) & Imputed Justification',
    period: '1517–1547 AD',
    domain: 'Sacraments & Grace',
    magisterialMilestone: 'Council of Trent, Decree on Justification (Session VI, 1547)',
    keyFigures: 'Martin Luther, Philip Melanchthon, John Calvin',
    theChallenge:
      'Reformers taught that human nature is totally depraved, stripping away genuine free cooperation with grace, and defined justification as a purely external courtroom declaration (“snow covering a dunghill”) received by faith alone—separate from charity, interior sanctification, and obedience.',
    churchResolution:
      'In its magisterial Decree on Justification (1547), the Council of Trent affirmed that salvation begins entirely by God’s unmerited grace through Christ’s Passion—never earned by human works—yet grace does not merely cover sin externally: it truly cleanses, regenerates, and transforms the believer interiorly into a living child of God whose living faith works through love (Galatians 5:6).',
    defenders: ['Council of Trent', 'St. Robert Bellarmine', 'St. Francis de Sales', 'St. Charles Borromeo'],
    scriptureRefs: ['James 2:24', 'Galatians 5:6', '1 Corinthians 13:2', 'Matthew 25:31–46', 'Ephesians 2:8–10'],
    catechismRefs: ['CCC 1987–2011'],
    modernEcho:
      'Claims that Catholics try to “earn their way to heaven” or “add human works to Christ’s finished work on the Cross.”',
    apologeticReply:
      'The only place the exact phrase “faith alone” appears in the Bible is James 2:24—which explicitly says “a person is justified by works and NOT by faith alone!” Catholics never believe we earn initial grace; rather, Christ’s grace genuinely transforms us so that our love and obedience are His own Spirit bearing fruit inside us.'
  },
  {
    id: 'sacraments-mass-priesthood',
    eraId: 'reformation',
    number: '22',
    title: 'Rejection of the Seven Sacraments, Sacrificial Mass & Priesthood',
    period: '1520–1563 AD',
    domain: 'Sacraments & Grace',
    magisterialMilestone: 'Council of Trent (Sessions VII, XIII, XIV, XXII, XXIII)',
    keyFigures: 'Martin Luther, Ulrich Zwingli, John Calvin, Thomas Cranmer',
    theChallenge:
      'Reformers reduced the sacraments from seven to two (Baptism and Lord’s Supper), denied Transubstantiation, abolished sacramental Confession and the ministerial priesthood, and attacked the Holy Mass as allegedly “re-sacrificing Christ” in contradiction to Calvary.',
    churchResolution:
      'Across Sessions VII through XXIII, the Council of Trent solemnly defined all seven sacraments instituted by Christ, reaffirmed Transubstantiation, explained that the Holy Mass does NOT repeat or add to Calvary—rather it makes present in an unbloody sacramental manner the one eternal Sacrifice of the Cross—and upheld apostolic Holy Orders alongside the universal baptismal priesthood of all believers.',
    defenders: ['St. John Fisher', 'St. Edmund Campion', 'St. Peter Canisius', 'St. Ignatius of Loyola'],
    scriptureRefs: ['Luke 22:19–20', 'Malachi 1:11', 'John 20:21–23', 'James 5:14–15', '1 Corinthians 10:16–21'],
    catechismRefs: ['CCC 1210', 'CCC 1365–1377', 'CCC 1441–1445', 'CCC 1536–1547'],
    modernEcho:
      'Objections asking “Why confess to a priest instead of going straight to God?” or claiming the Catholic Mass repeats Jesus’ once-for-all sacrifice.',
    apologeticReply:
      'Christ died once for all on Calvary and never suffers again; the Mass re-presents that single eternal Sacrifice across time so its grace is applied to us today (CCC 1366–1367). And we confess to a priest precisely because Jesus Himself breathed the Holy Spirit on the Apostles and gave them the ministry of forgiving sins in His Name (John 20:23).'
  },
  {
    id: 'purgatory-saints-indulgences',
    eraId: 'reformation',
    number: '23',
    title: 'Denial of Purgatory, Indulgences & Intercession of the Saints',
    period: '1517–1563 AD',
    domain: 'Sacraments & Grace',
    magisterialMilestone: 'Council of Trent, Session XXV (1563)',
    keyFigures: 'Martin Luther, John Calvin',
    theChallenge:
      'Sparked initially by real abuses in preaching indulgences, reformers went beyond reform to reject Purgatory, prayers for the dead, and asking Mary and the Saints to pray for us—arguing that the Saints are unreachable or compete with Christ as “one mediator” (1 Timothy 2:5).',
    churchResolution:
      'The Council of Trent abolished all financial trafficking in indulgences while solemnly reaffirming Purgatory—the final cleansing of saved souls who die in God’s grace yet still need purification before entering heaven’s perfection (Rev 21:27)—and the Communion of Saints: asking our brothers and sisters alive in heaven to pray for us no more competes with Christ’s mediation than asking a friend on earth to pray for you.',
    defenders: ['St. Thomas More', 'St. Robert Bellarmine', 'St. Francis de Sales', 'St. Catherine of Genoa'],
    scriptureRefs: ['2 Maccabees 12:43–46', '1 Corinthians 3:13–15', 'Revelation 5:8', 'Revelation 21:27', 'Hebrews 12:1'],
    catechismRefs: ['CCC 956–958', 'CCC 1030–1032', 'CCC 1471–1479'],
    modernEcho:
      'Claims that Catholics “pray to dead people” or that Purgatory implies Jesus’ sacrifice on the Cross was insufficient.',
    apologeticReply:
      'The Saints in heaven are more alive in Christ than we are (Mark 12:27), and Revelation 5:8 explicitly shows them offering the prayers of the faithful before God’s throne. Likewise, Purgatory is not a “second chance” or a flaw in the Cross—it is the surgical mercy of Christ’s own Blood finishing the sanctification of souls already saved.'
  },

  // =========================================================================
  // ERA V: ENLIGHTENMENT, RATIONALISM & MODERNIST CRISES (1648–1965 AD)
  // =========================================================================
  {
    id: 'jansenism',
    eraId: 'modern',
    number: '24',
    title: 'Jansenism',
    period: '1640–1713 AD',
    domain: 'Sacraments & Grace',
    magisterialMilestone: 'Cum Occasione (1653) & Unigenitus (1713)',
    keyFigures: 'Cornelius Jansen (Augustinus), Port-Royal circle, Antoine Arnauld',
    theChallenge:
      'Under a stern, distorted reading of St. Augustine resembling Calvinism, Jansenists taught that grace is irresistible, that Christ died only for a tiny predestined elite, and that ordinary sinners should abstain for months or years from Holy Communion out of anxious fear of God.',
    churchResolution:
      'Popes Innocent X (Cum Occasione, 1653) and Clement XI (Unigenitus, 1713) condemned Jansenism’s five core propositions—affirming that God desires the salvation of all humanity, offers sufficient grace to every soul, and preserves real human freedom. Pastorally, Jansenism’s cold rigorism was melted by devotion to the Sacred Heart of Jesus (revealed to St. Margaret Mary Alacoque), the gentle moral theology of St. Alphonsus Liguori, and Pope St. Pius X’s call to frequent Holy Communion.',
    defenders: ['Pope Innocent X', 'Pope Clement XI', 'St. Vincent de Paul', 'St. Alphonsus Liguori', 'St. Margaret Mary Alacoque'],
    scriptureRefs: ['1 Timothy 2:4', 'Matthew 11:28–30', 'John 3:16–17'],
    catechismRefs: ['CCC 1742', 'CCC 2002', 'CCC 1388–1389'],
    modernEcho:
      'Scrupulosity that views God primarily as an angry judge waiting to trap believers, or avoiding the Eucharist because one feels “not saintly enough yet.”',
    apologeticReply:
      'The Eucharist is not a prize for the perfect—it is medicine and daily bread for sinners striving in grace. As St. Alphonsus Liguori and the Sacred Heart remind us, Christ’s mercy is infinitely greater than our weakness.'
  },
  {
    id: 'enlightenment-rationalism-deism',
    eraId: 'modern',
    number: '25',
    title: 'Enlightenment Rationalism, Deism & Gallicanism',
    period: '1700–1870 AD',
    domain: 'Faith & Reason',
    magisterialMilestone: 'First Vatican Council — Dei Filius & Pastor Aeternus (1870)',
    keyFigures: 'Voltaire, David Hume, secularist statesmen & Gallican nationalists',
    theChallenge:
      'Enlightenment rationalists reduced God to a distant clockmaker (Deism) or rejected miracles and Revelation as irrational superstition, while European monarchs and liberal states claimed authority over local Catholic bishops (Gallicanism and Febronianism), seeking to sever national churches from Rome.',
    churchResolution:
      'The First Vatican Council (1869–1870) responded with two landmark constitutions: Dei Filius defined the unbreakable harmony of Faith and Reason—teaching that God can be known with certainty by natural reason while Revelation elevates reason without ever contradicting it—and Pastor Aeternus solemnly defined Papal Primacy of universal jurisdiction and Papal Infallibility when the Pope defines a doctrine of faith or morals ex cathedra.',
    defenders: ['Bl. Pope Pius IX', 'St. John Henry Newman', 'Pope Leo XIII (Aeterni Patris)'],
    scriptureRefs: ['Romans 1:19–20', 'Wisdom 13:1–9', 'Luke 22:31–32', 'Matthew 16:18–19'],
    catechismRefs: ['CCC 36', 'CCC 159', 'CCC 882', 'CCC 891'],
    modernEcho:
      'Misconceptions that Papal Infallibility means the Pope is sinless or infallible in every casual interview, or that faith requires “turning off your brain.”',
    apologeticReply:
      'Papal Infallibility is a negative protection promised by Christ (Luke 22:32), not personal sinlessness—it applies only when the Pope formally defines a binding doctrine of faith or morals for the whole Church. And Catholicism has always championed reason: truth cannot contradict truth.'
  },
  {
    id: 'modernism-crisis',
    eraId: 'modern',
    number: '26',
    title: 'Modernism (The “Synthesis of All Heresies”)',
    period: '1890–1914 AD',
    domain: 'Scripture & Authority',
    magisterialMilestone: 'Pascendi Dominici Gregis & Lamentabili Sane (1907); Dei Verbum (1965)',
    keyFigures: 'Alfred Loisy, George Tyrrell',
    theChallenge:
      'Absorbing agnostic philosophy and skeptical biblical criticism, Modernists claimed that God cannot be known objectively, that dogmas are merely changeable poetic symbols of inner religious feeling, that Christ’s miracles and bodily Resurrection were pious myths, and that the Church’s truths must evolve to match each era’s secular spirit.',
    churchResolution:
      'Pope St. Pius X exposed the entire system in Pascendi Dominici Gregis (1907), calling Modernism “the synthesis of all heresies,” while G.K. Chesterton defended historic orthodoxy with brilliant wit in Orthodoxy (1908). Later, Vatican II’s Dei Verbum (1965) harmonized healthy historical-critical scholarship with unshakable fidelity to the historicity of the Gospels and the unchanging Deposit of Faith.',
    defenders: ['Pope St. Pius X', 'G.K. Chesterton', 'St. John Henry Newman (Development of Doctrine)', 'Vatican II (Dei Verbum)'],
    scriptureRefs: ['1 Corinthians 15:14–17', 'Hebrews 13:8', '2 Peter 1:16', 'Jude 1:3'],
    catechismRefs: ['CCC 66', 'CCC 88', 'CCC 107', 'CCC 126'],
    modernEcho:
      'Claims that the Resurrection was merely a “spiritual metaphor,” or calls for the Church to “update” core dogmas of faith and morals to conform to passing cultural trends.',
    apologeticReply:
      'True development of doctrine—like an acorn growing into an oak—deepens our understanding of the same unchanging truth; Modernism turns an oak into something else entirely. As St. Paul wrote, “If Christ has not been raised, our faith is in vain” (1 Cor 15:14).'
  },
  {
    id: 'atheistic-materialism-totalitarianism',
    eraId: 'modern',
    number: '27',
    title: 'Atheistic Materialism, Marxism & Totalitarian Statism',
    period: '1848–1991 AD',
    domain: 'Moral & Human Dignity',
    magisterialMilestone: 'Rerum Novarum (1891), Mit brennender Sorge & Divini Redemptoris (1937)',
    keyFigures: 'Karl Marx, Friedrich Nietzsche, 20th-century Fascist & Communist regimes',
    theChallenge:
      'Modern materialist ideologies reduced human beings to economic cogs or racial biology, dismissed faith as an “opiate of the people,” and claimed absolute state ownership over conscience, education, property, and life—unleashing the bloodiest persecutions in human history.',
    churchResolution:
      'Beginning with Pope Leo XIII’s Rerum Novarum (1891), Pope Pius XI’s twin 1937 encyclicals condemning both Nazi racial paganism (Mit brennender Sorge) and atheistic Communism (Divini Redemptoris), and culminating in Pope St. John Paul II’s Centesimus Annus (1991), the Church articulated Catholic Social Teaching grounded in the inviolable dignity of every person made in the Image of God, the priority of the family, subsidiarity, and solidarity.',
    defenders: ['Pope Leo XIII', 'Pope Pius XI', 'St. Maximilian Kolbe', 'St. Edith Stein', 'Pope St. John Paul II'],
    scriptureRefs: ['Genesis 1:27', 'Acts 5:29', 'Matthew 22:21', 'Galatians 3:28'],
    catechismRefs: ['CCC 1928–1942', 'CCC 2242', 'CCC 2425'],
    modernEcho:
      'Ideologies that reduce human worth to productivity, class identity, or state utility, or restrict religious freedom to the private interior of church buildings.',
    apologeticReply:
      'Because human rights come from God—not from any government—the State exists to serve the human person and family, never to replace God or coerce conscience. Every human being has infinite dignity before they ever produce a single economic unit.'
  },

  // =========================================================================
  // ERA VI: POST-VATICAN II TO THE PRESENT TIME (1965–PRESENT)
  // =========================================================================
  {
    id: 'moral-relativism',
    eraId: 'present',
    number: '28',
    title: 'Moral Relativism & Conscience Detached from Truth',
    period: '1965–Present',
    domain: 'Moral & Human Dignity',
    magisterialMilestone: 'Veritatis Splendor (1993) & Pope Benedict XVI’s Regensburg / 2005 Homily',
    keyFigures: 'Proportionalism, consequentialism, and postmodern secular relativism',
    theChallenge:
      'Contemporary culture—and even some dissenting theologians—adopted a “dictatorship of relativism” asserting there are no objective moral absolutes or intrinsically evil acts, redefining conscience as a sovereign license to invent one’s own personal truth (“my truth vs. your truth”).',
    churchResolution:
      'In Veritatis Splendor (1993), Pope St. John Paul II decisively answered proportionalism and moral relativism: genuine human freedom is not the power to do whatever we please, but the power to do what is genuinely good and true. Conscience does not manufacture moral law—it is the sacred inner witness that applies God’s objective Natural and Divine Law to concrete choices.',
    defenders: ['Pope St. John Paul II', 'Pope Benedict XVI', 'Servant of God Elizabeth Anscombe'],
    scriptureRefs: ['John 8:31–32', 'Romans 2:14–15', 'Romans 3:8', 'Isaiah 5:20'],
    catechismRefs: ['CCC 1755–1756', 'CCC 1782–1785', 'CCC 1954–1960'],
    modernEcho:
      'Everyday slogans like “Who are you to judge?”, “If it feels right and hurts no one, it’s good,” or “Do evil if it produces a good outcome.”',
    apologeticReply:
      'Relativism refutes itself the moment someone asks: “Is the claim ‘there is no absolute truth’ itself absolutely true?” Without objective moral truth anchored in God, justice collapses into whoever holds the most power. Truth is not the enemy of freedom—truth is what sets freedom free.'
  },
  {
    id: 'life-marriage-anthropology',
    eraId: 'present',
    number: '29',
    title: 'Assaults on Human Life, Marriage & Embodied Anthropology',
    period: '1968–Present',
    domain: 'Moral & Human Dignity',
    magisterialMilestone: 'Humanae Vitae (1968), Evangelium Vitae (1995) & Dignitas Infinita (2024)',
    keyFigures: 'The Sexual Revolution, utilitarian bioethics, and neo-Gnostic gender ideology',
    theChallenge:
      'Since 1968, secular bioethics and cultural ideologies have severed conjugal love from openness to new life, normalized abortion and euthanasia as “healthcare,” redefined marriage, and revived an ancient Gnostic split separating the human self from our biological reality as male and female.',
    churchResolution:
      'Prophetically anticipated by Pope St. Paul VI in Humanae Vitae (1968), articulated positively in Pope St. John Paul II’s Theology of the Body and Evangelium Vitae (1995), and reaffirmed in the Vatican’s Dignitas Infinita (2024), the Church defends the inviolable sanctity of every human life from conception to natural death and proclaims the goodness of the human person as an indivisible unity of body and soul created male and female.',
    defenders: ['Pope St. Paul VI', 'Pope St. John Paul II', 'St. Teresa of Calcutta', 'Dicastery for the Doctrine of the Faith'],
    scriptureRefs: ['Genesis 1:27', 'Psalm 139:13–16', 'Matthew 19:4–6', '1 Corinthians 6:19–20'],
    catechismRefs: ['CCC 2270–2279', 'CCC 2331–2335', 'CCC 2366–2372'],
    modernEcho:
      'Cultural pressure portraying Catholic sexual and pro-life ethics as outdated, uncompassionate, or hostile to human flourishing.',
    apologeticReply:
      'Embryology itself confirms that a distinct, living human organism begins at conception; defending the unborn, the elderly, and the family is the ultimate defense of the vulnerable. And every prophecy in Humanae Vitae—rising family breakdown, objectification of women, and demographic collapse—has proven strikingly true.'
  },
  {
    id: 'new-atheism-scientism',
    eraId: 'present',
    number: '30',
    title: 'New Atheism, Scientism & the Faith-vs.-Science Myth',
    period: '1998–Present',
    domain: 'Faith & Reason',
    magisterialMilestone: 'Fides et Ratio (1998) & Contemporary Catholic Philosophy of Science',
    keyFigures: 'New Atheist polemicists & materialist scientism',
    theChallenge:
      'Scientism claims that empirical physics and evolutionary biology are the only valid sources of knowledge and that modern science has rendered God an obsolete “God of the gaps” while painting the Catholic Church as a historic enemy of scientific discovery.',
    churchResolution:
      'In Fides et Ratio (1998), Pope St. John Paul II celebrated faith and reason as “the two wings on which the human spirit rises to the contemplation of truth.” Historically and philosophically, the Church founded the university system and produced giants like Fr. Gregor Mendel (genetics) and Fr. Georges Lemaître (the Big Bang theory). Science investigates how physical nature operates; philosophy and theology answer why anything exists at all instead of nothing.',
    defenders: ['Pope St. John Paul II', 'Pope Benedict XVI', 'Fr. Georges Lemaître', 'Fr. Robert Spitzer', 'Bishop Robert Barron'],
    scriptureRefs: ['Psalm 19:1', 'Wisdom 11:20', 'John 1:1–3', 'Romans 1:20'],
    catechismRefs: ['CCC 159', 'CCC 283–284', 'CCC 31–36'],
    modernEcho:
      'Viral claims that “science disproved God,” “the Big Bang removes the need for a Creator,” or “you must choose between evolution and Genesis.”',
    apologeticReply:
      'Scientism fails its own test: the statement “only empirically measurable things are true” cannot itself be measured in a laboratory! Far from competing with science, the Catholic doctrine of creation—that the universe was made by the Divine Logos—is the very soil in which modern empirical science was born.'
  },
  {
    id: 'religious-indifferentism',
    eraId: 'present',
    number: '31',
    title: 'Religious Indifferentism & Pluralistic Syncretism',
    period: '1980s–Present',
    domain: 'Christology & Trinity',
    magisterialMilestone: 'Dominus Iesus (2000) & Lumen Gentium 14–16',
    keyFigures: 'Theological pluralism and secular indifferentism',
    theChallenge:
      'Responding to global religious diversity, pluralistic theories argued that Jesus Christ is merely one limited historical manifestation of the divine among many equally valid saviors, and that all religions are interchangeable paths up the same mountain, making evangelization unnecessary.',
    churchResolution:
      'In the landmark declaration Dominus Iesus (2000)—approved by Pope St. John Paul II and drafted by Cardinal Joseph Ratzinger—the Church balanced genuine respect for every ray of truth and goodness in other traditions (Nostra Aetate) with the unequivocal proclamation that Jesus Christ is the sole, definitive, universal Savior of all humanity, and that the fullness of His means of salvation subsists in the Catholic Church.',
    defenders: ['Pope St. John Paul II', 'Pope Benedict XVI (Cardinal Ratzinger)', 'Vatican II (Lumen Gentium & Ad Gentes)'],
    scriptureRefs: ['John 14:6', 'Acts 4:12', '1 Timothy 2:5–6', 'Matthew 28:18–20'],
    catechismRefs: ['CCC 816', 'CCC 843', 'CCC 846–848'],
    modernEcho:
      'The popular refrain “All religions basically teach the same thing—it doesn’t matter what you believe as long as you’re sincere.”',
    apologeticReply:
      'Major religions make mutually contradictory claims about who God is and who Jesus is—they cannot all be simultaneously true on points where they directly disagree. Honoring every person’s dignity and conscience never means abandoning Christ’s own claim: “I am the Way, and the Truth, and the Life” (John 14:6).'
  },
  {
    id: 'digital-age-ai-nihilism',
    eraId: 'present',
    number: '32',
    title: 'Digital Post-Truth, Algorithmic Dehumanization & Spiritual Nihilism',
    period: '2010s–Present',
    domain: 'Faith & Reason',
    magisterialMilestone: 'Antiqua et Nova (2025) & Global Eucharistic Renewal',
    keyFigures: 'Technocratic transhumanism, algorithmic attention economies, and virtual escapism',
    theChallenge:
      'The hyper-digital era tempts humanity to equate human intelligence with statistical computation, substitute disembodied screens for real sacramental community, drown truth in outrage algorithms, and seek technological immortality (transhumanism) apart from God.',
    churchResolution:
      'In Antiqua et Nova (January 2025)—the Vatican’s doctrinal Note on the Relationship Between Artificial Intelligence and Human Intelligence—the Church reaffirmed that human intelligence is relational, embodied, moral, and ordered to truth and love, never reducible to computation. Technology must remain a humble instrument ordered to human dignity, authentic community, and the incarnational worship of the living God.',
    defenders: ['Dicastery for the Doctrine of the Faith', 'Pope Francis', 'Pope Leo XIV', 'St. Carlo Acutis'],
    scriptureRefs: ['Psalm 8:4–6', 'John 1:14', 'Romans 12:2', 'Philippians 4:8'],
    catechismRefs: ['CCC 1704–1706', 'CCC 2293–2294', 'CCC 2493–2499'],
    modernEcho:
      'Claims that AI makes the human soul obsolete, loneliness fueled by virtual substitutes for parish life, and cynicism that truth can no longer be known in an age of deepfakes.',
    apologeticReply:
      'A machine can process symbols, yet it can never love, suffer, repent, freely choose the good, or encounter the Living God. Like St. Carlo Acutis—who used digital tools to lead souls straight back to the Real Presence in the Eucharist—Catholics harness technology without ever letting it replace incarnational presence and eternal truth.'
  }
];

export const GREAT_CATHOLIC_APOLOGISTS: GreatApologist[] = [
  {
    id: 'justin-martyr',
    name: 'St. Justin Martyr',
    era: 'Early Church',
    dates: 'c. 100–165 AD',
    title: 'First Philosopher-Apologist & Martyr',
    landmarkWork: 'First Apology & Dialogue with Trypho',
    contribution:
      'Addressed the Roman Emperor Antoninus Pius directly to defend Christians against pagan slander, leaving the earliest detailed eyewitness account of Sunday Catholic Mass (c. 155 AD) and articulating the “seeds of the Word” (Logos Spermatikos) present in honest human reason.',
    signatureQuote:
      'Whatever things were rightly said among all men are the property of us Christians, for we worship and love the Word who is from the unbegotten and ineffable God.'
  },
  {
    id: 'irenaeus',
    name: 'St. Irenaeus of Lyons',
    era: 'Early Church',
    dates: 'c. 130–202 AD',
    title: 'Doctor of Unity & Refuter of Gnosticism',
    landmarkWork: 'Adversus Haereses (Against Heresies)',
    contribution:
      'Disciple of St. Polycarp (who knew St. John the Apostle), Irenaeus dismantled Gnostic dualism by demonstrating the unity of Scripture, the fourfold Gospel, and unbroken Apostolic Succession anchored in the Church of Rome.',
    signatureQuote:
      'With this Church [Rome], because of its superior origin, all the Churches must agree—that is, all the faithful in the whole world.'
  },
  {
    id: 'athanasius',
    name: 'St. Athanasius of Alexandria',
    era: 'Ecumenical Councils',
    dates: 'c. 296–373 AD',
    title: 'Pillar of the Church & Champion of Nicaea',
    landmarkWork: 'On the Incarnation & Orations Against the Arians',
    contribution:
      'Endured seventeen years across five imperial exiles rather than compromise a single Greek letter (homoousios) of Christ’s full divinity, safeguarding the Nicene Creed for all future generations.',
    signatureQuote:
      'The Son of God became man so that we might become god [partakers of the divine nature].'
  },
  {
    id: 'augustine',
    name: 'St. Augustine of Hippo',
    era: 'Ecumenical Councils',
    dates: '354–430 AD',
    title: 'Doctor of Grace',
    landmarkWork: 'Confessions & The City of God',
    contribution:
      'Answered pagan accusations after the fall of Rome, refuted Manichaeism, Donatism, and Pelagianism, and shaped fifteen centuries of Western theology on grace, sacramental validity, and history.',
    signatureQuote:
      'You have made us for Yourself, O Lord, and our heart is restless until it rests in You.'
  },
  {
    id: 'thomas-aquinas',
    name: 'St. Thomas Aquinas',
    era: 'Medieval Age',
    dates: '1225–1274',
    title: 'The Angelic Doctor',
    landmarkWork: 'Summa Theologiae & Summa Contra Gentiles',
    contribution:
      'Synthesized Aristotelian philosophy with Sacred Scripture and the Church Fathers, articulating the Five Ways to demonstrate God’s existence by reason, Transubstantiation, and natural moral law while always stating opponents’ strongest objections fairly before answering them.',
    signatureQuote:
      'Grace does not destroy nature, but perfects it.'
  },
  {
    id: 'robert-bellarmine',
    name: 'St. Robert Bellarmine',
    era: 'Reformation',
    dates: '1542–1621',
    title: 'Doctor of Controversies',
    landmarkWork: 'Disputationes de Controversiis',
    contribution:
      'Produced the definitive, encyclopedic Counter-Reformation defense of Scripture and Tradition, justification, the seven sacraments, and papal primacy—winning admiration even from opponents for his fairness and scholarly rigor.',
    signatureQuote:
      'To seek truth without bitterness and defend the Church with serene clarity is the highest charity toward those in error.'
  },
  {
    id: 'john-henry-newman',
    name: 'St. John Henry Newman',
    era: 'Modern Age',
    dates: '1801–1890',
    title: 'Doctor of Conscience & Doctrinal Development',
    landmarkWork: 'An Essay on the Development of Christian Doctrine & Apologia Pro Vita Sua',
    contribution:
      'Brilliant Oxford scholar who studied his way through the Church Fathers into full Catholic communion in 1845, illuminating how authentic Catholic dogmas develop organically from Apostolic roots without ever changing substance.',
    signatureQuote:
      'To be deep in history is to cease to be a Protestant.'
  },
  {
    id: 'gk-chesterton',
    name: 'G.K. Chesterton',
    era: 'Modern Age',
    dates: '1874–1936',
    title: 'Apostle of Common Sense & Joyful Orthodoxy',
    landmarkWork: 'Orthodoxy & The Everlasting Man',
    contribution:
      'Dismantled modern materialism, eugenics, relativism, and scientism with sparkling paradox, humor, and common sense—showing how every modern heresy is merely a single Christian truth gone mad in isolation.',
    signatureQuote:
      'The Christian ideal has not been tried and found wanting; it has been found difficult and left untried.'
  },
  {
    id: 'benedict-xvi',
    name: 'Pope Benedict XVI (Joseph Ratzinger)',
    era: 'Present Day',
    dates: '1927–2022',
    title: 'Cooperator of the Truth',
    landmarkWork: 'Introduction to Christianity, Jesus of Nazareth & Dominus Iesus',
    contribution:
      'Confronted modern secularism, relativism, and skeptical biblical reductionism with luminous scholarship, proving that Christian faith is the religion of the Logos—creative Reason united with self-giving Love.',
    signatureQuote:
      'Being Christian is not the result of an ethical choice or a lofty idea, but the encounter with an event, a person, which gives life a new horizon and a decisive direction.'
  }
];

export const APOLOGETICS_PILLARS: Array<{
  number: string;
  title: string;
  scripture: string;
  principle: string;
}> = [
  {
    number: '01',
    title: 'Truth Spoken in Gentleness and Reverence',
    scripture: '1 Peter 3:15–16',
    principle:
      'Catholic apologetics is never about winning an argument while losing a soul. St. Peter commands us to give a clear reason for our hope “with gentleness and reverence,” remembering that conversion is always the work of grace.'
  },
  {
    number: '02',
    title: 'Harmony of Scripture, Tradition & Magisterium',
    scripture: '2 Thessalonians 2:15 · CCC 95',
    principle:
      'Sacred Scripture, Sacred Tradition, and the Living Magisterium are a three-legged stool: none can stand without the others, and together under the Holy Spirit they keep the Gospel intact across two thousand years.'
  },
  {
    number: '03',
    title: 'Every Heresy Isolates Half a Truth',
    scripture: 'Ephesians 4:14–15',
    principle:
      'From Gnosticism to Modernism, heresies almost always overemphasize one real truth (God’s unity, Christ’s divinity, faith, or freedom) while amputating its balancing truth. Catholic orthodoxy preserves the full “both/and” symphony of Revelation.'
  },
  {
    number: '04',
    title: 'Steelman Before Answering (Method of St. Thomas Aquinas)',
    scripture: 'Proverbs 18:13',
    principle:
      '“Steelmanning” is the opposite of building a “strawman”: instead of attacking a weak or distorted caricature of someone’s view, you first state their objection in its strongest, fairest, and most charitable form—so clearly that they agree you understood them. St. Thomas Aquinas modeled this in the Summa Theologiae by always presenting the best objections against the Faith first before giving the Church’s answer, so truth persuades through clarity and charity rather than debate tricks.'
  }
];
