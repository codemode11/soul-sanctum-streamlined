import { hydrateEntries, type CatholicHistoryEntry, type RawHistoryTuple } from './types';

const Q3_RAW: RawHistoryTuple[] = [
  // ===================== JULY (31 days) =====================
  {
    m: 7, d: 1, y: 1681, cat: 'Saints & Martyrs',
    title: 'Martyrdom of St. Oliver Plunkett, Primate of All Ireland',
    loc: 'Tyburn, London, England',
    figs: ['St. Oliver Plunkett'],
    summary: 'Archbishop of Armagh St. Oliver Plunkett was falsely accused during the anti-Catholic Titus Oates plot and executed at Tyburn, becoming the last Catholic martyr put to death in England.',
    context: 'Shepherding Irish Catholics through harsh penal laws by hiding in woods, confirming tens of thousands, and establishing schools open to both Catholics and Protestants, Plunkett was dragged to London for a rigged trial. On the scaffold he forgave every false witness and prayed for peace across Ireland and Britain.',
    relevance: 'Honored as patron of peace and reconciliation in Ireland, St. Oliver Plunkett models unshakeable gentleness and forgiveness in the face of slander and political injustice.',
    reel: 'Contrast misty Irish stone ruins with the serene dignity of Archbishop Plunkett’s scaffold prayer of pardon.'
  },
  {
    m: 7, d: 2, y: 1850, cat: 'Popes & Magisterium',
    title: 'Feast of the Precious Blood Tradition and Sacred Heart Devotion',
    loc: 'Rome, Italy',
    figs: ['Blessed Pope Pius IX', 'St. Gaspar del Bufalo'],
    summary: 'In 1849–1850, Blessed Pope Pius IX established the universal Feast of the Most Precious Blood of Jesus in July, dedicating the entire month to Christ’s redemptive sacrifice.',
    context: 'Forced into exile at Gaeta during the Roman Revolution of 1849, Pius IX vowed to extend the Feast of the Precious Blood—championed by St. Gaspar del Bufalo—to the universal Church upon peace returning to Rome. Though integrated into Corpus Christi in 1969, July remains traditionally dedicated to the Precious Blood.',
    relevance: 'Devotion to the Precious Blood deepens gratitude for the price Christ paid for every human soul, grounding Catholic spirituality in the Eucharist and mercy.',
    reel: 'Focus on crimson stained glass illuminating a golden chalice elevated during July Mass.'
  },
  {
    m: 7, d: 3, y: 72, cat: 'Missions & Orders',
    title: 'Traditional Martyrdom of St. Thomas the Apostle in India',
    loc: 'Mylapore (Chennai), India',
    figs: ['St. Thomas the Apostle'],
    summary: 'The Apostle who cried “My Lord and my God!” carried the Gospel all the way to India’s Malabar Coast and sealed his witness with martyrdom at Mylapore, birthing the St. Thomas Christians.',
    context: 'Arriving in Kerala around 52 AD along ancient Roman-Indian spice trade routes, St. Thomas founded seven churches whose vibrant Catholic heirs—the Syro-Malabar and Syro-Malankara Churches—still flourish two millennia later. His relics were translated to Edessa on July 3, anchoring his universal feast day.',
    relevance: 'St. Thomas’s journey proves Christianity reached India centuries before most of Europe—and encourages every honest doubter that bringing questions to Jesus leads to the highest confession of faith.',
    reel: 'Trace the ancient monsoon sea route from Judea to Kerala’s green coast and St. Thomas Mount in Chennai.'
  },
  {
    m: 7, d: 4, y: 1925, cat: 'Saints & Martyrs',
    title: 'Death of St. Pier Giorgio Frassati, Mountaineer and “Man of the Eight Beatitudes”',
    loc: 'Turin, Italy',
    figs: ['St. Pier Giorgio Frassati'],
    summary: 'Athletic twenty-four-year-old university student Pier Giorgio Frassati died of polio contracted while secretly serving Turin’s poorest slums—leaving his stunned wealthy parents to see thousands of poor mourners line the streets.',
    context: 'Climbing Alpine peaks with his friends while carrying a rosary, climbing out of bed early for daily Mass and Eucharistic adoration, and giving away his bus fare and winter coat to destitute families, Pier Giorgio wrote his motto on his last mountain photo: “Verso l’alto!” (“To the heights!”). Canonized in 2025.',
    relevance: 'Pier Giorgio destroys the caricature that saints are gloomy or detached; his love for friendship, mountains, pranks, social justice, and daily Communion makes him the electrifying patron of young adults.',
    reel: 'Sweep across sunlit Italian Alps with Pier Giorgio’s handwritten “Verso l’alto!” transitioning into Turin’s crowded funeral procession.'
  },
  {
    m: 7, d: 5, y: 1539, cat: 'Missions & Orders',
    title: 'Death of St. Anthony Mary Zaccaria, Pioneer of Forty Hours Eucharistic Devotion',
    loc: 'Cremona, Italy',
    figs: ['St. Anthony Mary Zaccaria'],
    summary: 'At just thirty-six, physician turned priest St. Anthony Mary Zaccaria died after founding the Barnabite Fathers and popularizing the Forty Hours Devotion of continuous Eucharistic Adoration.',
    context: 'Shocked by moral apathy in Renaissance Milan, Zaccaria rang church bells every Friday at 3:00 p.m. to remember Christ’s death, organized laypeople alongside clergy for parish renewal, and introduced solemn Forty Hours Adoration in honor of the forty hours Christ lay in the tomb.',
    relevance: 'Modern Eucharistic Adoration chapels and national Eucharistic revivals owe a huge debt to this energetic young doctor-priest who put Christ in the monstrance at the center of city life.',
    reel: 'Show a blazing baroque golden monstrance illuminated by forty beeswax candles in a quiet Renaissance Milan chapel.'
  },
  {
    m: 7, d: 6, y: 1535, cat: 'Saints & Martyrs',
    title: 'Martyrdom of St. Thomas More, “The King’s Good Servant, But God’s First”',
    loc: 'Tower Hill, London, England',
    figs: ['St. Thomas More', 'King Henry VIII'],
    summary: 'Former Lord Chancellor of England St. Thomas More was beheaded at Tower Hill for refusing to swear the Oath of Supremacy against his Catholic conscience and Christ’s authority over His Church.',
    context: 'Brilliant humanist author of Utopia, devoted father, and incorruptible jurist, More remained silent under intense royal pressure until convicted on perjured testimony. Joking gently with his executioner as he mounted the unsteady scaffold, he died smiling for the freedom of the Church and the primacy of conscience.',
    relevance: 'Proclaimed patron of statesmen and politicians in 2000, St. Thomas More challenges every public leader and professional never to trade integrity or truth for career survival.',
    reel: 'Frame the dark stone arch of the Tower of London with More’s immortal final sentence rendered in bold serif.'
  },
  {
    m: 7, d: 7, y: 2007, cat: 'Popes & Magisterium',
    title: 'Pope Benedict XVI Issues Summorum Pontificum on Liturgical Heritage',
    loc: 'Vatican City',
    figs: ['Pope Benedict XVI'],
    summary: 'Pope Benedict XVI promulgated the motu proprio Summorum Pontificum, affirming the organic continuity of the Roman Rite and stating that “what earlier generations held as sacred remains sacred and great for us too.”',
    context: 'Seeking reconciliation and deeper liturgical reverence across the Church, Benedict XVI broadened access to the 1962 Roman Missal alongside the post-Vatican II Roman Missal, encouraging mutual enrichment in beauty, silence, and awe during Holy Mass.',
    relevance: 'Whatever form of the Roman Rite Catholics attend today, Benedict XVI’s enduring principle—that sacred liturgy belongs to God and demands reverence, beauty, and continuity—guides liturgical renewal.',
    reel: 'Show solemn incense rising through shafts of cathedral light above an altar adorned with beeswax candles.'
  },
  {
    m: 7, d: 8, y: 1153, cat: 'Popes & Magisterium',
    title: 'Death of Blessed Pope Eugene III, Cistercian Disciple of St. Bernard',
    loc: 'Tivoli, Italy',
    figs: ['Blessed Pope Eugene III', 'St. Bernard of Clairvaux'],
    summary: 'Humble Cistercian monk Bernardo Pignatelli died as Blessed Pope Eugene III after receiving St. Bernard’s classic treatise On Consideration warning popes to guard daily contemplation amid administration.',
    context: 'Shocked to be elected pope straight from a quiet monastery outside Rome in 1145, Eugene III asked his spiritual father St. Bernard of Clairvaux for guidance. Bernard’s resulting five-book masterpiece warned every future church leader against drowning in busyness at the expense of prayer.',
    relevance: 'Bernard’s counsel to Eugene III—never become a “canal” that empties itself out without first being a “reservoir” filled by prayer—is essential survival wisdom for every modern Christian leader.',
    reel: 'Contrast a bustling medieval Roman chancery desk with quiet monastic water flowing into a stone cloister fountain.'
  },
  {
    m: 7, d: 9, y: 1900, cat: 'Saints & Martyrs',
    title: 'Martyrdom of St. Augustine Zhao Rong and the 120 Martyrs of China',
    loc: 'Taiyuan & Across China',
    figs: ['St. Augustine Zhao Rong', 'St. Gregory Grassi', 'St. Anna Wang'],
    summary: 'During the 1900 Boxer Uprising—commemorated with martyrs spanning 1648–1930—thousands of Chinese laypeople, catechists, children, and missionaries died singing hymns rather than trampling the cross.',
    context: 'Among the 120 canonized by St. John Paul II in 2000 were fourteen-year-old St. Anna Wang, who cried “The door of heaven is open to all!” before the sword, and St. Augustine Zhao Rong, a former imperial soldier converted by the gentle patience of a bishop he once escorted to prison.',
    relevance: 'The Chinese martyrs remind the global Church to pray fervently for faithful Chinese Catholics today—and prove the Gospel has deep, blood-sealed roots in Chinese soil.',
    reel: 'Pair glowing red-and-gold lanterns over quiet Chinese hills with the fearless testimony of fourteen-year-old St. Anna Wang.'
  },
  {
    m: 7, d: 10, y: 1860, cat: 'Saints & Martyrs',
    title: 'Martyrdom of the Eleven Martyrs of Damascus Inside Their Franciscan Church',
    loc: 'Damascus, Syria',
    figs: ['St. Manuel Ruiz', 'St. Francis Massabki', 'St. Abdel Mooti Massabki', 'St. Raphael Massabki'],
    summary: 'Eight Franciscan friars and three Maronite Catholic laymen—the Massabki brothers—were slaughtered in Damascus after refusing to renounce Christ, while Fr. Manuel Ruiz first consumed the consecrated Hosts to prevent profanation.',
    context: 'During sectarian massacres in Ottoman Syria in July 1860, the friars and three prominent lay brothers prayed together in St. Paul’s Church in Bab Tuma. Offered their lives if they abandoned Christ, Francis Massabki answered calmly, “We are Christians, and in the faith of Christ we will die.” Canonized by Pope Francis in 2024.',
    relevance: 'Newly canonized in 2024, the Martyrs of Damascus unite Roman Franciscans and Eastern Maronite laymen in a stunning witness of Eucharistic love and Christian perseverance in the Middle East.',
    reel: 'Show ancient stone archways of Old Damascus lit by sanctuary lamplight honoring the eleven newly canonized martyrs.'
  },
  {
    m: 7, d: 11, y: 1964, cat: 'Missions & Orders',
    title: 'Pope St. Paul VI Proclaims St. Benedict Principal Patron of Europe',
    loc: 'Monte Cassino, Italy',
    figs: ['Pope St. Paul VI', 'St. Benedict of Nursia'],
    summary: 'Standing inside the rebuilt Basilica of Monte Cassino—leveled during World War II—Pope St. Paul VI proclaimed St. Benedict Patron of Europe, honoring the monastic roots of Western civilization.',
    context: 'Reconstructed stone by stone from the wartime rubble of 1944, Monte Cassino symbolized Europe rising from the ashes of totalitarian violence. Paul VI reminded a divided Cold War continent that Europe’s true unity was forged not by armies, but “by the Cross, the Book, and the Plow.”',
    relevance: 'As Western nations debate identity and moral foundations today, St. Benedict’s triad—the Cross (faith), the Book (learning), and the Plow (dignified work)—remains the sure path to renewal.',
    reel: 'Contrast 1944 wartime ruins of Monte Cassino with its gleaming sunlit reconstruction and the motto “Cross, Book, and Plow.”'
  },
  {
    m: 7, d: 12, y: 1858, cat: 'Saints & Martyrs',
    title: 'Wedding of Sts. Louis and Zélie Martin, First Married Couple Canonized Together',
    loc: 'Alençon, France',
    figs: ['St. Louis Martin', 'St. Zélie Guérin Martin', 'St. Thérèse of Lisieux'],
    summary: 'At midnight in Notre-Dame d’Alençon, watchmaker Louis Martin and master lacemaker Zélie Guérin exchanged marriage vows—becoming the parents of St. Thérèse of Lisieux and the first spouses canonized together.',
    context: 'Both had once discerned religious life before discovering God was calling them to sanctify the world through marriage, family business, charity to the poor, and parenting nine children—enduring the heartbreaking deaths of four infants and Zélie’s terminal breast cancer with heroic trust in Providence.',
    relevance: 'Canonized in 2015 during the Synod on the Family, Louis and Zélie show modern working couples juggling career, grief, and parenting that an ordinary family home can become a powerhouse of saints.',
    reel: 'Pair delicate Alençon lace and pocket-watch gears with a candlelit midnight wedding altar in Normandy.'
  },
  {
    m: 7, d: 13, y: 1917, cat: 'Marian & Miracles',
    title: 'Third Apparition of Fátima Reveals the Three Secrets and the Fátima Prayer',
    loc: 'Cova da Iria, Fátima, Portugal',
    figs: ['Our Lady of Fátima', 'Sr. Lúcia', 'St. Francisco', 'St. Jacinta'],
    summary: 'During the third apparition at Fátima, Our Lady taught the world the “O my Jesus” Rosary prayer, showed the children a sobering vision of hell, and promised: “In the end, my Immaculate Heart will triumph.”',
    context: 'Unfolding amid the slaughter of World War I and months before the Bolshevik Revolution in Russia, the July 13 message called for the consecration of Russia to Mary’s Immaculate Heart and Five First Saturdays of reparation—prophesying both World War II and the suffering of a “Bishop dressed in white.”',
    relevance: 'Every time Catholics pray “O my Jesus, forgive us our sins…” after each decade of the Rosary, they echo the exact words heaven gave three children on July 13, 1917.',
    reel: 'Display wooden rosary beads against golden Portuguese morning light with the promise: “In the end, my Immaculate Heart will triumph.”'
  },
  {
    m: 7, d: 14, y: 1614, cat: 'Missions & Orders',
    title: 'Death of St. Camillus de Lellis, Patron of Nurses and Inventor of the Red Cross Emblem',
    loc: 'Rome, Italy',
    figs: ['St. Camillus de Lellis', 'St. Philip Neri'],
    summary: 'Reformed gambler and six-foot-six soldier St. Camillus de Lellis died in Rome after founding the Camillian Order, organizing the first battlefield medical corps, and wearing a bold red cross on his habit.',
    context: 'Converted after gambling away even his shirt, Camillus entered Rome’s grim Hospital of San Giacomo and was appalled by neglect of dying patients. Guided by his confessor St. Philip Neri, he revolutionized nursing hygiene, ventilation, diet, and tender bedside care—wearing a crimson cloth cross on his cassock centuries before the modern Red Cross.',
    relevance: 'St. Camillus reminds healthcare professionals today that clinical skill reaches its summit when paired with maternal tenderness toward every frightened, suffering patient.',
    reel: 'Highlight the bold crimson cloth cross on a dark sixteenth-century Camillian habit transforming into modern compassionate nursing.'
  },
  {
    m: 7, d: 15, y: 1274, cat: 'Councils & Doctrine',
    title: 'Death of St. Bonaventure, the “Seraphic Doctor” at the Council of Lyon',
    loc: 'Lyon, France',
    figs: ['St. Bonaventure, O.F.M.', 'St. Thomas Aquinas'],
    summary: 'Cardinal Bishop and Minister General of the Franciscans St. Bonaventure died during the Second Council of Lyon—the same year as his close friend St. Thomas Aquinas—after helping reconcile East and West.',
    context: 'Healed as a child through St. Francis’s prayers, Bonaventure studied at Paris alongside Thomas Aquinas, united the fractious Franciscan Order, and wrote masterpieces like The Journey of the Mind to God showing how every creature reflects the beauty of the Trinity. Legend says papal envoys bringing his cardinal’s hat found him washing monastery dishes.',
    relevance: 'Bonaventure teaches intellectual humility and cosmic wonder: all genuine knowledge begins in awe and culminates not in pride, but in burning love for God.',
    reel: 'Show stained glass of St. Bonaventure’s red cardinal hat hanging on a humble garden branch beside glowing Franciscan manuscripts.'
  },
  {
    m: 7, d: 16, y: 1251, cat: 'Marian & Miracles',
    title: 'Traditional Giving of the Brown Scapular to St. Simon Stock on Mount Carmel’s Feast',
    loc: 'Aylesford, England',
    figs: ['St. Simon Stock', 'Our Lady of Mount Carmel'],
    summary: 'According to Carmelite tradition, Our Lady of Mount Carmel appeared to English Prior General St. Simon Stock holding the Brown Scapular as a sign of maternal protection and perseverance in grace.',
    context: 'When the early Carmelite hermits relocated from Mount Carmel in the Holy Land to Europe amid Crusader upheavals and faced bitter opposition, Simon Stock begged Mary for help. The Brown Scapular became Christendom’s beloved “miniature habit” uniting laypeople worldwide with Carmelite prayer.',
    relevance: 'Never a superstitious charm, wearing the Brown Scapular today is a quiet daily vow to imitate Mary’s purity, prayerfulness, and total surrender to Jesus.',
    reel: 'Frame a hand-woven brown wool scapular resting beside Mount Carmel’s Mediterranean headland at sunset.'
  },
  {
    m: 7, d: 17, y: 1794, cat: 'Saints & Martyrs',
    title: 'Martyrdom of the Sixteen Carmelite Nuns of Compiègne at the Guillotine',
    loc: 'Paris, France',
    figs: ['St. Teresa of St. Augustine and the Carmelite Martyrs of Compiègne'],
    summary: 'Singing the Veni Creator Spiritus and Salve Regina as they climbed the scaffold one by one, sixteen Discalced Carmelite nuns offered their lives to end the French Revolution’s Reign of Terror—which collapsed ten days later.',
    context: 'Outlawed by the Jacobin Terror, Mother Teresa of St. Augustine led her sisters in formally offering themselves as a sacrifice of peace for France and the Church. Silencing the jeering Parisian crowd with their radiant serenity, each sister asked her prioress’s blessing before kneeling at the blade; ten days later Robespierre fell. Canonized by Pope Francis in 2024.',
    relevance: 'Inspiring Georges Bernanos’s classic Dialogues of the Carmelites, these sixteen sisters show that serene joy and fearless worship can break the spell of political terror.',
    reel: 'Let sixteen glowing candle flames rise one by one into night stars over Paris as the Salve Regina melody fades in.'
  },
  {
    m: 7, d: 18, y: 1870, cat: 'Councils & Doctrine',
    title: 'First Vatican Council Promulgates Pastor Aeternus on Papal Primacy and Infallibility',
    loc: 'St. Peter’s Basilica, Vatican City',
    figs: ['Blessed Pope Pius IX'],
    summary: 'As a fierce summer thunderstorm shook St. Peter’s Basilica, the First Vatican Council overwhelmingly approved Pastor Aeternus, defining the exact scope and strict limits of papal infallibility.',
    context: 'Contrary to popular myths claiming popes can never sin or err in private opinion, Pastor Aeternus carefully defined that the Holy Spirit preserves the pope from error solely when speaking formally ex cathedra to define a doctrine of faith or morals for the universal Church—protecting the deposit of faith handed down from the Apostles.',
    relevance: 'Understanding what papal infallibility actually means—and what it does not mean—equips Catholics to answer one of the most common misunderstandings about the Church with clarity and joy.',
    reel: 'Capture dramatic sunlit rays piercing storm clouds inside St. Peter’s Basilica as the clear text of Pastor Aeternus appears.'
  },
  {
    m: 7, d: 19, y: 1830, cat: 'Marian & Miracles',
    title: 'First Apparition of Our Lady of the Miraculous Medal to St. Catherine Labouré',
    loc: 'Rue du Bac, Paris, France',
    figs: ['St. Catherine Labouré', 'Blessed Virgin Mary'],
    summary: 'Guided by a luminous child to the candlelit convent chapel on Rue du Bac at midnight, novice St. Catherine Labouré knelt for two hours with her hands resting on the Virgin Mary’s knees.',
    context: 'In the first of three 1830 apparitions (followed by November 27 when the Miraculous Medal design was revealed), Mary warned of looming French turmoil and promised abundant graces flowing from the altar to all who ask with trust. Catherine kept her identity completely secret for forty-six years, tending chickens and elderly residents.',
    relevance: 'Millions wearing the Miraculous Medal today—including convert Alphonse Ratisbonne and St. Maximilian Kolbe—pray its brief invocation: “O Mary, conceived without sin, pray for us who have recourse to thee.”',
    reel: 'Illuminate the blue sanctuary chair of Rue du Bac Chapel transitioning into the gleaming silver oval of the Miraculous Medal.'
  },
  {
    m: 7, d: 20, y: 1903, cat: 'Popes & Magisterium',
    title: 'Death of Pope Leo XIII at Age Ninety-Three After Transforming Modern Catholicism',
    loc: 'Vatican City',
    figs: ['Pope Leo XIII'],
    summary: 'The first pope captured on film and sound recording, Pope Leo XIII died after a twenty-five-year pontificate that launched Catholic social teaching, revived Thomism, opened the Vatican Archives, and composed the St. Michael Prayer.',
    context: 'Elected in 1878 as an elderly diplomat expected to serve briefly, Leo XIII authored eighty-five encyclicals—including Rerum Novarum, Aeterni Patris, and Providentissimus Deus—encouraged modern Scripture studies, consecrated humanity to the Sacred Heart, and gave the Church the Rosary month of October.',
    relevance: 'Leo XIII’s extraordinary intellectual range and courageous engagement with modernity continue to inspire papal teaching over a century later.',
    reel: 'Show sepia-toned 1896 Vatican garden footage aesthetics alongside the St. Michael Prayer and Rerum Novarum.'
  },
  {
    m: 7, d: 21, y: 1773, cat: 'Missions & Orders',
    title: 'Pope Clement XIV Signs Dominus ac Redemptor Suppressing the Society of Jesus',
    loc: 'Rome, Italy',
    figs: ['Pope Clement XIV', 'St. Ignatius of Loyola'],
    summary: 'Under relentless diplomatic coercion from Bourbon monarchs across Europe, Pope Clement XIV suppressed the Jesuit Order worldwide—triggering a forty-one-year trial until its joyous 1814 restoration.',
    context: 'Jealous of Jesuit educational influence and angry over Jesuit defenses of indigenous Guarani peoples in South American Reductions, the crowns of Portugal, France, and Spain pressured Rome into dissolving the Society. Remarkably, Orthodox Empress Catherine the Great refused to publish the suppression in Russia, preserving a living remnant until Pope Pius VII restored the Order in 1814.',
    relevance: 'The suppression and resurrection of the Jesuits demonstrate how Christ’s Church outlives every political power play—and how obedience under unjust trials bears lasting fruit.',
    reel: 'Contrast closed eighteenth-century Jesuit college gates with the small candle kept burning in White Russia until 1814.'
  },
  {
    m: 7, d: 22, y: 2016, cat: 'Saints & Martyrs',
    title: 'Elevation of St. Mary Magdalene’s Memorial to a Universal Feast as “Apostle to the Apostles”',
    loc: 'Vatican City',
    figs: ['St. Mary Magdalene', 'Pope Francis'],
    summary: 'Recognizing St. Mary Magdalene’s unique role as first eyewitness and herald of the Resurrection, the Church celebrated her first universal Feast on par with the Twelve Apostles.',
    context: 'Decreed in June 2016 during the Jubilee of Mercy and first observed on July 22, 2016, the elevation restored St. Thomas Aquinas’s ancient title for Mary Magdalene—Apostolorum Apostola (“Apostle to the Apostles”)—honoring the woman who stood faithfully at the Cross and announced “I have seen the Lord!”',
    relevance: 'Celebrating Mary Magdalene’s feast affirms the irreplaceable dignity and evangelizing mission of women at the very dawn of Christianity.',
    reel: 'Show dawn breaking over an empty garden tomb as the words “Rabboni! — I have seen the Lord” illuminate the frame.'
  },
  {
    m: 7, d: 23, y: 1373, cat: 'Saints & Martyrs',
    title: 'Death of St. Bridget of Sweden, Mystic, Mother of Eight, and Co-Patroness of Europe',
    loc: 'Rome, Italy',
    figs: ['St. Bridget of Sweden', 'St. Catherine of Sweden'],
    summary: 'Swedish noblewoman, mother of eight, and founder of the Bridgettine Order St. Bridget died in Rome after urging popes to return from Avignon and leaving her celebrated Revelations.',
    context: 'Happily married for twenty-eight years before widowhood, Bridget established Vadstena Abbey in Sweden, walked on pilgrimage to Santiago de Compostela and Jerusalem, and spent twenty-four years in Rome serving the poor while fearlessly challenging kings and popes to end wars and clerical laxity.',
    relevance: 'Named Co-Patroness of Europe by St. John Paul II in 1999, St. Bridget models how deep family life, contemplation, and courageous public advocacy strengthen both Church and continent.',
    reel: 'Transition from snowy Swedish fjords and Vadstena’s blue stone church to Bridget’s candlelit house on Rome’s Piazza Farnese.'
  },
  {
    m: 7, d: 24, y: 1898, cat: 'Saints & Martyrs',
    title: 'Living Legacy of St. Sharbel Makhlouf, Miracle-Working Maronite Hermit of Lebanon',
    loc: 'Annaya, Mount Lebanon',
    figs: ['St. Sharbel Makhlouf'],
    summary: 'Celebrated in the Roman Calendar on July 24, nineteenth-century Maronite monk St. Sharbel lived twenty-three years of silent mountain prayer in Lebanon and has become associated with tens of thousands of documented healings worldwide.',
    context: 'Entering the Lebanese Maronite Order at twenty-three and spending his final decades in the remote hermitage of Sts. Peter and Paul above Annaya, Sharbel fasted, worked the fields, and celebrated Mass with overwhelming Eucharistic devotion. After his death on Christmas Eve 1898, an extraordinary luminous glow appeared over his tomb.',
    relevance: 'Honored by Christians and non-Christians alike across the Middle East and globally, St. Sharbel proves that silent hidden fidelity in God’s presence radiates healing power to the whole world.',
    reel: 'Sweep over ancient cedar-draped peaks of Mount Lebanon down to the stone hermitage chapel of St. Sharbel at Annaya.'
  },
  {
    m: 7, d: 25, y: 1968, cat: 'Popes & Magisterium',
    title: 'Pope St. Paul VI Publishes Humanae Vitae on Married Love and Human Life',
    loc: 'Vatican City',
    figs: ['Pope St. Paul VI'],
    summary: 'Despite immense media and cultural pressure, Pope St. Paul VI promulgated Humanae Vitae, upholding the inseparable link between marital love and openness to new life while prophesying four consequences of separating them.',
    context: 'After years of prayerful study following the arrival of the birth control pill, Paul VI warned that severing sex from procreation would normalize marital infidelity, lower moral restraint, lead men to treat women as objects, and tempt governments to impose coercive population controls—warnings many sociologists now recognize as remarkably prescient.',
    relevance: 'Today, Humanae Vitae—enriched by St. John Paul II’s Theology of the Body and modern fertility-awareness medicine—offers couples a holistic, empowering vision of authentic love and dignity.',
    reel: 'Frame warm imagery of marital covenant and newborn hands alongside Paul VI’s four prophetic insights from 1968.'
  },
  {
    m: 7, d: 26, y: 1584, cat: 'Saints & Martyrs',
    title: 'Universal Feast of Sts. Joachim and Anne Extended Across the Roman Church',
    loc: 'Rome, Italy',
    figs: ['St. Joachim', 'St. Anne', 'Pope Gregory XIII'],
    summary: 'In 1584, Pope Gregory XIII extended the Feast of St. Anne (now celebrated jointly with St. Joachim on July 26) to the universal Roman Calendar, honoring the grandparents of Jesus Christ.',
    context: 'Rooted in ancient Eastern Christian devotion dating to the second-century Protoevangelium of James and sixth-century basilicas in Jerusalem and Constantinople, honoring Mary’s parents reminded Christendom that holiness is handed down across generations inside faithful homes.',
    relevance: 'Every July 26—near the annual World Day for Grandparents and the Elderly—the Church honors elders as indispensable keepers of memory, wisdom, and prayer for young families.',
    reel: 'Show tender Baroque painting of St. Anne teaching young Mary to read Scripture beside multi-generational family hands.'
  },
  {
    m: 7, d: 27, y: 1942, cat: 'Saints & Martyrs',
    title: 'Martyrdom of St. Titus Brandsma, Carmelite Journalist Executed at Dachau',
    loc: 'Dachau Concentration Camp, Germany',
    figs: ['St. Titus Brandsma, O.Carm.'],
    summary: 'Dutch Carmelite priest, university rector, and newspaper advisor St. Titus Brandsma was murdered by lethal injection at Dachau for organizing Catholic newspapers to refuse Nazi propaganda ads.',
    context: 'Personally cycling from newsroom to newsroom across the occupied Netherlands in late 1941 to deliver the bishops’ ban on printing Nazi lies, frail professor Brandsma was arrested by the Gestapo and brutally beaten. At Dachau he gave his wooden rosary to the nurse ordered to inject him—who later testified at his cause and returned to the Church. Canonized in 2022.',
    relevance: 'St. Titus Brandsma is a blazing modern patron for journalists, publishers, and digital communicators: refusing to sell truth for safety or revenue, and winning even enemies through mercy.',
    reel: 'Pair vintage 1940s Dutch printing presses with Titus Brandsma’s simple wooden rosary handed to his executioner in forgiveness.'
  },
  {
    m: 7, d: 28, y: 1750, cat: 'Sacred Art & Culture',
    title: 'Death of Johann Sebastian Bach, Composer of the Mass in B Minor',
    loc: 'Leipzig, Germany',
    figs: ['Johann Sebastian Bach'],
    summary: 'Though a devout Lutheran, Johann Sebastian Bach completed his monumental Catholic Latin Mass in B Minor in his final years, signing his scores “Soli Deo Gloria”—creating a musical bridge across divided Christendom.',
    context: 'Drawing upon Catholic liturgical texts of the Kyrie, Gloria, Credo, Sanctus, and Agnus Dei and dedicating early movements to the Catholic Elector of Saxony, Bach poured a lifetime of contrapuntal genius into the Mass in B Minor—one of the highest summits of Western sacred music.',
    relevance: 'Bach’s Mass in B Minor proves that sublime sacred beauty transcends denominational walls, lifting Catholic and Protestant hearts alike straight toward the glory of God.',
    reel: 'Overlay Bach’s handwritten score of the Sanctus and “Soli Deo Gloria” with soaring sunlit organ pipes.'
  },
  {
    m: 7, d: 29, y: 1099, cat: 'Popes & Magisterium',
    title: 'Death of Blessed Pope Urban II Just Days After the Capture of Jerusalem',
    loc: 'Rome, Italy',
    figs: ['Blessed Pope Urban II'],
    summary: 'Cluniac monk turned reformer Blessed Pope Urban II died in Rome without yet hearing that the First Crusade—launched after his 1095 Council of Clermont appeal to aid Eastern Christians—had reached Jerusalem.',
    context: 'Beyond answering Byzantine Emperor Alexios I’s desperate plea for military help against Seljuk advances and threats to pilgrims, Urban II quietly built the modern Roman Curia, strengthened the Gregorian Reform against lay investiture, and protected European Jewish communities in papal territories.',
    relevance: 'Studying Urban II with historical nuance—neither romanticizing warfare nor ignoring the genuine eleventh-century crisis facing Eastern Christians—teaches honest, balanced Church history.',
    reel: 'Show medieval illuminated maps of Europe and the Levant beside the ancient stone Roman abbey of Cluny.'
  },
  {
    m: 7, d: 30, y: 450, cat: 'Councils & Doctrine',
    title: 'Death of St. Peter Chrysologus, the “Golden-Worded” Preacher of Ravenna',
    loc: 'Imola, Italy',
    figs: ['St. Peter Chrysologus', 'Pope St. Leo the Great'],
    summary: 'Archbishop of Ravenna and Doctor of the Church St. Peter Chrysologus died after leaving nearly two hundred short, punchy homilies on the Gospels, the Apostles’ Creed, and Christ’s mercy.',
    context: 'Nicknamed Chrysologus (“Golden-Worded”) because his sermons were famously concise, clear, and electrifying—so listeners would never grow weary—Peter urged daily reception of the Eucharist, defended Pope Leo the Great’s Christology before Chalcedon, and preached that fasting without almsgiving is empty.',
    relevance: 'Modern preachers and digital storytellers can learn directly from St. Peter Chrysologus: keep the proclamation of the Gospel concise, vivid, rooted in Scripture, and overflowing with charity.',
    reel: 'Glow through the jewel-like fifth-century mosaics of Ravenna while highlighting Chrysologus’s crisp, unforgettable homily lines.'
  },
  {
    m: 7, d: 31, y: 1556, cat: 'Missions & Orders',
    title: 'Death of St. Ignatius of Loyola, Founder of the Society of Jesus',
    loc: 'Rome, Italy',
    figs: ['St. Ignatius of Loyola', 'St. Francis Xavier'],
    summary: 'Former Basque soldier wounded by a cannonball at Pamplona, St. Ignatius died in Rome having gifted the Church the Spiritual Exercises and a global missionary order spanning Europe, Asia, and the Americas.',
    context: 'While convalescing in 1521 with only a Life of Christ and lives of the saints to read, Íñigo noticed that fantasies of worldly romance left him empty, whereas thoughts of serving Christ left lasting peace—the birth of Ignatian discernment of spirits. By his death, over 1,000 Jesuits served from Brazil to India and Japan.',
    relevance: 'Ignatius’s daily Examen and rules of discernment remain among the most practical psychological and spiritual tools ever crafted for recognizing God’s voice in everyday decisions.',
    reel: 'Transition from a sixteenth-century iron cannonball at Pamplona to the golden Jesuit motto “Ad Majorem Dei Gloriam.”'
  },

  // ===================== AUGUST (31 days) =====================
  {
    m: 8, d: 1, y: 1787, cat: 'Councils & Doctrine',
    title: 'Death of St. Alphonsus Liguori, Doctor of Moral Theology and Founder of the Redemptorists',
    loc: 'Pagani, near Naples, Italy',
    figs: ['St. Alphonsus Maria de Liguori, C.Ss.R.'],
    summary: 'At age ninety, former Naples star lawyer St. Alphonsus Liguori died after founding the Redemptorists for forgotten rural poor, writing 111 books, and rescuing moral theology from harsh Jansenism.',
    context: 'Leaving a lucrative legal career after losing a corrupt case, Alphonsus preached simple, warm parish missions to impoverished shepherds in southern Italy, wrote The Glories of Mary, and authored his classic Moral Theology—teaching confessors to meet penitents with Christ’s compassion rather than crushing rigorism.',
    relevance: 'Patron of confessors and moral theologians, St. Alphonsus balances truth and mercy: never watering down Christ’s commandments, yet always welcoming returning sinners with boundless tenderness.',
    reel: 'Contrast baroque Naples courtrooms with sunlit southern Italian mountain villages welcoming Redemptorist mission preachers.'
  },
  {
    m: 8, d: 2, y: 1216, cat: 'Marian & Miracles',
    title: 'Feast of the Portiuncula Indulgence (“Pardon of Assisi”) Granted to St. Francis',
    loc: 'Assisi, Italy',
    figs: ['St. Francis of Assisi', 'Pope Honorius III'],
    summary: 'Following a vision of Christ and Mary in the tiny Portiuncula chapel, St. Francis won Pope Honorius III’s approval for the Pardon of Assisi—declaring joyfully, “I want to send you all to heaven!”',
    context: 'At a time when plenary indulgences required costly pilgrimages to Jerusalem or Rome, Francis begged for a free spiritual grace accessible to the poorest peasant simply by confessing sins, receiving Communion, and praying inside the humble little stone chapel of St. Mary of the Angels on August 2.',
    relevance: 'Extended today to every parish church worldwide on August 2, the Pardon of Assisi reminds Catholics that God’s richest mercy is never for sale—it is freely poured out to the humble.',
    reel: 'Step inside the tiny rough-stone Portiuncula chapel nestled beneath the soaring dome of St. Mary of the Angels in Assisi.'
  },
  {
    m: 8, d: 3, y: 415, cat: 'Marian & Miracles',
    title: 'Discovery of the Relics of St. Stephen the Protomartyr Near Jerusalem',
    loc: 'Kfar Gamla, Judea',
    figs: ['St. Stephen the First Martyr', 'St. Augustine of Hippo'],
    summary: 'The historic finding of St. Stephen’s tomb near Jerusalem sparked a wave of documented healings across North Africa and Europe—over seventy recorded personally by St. Augustine in The City of God.',
    context: 'Long celebrated in the Roman calendar on August 3 as the Finding of St. Stephen, the discovery led to shrines dedicated to the first martyr across the Mediterranean. St. Augustine marveled at how Stephen’s relics awakened vibrant faith and forgiveness in his own Diocese of Hippo.',
    relevance: 'St. Stephen—who prayed “Lord, do not hold this sin against them” while stones rained down—remains the timeless model of deacons and all Christians answering hostility with grace.',
    reel: 'Connect ancient Judean limestone hills with fifth-century North African basilica mosaics honoring the First Martyr.'
  },
  {
    m: 8, d: 4, y: 1859, cat: 'Saints & Martyrs',
    title: 'Death of St. John Vianney, the Curé of Ars and Patron of Parish Priests',
    loc: 'Ars-sur-Formans, France',
    figs: ['St. John Mary Vianney'],
    summary: 'Once nearly dismissed from seminary for struggling with Latin, St. John Vianney died after transforming an indifferent French village into a pilgrimage magnet—hearing confessions up to sixteen hours a day.',
    context: 'Sent to tiny, irreligious Ars in 1818 because his bishop thought he could do little harm there, Vianney prayed through the night before the tabernacle, fasted on boiled potatoes, and read souls with supernatural tenderness. By his death, a special railway ticket office in Lyon sold round-trip tickets solely to Ars.',
    relevance: 'In a world starved for healing and personal encounter, the Curé of Ars proves that one humble, prayerful parish priest can renew tens of thousands of broken lives.',
    reel: 'Focus on St. John Vianney’s worn dark oak confessional in Ars bathed in golden afternoon sunbeams.'
  },
  {
    m: 8, d: 5, y: 432, cat: 'Sacred Art & Culture',
    title: 'Dedication of the Basilica of St. Mary Major, First Great Marian Church of the West',
    loc: 'Esquiline Hill, Rome',
    figs: ['Pope St. Sixtus III', 'Pope St. Liberius'],
    summary: 'Fresh from the 431 Council of Ephesus proclaiming Mary Mother of God, Pope St. Sixtus III dedicated St. Mary Major—commemorated with the beloved legend of August snow outlining its floorplan.',
    context: 'Housing the ancient Salus Populi Romani icon and wooden relics of Christ’s Bethlehem manger, St. Mary Major is one of Rome’s four Major Papal Basilicas. Every August 5, thousands of white flower petals cascade gently from the gilded ceiling during Mass in memory of the miraculous Roman snowfall.',
    relevance: 'Where Pope Francis prayed before and after every apostolic journey—and chose to be buried—St. Mary Major remains Rome’s warm maternal heart welcoming pilgrims from every nation.',
    reel: 'Float white flower petals down through golden shafts of light inside the glowing mosaic nave of St. Mary Major.'
  },
  {
    m: 8, d: 6, y: 1456, cat: 'Church & World',
    title: 'Pope Callixtus III Extends the Feast of the Transfiguration Worldwide After Belgrade',
    loc: 'Rome & Belgrade',
    figs: ['Pope Callixtus III', 'St. John of Capistrano', 'John Hunyadi'],
    summary: 'On August 6, 1456, news arrived in Rome of the improbable Christian defense of Belgrade led by St. John of Capistrano and John Hunyadi, prompting Pope Callixtus III to extend the Feast of the Transfiguration universally.',
    context: 'Weeks earlier, Callixtus III had instituted the Noon Bell across Europe calling Christians to pray at midday for the besieged defenders—a custom that evolved directly into the daily noon Angelus bell still ringing in parishes today.',
    relevance: 'Every time church bells ring across the world at 12:00 noon for the Angelus, they carry forward a 570-year-old rhythm of pausing the workday to lift our hearts to the Incarnate Lord.',
    reel: 'Swing from a sunlit bronze bell tower chiming noon straight into radiant Byzantine iconography of Christ’s Transfiguration.'
  },
  {
    m: 8, d: 7, y: 1814, cat: 'Missions & Orders',
    title: 'Pope Pius VII Restores the Society of Jesus Worldwide with Sollicitudo Omnium Ecclesiarum',
    loc: 'Church of the Gesù, Rome',
    figs: ['Pope Pius VII'],
    summary: 'Freshly freed from Napoleon’s captivity, Pope Pius VII walked to the Church of the Gesù and promulgated Sollicitudo Omnium Ecclesiarum, restoring the Jesuits worldwide after forty-one years of suppression.',
    context: 'In the wake of the French Revolution and Napoleonic wars that had devastated European seminaries and schools, Pius VII declared the Church urgently needed the “vigorous and experienced rowers” of St. Ignatius’s Society to rebuild education, philosophy, and global missions.',
    relevance: 'The rebirth of the Jesuits after four decades of dissolution proves that seasons of apparent eclipse in the Church often precede unexpected springtime and renewal.',
    reel: 'Open the grand baroque doors of the Church of the Gesù in Rome as morning sunlight floods over St. Ignatius’s chapel.'
  },
  {
    m: 8, d: 8, y: 1221, cat: 'Missions & Orders',
    title: 'Feast of St. Dominic de Guzmán, Founder of the Order of Preachers',
    loc: 'Bologna, Italy',
    figs: ['St. Dominic de Guzmán', 'St. Thomas Aquinas'],
    summary: 'Celebrated worldwide on August 8 (two days after his August 6 death in Bologna), Castilian priest St. Dominic founded the Dominicans to win back the Albigensians through joyful poverty, deep study, and persuasive preaching.',
    context: 'Realizing that wealthy, pompous prelates could never win over austere Cathar heretics in southern France, Dominic walked barefoot, debated patiently through the night in taverns, founded the first monastery of contemplative nuns at Prouilhe, and championed the Holy Rosary as a contemplation of Christ’s life.',
    relevance: 'Eight centuries later, the Dominican motto Veritas (“Truth”) and “to contemplate and to give others the fruits of contemplation” remain a radiant model for Catholic evangelization.',
    reel: 'Show the white-and-black Dominican habit beside glowing golden rosary beads and the carved Latin motto “Veritas.”'
  },
  {
    m: 8, d: 9, y: 1942, cat: 'Saints & Martyrs',
    title: 'Martyrdom of St. Teresa Benedicta of the Cross (Edith Stein) at Auschwitz',
    loc: 'Auschwitz-Birkenau, Poland',
    figs: ['St. Edith Stein (Teresa Benedicta of the Cross)'],
    summary: 'Brilliant Jewish-born phenomenologist turned Discalced Carmelite nun St. Edith Stein was gassed at Auschwitz alongside her sister Rosa, whispering as they were arrested: “Come, we are going for our people.”',
    context: 'A star student of Edmund Husserl who converted to Catholicism after reading St. Teresa of Ávila’s autobiography in a single night, Edith lost her academic post under Nazi racial laws and entered the Cologne Carmel. After the Dutch Catholic bishops publicly protested Jewish deportations in July 1942, the Gestapo arrested Jewish-born Catholics in retaliation.',
    relevance: 'Named Co-Patroness of Europe in 1999, Edith Stein unites Jewish heritage, fearless philosophical truth-seeking (“Do not accept anything as truth if it lacks love”), and the Cross of Christ.',
    reel: 'Pair philosophical notebooks and a wooden Carmelite crucifix with Edith Stein’s unforgettable quote linking truth and love.'
  },
  {
    m: 8, d: 10, y: 258, cat: 'Saints & Martyrs',
    title: 'Martyrdom of St. Lawrence, Deacon Who Presented the Poor as the Church’s Treasure',
    loc: 'Rome, Italy',
    figs: ['St. Lawrence of Rome', 'Pope St. Sixtus II'],
    summary: 'Ordered by Rome’s prefect to surrender the Church’s wealth within three days, Archdeacon St. Lawrence sold all sacred vessels to feed the destitute and presented Rome’s blind, lame, and widows saying, “Here are the true treasures of the Church!”',
    context: 'Executed four days after Pope St. Sixtus II during Emperor Valerian’s persecution, Lawrence became famous for his wry courage even under torture—reportedly joking “Turn me over, I’m done on this side.” His basilica became one of Rome’s Seven Pilgrimage Churches, and his witness sparked mass Roman conversions.',
    relevance: 'St. Lawrence’s definition of the Church’s real wealth—the poor and vulnerable—challenges every parish and Christian household to examine what we truly treasure.',
    reel: 'Contrast gleaming imperial gold coins with St. Lawrence opening church doors to welcome Rome’s poor and forgotten.'
  },
  {
    m: 8, d: 11, y: 1253, cat: 'Missions & Orders',
    title: 'Death of St. Clare of Assisi, Defender of the Eucharist and Patroness of Television',
    loc: 'San Damiano, Assisi, Italy',
    figs: ['St. Clare of Assisi', 'St. Francis of Assisi'],
    summary: 'Founder of the Poor Clares St. Clare died clutching the papal bull granting her “Privilege of Poverty”—having once repelled invading mercenaries from her convent walls simply by raising the Blessed Sacrament.',
    context: 'Slipping away from her noble palace on Palm Sunday night 1212 to join St. Francis in radical poverty, Clare became the first woman in Church history to author her own approved monastic Rule. Too ill to attend Christmas Mass in 1252, she miraculously saw and heard the liturgy projected on her cell wall—leading Pope Pius XII to name her patroness of television.',
    relevance: 'As patroness of television and screens, St. Clare challenges modern viewers and creators to fill our glowing screens with truth, beauty, and contemplation of Christ.',
    reel: 'Show St. Clare holding a radiant golden monstrance at the archway of San Damiano overlooking Assisi’s valley.'
  },
  {
    m: 8, d: 12, y: 1641, cat: 'Saints & Martyrs',
    title: 'Feast of St. Jane Frances de Chantal, Wife, Widow, and Co-Founder of the Visitation',
    loc: 'Annecy, France',
    figs: ['St. Jane Frances de Chantal', 'St. Francis de Sales'],
    summary: 'Celebrated on August 12, widowed mother of four St. Jane Frances de Chantal partnered with St. Francis de Sales to found the Visitation Sisters—welcoming older women and widows excluded by stricter orders.',
    context: 'Devastated when a hunting accident killed her beloved husband at age twenty-eight, Jane endured a grueling season of grief and a tyrannical father-in-law before finding gentle spiritual direction under St. Francis de Sales. By her death in December 1641, she had founded eighty-six Visitation convents across France.',
    relevance: 'St. Jane’s famous spiritual friendship with Francis de Sales shows how holy, grounded companionship helps believers turn devastating grief into compassionate service.',
    reel: 'Pan over the turquoise alpine waters of Lake Annecy toward the quiet Visitation monastery built by Jane and Francis.'
  },
  {
    m: 8, d: 13, y: 235, cat: 'Saints & Martyrs',
    title: 'Reconciliation and Martyrdom of Pope St. Pontian and St. Hippolytus in Sardinia',
    loc: 'Sardinia, Italy',
    figs: ['Pope St. Pontian', 'St. Hippolytus of Rome'],
    summary: 'Exiled together to the deadly Sardinian salt mines by Emperor Maximinus Thrax, Pope St. Pontian and brilliant former antipope St. Hippolytus reconciled in brotherly love and died together as Catholic martyrs.',
    context: 'For nearly twenty years, theologian Hippolytus had opposed Rome’s popes over penitential discipline, creating the first recorded antipope schism. Condemned to forced labor together in 235, Pontian resigned the papacy so Rome could elect a free successor, embraced Hippolytus, and brought him back into full communion before both died for Christ.',
    relevance: 'Pontian and Hippolytus offer one of history’s most moving sermons on reconciliation: shared suffering for Jesus heals even bitter, decades-long divisions inside the Church.',
    reel: 'Show dark Sardinian stone mine walls where two former rivals clasp hands in peace beneath a carved Chi-Rho.'
  },
  {
    m: 8, d: 14, y: 1941, cat: 'Saints & Martyrs',
    title: 'Martyrdom of St. Maximilian Kolbe in the Starvation Bunker at Auschwitz',
    loc: 'Auschwitz, Poland',
    figs: ['St. Maximilian Maria Kolbe, O.F.M. Conv.', 'Franciszek Gajowniczek'],
    summary: 'When Nazis condemned ten prisoners to starve after an escape, Polish Franciscan priest St. Maximilian Kolbe stepped calmly out of rank and volunteered to die in place of married father Franciszek Gajowniczek.',
    context: 'A pioneer of Catholic media who ran the giant Marian printing city of Niepokalanów and missionary press in Nagasaki, Kolbe turned Auschwitz’s dark starvation bunker into a chapel—leading his dying companions in Rosary prayers and Marian hymns for two weeks until executed by carbolic acid injection on the Vigil of the Assumption.',
    relevance: 'Gajowniczek survived Auschwitz and attended Kolbe’s 1982 canonization in Rome, testifying before the world that “no greater love has any man than to lay down his life for his friends.”',
    reel: 'Contrast stark gray barracks shadows with radiant sunlight streaming across the golden rosary and Marian medal of Kolbe.'
  },
  {
    m: 8, d: 15, y: 1534, cat: 'Missions & Orders',
    title: 'Vows of Montmartre Launch the Future Society of Jesus on the Assumption',
    loc: 'Montmartre, Paris, France',
    figs: ['St. Ignatius of Loyola', 'St. Francis Xavier', 'St. Peter Faber'],
    summary: 'On the Solemnity of the Assumption, seven University of Paris students—including Ignatius of Loyola and Francis Xavier—took vows of poverty and chastity in a hillside crypt on Montmartre, birthing the Jesuits.',
    context: 'Celebrating Mass offered by the group’s only ordained priest, St. Peter Faber, the seven “friends in the Lord” vowed to go to Jerusalem or else place themselves unconditionally at the pope’s disposal for global mission. Six years later Pope Paul III formally approved the Society of Jesus.',
    relevance: 'Seven young university friends praying in a tiny Paris crypt changed global education and evangelization forever—proving what a small circle of committed Catholic friends can accomplish.',
    reel: 'Descend into the quiet stone crypt of St. Denis on Montmartre where seven university companions kneel by candlelight.'
  },
  {
    m: 8, d: 16, y: 1815, cat: 'Missions & Orders',
    title: 'Birth of St. John Bosco in Becchi, Piedmont',
    loc: 'Castelnuovo d’Asti (Castelnuovo Don Bosco), Italy',
    figs: ['St. John Bosco', 'Venerable Margaret Occhiena'],
    summary: 'Born to poor Piedmontese farmers and raised by his saintly widowed mother “Mamma Margaret,” Johnny Bosco had a prophetic dream at age nine calling him to win rough boys through gentleness, not blows.',
    context: 'Learning acrobatics, juggling, and tightrope walking as a boy just so village youths would stop to listen to him repeat Sunday’s homily and pray the Rosary, young Bosco endured extreme poverty to study for the priesthood—becoming the joyful father of millions of disadvantaged youth worldwide.',
    relevance: 'Don Bosco’s childhood proves that creative talents—humor, music, storytelling, athletics—can become sacred bridges bringing young hearts to Christ.',
    reel: 'Show rustic Piedmontese farm hills at sunrise where a nine-year-old boy dreams of transforming snarling wolves into gentle lambs.'
  },
  {
    m: 8, d: 17, y: 1257, cat: 'Saints & Martyrs',
    title: 'Death of St. Hyacinth of Poland, “Apostle of the North”',
    loc: 'Kraków, Poland',
    figs: ['St. Hyacinth, O.P.', 'St. Dominic'],
    summary: 'Polish Dominican missionary St. Hyacinth died in Kraków after walking thousands of miles planting friaries from Poland and Kiev to Scandinavia—famously rescuing both the ciborium and Mary’s statue during a Tatar raid.',
    context: 'Invested in the Dominican habit personally by St. Dominic in Rome around 1220, Hyacinth carried the Dominican charism across Central and Eastern Europe. According to cherished tradition, when fleeing Kiev with the Blessed Sacrament, he heard Mary’s heavy alabaster statue call out—and carried both miraculously light across the Dnieper.',
    relevance: 'Holding the Eucharist in one hand and Mary in the other, St. Hyacinth iconographically embodies the two unbreakable pillars of Catholic strength.',
    reel: 'Illuminate St. Hyacinth’s classic baroque statue holding a golden ciborium in one hand and the Virgin Mary in the other.'
  },
  {
    m: 8, d: 18, y: 330, cat: 'Saints & Martyrs',
    title: 'Feast of St. Helena, Empress-Pilgrim Who Built the Shrines of the Holy Land',
    loc: 'Rome & Jerusalem',
    figs: ['St. Helena', 'Emperor Constantine I'],
    summary: 'Honored on August 18, humble innkeeper’s daughter turned Roman Empress St. Helena converted at age sixty-three and spent her final years building basilicas over Christ’s Birthplace in Bethlehem and the Mount of Olives.',
    context: 'Rather than hoarding imperial luxury after her son Constantine legalized Christianity, elderly Helena distributed gold directly to soldiers and the poor, freed unjustly imprisoned exiles, and traveled to Palestine to identify and enshrine the sites of Jesus’ Nativity, Passion, and Ascension.',
    relevance: 'St. Helena shows that it is never too late in life to begin a world-changing adventure for God; her greatest work started after age seventy-five.',
    reel: 'Connect Bethlehem’s ancient Basilica of the Nativity with St. Helena’s marble sarcophagus in Rome.'
  },
  {
    m: 8, d: 19, y: 1680, cat: 'Missions & Orders',
    title: 'Death of St. John Eudes, Father of Liturgical Devotion to the Sacred and Immaculate Hearts',
    loc: 'Caen, France',
    figs: ['St. John Eudes'],
    summary: 'French missionary priest St. John Eudes died at age seventy-eight after preaching over 110 parish missions, founding seminaries and shelters for exploited women, and composing the first public Masses of the Hearts of Jesus and Mary.',
    context: 'Years before St. Margaret Mary’s visions at Paray-le-Monial, John Eudes united the Sacred Heart of Jesus and Immaculate Heart of Mary into a single theology of divine love, establishing the Congregation of Jesus and Mary (Eudists) to form holy diocesan clergy.',
    relevance: 'St. John Eudes’s devotion to the Two Hearts—alongside his compassionate refuge for trafficked and vulnerable women—joins contemplative liturgy directly with concrete rescue of the wounded.',
    reel: 'Show twin glowing golden hearts framed by lilies and thorns inside a serene Norman stone sanctuary.'
  },
  {
    m: 8, d: 20, y: 1153, cat: 'Saints & Martyrs',
    title: 'Death of St. Bernard of Clairvaux, “Mellifluous Doctor” and Singer of Mary’s Praises',
    loc: 'Clairvaux Abbey, France',
    figs: ['St. Bernard of Clairvaux'],
    summary: 'Abbot of Clairvaux St. Bernard died having founded sixty-eight Cistercian monasteries, shaped the spiritual renewal of twelfth-century Europe, and written immortal Marian prayers including “Look to the Star, Call on Mary.”',
    context: 'Entering impoverished Cîteaux in 1112 with thirty friends and brothers—causing medieval mothers to joke about hiding their sons whenever Bernard preached—his honey-sweet eloquence on the Song of Songs and devotion to Christ’s humanity earned him the title Doctor Mellifluus.',
    relevance: 'Bernard’s timeless counsel during life’s storms—“When the winds of temptation blow, look to the star, call on Mary!”—still steadies anxious hearts nine centuries later.',
    reel: 'Set Bernard’s “Look to the Star, call on Mary” over a dark tossing sea lit by a single luminous golden star.'
  },
  {
    m: 8, d: 21, y: 1879, cat: 'Marian & Miracles',
    title: 'Silent Apparition of Our Lady of Knock with St. Joseph, St. John, and the Eucharistic Lamb',
    loc: 'Knock, County Mayo, Ireland',
    figs: ['Our Lady of Knock', 'St. Joseph', 'St. John the Evangelist'],
    summary: 'For two hours in pouring Irish rain, fifteen villagers ages five to seventy-four beheld a silent heavenly vision on the dry south gable of Knock Parish Church: Mary, St. Joseph, St. John, and the Lamb of God upon an altar.',
    context: 'Occurring during Ireland’s grim “Little Famine” of 1879 without a single spoken word, the apparition presented an unmistakable visual liturgy—linking Mary’s intercession directly to the Eucharistic Lamb of Revelation surrounded by angels. Approved by two Church commissions and visited by Popes John Paul II and Francis.',
    relevance: 'Knock’s two-hour silent vision teaches a noisy world that the deepest presence of God often speaks not in lengthy speeches, but in adoring silence before the Lamb on the altar.',
    reel: 'Contrast grey pouring Irish rain with warm golden light illuminating the dry white gable wall and Eucharistic Lamb of Knock.'
  },
  {
    m: 8, d: 22, y: 1954, cat: 'Marian & Miracles',
    title: 'Pope Pius XII Institutes the Universal Feast of the Queenship of Mary',
    loc: 'Vatican City',
    figs: ['Pope Pius XII'],
    summary: 'Through his encyclical Ad Caeli Reginam, Pope Pius XII established the Feast of the Queenship of the Blessed Virgin Mary—now celebrated every August 22 as the octave day of the Assumption.',
    context: 'Drawing on biblical Davidic kingship—where the Gebirah (Queen Mother) sat beside the king to intercede for the people (1 Kings 2:19)—and ancient hymns like Salve Regina, the Church honors Mary not as a rival to Christ, but as His humble handmaid crowned because she served with perfect love.',
    relevance: 'In Christ’s upside-down Kingdom, Mary’s crown reveals what true greatness looks like: “To reign is to serve.”',
    reel: 'Crown a luminous Baroque portrait of Mary with twelve golden stars echoing Revelation 12 and the ancient Salve Regina.'
  },
  {
    m: 8, d: 23, y: 1617, cat: 'Saints & Martyrs',
    title: 'Death of St. Rose of Lima, First Canonized Saint of the Americas',
    loc: 'Lima, Peru',
    figs: ['St. Rose of Lima', 'St. Martin de Porres'],
    summary: 'At age thirty-one, lay Dominican tertiary St. Rose of Lima died after turning her family’s garden hut into a clinic for impoverished indigenous and enslaved neighbors while praying tirelessly for the conversion of Peru.',
    context: 'Refusing wealthy suitors and living at home to help support her struggling family by selling embroidery and flowers, Rose embodied intense Eucharistic love and sacrificial solidarity with Lima’s outcasts. Canonized in 1671, she became patroness of all the Americas and the Philippines.',
    relevance: 'Rose of Lima proves that even in a small backyard hut, a layperson burning with love for Jesus and the poor can spiritually transform an entire hemisphere.',
    reel: 'Frame crimson Peruvian roses blooming outside a humble adobe garden hermitage in colonial Lima.'
  },
  {
    m: 8, d: 24, y: 410, cat: 'Church & World',
    title: 'Visigothic Sack of Rome Prompts St. Augustine to Write The City of God',
    loc: 'Rome & Hippo Regius',
    figs: ['St. Augustine of Hippo', 'Alaric I'],
    summary: 'When Alaric’s Visigoths breached Rome for the first time in 800 years—yet remarkably spared citizens taking refuge inside St. Peter’s and St. Paul’s basilicas—St. Augustine began writing The City of God.',
    context: 'As shocked pagans blamed Rome’s fall on abandoning traditional Roman gods for Christianity, Augustine spent thirteen years composing his towering masterpiece distinguishing the fleeting “Earthly City” built on self-love from the eternal “City of God” built on love of God.',
    relevance: 'Whenever empires, economies, or political institutions tremble today, Augustine’s City of God steadies Christians with perspective: earthly powers rise and fall, while Christ’s Kingdom stands unshaken.',
    reel: 'Contrast crumbling Roman marble columns with golden calligraphy opening Augustine’s City of God.'
  },
  {
    m: 8, d: 25, y: 1270, cat: 'Saints & Martyrs',
    title: 'Death of King St. Louis IX of France, Model of Just Christian Governance',
    loc: 'Carthage (Tunis), Tunisia',
    figs: ['St. Louis IX of France'],
    summary: 'Dying of dysentery on a bed of ashes whispering Psalm 5, King St. Louis IX left France the jewel-like Sainte-Chapelle, impartial royal courts for the poor, hospitals, and his famous Spiritual Testament to his son.',
    context: 'Deeply formed by his mother Queen Blanche of Castile—who told him she would rather see him dead than commit a mortal sin—Louis personally washed beggars’ feet, sat beneath an oak tree at Vincennes hearing poor peasants’ legal appeals, founded the Sorbonne theology college, and arbitrated peace between rival European monarchs.',
    relevance: 'St. Louis IX’s written advice to his son—“If a poor man has a quarrel with a rich man, sustain the poor man until the truth is made clear”—sets an enduring moral bar for public justice.',
    reel: 'Bathe the screen in the soaring cobalt and crimson stained glass of Paris’s Sainte-Chapelle built by St. Louis IX.'
  },
  {
    m: 8, d: 26, y: 1910, cat: 'Saints & Martyrs',
    title: 'Birth of St. Teresa of Calcutta (Mother Teresa) in Skopje',
    loc: 'Skopje (North Macedonia)',
    figs: ['St. Teresa of Calcutta'],
    summary: 'Born Anjezë Gonxhe Bojaxhiu to a devout Albanian Catholic family and baptized the very next day, Mother Teresa grew up to become the world’s unmistakable icon of Christ’s love for the poorest of the poor.',
    context: 'Later counting August 27 (her Baptism day) as her “true birthday,” young Gonxhe left home at eighteen for Loreto Ireland and India—until hearing Jesus’ “call within a call” on a Darjeeling train in 1946 to quench His thirst on the cross by serving Calcutta’s dying destitute.',
    relevance: 'Mother Teresa’s conviction that “the greatest poverty today is loneliness and the feeling of being unloved” points straight to the hidden suffering in even the wealthiest modern cities.',
    reel: 'Contrast a simple white cotton sari trimmed with three blue stripes beside Mother Teresa’s quote on healing loneliness.'
  },
  {
    m: 8, d: 27, y: 387, cat: 'Saints & Martyrs',
    title: 'Death of St. Monica at Ostia After Witnessing St. Augustine’s Conversion',
    loc: 'Ostia, Italy',
    figs: ['St. Monica', 'St. Augustine of Hippo'],
    summary: 'Having prayed and wept seventeen years for her wayward son’s conversion, North African mother St. Monica died peacefully at the port of Ostia telling Augustine: “Only remember me at the altar of the Lord.”',
    context: 'Days before falling ill on their journey back to Africa, mother and son leaned out a quiet garden window in Ostia sharing a transcendent mystical conversation about eternity recorded in Book IX of Augustine’s Confessions. A bishop had once consoled her: “It is impossible that the son of so many tears should perish.”',
    relevance: 'St. Monica is the cherished patroness of every grieving parent, spouse, or friend praying persistently for loved ones who have drifted far from faith.',
    reel: 'Frame an open wooden courtyard window at Ostia overlooking twilight stars above the Mediterranean Sea.'
  },
  {
    m: 8, d: 28, y: 430, cat: 'Councils & Doctrine',
    title: 'Death of St. Augustine of Hippo While Vandals Besieged His City',
    loc: 'Hippo Regius (Annaba, Algeria)',
    figs: ['St. Augustine of Hippo'],
    summary: 'Refusing to abandon his flock as Vandal armies battered the gates of Hippo, seventy-five-year-old Bishop St. Augustine died praying the Penitential Psalms hung on his bedroom wall.',
    context: 'Over thirty-five years as Bishop of Hippo, Augustine produced over five million surviving words—including Confessions, On the Trinity, and The City of God—shaping Western psychology, theology of grace, just-war ethics, and monastic community life.',
    relevance: 'His opening prayer in Confessions—“You have made us for Yourself, O Lord, and our hearts are restless until they rest in You”—remains the sharpest diagnosis of modern human restlessness ever written.',
    reel: 'Illuminate Augustine’s famous sentence about the restless heart over ancient North African Roman stone arches at dusk.'
  },
  {
    m: 8, d: 29, y: 29, cat: 'Saints & Martyrs',
    title: 'Memorial of the Beheading (Passion) of St. John the Baptist',
    loc: 'Machaerus Fortress (modern Jordan)',
    figs: ['St. John the Baptist', 'Herod Antipas'],
    summary: 'Imprisoned in the desert fortress of Machaerus for courageously telling King Herod Antipas “It is not lawful for you to have your brother’s wife,” St. John the Baptist died rather than flatter corrupt power.',
    context: 'Described by both the Gospels and first-century Jewish historian Josephus, John’s martyrdom foreshadowed Christ’s own Passion and demonstrated that prophets never bend God’s moral law on marriage and justice to please political rulers.',
    relevance: 'In a culture quick to stay silent when truth costs social favor, St. John the Baptist’s bold motto—“He must increase, but I must decrease”—summons Christians to humble, fearless integrity.',
    reel: 'Sweep over the stark barren cliffs of Machaerus above the Dead Sea under a dramatic crimson sunset.'
  },
  {
    m: 8, d: 30, y: 1588, cat: 'Saints & Martyrs',
    title: 'Martyrdom of St. Margaret Ward, the “Pearl of Tyburn”',
    loc: 'Tyburn, London, England',
    figs: ['St. Margaret Ward', 'Fr. Richard Watson'],
    summary: 'Laywoman St. Margaret Ward smuggled a rope in a food basket to help a tortured Catholic priest escape Bridewell Prison—and joyfully chose hanging at Tyburn over betraying his hiding place.',
    context: 'Arrested immediately after the rope was traced back to her, Margaret endured eight days of agonizing suspension by her wrists yet refused to inform on Fr. Watson or attend state Protestant services to save her life. Canonized among the Forty Martyrs of England and Wales in 1970.',
    relevance: 'Margaret Ward shows the extraordinary heroism of ordinary Catholic laywomen who risked everything so the Mass and sacraments would never vanish.',
    reel: 'Focus on a woven hemp rope coiled inside a wicker basket beside Tudor stone prison bars.'
  },
  {
    m: 8, d: 31, y: 1240, cat: 'Missions & Orders',
    title: 'Death of St. Raymond Nonnatus, Patron of the Unborn and Ransomer of Slaves',
    loc: 'Cardona, Catalonia, Spain',
    figs: ['St. Raymond Nonnatus'],
    summary: 'Delivered by emergency surgical extraction after his mother died in childbirth (hence “Nonnatus”—“not born”), Mercedarian friar St. Raymond gave himself as a hostage in Algiers to ransom enslaved Christians.',
    context: 'When his ransom money ran out in North Africa, Raymond obeyed the Mercedarian fourth vow by surrendering his own freedom to free another captive. Even after his captors pierced his lips with a padlock to silence his preaching, he converted guards through silent patience until ransomed and named cardinal.',
    relevance: 'Beloved patron of expectant mothers, midwives, and unborn babies, St. Raymond unites pro-life reverence with sacrificial courage to set captives free.',
    reel: 'Contrast a wrought-iron padlock shattered into golden light with the white Mercedarian habit and cross.'
  },

  // ===================== SEPTEMBER (30 days) =====================
  {
    m: 9, d: 1, y: 1989, cat: 'Church & World',
    title: 'World Day of Prayer for the Care of Creation Initiated Across East and West',
    loc: 'Constantinople & Vatican City',
    figs: ['Ecumenical Patriarch Dimitrios I', 'Pope Francis'],
    summary: 'First proclaimed on September 1, 1989 by the Ecumenical Patriarchate and formally embraced across the Catholic Church by Pope Francis in 2015, September 1 opens the annual Season of Creation.',
    context: 'Coinciding with the start of the Byzantine liturgical year, this shared annual day unites Catholics, Orthodox, and Christians worldwide in thanksgiving for God’s creation and repentance for wasteful exploitation of earth and poor communities.',
    relevance: 'Praying together on September 1 turns stewardship of creation into a concrete bridge of Christian unity and gratitude toward the Creator.',
    reel: 'Open on golden morning light streaming through mountain pines and rushing streams echoing Psalm 104.'
  },
  {
    m: 9, d: 2, y: 1792, cat: 'Saints & Martyrs',
    title: 'September Massacres Claim 191 Blessed Martyrs of Paris During the French Revolution',
    loc: 'Carmes Prison & Abbey of Saint-Germain, Paris',
    figs: ['Blessed Jean-Marie du Lau', '191 Martyrs of September 1792'],
    summary: 'Over two brutal days in Paris, three bishops and 188 priests, religious, and laypeople were massacred in cold blood for refusing the anti-Catholic Civil Constitution of the Clergy.',
    context: 'Refusing to swear an oath separating the French Church from communion with the Pope, Archbishop Jean-Marie du Lau of Arles and nearly two hundred companions prayed peacefully in the Carmelite garden before mobs hacked them down. Beatified by Pope Pius XI in 1926.',
    relevance: 'The September Martyrs witness that the Church’s communion with the Successor of Peter is not a political detail—it is a bond worth defending with one’s life.',
    reel: 'Show quiet Parisian convent garden walls bearing memorial names beneath autumn light.'
  },
  {
    m: 9, d: 3, y: 590, cat: 'Popes & Magisterium',
    title: 'Consecration of Pope St. Gregory the Great Begins a Golden Age of Papal Service',
    loc: 'Rome, Italy',
    figs: ['Pope St. Gregory the Great'],
    summary: 'Reluctantly pulled from his Roman monastery during a deadly plague, St. Gregory the Great was consecrated Bishop of Rome on September 3, 590—leading penitential litanies and rebuilding Western Christendom.',
    context: 'According to venerable Roman tradition, as Gregory led weeping citizens in a sevenfold penitential procession praying for deliverance from the plague, the Archangel Michael appeared sheathing his sword atop Hadrian’s Mausoleum—forever giving it the name Castel Sant’Angelo.',
    relevance: 'Celebrated every September 3 as St. Gregory’s universal memorial, his election reminds leaders that the wisest shepherds are often those who never sought power.',
    reel: 'Sweep across the bronze statue of St. Michael sheathing his sword atop Rome’s Castel Sant’Angelo at sunrise.'
  },
  {
    m: 9, d: 4, y: 2016, cat: 'Saints & Martyrs',
    title: 'Canonization of St. Teresa of Calcutta Before Over 100,000 Pilgrims in Rome',
    loc: 'St. Peter’s Square, Vatican City',
    figs: ['Pope Francis', 'St. Teresa of Calcutta'],
    summary: 'Nineteen years after her death, Pope Francis canonized Mother Teresa of Calcutta—praising her as a tireless dispenser of God’s mercy who made herself heard before world powers on behalf of the forgotten.',
    context: 'Honoring the Albanian-born founder of the Missionaries of Charity—who served the dying, lepers, and unborn babies despite carrying a fifty-year interior “dark night” of spiritual dryness—the canonization celebrated heroic fidelity even when God feels silent.',
    relevance: 'Mother Teresa’s hidden interior darkness encourages every believer who struggles to “feel” God in prayer: love is proven not by emotional highs, but by faithful action.',
    reel: 'Show Mother Teresa’s smiling tapestry on St. Peter’s Basilica above her words: “Do small things with great love.”'
  },
  {
    m: 9, d: 5, y: 1997, cat: 'Saints & Martyrs',
    title: 'Death of St. Teresa of Calcutta After Half a Century Serving the Poorest of the Poor',
    loc: 'Kolkata (Calcutta), India',
    figs: ['St. Teresa of Calcutta'],
    summary: 'At age eighty-seven, Mother Teresa passed away peacefully at the Motherhouse in Calcutta, leaving over 4,000 Missionaries of Charity serving across 123 nations and receiving a rare Indian state funeral.',
    context: 'Starting in 1948 with just five rupees in her pocket and a white cotton sari, Mother Teresa built homes for the dying, orphanages, AIDS hospices, and soup kitchens across the globe. At her funeral, Hindu, Muslim, Sikh, and Christian leaders stood side by side weeping for the “Saint of the Gutters.”',
    relevance: 'Her simple “Five-Finger Gospel”—counting “You — did — it — to — Me” on one hand—remains the clearest summary of Christian charity ever taught.',
    reel: 'Count out the five words “You did it to Me” gently beside a glowing vigil candle in Calcutta.'
  },
  {
    m: 9, d: 6, y: 1968, cat: 'Church & World',
    title: 'Medellín Conference of Latin American Bishops Concludes with Preferential Option for the Poor',
    loc: 'Medellín, Colombia',
    figs: ['Pope St. Paul VI', 'CELAM Bishops'],
    summary: 'Opened by Pope St. Paul VI during the first-ever papal visit to Latin America, the Second General Conference of CELAM in Medellín concluded on September 6, applying Vatican II to Latin America’s poor.',
    context: 'Confronting crushing poverty, illiteracy, and military dictatorships across the continent, the Latin American bishops committed the Church to nonviolent Gospel solidarity with the marginalized—a pastoral vision later purified and deepened in St. John Paul II’s social encyclicals and the 2007 Aparecida Document.',
    relevance: 'The Catholic “preferential option for the poor”—never excluding anyone, but loving the vulnerable first just as Jesus did—now anchors Catholic social teaching worldwide.',
    reel: 'Sweep across the Andean valley of Medellín with scenes of vibrant Latin American parish community solidarity.'
  },
  {
    m: 9, d: 7, y: 2025, cat: 'Saints & Martyrs',
    title: 'Canonization of St. Carlo Acutis and St. Pier Giorgio Frassati by Pope Leo XIV',
    loc: 'St. Peter’s Square, Vatican City',
    figs: ['Pope Leo XIV', 'St. Carlo Acutis', 'St. Pier Giorgio Frassati'],
    summary: 'In a jubilant Jubilee Year ceremony, Pope Leo XIV canonized fifteen-year-old computer programmer Carlo Acutis—the first millennial saint—alongside Alpine mountaineer Pier Giorgio Frassati.',
    context: 'Born in 1991, jeans-and-sneakers-wearing teenager Carlo coded an international website cataloging Eucharistic miracles before leukemia claimed him in 2006, famously calling the Eucharist his “highway to heaven.” Canonized together with Pier Giorgio, they became radiant twin icons for twenty-first-century youth.',
    relevance: 'St. Carlo Acutis’s motto—“All people are born as originals, but many die as photocopies”—challenges digital-age teens to use technology for evangelization and put daily Eucharist first.',
    reel: 'Place St. Carlo Acutis’s laptop screen of Eucharistic miracles beside a glowing golden monstrance.'
  },
  {
    m: 9, d: 8, y: 1565, cat: 'Missions & Orders',
    title: 'First Parish Mass Celebrated at St. Augustine, Florida on the Nativity of Mary',
    loc: 'St. Augustine, Florida',
    figs: ['Fr. Francisco López de Mendoza Grajales', 'Pedro Menéndez de Avilés'],
    summary: 'Fifty-five years before the Pilgrims landed at Plymouth Rock, Fr. Francisco López celebrated the first parish Mass in what is now the United States on the Feast of the Nativity of Mary, followed by a shared feast with the Timucua people.',
    context: 'Landing at the site now honored as the Shrine of Our Lady of La Leche (“Mission Nombre de Dios”), the Spanish settlers and indigenous Timucua shared a historic thanksgiving meal after Mass—establishing the oldest continuously active Catholic parish in the continental United States.',
    relevance: 'Remembering September 8, 1565 reveals that Catholic worship and Marian devotion were woven into North American soil from its very earliest European-indigenous encounters.',
    reel: 'Pan across the soaring 208-foot Great Cross overlooking Matanzas Bay in St. Augustine at sunrise.'
  },
  {
    m: 9, d: 9, y: 1654, cat: 'Saints & Martyrs',
    title: 'Death of St. Peter Claver, “Slave of the Slaves Forever” in Cartagena',
    loc: 'Cartagena, Colombia',
    figs: ['St. Peter Claver, S.J.'],
    summary: 'Catalan Jesuit priest St. Peter Claver died after spending forty heroic years meeting every arriving slave ship in Cartagena’s brutal harbor with food, medicine, interpreters, and fierce love—baptizing over 300,000 enslaved Africans.',
    context: 'Appalled by the horrors of the transatlantic slave trade, Claver signed his final vows “Peter Claver, slave of the Africans forever.” Descending into suffocating ship holds others fled in revulsion, he washed rotting sores, hugged terrified captives, organized Afro-Colombian catechists, and denounced cruel plantation masters.',
    relevance: 'Named patron saint of racial justice and human rights ministries, St. Peter Claver embodies concrete, fearless solidarity with every person whose dignity is trampled by greed.',
    reel: 'Show Caribbean harbor stone walls of Cartagena opening into gentle healing hands bringing bread, water, and embrace.'
  },
  {
    m: 9, d: 10, y: 1622, cat: 'Saints & Martyrs',
    title: 'Great Martyrdom of Nagasaki Claims Fifty-Five Japanese and Missionary Catholics',
    loc: 'Nagasaki, Japan',
    figs: ['Blessed Charles Spinola, S.J.', 'Blessed Sebastian Kimura', 'Blessed Lucia de Freitas'],
    summary: 'On a single day at Nishizaka Hill, twenty-five Catholics were burned alive and thirty beheaded—including eighty-year-old Japanese laywoman Lucia de Freitas and young children—refusing to renounce Christ.',
    context: 'Witnessed by over thirty thousand onlookers during Tokugawa Shogunate persecution, the victims included Fr. Sebastian Kimura (the first Japanese-born priest ever ordained) alongside entire lay families who had sheltered priests. Their joyful singing amid the flames kept underground faith burning in Japan for 250 years.',
    relevance: 'The 1622 martyrs remind the Church that lay families—mothers, fathers, and children—are just as capable of heroic fidelity as ordained missionaries.',
    reel: 'Illuminate fifty-five quiet candles lined along the stone terrace of Nishizaka Hill overlooking Nagasaki Bay.'
  },
  {
    m: 9, d: 11, y: 2001, cat: 'Saints & Martyrs',
    title: 'Heroic Final Ministry of Fr. Mychal Judge, O.F.M., “Victim 0001” at the World Trade Center',
    loc: 'New York City, New York',
    figs: ['Fr. Mychal Judge, O.F.M.'],
    summary: 'Rushing straight into the North Tower to anoint dying victims and pray aloud for firefighters on 9/11, beloved FDNY Franciscan chaplain Fr. Mychal Judge was killed by falling debris while whispering “Jesus, please end this right now!”',
    context: 'A joyful Franciscan priest known for embracing New York’s firefighters, homeless, and suffering without judgment, Fr. Judge was carried from the rubble by five first responders in an iconic Pietà-like photograph that moved the world—and his prayer “Lord, take me where You want me to go” echoed globally.',
    relevance: 'Fr. Mychal Judge embodies the shepherd who runs toward danger while others flee, bringing Christ’s sacramental presence into humanity’s darkest hour.',
    reel: 'Frame Fr. Mychal Judge’s famous morning prayer over golden morning light rising across Lower Manhattan.'
  },
  {
    m: 9, d: 12, y: 1683, cat: 'Marian & Miracles',
    title: 'Victory at the Battle of Vienna Prompts the Universal Feast of the Most Holy Name of Mary',
    loc: 'Vienna, Austria',
    figs: ['Blessed Pope Innocent XI', 'King Jan III Sobieski', 'Blessed Marco d’Aviano'],
    summary: 'After Polish King Jan III Sobieski led history’s largest cavalry charge to lift the two-month Ottoman siege of Vienna—writing “We came, we saw, God conquered”—Blessed Pope Innocent XI extended the Feast of the Holy Name of Mary universally.',
    context: 'Before the decisive battle on Kahlenberg Hill, Capuchin friar Blessed Marco d’Aviano celebrated dawn Mass with Sobieski serving as altar server, uniting fractured European rivals in prayer under Our Lady’s banner to preserve Central Europe’s Christian heritage.',
    relevance: 'Every September 12, invoking the Most Holy Name of Mary reminds believers that in spiritual combat—just as in history’s darkest crises—humble reliance on God’s providence prevails.',
    reel: 'Pan over sunlit Kahlenberg Hill overlooking Vienna’s St. Stephen’s Cathedral spire and golden Marian monogram.'
  },
  {
    m: 9, d: 13, y: 335, cat: 'Sacred Art & Culture',
    title: 'Dedication of Constantine’s Basilica of the Holy Sepulchre in Jerusalem',
    loc: 'Jerusalem',
    figs: ['Emperor Constantine I', 'St. Macarius of Jerusalem', 'Eusebius of Caesarea'],
    summary: 'Bishops gathered from across the Mediterranean to consecrate the grand Basilica of the Resurrection built over Calvary and Christ’s Empty Tomb—directly giving birth to the Feast of the Exaltation of the Holy Cross.',
    context: 'The very next day—September 14, 335—the relic of the True Cross was solemnly displayed to cheering crowds for veneration for the first time, establishing both September 13–14 as one of Christianity’s earliest universal liturgical feasts.',
    relevance: 'Nearly 1,700 years later, pilgrims from every Catholic and Orthodox tradition still kneel inside the Holy Sepulchre touching the rock of Golgotha and the stone of the Resurrection.',
    reel: 'Enter the ancient sunlit rotunda of the Anastasis (Holy Sepulchre) as Greek and Latin chant fills the dome.'
  },
  {
    m: 9, d: 14, y: 407, cat: 'Councils & Doctrine',
    title: 'Death of St. John Chrysostom (“Golden-Mouthed”) in Exile',
    loc: 'Comana Pontica (modern Turkey)',
    figs: ['St. John Chrysostom'],
    summary: 'Exiled on a brutal forced march by Empress Eudoxia for denouncing court greed and luxury, Archbishop St. John Chrysostom died whispering his lifelong motto: “Glory be to God for all things!”',
    context: 'Christianity’s greatest patristic preacher, Chrysostom exposed hypocrisy among wealthy elites who gilded church altars while ignoring starving beggars outside the doors—declaring “If you cannot find Christ in the beggar at the church door, you will not find Him in the chalice.” His Divine Liturgy is still prayed every Sunday across the Byzantine world.',
    relevance: 'Chrysostom’s fearless sermons linking Eucharistic reverence directly to generous care for the poor remain an urgent wake-up call for every comfortable society.',
    reel: 'Set Chrysostom’s bold quote linking the chalice and the beggar over Byzantine golden mosaic light.'
  },
  {
    m: 9, d: 15, y: 1814, cat: 'Marian & Miracles',
    title: 'Pope Pius VII Extends the Feast of Our Lady of Sorrows Universally',
    loc: 'Rome, Italy',
    figs: ['Pope Pius VII', 'Our Lady of Sorrows'],
    summary: 'Following his liberation from Napoleonic captivity, Pope Pius VII placed the Feast of Our Lady of Sorrows permanently on September 15—the day immediately after the Exaltation of the Holy Cross.',
    context: 'Tracing its liturgical roots to the medieval Servite Order and the sublime sequence Stabat Mater, placing Our Lady of Sorrows right beside the Cross highlights Mary’s steadfast faith standing beneath Calvary when nearly everyone else fled.',
    relevance: 'In moments of grief, bereavement, or quiet heartbreak, Our Lady of Sorrows assures sufferers that tears are never a failure of faith—Mary herself wept at the foot of the Cross.',
    reel: 'Illuminate Michelangelo’s marble Pietà in soft chiaroscuro as a single tear gleams beside seven symbolic golden swords.'
  },
  {
    m: 9, d: 16, y: 258, cat: 'Saints & Martyrs',
    title: 'Martyrdom of St. Cyprian of Carthage and Pope St. Cornelius’s Shared Witness',
    loc: 'Carthage (Tunisia) & Rome',
    figs: ['St. Cyprian of Carthage', 'Pope St. Cornelius'],
    summary: 'Celebrated together on September 16, Bishop St. Cyprian and Pope St. Cornelius defended Christ’s mercy toward lapsed Christians who repented after persecution—and both died as martyrs.',
    context: 'When harsh rigorists (Novatianists) claimed Christians who broke under Roman torture could never be readmitted to Communion, Cornelius in Rome and Cyprian in North Africa stood together for sacramental reconciliation through penance. When the Roman proconsul pronounced Cyprian’s death sentence on September 14, 258, Cyprian replied simply: “Thanks be to God!”',
    relevance: 'Cornelius and Cyprian prove the Church is a hospital of mercy for repentant sinners, never an exclusive club for the supposedly flawless.',
    reel: 'Bridge ancient marble ruins of Carthage and Rome’s Catacomb of St. Callixtus with Cyprian’s serene words “Deo Gratias!”'
  },
  {
    m: 9, d: 17, y: 1224, cat: 'Marian & Miracles',
    title: 'St. Francis of Assisi Receives the Stigmata on Mount La Verna',
    loc: 'Mount La Verna, Tuscany, Italy',
    figs: ['St. Francis of Assisi'],
    summary: 'During a forty-day fast before the Feast of St. Michael on rugged Mount La Verna, St. Francis beheld a six-winged seraph bearing the Crucified Christ and became the first documented stigmatist in Christian history.',
    context: 'Deeply praying to feel both the pain and the boundless love of Christ’s Passion, Francis bore the visible bleeding wounds of Jesus’ hands, feet, and side for his final two years—hiding them humbly beneath his sleeves while composing his radiant Canticle of the Creatures.',
    relevance: 'The Stigmata of St. Francis testify that authentic Christian mysticism never escapes the Cross—it conforms the whole person, body and soul, into the image of Jesus’ self-giving love.',
    reel: 'Pan across misty beech forests of Mount La Verna to a shaft of golden dawn illuminating Giotto’s fresco of the Stigmata.'
  },
  {
    m: 9, d: 18, y: 1663, cat: 'Saints & Martyrs',
    title: 'Death of St. Joseph of Cupertino, Patron of Students and Exam-Takers',
    loc: 'Osimo, Italy',
    figs: ['St. Joseph of Cupertino, O.F.M. Conv.'],
    summary: 'Nicknamed “the Gaper” as a slow, struggling youth who barely passed his seminary exams, Franciscan friar St. Joseph of Cupertino died famous for astonishing mystical levitations during Mass and profound humility.',
    context: 'Rejected by two religious communities for clumsiness and poor academics, Joseph passed his priestly exam only because the examiner happened to ask him about the one Gospel verse he knew well! Thereafter his ecstatic joy in God’s presence lifted him physically off the floor over seventy documented times—even once before Pope Urban VIII.',
    relevance: 'Beloved by anxious students before every exam, St. Joseph of Cupertino proves that God’s grace delights in elevating those the world labels slow or unimpressive.',
    reel: 'Show candlelit Baroque nave arches soaring upward with Joseph’s joyful trust in God’s providence.'
  },
  {
    m: 9, d: 19, y: 2024, cat: 'Marian & Miracles',
    title: 'Vatican Grants Historic Nihil Obstat to the Spiritual Experience of Medjugorje',
    loc: 'Vatican City & Medjugorje',
    figs: ['Pope Francis', 'Cardinal Víctor Manuel Fernández'],
    summary: 'With Pope Francis’s approval, the Dicastery for the Doctrine of the Faith published the Note “The Queen of Peace,” granting the highest positive discernment (Nihil Obstat) to devotion at Medjugorje.',
    context: 'Evaluated under the Church’s updated 2024 norms for discerning supernatural phenomena, the Vatican highlighted over forty years of unmistakable spiritual fruits—abundant conversions, vocations, confessions, healed families, and peaceful Marian prayer—officially authorizing public pilgrimages worldwide.',
    relevance: 'On the very anniversary of Our Lady of La Salette (September 19, 1846), the 2024 Nihil Obstat opened a new chapter of ecclesial communion and peace for millions of Marian pilgrims.',
    reel: 'Connect the historic September 19, 2024 Vatican document seal with sunlit pilgrims praying the Rosary at St. James Church in Medjugorje.'
  },
  {
    m: 9, d: 20, y: 1918, cat: 'Marian & Miracles',
    title: 'St. Padre Pio Receives the Visible Stigmata in San Giovanni Rotondo',
    loc: 'San Giovanni Rotondo, Italy',
    figs: ['St. Padre Pio of Pietrelcina, O.F.M. Cap.'],
    summary: 'Kneeling in thanksgiving before the choir loft crucifix after celebrating Mass, Capuchin friar Padre Pio received the visible bleeding wounds of Christ’s Passion—bearing them for exactly fifty years.',
    context: 'Examined repeatedly by independent secular physicians Drs. Luigi Romanelli and Giorgio Festa, the five wounds stayed open and fresh without ever infecting for half a century while Padre Pio spent 10–14 hours daily hearing confessions and built Casa Sollievo della Sofferenza hospital. Days before his death in September 1968, the wounds vanished without a single scar.',
    relevance: 'Padre Pio’s fifty years of silent sacrifice and tireless confessional mercy invite modern believers into his favorite threefold recipe for peace: “Pray, hope, and don’t worry.”',
    reel: 'Focus softly on the wooden choir loft crucifix of Santa Maria delle Grazie in San Giovanni Rotondo.'
  },
  {
    m: 9, d: 21, y: 1599, cat: 'Sacred Art & Culture',
    title: 'Feast of St. Matthew and Caravaggio’s Calling of St. Matthew Tradition',
    loc: 'San Luigi dei Francesi, Rome',
    figs: ['St. Matthew the Apostle', 'Caravaggio'],
    summary: 'Honored on September 21, despised tax collector Levi left his counting table instantly when Jesus said “Follow me”—immortalized in 1599–1600 by Caravaggio’s breathtaking masterpiece in Rome.',
    context: 'In San Luigi dei Francesi—where future Pope Francis often sat in quiet prayer before his election—Caravaggio painted a single shaft of golden grace cutting through a dim tavern onto a startled Matthew pointing at himself as if asking, “Who, me?” Matthew went on to author the first Gospel and seal his witness in martyrdom.',
    relevance: 'Caravaggio’s Calling of St. Matthew captures every conversion in history: Christ walks straight into our tangled, compromised lives and calls us by name—not because we are worthy, but because He is merciful.',
    reel: 'Follow the dramatic diagonal shaft of golden chiaroscuro light across Caravaggio’s Calling of St. Matthew.'
  },
  {
    m: 9, d: 22, y: 287, cat: 'Saints & Martyrs',
    title: 'Martyrdom of St. Maurice and the Theban Legion in the Swiss Alps',
    loc: 'Agaunum (Saint-Maurice), Switzerland',
    figs: ['St. Maurice', 'The Theban Legion'],
    summary: 'Egyptian Christian commander St. Maurice and his entire Roman legion refused Emperor Maximian’s order to massacre fellow Christians and offer pagan sacrifice—laying down their weapons to be executed in the Alpine valley.',
    context: 'Recruited from Thebes in Upper Egypt and stationed in modern-day Switzerland, the black African commander Maurice answered the emperor with immortal civic clarity: “We are your soldiers, O Emperor, but also servants of God; we cannot obey you by denying our Creator.” Saint-Maurice Abbey, founded at their shrine in 515, is the oldest continuously inhabited abbey in Western Europe.',
    relevance: 'St. Maurice embodies both the ancient African roots of global Catholicism and the moral courage of conscientious objection when unlawful orders violate God’s law.',
    reel: 'Sweep through misty Swiss Alpine cliffs to the 1,500-year-old Abbey of Saint-Maurice and classical portraits of the African commander.'
  },
  {
    m: 9, d: 23, y: 1968, cat: 'Saints & Martyrs',
    title: 'Death of St. Padre Pio Holding His Rosary and Whispering “Gesù, Maria”',
    loc: 'San Giovanni Rotondo, Italy',
    figs: ['St. Padre Pio of Pietrelcina'],
    summary: 'Hours after celebrating his final Mass marking the fiftieth anniversary of his stigmata, eighty-one-year-old St. Padre Pio passed into eternity fingering his rosary and repeating “Jesus, Mary.”',
    context: 'Over 100,000 mourners filled tiny San Giovanni Rotondo for his funeral. Having endured decades of skepticism, Vatican restrictions, and agonizing physical trials without a word of bitterness, Padre Pio was canonized in 2002 by St. John Paul II—who had once gone to confession to him as a young Polish priest in 1947.',
    relevance: 'Padre Pio’s unshakable loyalty to the Church even during years of painful restriction teaches modern Catholics how true saints respond to trials: with obedience, confession, and the Rosary.',
    reel: 'Show flickering votive candles before Padre Pio’s sanctuary as his last whispered words “Gesù, Maria” appear.'
  },
  {
    m: 9, d: 24, y: 1218, cat: 'Marian & Miracles',
    title: 'Feast of Our Lady of Mercy (Ransom) and Founding of the Mercedarian Order',
    loc: 'Barcelona, Spain',
    figs: ['St. Peter Nolasco', 'St. Raymond of Peñafort', 'King James I of Aragon'],
    summary: 'Celebrated on September 24, Our Lady of Mercy inspired merchant St. Peter Nolasco to establish the Mercedarian Order—taking a solemn fourth vow to surrender themselves as hostages to free Christian slaves.',
    context: 'In an era when tens of thousands of Christians captured by Mediterranean pirates languished in brutal captivity, the Mercedarians ransomed an estimated 70,000+ captives across centuries—turning Marian devotion into concrete liberation of human beings.',
    relevance: 'Our Lady of Ransom inspires modern ministries fighting human trafficking, wrongful imprisonment, and modern addictions that enslave human hearts.',
    reel: 'Show broken iron chains resting on sunlit Mediterranean limestone beneath the white shield of the Mercedarians.'
  },
  {
    m: 9, d: 25, y: 1625, cat: 'Missions & Orders',
    title: 'St. Vincent de Paul’s Early Missions Launch the Congregation of the Mission (Vincentians)',
    loc: 'Paris & Folleville, France',
    figs: ['St. Vincent de Paul'],
    summary: 'Moved by the spiritual neglect of poor French peasants, St. Vincent de Paul gathered priests in 1625 to found the Congregation of the Mission—transforming both rural evangelization and seminary formation.',
    context: 'Formerly enslaved himself by Barbary corsairs in Tunis according to early accounts, Vincent turned his boundless organizing energy toward serving galley convicts, abandoned infants, and famine refugees—calling the poor “our lords and masters.”',
    relevance: 'Today the Society of St. Vincent de Paul (founded later by Blessed Frédéric Ozanam in his honor) remains one of the largest lay-run charity networks on earth, serving millions of neighbors in person.',
    reel: 'Show warm hands distributing fresh bread and visiting lonely elders in quiet urban neighborhoods.'
  },
  {
    m: 9, d: 26, y: 1897, cat: 'Popes & Magisterium',
    title: 'Birth of Giovanni Battista Montini, Future Pope St. Paul VI',
    loc: 'Concesio, Brescia, Italy',
    figs: ['Pope St. Paul VI'],
    summary: 'Born in Lombardy, Giovanni Battista Montini guided the Second Vatican Council to its historic conclusion, became the first “Pilgrim Pope” to fly across continents, and authored Humanae Vitae and Evangelii Nuntiandi.',
    context: 'Stepping into the papacy after St. John XXIII’s death in 1963, Paul VI steered 2,500 bishops through complex debates with remarkable patience, embraced Orthodox Patriarch Athenagoras in Jerusalem in 1964, addressed the United Nations crying “No more war!”, and penned Evangelii Nuntiandi—considered the modern Magna Carta of evangelization.',
    relevance: 'Paul VI’s insight—“Modern man listens more willingly to witnesses than to teachers, and if he does listen to teachers, it is because they are witnesses”—remains the golden law of Catholic witness.',
    reel: 'Pair archival imagery of Paul VI embracing Patriarch Athenagoras on the Mount of Olives with his timeless quote on witnesses.'
  },
  {
    m: 9, d: 27, y: 1540, cat: 'Missions & Orders',
    title: 'Pope Paul III Formally Approves the Society of Jesus with Regimini Militantis Ecclesiae',
    loc: 'Rome, Italy',
    figs: ['Pope Paul III', 'St. Ignatius of Loyola'],
    summary: 'With the papal bull Regimini Militantis Ecclesiae, Pope Paul III officially established the Society of Jesus—unleashing a global wave of Catholic schools, observatories, linguistics, and missionary zeal.',
    context: 'Breaking with medieval expectations of cloistered choir recitation, Ignatius designed a mobile, deeply educated order bound by a special fourth vow of obedience to the pope for missions—ready to travel anywhere in the world at a moment’s notice for the greater glory of God.',
    relevance: 'From Georgetown and Fordham to Manila’s Ateneo and the Vatican Observatory, the Jesuit educational and scientific legacy born on September 27, 1540 still touches millions of students daily.',
    reel: 'Display the IHS golden sunburst emblem radiating from Renaissance Rome across universities and missions worldwide.'
  },
  {
    m: 9, d: 28, y: 935, cat: 'Saints & Martyrs',
    title: 'Martyrdom of St. Wenceslaus of Bohemia, the “Good King Wenceslas” of Carol Lore',
    loc: 'Stará Boleslav, Bohemia (Czech Republic)',
    figs: ['St. Wenceslaus'],
    summary: 'Duke St. Wenceslaus was murdered at the church door on his way to morning Mass by his ambitious brother Boleslaus, remembered across centuries for secretly bringing food and firewood to the poor in winter.',
    context: 'Raised in deep Christian devotion by his martyred grandmother St. Ludmila, young Duke Wenceslaus abolished brutal executions, secretly harvested wheat and pressed wine with his own hands for the Mass, and promoted peace with neighboring German states—earning immediate veneration as eternal patron of the Czech lands.',
    relevance: 'Behind the beloved Christmas carol stands a real tenth-century young ruler who proved that genuine strength bows before the altar and cares quietly for the freezing poor.',
    reel: 'Show snow-dusted stone steps of Stará Boleslav Church beside a lantern lighting a winter path for the poor.'
  },
  {
    m: 9, d: 29, y: 490, cat: 'Marian & Miracles',
    title: 'Feast of the Archangels Michael, Gabriel, and Raphael (Michaelmas)',
    loc: 'Mount Gargano & Rome, Italy',
    figs: ['St. Michael', 'St. Gabriel', 'St. Raphael'],
    summary: 'Tracing its Roman origin to the fifth-century dedication of St. Michael’s basilica on the Via Salaria (and Monte Gargano’s cave shrine), September 29 celebrates God’s three named Archangels.',
    context: 'Uniting Michael (“Who is like God?”, defender in spiritual battle), Gabriel (“Strength of God”, messenger of the Incarnation), and Raphael (“God heals”, companion of travelers and marriage in Tobit), the Church affirms that the invisible spiritual realm is active, personal, and aligned in service of Christ.',
    relevance: 'In a materialist age that reduces reality to atoms and algorithms—while ironically flirting with occult darkness—the Archangels remind Christians we are surrounded by heaven’s luminous defenders.',
    reel: 'Contrast rugged sunlit cliffs of Monte Gargano’s Archangel cave sanctuary with three classical portraits of Michael, Gabriel, and Raphael.'
  },
  {
    m: 9, d: 30, y: 420, cat: 'Councils & Doctrine',
    title: 'Death of St. Jerome in Bethlehem, Translator of the Latin Vulgate Bible',
    loc: 'Bethlehem, Palestine',
    figs: ['St. Jerome', 'Pope St. Damasus I', 'St. Paula'],
    summary: 'Working thirty-four years in a rock cave beside Christ’s birthplace in Bethlehem, scholar-hermit St. Jerome translated the entire Bible directly from Hebrew and Greek into Latin—gifting the West the Vulgate.',
    context: 'Commissioned by Pope St. Damasus I in 382 and supported by noble Roman scholarly women St. Paula and St. Eustochium, fiery-tempered Jerome mastered Hebrew with local rabbis so Christians could encounter Scripture accurately. His famous warning still rings out: “Ignorance of Scripture is ignorance of Christ.”',
    relevance: 'Every time Catholics open a Bible study or daily Mass reading, they inherit St. Jerome’s passionate conviction that Scripture is the living voice of Jesus Christ.',
    reel: 'Illuminate a stone cave desk in Bethlehem stacked with Hebrew scrolls and Latin codices beside “Ignorance of Scripture is ignorance of Christ.”'
  }
];

export const Q3_HISTORY_ENTRIES: CatholicHistoryEntry[] = hydrateEntries(Q3_RAW);
