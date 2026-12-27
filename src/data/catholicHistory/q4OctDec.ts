import { hydrateEntries, type CatholicHistoryEntry, type RawHistoryTuple } from './types';

const Q4_RAW: RawHistoryTuple[] = [
  // ===================== OCTOBER (31 days) =====================
  {
    m: 10, d: 1, y: 1997, cat: 'Councils & Doctrine',
    title: 'Proclamation of St. Thérèse of Lisieux as the Youngest Doctor of the Church',
    loc: 'St. Peter’s Square, Vatican City',
    figs: ['Pope St. John Paul II', 'St. Thérèse of Lisieux'],
    summary: 'Marking the centenary of her death, Pope St. John Paul II declared twenty-four-year-old Carmelite nun St. Thérèse of Lisieux the 33rd Doctor of the Universal Church—affirming her “Little Way” as sublime theology.',
    context: 'Never attending a university or authoring dry academic tomes, Thérèse discovered through deep Scripture reading that the heart of the Church is love—and that spiritual childhood trusts God’s mercy like a small child lifted up by a father’s elevator rather than straining up a steep stairway of perfectionism.',
    relevance: 'Honored alongside Augustine and Aquinas, St. Thérèse assures overwhelmed modern believers that holiness is not for spiritual athletes alone, but for every humble soul trusting Jesus.',
    reel: 'Show St. Thérèse’s handwritten manuscript notebook opening into sunlit clouds above St. Peter’s Square.'
  },
  {
    m: 10, d: 2, y: 1928, cat: 'Missions & Orders',
    title: 'Founding of Opus Dei on the Feast of the Holy Guardian Angels',
    loc: 'Madrid, Spain',
    figs: ['St. Josemaría Escrivá'],
    summary: 'While praying during a retreat in Madrid on the Feast of the Guardian Angels, twenty-six-year-old Fr. Josemaría Escrivá received the foundational vision of Opus Dei—a pathway to holiness in ordinary lay life.',
    context: 'Hearing church bells ring across Madrid, Escrivá saw men and women of every profession—physicians, mothers, farmers, scholars, artisans—sanctifying the world from within without abandoning their secular vocations. On this same date in 1608, Pope Paul V had placed the Guardian Angels on the universal Roman Calendar.',
    relevance: 'Both the Guardian Angels and the founding of Opus Dei remind busy laypeople that heaven walks right beside us inside ordinary offices, kitchens, and neighborhoods.',
    reel: 'Contrast quiet Madrid retreat room windows with the vibrant daily rhythm of modern lay work offered to God.'
  },
  {
    m: 10, d: 3, y: 1226, cat: 'Saints & Martyrs',
    title: 'Transitus of St. Francis of Assisi at the Portiuncula',
    loc: 'Assisi, Italy',
    figs: ['St. Francis of Assisi'],
    summary: 'Laid naked on the bare Umbrian earth he loved so dearly, blind and bearing Christ’s stigmata, St. Francis welcomed “Sister Death” chanting Psalm 142 surrounded by weeping friars.',
    context: 'Before breathing his last on the evening of October 3, Francis blessed bread and shared it with his brothers in echo of the Last Supper, blessed the city of Assisi, and added a final stanza to his Canticle of the Creatures praising God for “our Sister Bodily Death.” Every October 3, Franciscans worldwide still keep the candlelit Transitus vigil.',
    relevance: 'St. Francis’s serene embrace of mortality strips away modern terror of death, showing that a life poured out in poverty and love meets eternity as a homecoming.',
    reel: 'Illuminate the humble stone floor of the Transitus Chapel in Assisi surrounded by quiet evening vigil candles.'
  },
  {
    m: 10, d: 4, y: 1582, cat: 'Sacred Art & Culture',
    title: 'Last Day of the Julian Calendar Before the Gregorian Reform Takes Effect',
    loc: 'Rome, Spain, Portugal & Poland',
    figs: ['Pope Gregory XIII', 'St. Teresa of Ávila'],
    summary: 'People across Catholic Europe went to sleep on Thursday, October 4, 1582 and woke up on Friday, October 15, 1582—skipping ten days to launch the precision Gregorian Calendar (the very night St. Teresa of Ávila died).',
    context: 'Devised by Catholic mathematicians and Jesuit astronomers under Pope Gregory XIII, the ten-day correction realigned the solar year with the spring equinox so Easter would always fall accurately. Fittingly, St. Teresa of Ávila passed away late on the night of October 4/15 during that singular leap in human time.',
    relevance: 'Every date on your smartphone today runs on Pope Gregory XIII’s October 1582 reform—an everyday testament to Catholic harmony between liturgical order and exact science.',
    reel: 'Animate an antique brass calendar flipping directly from October 4 to October 15, 1582 beside St. Teresa’s serene portrait.'
  },
  {
    m: 10, d: 5, y: 1938, cat: 'Marian & Miracles',
    title: 'Death of St. Faustina Kowalska, Secretary of Divine Mercy',
    loc: 'Łagiewniki, Kraków, Poland',
    figs: ['St. Maria Faustina Kowalska', 'Blessed Michael Sopoćko'],
    summary: 'Less than a year before Nazi tanks rolled into Poland, thirty-three-year-old Polish nun St. Faustina died leaving her 600-page Diary of Christ’s urgent message of Divine Mercy for the modern world.',
    context: 'With only three years of elementary schooling, Helena Kowalska recorded Jesus’ call for the Divine Mercy Image (“Jesus, I trust in You”), the 3:00 p.m. Hour of Mercy, the Chaplet, and the Feast of Divine Mercy on the Second Sunday of Easter—preparing humanity spiritually for the unspeakable horrors of World War II and modern despair.',
    relevance: 'Canonized in 2000 as the first saint of the new millennium, St. Faustina brings the single phrase millions cling to in crisis: “Jesus, I trust in You.”',
    reel: 'Radiate pale and crimson rays of Divine Mercy softly over the quiet brick convent of Łagiewniki in Kraków.'
  },
  {
    m: 10, d: 6, y: 1101, cat: 'Missions & Orders',
    title: 'Death of St. Bruno of Cologne, Founder of the Silent Carthusian Order',
    loc: 'Serra San Bruno, Calabria, Italy',
    figs: ['St. Bruno of Cologne'],
    summary: 'Renowned cathedral schoolmaster St. Bruno died in southern Italy after founding the Grande Chartreuse in the French Alps—the solitary, contemplative Carthusian Order “never reformed because never deformed.”',
    context: 'Refusing the prestigious Archbishopric of Reims to seek God in radical Alpine solitude in 1084, Bruno designed a life uniting individual hermit cottages with solemn midnight communal liturgy. Even when his former student Pope Urban II summoned him to Rome as advisor, Bruno longed for silence and founded a second charterhouse in Calabria.',
    relevance: 'The Carthusian motto—“The Cross stands steady while the world turns”—anchors anxious souls in an age of dizzying cultural speed and distraction.',
    reel: 'Sweep over snow-dusted French Alpine peaks around the Grande Chartreuse above the carved Latin motto “Stat Crux dum volvitur orbis.”'
  },
  {
    m: 10, d: 7, y: 1571, cat: 'Marian & Miracles',
    title: 'Victory at the Battle of Lepanto Establishes the Feast of Our Lady of the Rosary',
    loc: 'Gulf of Patras (Lepanto), Greece & Rome',
    figs: ['Pope St. Pius V', 'Don John of Austria'],
    summary: 'As Christian sailors prayed the Rosary aboard Holy League ships and Pope St. Pius V led Rosary processions in Rome, an outnumbered fleet halted Ottoman naval expansion at Lepanto—birthing the Feast of Our Lady of the Rosary.',
    context: 'Hours before any courier could possibly sail to Rome, Pius V reportedly paused a papal meeting, gazed out a window in awe, and announced that Our Lady had won the victory. He immediately instituted October 7 as Our Lady of Victory, soon renamed Our Lady of the Rosary.',
    relevance: 'Every October, the Church invites families to pick up the Rosary not as a weapon of hostility against people, but as a weapon of peace conquering despair, sin, and division.',
    reel: 'Transition from wooden rosary beads gripped on sunlit Mediterranean decks to serene candlelight illuminating St. Pius V in prayer.'
  },
  {
    m: 10, d: 8, y: 451, cat: 'Councils & Doctrine',
    title: 'Opening of the Council of Chalcedon Defining the Two Natures of Christ',
    loc: 'Chalcedon (modern Kadıköy, Istanbul)',
    figs: ['Pope St. Leo the Great', 'St. Pulcheria'],
    summary: 'Over 500 bishops convened at Chalcedon and erupted with “Peter has spoken through Leo!” upon hearing Pope Leo the Great’s Tome defining Jesus Christ as one divine Person in two full natures—fully God and fully human.',
    context: 'Rejecting both Nestorianism (splitting Christ into two persons) and Monophysitism (absorbing Christ’s humanity into His divinity), the Fourth Ecumenical Council’s Chalcedonian Definition—“without confusion, without change, without division, without separation”—became the permanent Christological standard of Catholic and Orthodox Christianity.',
    relevance: 'Because Jesus is fully divine, He can truly save us; because He is fully human, He truly knows our tears, hunger, and temptation.',
    reel: 'Illuminate the ancient Greek and Latin columns of the Chalcedonian Definition beside the bold exclamation “Peter has spoken through Leo!”'
  },
  {
    m: 10, d: 9, y: 1845, cat: 'Councils & Doctrine',
    title: 'Reception of St. John Henry Newman into the Catholic Church at Littlemore',
    loc: 'Littlemore, Oxford, England',
    figs: ['St. John Henry Newman', 'Blessed Dominic Barberi'],
    summary: 'On a stormy rain-swept evening at Littlemore, Oxford’s most celebrated Anglican thinker John Henry Newman knelt before Italian Passionist missionary Blessed Dominic Barberi and entered the Catholic Church.',
    context: 'Having famously written “To be deep in history is to cease to be a Protestant” while composing his Essay on the Development of Christian Doctrine, Newman sacrificed his Oxford fellowship, prestige, and lifelong friendships for truth—later becoming Cardinal, inspiring Vatican II, and being proclaimed the 38th Doctor of the Church by Pope Leo XIV in 2025.',
    relevance: 'Newman’s courageous obedience to conscience (“Lead, Kindly Light”) continues to guide thousands of seekers, scholars, and converts into full communion with the Catholic Church every year.',
    reel: 'Capture rain pattering on stone cottage windows in Littlemore as a warm candle illuminates Newman’s pen and coat of arms: “Cor ad cor loquitur.”'
  },
  {
    m: 10, d: 10, y: 1572, cat: 'Saints & Martyrs',
    title: 'Feast of St. Francis Borgia, Great-Grandson of a Pope Who Chose Radical Humility',
    loc: 'Rome & Gandía, Spain',
    figs: ['St. Francis Borgia, S.J.', 'St. Ignatius of Loyola'],
    summary: 'Viceroy of Catalonia and Duke of Gandía St. Francis Borgia renounced immense wealth and titles after witnessing Empress Isabella’s decayed corpse, entering the Jesuits and serving as their third Superior General.',
    context: 'Stunned at age twenty-nine by how swiftly royal beauty crumbled into dust—vowing “Never again will I serve a master who can die”—Borgia waited until his eight children were provided for after his wife’s death, joined the Society of Jesus, refused a cardinal’s hat, and sent the first Jesuit missionaries to Florida, Mexico, and Peru.',
    relevance: 'In a status-obsessed culture chasing fleeting fame and appearance, Francis Borgia’s vow to serve only an immortal King offers liberating clarity.',
    reel: 'Contrast a gleaming Spanish ducal coronet set aside on velvet beside a plain black Jesuit travel cloak.'
  },
  {
    m: 10, d: 11, y: 1962, cat: 'Councils & Doctrine',
    title: 'Solemn Opening of the Second Vatican Council (Vatican II)',
    loc: 'St. Peter’s Basilica, Vatican City',
    figs: ['Pope St. John XXIII'],
    summary: 'Before 2,500 bishops from 116 nations and millions watching via television, Pope St. John XXIII opened Vatican II with Gaudet Mater Ecclesia, calling the Church to “use the medicine of mercy rather than severity.”',
    context: 'That evening, crowds gathered spontaneously with torches in St. Peter’s Square as the elderly pope stepped to his window and gave his impromptu “Moonlight Speech”—telling parents to go home, hug their children, and say, “This is the caress of the Pope.” Across four sessions (1962–1965), Vatican II produced sixteen foundational constitutions and decrees.',
    relevance: 'Every modern Catholic parish—Mass in local languages, Scripture accessibility, lay apostolate, and ecumenical dialogue—lives daily from the vision launched on October 11, 1962.',
    reel: 'Show the river of 2,500 white miters processing across St. Peter’s Square fading into the warm glow of John XXIII’s Moonlight Speech.'
  },
  {
    m: 10, d: 12, y: 1492, cat: 'Missions & Orders',
    title: 'Arrival in the Americas Opens Five Centuries of Hemispheric Catholic Evangelization',
    loc: 'San Salvador (Bahamas) & Zaragoza, Spain',
    figs: ['Our Lady of the Pillar', 'Bartolomé de las Casas', 'St. Juan Diego'],
    summary: 'Coinciding with Spain’s ancient Feast of Our Lady of the Pillar, the 1492 landfall in the Americas initiated a complex, world-altering meeting of hemispheres that eventually made Latin America home to nearly forty percent of the world’s Catholics.',
    context: 'While tragically scarred by European colonial greed and disease, the era also gave rise to fearless Catholic human-rights champions like Bartolomé de las Casas, Pope Paul III’s 1537 bull Sublimis Deus affirming indigenous human dignity and forbidding enslavement, and the tender mestizo motherly embrace of Our Lady of Guadalupe in 1531.',
    relevance: 'Honest Catholic memory acknowledges historical sins while celebrating how indigenous, African, and European peoples forged a vibrant, enduring faith across the Americas.',
    reel: 'Bridge the golden Basilica of Our Lady of the Pillar in Zaragoza with vibrant Marian processions across Latin America.'
  },
  {
    m: 10, d: 13, y: 1917, cat: 'Marian & Miracles',
    title: 'The Miracle of the Sun at Fátima Witnessed by 70,000 People',
    loc: 'Cova da Iria, Fátima, Portugal',
    figs: ['Our Lady of Fátima', 'Sr. Lúcia', 'St. Francisco', 'St. Jacinta'],
    summary: 'On the exact date and hour foretold months earlier by three shepherd children, pouring rain ceased and 70,000 onlookers—including skeptical anti-clerical journalists—watched the sun spin, radiate multicolored light, and plunge toward the earth before drying soaked clothes instantly.',
    context: 'Documented the very next morning on the front page of Lisbon’s freethinking newspaper O Século by eyewitness editor Avelino de Almeida, the “Dance of the Sun” validated Our Lady’s call to prayer, penance, and the Rosary during the darkest year of World War I.',
    relevance: 'The largest publicly witnessed modern miracle in Church history reminds an empirical, skeptical world that the Creator of the cosmos still enters history to call His children back to peace.',
    reel: 'Contrast sepia 1917 photographs of tilted umbrellas and awestruck faces turning skyward with radiant golden light breaking through storm clouds.'
  },
  {
    m: 10, d: 14, y: 222, cat: 'Popes & Magisterium',
    title: 'Martyrdom of Pope St. Callixtus I, Former Slave Who Became Bishop of Rome',
    loc: 'Trastevere, Rome, Italy',
    figs: ['Pope St. Callixtus I'],
    summary: 'Once an enslaved Roman Christian condemned to the Sardinian mines, Pope St. Callixtus I died a martyr after creating Rome’s famous Catacomb of St. Callixtus and defending Christ’s mercy for all repentant sinners.',
    context: 'Freed from slavery and placed in charge of the Church’s first official underground cemetery along the Appian Way, Callixtus was elected pope in 217 and courageously upheld valid marriages between noblewomen and enslaved men—declaring that in the Church, even grave sins like murder and adultery can be forgiven through genuine penance.',
    relevance: 'A former slave rising to become the Bishop of Rome destroys worldly class hierarchies and proclaims that no past failure disqualifies a repentant soul from God’s mercy.',
    reel: 'Descend into the flickering candlelight of Rome’s Catacomb of St. Callixtus carved along the Appian Way.'
  },
  {
    m: 10, d: 15, y: 1582, cat: 'Saints & Martyrs',
    title: 'Death of St. Teresa of Ávila Whispering “At Last, Lord, I Am a Daughter of the Church”',
    loc: 'Alba de Tormes, Spain',
    figs: ['St. Teresa of Ávila'],
    summary: 'Worn out from traveling thousands of miles in jolting oxcarts to establish seventeen reformed Carmelite convents, St. Teresa of Jesus died joyfully proclaiming her lifelong loyalty as “a daughter of the Church.”',
    context: 'During her lifetime she faced suspicion, hostility from rivals, and chronic illness, yet answered with wit, determination, and towering mystical writings. Her bookmark prayer remains beloved across every denomination: “Let nothing disturb you… God alone suffices.”',
    relevance: 'Teresa’s famous bookmark prayer—Solo Dios basta (“God alone suffices”)—remains the ultimate antidote to modern anxiety, perfectionism, and fear.',
    reel: 'Display St. Teresa’s serene golden bookmark prayer over sunlit terracotta tiles of Alba de Tormes.'
  },
  {
    m: 10, d: 16, y: 1978, cat: 'Popes & Magisterium',
    title: 'Election of Polish Cardinal Karol Wojtyła as Pope St. John Paul II',
    loc: 'St. Peter’s Square, Vatican City',
    figs: ['Pope St. John Paul II'],
    summary: 'Breaking 455 years of Italian popes, the College of Cardinals elected fifty-eight-year-old Archbishop Karol Wojtyła of Kraków—the first Slavic Pope in history—who stepped onto the balcony from “a faraway land.”',
    context: 'Speaking warm, fluent Italian (“If I make a mistake, correct me!”), the vigorous athlete-philosopher immediately captivated the world—and alarmed Kremlin leaders in Moscow, who instantly recognized that a Polish pope would ignite peaceful spiritual liberation across the Iron Curtain.',
    relevance: 'John Paul II’s election proved how one unexpected move of the Holy Spirit can shift the geopolitical axis of an entire century without firing a single bullet.',
    reel: 'Recreate the electric evening atmosphere of October 16, 1978 as white smoke rises and St. Peter’s Square erupts in cheers.'
  },
  {
    m: 10, d: 17, y: 107, cat: 'Councils & Doctrine',
    title: 'Martyrdom of St. Ignatius of Antioch, First Writer to Name “the Catholic Church”',
    loc: 'Colosseum, Rome, Italy',
    figs: ['St. Ignatius of Antioch'],
    summary: 'Dragged in chains from Syria to Rome’s arena, Bishop St. Ignatius wrote seven blazing letters along the way—giving history its first surviving use of “the Catholic Church” and calling himself “God’s wheat, ground by the teeth of wild beasts.”',
    context: 'A direct disciple of the Apostle John, Ignatius urged churches to stay united around their bishop, priests, and deacons, proclaimed the Eucharist as “the flesh of our Savior Jesus Christ” and “the medicine of immortality,” and begged Roman Christians not to use political influence to rob him of his martyr’s crown.',
    relevance: 'Written barely forty years after the deaths of Peter and Paul, St. Ignatius’s seven letters offer airtight historical proof that earliest Christianity was already unmistakably Catholic, hierarchical, and Eucharistic.',
    reel: 'Pair glowing golden wheat stalks with ancient stone arches of Rome’s Colosseum and Ignatius’s 107 AD quote on the Catholic Church.'
  },
  {
    m: 10, d: 18, y: 1646, cat: 'Saints & Martyrs',
    title: 'Martyrdom of St. Isaac Jogues Returning Voluntarily to the Village That Tortured Him',
    loc: 'Ossernenon (Auriesville, New York)',
    figs: ['St. Isaac Jogues, S.J.', 'St. John de Lalande'],
    summary: 'After escaping brutal Mohawk captivity with mutilated, chewed-off fingers—and receiving a rare papal dispensation to celebrate Mass with maimed hands—Jesuit priest St. Isaac Jogues returned voluntarily as a peace ambassador and was martyred at Auriesville.',
    context: 'When Pope Urban VIII granted Jogues special permission to hold the Sacred Host despite his ruined thumbs and forefingers, the pope remarked, “It would be shameful that a martyr of Christ should not be allowed to drink the Blood of Christ.” Returning to share peace with his former captors, Isaac’s blood consecrated New York soil—where St. Kateri Tekakwitha was born ten years later.',
    relevance: 'St. Isaac Jogues’s astonishing return to love his former tormentors shows how forgiveness plants unseen seeds—literally giving spiritual birth to St. Kateri in the very same valley.',
    reel: 'Show autumn foliage glowing along New York’s Mohawk Valley beside a lifted chalice and a prayer for forgiving enemies.'
  },
  {
    m: 10, d: 19, y: 1997, cat: 'Popes & Magisterium',
    title: 'World Mission Sunday Tradition Mobilizes Global Solidarity for Young Churches',
    loc: 'Vatican City & Worldwide',
    figs: ['Pope Pius XI', 'Blessed Pauline Jaricot'],
    summary: 'Instituted in 1926 by Pope Pius XI on the penultimate Sunday of October—building on French laywoman Blessed Pauline Jaricot’s 1822 “penny-a-week” Living Rosary mission network—World Mission Sunday supports over 1,100 mission dioceses.',
    context: 'At age twenty, silk merchant’s daughter Pauline Jaricot realized ordinary factory workers could fund global evangelization by praying one decade of the Rosary daily and contributing a single coin each week. Her grassroots idea grew into the Pontifical Mission Societies supporting clinics, schools, and chapels across Africa, Asia, and Oceania.',
    relevance: 'Blessed Pauline Jaricot proves that one creative layperson’s small faithful habit can build churches and clinics across the entire globe.',
    reel: 'Trace single coins and rosary beads from 1822 Lyon weaving a glowing web of mission chapels across the globe.'
  },
  {
    m: 10, d: 20, y: 1775, cat: 'Missions & Orders',
    title: 'Death of St. Paul of the Cross, Founder of the Passionists',
    loc: 'Rome, Italy',
    figs: ['St. Paul of the Cross'],
    summary: 'Mystic and fiery parish mission preacher St. Paul of the Cross died at age eighty-one after spending fifty years walking barefoot across Italy proclaiming Christ’s Passion as “the greatest and most overwhelming work of God’s love.”',
    context: 'Enduring forty-five years of intense interior desolation while radiating warmth and conversions wherever he preached, Paul founded the Congregation of the Passion (Passionists) wearing a distinctive white heart-and-cross badge over their black habits and taking a fourth vow to keep the memory of Christ’s Passion alive.',
    relevance: 'St. Paul of the Cross reminds us that gazing upon the Crucified Jesus never induces gloom—it reveals how deeply and personally each of us is loved.',
    reel: 'Focus on the white Passionist heart-and-cross emblem glowing softly against deep baroque chiaroscuro.'
  },
  {
    m: 10, d: 21, y: 2012, cat: 'Saints & Martyrs',
    title: 'Canonization of St. Pedro Calungsod, Young Filipino Visayan Catechist and Martyr',
    loc: 'St. Peter’s Square, Vatican City',
    figs: ['Pope Benedict XVI', 'St. Pedro Calungsod', 'St. Kateri Tekakwitha'],
    summary: 'Pope Benedict XVI canonized seventeen-year-old Visayan missionary catechist St. Pedro Calungsod—who chose to stay and defend Jesuit Fr. Diego Luis de San Vitores in Guam in 1672 rather than flee to safety.',
    context: 'Agile and swift enough to escape the angry spear-wielding chief on Tumon Beach, young Pedro refused to abandon the nearly blind missionary priest, intercepting a spear and receiving absolution just before both were slain for baptizing a newborn infant. Canonized the same day as St. Kateri Tekakwitha and St. Marianne Cope.',
    relevance: 'As patron saint of Filipino youth and overseas Filipino workers (OFWs), St. Pedro Calungsod inspires millions of young lay missionaries carrying Catholic faith to the ends of the earth.',
    reel: 'Pair sparkling blue Pacific waves at Tumon Bay with joyful crowds waving Philippine flags in St. Peter’s Square.'
  },
  {
    m: 10, d: 22, y: 1978, cat: 'Popes & Magisterium',
    title: 'Inauguration Mass of Pope St. John Paul II: “Be Not Afraid!”',
    loc: 'St. Peter’s Square, Vatican City',
    figs: ['Pope St. John Paul II'],
    summary: 'At his solemn inaugural Mass on October 22—now his annual feast day—Pope St. John Paul II thundered across a fearful Cold War world: “Do not be afraid! Open wide the doors for Christ!”',
    context: 'Addressing both repressive Marxist regimes behind the Iron Curtain and consumerist secularism in the West, he challenged political, economic, and cultural systems alike to welcome Christ—reassuring humanity that “Christ knows what is in man. He alone knows it!”',
    relevance: 'Every generation faces new fears—wars, algorithms, loneliness, economic upheaval—and John Paul II’s October 22 battle cry still slices straight through anxiety with Easter courage.',
    reel: 'Show John Paul II lifting his silver pastoral crozier high over St. Peter’s Square as “Be Not Afraid!” illuminates the screen.'
  },
  {
    m: 10, d: 23, y: 1456, cat: 'Saints & Martyrs',
    title: 'Death of St. John of Capistrano, Lawyer Turned Franciscan Reformer and Preacher',
    loc: 'Ilok, Croatia',
    figs: ['St. John of Capistrano', 'St. Bernardino of Siena'],
    summary: 'Former secular judge and governor of Perugia St. John of Capistrano died of plague at age seventy after forty years walking across Europe preaching moral reform and rallying the defenders of Belgrade.',
    context: 'Imprisoned during an Italian city-state war at age twenty-nine, John experienced a dramatic conversion, joined the Observant Franciscans under St. Bernardino of Siena, and became Europe’s most sought-after traveling preacher—drawing crowds of 100,000 in Vienna, Nuremberg, and Kraków before nursing wounded soldiers at Belgrade.',
    relevance: 'Honored across California (San Juan Capistrano) and Central Europe, John proves that past political setbacks can become God’s doorway into a deeper, more courageous mission.',
    reel: 'Link medieval Central European stone ramparts with the sunlit adobe bell wall of Mission San Juan Capistrano.'
  },
  {
    m: 10, d: 24, y: 1870, cat: 'Missions & Orders',
    title: 'Death of St. Anthony Mary Claret, Missionary Archbishop and Pioneer of Catholic Press',
    loc: 'Fontfroide Abbey, France',
    figs: ['St. Anthony Mary Claret'],
    summary: 'Former Catalan textile weaver St. Anthony Mary Claret died in exile after founding the Claretian Missionaries, defending enslaved workers in Cuba, and printing over nine million Catholic books and pamphlets.',
    context: 'Walking across Catalonia preaching in plain language before becoming Archbishop of Santiago de Cuba, Claret survived fourteen assassination attempts for opposing slavery and immoral exploitation, built agricultural schools and credit unions for the poor, and harnessed modern printing presses as a primary tool of evangelization.',
    relevance: 'St. Anthony Mary Claret’s motto—“Use every legitimate means possible to proclaim the Gospel”—directly inspires today’s Catholic digital publishing, podcasts, and video reels.',
    reel: 'Transition from spinning nineteenth-century printing rollers to modern glowing Catholic media proclaiming timeless truth.'
  },
  {
    m: 10, d: 25, y: 1970, cat: 'Saints & Martyrs',
    title: 'Canonization of the Forty Martyrs of England and Wales by Pope St. Paul VI',
    loc: 'St. Peter’s Basilica, Vatican City',
    figs: ['Pope St. Paul VI', 'St. Edmund Campion', 'St. Margaret Clitherow'],
    summary: 'Pope St. Paul VI canonized forty heroic priests, monks, and lay mothers executed between 1535 and 1679 for safeguarding the Catholic Mass and communion with Rome during the English Reformation.',
    context: 'Spanning brilliant Oxford Jesuit St. Edmund Campion, butcher’s wife St. Margaret Clitherow (pressed to death for hiding priests), carpenter St. Nicholas Owen (master builder of secret priest-holes), and Welsh schoolteacher St. Richard Gwyn, the canonization honored fidelity coupled with prayer for Christian unity across Britain.',
    relevance: 'The Forty Martyrs remind comfortable believers that generations before us literally risked torture and death simply to attend one secret Sunday Mass.',
    reel: 'Reveal an oak-paneled Tudor priest-hole opening softly onto a hidden portable altar stone and chalice.'
  },
  {
    m: 10, d: 26, y: 1919, cat: 'Saints & Martyrs',
    title: 'Death of St. José Gregorio Hernández’s Legacy Year Celebrated Across Venezuela',
    loc: 'Caracas, Venezuela',
    figs: ['St. José Gregorio Hernández'],
    summary: 'Honored liturgically on October 26 (his 1864 birthday), pioneering Venezuelan bacteriologist and “Doctor of the Poor” José Gregorio Hernández gave free medical care and medicine to Caracas’s destitute while attending daily Mass.',
    context: 'Studying cutting-edge microbiology in Paris before founding Venezuela’s first bacteriology lab, Dr. Hernández treated rich and poor alike, secretly slipped money into prescriptions for indigent patients, and was struck fatally by a car in 1919 while carrying medicine to an elderly woman. Approved for canonization in 2025.',
    relevance: 'St. José Gregorio Hernández proves that world-class medical science and humble, tender lay Catholic holiness belong effortlessly together.',
    reel: 'Pair a vintage brass laboratory microscope and stethoscope with a physician’s rosary and daily Mass attendance.'
  },
  {
    m: 10, d: 27, y: 1986, cat: 'Church & World',
    title: 'First World Day of Prayer for Peace Convened in Assisi',
    loc: 'Assisi, Italy',
    figs: ['Pope St. John Paul II'],
    summary: 'At the height of Cold War nuclear anxiety, Pope St. John Paul II gathered over 160 Christian and world religious leaders in St. Francis’s town of Assisi to fast and pray—each in their own tradition—for global peace.',
    context: 'Carefully distinguishing respectful encounter from syncretism (“We do not come together to pray together, but we come together to pray”), John Paul II declared that war is never worthy of humanity and modeled the peaceful dialogue of St. Francis of Assisi.',
    relevance: 'The “Spirit of Assisi” remains the Catholic benchmark for interreligious diplomacy: staying completely faithful to Christ while standing shoulder to shoulder with all people of good will against violence.',
    reel: 'Pan over golden autumn mist wrapping the stone hills of Assisi as peace bells chime from the Basilica of St. Francis.'
  },
  {
    m: 10, d: 28, y: 312, cat: 'Church & World',
    title: 'Battle of the Milvian Bridge and Constantine’s Vision “In Hoc Signo Vinces”',
    loc: 'Milvian Bridge, Rome, Italy',
    figs: ['Emperor Constantine I'],
    summary: 'Before facing Maxentius outside Rome, Constantine saw the radiant sign of Christ’s Cross in the sky with the words “In this sign, conquer,” painted the Chi-Rho on his soldiers’ shields, and ended three centuries of Roman persecution.',
    context: 'Recorded by contemporary Christian historians Lactantius and Eusebius, the victory at the Milvian Bridge led directly to the 313 Edict of Milan legalizing Christianity across the Roman Empire, freeing imprisoned confessors, and enabling the building of Rome’s great basilicas.',
    relevance: 'While the Church rightly guards against confusing political power with the Kingdom of God, October 28 marks the astonishing providential turnaround where the Crucified One outlasted the empire that nailed Him to a cross.',
    reel: 'Reflect the golden Chi-Rho monogram over the stone arches of Rome’s Milvian Bridge across the Tiber River.'
  },
  {
    m: 10, d: 29, y: 2005, cat: 'Saints & Martyrs',
    title: 'Beatification of Blessed Chiara Badano’s Era Celebrates Youth Holiness in Suffering',
    loc: 'Sassello & Rome, Italy',
    figs: ['Blessed Chiara “Luce” Badano'],
    summary: 'Born October 29, 1971 in Liguria, tennis-loving Italian teenager Chiara Badano turned agonizing bone cancer at age seventeen into radiant joy—refusing morphine so she could offer her clear mind to Jesus.',
    context: 'When told she had terminal osteosarcoma, eighteen-year-old Chiara lay silent for twenty-five minutes before answering simply, “If You want it, Jesus, so do I.” Giving away her savings to a mission in Benin and planning her own funeral as a joyful wedding feast, she died in 1990 whispering “Be happy, because I am.”',
    relevance: 'Chiara “Luce” Badano speaks straight to Gen Z and millennials: joy does not depend on perfect health or effortless comfort, but on knowing you are infinitely loved by Jesus.',
    reel: 'Contrast sparkling Ligurian sunlight and youthful joy with Chiara’s radiant words: “If You want it, Jesus, so do I.”'
  },
  {
    m: 10, d: 30, y: 1984, cat: 'Saints & Martyrs',
    title: 'Recovery of Blessed Fr. Jerzy Popiełuszko’s Body Shakes Communist Poland',
    loc: 'Włocławek Reservoir, Poland',
    figs: ['Blessed Jerzy Popiełuszko'],
    summary: 'Eleven days after Communist secret police abducted and brutally murdered thirty-seven-year-old Warsaw priest Fr. Jerzy Popiełuszko, his body was recovered on October 30—uniting half a million mourners in peaceful defiance.',
    context: 'Serving as chaplain to the outlawed Solidarity labor movement, gentle Fr. Jerzy celebrated monthly “Masses for the Homeland” drawing tens of thousands while preaching strictly from Romans 12:21: “Overcome evil with good.” His martyrdom exposed the moral bankruptcy of the regime and accelerated Poland’s peaceful liberation.',
    relevance: 'Beatified in 2010, Blessed Jerzy Popiełuszko proves that truth spoken without hatred—overcoming evil with good—is stronger than secret police and propaganda.',
    reel: 'Show twilight waters beneath a tall white memorial cross at Włocławek inscribed “Overcome evil with good.”'
  },
  {
    m: 10, d: 31, y: 1999, cat: 'Councils & Doctrine',
    title: 'Signing of the Joint Declaration on the Doctrine of Justification in Augsburg',
    loc: 'Augsburg, Germany',
    figs: ['Cardinal Edward Idris Cassidy', 'Lutheran World Federation'],
    summary: 'On Reformation Day 1999, the Catholic Church and the Lutheran World Federation signed a historic accord affirming shared core faith that sinners are justified “by grace alone, in faith in Christ’s saving work.”',
    context: 'Nearly five centuries after the sixteenth-century rift over justification sparked bitter condemnations across Europe, decades of rigorous biblical and theological dialogue allowed both sides to declare that the mutual doctrinal condemnations of the 1500s no longer apply to the teaching expressed in the Declaration—later joined by Methodists, Anglicans, and Reformed churches.',
    relevance: 'The 1999 Augsburg accord proves that patient, honest scholarship and prayer can heal wounds once thought permanent for five hundred years.',
    reel: 'Contrast a historic sixteenth-century church door with Catholic and Lutheran hands signing the 1999 Augsburg accord in peace.'
  },

  // ===================== NOVEMBER (30 days) =====================
  {
    m: 11, d: 1, y: 1950, cat: 'Councils & Doctrine',
    title: 'Pope Pius XII Defines the Dogma of the Assumption of Mary (Munificentissimus Deus)',
    loc: 'St. Peter’s Square, Vatican City',
    figs: ['Pope Pius XII'],
    summary: 'Before half a million cheering faithful on All Saints’ Day, Pope Pius XII invoked papal infallibility to define Munificentissimus Deus: Mary was assumed body and soul into heavenly glory.',
    context: 'Consulting every Catholic bishop worldwide—over 99% of whom affirmed the ancient apostolic belief celebrated since the early centuries in both East (Dormition) and West—Pius XII proclaimed the dogma right after the devastation of World War II, affirming that human bodies are destined not for graves or camps, but for resurrection glory.',
    relevance: 'On this same date in 2025, Pope Leo XIV also proclaimed St. John Henry Newman the 38th Doctor of the Church—making November 1 a double celebration of heaven’s triumph and embodied hope.',
    reel: 'Sweep upward from Titian’s glowing Assumption of the Virgin into St. Peter’s Square filled with joy on All Saints’ Day.'
  },
  {
    m: 11, d: 2, y: 998, cat: 'Sacred Art & Culture',
    title: 'St. Odilo of Cluny Establishes All Souls’ Day Across Benedictine Abbeys',
    loc: 'Cluny Abbey, France',
    figs: ['St. Odilo of Cluny'],
    summary: 'Abbot St. Odilo decreed that every Cluniac monastery would dedicate November 2—the day after All Saints—to solemn Masses, prayers, and almsgiving for all the faithful departed in Purgatory.',
    context: 'Quickly spreading from Cluny’s vast network of monasteries across France, England, Spain, and Rome, All Souls’ Day united the Church Militant on earth, the Church Triumphant in heaven, and the Church Suffering in purgation into one living Communion of Saints.',
    relevance: 'In a secular culture that hides death and forgets the dead within weeks, All Souls’ Day insists that love outlasts the grave and our prayers truly comfort those who have gone before us.',
    reel: 'Walk softly through a twilight candlelit cemetery beneath ancient Benedictine bells tolling for the faithful departed.'
  },
  {
    m: 11, d: 3, y: 1639, cat: 'Saints & Martyrs',
    title: 'Death of St. Martin de Porres, Humble Healer and Patron of Racial Harmony',
    loc: 'Lima, Peru',
    figs: ['St. Martin de Porres, O.P.'],
    summary: 'Mixed-race Dominican lay brother St. Martin de Porres died in Lima revered by viceroys and beggars alike after founding Peru’s first orphanage, healing thousands, and conquering racial prejudice with disarming love.',
    context: 'Born to a freed Panamanian mother of African descent and a Spanish nobleman who abandoned them, Martin was initially barred from full religious vows due to colonial racial laws—yet joyfully swept floors with his broom, practiced skilled barber-surgery for Lima’s sick, cared even for stray animals, and fed 160 poor people daily.',
    relevance: 'Canonized in 1962 as patron of interracial justice, St. Martin de Porres shows how Christlike humility and practical love dismantle racism far deeper than resentment ever can.',
    reel: 'Frame a humble wooden broom beside medical herbs and warm golden colonial arches of Lima’s Santo Domingo Priory.'
  },
  {
    m: 11, d: 4, y: 1584, cat: 'Saints & Martyrs',
    title: 'Death of St. Charles Borromeo, Architect of Tridentine Seminaries and Plague Hero',
    loc: 'Milan, Italy',
    figs: ['St. Charles Borromeo'],
    summary: 'At just forty-six, Archbishop St. Charles Borromeo died after spearheading the Council of Trent’s completion, inventing Sunday School for children, establishing modern diocesan seminaries, and personally nursing Milan during the 1576 plague.',
    context: 'Appointed cardinal at twenty-two by his uncle Pope Pius IV, Charles stunned Renaissance nepotists by giving away his princely income to the poor, residing personally in Milan, surviving an assassin’s gunshot during prayer, and selling even his own bed to buy grain when famine and plague struck his city.',
    relevance: 'Every modern seminary, catechism class, and confessional screen owes its origin to St. Charles Borromeo’s tireless, self-sacrificing love for Christ’s flock.',
    reel: 'Pan across Milan Cathedral’s soaring marble spires where St. Charles walked barefoot carrying a crucifix during the 1576 plague.'
  },
  {
    m: 11, d: 5, y: 1414, cat: 'Councils & Doctrine',
    title: 'Opening of the Council of Constance Ends the Great Western Schism',
    loc: 'Constance, Germany',
    figs: ['Pope Martin V', 'Emperor Sigismund'],
    summary: 'Convened on Lake Constance, the Sixteenth Ecumenical Council resolved the agonizing forty-year Great Western Schism—when three rival claimants claimed the papacy—by electing Pope Martin V in unanimous unity.',
    context: 'Following the Avignon papacy, competing claimants in Rome, Avignon, and Pisa had torn Europe’s dioceses and saints apart for decades. Through the sacrificial abdication of Roman Pope Gregory XII and careful canonical resolution at Constance, the Catholic Church emerged unified once again in 1417.',
    relevance: 'The Great Western Schism proves that even the gravest institutional crisis in Church history could not break Christ’s promise that the gates of hell shall not prevail.',
    reel: 'Show Lake Constance’s calm waters reflecting the historic medieval council hall where three rival claims gave way to one shepherd.'
  },
  {
    m: 11, d: 6, y: 1789, cat: 'Church & World',
    title: 'Pope Pius VI Establishes Baltimore as the First Catholic Diocese in the United States',
    loc: 'Rome & Baltimore, Maryland',
    figs: ['Pope Pius VI', 'Archbishop John Carroll'],
    summary: 'Issuing the bull Ex hac Apostolicae, Pope Pius VI erected the Diocese of Baltimore—covering the entire new United States—and appointed Maryland patriot-priest John Carroll as America’s first Catholic bishop.',
    context: 'Just months after George Washington’s inauguration, John Carroll—cousin of Declaration signer Charles Carroll—founded Georgetown University the same year, welcomed persecuted religious orders fleeing Europe, and built the majestic Baltimore Basilica as a beacon of religious liberty.',
    relevance: 'From roughly 35,000 Catholics in 1789 to over 70 million today, the American Catholic Church traces its diocesan birth directly to November 6, 1789.',
    reel: 'Illuminate the neoclassical white dome of America’s First Cathedral in Baltimore alongside John Carroll’s 1789 papal bull.'
  },
  {
    m: 11, d: 7, y: 739, cat: 'Missions & Orders',
    title: 'Death of St. Willibrord, Apostle of the Netherlands and Luxembourg',
    loc: 'Echternach Abbey, Luxembourg',
    figs: ['St. Willibrord', 'Pope St. Sergius I'],
    summary: 'Northumbrian Benedictine monk St. Willibrord died at eighty-one after spending nearly fifty years evangelizing Frisia and founding the Diocese of Utrecht and the famous scriptorium of Echternach.',
    context: 'Trained in Ireland before crossing the North Sea with eleven companions in 690, Willibrord traveled to Rome to receive papal mandate and episcopal consecration from Pope Sergius I—fusing Celtic missionary fire with Roman unity and producing sumptuous illuminated Gospels.',
    relevance: 'Willibrord’s half-century of steady, patient sowing reminds modern evangelists that deep cultural transformation is measured in decades, not overnight viral bursts.',
    reel: 'Pan across the intricate golden Latin calligraphy of the Echternach Gospels produced at St. Willibrord’s abbey.'
  },
  {
    m: 11, d: 8, y: 1308, cat: 'Councils & Doctrine',
    title: 'Death of Blessed John Duns Scotus, “Subtle Doctor” of the Immaculate Conception',
    loc: 'Cologne, Germany',
    figs: ['Blessed John Duns Scotus, O.F.M.'],
    summary: 'Scottish Franciscan philosopher-theologian Blessed John Duns Scotus died at forty-two after solving the centuries-old theological puzzle of the Immaculate Conception through his brilliance on “preservative redemption.”',
    context: 'Whereas earlier medieval theologians struggled to reconcile Mary’s sinlessness with Christ’s universal redemption, Scotus brilliantly showed that preventing someone from falling into a pit is an even greater act of rescue than pulling them out afterward—establishing the exact theology defined by Pius IX in 1854.',
    relevance: 'Scotus’s famous logic—“Potuit, decuit, ergo fecit” (“God could do it, it was fitting, therefore He did it”)—still illuminates why Mary’s Immaculate Conception magnifies the perfection of Christ’s saving grace.',
    reel: 'Show medieval Oxford and Cologne lecture stones illuminated by Scotus’s crisp Latin insight on Mary’s preservation from sin.'
  },
  {
    m: 11, d: 9, y: 324, cat: 'Sacred Art & Culture',
    title: 'Dedication of the Archbasilica of St. John Lateran, “Mother and Head of All Churches”',
    loc: 'Rome, Italy',
    figs: ['Pope St. Sylvester I', 'Emperor Constantine I'],
    summary: 'Pope St. Sylvester I consecrated the Basilica of the Most Holy Savior (St. John Lateran)—the official cathedral of the Bishop of Rome and the oldest public Christian basilica in the West.',
    context: 'Older than St. Peter’s Basilica, the Lateran bears the marble inscription Omnium Urbis et Orbis Ecclesiarum Mater et Caput (“Mother and Head of All Churches of the City and the World”). Celebrating its dedication as a universal feast on November 9 unites every Catholic parish worldwide in visible communion with the Bishop of Rome.',
    relevance: 'When Catholics celebrate a building’s birthday on November 9, they are really celebrating the living stones—the worldwide family of believers united as one temple of Christ.',
    reel: 'Glide down the monumental marble nave of St. John Lateran flanked by colossal statues of the Twelve Apostles.'
  },
  {
    m: 11, d: 10, y: 461, cat: 'Popes & Magisterium',
    title: 'Death of Pope St. Leo the Great, Savior of Rome and Doctor of the Incarnation',
    loc: 'Rome, Italy',
    figs: ['Pope St. Leo the Great', 'Attila the Hun'],
    summary: 'Doctor of the Church Pope St. Leo the Great died after authoring the Christological Tome of Chalcedon and famously riding out unarmed to persuade Attila the Hun to spare Rome.',
    context: 'In 452, when Emperor Valentinian III fled and Attila’s terrifying army marched toward defenseless Rome, Leo met the Hun conqueror at the River Mincio—and Attila astonishingly turned back (tradition credits visions of Sts. Peter and Paul standing behind Leo). Three years later, Leo also negotiated with Vandal King Genseric to spare Rome’s citizens from slaughter.',
    relevance: 'Leo’s stirring Christmas homily—“Christian, recognize your dignity!”—still awakens believers to the nobility of being redeemed children of God.',
    reel: 'Contrast Raphael’s dramatic Vatican fresco of Leo halting Attila with Leo’s golden words: “Christian, recognize your dignity!”'
  },
  {
    m: 11, d: 11, y: 397, cat: 'Saints & Martyrs',
    title: 'Burial and Feast of St. Martin of Tours, Roman Soldier Who Shared His Cloak with Christ',
    loc: 'Tours, France',
    figs: ['St. Martin of Tours'],
    summary: 'Laid to rest on November 11 before thousands of weeping monks and peasants, former cavalry officer St. Martin transformed Western Europe after cutting his military cloak in half to warm a freezing beggar who revealed Himself in a dream as Christ.',
    context: 'Refusing to fight in battle after Baptism (“I am a soldier of Christ; I cannot fight”), Martin founded the first monastery in Gaul at Ligugé, became Bishop of Tours by popular acclamation, evangelized rural villages, and courageously protested the first-ever state execution of heretics (Priscillian). The word “chapel” derives from his preserved half-cloak (cappa).',
    relevance: 'Because Armistice Day / Veterans Day falls on St. Martin’s feast every November 11, his journey from soldier to compassionate peacemaker speaks powerfully to every nation.',
    reel: 'Show a crimson wool soldier’s cloak divided gently by sword-edge in falling snow, revealing the luminous face of Christ.'
  },
  {
    m: 11, d: 12, y: 1623, cat: 'Saints & Martyrs',
    title: 'Martyrdom of St. Josaphat Kuntsevych for the Unity of Eastern and Western Christians',
    loc: 'Vitebsk (modern Belarus)',
    figs: ['St. Josaphat Kuntsevych'],
    summary: 'Ukrainian Greek Catholic Archbishop St. Josaphat was slain by an anti-union mob in Vitebsk after dedicating his life to healing the breach between Eastern Christianity and the See of Peter.',
    context: 'Born into an Orthodox family in 1580 and entering the Basilian monastery after the 1596 Union of Brest reunited Ruthenian bishops with Rome while preserving the full Byzantine liturgy, Josaphat reformed clergy and cared tenderly for the poor—telling his attackers calmly, “My children, why do you strike my servants? If you have anything against me, here I am.”',
    relevance: 'As war and suffering afflict Ukraine and Eastern Europe today, St. Josaphat—whose relics rest in St. Peter’s Basilica—stands as a towering intercessor for peace and Christian unity.',
    reel: 'Illuminate Byzantine golden vestments and the altar of St. Josaphat inside St. Peter’s Basilica.'
  },
  {
    m: 11, d: 13, y: 1917, cat: 'Missions & Orders',
    title: 'Feast of St. Frances Xavier Cabrini, Patroness of Immigrants and First U.S. Citizen Saint',
    loc: 'New York & Chicago, USA',
    figs: ['St. Frances Xavier Cabrini', 'Pope Leo XIII'],
    summary: 'Honored on November 13, diminutive Italian missionary Mother Cabrini crossed the Atlantic twenty-three times despite a childhood fear of water—building sixty-seven hospitals, orphanages, and schools for exploited immigrants.',
    context: 'Longing to go to China, Francesca obeyed Pope Leo XIII’s famous directive—“Not to the East, but to the West!”—arriving in New York in 1889 with virtually no money to serve desperate Italian immigrants crammed into slums. Naturalized as a U.S. citizen in 1909, she was canonized in 1946.',
    relevance: 'Mother Cabrini’s fearless motto from Philippians 4:13—“I can do all things in Him who strengthens me”—inspires compassionate hospitality toward migrants and bold Catholic entrepreneurship.',
    reel: 'Show historic immigrant ships steaming past the Statue of Liberty into Cabrini’s welcoming brick hospitals and classrooms.'
  },
  {
    m: 11, d: 14, y: 1589, cat: 'Saints & Martyrs',
    title: 'Martyrdom of St. Nicholas Tavelić and Companions in Jerusalem',
    loc: 'Jerusalem',
    figs: ['St. Nicholas Tavelić, O.F.M.'],
    summary: 'Honored on November 14, Croatian Franciscan missionary St. Nicholas Tavelić and three friars—Deodatus, Peter, and Stephen—became the first canonized Croatian saint after witnessing to Christ at the Jaffa Gate in 1391.',
    context: 'Serving alongside Franciscan Custody of the Holy Land friars guarding Jerusalem’s sacred shrines since St. Francis’s 1219 pilgrimage, Nicholas and his companions walked fearlessly into the qadi’s court preaching the Gospel and were martyred on November 14, 1391. Canonized by Pope St. Paul VI in 1970.',
    relevance: 'Their witness reminds Catholics of the 800-year Franciscan Custody of the Holy Land—friars who still remain in Jerusalem, Bethlehem, and Nazareth keeping Christian shrines open through every conflict.',
    reel: 'Sweep across the golden limestone alleys of Jerusalem’s Old City toward the Franciscan cross of the Custody of the Holy Land.'
  },
  {
    m: 11, d: 15, y: 1280, cat: 'Sacred Art & Culture',
    title: 'Death of St. Albert the Great, Patron Saint of Natural Scientists and Mentor of Aquinas',
    loc: 'Cologne, Germany',
    figs: ['St. Albert the Great, O.P.', 'St. Thomas Aquinas'],
    summary: 'Dominican polymath and Doctor of the Church St. Albert the Great died in Cologne having pioneered empirical observation in botany, zoology, geology, chemistry, and astronomy while mentoring young Thomas Aquinas.',
    context: 'Insisting that “the aim of natural science is not simply to accept the statements of others, but to investigate the causes that are at work in nature,” Albert discovered arsenic, studied earthquakes and fossils, defended his quiet student “the Dumb Ox” Thomas, and was declared Patron of Scientists by Pope Pius XII in 1941.',
    relevance: 'St. Albert the Great proves that rigorous scientific observation is not the enemy of Catholic faith, but a reverent reading of God’s “Book of Nature.”',
    reel: 'Pair medieval botanical ink sketches and glass alchemy flasks with St. Albert’s quote championing empirical observation.'
  },
  {
    m: 11, d: 16, y: 1093, cat: 'Saints & Martyrs',
    title: 'Death of St. Margaret of Scotland, Reformer Queen Who Served Orphans Every Morning',
    loc: 'Edinburgh Castle, Scotland',
    figs: ['St. Margaret of Scotland', 'King Malcolm III'],
    summary: 'Shipwrecked English princess turned Queen of Scotland St. Margaret died in Edinburgh Castle holding the Black Rood crucifix after transforming Scottish religious life, education, and care for the poor.',
    context: 'Devoted wife of fiery King Malcolm III—whom she softened into a chivalrous partner who kissed her favorite Gospel books—Margaret personally fed nine orphans and twenty-four poor people every morning before eating a bite herself, established free pilgrim ferries across the Firth of Forth, and raised eight children including holy King David I.',
    relevance: 'St. Margaret models transformative Christian marriage and public leadership—proving gentle persistence and daily charity can civilize an entire kingdom.',
    reel: 'Show St. Margaret’s tiny Norman stone chapel perched atop Edinburgh Castle rock glowing in northern dawn light.'
  },
  {
    m: 11, d: 17, y: 1231, cat: 'Saints & Martyrs',
    title: 'Death of St. Elizabeth of Hungary, Twenty-Four-Year-Old Princess Who Built Hospitals for the Poor',
    loc: 'Marburg, Germany',
    figs: ['St. Elizabeth of Hungary'],
    summary: 'Widowed at twenty and expelled from her royal castle by greedy in-laws, Hungarian princess and Third Order Franciscan St. Elizabeth died at twenty-four after giving away her dowry to build a hospital where she washed lepers’ sores with her own hands.',
    context: 'Beloved for the Miracle of the Roses—when loaves of bread hidden in her mantle for starving villagers turned into fragrant roses upon inspection—Elizabeth was deeply devoted to her husband Ludwig before his death on crusade, and embodied St. Francis’s radical poverty inside royal Europe.',
    relevance: 'Honored as patroness of Catholic charities and Secular Franciscans, St. Elizabeth challenges modern abundance to pour itself out joyfully for hungry neighbors.',
    reel: 'Unfold crimson roses spilling gently from a velvet medieval mantle beside the Gothic spires of Marburg.'
  },
  {
    m: 11, d: 18, y: 1626, cat: 'Sacred Art & Culture',
    title: 'Consecration of the Completed New St. Peter’s Basilica by Pope Urban VIII',
    loc: 'Vatican City',
    figs: ['Pope Urban VIII', 'Gian Lorenzo Bernini', 'Michelangelo Buonarroti'],
    summary: 'Exactly 120 years after Pope Julius II laid its cornerstone—and 1,300 years after Constantine’s original church—Pope Urban VIII solemnly consecrated the completed Renaissance St. Peter’s Basilica.',
    context: 'Uniting the genius of Bramante, Raphael, Michelangelo, Maderno, and Bernini above the archaeological tomb of St. Peter the Fisherman, the basilica became the unmistakable architectural heart of universal Catholicism, celebrated alongside St. Paul Outside the Walls every November 18.',
    relevance: 'Standing beneath Michelangelo’s dome reminds pilgrims from every nation that the Catholic Church is a spiritual home built across centuries for all peoples.',
    reel: 'Soar through golden sunlight beams cutting across Bernini’s bronze Baldacchino inside St. Peter’s Basilica.'
  },
  {
    m: 11, d: 19, y: 1965, cat: 'Councils & Doctrine',
    title: 'Vatican II Promulgates Dei Verbum and Apostolicam Actuositatem in Final Session',
    loc: 'Vatican City',
    figs: ['Pope St. Paul VI'],
    summary: 'On November 18–19, 1965, the Second Vatican Council promulgated its towering Constitution on Divine Revelation (Dei Verbum) and Decree on the Apostolate of the Laity, unlocking daily Scripture reading and lay mission.',
    context: 'Declaring that Sacred Scripture and Sacred Tradition flow together from the same divine wellspring—and urging that “easy access to Sacred Scripture should be provided for all the Christian faithful”—Dei Verbum sparked an unprecedented worldwide Catholic Bible renaissance alongside empowering laypeople as active evangelizers.',
    relevance: 'Every Catholic Bible podcast, parish Scripture study, and lay-led apostolate thriving today is direct fruit of Dei Verbum and Apostolicam Actuositatem.',
    reel: 'Open an illuminated Gospel lectionary bathed in golden morning light alongside lay believers studying Scripture together.'
  },
  {
    m: 11, d: 20, y: 1927, cat: 'Saints & Martyrs',
    title: 'Final Days of Blessed Miguel Pro in Mexico City Before His Martyrdom',
    loc: 'Mexico City, Mexico',
    figs: ['Blessed Miguel Agustín Pro, S.J.'],
    summary: 'Daring Mexican Jesuit master of disguise Blessed Miguel Pro spent late November 1927 in Mexico City police custody after evading capture for sixteen months while bringing secret Masses and Viaticum to persecuted Catholics.',
    context: 'Dressing as a dapper mechanic, street sweeper, or businessman to slip past federal spies during the Calles persecution, joyful prankster Fr. Pro distributed Communion to hundreds daily until falsely framed in a political plot and shot without trial three days later on November 23 with arms outstretched crying “¡Viva Cristo Rey!”',
    relevance: 'Blessed Miguel Pro shows that deep joy, humor, and creative resourcefulness can accompany the most perilous fidelity to the Eucharist.',
    reel: 'Contrast vintage 1920s Mexico City streetcars with the iconic silhouette of Fr. Pro’s outstretched cross-shaped arms.'
  },
  {
    m: 11, d: 21, y: 543, cat: 'Marian & Miracles',
    title: 'Dedication of St. Mary the New Basilica in Jerusalem Establishes the Presentation of Mary',
    loc: 'Jerusalem',
    figs: ['Emperor Justinian I', 'Blessed Virgin Mary'],
    summary: 'On November 21, 543, the grand Nea Church of the Mother of God was consecrated near the Temple Mount in Jerusalem—establishing the ancient Eastern and Western Feast of the Presentation of the Blessed Virgin Mary.',
    context: 'Reflecting on the early Christian tradition (Protoevangelium of James) that Sts. Joachim and Anne dedicated young Mary wholly to God in the Temple, the Church celebrates Mary’s total “yes” to God from childhood—and dedicates November 21 as Pro Orantibus Day honoring cloistered contemplative nuns worldwide.',
    relevance: 'Every November 21 invites Catholics to remember and support the hidden contemplative nuns who pray silently day and night for a turbulent world.',
    reel: 'Show sunlit Jerusalem stone steps ascending softly into a quiet cloistered chapel illuminated by sanctuary candlelight.'
  },
  {
    m: 11, d: 22, y: 230, cat: 'Sacred Art & Culture',
    title: 'Feast of St. Cecilia, Roman Martyr and Patroness of Sacred Music',
    loc: 'Trastevere, Rome, Italy',
    figs: ['St. Cecilia', 'Stefano Maderno'],
    summary: 'Early Roman noblewoman St. Cecilia—who sang silently to God in her heart during her wedding music and converted her husband Valerian before martyrdom—became Christendom’s beloved patroness of musicians.',
    context: 'When her cypress coffin was opened in 1599 beneath Santa Cecilia in Trastevere, her body was found remarkably preserved in the exact graceful posture sculpted in marble by eyewitness Stefano Maderno—with three fingers of one hand and one of the other testifying to the Three-in-One God.',
    relevance: 'From Gregorian chant and Palestrina to modern parish choirs, St. Cecilia reminds musicians that sacred music exists to make the heart sing to God.',
    reel: 'Pan tenderly across Stefano Maderno’s white marble sculpture of St. Cecilia in Trastevere as polyphonic choral harmonies swell.'
  },
  {
    m: 11, d: 23, y: 99, cat: 'Popes & Magisterium',
    title: 'Feast of Pope St. Clement I, Author of the Earliest Non-Biblical Papal Letter',
    loc: 'Rome & Chersonesus (Crimea)',
    figs: ['Pope St. Clement I', 'St. Peter', 'St. Paul'],
    summary: 'Fourth Bishop of Rome and co-worker mentioned by St. Paul in Philippians 4:3, Pope St. Clement wrote his famous Letter to the Corinthians around 96 AD—proving Rome’s pastoral authority even while St. John was still alive.',
    context: 'When younger factions deposed lawful presbyters in distant Corinth, Clement intervened authoritatively from Rome invoking apostolic succession and peace—a letter so revered it was read aloud during Sunday Mass for centuries. Tradition records his martyrdom by drowning with an anchor in the Black Sea.',
    relevance: 'First Clement (c. 96 AD) is a smoking-gun historical bridge proving papal care for distant churches and apostolic succession existed from the very first century.',
    reel: 'Illuminate first-century Greek manuscript lines of 1 Clement beside a carved stone anchor from the Basilica of San Clemente.'
  },
  {
    m: 11, d: 24, y: 1839, cat: 'Saints & Martyrs',
    title: 'Memorial of St. Andrew Dũng-Lạc and the 117 Martyrs of Vietnam',
    loc: 'Hanoi & Across Vietnam',
    figs: ['St. Andrew Dũng-Lạc', '117 Martyrs of Vietnam'],
    summary: 'Representing an estimated 130,000–300,000 Vietnamese Catholics slain between the seventeenth and nineteenth centuries, Vietnamese diocesan priest St. Andrew Dũng-Lạc and 116 companions chose execution over trampling the crucifix.',
    context: 'Spanning Vietnamese priests, Dominican and MEP missionaries, soldiers, mothers, and catechists tortured under imperial decrees banning Christianity, the Vietnamese martyrs sang joyful hymns on the road to execution—planting a deep, resilient Vietnamese Catholic Church now thriving both in Vietnam and worldwide.',
    relevance: 'Honored every November 24, the Vietnamese martyrs testify that no imperial edict or persecution can uproot a faith planted deeply in the heart of a people.',
    reel: 'Show emerald misty mountains and lotus lanterns of Vietnam illuminating a wooden crucifix held in faithful hands.'
  },
  {
    m: 11, d: 25, y: 305, cat: 'Saints & Martyrs',
    title: 'Feast of St. Catherine of Alexandria, Patroness of Philosophers and Students',
    loc: 'Alexandria, Egypt & Mount Sinai',
    figs: ['St. Catherine of Alexandria'],
    summary: 'Honored on November 25, eighteen-year-old Alexandrian scholar St. Catherine confounded fifty pagan philosophers summoned by Emperor Maxentius—converting them to Christ before her martyrdom.',
    context: 'When the spiked torture wheel shattered miraculously at her touch (giving the world the “Catherine wheel”), she was beheaded and venerated at the sixth-century Monastery of St. Catherine at the foot of Mount Sinai—which houses the world’s oldest continually operating Christian library and priceless icons.',
    relevance: 'St. Catherine embodies bold, razor-sharp Christian intellect: showing students and scholars that faith thrives in open debate against the smartest minds of any era.',
    reel: 'Show sunlit granite walls of St. Catherine’s Monastery at Mount Sinai alongside ancient illuminated philosophical manuscripts.'
  },
  {
    m: 11, d: 26, y: 1751, cat: 'Missions & Orders',
    title: 'Death of St. Leonard of Port Maurice, Apostle of the Stations of the Cross',
    loc: 'Rome, Italy',
    figs: ['St. Leonard of Port Maurice, O.F.M.'],
    summary: 'Franciscan missionary St. Leonard died in Rome after personally erecting 572 Stations of the Cross—including the iconic Via Crucis inside the Roman Colosseum—and spreading devotion to the Sacred Heart and Immaculate Conception.',
    context: 'Preaching over 330 parish missions across Italy and Corsica with astonishing conversions, Leonard urged Pope Benedict XIV to consecrate the blood-soaked Roman Colosseum to the Passion of Christ and the martyrs in 1750—creating the Good Friday papal Way of the Cross televised globally today.',
    relevance: 'Every Lent when Catholics walk the fourteen Stations of the Cross in their local parish—or watch the Pope at the Colosseum on Good Friday—they walk in St. Leonard’s footsteps.',
    reel: 'Illuminate the towering wooden cross inside Rome’s Colosseum at dusk as fourteen Stations glow softly.'
  },
  {
    m: 11, d: 27, y: 1830, cat: 'Marian & Miracles',
    title: 'Apparition of the Miraculous Medal Design to St. Catherine Labouré',
    loc: 'Rue du Bac, Paris, France',
    figs: ['St. Catherine Labouré', 'Blessed Virgin Mary'],
    summary: 'During evening meditation in Paris, St. Catherine Labouré beheld the Blessed Virgin standing on a globe crushing a serpent, streaming rays of grace from her hands, framed by the golden prayer of the Miraculous Medal.',
    context: 'Instructing Catherine to “have a medal struck after this model,” Mary explained that the unlit rings on her fingers represented graces people forget to ask for. Within a decade of the 1832 cholera epidemic in Paris, millions of medals had spread globally, sparking dramatic conversions and paving the road to the 1854 dogma of the Immaculate Conception.',
    relevance: 'Mary’s gentle remark about the unlit rays reminds believers today that God stands eager to pour out healing and grace—if only we pause and ask with trust.',
    reel: 'Trace golden beams radiating from Mary’s outstretched hands onto the oval front and twelve-star reverse of the Miraculous Medal.'
  },
  {
    m: 11, d: 28, y: 1876, cat: 'Saints & Martyrs',
    title: 'Quiet Witness of St. Catherine Labouré’s Forty-Six Years of Hidden Service',
    loc: 'Enghien-Reuilly, Paris, France',
    figs: ['St. Catherine Labouré'],
    summary: 'While tens of millions worldwide wore the Miraculous Medal, only her confessor knew the visionary was humble Sister Catherine—who spent forty-six quiet years tending the elderly, milking cows, and answering the convent door.',
    context: 'Never once seeking fame, interviews, or special privileges, Catherine revealed her secret to her superior only months before dying peacefully in December 1876. When exhumed in 1933 for beatification, her body was found completely incorrupt—resting today beneath the altar at Rue du Bac.',
    relevance: 'In an influencer culture obsessed with credit and applause, Catherine Labouré’s 46-year secret teaches that hidden faithfulness seen by God alone is the truest greatness.',
    reel: 'Contrast millions of Miraculous Medals circling the globe with a quiet nun sweeping a simple Paris courtyard.'
  },
  {
    m: 11, d: 29, y: 1223, cat: 'Missions & Orders',
    title: 'Pope Honorius III Approves the Definitive Rule of St. Francis (Solet Annuere)',
    loc: 'Lateran Palace, Rome',
    figs: ['Pope Honorius III', 'St. Francis of Assisi'],
    summary: 'With the papal bull Solet Annuere, Pope Honorius III solemnly approved the definitive Rule (Regula Bullata) of the Friars Minor—opening with the words: “The Rule and life of the Friars Minor is this: to observe the Holy Gospel of our Lord Jesus Christ.”',
    context: 'Composed by St. Francis during a forty-day retreat at Fonte Colombo in the Rieti Valley, the concise twelve-chapter Rule balanced radical Gospel poverty and brotherhood with loving obedience to the Catholic Church—becoming one of the most influential spiritual charters in history.',
    relevance: 'Eight centuries later, St. Francis’s Rule still guides tens of thousands of Franciscan friars worldwide—and invites every Christian to live the Gospel simply, without glossy excuses.',
    reel: 'Display the original weathered parchment Regula Bullata preserved in Assisi alongside misty hills of the Rieti Valley.'
  },
  {
    m: 11, d: 30, y: 1979, cat: 'Church & World',
    title: 'Feast of St. Andrew and Historic Ecumenical Pilgrimage of St. John Paul II to Constantinople',
    loc: 'Istanbul (Constantinople), Turkey',
    figs: ['St. Andrew the Apostle', 'Pope St. John Paul II', 'Ecumenical Patriarch Dimitrios I'],
    summary: 'On the Feast of St. Andrew—the “First-Called” Apostle and brother of St. Peter—Pope St. John Paul II visited Constantinople in 1979 and launched the official International Joint Commission for Catholic-Orthodox Theological Dialogue.',
    context: 'Every year on June 29 (Peter & Paul) an Orthodox delegation travels to Rome, and every November 30 (St. Andrew) a Vatican delegation visits Istanbul—honoring the two fisherman brothers whose churches are called to visible reconciliation.',
    relevance: 'The annual brotherly exchange between Rome (Peter) and Constantinople (Andrew) keeps alive the prayerful hope of restoring full Eucharistic communion between Catholic and Orthodox Christians.',
    reel: 'Show the golden Patriarchal Church of St. George in Istanbul beside two fishermen’s nets cast side by side in the dawn.'
  },

  // ===================== DECEMBER (31 days) =====================
  {
    m: 12, d: 1, y: 1581, cat: 'Saints & Martyrs',
    title: 'Martyrdom of St. Edmund Campion, Brilliant Oxford Scholar and Jesuit Missionary',
    loc: 'Tyburn, London, England',
    figs: ['St. Edmund Campion, S.J.', 'St. Ralph Sherwin', 'St. Alexander Briant'],
    summary: 'Once Oxford’s most dazzling orator and favorite of Queen Elizabeth I, St. Edmund Campion returned secretly to England as a hunted Jesuit priest—printing his famous Brag and Ten Reasons before dying forgiving the Queen at Tyburn.',
    context: 'Challenged to public theological debate while moving by night between hidden rural homes to celebrate Mass, Campion was betrayed, brutally racked three times in the Tower of London, and falsely accused of treason. On the scaffold he prayed publicly for Queen Elizabeth and testified he died solely for the Catholic religion.',
    relevance: 'St. Edmund Campion’s radiant courage—“The expense is reckoned, the enterprise is begun; it is of God, it cannot be withstood”—electrifies every Christian sharing truth in a hostile culture.',
    reel: 'Illuminate Campion’s courageous words from his Brag beside candlelit Oxford quads and Tudor secret printing presses.'
  },
  {
    m: 12, d: 2, y: 1552, cat: 'Missions & Orders',
    title: 'Death of St. Francis Xavier on Shangchuan Island Gazing Toward China',
    loc: 'Shangchuan Island, South China Sea',
    figs: ['St. Francis Xavier, S.J.', 'St. Ignatius of Loyola'],
    summary: 'Exhausted at forty-six after baptizing tens of thousands across India, Malacca, the Spice Islands, and Japan, St. Francis Xavier died alone in a grass hut facing mainland China—crying “In Thee, O Lord, have I hoped!”',
    context: 'Won to Christ as a proud Paris scholar when roommate St. Ignatius repeatedly asked him “What does it profit a man to gain the whole world and lose his soul?”, Xavier became the Church’s greatest modern missionary since St. Paul—learning local languages, defending poor pearl-fishers from Portuguese abuse, and planting the Church in Japan.',
    relevance: 'Co-patron of all foreign missions alongside cloistered St. Thérèse of Lisieux, Xavier shows that missionary fire burns for every soul on earth to know the joy of Jesus.',
    reel: 'Sweep across twilight South China Sea waves breaking on Shangchuan Island toward a simple cross on the shore.'
  },
  {
    m: 12, d: 3, y: 1563, cat: 'Councils & Doctrine',
    title: 'Concluding Sessions of the Council of Trent Crown Catholic Counter-Reformation Renewal',
    loc: 'Trent, Northern Italy',
    figs: ['Pope Pius IV', 'St. Charles Borromeo'],
    summary: 'On December 3–4, 1563, after eighteen turbulent years across twenty-five sessions, the Council of Trent concluded—clarifying Catholic doctrine on Scripture, justification, and the Seven Sacraments while launching sweeping moral reform.',
    context: 'Far from merely reacting against Protestantism, Trent eradicated corrupt sale of indulgences, required bishops to live in their dioceses, created diocesan seminaries to educate priests, harmonized the Roman liturgy, and unleashed four centuries of missionary, artistic, and mystical flowering.',
    relevance: 'Trent’s enduring teaching on grace, the Eucharist, and holy priesthood still forms the theological backbone of the Catechism of the Catholic Church today.',
    reel: 'Show the crimson-draped choir of Trent’s Cathedral of St. Vigilius ringing with the closing acclamation of 255 council fathers.'
  },
  {
    m: 12, d: 4, y: 749, cat: 'Councils & Doctrine',
    title: 'Death of St. John of Damascus, Last of the Greek Fathers and Defender of Sacred Icons',
    loc: 'Mar Saba Monastery, Judean Desert',
    figs: ['St. John of Damascus'],
    summary: 'Arab Christian official turned desert monk St. John of Damascus died after writing the definitive theological defense of sacred art and icons—proving that because God took flesh, matter itself can mediate grace.',
    context: 'Serving previously as chief administrator under the Umayyad Caliph in Damascus before retiring to Mar Saba Monastery near Jerusalem, John wrote Three Treatises on the Divine Images defeating Byzantine Iconoclasm and authored The Fount of Knowledge, the first systematic synthesis of Eastern theology prized even by St. Thomas Aquinas.',
    relevance: 'John of Damascus’s bold line—“I do not worship matter; I worship the Creator of matter who became matter for my sake”—explains why Catholic churches overflow with beauty, icons, incense, and sacraments.',
    reel: 'Pan across the cliff-hanging golden monastery of Mar Saba overlooking the Judean wilderness beside a glowing icon of Christ.'
  },
  {
    m: 12, d: 5, y: 1492, cat: 'Sacred Art & Culture',
    title: 'Advent Tradition of St. Sabas and Eastern Monastic Typikon Shaping Christian Worship',
    loc: 'Judean Desert & Jerusalem',
    figs: ['St. Sabas the Sanctified'],
    summary: 'Commemorated on December 5, fifth-century Cappadocian abbot St. Sabas founded the Great Lavra (Mar Saba) in 483—crafting the monastic liturgical Typikon that still orders daily prayer across the Eastern Christian world.',
    context: 'Dying on December 5, 532 at age ninety-three after defending the Council of Chalcedon before Byzantine emperors, Sabas built a cliffside sanctuary in the Kidron Valley where unbroken prayer has risen for over 1,540 years.',
    relevance: 'Fifteen centuries of uninterrupted prayer in one desert ravine testify to the staying power of contemplative faith across empires, dynasties, and wars.',
    reel: 'Illuminate flickering oil lamps inside ancient stone desert caves echoing with Advent psalms.'
  },
  {
    m: 12, d: 6, y: 343, cat: 'Saints & Martyrs',
    title: 'Death of St. Nicholas of Myra, Wonderworker and Real Inspiration Behind Santa Claus',
    loc: 'Myra (modern Demre, Turkey)',
    figs: ['St. Nicholas of Myra'],
    summary: 'Bishop of Myra St. Nicholas died leaving a towering legacy of secret generosity to the poor, defense of Nicene orthodoxy, and fearless protection of falsely condemned prisoners and endangered children.',
    context: 'Tossing three bags of gold through an impoverished father’s window at night to save his three daughters from being sold into slavery, confronting corrupt magistrates to halt unjust executions, and attending the First Council of Nicaea in 325, Nicholas became one of the most beloved saints in both Catholic and Orthodox Christendom.',
    relevance: 'Reclaiming the real St. Nicholas every December turns commercial holiday excess back into secret generosity, courageous justice, and fiery love for Jesus Christ.',
    reel: 'Show three small glowing pouches of gold resting on a rustic window sill beside an ancient icon of Bishop St. Nicholas.'
  },
  {
    m: 12, d: 7, y: 374, cat: 'Saints & Martyrs',
    title: 'Episcopal Consecration of St. Ambrose of Milan, Mentor of St. Augustine',
    loc: 'Milan, Italy',
    figs: ['St. Ambrose of Milan', 'St. Augustine', 'Emperor Theodosius I'],
    summary: 'Still an unbaptized Roman provincial governor trying to calm a noisy episcopal election, Ambrose was suddenly acclaimed “Ambrose for Bishop!” by a child’s voice—and baptized and consecrated bishop eight days later on December 7.',
    context: 'Giving away his fortune to the poor and immersing himself deeply in Scripture, Ambrose became a fearless shepherd who pioneered congregational hymn-singing in the West, opened St. Augustine’s mind to Christianity, and even barred Emperor Theodosius I from Communion until the emperor did public penance for the Massacre of Thessalonica.',
    relevance: 'Ambrose’s courage in holding a mighty emperor accountable to God’s moral law established the principle that no political ruler stands above conscience and justice.',
    reel: 'Show the soaring brickwork of Milan’s Basilica of Sant’Ambrogio beside Ambrose standing firm at the cathedral doors.'
  },
  {
    m: 12, d: 8, y: 1854, cat: 'Councils & Doctrine',
    title: 'Pope Pius IX Defines the Dogma of the Immaculate Conception (Ineffabilis Deus)',
    loc: 'St. Peter’s Basilica, Vatican City',
    figs: ['Blessed Pope Pius IX'],
    summary: 'With tears of joy streaming down his face before two hundred bishops, Blessed Pope Pius IX solemnly defined that the Blessed Virgin Mary was preserved free from all stain of original sin from the first instant of her conception.',
    context: 'Confirmed miraculously less than four years later when Our Lady told illiterate Bernadette Soubirous at Lourdes “I am the Immaculate Conception,” the dogma honors Christ’s supreme saving power preparing a spotless living ark for the Incarnation. On this same date in 1965, Pope St. Paul VI closed Vatican II.',
    relevance: 'Mary’s Immaculate Conception reveals God’s original dream for every human being—free from sin’s bondage and radiant with grace.',
    reel: 'Illuminate Murillo’s luminous Baroque painting of the Immaculate Conception rising in golden light above St. Peter’s.'
  },
  {
    m: 12, d: 9, y: 1531, cat: 'Marian & Miracles',
    title: 'First Apparition of Our Lady of Guadalupe to St. Juan Diego on Tepeyac Hill',
    loc: 'Tepeyac Hill, Mexico City, Mexico',
    figs: ['St. Juan Diego Cuauhtlatoatzin', 'Our Lady of Guadalupe'],
    summary: 'Walking to dawn Mass at age fifty-seven, indigenous Aztec convert St. Juan Diego heard celestial birdsong on Tepeyac Hill and met the Virgin Mary speaking tender Nahuatl, calling him “Juanito, my littlest son.”',
    context: 'Appearing as a pregnant mestiza mother wearing Aztec royal symbols of heaven and earth—and sending Juan Diego to Spanish Bishop Juan de Zumárraga to ask for a temple of compassion—Mary elevated an overlooked indigenous layman to be heaven’s messenger, initiating the miraculous conversion of nine million indigenous people within a decade.',
    relevance: 'St. Juan Diego reminds every person who feels small, overlooked, or unworthy that heaven routinely chooses the humble to heal divided worlds.',
    reel: 'Open on pre-dawn golden light spilling across Tepeyac Hill as gentle Nahuatl greetings echo beside St. Juan Diego’s path.'
  },
  {
    m: 12, d: 10, y: 1294, cat: 'Marian & Miracles',
    title: 'Feast of Our Lady of Loreto and the Holy House of Nazareth',
    loc: 'Loreto, Italy',
    figs: ['Our Lady of Loreto', 'Pope Francis'],
    summary: 'Honored universally on December 10 since 2019, the Basilica of the Holy House of Loreto enshrines the three humble stone walls venerated for seven centuries as the Nazareth home where the Word became flesh.',
    context: 'Archaeological and petrographic studies confirm the sanctuary’s rough stones and mortar match first-century Nazareth construction and bear ancient Judeo-Christian graffiti—whether carried by angels according to cherished pious legend or transported by crusading Angeli family knights from Palestine in 1291–1294.',
    relevance: 'Our Lady of Loreto—patroness of aviators and home life—sanctifies the ordinary domestic walls of every Christian family home as a place where Jesus dwells.',
    reel: 'Step inside the marble-encased rough Nazareth stones of the Holy House of Loreto glowing with golden vigil lamps.'
  },
  {
    m: 12, d: 11, y: 384, cat: 'Popes & Magisterium',
    title: 'Death of Pope St. Damasus I, Commissioned the Vulgate Bible and Preserved the Catacombs',
    loc: 'Rome, Italy',
    figs: ['Pope St. Damasus I', 'St. Jerome'],
    summary: 'Poet-pope St. Damasus I died at age eighty after commissioning St. Jerome to translate the Latin Vulgate Bible, convening the 382 Council of Rome listing the 73-book biblical canon, and restoring Rome’s martyrs’ tombs.',
    context: 'Recognizing that Roman Christians were beginning to forget the heroes of the persecutions, Damasus excavated the catacombs and commissioned master calligrapher Furius Dionysius Filocalus to carve elegant marble Latin poems marking the graves of dozens of early martyrs.',
    relevance: 'Every time Catholics read the 73-book Bible—preserved through the Council of Rome (382) and Jerome’s Vulgate—they stand in debt to Pope St. Damasus I.',
    reel: 'Trace crisp white marble Damasian inscriptions carved in the catacombs fading into St. Jerome’s Latin Bible.'
  },
  {
    m: 12, d: 12, y: 1531, cat: 'Marian & Miracles',
    title: 'Miracle of the Tilma of Our Lady of Guadalupe Before Bishop Zumárraga',
    loc: 'Mexico City, Mexico',
    figs: ['Our Lady of Guadalupe', 'St. Juan Diego', 'Bishop Juan de Zumárraga'],
    summary: 'Unfolding his rough cactus-fiber cloak to release fresh winter Castilian roses gathered on frosty Tepeyac Hill, St. Juan Diego stunned Bishop Zumárraga as the radiant image of Our Lady of Guadalupe appeared imprinted on the tilma.',
    context: 'Still intact nearly five centuries later despite agave-fiber cloth normally decaying within twenty years—and surviving an acid spill in 1791 and a 1921 dynamite bomb planted directly beneath it—the tilma carries intricate Aztec astronomical and maternal symbolism proclaiming the Gospel of life and unity across the Americas.',
    relevance: 'Over twenty million pilgrims visit the Basilica of Guadalupe each year, finding comfort in Mary’s tender promise to Juan Diego: “Am I not here, I who am your Mother?”',
    reel: 'Unfold crimson Castilian roses cascading gently onto stone to reveal the luminous full-length tilma of Guadalupe.'
  },
  {
    m: 12, d: 13, y: 304, cat: 'Saints & Martyrs',
    title: 'Martyrdom of St. Lucy of Syracuse, “Bearer of Light” in the Darkest Weeks of Winter',
    loc: 'Syracuse, Sicily, Italy',
    figs: ['St. Lucy of Syracuse'],
    summary: 'Young Sicilian noblewoman St. Lucy gave her dowry to the poor and suffered martyrdom under Diocletian rather than betray Christ—becoming Christendom’s luminous symbol of Advent hope.',
    context: 'Honored by name daily in the ancient First Eucharistic Prayer (Roman Canon) alongside Agatha, Agnes, and Cecilia, Lucy’s Latin name (Lux = “Light”) inspired beloved Scandinavian candle-crown processions bringing Christ’s warmth into mid-December winter darkness.',
    relevance: 'In the darkest days of winter and cultural gloom, St. Lucy reminds every baptized Christian that we are called to carry Christ’s steady, unquenchable light.',
    reel: 'Glow softly with warm beeswax candlelight crowns piercing a deep blue December dusk.'
  },
  {
    m: 12, d: 14, y: 1591, cat: 'Councils & Doctrine',
    title: 'Death of St. John of the Cross, Mystical Doctor and Poet of the Dark Night',
    loc: 'Úbeda, Spain',
    figs: ['St. John of the Cross', 'St. Teresa of Ávila'],
    summary: 'Escaping a dark, freezing monastic closet prison in Toledo where he composed Spain’s finest mystical poetry, Discalced Carmelite reformer St. John of the Cross died whispering “Into Your hands, Lord, I commend my spirit.”',
    context: 'Kidnapped and flogged by opponents of St. Teresa’s Carmelite reform for nine months in a six-by-ten-foot cell, John turned horrific injustice into radiant love poetry—The Spiritual Canticle and Dark Night of the Soul—teaching that even painful spiritual dryness purifies the soul for deeper union with God.',
    relevance: 'His famous maxim—“In the evening of life, we will be judged on love alone”—cuts through every petty distraction and refocuses our entire existence.',
    reel: 'Contrast a narrow shaft of moonlight through a Toledo prison window with golden verses from The Spiritual Canticle.'
  },
  {
    m: 12, d: 15, y: 1968, cat: 'Missions & Orders',
    title: 'Simbang Gabi Tradition Celebrates Centuries of Filipino Dawn Advent Masses',
    loc: 'Manila, Cebu & Worldwide',
    figs: ['Filipino Catholic Faithful', 'Pope Sixtus V'],
    summary: 'On the eve of December 16–24, Filipino Catholic communities worldwide prepare for Simbang Gabi (Misa de Gallo)—a 400-year-old nine-day novena of dawn Masses rooted in 1587–1669 missionary indults honoring Mary’s Advent waiting.',
    context: 'Originally celebrated before sunrise so farmers could attend Mass before working under the tropical sun, Simbang Gabi’s glowing star-shaped parol lanterns and festive liturgical joy became one of the global Church’s most vibrant Advent traditions—celebrated today across Asia, Europe, and North America.',
    relevance: 'Waking before dawn nine straight mornings to wait beside Mary for Christ’s birth reclaims Advent from rushed shopping into joyful, communal expectation.',
    reel: 'Glow with colorful Filipino parol star lanterns lighting church courtyards before sunrise as Advent bells ring.'
  },
  {
    m: 12, d: 16, y: 999, cat: 'Saints & Martyrs',
    title: 'Death of St. Adelaide of Italy, Empress Who Forgave Her Persecutors and Built Monasteries',
    loc: 'Seltz Abbey, Alsace',
    figs: ['St. Adelaide of Italy', 'St. Odilo of Cluny'],
    summary: 'Imprisoned in a fortress tower and widowed young before becoming Holy Roman Empress, St. Adelaide governed Europe with remarkable mercy—even reconciling with her rebellious son and befriending St. Odilo of Cluny.',
    context: 'Escaping a treacherous Italian usurper through a tunnel dug by a loyal priest before marrying Emperor Otto I, Adelaide used imperial authority to evangelize northern Europe, care for the poor, and establish Cluniac monasteries—earning deep praise from biographer St. Odilo as “a marvel of beauty and goodness.”',
    relevance: 'St. Adelaide’s resilience through betrayal, widowhood, and family conflict shows how Christian mercy transforms power into healing.',
    reel: 'Pan over winter mist on the Rhine toward Seltz Abbey and medieval illuminated portraits of Empress Adelaide.'
  },
  {
    m: 12, d: 17, y: 700, cat: 'Sacred Art & Culture',
    title: 'Opening of the Ancient “O Antiphons” of Advent (O Sapientia — O Wisdom)',
    loc: 'Rome & Monasteries Worldwide',
    figs: ['Benedictine Monastic Tradition'],
    summary: 'Since at least the seventh or eighth century, December 17 initiates the seven sublime “O Antiphons” chanted at Vespers leading to Christmas Eve—whose Latin initials spell backward ERO CRAS (“Tomorrow, I will be there”).',
    context: 'Addressing the coming Messiah by seven Old Testament titles—O Wisdom, O Adonai, O Root of Jesse, O Key of David, O Radiant Dawn, O King of Nations, O Emmanuel—these brief monastic jewels later inspired the beloved Advent hymn “O Come, O Come, Emmanuel.”',
    relevance: 'Praying the O Antiphons during the final hectic week before Christmas slows our hearts down and hides an astonishing medieval promise: ERO CRAS—“Tomorrow, I come.”',
    reel: 'Reveal the seven Latin titles illuminating downward one by one, then highlighting their glowing reverse acrostic: ERO CRAS.'
  },
  {
    m: 12, d: 18, y: 656, cat: 'Marian & Miracles',
    title: 'Tenth Council of Toledo Establishes the Feast of the Expectation of the Blessed Virgin Mary',
    loc: 'Toledo, Spain',
    figs: ['St. Ildephonsus of Toledo', 'Spanish Bishops'],
    summary: 'Exactly one week before Christmas, the bishops at Toledo instituted the Feast of Our Lady of Expectation (Nuestra Señora de la O), contemplating Mary’s quiet, joyful final week carrying the unborn Jesus.',
    context: 'Deeply cherished across Spain, Portugal, Latin America, and the Philippines, the feast invites believers to stand beside Mary during the final seven days before Bethlehem, marveling at the humility of Almighty God waiting inside a young mother’s womb.',
    relevance: 'As modern families enter the most frantic week of December, Our Lady of Expectation invites us into tender silence, wonder, and gratitude for the gift of every unborn child.',
    reel: 'Frame a serene golden Spanish painting of Mary in expectant Advent prayer lit by a single warm candle.'
  },
  {
    m: 12, d: 19, y: 1370, cat: 'Popes & Magisterium',
    title: 'Death of Blessed Pope Urban V, Humble Benedictine Who First Attempted Rome’s Return',
    loc: 'Avignon, France',
    figs: ['Blessed Pope Urban V', 'St. Bridget of Sweden'],
    summary: 'Sleeping on a bare floor wearing his coarse black Benedictine habit beneath papal vestments, Blessed Pope Urban V died after reforming universities, translating St. Thomas Aquinas’s relics to Toulouse, and briefly bringing the papacy back to Rome.',
    context: 'Elected in 1362 despite not even being a cardinal, Guillaume de Grimoard lived austere monastic poverty inside opulent Avignon, funded scholarships for 1,400 poor university students, restored St. John Lateran and St. Peter’s in Rome during 1367–1370, and won canonization-like acclaim from Petrarch and St. Bridget.',
    relevance: 'Urban V proves that personal simplicity and generous investment in education shine brightest even amid turbulent institutional eras.',
    reel: 'Contrast soaring Gothic palace vaults of Avignon with a simple black Benedictine cowl and medieval student scrolls.'
  },
  {
    m: 12, d: 20, y: 1522, cat: 'Church & World',
    title: 'Knights Hospitaller Conclude the Heroic Six-Month Defense of Rhodes',
    loc: 'Rhodes, Greece',
    figs: ['Grand Master Philippe Villiers de L’Isle-Adam', 'Knights of St. John'],
    summary: 'After holding off an Ottoman armada of 100,000 for six months with just 600 Knights of St. John, Grand Master L’Isle-Adam negotiated honorable evacuation—preserving the ancient Order of Malta’s hospital and humanitarian mission.',
    context: 'Founded originally in eleventh-century Jerusalem to run a hospital welcoming sick pilgrims of all faiths, the Knights Hospitaller soon relocated to Malta (winning the historic 1565 Great Siege) and survive today as the Sovereign Military Order of Malta operating hospitals, clinics, and disaster relief in 120 countries.',
    relevance: 'The nine-century evolution of the Order of Malta reminds Catholics that true Christian chivalry begins—and endures—as tender care for the sick and suffering.',
    reel: 'Show the crisp eight-pointed white Maltese Cross glowing above ancient Mediterranean limestone battlements and modern field hospitals.'
  },
  {
    m: 12, d: 21, y: 1597, cat: 'Councils & Doctrine',
    title: 'Death of St. Peter Canisius, “Second Apostle of Germany” and Pioneer of the Modern Catechism',
    loc: 'Fribourg, Switzerland',
    figs: ['St. Peter Canisius, S.J.'],
    summary: 'Dutch Jesuit St. Peter Canisius died at seventy-six after crisscrossing Germany on foot for decades, founding eighteen colleges, and writing clear, charitable Catechisms printed in over 200 editions during his lifetime.',
    context: 'Refusing bitter polemics during the fiercest religious polarization of the sixteenth century, Canisius urged fellow Catholics: “With words like these we do not cure patients, we make them incurable.” His concise question-and-answer catechisms kept Catholic faith alive across Germany, Austria, and Switzerland.',
    relevance: 'Doctor of the Church St. Peter Canisius offers a masterclass for today’s divided culture: teach Catholic doctrine with crystal clarity, warmth, and patient respect.',
    reel: 'Display sixteenth-century woodcut pages of Canisius’s Catechism beside snow-dusted roofs of Fribourg, Switzerland.'
  },
  {
    m: 12, d: 22, y: 1216, cat: 'Missions & Orders',
    title: 'Pope Honorius III Confirms the Order of Preachers (Religiosam Vitam)',
    loc: 'Santa Sabina, Rome',
    figs: ['Pope Honorius III', 'St. Dominic de Guzmán'],
    summary: 'With the bull Religiosam Vitam, Pope Honorius III formally confirmed St. Dominic’s Order of Preachers—launching eight centuries of Dominican scholarship, preaching, Rosary devotion, and saints from Thomas Aquinas to Catherine of Siena.',
    context: 'Combining contemplative choir prayer with rigorous university study and itinerant poverty, Dominic’s friars rapidly arrived at Paris, Bologna, and Oxford, giving the Catholic Church four Doctors of the Church, four popes, and tireless defenders of human rights like Bartolomé de las Casas and Francisco de Vitoria.',
    relevance: 'Every time Catholics study St. Thomas Aquinas or pray the Rosary, they draw from the Dominican spring officially blessed on December 22, 1216.',
    reel: 'Enter the ancient cypress-lined cloister of Santa Sabina on Rome’s Aventine Hill, historic headquarters of the Dominicans.'
  },
  {
    m: 12, d: 23, y: 1473, cat: 'Saints & Martyrs',
    title: 'Death of St. John of Kanty, Humble Kraków Professor Who Gave His Cloak to Beggars',
    loc: 'Kraków, Poland',
    figs: ['St. John of Kanty'],
    summary: 'Beloved University of Kraków theology professor St. John Cantius died on Christmas Eve’s vigil after living decades of legendary scholarship, gentle honesty, and giving away his own meals, shoes, and cloak to the freezing poor.',
    context: 'Once robbed by highwaymen on a walking pilgrimage to Rome, John realized after they left that he still had a few gold coins sewn into his coat—so he ran after the astonished thieves to hand them over so he would not have lied! The robbers fell to their knees and returned everything.',
    relevance: 'Patron of Poland and Lithuania, St. John of Kanty shows scholars and professionals that integrity and radical generosity speak louder than any lecture.',
    reel: 'Show snowy medieval archways of Kraków’s Jagiellonian University lit by warm Advent lanterns.'
  },
  {
    m: 12, d: 24, y: 1223, cat: 'Sacred Art & Culture',
    title: 'St. Francis of Assisi Creates the First Living Nativity Scene at Greccio',
    loc: 'Greccio, Rieti Valley, Italy',
    figs: ['St. Francis of Assisi'],
    summary: 'Wanting ordinary villagers to “see with their bodily eyes the hardships of the infant Christ,” St. Francis set up a manger with real hay, an ox, and a donkey inside a hillside cave at Greccio for Christmas Midnight Mass.',
    context: 'During that torchlit Midnight Mass, St. Francis served as deacon, sang the Gospel with radiant joy, and preached so tenderly about “the Babe of Bethlehem” that witnesses saw him lift a real living Child from the manger. From that single cave night, the Nativity crèche spread to every Catholic home and church on earth.',
    relevance: 'Every Nativity scene glowing beneath a Christmas tree today brings us straight back to Greccio—reminding us that Almighty God came into our world poor, vulnerable, and close enough to hold.',
    reel: 'Warm golden torchlight spilling inside a rocky Italian cave revealing hay, ox, donkey, and a humble wooden manger.'
  },
  {
    m: 12, d: 25, y: 800, cat: 'Church & World',
    title: 'Christmas Day Coronation of Charlemagne in Old St. Peter’s Basilica',
    loc: 'Rome, Italy',
    figs: ['Pope St. Leo III', 'Charlemagne'],
    summary: 'As Frankish King Charlemagne rose from prayer at Christmas Mass before St. Peter’s tomb, Pope St. Leo III placed an imperial crown upon his head—inaugurating medieval Christendom and the Carolingian Renaissance.',
    context: 'Under Charlemagne’s partnership with monk-scholars like Alcuin of York, monastery schools flourished across Europe, standardizing clean Carolingian minuscule handwriting (the ancestor of our modern lowercase letters!) and copying thousands of classical and Christian texts that saved Western literacy.',
    relevance: 'On the very day we celebrate the Birth of the Prince of Peace, December 25, 800 also recalls how Christian monasteries and schools rebuilt literacy and unified Europe after the fall of Rome.',
    reel: 'Contrast glowing Christmas candlelight over St. Peter’s tomb with pristine Carolingian calligraphy illuminating parchment.'
  },
  {
    m: 12, d: 26, y: 34, cat: 'Saints & Martyrs',
    title: 'Feast of St. Stephen, First Martyr of Christianity and One of the Seven First Deacons',
    loc: 'Jerusalem',
    figs: ['St. Stephen the Protomartyr', 'St. Paul (Saul of Tarsus)'],
    summary: 'Placed directly after Christmas Day, the Feast of St. Stephen celebrates the first Christian deacon who saw heaven opened and forgave his executioners while young Saul of Tarsus watched—a prayer St. Augustine said won us St. Paul.',
    context: 'Appointed by the Apostles to ensure Greek-speaking widows were not neglected in daily food distribution (Acts 6), Stephen united charitable diaconal service with fearless preaching of salvation history, echoing Jesus’ own words from the Cross: “Lord Jesus, receive my spirit… do not hold this sin against them.”',
    relevance: 'Placing a martyr’s red vestments immediately after Christmas white reminds Christians that the Child born in Bethlehem came specifically to lay down His life in forgiving love.',
    reel: 'Transition from soft Christmas gold into rich martyr crimson beside St. Augustine’s line: “If Stephen had not prayed, the Church would not have had Paul.”'
  },
  {
    m: 12, d: 27, y: 100, cat: 'Councils & Doctrine',
    title: 'Feast of St. John the Apostle and Evangelist, “the Disciple Whom Jesus Loved”',
    loc: 'Ephesus & Patmos',
    figs: ['St. John the Evangelist', 'Blessed Virgin Mary'],
    summary: 'The only one of the Twelve Apostles to stand faithfully at the foot of the Cross—where Jesus entrusted Mary to him—St. John lived near age one hundred in Ephesus, gifting the Church the Fourth Gospel, three Epistles, and Revelation.',
    context: 'According to St. Jerome, when frail elderly John had to be carried into the Christian assembly in Ephesus, he repeated one brief homily week after week: “Little children, love one another.” Asked why he always said the same thing, he answered, “Because it is the Lord’s command, and if this alone is done, it is enough.”',
    relevance: 'John’s timeless summary of Christian faith—“God is love” (1 John 4:8)—anchors every theological debate and daily struggle in the radiant heart of the Gospel.',
    reel: 'Illuminate the soaring eagle symbol of St. John beside the opening prologue “In the beginning was the Word” and “Little children, love one another.”'
  },
  {
    m: 12, d: 28, y: 4, cat: 'Saints & Martyrs',
    title: 'Feast of the Holy Innocents, Infant Martyrs of Bethlehem',
    loc: 'Bethlehem, Judea',
    figs: ['The Holy Innocents', 'St. Joseph', 'King Herod the Great'],
    summary: 'Three days after Christmas, the Church honors the infant boys of Bethlehem slaughtered by paranoid King Herod trying to eliminate the newborn Christ Child—venerated since the early Fathers as “flowers of the martyrs.”',
    context: 'Warning St. Joseph in a dream to flee by night with Mary and Jesus into Egypt, God revealed from the first pages of the Gospel that Christ Himself entered our world as a hunted refugee—and that earthly tyranny routinely strikes the most helpless first.',
    relevance: 'Every December 28, Catholics pray with tender sorrow and resolve for unborn babies, abused children, and child refugees suffering violence across our modern world.',
    reel: 'Show quiet white rosebuds laid gently beneath Bethlehem’s starry night sky in prayer for innocent children worldwide.'
  },
  {
    m: 12, d: 29, y: 1170, cat: 'Saints & Martyrs',
    title: 'Martyrdom of St. Thomas Becket at the Altar of Canterbury Cathedral',
    loc: 'Canterbury Cathedral, England',
    figs: ['St. Thomas Becket', 'King Henry II'],
    summary: 'Former fun-loving royal chancellor turned fiercely independent Archbishop of Canterbury St. Thomas Becket refused to bar his cathedral doors and was cut down by four of King Henry II’s knights during Vespers.',
    context: 'Expecting his hunting companion Becket to rubber-stamp royal control over English churches, Henry II was stunned when Thomas underwent a deep interior conversion upon ordination, defended the Church’s liberty, endured six years of exile, and declared as swords fell: “For the name of Jesus and the protection of the Church, I am ready to embrace death.”',
    relevance: 'Canterbury instantly became one of Europe’s greatest pilgrimage shrines (immortalized by Chaucer), standing forever as a monument to the Church’s refusal to become a subservient department of the state.',
    reel: 'Sweep along the shadowed stone transept of Canterbury Cathedral lit by evening Vespers candles.'
  },
  {
    m: 12, d: 30, y: 1964, cat: 'Popes & Magisterium',
    title: 'Global Celebration of the Holy Family Anchors Catholic Family Renewal',
    loc: 'Nazareth & Vatican City',
    figs: ['Pope Leo XIII', 'Pope Benedict XV', 'Pope St. Paul VI'],
    summary: 'In the final days of the Christmas Octave—following Pope St. Paul VI’s historic January 1964 pilgrimage to Nazareth—the Church lifts up the hidden household of Jesus, Mary, and Joseph as the “domestic church.”',
    context: 'Pope Leo XIII promoted Holy Family devotion in 1893 to defend working-class families amid industrial disruption, Pope Benedict XV added the Feast to the Universal Calendar in 1921, and Paul VI stood in Nazareth calling families to learn three lessons from the Holy Family: silence, family love, and dignified work.',
    relevance: 'At the turn of every year, the Holy Family reminds parents and children that sanctity grows in ordinary meals, patient forgiveness, shared work, and evening prayer.',
    reel: 'Frame Murillo’s warm chiaroscuro painting of Jesus, Mary, and Joseph working together in the Nazareth workshop.'
  },
  {
    m: 12, d: 31, y: 335, cat: 'Popes & Magisterium',
    title: 'Death of Pope St. Sylvester I, Shepherd of the Church’s Dawn of Peace',
    loc: 'Rome, Italy',
    figs: ['Pope St. Sylvester I', 'Emperor Constantine I'],
    summary: 'Having guided the Church for twenty-one pivotal years through the First Council of Nicaea and the building of St. Peter’s, St. John Lateran, and the Holy Sepulchre, Pope St. Sylvester I died peacefully on December 31, 335.',
    context: 'Elected just months after the 313 Edict of Milan ended Roman persecution, Sylvester was among the earliest popes canonized without dying a blood martyr—showing that faithful witness in seasons of peace and rapid growth demands just as much wisdom and holiness as martyrdom.',
    relevance: 'On New Year’s Eve (“Silvester” across Europe), Catholics sing the solemn Te Deum in thanksgiving for the closing year, entrusting time itself to the Lord of history.',
    reel: 'Ring out solemn New Year’s Eve cathedral bells over St. Peter’s Dome accompanied by the ancient hymn “Te Deum laudamus.”'
  }
];

export const Q4_HISTORY_ENTRIES: CatholicHistoryEntry[] = hydrateEntries(Q4_RAW);
