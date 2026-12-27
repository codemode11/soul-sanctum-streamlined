import { hydrateEntries, type CatholicHistoryEntry, type RawHistoryTuple } from './types';

const Q1_RAW: RawHistoryTuple[] = [
  // ===================== JANUARY (31 days) =====================
  {
    m: 1, d: 1, y: 1968, cat: 'Popes & Magisterium',
    title: 'First World Day of Peace Observed Across the Church',
    loc: 'Vatican City',
    figs: ['Pope St. Paul VI'],
    summary: 'Pope St. Paul VI inaugurated the annual World Day of Peace on the Solemnity of Mary, Mother of God, calling all nations to build peace on truth and justice.',
    context: 'Amid the escalation of the Vietnam War and Cold War nuclear brinkmanship, Paul VI announced on December 8, 1967 that every January 1 would be dedicated to prayer and diplomatic reflection for peace. Placing it on the ancient Marian octave of Christmas tied global harmony directly to the Prince of Peace born of Mary.',
    relevance: 'Every New Year’s Day, the papal World Day of Peace message addresses urgent contemporary challenges—from artificial intelligence ethics to modern armed conflicts—inviting believers to anchor the calendar year in peacemaking.',
    reel: 'Open on New Year fireworks fading into St. Peter’s Square bells; contrast Cold War anxiety with Paul VI’s timeless plea for moral peace.'
  },
  {
    m: 1, d: 2, y: 379, cat: 'Saints & Martyrs',
    title: 'Death of St. Basil the Great, Architect of Eastern Monasticism',
    loc: 'Caesarea, Cappadocia',
    figs: ['St. Basil the Great', 'St. Gregory of Nazianzus'],
    summary: 'St. Basil the Great died in Caesarea after defending Nicene orthodoxy against Arianism and building the Basiliad, history’s first great Christian hospital complex.',
    context: 'As Archbishop of Caesarea during the fourth-century Arian crisis, Basil crafted the theological language distinguishing the one divine essence from the three Persons of the Trinity. Simultaneously, he wrote the foundational Monastic Rules still followed by Eastern monks and established vast complexes caring for the sick, travelers, and the poor.',
    relevance: 'Basil’s fusion of doctrinal clarity and radical charity counters the false modern divide between orthodoxy and social care, proving that deep Trinitarian faith naturally builds hospitals and serves the vulnerable.',
    reel: 'Pair iconography of St. Basil with scenes of ancient stone infirmaries and modern Catholic hospitals tracing their roots to the Basiliad.'
  },
  {
    m: 1, d: 3, y: 1521, cat: 'Councils & Doctrine',
    title: 'Promulgation of Decet Romanum Pontificem',
    loc: 'Rome, Italy',
    figs: ['Pope Leo X', 'Martin Luther'],
    summary: 'Pope Leo X issued the bull Decet Romanum Pontificem, formally excommunicating Martin Luther after his refusal to retract condemned propositions.',
    context: 'Following the sixty-day grace period given in Exsurge Domine and Luther’s public burning of the papal bull and canon law volumes at Wittenberg in December 1520, Rome formalized the canonical rupture. The decree marked the irreversible escalation of the Protestant Reformation and spurred Catholic calls for an ecumenical reform council.',
    relevance: 'Understanding the tragedy of 1521 illuminates both the necessity of authentic Catholic reform—later realized at Trent—and the Church’s enduring ecumenical prayer that Christ’s disciples may be one in truth.',
    reel: 'Contrast illuminated sixteenth-century papal parchment with Wittenberg’s cobblestone square to frame how doctrinal disputes reshaped Western civilization.'
  },
  {
    m: 1, d: 4, y: 1821, cat: 'Missions & Orders',
    title: 'Death of St. Elizabeth Ann Seton, Founder of American Catholic Schools',
    loc: 'Emmitsburg, Maryland',
    figs: ['St. Elizabeth Ann Seton'],
    summary: 'Widow, convert, and mother of five St. Elizabeth Ann Seton died in Maryland after founding the Sisters of Charity and launching the American parochial school system.',
    context: 'Born into a prominent New York Episcopalian family, Elizabeth encountered the Eucharistic faith in Italy after her husband’s death and entered the Catholic Church in 1805 despite social ostracism. Invited to Maryland by Bishop John Carroll, she opened St. Joseph’s Academy in 1809, educating both poor and tuition-paying girls.',
    relevance: 'As Catholic schools and families navigate cultural secularism today, Mother Seton remains a vivid model of lay-to-religious courage, Eucharistic devotion, and accessible faith-based education.',
    reel: 'Trace Mother Seton’s journey from New York harbor to snow-covered Emmitsburg stone classrooms, ending with modern Catholic schoolchildren.'
  },
  {
    m: 1, d: 5, y: 1066, cat: 'Saints & Martyrs',
    title: 'Death of St. Edward the Confessor, Builder of Westminster Abbey',
    loc: 'Westminster, England',
    figs: ['St. Edward the Confessor'],
    summary: 'King St. Edward the Confessor died just days after consecrating Westminster Abbey, leaving England an enduring emblem of peaceful Christian kingship.',
    context: 'Returning from exile in Normandy to rule England in 1042, Edward became renowned for abolishing oppressive taxes, pardoning enemies, and dedicating his reign to the rebuilding of St. Peter’s Abbey at Westminster. Canonized in 1161 by Pope Alexander III, his shrine became the spiritual heart of medieval England.',
    relevance: 'Edward’s reputation for mercy and restraint in public office reminds modern Christians that political authority is meant to serve justice, peace, and the common good rather than partisan conquest.',
    reel: 'Pan across Westminster Abbey’s Gothic arches and St. Edward’s shrine to show how a single king’s devotion shaped a nation’s spiritual architecture.'
  },
  {
    m: 1, d: 6, y: 1412, cat: 'Saints & Martyrs',
    title: 'Traditional Birth of St. Joan of Arc on the Feast of Epiphany',
    loc: 'Domrémy, France',
    figs: ['St. Joan of Arc'],
    summary: 'Born in a humble village in Lorraine on the Feast of the Epiphany, St. Joan of Arc grew up to lift the Siege of Orléans and witness unto martyrdom.',
    context: 'In the darkest years of the Hundred Years’ War, an illiterate peasant teenager answered the heavenly voices of St. Michael, St. Catherine, and St. Margaret with unwavering fidelity to Mass, confession, and purity. Betrayed and burned at Rouen at age nineteen, her verdict was nullified in 1456 and she was canonized in 1920.',
    relevance: 'Joan’s fearless obedience to conscience aligned with God’s will speaks directly to young people today facing peer pressure, cynicism, and apathy in an uncertain world.',
    reel: 'Open with Epiphany starlight over a quiet French meadow transitioning to Joan’s banner bearing the names “Jesus, Maria.”'
  },
  {
    m: 1, d: 7, y: 1275, cat: 'Saints & Martyrs',
    title: 'Death of St. Raymond of Peñafort, Master of Canon Law',
    loc: 'Barcelona, Spain',
    figs: ['St. Raymond of Peñafort', 'Pope Gregory IX'],
    summary: 'Dominican jurist St. Raymond of Peñafort died near age one hundred after compiling the Decretals of Gregory IX and encouraging St. Thomas Aquinas to write the Summa contra Gentiles.',
    context: 'Called to Rome by Pope Gregory IX, Raymond systematically organized centuries of papal legislation into five clear books that served as the core of Catholic canon law until 1917. He also co-founded the Mercedarians to ransom Christian captives and authored a classic manual for compassionate, wise confessors.',
    relevance: 'Raymond demonstrates that Church law is never cold bureaucracy; at its heart, canon law exists to protect the sacraments, defend human dignity, and guide the salvation of souls.',
    reel: 'Show medieval illuminated legal folios beside a quiet confessional screen to illustrate how law and mercy unite in Catholic tradition.'
  },
  {
    m: 1, d: 8, y: 1956, cat: 'Popes & Magisterium',
    title: 'Pope Pius XII Affirms Ethical Natural Childbirth',
    loc: 'Vatican City',
    figs: ['Pope Pius XII'],
    summary: 'In a landmark address to obstetricians, Pope Pius XII harmonized Catholic theology with modern medical science regarding painless and natural childbirth.',
    context: 'Addressing the International Congress of Catholic Doctors, Pius XII carefully refuted the misconception that Genesis 3:16 forbade medical pain relief during labor. He affirmed that God’s providence encourages scientific progress that respects maternal dignity, marital love, and the sacredness of newborn life.',
    relevance: 'This address models the Catholic Church’s enduring bioethical stance: embracing genuine medical innovation while safeguarding the dignity of mothers and unborn children.',
    reel: 'Contrast mid-century Vatican archival footage aesthetics with a tender scene of a mother welcoming a newborn, highlighting faith and science in harmony.'
  },
  {
    m: 1, d: 9, y: 1902, cat: 'Missions & Orders',
    title: 'Birth of St. Josemaría Escrivá, Apostle of Everyday Holiness',
    loc: 'Barbastro, Spain',
    figs: ['St. Josemaría Escrivá'],
    summary: 'St. Josemaría Escrivá was born in Aragon and later founded Opus Dei, proclaiming that ordinary lay work is a direct path to sanctity.',
    context: 'Decades before the Second Vatican Council’s universal call to holiness in Lumen Gentium, Escrivá preached that lawyers, artisans, parents, and students do not need to flee the world to become saints. By offering daily work with excellence and love, Christians sanctify the temporal order from within.',
    relevance: 'In a culture prone to burnout or dividing Sunday worship from Monday work, Escrivá’s spirituality transforms every desk, kitchen, and workshop into an altar of offering.',
    reel: 'Intercut scenes of ordinary morning routines—an architect’s pen, a baker’s hands, a parent’s care—with Escrivá’s call to sanctify daily work.'
  },
  {
    m: 1, d: 10, y: 1929, cat: 'Church & World',
    title: 'Final Secret Negotiations Complete Draft of the Lateran Pacts',
    loc: 'Rome, Italy',
    figs: ['Pope Pius XI', 'Cardinal Pietro Gasparri'],
    summary: 'Vatican and Italian negotiators finalized the treaty framework resolving the nearly sixty-year “Roman Question” and establishing Vatican City State.',
    context: 'Ever since the capture of Rome in 1870 ended the Papal States, popes had remained “prisoners of the Vatican” to preserve spiritual independence from secular governments. The painstaking diplomatic work finalized in January 1929 paved the way for the February 11 Lateran Treaty guaranteeing sovereign papal territory.',
    relevance: 'Vatican City’s tiny 109-acre sovereignty still ensures today that the Bishop of Rome can speak freely on human rights and the Gospel without being beholden to any superpower.',
    reel: 'Zoom from a map of Europe down to the golden lines bounding Vatican City, explaining why the world’s smallest state protects global religious freedom.'
  },
  {
    m: 1, d: 11, y: 314, cat: 'Popes & Magisterium',
    title: 'Death of Pope St. Miltiades After the Edict of Milan',
    loc: 'Rome, Italy',
    figs: ['Pope St. Miltiades', 'Emperor Constantine I'],
    summary: 'African-born Pope St. Miltiades died after guiding the Church out of three centuries of Roman persecution into public freedom and receiving the Lateran Palace.',
    context: 'Elected in 311, Miltiades witnessed the historic 313 Edict of Milan granting legal toleration to Christians and received the imperial Lateran property as the papal residence. He also convened the Roman Synod of 313 to address the Donatist schism, upholding the validity of sacraments administered by imperfect ministers.',
    relevance: 'Miltiades’s pontificate reminds the Church that outward freedom brings new internal tests—and that the grace of the sacraments depends on Christ’s faithfulness, not human perfection.',
    reel: 'Transition from dim Roman catacomb frescoes to sunlit basilica columns at St. John Lateran, marking the Church’s emergence into daylight.'
  },
  {
    m: 1, d: 12, y: 1599, cat: 'Missions & Orders',
    title: 'Jesuits Formally Approve the Ratio Studiorum',
    loc: 'Rome, Italy',
    figs: ['Fr. Claudio Acquaviva, S.J.', 'St. Ignatius of Loyola'],
    summary: 'The Society of Jesus promulgated the definitive Ratio Studiorum, creating a global classical curriculum uniting humanities, sciences, philosophy, and theology.',
    context: 'Developed over fifteen years of classroom testing across Europe, the Ratio Studiorum standardized Jesuit schools from Paris to Lima and Manila. Emphasizing eloquence, critical disputation, mathematics, and moral formation, it shaped generations of scholars, astronomers, and statesmen across continents.',
    relevance: 'Amid today’s debate over fragmented digital education and the decline of the humanities, the Ratio Studiorum remains a benchmark for forming whole human beings in wisdom and virtue.',
    reel: 'Pan across antique astronomy globes, Latin manuscripts, and classical lecture halls to showcase how Catholic schools pioneered global liberal education.'
  },
  {
    m: 1, d: 13, y: 367, cat: 'Councils & Doctrine',
    title: 'Death of St. Hilary of Poitiers, the “Athanasius of the West”',
    loc: 'Poitiers, Gaul',
    figs: ['St. Hilary of Poitiers'],
    summary: 'Married layman turned bishop St. Hilary of Poitiers died after enduring imperial exile to defend the full divinity of Jesus Christ in the Western Church.',
    context: 'When Emperor Constantius II pressured Western bishops to compromise with Arianism, Hilary refused to sign and was banished to Phrygia for four years. In exile he mastered Greek theology, wrote his masterwork De Trinitate, and composed the first known Latin Christian hymns to teach orthodoxy through song.',
    relevance: 'Hilary’s courage shows lay and ordained Catholics alike that standing firm on Christ’s true identity—even when unpopular with political elites—protects the heart of the Gospel.',
    reel: 'Contrast a windswept exile road in Anatolia with glowing pages of De Trinitate and Gregorian hymn notation.'
  },
  {
    m: 1, d: 14, y: 1858, cat: 'Marian & Miracles',
    title: 'Vatican Inquiry Precedes the Lourdes Year of Grace',
    loc: 'Lourdes, France',
    figs: ['St. Bernadette Soubirous', 'Blessed Pope Pius IX'],
    summary: 'In January 1858, fourteen-year-old Bernadette Soubirous returned from Bartrès to impoverished Lourdes, weeks before Our Lady appeared at the Grotto of Massabielle.',
    context: 'Living in a former damp prison cell called the Cachot with her destitute family, young Bernadette came back to Lourdes in mid-January 1858 to prepare for her First Holy Communion. Just four years after Pius IX defined the Immaculate Conception, heaven chose the poorest, least schooled child in town to confirm the dogma.',
    relevance: 'God’s choice of Bernadette in a dark prison room reminds believers that divine grace never waits for wealth, prestige, or credentials—only a humble, receptive heart.',
    reel: 'Move from the austere stone walls of the Cachot to candlelight reflecting on the waters of the Gave de Pau.'
  },
  {
    m: 1, d: 15, y: 1559, cat: 'Church & World',
    title: 'Coronation of Queen Elizabeth I Reshapes English Catholicism',
    loc: 'Westminster Abbey, England',
    figs: ['Queen Elizabeth I', 'Bishop Owen Oglethorpe'],
    summary: 'Elizabeth I was crowned in the last English royal coronation celebrated according to the Catholic Latin Pontifical, inaugurating a long era of penal trials for English Catholics.',
    context: 'Though Bishop Owen Oglethorpe of Carlisle performed the traditional Catholic rite after the Archbishop of York refused, the Elizabethan Religious Settlement months later severed England from communion with Rome. For over two centuries, recusant families and missionary priests risked imprisonment and execution to keep the Mass alive.',
    relevance: 'The fidelity of the English martyrs and hidden priest-holes challenges comfortable modern Christians to cherish the freedom to attend Mass and receive the Eucharist openly.',
    reel: 'Display Tudor parchment seals and hidden oak priest-holes to honor the courage of recusant Catholic families.'
  },
  {
    m: 1, d: 16, y: 1220, cat: 'Saints & Martyrs',
    title: 'Martyrdom of the Five Franciscan Protomartyrs in Morocco',
    loc: 'Marrakesh, Morocco',
    figs: ['St. Berard', 'St. Anthony of Padua', 'St. Francis of Assisi'],
    summary: 'Five Franciscan friars were martyred in Morocco for preaching Christ, inspiring a young Augustinian canon in Portugal to become St. Anthony of Padua.',
    context: 'Sent by St. Francis of Assisi to witness peacefully to the Gospel in North Africa, Berard, Peter, Otto, Accursius, and Adjutus were executed in Marrakesh. When their relics arrived in Coimbra, Fernando Martins was so moved by their love for Christ that he joined the Franciscans, took the name Anthony, and became a Doctor of the Church.',
    relevance: 'As Tertullian observed, the blood of martyrs remains the seed of the Church; heroic witness in one corner of the world routinely awakens unexpected vocations elsewhere.',
    reel: 'Link the sunlit courtyard of Marrakesh to the relics arriving in Coimbra and the fiery preaching of St. Anthony of Padua.'
  },
  {
    m: 1, d: 17, y: 356, cat: 'Missions & Orders',
    title: 'Death of St. Anthony of the Desert, Father of All Monks',
    loc: 'Mount Colzim, Egypt',
    figs: ['St. Anthony the Great', 'St. Athanasius of Alexandria'],
    summary: 'At age 105, St. Anthony of Egypt died in the desert after pioneering Christian monasticism and inspiring St. Augustine’s conversion through St. Athanasius’s biography.',
    context: 'Hearing Matthew 19:21 in church around 270 AD, Anthony sold his estate, gave the proceeds to the poor, and withdrew into the Egyptian desert to battle temptation through prayer, fasting, and Scripture. His Life, written by St. Athanasius, became antiquity’s spiritual bestseller and ignited monastic communities from Rome to Ireland.',
    relevance: 'In an age saturated with algorithmic noise and relentless distraction, St. Anthony’s call to silence, ascetic focus, and interior freedom has never felt more urgent.',
    reel: 'Sweep over golden Egyptian desert cliffs at dawn, contrasting digital hyper-noise with Anthony’s radical call to silence.'
  },
  {
    m: 1, d: 18, y: 1908, cat: 'Church & World',
    title: 'First Week of Prayer for Christian Unity Begins',
    loc: 'Graymoor, New York',
    figs: ['Servant of God Fr. Paul Wattson, S.A.'],
    summary: 'The inaugural Church Unity Octave opened at Graymoor, New York, launching the global Week of Prayer for Christian Unity observed every January 18–25.',
    context: 'Conceived by Fr. Paul Wattson—who entered full communion with the Catholic Church with his Franciscan Friars of the Atonement in 1909—the octave spanned from the traditional Feast of the Chair of St. Peter at Rome to the Conversion of St. Paul. Pope St. Pius X blessed the initiative, and Pope Benedict XV extended it worldwide in 1916.',
    relevance: 'Every January, Catholics and Christians of diverse traditions unite around Christ’s High Priestly Prayer in John 17: “that they may all be one,” turning division into shared intercession.',
    reel: 'Show stained glass of St. Peter and St. Paul joined by a single flame of prayer across the eight days of January 18–25.'
  },
  {
    m: 1, d: 19, y: 1899, cat: 'Popes & Magisterium',
    title: 'Pope Leo XIII Issues Testem Benevolentiae on Doctrinal Fidelity',
    loc: 'Vatican City',
    figs: ['Pope Leo XIII', 'Cardinal James Gibbons'],
    summary: 'Pope Leo XIII wrote to the American bishops warning against diluting Catholic doctrine or supernatural virtue to conform to secular cultural trends.',
    context: 'Addressing tensions in late-nineteenth-century America and France over how the Church should engage modern democracy, Leo XIII affirmed legitimate civic vitality while cautioning against “Americanism”—the notion that dogma or religious vows should be softened to win worldly acceptance.',
    relevance: 'Leo XIII’s balance remains essential today: the Church engages every culture with charity and dialogue, yet never edits the deposit of faith to chase fleeting social approval.',
    reel: 'Pair vintage engravings of Baltimore Cathedral and Vatican desks to explore how timeless truth dialogues with modern culture.'
  },
  {
    m: 1, d: 20, y: 250, cat: 'Saints & Martyrs',
    title: 'Martyrdom of Pope St. Fabian Under Emperor Decius',
    loc: 'Rome, Italy',
    figs: ['Pope St. Fabian', 'St. Cyprian of Carthage'],
    summary: 'Pope St. Fabian was executed at the outset of the Decian persecution, becoming one of the earliest recorded victims of empire-wide anti-Christian decrees.',
    context: 'Chosen pope in 236 after a dove famously alighted upon his head during the Roman assembly, Fabian organized Rome into seven diaconal districts to care for the poor and commissioned chroniclers to record the acts of the martyrs. His Greek tomb inscription still survives in the Catacomb of St. Callixtus.',
    relevance: 'Fabian’s marble epitaph—reading simply “Fabian, Bishop, Martyr”—testifies to the unbroken apostolic succession rooted in sacrificial love rather than worldly power.',
    reel: 'Reveal the actual carved Greek stone epitaph of Pope Fabian in the Roman catacombs alongside warm candlelight.'
  },
  {
    m: 1, d: 21, y: 304, cat: 'Saints & Martyrs',
    title: 'Martyrdom of Twelve-Year-Old St. Agnes of Rome',
    loc: 'Rome, Italy',
    figs: ['St. Agnes of Rome', 'St. Ambrose of Milan'],
    summary: 'Young Roman noblewoman St. Agnes chose death over renouncing Christ and her consecrated virginity, becoming one of the most venerated martyrs in the Roman Canon.',
    context: 'During Emperor Diocletian’s fierce persecution, Agnes refused both wealthy suitors and orders to burn incense to Roman gods, declaring she was already espoused to Christ. St. Ambrose and St. Damasus praised her extraordinary poise, and every January 21 the pope still blesses two lambs whose wool becomes the archbishops’ pallia.',
    relevance: 'Agnes’s fearless purity and devotion to Christ rebuke a hyper-sexualized culture that underestimates the moral strength and spiritual clarity of young people.',
    reel: 'Connect classical art of St. Agnes holding a white lamb with the annual papal blessing of the pallium lambs in Rome.'
  },
  {
    m: 1, d: 22, y: 1506, cat: 'Church & World',
    title: 'First Contingent of the Pontifical Swiss Guard Enters Rome',
    loc: 'Rome, Italy',
    figs: ['Pope Julius II', 'Captain Kaspar von Silenen'],
    summary: 'One hundred fifty Swiss halberdiers marched through the Porta del Popolo at the invitation of Pope Julius II, founding the world’s oldest standing army.',
    context: 'Renowned across Renaissance Europe for unmatched discipline and loyalty, the Swiss Guard proved its valor twenty-one years later during the 1527 Sack of Rome, when 147 guardsmen died on the steps of St. Peter’s defending Pope Clement VII’s escape to Castel Sant’Angelo.',
    relevance: 'More than colorful ceremonial uniforms, the Swiss Guard embodies five centuries of Catholic fidelity, quiet courage, and readiness to lay down one’s life for the successor of Peter.',
    reel: 'Contrast the Renaissance stripes and gleaming halberds of the Swiss Guard with the dramatic May 1527 stand on St. Peter’s steps.'
  },
  {
    m: 1, d: 23, y: 1556, cat: 'Missions & Orders',
    title: 'Early Jesuit Missionaries Reach the Heart of Shaanxi and East Asia',
    loc: 'Macau & East Asia',
    figs: ['St. Francis Xavier', 'Fr. Melchior Nunes Barreto'],
    summary: 'Following St. Francis Xavier’s final longing at Shangchuan Island, mid-sixteenth-century Catholic missionaries established enduring footholds along China’s coast.',
    context: 'In the wake of the devastating 1556 Shaanxi earthquake and expanding Portuguese-Asian trade routes through Macau, Jesuit and Dominican missionaries prepared linguistic and cultural bridges into Ming China—paving the way for Matteo Ricci’s historic scholarly mission in Beijing.',
    relevance: 'The Church’s centuries-long presence in Asia shows that Catholicism is never merely Western; it is truly universal, speaking every language and honoring noble cultural wisdom.',
    reel: 'Trace an antique parchment map from Goa and Macau into Ming Dynasty China, highlighting the courage of East Asian Catholic missions.'
  },
  {
    m: 1, d: 24, y: 1923, cat: 'Popes & Magisterium',
    title: 'Pope Pius XI Proclaims St. Francis de Sales Patron of Journalists',
    loc: 'Vatican City',
    figs: ['Pope Pius XI', 'St. Francis de Sales'],
    summary: 'In the encyclical Rerum Omnium Perturbationem, Pope Pius XI named St. Francis de Sales heavenly patron of Catholic writers and journalists.',
    context: 'Marking the 300th anniversary of Francis de Sales’s death, Pius XI recalled how the gentle Bishop of Geneva won thousands back to the Catholic faith by printing clear, charitable broadsheets and slipping them under doors in the Chablais region—never using bitter invective.',
    relevance: 'In an era of outrage-driven social media and polarized commentary, St. Francis de Sales’s rule—“a spoonful of honey attracts more flies than a barrel of vinegar”—is the essential ethic for Catholic digital evangelists.',
    reel: 'Juxtapose sixteenth-century hand-printed pamphlets slipped under wooden doors with modern Catholic podcasts, articles, and reels.'
  },
  {
    m: 1, d: 25, y: 1959, cat: 'Councils & Doctrine',
    title: 'Pope St. John XXIII Announces the Second Vatican Council',
    loc: 'Basilica of St. Paul Outside the Walls, Rome',
    figs: ['Pope St. John XXIII'],
    summary: 'At the close of the Week of Prayer for Christian Unity, Pope St. John XXIII stunned the College of Cardinals by announcing an ecumenical council: Vatican II.',
    context: 'Barely three months into a pontificate many observers expected to be a brief caretaker reign, seventy-seven-year-old John XXIII spoke to seventeen cardinals in the chapter hall of St. Paul Outside the Walls. He envisioned an aggiornamento—a spiritual renewal allowing the timeless Gospel to shine clearly into the modern world.',
    relevance: 'From the Mass in the vernacular to the universal call to holiness and Catholic engagement with the modern world, Vatican II continues to shape daily parish life across the globe.',
    reel: 'Show the mosaic-lined nave of St. Paul Outside the Walls opening into the grand 1962 procession of 2,500 bishops entering St. Peter’s.'
  },
  {
    m: 1, d: 26, y: 1098, cat: 'Missions & Orders',
    title: 'Founding of Cîteaux Abbey and the Cistercian Reform',
    loc: 'Cîteaux, Burgundy, France',
    figs: ['St. Robert of Molesme', 'St. Alberic', 'St. Stephen Harding'],
    summary: 'Twenty-one Benedictine monks settled in the marshy forest of Cîteaux to live the Rule of St. Benedict in radical simplicity, birthing the Cistercian Order.',
    context: 'Concerned that monastic wealth and ornate customs had dulled contemplative fervor, Robert of Molesme and his companions embraced manual labor, austere stone architecture, and silent liturgical prayer. Fourteen years later, young Bernard of Clairvaux arrived with thirty companions, sparking a spiritual wildfire across Europe.',
    relevance: 'The Cistercian return to essentials—and its modern Trappist heirs—teaches a consumer culture that simplicity, honest labor, and silent contemplation unlock deep joy.',
    reel: 'Contrast unadorned sunlit limestone arches of a Cistercian cloister with quiet agricultural labor and Gregorian chant.'
  },
  {
    m: 1, d: 27, y: 1540, cat: 'Missions & Orders',
    title: 'Death of St. Angela Merici, Pioneer of Women’s Education',
    loc: 'Brescia, Italy',
    figs: ['St. Angela Merici'],
    summary: 'St. Angela Merici died in Brescia after founding the Company of St. Ursula, the first Catholic religious institute dedicated specifically to educating young women.',
    context: 'In Renaissance Italy, consecrated women were expected to live strictly behind cloister walls. Angela boldly envisioned women consecrated to Christ living in their own homes, forming young girls in Christian faith, literacy, and household dignity so they could renew Christian families from within.',
    relevance: 'Angela Merici’s groundbreaking vision of educated, spiritually grounded women anticipates the Church’s modern appreciation for the indispensable vocation of women in society and evangelization.',
    reel: 'Highlight Renaissance Brescia courtyards and manuscript letters of Angela Merici encouraging her daughters to act with “gentle firmness.”'
  },
  {
    m: 1, d: 28, y: 1369, cat: 'Saints & Martyrs',
    title: 'Translation of St. Thomas Aquinas’s Relics to Toulouse',
    loc: 'Toulouse, France',
    figs: ['St. Thomas Aquinas', 'Blessed Pope Urban V'],
    summary: 'By decree of Pope Urban V, the relics of St. Thomas Aquinas were solemnly translated to the Dominican Church of the Jacobins in Toulouse, anchoring his feast day.',
    context: 'Nearly a century after Thomas died on March 7, 1274 en route to the Council of Lyon, his towering intellectual synthesis of faith and reason had already transformed Catholic theology. Pope Urban V honored the Angelic Doctor by entrusting his relics to Toulouse, birthplace of the Dominican Order.',
    relevance: 'In an age of skepticism and relativism, St. Thomas Aquinas’s confidence that faith and reason can never truly contradict each other remains the bedrock of Catholic intellectual life.',
    reel: 'Sweep upward inside the palm-tree vault of the Church of the Jacobins in Toulouse above St. Thomas’s golden reliquary.'
  },
  {
    m: 1, d: 29, y: 1622, cat: 'Sacred Art & Culture',
    title: 'Opening of the Congregation for the Propagation of the Faith Era',
    loc: 'Rome, Italy',
    figs: ['Pope Gregory XV'],
    summary: 'In January 1622, Pope Gregory XV established the framework for Propaganda Fide to coordinate worldwide Catholic missions independent of colonial empires.',
    context: 'Previously, overseas evangelization was heavily controlled by Spanish and Portuguese royal patronage (Padroado). By creating a dedicated Roman congregation—formally promulgated months later in Inscrutabili Divinae—the papacy championed native clergy and insisted that missionaries respect indigenous cultures.',
    relevance: 'Today’s thriving Catholic Churches across Africa and Asia owe much to this historic insistence that the Gospel belongs to every nation, never to colonial politics.',
    reel: 'Show an antique seventeenth-century world globe with missionary routes radiating from Rome toward Asia, Africa, and the Americas.'
  },
  {
    m: 1, d: 30, y: 1966, cat: 'Church & World',
    title: 'Historic Apostolic Visit of the Melkite Patriarchate Post-Vatican II',
    loc: 'Rome & Damascus',
    figs: ['Pope St. Paul VI', 'Patriarch Maximos IV Sayegh'],
    summary: 'Following the close of Vatican II, Eastern Catholic Churches implemented Orientalium Ecclesiarum, renewing the Church’s breath with both Western and Eastern lungs.',
    context: 'Throughout Vatican II, Eastern Catholic patriarchs such as Maximos IV vigorously defended the ancient liturgical, canonical, and theological patrimony of the twenty-three Eastern Churches in full communion with Rome, ending centuries of Latinization.',
    relevance: 'Discovering that the Catholic Church encompasses Byzantine, Maronite, Syro-Malabar, Melkite, and Chaldean rites enriches Roman Catholics with the full symphony of apostolic worship.',
    reel: 'Contrast Roman Gothic incense with Byzantine golden iconostases to show the Catholic Church breathing with both lungs.'
  },
  {
    m: 1, d: 31, y: 1888, cat: 'Missions & Orders',
    title: 'Death of St. John Bosco, Father and Teacher of Youth',
    loc: 'Turin, Italy',
    figs: ['St. John Bosco'],
    summary: 'St. John Bosco died in Turin after dedicating his life to rescuing Industrial Revolution street boys through his “Preventive System” of reason, religion, and loving-kindness.',
    context: 'Horrified by seeing destitute teenage boys warehoused in Turin’s prisons, Don Bosco opened festive oratories, trade workshops, and schools where youth were won over by affection rather than harsh punishment. Before his death, his Salesian family had already spread to South America and across Europe.',
    relevance: 'As modern youth battle isolation, anxiety, and screen addiction, Don Bosco’s joyful presence—“it is not enough to love the young; they must know they are loved”—is a blueprint for youth ministry.',
    reel: 'Show nineteenth-century Turin workshops and playgrounds transitioning into vibrant modern Salesian schools around the world.'
  },

  // ===================== FEBRUARY (29 days) =====================
  {
    m: 2, d: 1, y: 525, cat: 'Saints & Martyrs',
    title: 'Death of St. Brigid of Kildare, Mary of the Gael',
    loc: 'Kildare, Ireland',
    figs: ['St. Brigid of Kildare', 'St. Patrick'],
    summary: 'St. Brigid, co-patroness of Ireland and abbess of the great double monastery at Kildare, entered eternal life after pioneering hospitality, art, and women’s leadership in Celtic Christianity.',
    context: 'Born into a newly evangelized Ireland just a generation after St. Patrick, Brigid founded Kildare around an ancient oak tree, making it a powerhouse of charity, illuminated manuscripts, and education. Her woven rush cross became one of Christendom’s most beloved folk symbols of Christ’s presence in the home.',
    relevance: 'Brigid’s legendary generosity to the hungry and her fearless spiritual leadership remind modern Catholics that hospitality is one of the most disarming forms of evangelization.',
    reel: 'Weave close-up imagery of a green rush St. Brigid’s Cross with mist rising over the rolling pastures of Kildare.'
  },
  {
    m: 2, d: 2, y: 1997, cat: 'Popes & Magisterium',
    title: 'First World Day for Consecrated Life Celebrated on Candlemas',
    loc: 'Vatican City',
    figs: ['Pope St. John Paul II'],
    summary: 'Pope St. John Paul II inaugurated the World Day for Consecrated Life on the Feast of the Presentation, honoring religious brothers, sisters, monks, and consecrated virgins.',
    context: 'Following the 1994 Synod on Consecrated Life and his apostolic exhortation Vita Consecrata, John Paul II chose Candlemas—when Mary and Joseph offered the infant Christ in the Temple—to thank God for men and women who offer their lives through poverty, chastity, and obedience.',
    relevance: 'In a culture driven by wealth, autonomy, and pleasure, consecrated men and women stand as living prophecies that God alone satisfies the deepest hunger of the human heart.',
    reel: 'Open with hundreds of glowing Candlemas tapers processing down St. Peter’s Basilica as bells ring for consecrated life.'
  },
  {
    m: 2, d: 3, y: 316, cat: 'Saints & Martyrs',
    title: 'Martyrdom of St. Blaise, Physician and Bishop of Sebaste',
    loc: 'Sebaste, Armenia',
    figs: ['St. Blaise'],
    summary: 'Bishop and healer St. Blaise was martyred under Emperor Licinius after miraculously saving a choking boy, inspiring the beloved annual Blessing of the Throats.',
    context: 'Trained as a physician before becoming Bishop of Sebaste, Blaise retreated to a mountain cave during persecution, where tradition says even wild animals sought his healing touch. Arrested and tortured with iron wool-combs, he refused to renounce Christ and prayed for all who would suffer ailments of the throat.',
    relevance: 'Every February 3, two crossed candles resting beneath millions of Catholic chins remind us that Christ cares for both our physical bodies and our eternal souls.',
    reel: 'Focus on two crossed ivory beeswax candles tied with crimson ribbon beside medieval frescoes of St. Blaise.'
  },
  {
    m: 2, d: 4, y: 2019, cat: 'Church & World',
    title: 'Signing of the Document on Human Fraternity in Abu Dhabi',
    loc: 'Abu Dhabi, United Arab Emirates',
    figs: ['Pope Francis', 'Grand Imam Ahmed el-Tayeb'],
    summary: 'During the first papal visit to the Arabian Peninsula, Pope Francis and Grand Imam Ahmed el-Tayeb signed a historic declaration condemning religious violence and defending human dignity.',
    context: 'Eight hundred years after St. Francis of Assisi crossed battle lines to meet Sultan al-Kamil in Egypt in 1219, Pope Francis visited the Gulf, celebrated Mass for over 135,000 migrant Catholics, and joined Al-Azhar’s Grand Imam to affirm freedom of conscience and the sanctity of life.',
    relevance: 'Amid global polarization and religious persecution, the Abu Dhabi declaration affirms that authentic religion never justifies hatred or terror, while advocating full citizenship rights for Christian minorities.',
    reel: 'Bridge St. Francis meeting Sultan al-Kamil in 1219 with the sunlit 2019 papal Mass in Abu Dhabi for migrant workers.'
  },
  {
    m: 2, d: 5, y: 1597, cat: 'Saints & Martyrs',
    title: 'Crucifixion of St. Paul Miki and the Twenty-Six Martyrs of Nagasaki',
    loc: 'Nagasaki, Japan',
    figs: ['St. Paul Miki, S.J.', 'St. Pedro Bautista'],
    summary: 'Twenty-six Catholics—including Japanese Jesuit Paul Miki and twelve-year-old altar server Louis Ibaraki—were crucified on Nishizaka Hill, forgiving their executioners from their crosses.',
    context: 'Ordered executed by Toyotomi Hideyoshi during a sudden crackdown on Christianity, the six European friars and twenty Japanese laypeople and catechists marched 600 miles in winter to Nagasaki. Suspended on crosses, Paul Miki preached Christ’s forgiveness until spears pierced their hearts, inaugurating centuries of heroic Japanese Hidden Christian fidelity.',
    relevance: 'The Nagasaki martyrs reveal that the Gospel is not foreign to any soil; their forgiving witness from the cross still challenges Christians to love even those who persecute them.',
    reel: 'Show snow falling on Nishizaka Hill in Nagasaki and the bronze relief of the 26 martyrs looking toward heaven.'
  },
  {
    m: 2, d: 6, y: 1922, cat: 'Popes & Magisterium',
    title: 'Election of Pope Pius XI, Architect of Social Doctrine and Christ the King',
    loc: 'Vatican City',
    figs: ['Pope Pius XI'],
    summary: 'Cardinal Achille Ratti was elected Pope Pius XI and gave his first blessing from the outer balcony of St. Peter’s, signaling a new era of engagement with the world.',
    context: 'A former Vatican librarian and fearless mountaineer, Pius XI confronted the rising twin totalitarianisms of Communism and Nazism with his piercing encyclicals Divini Redemptoris and Mit brennender Sorge. He also instituted the Feast of Christ the King, published Quadragesimo Anno on social justice, and ordained the first native Chinese and Japanese bishops.',
    relevance: 'Pius XI’s insistence that no state or ideology may usurp the sovereignty of Christ the King remains vital whenever political power encroaches on conscience and human rights.',
    reel: 'Show white smoke above the Sistine Chapel in 1922 and Pius XI stepping onto the outer St. Peter’s loggia for the first time since 1870.'
  },
  {
    m: 2, d: 7, y: 1878, cat: 'Popes & Magisterium',
    title: 'Death of Blessed Pope Pius IX, Longest-Reigning Elected Pope',
    loc: 'Vatican City',
    figs: ['Blessed Pope Pius IX'],
    summary: 'After nearly thirty-two years on the Chair of Peter, Blessed Pius IX died having defined the Immaculate Conception, convoked Vatican I, and renewed worldwide devotion to the papacy.',
    context: 'Navigating the turbulent unification of Italy and the loss of the Papal States, Pius IX paradoxically oversaw a dramatic strengthening of the papacy’s moral and spiritual unity. He defined the dogma of the Immaculate Conception in 1854, presided over the First Vatican Council’s definition of papal infallibility in 1870, and expanded Catholic dioceses across North America and Asia.',
    relevance: 'Pius IX proved that when the Church is stripped of temporal territory, its spiritual authority and universal communion can shine even more clearly across the earth.',
    reel: 'Contrast the solemn marble splendor of the First Vatican Council with the golden mosaic of the Immaculate Conception.'
  },
  {
    m: 2, d: 8, y: 1947, cat: 'Saints & Martyrs',
    title: 'Death of St. Josephine Bakhita, From Slavery to Radiant Forgiveness',
    loc: 'Schio, Italy',
    figs: ['St. Josephine Bakhita'],
    summary: 'Kidnapped in Darfur as a child and scarred by 114 brutal slave markings, Sudanese-born Canossian sister St. Josephine Bakhita died in Italy revered as the “Universal Sister.”',
    context: 'Sold five times in African slave markets before being brought to Venice, Bakhita discovered freedom in the Italian courts and encountered Jesus Christ with the Canossian Sisters. Asked what she would do if she met her captors, she replied she would kneel and kiss their hands, because through God’s providence her trials led her to know Christ.',
    relevance: 'On St. Josephine Bakhita’s feast every February 8, the Church marks the International Day of Prayer and Awareness Against Human Trafficking, summoning believers to fight modern slavery.',
    reel: 'Move from Darfur desert sands to the gentle cloister bell of Schio where Bakhita greeted every visitor with radiant warmth.'
  },
  {
    m: 2, d: 9, y: 1824, cat: 'Saints & Martyrs',
    title: 'Death of Blessed Anne Catherine Emmerich, Mystic of the Passion',
    loc: 'Dülmen, Germany',
    figs: ['Blessed Anne Catherine Emmerich'],
    summary: 'Bedridden Augustinian canoness and stigmatist Blessed Anne Catherine Emmerich died in Westphalia after offering years of suffering and vivid mystical meditations on Christ’s Passion.',
    context: 'Born to poor German farmers, Anne Catherine entered the cloister at Agnetenberg until Napoleonic secularization closed her convent. Confined to bed for her last eleven years, she bore the stigmata and dictated contemplations of Christ’s life to poet Clemens Brentano that moved millions—and even helped archaeologists locate the House of the Virgin Mary near Ephesus.',
    relevance: 'Her hidden life of redemptive suffering testifies that illness and physical limitation never render a person useless; offered in union with Christ’s cross, suffering can sustain the entire Church.',
    reel: 'Pair quiet candlelight in a nineteenth-century German sickroom with ancient stone paths leading to Mary’s House above Ephesus.'
  },
  {
    m: 2, d: 10, y: 543, cat: 'Saints & Martyrs',
    title: 'Death of St. Scholastica, Twin Sister of St. Benedict',
    loc: 'Monte Cassino, Italy',
    figs: ['St. Scholastica', 'St. Benedict of Nursia'],
    summary: 'St. Scholastica died three days after her famous final evening with St. Benedict, when her prayer summoned a sudden thunderstorm so they could keep speaking of heaven.',
    context: 'Recorded by Pope St. Gregory the Great in his Dialogues, Scholastica led a women’s monastic community near Monte Cassino and met her twin brother once a year. When Benedict insisted on returning to his monastery before nightfall, Scholastica bowed her head in tearful prayer, unleashing a fierce storm—proving, as Gregory wrote, that “she could do more because she loved more.”',
    relevance: 'Scholastica’s story reminds structured, rule-focused minds that love is always the supreme rule of Christian life, and that holy friendship is a foretaste of heaven.',
    reel: 'Animate sudden lightning illuminating two monastic lanterns on a wooden table as twin saints converse through the night.'
  },
  {
    m: 2, d: 11, y: 1858, cat: 'Marian & Miracles',
    title: 'First Apparition of Our Lady of Lourdes to St. Bernadette',
    loc: 'Lourdes, France',
    figs: ['St. Bernadette Soubirous', 'Our Lady of Lourdes'],
    summary: 'While gathering firewood by the Grotto of Massabielle, fourteen-year-old Bernadette Soubirous beheld a luminous Lady in white with a blue sash and golden roses on her feet.',
    context: 'Across eighteen apparitions between February and July 1858, the Lady invited sinners to penance, revealed a miraculous healing spring, and declared in local Occitan dialect, “I am the Immaculate Conception.” Thoroughly investigated by Bishop Laurence and approved in 1862, Lourdes became the world’s premier Marian pilgrimage shrine for the sick.',
    relevance: 'Every February 11, the Church celebrates the World Day of the Sick, reminding a world obsessed with youth and productivity that the suffering sit at the very center of Christ’s heart.',
    reel: 'Open with cold Pyrenean river mist parting before the glowing candlelit Grotto of Massabielle and Bernadette’s wooden rosary.'
  },
  {
    m: 2, d: 12, y: 1931, cat: 'Sacred Art & Culture',
    title: 'Pope Pius XI and Guglielmo Marconi Launch Vatican Radio',
    loc: 'Vatican City',
    figs: ['Pope Pius XI', 'Guglielmo Marconi'],
    summary: 'Designed by wireless pioneer Guglielmo Marconi, Vatican Radio broadcast its first papal message in Latin to the ends of the earth.',
    context: 'Speaking into a silver microphone in the Vatican Gardens, Pius XI addressed “all creation” with the words of Scripture: “Hear, O heavens, the things I speak; let the earth give ear.” Within a decade, Vatican Radio became a crucial wartime lifeline, broadcasting over a million messages locating prisoners of war and missing families.',
    relevance: 'Vatican Radio’s founding proves the Church’s instinct to harness every new communications medium—from printing presses and radio waves to today’s digital reels—to proclaim the Gospel worldwide.',
    reel: 'Pair vintage brass radio tubes and Marconi’s Vatican antenna with the modern global reach of Catholic podcasts and live broadcasts.'
  },
  {
    m: 2, d: 13, y: 1575, cat: 'Saints & Martyrs',
    title: 'St. Catherine de’ Ricci’s Ecstasies of the Passion Witnessed in Prato',
    loc: 'Prato, Tuscany, Italy',
    figs: ['St. Catherine de’ Ricci', 'St. Philip Neri'],
    summary: 'Dominican prioress St. Catherine de’ Ricci governed her Tuscan convent with extraordinary practical wisdom while mystically reliving Christ’s Passion every week for twelve years.',
    context: 'Entering the convent at thirteen, Catherine became a sought-after spiritual counselor to cardinals, princes, and three future popes, even corresponding mystically with St. Philip Neri in Rome. Her weekly ecstasies from Thursday noon to Friday afternoon drew bishops and skeptics alike to verify her humility and charity.',
    relevance: 'Catherine bridges deep contemplative mysticism with capable, clear-headed leadership—showing that intimate union with the crucified Christ sharpens rather than diminishes practical service.',
    reel: 'Contrast serene Tuscan cloister shadows with Renaissance correspondence linking Catherine de’ Ricci in Prato and Philip Neri in Rome.'
  },
  {
    m: 2, d: 14, y: 869, cat: 'Missions & Orders',
    title: 'Death of St. Cyril, Co-Apostle of the Slavs',
    loc: 'Rome, Italy',
    figs: ['St. Cyril', 'St. Methodius', 'Pope Adrian II'],
    summary: 'Scholar-monk St. Cyril died in Rome after inventing the Glagolitic alphabet and winning papal approval to celebrate the liturgy in the Slavic tongue.',
    context: 'Sent from Constantinople to Moravia with his brother Methodius in 863, Cyril crafted a written script for the Slavic peoples so they could read the Gospels and worship in their own language. Defending their mission in Rome against critics who insisted liturgy could only use Hebrew, Greek, or Latin, they won Pope Adrian II’s blessing; St. John Paul II named them Co-Patrons of Europe.',
    relevance: 'Sts. Cyril and Methodius model true inculturation: honoring local languages and cultures while uniting diverse peoples in full apostolic communion with Rome.',
    reel: 'Illuminate ancient Slavonic calligraphy flowing into the underground basilica of San Clemente in Rome where St. Cyril rests.'
  },
  {
    m: 2, d: 15, y: 1682, cat: 'Saints & Martyrs',
    title: 'Death of St. Claude La Colombière, Apostle of the Sacred Heart',
    loc: 'Paray-le-Monial, France',
    figs: ['St. Claude La Colombière, S.J.', 'St. Margaret Mary Alacoque'],
    summary: 'Jesuit spiritual director St. Claude La Colombière died at age forty-one after validating St. Margaret Mary Alacoque’s Sacred Heart revelations and spreading devotion across France and England.',
    context: 'When St. Margaret Mary was met with suspicion inside her own convent, Christ promised to send His “faithful servant and perfect friend.” Claude arrived in Paray-le-Monial in 1675, discerned the authenticity of her visions, and later endured harsh imprisonment in London during the Titus Oates anti-Catholic panic while preaching the merciful Heart of Jesus.',
    relevance: 'St. Claude illustrates the vital role of wise, courageous spiritual direction—standing beside misunderstood souls so that authentic gifts of the Spirit can bless the whole Church.',
    reel: 'Move from the quiet Visitation chapel in Paray-le-Monial to Claude’s famous “Act of Confidence” prayer written in luminous serif.'
  },
  {
    m: 2, d: 16, y: 1279, cat: 'Church & World',
    title: 'King Afonso III of Portugal Dies Reconciled with the Church',
    loc: 'Coimbra, Portugal',
    figs: ['King Afonso III', 'Pope Nicholas III'],
    summary: 'After years of bitter clashes over ecclesiastical rights, Portugal’s King Afonso III made a dramatic deathbed reconciliation with the Church, restoring peace to the realm.',
    context: 'Having completed the Reconquista of the Algarve, Afonso III fell into fierce jurisdictional conflict with Portugal’s bishops and incurred papal interdict. On his deathbed in February 1279, he publicly repented, swore full restitution of Church liberties, and received absolution before passing away.',
    relevance: 'History’s dramatic reconciliations remind us that God’s mercy remains open until our final breath—and that humility before truth heals wounds that pride prolongs.',
    reel: 'Show medieval Portuguese monastery stone cloisters at Alcobaça where kings chose humble burial beside praying monks.'
  },
  {
    m: 2, d: 17, y: 1310, cat: 'Missions & Orders',
    title: 'Death of St. Alexis Falconieri, Last Surviving Founder of the Servites',
    loc: 'Monte Senario, Italy',
    figs: ['St. Alexis Falconieri', 'Seven Holy Founders of the Servite Order'],
    summary: 'At age 110, St. Alexis Falconieri died as the last of the Seven Holy Founders of Florence who left lucrative merchant guilds to serve Our Lady of Sorrows.',
    context: 'On the Assumption in 1233, seven prominent Florentine wool merchants experienced a shared call to radical conversion amid violent civic factionalism. Retreating to Monte Senario, they founded the Order of Servants of Mary; out of profound humility, Alexis refused priestly ordination for over seventy years and joyfully begged alms as a lay brother.',
    relevance: 'The Seven Founders prove that genuine fraternity and detachment from wealth can turn bitter civic rivalry into a witness of peace and Marian compassion.',
    reel: 'Contrast bustling medieval Florence towers with seven silhouetted figures ascending pine-clad Monte Senario at twilight.'
  },
  {
    m: 2, d: 18, y: 1455, cat: 'Sacred Art & Culture',
    title: 'Death of Blessed Fra Angelico, Patron of Catholic Artists',
    loc: 'Rome, Italy',
    figs: ['Blessed Fra Angelico, O.P.'],
    summary: 'Dominican friar and Renaissance master painter Fra Angelico died in Rome, leaving luminous frescoes at San Marco that turned every monk’s cell into a window onto heaven.',
    context: 'Never lifting his brush without first offering a fervent prayer—and reportedly weeping whenever he painted the Crucifixion—Guido di Pietro fused the emerging Renaissance mastery of perspective and light with deep Dominican contemplation. Pope St. John Paul II beatified him in 1982 and named him universal patron of artists.',
    relevance: 'In an age flooded with cynical or disposable imagery, Fra Angelico shows that sacred beauty, born of prayer, still speaks straight to the human soul.',
    reel: 'Pan gently across the golden light and tender gesture of Fra Angelico’s Annunciation fresco at San Marco in Florence.'
  },
  {
    m: 2, d: 19, y: 1900, cat: 'Popes & Magisterium',
    title: 'Holy Year 1900 Jubilee Consecrates the New Century to Christ the Redeemer',
    loc: 'Rome, Italy',
    figs: ['Pope Leo XIII'],
    summary: 'Ninety-year-old Pope Leo XIII guided the 1900 Jubilee Year, rallying Catholics worldwide to consecrate the twentieth century to the Sacred Heart and Christ the Redeemer.',
    context: 'Despite being confined to the Vatican since 1870, Leo XIII welcomed hundreds of thousands of pilgrims arriving by newly built railways from every continent. He called upon Catholics to erect monuments to Christ the Redeemer on mountain peaks across Italy and to meet industrial modernity with social justice and Eucharistic devotion.',
    relevance: 'Leo XIII’s prophetic vision for entering a new century reminds us to meet technological and cultural upheavals not with panic, but with renewed consecration to Christ.',
    reel: 'Pair archival 1900 Holy Door engravings with sweeping views of mountaintop crosses overlooking European valleys.'
  },
  {
    m: 2, d: 20, y: 1920, cat: 'Marian & Miracles',
    title: 'Death of St. Jacinta Marto, Youngest Seer of Fátima',
    loc: 'Lisbon, Portugal',
    figs: ['St. Jacinta Marto', 'St. Francisco Marto', 'Sr. Lúcia dos Santos'],
    summary: 'Nine-year-old St. Jacinta Marto died alone in a Lisbon hospital just as Our Lady of Fátima had foretold, offering her agonizing pleurisy for the conversion of sinners and the Holy Father.',
    context: 'Struck by the 1918–1920 influenza pandemic alongside her brother Francisco, little Jacinta endured painful rib surgery without full anesthesia, whispering “Jesus, now You can convert many sinners, because this is really a big sacrifice.” Canonized by Pope Francis in 2017, she is the youngest non-martyr saint in Church history.',
    relevance: 'Jacinta’s astonishing compassion for souls and love for the Rosary dismantle the myth that holiness is reserved for adults or scholars; children can become spiritual giants.',
    reel: 'Show the sunlit olive groves of Aljustrel fading into a quiet white hospital room lit by a single vigil lamp.'
  },
  {
    m: 2, d: 21, y: 1072, cat: 'Saints & Martyrs',
    title: 'Death of St. Peter Damian, Fearless Reformer and Doctor of the Church',
    loc: 'Faenza, Italy',
    figs: ['St. Peter Damian', 'Pope St. Gregory VII'],
    summary: 'Camaldolese hermit turned Cardinal Bishop St. Peter Damian died after spearheading the eleventh-century Gregorian Reform against clerical corruption and simony.',
    context: 'Reluctantly summoned from his quiet mountain hermitage at Fonte Avellana, Peter Damian confronted corrupt clergy, simoniacal princes, and lax discipline with uncompromising honesty and pastoral charity. His fierce Book of Gomorrah and letters to seven popes helped restore moral integrity and celibate discipline across the medieval Church.',
    relevance: 'Whenever the Church faces internal scandal or moral compromise, St. Peter Damian stands as proof that true renewal begins with fearless self-examination, penance, and saints who love the Bride of Christ too much to stay silent.',
    reel: 'Contrast a stark Apennine stone hermitage with parchment reform decrees carried on horseback toward Rome.'
  },
  {
    m: 2, d: 22, y: 354, cat: 'Councils & Doctrine',
    title: 'Earliest Calendar Witness to the Feast of the Chair of St. Peter',
    loc: 'Rome, Italy',
    figs: ['St. Peter the Apostle', 'Pope St. Liberius'],
    summary: 'The Depositio Martyrum of 354 AD preserves the earliest Roman record of the Feast of the Chair of St. Peter on February 22, celebrating the Apostle’s teaching authority.',
    context: 'Long before Bernini encased the ancient wooden cathedra in bronze inside St. Peter’s Basilica, fourth-century Roman Christians gathered on February 22—transforming a pagan family memorial day (Parentalia) into a joyful commemoration of the Petrine office uniting the universal Church.',
    relevance: 'Celebrating the Chair of Peter reminds Catholics that the papacy is not a personality cult; it is Christ’s enduring gift of a visible rock keeping the Church anchored in apostolic truth.',
    reel: 'Illuminate Bernini’s golden alabaster dove window streaming light over the Cathedra Petri in St. Peter’s Basilica.'
  },
  {
    m: 2, d: 23, y: 155, cat: 'Saints & Martyrs',
    title: 'Martyrdom of St. Polycarp of Smyrna, Disciple of St. John',
    loc: 'Smyrna (modern Izmir, Turkey)',
    figs: ['St. Polycarp of Smyrna', 'St. John the Apostle'],
    summary: 'Eighty-six-year-old Bishop St. Polycarp refused to curse Christ in the Roman arena, declaring, “Eighty-six years I have served Him, and He has done me no wrong.”',
    context: 'Having been taught personally by St. John the Evangelist, Polycarp formed a living bridge between the Apostles and the second-century Church (including his student St. Irenaeus). The eyewitness Martyrdom of Polycarp—the oldest surviving martyrdom account outside Scripture—records the Eucharist-like prayer he offered before the flames.',
    relevance: 'Polycarp’s serene loyalty after eight decades of discipleship offers an unforgettable standard of lifelong perseverance in a world of short-lived commitments.',
    reel: 'Contrast a crackling ancient stadium torch with Polycarp’s luminous confession rendered in bold classical serif.'
  },
  {
    m: 2, d: 24, y: 1582, cat: 'Sacred Art & Culture',
    title: 'Pope Gregory XIII Signs Inter Gravissimas, Creating the Gregorian Calendar',
    loc: 'Villa Mondragone, Frascati, Italy',
    figs: ['Pope Gregory XIII', 'Fr. Christopher Clavius, S.J.', 'Aloysius Lilius'],
    summary: 'Pope Gregory XIII signed the papal bull Inter Gravissimas, launching the mathematically precise Gregorian Calendar now used as the civil standard worldwide.',
    context: 'Because the older Julian calendar drifted by eleven minutes each year, the vernal equinox had slipped ten days off schedule, threatening the proper calculation of Easter set by the Council of Nicaea. Drawing on physician Aloysius Lilius and Jesuit astronomer Christopher Clavius, Rome refined leap-year rules to accuracy within one day every 3,000 years.',
    relevance: 'Every time the modern world checks a calendar date, it unconsciously uses a masterpiece of Catholic astronomical science created to keep time aligned with the Resurrection of Christ.',
    reel: 'Overlay brass astrolabes and Jesuit astronomical charts onto a modern calendar spinning from October 4 directly to October 15, 1582.'
  },
  {
    m: 2, d: 25, y: 1858, cat: 'Marian & Miracles',
    title: 'Discovery of the Miraculous Spring at Lourdes',
    loc: 'Lourdes, France',
    figs: ['St. Bernadette Soubirous'],
    summary: 'During the ninth apparition at Massabielle, St. Bernadette dug with her bare hands in the mud at Our Lady’s instruction, uncovering a spring that has flowed ever since.',
    context: 'Bystanders mocked Bernadette as she scratched at dry earth and washed her face with muddy water, convinced she had lost her mind. Within hours, clear spring water gushed forth at over 100,000 liters a day; seventy cures have since been declared scientifically inexplicable and miraculous by rigorous medical boards.',
    relevance: 'The spring of Lourdes teaches that God’s greatest graces often arrive disguised in humble, seemingly foolish obedience to His word.',
    reel: 'Transition from muddy hands parting dark earth at a rock cleft to sparkling clear spring water filling stone basins at Lourdes.'
  },
  {
    m: 2, d: 26, y: 328, cat: 'Councils & Doctrine',
    title: 'Death of St. Alexander of Alexandria, Mentor of St. Athanasius',
    loc: 'Alexandria, Egypt',
    figs: ['St. Alexander of Alexandria', 'St. Athanasius'],
    summary: 'Patriarch St. Alexander of Alexandria died after first recognizing the peril of Arius’s heresy and guiding the Council of Nicaea to proclaim Christ “consubstantial with the Father.”',
    context: 'When his own gifted priest Arius began teaching that the Son of God was a created being rather than eternal God, Alexander refused to minimize the danger for the sake of surface peace. Bringing his young deacon Athanasius to Nicaea in 325, Alexander helped secure the Nicene Creed prayed every Sunday to this day.',
    relevance: 'Every Sunday when Catholics profess “consubstantial with the Father,” they inherit St. Alexander’s vigilance in guarding who Jesus Christ truly is.',
    reel: 'Move from the harbor light of ancient Alexandria to glowing golden lines of the Nicene Creed.'
  },
  {
    m: 2, d: 27, y: 1862, cat: 'Saints & Martyrs',
    title: 'Death of St. Gabriel of Our Lady of Sorrows, Patron of Youth',
    loc: 'Isola del Gran Sasso, Italy',
    figs: ['St. Gabriel Possenti, C.P.'],
    summary: 'Former fashionable Italian socialite Francesco Possenti died at age twenty-four as a radiant Passionist seminarian whose joy in little things captivated the modern Church.',
    context: 'Nicknamed “the dancer” in his youth in Spoleto, Francesco answered an unmistakable interior call from Our Lady during a Marian procession and entered the austere Passionist novitiate. Though tuberculosis claimed him before priestly ordination, his extraordinary love for the Crucified Christ and Our Lady of Sorrows made his Abruzzo shrine one of Italy’s most visited.',
    relevance: 'St. Gabriel shows young adults that you do not need to be naturally austere to become a saint—passion for life, redirected to Christ, becomes radiant holiness.',
    reel: 'Contrast a nineteenth-century Italian theater chandelier with the snow-dusted Gran Sasso peaks surrounding Gabriel’s shrine.'
  },
  {
    m: 2, d: 28, y: 2013, cat: 'Popes & Magisterium',
    title: 'Historic Resignation of Pope Benedict XVI Takes Effect',
    loc: 'Vatican City & Castel Gandolfo',
    figs: ['Pope Benedict XVI'],
    summary: 'At 8:00 p.m. Rome time, Pope Benedict XVI’s renunciation of the Petrine ministry took effect, becoming the first voluntary papal resignation in nearly six hundred years.',
    context: 'Citing diminishing physical strength needed to govern the global Church in a rapidly changing world, the eighty-five-year-old theologian-pope departed St. Peter’s Square by helicopter to Castel Gandolfo as the Swiss Guard closed the villa gates. He spent his final decade in hidden prayer as Pope Emeritus.',
    relevance: 'Benedict XVI’s humble act modeled Christian detachment from office and power—reminding leaders in Church and society alike that the Church belongs to Christ, not to any single individual.',
    reel: 'Show twilight over St. Peter’s Dome and the closing wooden doors of Castel Gandolfo as Roman bells toll eight o’clock.'
  },
  {
    m: 2, d: 29, y: 468, cat: 'Popes & Magisterium',
    title: 'Death of Pope St. Hilarius, Defender of Chalcedon and Liturgical Order',
    loc: 'Rome, Italy',
    figs: ['Pope St. Hilarius', 'Pope St. Leo the Great'],
    summary: 'On Leap Day 468 AD, Sardinian-born Pope St. Hilarius died after courageously escaping the “Robber Synod” of Ephesus and strengthening the Roman Church’s libraries and sanctuaries.',
    context: 'Serving previously as papal legate for St. Leo the Great, Hilarius risked his life opposing the Monophysite faction at Ephesus in 449 before succeeding Leo as pope in 461. During his pontificate he upheld the Council of Chalcedon, founded two public papal libraries at the Lateran, and built lasting chapels honoring St. John the Evangelist.',
    relevance: 'Even on Leap Day—occurring once every four years—the Church’s memory endures, honoring leaders who combined theological courage with building libraries and houses of prayer.',
    reel: 'Highlight the rare Leap Day date beside illuminated fifth-century Roman mosaics at the Lateran Baptistery.'
  },

  // ===================== MARCH (31 days) =====================
  {
    m: 3, d: 1, y: 589, cat: 'Saints & Martyrs',
    title: 'Death of St. David of Wales, Patron of the Welsh People',
    loc: 'Mynyw (St. Davids), Wales',
    figs: ['St. David of Wales'],
    summary: 'Abbot-bishop St. David died in Wales after founding twelve monasteries and leaving his famous final counsel: “Be joyful, keep the faith, and do the little things.”',
    context: 'Known as Dewi Sant and “the Water-Drinker” for his austere asceticism, David evangelized western Britain and defended Catholic orthodoxy against Pelagianism at the Synod of Brefi. His monastery at Menevia became a beacon of learning, hospitality, and missionary vigor throughout the Celtic world.',
    relevance: 'St. David’s parting words—“do the little things”—cut straight through modern overwhelm, reminding Christians that faithful small acts of love transform communities.',
    reel: 'Sweep over rugged Welsh coastal cliffs toward St. Davids Cathedral with David’s timeless closing counsel displayed cleanly.'
  },
  {
    m: 3, d: 2, y: 1939, cat: 'Popes & Magisterium',
    title: 'Election of Pope Pius XII on the Eve of World War II',
    loc: 'Vatican City',
    figs: ['Pope Pius XII'],
    summary: 'On his sixty-third birthday, Cardinal Eugenio Pacelli was elected Pope Pius XII in one of the shortest conclaves in modern history just months before World War II erupted.',
    context: 'A veteran diplomat who had served as nuncio in Germany and Vatican Secretary of State, Pius XII guided the Church through global war, quietly sheltering thousands of Jews in Roman convents and Vatican properties while pleading “Nothing is lost with peace; everything may be lost with war.” He later defined the Assumption of Mary in 1950.',
    relevance: 'Pius XII’s pontificate underscores the Church’s tireless diplomacy for peace, liturgical and biblical renewal (Divino Afflante Spiritu), and moral clarity amid totalitarian darkness.',
    reel: 'Contrast March 1939 crowds filling St. Peter’s Square with the dramatic wartime quiet of Vatican shelters saving threatened lives.'
  },
  {
    m: 3, d: 3, y: 1955, cat: 'Missions & Orders',
    title: 'Death of St. Katharine Drexel, Heiress Who Gave Her Fortune to the Marginalized',
    loc: 'Bensalem, Pennsylvania',
    figs: ['St. Katharine Drexel', 'Pope Leo XIII'],
    summary: 'Philadelphia heiress St. Katharine Drexel died at age ninety-six after spending her entire multi-million-dollar inheritance building over sixty schools and Xavier University for Native and African Americans.',
    context: 'When young Katharine begged Pope Leo XIII in 1887 to send missionaries to Native Americans, the pope looked at her and asked, “Why not become a missionary yourself?” Renouncing Gilded Age luxury, she founded the Sisters of the Blessed Sacrament, uniting daily Eucharistic adoration with bold advocacy for racial justice.',
    relevance: 'Katharine Drexel destroys the stereotype that contemplation withdraws from justice; her deep love for the Real Presence fueled one of America’s greatest legacies of racial solidarity and education.',
    reel: 'Contrast a Gilded Age ballroom chandelier with the brick classrooms of Xavier University of Louisiana founded by Mother Drexel.'
  },
  {
    m: 3, d: 4, y: 1484, cat: 'Saints & Martyrs',
    title: 'Death of St. Casimir, Young Prince of Poland and Lithuania',
    loc: 'Grodno, Grand Duchy of Lithuania',
    figs: ['St. Casimir'],
    summary: 'Twenty-five-year-old Crown Prince St. Casimir died of tuberculosis after governing Poland with remarkable justice, defending the poor, and choosing purity over political ambition.',
    context: 'Son of King Casimir IV, young Casimir spent nights praying on the cold stone outside locked church doors and refused a politically arranged marriage to preserve his vow of chastity. Remembered for his devotion to the Marian hymn Omni die dic Mariae, he became patron saint of Poland, Lithuania, and Catholic youth.',
    relevance: 'Casimir proves that power and privilege need not corrupt the heart; genuine nobility measures itself by care for the vulnerable and fidelity to prayer.',
    reel: 'Show snow falling outside a medieval Gothic church door in Vilnius beside the Polish-Lithuanian royal emblem and white lily.'
  },
  {
    m: 3, d: 5, y: 1872, cat: 'Missions & Orders',
    title: 'St. John Bosco Establishes the Salesian Sisters’ Foundation Year',
    loc: 'Mornese, Italy',
    figs: ['St. John Bosco', 'St. Mary Mazzarello'],
    summary: 'Working alongside seamstress St. Mary Mazzarello, Don Bosco laid the canonical foundations in early 1872 for the Daughters of Mary Help of Christians to educate poor girls worldwide.',
    context: 'After a decade of rescuing boys in Turin, Don Bosco recognized an urgent parallel need for young women exploited in nineteenth-century factories. Partnering with Mary Mazzarello’s grassroots parish group in Mornese, he created what became the largest Catholic women’s religious congregation dedicated to youth education.',
    relevance: 'The collaboration between Don Bosco and Mary Mazzarello highlights the power of men and women partnering in the Church to uplift marginalized youth across every continent.',
    reel: 'Show rural Piedmontese vineyards around Mornese transforming into vibrant classrooms staffed by Salesian Sisters worldwide.'
  },
  {
    m: 3, d: 6, y: 1447, cat: 'Sacred Art & Culture',
    title: 'Election of Pope Nicholas V, Founder of the Vatican Apostolic Library',
    loc: 'Rome, Italy',
    figs: ['Pope Nicholas V'],
    summary: 'Scholar-pope Nicholas V was elected Bishop of Rome, launching the Vatican Apostolic Library and transforming Rome into a radiant capital of Christian humanism.',
    context: 'As Constantinople faced its final siege in 1453, Nicholas V dispatched agents across Europe and the East to rescue priceless Greek and Latin manuscripts, expanding the papal collection from 350 volumes to over 1,200 foundational codices. He also commissioned Fra Angelico’s Niccoline Chapel and began planning the reconstruction of St. Peter’s Basilica.',
    relevance: 'The Vatican Library’s priceless manuscripts—now being digitized for global scholars—testify to the Catholic Church’s centuries-old commitment to preserving human knowledge and beauty.',
    reel: 'Glide down the frescoed halls of the Vatican Apostolic Library, highlighting ancient codices rescued from oblivion.'
  },
  {
    m: 3, d: 7, y: 203, cat: 'Saints & Martyrs',
    title: 'Martyrdom of Sts. Perpetua and Felicity in Carthage',
    loc: 'Carthage (modern Tunisia)',
    figs: ['St. Perpetua', 'St. Felicity'],
    summary: 'Young noblewoman Perpetua and her enslaved companion Felicity walked hand in hand into the Roman amphitheater, giving their lives for Christ as sisters in grace.',
    context: 'Arrested as catechumens under Emperor Septimius Severus, nursing mother Perpetua kept a gripping prison diary—the earliest surviving Christian text written by a woman—while Felicity gave birth in prison just days before execution. In the arena, social class vanished as mistress and slave exchanged the kiss of peace before martyrdom.',
    relevance: 'Perpetua and Felicity shatter every barrier of class, race, and fear, reminding modern Christians that Baptism creates a family stronger than any worldly hierarchy.',
    reel: 'Contrast rough Roman amphitheater stone with Perpetua’s prison diary lines and two hands clasped in courage.'
  },
  {
    m: 3, d: 8, y: 1550, cat: 'Missions & Orders',
    title: 'Death of St. John of God, Patron of Hospitals and Mental Health Care',
    loc: 'Granada, Spain',
    figs: ['St. John of God', 'St. John of Ávila'],
    summary: 'Former soldier and bookseller St. John of God died kneeling at the altar in Granada after revolutionizing hospital care for the physically and mentally ill.',
    context: 'Converted by a sermon of St. John of Ávila in 1537, Portuguese-born John experienced a severe breakdown and suffered cruel confinement in Granada’s asylum—an ordeal that awoke his compassion for the mentally afflicted. Opening his own house of mercy, he separated patients by illness, provided clean beds, and founded the Brothers Hospitallers.',
    relevance: 'As society confronts a global mental health crisis today, St. John of God stands as a pioneer who insisted that those suffering psychological distress deserve tenderness, dignity, and skilled care.',
    reel: 'Show lantern-lit cobblestone alleys of Granada where John carried the destitute on his shoulders into warm, clean hospital wards.'
  },
  {
    m: 3, d: 9, y: 1440, cat: 'Saints & Martyrs',
    title: 'Death of St. Frances of Rome, Wife, Mother, and Mystic',
    loc: 'Rome, Italy',
    figs: ['St. Frances of Rome'],
    summary: 'Roman noblewoman St. Frances died after forty years of faithful marriage, heroic plague nursing, and founding the Oblates of Tor de’ Specchi for laywomen.',
    context: 'Longing for religious life as a girl, Frances obediently embraced marriage to Lorenzo Ponziani and turned her household into a clinic and soup kitchen during famine, war, and plague in Rome. Famously saying “a married woman must leave God at the altar to find Him in her domestic affairs,” she was also graced with the constant visible presence of her guardian angel.',
    relevance: 'St. Frances of Rome affirms that marriage, parenting, and civic charity are never second-class paths to holiness, but luminous schools of contemplative love.',
    reel: 'Pan across medieval Trastevere rooftops and a candlelit Roman courtyard table laid for the hungry poor.'
  },
  {
    m: 3, d: 10, y: 320, cat: 'Saints & Martyrs',
    title: 'Martyrdom of the Forty Martyrs of Sebaste on the Frozen Lake',
    loc: 'Sebaste, Armenia',
    figs: ['The Forty Martyrs of Sebaste'],
    summary: 'Forty Roman soldiers of the Thundering Legion stood naked overnight on a frozen pond rather than renounce Christ, praying “Forty wrestlers for Thee, O Christ.”',
    context: 'Ordered by Emperor Licinius to sacrifice to pagan idols, forty elite Christian legionaries refused and were driven onto an icy lake beside warm baths set as a temptation. When one soldier broke and ran to the bath, a pagan guard witnessed heavenly crowns descending, confessed Christ on the spot, and took the fortieth place.',
    relevance: 'The Forty Martyrs dramatize the power of Christian brotherhood and steadfastness: courage under pressure can convert even those watching from the sidelines.',
    reel: 'Depict frost mist drifting across a dark frozen Armenian lake beneath forty faint golden stars lighting the winter sky.'
  },
  {
    m: 3, d: 11, y: 859, cat: 'Saints & Martyrs',
    title: 'Martyrdom of St. Eulogius of Córdoba, Chronicler of the Mozarabic Martyrs',
    loc: 'Córdoba, Spain',
    figs: ['St. Eulogius of Córdoba'],
    summary: 'Priest and scholar St. Eulogius was beheaded in Umayyad Córdoba after sheltering converts, encouraging imprisoned Christians, and documenting the faithfulness of the Spanish martyrs.',
    context: 'In ninth-century Islamic Spain, Christian believers faced heavy legal pressures and severe penalties for public witness or conversion. Eulogius—elected Archbishop of Toledo shortly before his death—strengthened persecuted communities through letters and treatises until he himself was arrested for sheltering a young convert, St. Leocritia.',
    relevance: 'Eulogius honors Christians living today as faithful minorities under pressure, showing how scholarship, solidarity, and calm courage sustain communities across generations.',
    reel: 'Contrast Moorish horseshoe arches of medieval Córdoba with parchment manuscripts preserved by Eulogius in prison.'
  },
  {
    m: 3, d: 12, y: 604, cat: 'Popes & Magisterium',
    title: 'Death of Pope St. Gregory the Great, Servant of the Servants of God',
    loc: 'Rome, Italy',
    figs: ['Pope St. Gregory the Great', 'St. Augustine of Canterbury'],
    summary: 'One of the four great Latin Doctors of the Church, Pope St. Gregory the Great died after feeding famine-stricken Rome, codifying liturgical chant, and sending missionaries to England.',
    context: 'A former Roman prefect turned Benedictine monk, Gregory inherited a plague-ravaged, Lombard-besieged Rome in 590 and reorganized papal estates to feed tens of thousands of refugees. Styling himself “Servant of the Servants of God,” he dispatched St. Augustine to evangelize Anglo-Saxon England and authored the Pastoral Rule that guided medieval bishops for centuries.',
    relevance: 'Gregory’s title “Servant of the Servants of God”—still used by popes today—redefines leadership as humble, resourceful care for both the spiritual and material needs of the flock.',
    reel: 'Overlay Gregorian square chant notation onto ancient Roman aqueducts and the white cliffs of Kent reached by his missionaries.'
  },
  {
    m: 3, d: 13, y: 2013, cat: 'Popes & Magisterium',
    title: 'Election of Pope Francis, First Pope from the Americas',
    loc: 'Vatican City',
    figs: ['Pope Francis'],
    summary: 'Cardinal Jorge Mario Bergoglio of Buenos Aires emerged on the loggia of St. Peter’s as Pope Francis—the first Jesuit pope, first from the Americas, and first to take the name of St. Francis of Assisi.',
    context: 'On a rainy March evening, white smoke rose on the fifth ballot of the 2013 conclave. Before imparting his Urbi et Orbi blessing, the new Bishop of Rome bowed his head in silence and asked the crowd in St. Peter’s Square to pray for him—setting the pastoral tone for a twelve-year pontificate focused on mercy, the poor, and missionary outreach.',
    relevance: 'Pope Francis’s election signaled the unmistakable shift of Catholicism’s center of gravity toward the Global South, reminding the Church of its truly universal embrace.',
    reel: 'Capture rain glistening under floodlights in St. Peter’s Square as Pope Francis bows his head in silence before the crowd.'
  },
  {
    m: 3, d: 14, y: 1937, cat: 'Popes & Magisterium',
    title: 'Pope Pius XI Signs Mit brennender Sorge Against Nazi Ideology',
    loc: 'Vatican City',
    figs: ['Pope Pius XI', 'Cardinal Eugenio Pacelli'],
    summary: 'Pope Pius XI signed the German-language encyclical Mit brennender Sorge (“With Burning Concern”), smuggled into Germany and read from Catholic pulpits condemning Nazi racism and neo-paganism.',
    context: 'Drafted in strict secrecy with Cardinal Pacelli and German bishops and printed overnight across clandestine presses, the encyclical dismantled the Nazi idolization of race, blood, and state as fundamentally incompatible with the Gospel. The Gestapo furiously raided presses and arrested clergy in retaliation the next week.',
    relevance: 'Mit brennender Sorge stands as a towering witness that the Catholic faith rejects every form of racial supremacy and state totalitarianism, upholding the equal dignity of every person.',
    reel: 'Show clandestine nocturnal printing presses in 1937 Germany rushing copies of Mit brennender Sorge to Palm Sunday pulpits.'
  },
  {
    m: 3, d: 15, y: 1660, cat: 'Missions & Orders',
    title: 'Death of St. Louise de Marillac, Co-Founder of the Daughters of Charity',
    loc: 'Paris, France',
    figs: ['St. Louise de Marillac', 'St. Vincent de Paul'],
    summary: 'Widow and visionary organizer St. Louise de Marillac died in Paris after co-founding the Daughters of Charity—the first active, uncloistered congregation of women serving the poor in the streets.',
    context: 'Partnering with St. Vincent de Paul, Louise trained peasant and noble women alike to enter Paris’s slums, galleys, orphanages, and hospitals, insisting their convent was “the houses of the sick” and their cloister “obedience.” By her death, more than forty houses of the Daughters of Charity served across France and Poland.',
    relevance: 'St. Louise pioneered modern professional social work rooted in Christ’s tenderness—reminding charities today that efficiency without personal affection misses the soul of Christian service.',
    reel: 'Follow a lantern through seventeenth-century Parisian stone streets where Daughters of Charity bring bread and medicine to abandoned children.'
  },
  {
    m: 3, d: 16, y: 1649, cat: 'Saints & Martyrs',
    title: 'Martyrdom of St. Jean de Brébeuf, Apostle of the Hurons',
    loc: 'Ste.-Marie among the Hurons, Ontario, Canada',
    figs: ['St. Jean de Brébeuf, S.J.', 'St. Gabriel Lalemant, S.J.'],
    summary: 'Jesuit missionary St. Jean de Brébeuf endured horrific torture in Huronia without flinching, praying for his captors and encouraging Huron Christians to look toward heaven.',
    context: 'Spending nearly two decades mastering the Huron-Wendat language, composing the beloved Huron Carol, and compiling dictionaries, Brébeuf refused to flee when Iroquois raiders attacked St. Louis village. His extraordinary fortitude amazed even his captors, and he became a patron saint of Canada.',
    relevance: 'Brébeuf’s willingness to learn another people’s language, eat their food, and share their fate exemplifies incarnational mission—entering others’ lives with total self-giving love.',
    reel: 'Show northern pine forests under winter snow beside handwritten seventeenth-century Huron-Wendat hymns and Brébeuf’s vow of steadfastness.'
  },
  {
    m: 3, d: 17, y: 461, cat: 'Missions & Orders',
    title: 'Death of St. Patrick, Missionary Apostle of Ireland',
    loc: 'Saul, Downpatrick, Ireland',
    figs: ['St. Patrick'],
    summary: 'Former teenage slave who returned to evangelize his captors, St. Patrick died in Ireland after planting a vibrant Celtic Christianity that later preserved Western learning.',
    context: 'Kidnapped from Roman Britain at sixteen and forced to tend sheep in Ireland, Patrick discovered deep prayer in captivity, escaped home, and then heard the “Voice of the Irish” begging him to return. Over thirty years he baptized thousands, confronted slave-traders in his Letter to Coroticus, and birthed monasteries that later re-evangelized Europe.',
    relevance: 'Behind modern parades lies a radical Christian truth: Patrick forgave the very people who enslaved him and brought them the freedom of Christ.',
    reel: 'Contrast windswept green Irish hillsides and early stone crosses with Patrick’s own fiery words from his Confessio.'
  },
  {
    m: 3, d: 18, y: 386, cat: 'Councils & Doctrine',
    title: 'Death of St. Cyril of Jerusalem, Master of Catechesis',
    loc: 'Jerusalem',
    figs: ['St. Cyril of Jerusalem'],
    summary: 'Bishop St. Cyril of Jerusalem died after enduring three exiles for orthodoxy and leaving his famous Catechetical Lectures explaining Baptism and the Real Presence.',
    context: 'Preaching inside Constantine’s Basilica of the Holy Sepulchre during Lent and Easter Week, Cyril prepared adult catechumens for Christian initiation. His Mystagogical Catecheses offer one of antiquity’s clearest witnesses to Eucharistic realism: “Do not regard the bread and wine as bare elements, for they are the Body and Blood of Christ.”',
    relevance: 'As thousands of adults enter the Catholic Church every Easter Vigil through OCIA, St. Cyril’s fourth-century lectures remain the gold standard for awakening awe at the sacraments.',
    reel: 'Illuminate the ancient rotunda of the Holy Sepulchre with Cyril’s fourth-century words on the Real Presence of Christ.'
  },
  {
    m: 3, d: 19, y: 1870, cat: 'Popes & Magisterium',
    title: 'Decree Preparations Culminate in Naming St. Joseph Patron of the Universal Church',
    loc: 'Rome, Italy',
    figs: ['Blessed Pope Pius IX', 'St. Joseph'],
    summary: 'Amid the crisis of 1870, petitions from hundreds of Vatican I bishops converged on St. Joseph’s feast day to proclaim the quiet carpenter Patron of the Universal Church.',
    context: 'As revolutionary armies threatened Rome and secularism shook Europe’s institutions, bishops gathered at Vatican I petitioned Pius IX to entrust the whole Church to the protector of the Holy Family—a decree formally issued months later in Quemadmodum Deus. St. Joseph’s silent fidelity became the anchor of Catholic family life.',
    relevance: 'In a culture experiencing a crisis of fatherhood and loud self-promotion, St. Joseph—who speaks not a single recorded word in Scripture yet acts with decisive courage—offers the antidote.',
    reel: 'Focus on weathered carpenter’s wood shavings illuminated by warm workshop light and white lilies for St. Joseph.'
  },
  {
    m: 3, d: 20, y: 687, cat: 'Saints & Martyrs',
    title: 'Death of St. Cuthbert of Lindisfarne, Shepherd of Northumbria',
    loc: 'Inner Farne Island, England',
    figs: ['St. Cuthbert', 'St. Bede the Venerable'],
    summary: 'Beloved monk, bishop, and hermit St. Cuthbert died on remote Inner Farne Island, leaving a legacy of pastoral warmth and inspiring the magnificent Lindisfarne Gospels.',
    context: 'A shepherd boy drawn to monasticism after a vision of angels carrying St. Aidan’s soul to heaven, Cuthbert walked muddy Northumbrian moors preaching to forgotten villages and gently reconciling Celtic and Roman liturgical customs after the Synod of Whitby. His incorrupt body later drew pilgrims across England to Durham Cathedral.',
    relevance: 'Cuthbert shows that deep love for solitude and creation never alienates a saint from people; he came down from his sea-girt island whenever souls needed a shepherd.',
    reel: 'Sweep across sea mist off Lindisfarne’s tidal causeway to the intricate Celtic knotwork of the Lindisfarne Gospels.'
  },
  {
    m: 3, d: 21, y: 547, cat: 'Missions & Orders',
    title: 'Death of St. Benedict of Nursia, Father of Western Monasticism',
    loc: 'Monte Cassino, Italy',
    figs: ['St. Benedict of Nursia'],
    summary: 'Standing upright at the altar supported by his monks immediately after receiving the Eucharist, St. Benedict died leaving his Rule that rebuilt European civilization.',
    context: 'As the Western Roman Empire collapsed into tribal warfare and chaos, Benedict’s concise Rule balanced prayer and work (Ora et Labora), stability, hospitality, and moderation. Over the next millennium, Benedictine abbeys preserved ancient literature, pioneered agriculture, educated kings and peasants, and anchored Europe’s spiritual identity.',
    relevance: 'Whenever society feels fragmented and anxious, the “Benedictine rhythm”—ordered prayer, meaningful work, daily reading, and welcoming guests as Christ—offers a timeless blueprint for sanity and holiness.',
    reel: 'Show Monte Cassino’s hilltop abbey illuminated at sunrise above the carved motto “Ora et Labora.”'
  },
  {
    m: 3, d: 22, y: 1622, cat: 'Saints & Martyrs',
    title: 'Canonization Cycle Ushers in the Golden Age of Baroque Saints',
    loc: 'Rome, Italy',
    figs: ['Pope Gregory XV', 'St. Teresa of Ávila', 'St. Ignatius of Loyola'],
    summary: 'In March 1622, Rome celebrated the extraordinary joint canonization of St. Ignatius of Loyola, St. Francis Xavier, St. Teresa of Ávila, St. Philip Neri, and St. Isidore the Farmer.',
    context: 'Officially proclaimed on March 12 and celebrated throughout mid-March in Rome and Spain, that single ceremony—dubbed by Romans the day “four Spaniards and one Saint” (Philip Neri) were canonized—crowned the Catholic Counter-Reformation with mystics, missionaries, joyful reformers, and a married lay farmer.',
    relevance: 'Placing a humble married plowman (St. Isidore) alongside towering founders like Ignatius and Teresa proclaims that sanctity belongs equally to every state of life.',
    reel: 'Reveal Baroque portraits of all five saints together—founder, missionary, mystic, humorist, and humble farmer.'
  },
  {
    m: 3, d: 23, y: 1606, cat: 'Missions & Orders',
    title: 'Death of St. Turibius of Mogrovejo, Defender of Indigenous Peoples in Peru',
    loc: 'Saña, Peru',
    figs: ['St. Turibius of Mogrovejo', 'St. Rose of Lima', 'St. Martin de Porres'],
    summary: 'Archbishop of Lima St. Turibius died on a mountain pastoral visitation after walking thousands of miles across the Andes, publishing the first books in Quechua and Aymara, and confirming St. Rose of Lima.',
    context: 'A lay professor of law appointed Archbishop of Lima at age forty-two, Turibius spent seventeen of his twenty-five years on the road visiting every remote Andean parish. He founded the first seminary in the Americas, denounced colonial exploitation of indigenous workers, and insisted clergy learn native languages.',
    relevance: 'Turibius is the patron of Latin American bishops and a vivid counter-witness to historical stereotypes, proving the Church’s greatest missionaries fiercely defended indigenous dignity and culture.',
    reel: 'Trace an arduous Andean mountain trail linking Lima Cathedral with the first Quechua-Spanish catechism printed in 1584.'
  },
  {
    m: 3, d: 24, y: 1980, cat: 'Saints & Martyrs',
    title: 'Martyrdom of St. Óscar Romero at the Altar in San Salvador',
    loc: 'San Salvador, El Salvador',
    figs: ['St. Óscar Romero'],
    summary: 'Archbishop St. Óscar Romero was assassinated by a sniper’s bullet during the offertory of Mass one day after pleading with soldiers in the name of God to stop the repression.',
    context: 'Initially viewed as a cautious conservative when appointed Archbishop of San Salvador in 1977, Romero was transformed after the murder of his friend Blessed Rutilio Grande, S.J. Every Sunday his radio homilies became “the voice of the voiceless,” defending the poor while rejecting both state terror and Marxist violence.',
    relevance: 'Canonized in 2018, St. Óscar Romero reminds Christians that fidelity to the Eucharist inevitably demands courageous solidarity with the oppressed and defense of every human life.',
    reel: 'Focus on a single chalice on a simple hospital chapel altar as Romero’s calm voice calls for justice and peace.'
  },
  {
    m: 3, d: 25, y: 1995, cat: 'Popes & Magisterium',
    title: 'Pope St. John Paul II Promulgates Evangelium Vitae (The Gospel of Life)',
    loc: 'Vatican City',
    figs: ['Pope St. John Paul II'],
    summary: 'On the Solemnity of the Annunciation, Pope St. John Paul II issued Evangelium Vitae, the Church’s landmark encyclical defending the inviolable dignity of every human life from conception to natural death.',
    context: 'Writing after consulting every Catholic bishop on earth, John Paul II diagnosed the clash between a “culture of life” and a “culture of death” manifesting in abortion, euthanasia, and disregard for the weak. Placing its promulgation on March 25 anchored human dignity in the moment the Eternal Word became an unborn child in Mary’s womb.',
    relevance: 'Three decades later, Evangelium Vitae remains the philosophical and pastoral cornerstone of the pro-life movement, pairing moral clarity with boundless mercy for mothers and families in crisis.',
    reel: 'Connect a luminous Annunciation painting with the encyclical’s call to build a civilization of love and life.'
  },
  {
    m: 3, d: 26, y: 1967, cat: 'Popes & Magisterium',
    title: 'Pope St. Paul VI Issues Populorum Progressio on Global Solidarity',
    loc: 'Vatican City',
    figs: ['Pope St. Paul VI'],
    summary: 'On Easter Sunday 1967, Pope St. Paul VI published Populorum Progressio, declaring that “development is the new name for peace” and calling wealthy nations to authentic global solidarity.',
    context: 'Having become the first pope to travel to India, Africa, and the United Nations, Paul VI confronted the widening chasm between industrialized nations and newly decolonized peoples. He argued that true human development is never merely economic GDP, but integral growth—material, moral, cultural, and spiritual—of “each person and the whole person.”',
    relevance: 'In an era of global supply chains, debt crises, and widening inequality, Paul VI’s vision of integral human development offers a humane alternative to both unchecked greed and materialist ideologies.',
    reel: 'Contrast soaring modern financial skylines with hands harvesting grain across developing nations, united by integral solidarity.'
  },
  {
    m: 3, d: 27, y: 2020, cat: 'Popes & Magisterium',
    title: 'Pope Francis’s Extraordinary Urbi et Orbi Blessing in an Empty St. Peter’s Square',
    loc: 'Vatican City',
    figs: ['Pope Francis'],
    summary: 'During the height of global pandemic lockdowns, Pope Francis stood alone in a rain-drenched St. Peter’s Square and blessed the world with the Blessed Sacrament before the miraculous San Marcello Crucifix.',
    context: 'As sirens echoed across locked-down cities worldwide, tens of millions watched from their homes while the pope meditated on Jesus calming the storm in Mark 4: “We realized we are in the same boat, all of us fragile and disoriented.” Raising the golden monstrance into the Roman dusk became one of the defining spiritual images of the twenty-first century.',
    relevance: 'That unforgettable evening reminds believers in every future crisis that Christ never abandons the barque of humanity—and that adoration anchors hope when fear threatens to overwhelm us.',
    reel: 'Evoke rain-slicked cobblestones under golden lamplight as a lone monstrance is lifted in blessing over a silent square.'
  },
  {
    m: 3, d: 28, y: 1515, cat: 'Saints & Martyrs',
    title: 'Birth of St. Teresa of Ávila, Reformer of Carmel and First Woman Doctor',
    loc: 'Ávila, Spain',
    figs: ['St. Teresa of Ávila', 'St. John of the Cross'],
    summary: 'Born in walled Ávila, St. Teresa of Jesus transformed Catholic mysticism, founded seventeen Discalced Carmelite convents, and became the first woman named Doctor of the Church.',
    context: 'After twenty years of lukewarm convent life, Teresa underwent a profound conversion before a statue of the wounded Christ and pioneered a return to radical prayer and poverty. Her classics—The Interior Castle and The Way of Perfection—map the soul’s intimate friendship with God with earthy Castilian humor and psychological brilliance.',
    relevance: 'Teresa’s famous definition of prayer—“nothing else than an intimate sharing between friends”—invites busy modern believers to move past mechanical formulas into living friendship with Jesus.',
    reel: 'Show the golden medieval walls of Ávila opening onto a luminous crystal diagram of Teresa’s seven mansions of the Interior Castle.'
  },
  {
    m: 3, d: 29, y: 1945, cat: 'Saints & Martyrs',
    title: 'Martyrdom of Blessed Rolando Rivi, Fourteen-Year-Old Italian Seminarian',
    loc: 'Piane di Monchio, Italy',
    figs: ['Blessed Rolando Rivi'],
    summary: 'Fourteen-year-old seminarian Blessed Rolando Rivi was kidnapped and executed by anti-clerical partisans after refusing to remove his cassock, declaring simply, “I belong to Jesus.”',
    context: 'When World War II forced his minor seminary in Emilia-Romagna to close, young Rolando continued wearing his black cassock proudly in his village, catechizing children and serving Mass despite mounting threats. Abducted and beaten for three days, he asked only to kneel and pray for his parents before being shot.',
    relevance: 'Rolando Rivi challenges modern teenagers and seminarians alike not to hide their Catholic identity out of fear, witnessing that joyful fidelity to Christ is worth everything.',
    reel: 'Show sunlit Apennine hills and a boy’s folded black cassock beside Rolando’s words: “I belong to Jesus.”'
  },
  {
    m: 3, d: 30, y: 1621, cat: 'Missions & Orders',
    title: 'Foundation Milestones of St. John Climacus’s Ladder of Divine Ascent Tradition',
    loc: 'Mount Sinai, Egypt',
    figs: ['St. John Climacus'],
    summary: 'Commemorated on March 30, seventh-century Abbot St. John Climacus of Mount Sinai composed The Ladder of Divine Ascent—thirty spiritual rungs guiding souls from renunciation to divine love.',
    context: 'Living forty years as a hermit before becoming abbot of St. Catherine’s Monastery at the foot of Mount Sinai, John distilled centuries of Desert Father wisdom into thirty vivid chapters read every Lent across Eastern and Western monasteries. His psychological insight into pride, anger, acedia, and humility astounds even modern readers.',
    relevance: 'Climacus’s thirty rungs remind us that holiness is rarely an overnight leap; it is a steady, patient ascent taken one concrete step of grace at a time.',
    reel: 'Depict granite peaks of Mount Sinai rising above an illuminated icon of monks ascending a golden thirty-step ladder.'
  },
  {
    m: 3, d: 31, y: 1521, cat: 'Missions & Orders',
    title: 'First Recorded Catholic Mass Celebrated in the Philippines at Limasawa',
    loc: 'Limasawa Island, Southern Leyte, Philippines',
    figs: ['Fr. Pedro de Valderrama', 'Rajah Kolambu', 'Ferdinand Magellan'],
    summary: 'On Easter Sunday 1521, Fr. Pedro de Valderrama celebrated the first documented Holy Mass in the Philippine archipelago, planting the seed of Asia’s largest Catholic nation.',
    context: 'Attended by local Visayan leaders Rajah Kolambu and Rajah Siagu alongside Magellan’s expedition, the Easter liturgy on Limasawa’s shore preceded the historic baptism of Cebu’s Rajah Humabon and Queen Juana two weeks later. Over five centuries, Filipino faith blossomed into one of the most vibrant, missionary Catholic cultures on earth.',
    relevance: 'Today Filipino Catholics sustain parishes, hospitals, and families across every continent—fulfilling St. John Paul II’s call for the Philippines to be a beacon of Gospel joy for Asia and the world.',
    reel: 'Open on turquoise Visayan waves breaking on a palm-lined beach where a wooden cross rises beneath an Easter morning sky.'
  }
];

export const Q1_HISTORY_ENTRIES: CatholicHistoryEntry[] = hydrateEntries(Q1_RAW);
