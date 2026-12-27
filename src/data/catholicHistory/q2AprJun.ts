import { hydrateEntries, type CatholicHistoryEntry, type RawHistoryTuple } from './types';

const Q2_RAW: RawHistoryTuple[] = [
  // ===================== APRIL (30 days) =====================
  {
    m: 4, d: 1, y: 1578, cat: 'Church & World',
    title: 'Christian Medical Pioneers Advance Anatomy Under Papal Patronage',
    loc: 'Padua & Rome, Italy',
    figs: ['Andrea Cesalpino', 'Pope Gregory XIII'],
    summary: 'At the Catholic universities of Padua, Bologna, and Rome’s Sapienza, papal physicians pioneered modern physiology and anatomical research long before the Enlightenment.',
    context: 'Far from suppressing scientific inquiry, Renaissance popes funded botanical gardens, medical chairs, and teaching hospitals across Italy—employing pioneers like papal physician Andrea Cesalpino, who described blood circulation decades before William Harvey. Catholic doctors viewed studying the human body as contemplating God’s handiwork.',
    relevance: 'Recovering the true history of Catholic medical patronage dismantles the tired myth of a “war between faith and science,” inspiring Catholic physicians and researchers today.',
    reel: 'Contrast Renaissance anatomical parchment drawings from Bologna and Padua with modern Catholic bioethics research.'
  },
  {
    m: 4, d: 2, y: 2005, cat: 'Popes & Magisterium',
    title: 'Death of Pope St. John Paul II on the Vigil of Divine Mercy Sunday',
    loc: 'Vatican City',
    figs: ['Pope St. John Paul II'],
    summary: 'At 9:37 p.m. on the Vigil of Divine Mercy Sunday—a feast he himself instituted—Pope St. John Paul II entered eternal life as millions prayed in St. Peter’s Square.',
    context: 'Having served nearly twenty-seven years as Bishop of Rome, Karol Wojtyła helped peacefully topple Soviet communism, authored the Theology of the Body, launched World Youth Day, and traveled 104 times abroad. Even in his final silent suffering with Parkinson’s disease, he preached the dignity of human frailty from his window.',
    relevance: 'John Paul II’s battle cry—“Be not afraid! Open wide the doors to Christ!”—continues to animate young Catholic families, evangelists, and pro-life witnesses worldwide.',
    reel: 'Show glowing candles filling St. Peter’s Square at dusk beneath the illuminated window of the papal apartment.'
  },
  {
    m: 4, d: 3, y: 33, cat: 'Councils & Doctrine',
    title: 'Most Widely Accepted Historical Date of the Crucifixion of Jesus Christ',
    loc: 'Golgotha, Jerusalem',
    figs: ['Jesus Christ', 'Blessed Virgin Mary', 'St. John the Apostle'],
    summary: 'Astronomical and historical scholarship points strongly to Friday, April 3, 33 AD (14 Nisan) as the day Jesus of Nazareth was crucified outside Jerusalem under Pontius Pilate.',
    context: 'Combining the Gospels’ Passover chronology, Tacitus and Josephus’s records of Pontius Pilate’s governorship (26–36 AD), and lunar calculations of Passover Fridays, historians and astronomers highlight April 3, 33 AD—even noting a partial lunar eclipse over Jerusalem that evening echoing Peter’s citation of Joel at Pentecost.',
    relevance: 'The Cross is not a mythic fable outside time; it happened on a real afternoon under a real Roman governor, proving God entered concrete human history to redeem us.',
    reel: 'Transition from an astronomical moon chart of 33 AD to the stark wooden silhouette of Calvary under a darkening Jerusalem sky.'
  },
  {
    m: 4, d: 4, y: 636, cat: 'Sacred Art & Culture',
    title: 'Death of St. Isidore of Seville, Patron of the Internet and Encyclopedists',
    loc: 'Seville, Spain',
    figs: ['St. Isidore of Seville'],
    summary: 'Archbishop and Doctor of the Church St. Isidore died after compiling the Etymologiae—a twenty-volume encyclopedia that preserved classical and Christian knowledge through the Dark Ages.',
    context: 'Seeing Visigothic Spain emerging from Arianism and political upheaval, Isidore gathered every surviving scrap of medicine, law, astronomy, grammar, agriculture, and theology into a unified, indexed encyclopedia used in European schools for nine centuries. He also presided over the Fourth Council of Toledo mandating diocesan seminaries.',
    relevance: 'Honored informally as patron saint of the internet and computer programmers, Isidore challenges digital creators to organize information in service of truth, wisdom, and human flourishing.',
    reel: 'Morph seventh-century manuscript indices of the Etymologiae into luminous modern search architecture.'
  },
  {
    m: 4, d: 5, y: 1419, cat: 'Saints & Martyrs',
    title: 'Death of St. Vincent Ferrer, Angel of the Judgment and Healer of Schism',
    loc: 'Vannes, Brittany, France',
    figs: ['St. Vincent Ferrer, O.P.'],
    summary: 'Dominican preacher St. Vincent Ferrer died in Brittany after traveling barefoot across Europe for twenty years, reconciling bitter factions during the Great Western Schism.',
    context: 'When rival claimants tore Christendom apart between Rome and Avignon, Vincent preached repentance to crowds of tens of thousands—reportedly understood across languages by the gift of tongues—and worked tirelessly to restore papal unity at the Council of Constance.',
    relevance: 'In moments of intense ecclesiastical or social polarization, St. Vincent reminds believers that lasting unity is rebuilt through humble penance, prayer, and fearless fidelity to Christ.',
    reel: 'Show medieval stone bridges across Spain and France echoing with torchlit preaching crowds calling for peace.'
  },
  {
    m: 4, d: 6, y: 1199, cat: 'Church & World',
    title: 'Death of King Richard the Lionheart Forgiving His Young Archer',
    loc: 'Châlus, France',
    figs: ['King Richard I of England'],
    summary: 'Mortally wounded by a crossbow bolt while besieging Châlus, King Richard I summoned the boy who shot him, forgave him in Christian mercy, and ordered him freed with money.',
    context: 'Known across Christendom as the warrior-king of the Third Crusade, Richard spent his final days confessing his sins, receiving the Eucharist, and demonstrating the Gospel demand of forgiving one’s enemy before death—a striking medieval contrast between ruthless warfare and Christian contrition.',
    relevance: 'Even the fiercest figures of history ultimately meet the same Gospel test at death: letting go of vengeance and entrusting oneself wholly to the mercy of Christ.',
    reel: 'Contrast a medieval stone fortress tower with a royal hand extending pardon before a flickering deathbed taper.'
  },
  {
    m: 4, d: 7, y: 1719, cat: 'Missions & Orders',
    title: 'Death of St. John Baptist de La Salle, Patron of All Teachers',
    loc: 'Rouen, France',
    figs: ['St. John Baptist de La Salle'],
    summary: 'French nobleman and priest St. John Baptist de La Salle died on Good Friday after inventing modern classroom education, teacher-training colleges, and free schools for the poor.',
    context: 'Renouncing his wealthy canonry in Reims to live among impoverished schoolmasters, De La Salle founded the Institute of the Brothers of the Christian Schools. He pioneered teaching children in groups by ability, instructing in the vernacular rather than Latin alone, and opening the world’s first dedicated teacher-training colleges.',
    relevance: 'Every modern classroom—and every dedicated teacher laboring patiently for struggling students—carries the imprint of St. John Baptist de La Salle’s quiet revolution.',
    reel: 'Fade from seventeenth-century French chalkboards and handwritten primers to dedicated Catholic educators mentoring students today.'
  },
  {
    m: 4, d: 8, y: 1816, cat: 'Missions & Orders',
    title: 'Death of St. Julie Billiart, Paralyzed Mystic Who Founded the Sisters of Notre Dame de Namur',
    loc: 'Namur, Belgium',
    figs: ['St. Julie Billiart'],
    summary: 'Paralyzed for twenty-two years during the French Revolution while hiding persecuted priests, St. Julie Billiart was miraculously healed and founded a global network of schools for poor girls.',
    context: 'Even while bedridden in Amiens after surviving an assassination attempt on her father, Julie catechized children from her bedside and sheltered fugitive clergy from the guillotine. Healed during a Sacred Heart novena in 1804, she devoted her remaining twelve years to proclaiming “How good is the good God!” through education.',
    relevance: 'St. Julie’s invincible gratitude amid trauma and revolution teaches anxious modern believers to trust God’s goodness even when outward circumstances collapse.',
    reel: 'Show a quiet sunlit Belgian convent garden opening into classrooms filled with joyful learning.'
  },
  {
    m: 4, d: 9, y: 1945, cat: 'Church & World',
    title: 'Execution of Anti-Nazi Resisters Highlights Christian Witness in Concentration Camps',
    loc: 'Flossenbürg & Dachau, Germany',
    figs: ['Blessed Karl Leisner', 'Fr. Otto Neururer', 'Dietrich Bonhoeffer'],
    summary: 'In April 1945’s final days of Nazi terror, Christian martyrs—both Catholic priests in Dachau’s Priest Barracks and Protestant resisters like Dietrich Bonhoeffer—sealed their witness against tyranny.',
    context: 'More than 2,500 Catholic priests were imprisoned in Dachau’s Pfarrerblock alone, where dying deacon Karl Leisner had been secretly ordained priest months earlier in December 1944. Alongside courageous Protestants executed on April 9, their shared refusal to bow before Hitler formed an ecumenism of blood.',
    relevance: 'Remembering the martyrs of April 1945 warns every generation never to stay silent before dehumanizing ideologies—and honors the brotherhood forged among Christians defending human dignity.',
    reel: 'Show barbed wire silhouetted against spring dawn clouds above Dachau’s wooden altar cross.'
  },
  {
    m: 4, d: 10, y: 1585, cat: 'Popes & Magisterium',
    title: 'Death of Pope Gregory XIII, Reformer of Calendar, Seminaries, and Global Missions',
    loc: 'Rome, Italy',
    figs: ['Pope Gregory XIII'],
    summary: 'Pope Gregory XIII died after reforming the world’s calendar, funding the Roman College (Gregorian University), and welcoming the first Japanese diplomatic embassy to Europe.',
    context: 'Less than three weeks before his death, Gregory XIII joyfully embraced four young Japanese Catholic samurai envoys (the Tenshō Embassy) who had sailed three years from Nagasaki to Rome. Throughout his pontificate he built national colleges in Rome to train missionary priests for England, Germany, Greece, and Japan.',
    relevance: 'Gregory XIII’s embrace of the young Japanese samurai reveals a genuinely global Renaissance Catholicism far broader than European borders.',
    reel: 'Pair historical woodcuts of the four Japanese samurai envoys arriving in Rome with the arched courtyard of the Pontifical Gregorian University.'
  },
  {
    m: 4, d: 11, y: 1963, cat: 'Popes & Magisterium',
    title: 'Pope St. John XXIII Publishes Pacem in Terris (“Peace on Earth”)',
    loc: 'Vatican City',
    figs: ['Pope St. John XXIII'],
    summary: 'Just six months after the Cuban Missile Crisis, dying Pope St. John XXIII addressed Pacem in Terris not only to Catholics, but for the first time in history “to all people of good will.”',
    context: 'Having quietly mediated behind the scenes during the October 1962 nuclear standoff between Washington and Moscow, John XXIII laid out four pillars of lasting peace: truth, justice, charity, and freedom. The encyclical became the first papal document formally read in full at the United Nations.',
    relevance: 'In a renewed era of geopolitical brinkmanship and nuclear tension, Pacem in Terris insists that genuine peace requires moral law, human rights, and disarmament rooted in trust.',
    reel: 'Contrast tense 1962 naval blockade maps with John XXIII’s calm pen signing Pacem in Terris in golden light.'
  },
  {
    m: 4, d: 12, y: 352, cat: 'Popes & Magisterium',
    title: 'Death of Pope St. Julius I, Champion of St. Athanasius and Christmas on December 25',
    loc: 'Rome, Italy',
    figs: ['Pope St. Julius I', 'St. Athanasius of Alexandria'],
    summary: 'Pope St. Julius I died after sheltering exiled St. Athanasius in Rome, asserting the papacy’s appellate authority, and solidifying the Roman celebration of Christmas on December 25.',
    context: 'When Arian bishops deposed Athanasius from Alexandria, Julius I welcomed him in Rome, convened a synod exonerating him, and reminded Eastern bishops that major episcopal disputes could not be settled without the See of Peter. He also built Santa Maria in Trastevere and standardized Roman archives.',
    relevance: 'Julius I demonstrates how the papacy serves as a fearless court of appeal protecting faithful shepherds when political pressure turns against orthodoxy.',
    reel: 'Highlight the golden apse mosaics of Santa Maria in Trastevere in Rome, founded by Pope Julius I.'
  },
  {
    m: 4, d: 13, y: 1598, cat: 'Church & World',
    title: 'King Henry IV Signs the Edict of Nantes Ending France’s Wars of Religion',
    loc: 'Nantes, France',
    figs: ['King Henry IV of France'],
    summary: 'After decades of devastating civil wars between Catholics and Huguenots, France’s King Henry IV signed the Edict of Nantes restoring Catholic worship nationwide while granting civic rights to Protestants.',
    context: 'Following his 1593 reconciliation with the Catholic Church, Henry IV sought to heal a bleeding kingdom exhausted by thirty-six years of sectarian slaughter. Though imperfect and later tragically revoked in 1685, the edict allowed a golden age of French Catholic spiritual renewal led by St. Francis de Sales and St. Vincent de Paul.',
    relevance: 'The tragedy of Europe’s religious wars taught the Church a lesson later enshrined in Vatican II’s Dignitatis Humanae: faith can only be proposed in love, never coerced by the sword.',
    reel: 'Show wax royal seals stamped on parchment in Nantes giving way to quiet candlelit churches reopening across France.'
  },
  {
    m: 4, d: 14, y: 1521, cat: 'Missions & Orders',
    title: 'Baptism of Rajah Humabon and Queen Juana in Cebu and Gift of the Santo Niño',
    loc: 'Cebu, Philippines',
    figs: ['Rajah Humabon', 'Queen Juana', 'Fr. Pedro de Valderrama'],
    summary: 'Eight hundred Cebuanos received Baptism on April 14, 1521, and Queen Juana received the wooden statue of the Santo Niño—still venerated five centuries later in Cebu’s Basilica.',
    context: 'Two weeks after the first Philippine Mass at Limasawa, Rajah Humabon (baptized Carlos) and Queen Juana led Cebu in embracing Christ. Moved to tears upon seeing the Flemish image of the Child Jesus, Queen Juana begged for it in place of her old idols; rediscovered intact in 1565, the Santo Niño became the spiritual heart of the Philippines.',
    relevance: 'Every January millions still dance and pray “Pit Señor!” before the very same 1521 Santo Niño image, testifying to five unbroken centuries of Filipino devotion to the Child Jesus.',
    reel: 'Zoom gently onto the crowned wooden statue of the Santo Niño de Cebu surrounded by golden Sinulog candles.'
  },
  {
    m: 4, d: 15, y: 1889, cat: 'Saints & Martyrs',
    title: 'Death of St. Damien of Moloka‘i, Heroic Apostle to the Lepers',
    loc: 'Kalaupapa, Moloka‘i, Hawaii',
    figs: ['St. Damien de Veuster, SS.CC.', 'St. Marianne Cope'],
    summary: 'Belgian missionary priest St. Damien died of Hansen’s disease on Moloka‘i after sixteen years living among quarantined exiles, building their homes, dressing their wounds, and preaching “We lepers.”',
    context: 'Volunteering in 1873 to enter Hawaii’s lawless, abandoned quarantine peninsula of Kalaupapa, Fr. Damien transformed despair into a loving parish—constructing a church, water pipelines, orphanages, and coffins with his own hands. When he contracted leprosy in 1884, he joyfully identified himself completely with his flock until death.',
    relevance: 'St. Damien is the ultimate icon of incarnational charity: never serving the outcast from a safe distance, but stepping directly into their suffering with Christ’s own tenderness.',
    reel: 'Sweep over the towering sea cliffs of Kalaupapa Peninsula down to St. Philomena’s white wooden church.'
  },
  {
    m: 4, d: 16, y: 1879, cat: 'Marian & Miracles',
    title: 'Death of St. Bernadette Soubirous in Quiet Humility at Nevers',
    loc: 'Nevers, France',
    figs: ['St. Bernadette Soubirous'],
    summary: 'At age thirty-five, Lourdes visionary St. Bernadette died clutching her crucifix and whispering “Holy Mary, Mother of God, pray for me, a poor sinner,” leaving the world a lesson in hidden humility.',
    context: 'After the 1858 apparitions drew worldwide fame, Bernadette fled celebrity by entering the Sisters of Charity of Nevers, famously remarking, “The Virgin used me as a broom to remove the dust; when the work is done, the broom is put behind the door.” Her body remains remarkably preserved in Nevers.',
    relevance: 'In a culture addicted to viral fame and self-promotion, Bernadette’s refusal to monetize or boast about heaven’s favor models pure, transparent humility.',
    reel: 'Contrast the bustling candlelit crowds of Lourdes with the serene glass reliquary in the quiet chapel of Nevers.'
  },
  {
    m: 4, d: 17, y: 1680, cat: 'Saints & Martyrs',
    title: 'Death of St. Kateri Tekakwitha, Lily of the Mohawks',
    loc: 'Kahnawake, Quebec, Canada',
    figs: ['St. Kateri Tekakwitha'],
    summary: 'At age twenty-four, Mohawk convert St. Kateri Tekakwitha died whispering “Jesus, Mary, I love you”—and witnesses saw the smallpox scars vanish from her face moments after death.',
    context: 'Orphaned and scarred by smallpox at age four, Kateri endured ridicule and threats from her clan after embracing Baptism and consecrating her virginity to Christ. Fleeing 200 miles through forest wilderness to Kahnawake mission, she lived intense Eucharistic love and care for creation; canonized in 2012, she is the first Native American saint.',
    relevance: 'St. Kateri bridges indigenous heritage and deep Catholic mysticism, offering modern young people a fierce witness to purity, forgiveness, and stewardship of God’s creation.',
    reel: 'Show northern birch forests glowing in morning mist beside a simple wooden cross carved into bark.'
  },
  {
    m: 4, d: 18, y: 1506, cat: 'Sacred Art & Culture',
    title: 'Pope Julius II Lays the Cornerstone of the New St. Peter’s Basilica',
    loc: 'Vatican City',
    figs: ['Pope Julius II', 'Donato Bramante', 'Michelangelo Buonarroti'],
    summary: 'Pope Julius II descended into the deep excavation trench above St. Peter’s tomb to bless and lay the foundation stone of the monumental Renaissance St. Peter’s Basilica.',
    context: 'Constantine’s 1,100-year-old Old St. Peter’s had grown structurally unstable, leaning perilously after centuries of age. Envisioning a temple worthy of the Prince of the Apostles, Julius II enlisted Bramante—followed across 120 years by Raphael, Michelangelo, Maderno, and Bernini—to raise the crowning dome of Christendom.',
    relevance: 'St. Peter’s Basilica took more than a century and twenty popes to complete—reminding an impatient instant-gratification world that works built for eternity demand multi-generational vision.',
    reel: 'Rise dramatically from the underground tomb of St. Peter straight up to Michelangelo’s sunlit cupola.'
  },
  {
    m: 4, d: 19, y: 2005, cat: 'Popes & Magisterium',
    title: 'Election of Pope Benedict XVI, “Humble Worker in the Vineyard of the Lord”',
    loc: 'Vatican City',
    figs: ['Pope Benedict XVI'],
    summary: 'On the fourth ballot of the 2005 conclave, Bavarian theologian Cardinal Joseph Ratzinger was elected Pope Benedict XVI, devoting his pontificate to the harmony of faith, reason, and charity.',
    context: 'A former Vatican II peritus and Prefect of the Congregation for the Doctrine of the Faith under St. John Paul II, Benedict XVI authored landmark encyclicals on love (Deus Caritas Est), hope (Spe Salvi), and integral economics (Caritas in Veritate), alongside his acclaimed Jesus of Nazareth trilogy.',
    relevance: 'Benedict XVI’s piercing diagnosis of the “dictatorship of relativism” and his invitation to encounter Christianity not as an idea, but as a Person—Jesus Christ—resonate more strongly every year.',
    reel: 'Show Pope Benedict XVI greeting cheering crowds in St. Peter’s Square beside his opening words: “God is love.”'
  },
  {
    m: 4, d: 20, y: 1317, cat: 'Saints & Martyrs',
    title: 'Death of St. Agnes of Montepulciano, Peacemaker of Tuscany',
    loc: 'Montepulciano, Italy',
    figs: ['St. Agnes of Montepulciano, O.P.', 'St. Catherine of Siena'],
    summary: 'Dominican prioress St. Agnes of Montepulciano died at age forty-nine after founding a convent over a former brothel and mediating peace between warring Tuscan families.',
    context: 'Chosen abbess at just fifteen by special papal dispensation because of her extraordinary wisdom, Agnes transformed a notorious house of exploitation in Montepulciano into a sanctuary of Dominican prayer and mercy. Years later, St. Catherine of Siena made pilgrimage to her incorrupt relics and revered her as a spiritual mother.',
    relevance: 'Agnes’s transformation of a place of sin into a house of grace shows that no neighborhood, history, or broken heart is beyond Christ’s redemptive power.',
    reel: 'Pan across Tuscan hilltop stone streets of Montepulciano glowing in warm amber dusk.'
  },
  {
    m: 4, d: 21, y: 1109, cat: 'Councils & Doctrine',
    title: 'Death of St. Anselm of Canterbury, Father of Scholasticism',
    loc: 'Canterbury, England',
    figs: ['St. Anselm of Canterbury'],
    summary: 'Benedictine monk turned Archbishop of Canterbury St. Anselm died after giving Western theology its classic motto “Faith seeking understanding” and defending Church liberty against kings.',
    context: 'Born in the Italian Alps, Anselm became Abbot of Bec in Normandy before reluctantly accepting Canterbury, where he twice endured exile resisting royal interference in episcopal elections. His Proslogion and Cur Deus Homo pioneered Scholastic reasoning while remaining saturated with prayerful awe.',
    relevance: 'Anselm’s Fides quaerens intellectum invites modern believers never to check their brains at the church door; rigorous questioning deepens rather than threatens living faith.',
    reel: 'Show Canterbury’s soaring choir vaults beside illuminated pages of Anselm’s Proslogion prayer.'
  },
  {
    m: 4, d: 22, y: 1073, cat: 'Popes & Magisterium',
    title: 'Election of Pope St. Gregory VII Ignites the Gregorian Reform',
    loc: 'Rome, Italy',
    figs: ['Pope St. Gregory VII'],
    summary: 'Acclaimed by the Roman people at the funeral of Alexander II, Benedictine monk Hildebrand became Pope St. Gregory VII and launched a fearless battle to free the Church from secular control.',
    context: 'In the eleventh century, feudal monarchs routinely bought and sold bishoprics (lay investiture) and treated parishes as political spoils. Gregory VII stood up to Emperor Henry IV—leading to the dramatic 1077 penance at Canossa—and insisted that spiritual offices belong to Christ and His Church, not Caesar.',
    relevance: 'Every time the Church resists being co-opted by partisan governments or state agendas today, it stands on the foundation of religious liberty won by St. Gregory VII.',
    reel: 'Contrast snow-covered Apennine cliffs of Canossa with Gregory VII’s dying words: “I have loved justice and hated iniquity.”'
  },
  {
    m: 4, d: 23, y: 303, cat: 'Saints & Martyrs',
    title: 'Martyrdom of St. George, Roman Officer Who Refused to Persecute Christians',
    loc: 'Nicomedia (modern İzmit, Turkey)',
    figs: ['St. George'],
    summary: 'Elite Roman cavalry officer St. George tore down Emperor Diocletian’s persecution edict, distributed his wealth to the poor, and was beheaded for refusing to sacrifice to pagan gods.',
    context: 'Long before the medieval legend of the dragon became a visual allegory for conquering Satan, fourth-century inscriptions and basilicas in Palestine and Syria honored St. George as the Megalomartyr (“Great Martyr”). His fearless witness inspired crusaders, scouts, and nations from England to Georgia and Ethiopia.',
    relevance: 'St. George’s true heroism wasn’t slaying a mythical monster—it was risking career, rank, and life inside a hostile empire to defend innocent believers and confess Christ.',
    reel: 'Contrast Raphael’s classic painting of St. George and the dragon with the historical courage of a young Roman officer standing before Diocletian.'
  },
  {
    m: 4, d: 24, y: 387, cat: 'Saints & Martyrs',
    title: 'Baptism of St. Augustine of Hippo by St. Ambrose on Easter Vigil',
    loc: 'Milan, Italy',
    figs: ['St. Augustine of Hippo', 'St. Ambrose of Milan', 'St. Monica'],
    summary: 'On Easter Vigil night, brilliant former skeptic and sinner Augustine descended into the octagonal baptistery of Milan with his son Adeodatus, fulfilling thirty years of St. Monica’s tears.',
    context: 'After wandering through Manichaeism, ambition, and sensual restlessness, thirty-two-year-old Augustine heard a child’s voice chanting “Tolle, lege” (“Take up and read”) in a Milan garden and opened Romans 13. Baptized by St. Ambrose alongside his friend Alypius, he went on to shape fifteen centuries of Western theology.',
    relevance: 'Augustine’s conversion proves no intellectual doubt or moral habit is too tangled for God’s grace—and gives enduring hope to every parent praying like St. Monica for a prodigal child.',
    reel: 'Illuminate the ancient excavated marble baptismal pool beneath Milan Cathedral as Augustine’s words “Late have I loved You” appear.'
  },
  {
    m: 4, d: 25, y: 68, cat: 'Saints & Martyrs',
    title: 'Traditional Martyrdom of St. Mark the Evangelist in Alexandria',
    loc: 'Alexandria, Egypt',
    figs: ['St. Mark the Evangelist', 'St. Peter the Apostle'],
    summary: 'Interpreter of St. Peter and author of the earliest written Gospel, St. Mark planted the Church in Egypt and was martyred in Alexandria, founding one of Christianity’s great ancient patriarchates.',
    context: 'Accompanying both Barnabas and Paul before serving as Peter’s spiritual son in Rome, Mark recorded Peter’s vivid, fast-paced eyewitness preaching of Jesus’ ministry—giving the Church the Gospel of Mark. His mission in Alexandria birthed a vibrant African theological school producing Clement, Origen, and Athanasius.',
    relevance: 'St. Mark’s winged lion reminds readers that the Gospel is urgent, bold, and deeply rooted in Africa from the very first generation of Christianity.',
    reel: 'Sweep from St. Mark’s golden mosaics in Venice back to ancient Alexandria’s Mediterranean coast and the opening line of Mark 1:1.'
  },
  {
    m: 4, d: 26, y: 1467, cat: 'Marian & Miracles',
    title: 'Miraculous Arrival of Our Lady of Good Counsel in Genazzano',
    loc: 'Genazzano, Italy',
    figs: ['Our Lady of Good Counsel', 'Pope Leo XIII'],
    summary: 'During the Feast of St. Mark, a delicate fresco of the Virgin and Child appeared suspended on a wall in Genazzano after mysteriously vanishing from a besieged church in Shkodër, Albania.',
    context: 'As Ottoman forces closed in on Christian Albania following Skanderbeg’s resistance, two Albanian pilgrims followed the sacred image across the Adriatic to Genazzano near Rome, where the fresco—painted on eggshell-thin plaster—remained miraculously detached from the masonry. Pope Leo XIII added “Mother of Good Counsel” to the Litany of Loreto.',
    relevance: 'In an age of confusing choices and competing voices, millions still turn to Our Lady of Good Counsel—deeply beloved by Pope Leo XIV as an Augustinian—for serene discernment.',
    reel: 'Focus softly on the tender fresco of the Christ Child pressing His cheek against Mary’s face in Genazzano.'
  },
  {
    m: 4, d: 27, y: 2014, cat: 'Popes & Magisterium',
    title: 'Historic Double Canonization of Popes St. John XXIII and St. John Paul II',
    loc: 'St. Peter’s Square, Vatican City',
    figs: ['Pope Francis', 'Pope Benedict XVI', 'Pope St. John XXIII', 'Pope St. John Paul II'],
    summary: 'On Divine Mercy Sunday, Pope Francis—joined on the altar by Pope Emeritus Benedict XVI—canonized both John XXIII and John Paul II before over 800,000 pilgrims.',
    context: 'Known as the “Day of the Four Popes,” the ceremony united the pope who opened Vatican II with the pope who guided its implementation into the third millennium, symbolizing the unbroken continuity of the modern Church across generations.',
    relevance: 'Celebrating both “Good Pope John” and “John Paul the Great” together reminds Catholics to read the Church’s modern history with unity and gratitude rather than ideological division.',
    reel: 'Show the two giant tapestries of John XXIII and John Paul II hanging side by side on St. Peter’s facade over a sea of flags.'
  },
  {
    m: 4, d: 28, y: 1716, cat: 'Marian & Miracles',
    title: 'Death of St. Louis-Marie Grignion de Montfort, Apostle of Marian Consecration',
    loc: 'Saint-Laurent-sur-Sèvre, France',
    figs: ['St. Louis de Montfort', 'Pope St. John Paul II'],
    summary: 'Exhausted at age forty-three after preaching fiery parish missions across western France, St. Louis de Montfort died leaving a hidden manuscript that later transformed modern Marian spirituality.',
    context: 'Lost in a trunk for 126 years after his death, Montfort’s True Devotion to Mary was rediscovered in 1842 and eventually reshaped the life of young Karol Wojtyła—who drew his papal motto Totus Tuus (“Totally Yours”) straight from Montfort’s formula of total consecration to Jesus through Mary.',
    relevance: 'Every year, hundreds of thousands complete the 33-day Montfort consecration, discovering that Mary never draws attention to herself, but leads souls by the shortest path straight to Jesus.',
    reel: 'Open a weathered nineteenth-century wooden trunk revealing golden pages of True Devotion to Mary and “Totus Tuus.”'
  },
  {
    m: 4, d: 29, y: 1380, cat: 'Saints & Martyrs',
    title: 'Death of St. Catherine of Siena, Lay Dominican Mystic Who Brought the Pope Home',
    loc: 'Rome, Italy',
    figs: ['St. Catherine of Siena', 'Pope Gregory XI'],
    summary: 'At age thirty-three, illiterate-born laywoman St. Catherine of Siena died after persuading Pope Gregory XI to end the seventy-year Avignon exile and return the papacy to Rome.',
    context: 'The twenty-fourth child of a Sienese dyer, Catherine dictated over 380 fearless letters to popes, kings, soldiers, and prisoners—calling Pope Gregory XI “sweet Christ on earth” while bluntly urging him to act with courage and reform corrupt clergy. Proclaimed Doctor of the Church in 1970, her Dialogue remains a spiritual classic.',
    relevance: 'Catherine’s famous words—“Be who God meant you to be and you will set the world on fire”—summon lay Catholics today to love the Church fiercely enough to renew her through personal sanctity.',
    reel: 'Trace Catherine’s road from Siena’s crimson brick towers to the papal palace of Avignon and back to Rome.'
  },
  {
    m: 4, d: 30, y: 1672, cat: 'Missions & Orders',
    title: 'Death of St. Marie of the Incarnation, Mother of the Catholic Church in Canada',
    loc: 'Quebec City, Canada',
    figs: ['St. Marie of the Incarnation, O.S.U.'],
    summary: 'French widow, businesswoman, and Ursuline mystic St. Marie of the Incarnation died in Quebec after sailing across the Atlantic at forty to build the first girls’ school in North America.',
    context: 'Widowed at nineteen with an infant son, Marie Guyart successfully managed a major transport business in Tours before entering the Ursulines and answering a missionary call to New France in 1639. In harsh Canadian winters she mastered Algonquin, Montagnais, Huron, and Iroquois, compiling priceless dictionaries and catechisms.',
    relevance: 'Marie of the Incarnation unites mystical contemplation, sharp executive talent, and cross-cultural respect—an extraordinary role model for Catholic women in leadership and mission.',
    reel: 'Show a seventeenth-century wooden ship sailing up the St. Lawrence River toward Quebec’s stone Ursuline convent.'
  },

  // ===================== MAY (31 days) =====================
  {
    m: 5, d: 1, y: 1955, cat: 'Popes & Magisterium',
    title: 'Pope Pius XII Institutes the Feast of St. Joseph the Worker',
    loc: 'Vatican City',
    figs: ['Pope Pius XII', 'St. Joseph'],
    summary: 'Addressing hundreds of thousands of Catholic workers in St. Peter’s Square, Pope Pius XII established May 1 as the Feast of St. Joseph the Worker, consecrating human labor to Christ.',
    context: 'At the height of the Cold War, when Communist regimes claimed May Day exclusively for atheist class struggle, Pius XII lifted up the humble carpenter of Nazareth—who taught the Son of God how to plane wood and earn daily bread—to affirm the spiritual dignity and fair rights of every worker.',
    relevance: 'In an era of AI automation and gig-economy insecurity, St. Joseph the Worker defends the truth that labor exists for the human person, never the person as a disposable cog for profit.',
    reel: 'Contrast iron gears and modern keyboards with warm sunlight illuminating carpenter’s tools in Nazareth.'
  },
  {
    m: 5, d: 2, y: 373, cat: 'Councils & Doctrine',
    title: 'Death of St. Athanasius the Great, “Athanasius Contra Mundum”',
    loc: 'Alexandria, Egypt',
    figs: ['St. Athanasius of Alexandria'],
    summary: 'Exiled five times across seventeen years by Arian emperors, St. Athanasius died peacefully in Alexandria after almost single-handedly preserving faith in the full divinity of Jesus Christ.',
    context: 'When a majority of imperial bishops wavered under political coercion after the Council of Nicaea, Athanasius stood unyielding—earning the title “Athanasius against the world.” He also wrote the 367 AD Easter Festal Letter listing for the first time the exact twenty-seven books of our New Testament.',
    relevance: 'Athanasius reminds every generation that truth is never decided by opinion polls or political power—and that Christ’s true divinity is the sole foundation of our salvation.',
    reel: 'Show a lone lantern moving up the Nile at night as Athanasius flees imperial soldiers while safeguarding the Nicene Creed.'
  },
  {
    m: 5, d: 3, y: 326, cat: 'Marian & Miracles',
    title: 'Traditional Finding of the True Cross by St. Helena in Jerusalem',
    loc: 'Jerusalem',
    figs: ['St. Helena', 'St. Macarius of Jerusalem'],
    summary: 'Empress St. Helena, mother of Constantine, led excavations on Golgotha that uncovered the relics of Christ’s True Cross, initiating the construction of the Basilica of the Holy Sepulchre.',
    context: 'Traveling to the Holy Land in her late seventies, Helena ordered the pagan temple of Venus erected by Emperor Hadrian over Calvary torn down. According to early historians Rufinus and Socrates Scholasticus, three crosses were unearthed and the True Cross was confirmed through a miraculous healing—celebrated for centuries on May 3.',
    relevance: 'St. Helena’s pilgrimage launched Christian sacred archaeology, grounding our faith in the real soil, stone, and wood where Christ suffered and rose.',
    reel: 'Descend the stone steps of St. Helena’s Chapel beneath the Holy Sepulchre into glowing incense and ancient carved crosses.'
  },
  {
    m: 5, d: 4, y: 1535, cat: 'Saints & Martyrs',
    title: 'Martyrdom of the Carthusian Priors at Tyburn Under King Henry VIII',
    loc: 'Tyburn, London, England',
    figs: ['St. John Houghton', 'St. Robert Lawrence', 'St. Augustine Webster'],
    summary: 'Three contemplative Carthusian priors became the first martyrs executed under Henry VIII’s Act of Supremacy for refusing to deny papal primacy and Christ’s union with His Church.',
    context: 'Watching from his prison window in the Tower of London as the joyful monks walked to execution “as bridegrooms going to a wedding,” St. Thomas More wept with awe. Prior John Houghton embraced his executioner and prayed for the king before being hanged, drawn, and quartered at Tyburn.',
    relevance: 'The silent Carthusian monks prove that deep contemplative prayer produces the toughest moral spine when states demand obedience above God.',
    reel: 'Frame the Tower of London window where St. Thomas More watched the white-robed Carthusians walk serenely toward Tyburn.'
  },
  {
    m: 5, d: 5, y: 1572, cat: 'Popes & Magisterium',
    title: 'Canonical Promulgation Legacy of Pope St. Pius V’s Tridentine Reform',
    loc: 'Rome, Italy',
    figs: ['Pope St. Pius V'],
    summary: 'Following his death on May 1 and solemn Roman obsequies in early May 1572, Dominican Pope St. Pius V left the Church the Roman Catechism, unified Roman Missal, and the Feast of Our Lady of the Rosary.',
    context: 'Living with monastic austerity inside the Vatican, Pius V implemented the Council of Trent with extraordinary energy—reforming seminaries, publishing the Missale Romanum (Quo Primum) and Breviary, and rallying Europe to pray the Rosary during the 1571 Battle of Lepanto.',
    relevance: 'St. Pius V demonstrates that authentic Catholic reform always combines liturgical reverence, clear catechesis, personal holiness, and trust in the Rosary.',
    reel: 'Display an illuminated sixteenth-century Roman Missal beside wooden rosary beads and St. Pius V’s white Dominican habit.'
  },
  {
    m: 5, d: 6, y: 1527, cat: 'Church & World',
    title: 'Heroic Last Stand of the Pontifical Swiss Guard During the Sack of Rome',
    loc: 'St. Peter’s Square, Rome',
    figs: ['Captain Kaspar Röist', 'Pope Clement VII'],
    summary: 'Outnumbered more than one hundred to one by mutinous imperial troops, 147 Swiss Guards fell fighting on the steps of St. Peter’s so Pope Clement VII could escape safely along the Passetto.',
    context: 'Forming a living square around the Vatican obelisk and the high altar of Old St. Peter’s, the Swiss Guards bought precious minutes while the pope fled through the elevated corridor to Castel Sant’Angelo. Every year on May 6, new Swiss Guard recruits still swear their solemn oath on the regimental flag in memory of the fallen.',
    relevance: 'Each May 6, young Swiss Catholic men still raise three fingers in honor of the Trinity and pledge to defend the pope even with their lives—a rare modern witness to selfless duty.',
    reel: 'Cut between the dramatic 1527 defense on St. Peter’s steps and the annual May 6 Swiss Guard swearing-in ceremony in the San Damaso Courtyard.'
  },
  {
    m: 5, d: 7, y: 1274, cat: 'Councils & Doctrine',
    title: 'Opening of the Second Council of Lyon Seeking East-West Reunion',
    loc: 'Lyon, France',
    figs: ['Blessed Pope Gregory X', 'St. Bonaventure'],
    summary: 'Blessed Pope Gregory X opened the Fourteenth Ecumenical Council at Lyon to heal the 1054 Great Schism, reform clergy, and establish the strict conclave rules still used to elect popes.',
    context: 'Summoning St. Bonaventure (who died during the council) and St. Thomas Aquinas (who died on the journey), the council achieved a brief, joyful reunion liturgy with Byzantine delegates on June 29 and issued Ubi Periculum, locking cardinals “with a key” (cum clave) after a three-year papal vacancy.',
    relevance: 'Every modern papal conclave—complete with sealed Sistine Chapel doors and smoke signals—traces its canonical blueprint directly to the Second Council of Lyon.',
    reel: 'Connect medieval Lyon’s cathedral nave to the modern brass key locking the Sistine Chapel doors for a papal conclave.'
  },
  {
    m: 5, d: 8, y: 2025, cat: 'Popes & Magisterium',
    title: 'Election of Pope Leo XIV, First Augustinian and American-Born Pope',
    loc: 'Vatican City',
    figs: ['Pope Leo XIV'],
    summary: 'White smoke billowed above the Sistine Chapel as Cardinal Robert Francis Prevost—Chicago-born Augustinian missionary and longtime shepherd in Peru—was elected the 267th Pope, taking the name Leo XIV.',
    context: 'Stepping onto the central loggia of St. Peter’s Basilica, Pope Leo XIV greeted the world with the Risen Christ’s words—“Peace be with all of you!”—honoring St. Augustine’s spirit of communion and Leo XIII’s legacy of Catholic social teaching for the age of artificial intelligence and global rapid change.',
    relevance: 'Pope Leo XIV’s mission bridges North and South America with the universal Church, calling Catholics today to be builders of unarmed and disarming peace rooted in Christ.',
    reel: 'Open on white smoke rising into a May Roman twilight as bells peal across St. Peter’s Square for Pope Leo XIV.'
  },
  {
    m: 5, d: 9, y: 1950, cat: 'Church & World',
    title: 'Catholic Statesman Robert Schuman Delivers the Schuman Declaration',
    loc: 'Paris, France',
    figs: ['Venerable Robert Schuman', 'Alcide De Gasperi', 'Konrad Adenauer'],
    summary: 'French Foreign Minister Venerable Robert Schuman unveiled the visionary plan pooling European coal and steel to make another European war “materially impossible,” laying the seed of European unity.',
    context: 'A daily Mass-going Catholic who carried the Liturgy of the Hours in his briefcase and worked closely with fellow devout Catholics Alcide De Gasperi of Italy and Konrad Adenauer of Germany, Schuman sought reconciliation between historic enemies France and Germany rooted in Christian forgiveness and subsidiarity. Declared Venerable in 2021.',
    relevance: 'Schuman’s life proves that devout lay Catholics in public service can heal centuries-old enmities through patient statesmanship anchored in the Gospel.',
    reel: 'Contrast bombed 1945 European bridges with Schuman’s quiet morning Mass before delivering his historic peace declaration.'
  },
  {
    m: 5, d: 10, y: 1569, cat: 'Saints & Martyrs',
    title: 'Death of St. John of Ávila, Master Mentor of Spain’s Golden Age Saints',
    loc: 'Montilla, Spain',
    figs: ['St. John of Ávila', 'St. Teresa of Ávila', 'St. John of God'],
    summary: 'Preacher and spiritual director St. John of Ávila died after mentoring St. Teresa of Ávila, converting St. John of God and St. Francis Borgia, and reforming priestly formation.',
    context: 'Enduring unjust Inquisition imprisonment with serene forgiveness before being exonerated, John of Ávila preached throughout Andalusia, wrote Audi, Filia, and authored reform memoranda directly adopted by the Council of Trent for establishing seminaries. Pope Benedict XVI declared him a Doctor of the Church in 2012.',
    relevance: 'As patron of Spanish diocesan clergy, St. John of Ávila reminds priests and mentors that one faithful spiritual guide can ignite a whole constellation of future saints.',
    reel: 'Show Andalusia’s olive hills and glowing lines of correspondence connecting John of Ávila to Teresa, Ignatius, and John of God.'
  },
  {
    m: 5, d: 11, y: 330, cat: 'Church & World',
    title: 'Dedication of Constantinople as the New Christian Imperial Capital',
    loc: 'Constantinople (modern Istanbul)',
    figs: ['Emperor Constantine I'],
    summary: 'Emperor Constantine formally dedicated Constantinople (“New Rome”) on the Bosphorus—shaping a millennium of Byzantine liturgy, theology, architecture, and ecumenical councils.',
    context: 'Built deliberately without pagan temples and crowned later by Justinian’s Hagia Sophia, Constantinople became the vibrant eastern heart of Christendom, hosting four of the first seven ecumenical councils and evangelizing the Slavic world.',
    relevance: 'Understanding Constantinople illuminates the majestic shared heritage of Western and Eastern Christianity—and deepens our longing for full reunion between Rome and Constantinople.',
    reel: 'Sweep across the golden domes rising over the Bosphorus strait as Byzantine chant echoes.'
  },
  {
    m: 5, d: 12, y: 1982, cat: 'Marian & Miracles',
    title: 'Pope St. John Paul II Consecrates Himself to Our Lady at Fátima',
    loc: 'Fátima, Portugal',
    figs: ['Pope St. John Paul II', 'Sr. Lúcia dos Santos'],
    summary: 'One year after surviving the May 13, 1981 assassination attempt, Pope St. John Paul II arrived at Fátima to thank the Mother of God—placing the assassin’s bullet inside her crown.',
    context: 'Convinced that “a maternal hand guided the bullet’s path” during the 1981 shooting in St. Peter’s Square, John Paul II made a grateful pilgrimage to Cova da Iria, met with visionary Sister Lúcia, and gave the bullet that had nearly killed him to be mounted seamlessly inside the golden crown of Our Lady of Fátima.',
    relevance: 'That bullet resting inside Mary’s crown remains one of modern history’s most moving testimonies that divine providence turns even acts of malice into instruments of grace.',
    reel: 'Close-up visual transition from the white Popemobile in St. Peter’s Square to the golden crown of Our Lady of Fátima holding the bullet.'
  },
  {
    m: 5, d: 13, y: 1917, cat: 'Marian & Miracles',
    title: 'First Apparition of Our Lady of Fátima to the Three Shepherd Children',
    loc: 'Cova da Iria, Fátima, Portugal',
    figs: ['Our Lady of Fátima', 'Sr. Lúcia', 'St. Francisco', 'St. Jacinta'],
    summary: 'In the midst of World War I, a Lady “brighter than the sun” appeared over a small holm oak tree to Lúcia, Francisco, and Jacinta, pleading for daily Rosary prayer for peace.',
    context: 'Following three preparatory visits by the Angel of Peace in 1916, Our Lady appeared six times from May to October 1917, asking the children to offer sacrifices for sinners, pray the Rosary daily, and seek consecration to her Immaculate Heart—culminating in the October 13 Miracle of the Sun witnessed by 70,000 people.',
    relevance: 'More than a century later, Fátima’s urgent call to conversion, Eucharistic reparation, and daily Rosary prayer for world peace speaks straight into our turbulent twenty-first century.',
    reel: 'Illuminate a lone holm oak tree in Portuguese hills bathed in radiant morning light as three young shepherds kneel with rosaries.'
  },
  {
    m: 5, d: 14, y: 1948, cat: 'Church & World',
    title: 'Holy See Calls for Protection of Jerusalem’s Holy Places and Peace in the Middle East',
    loc: 'Vatican City & Jerusalem',
    figs: ['Pope Pius XII'],
    summary: 'Amid the outbreak of war in the Holy Land, Pope Pius XII intensified papal humanitarian relief for refugees and championed international protection for Jerusalem’s sacred sites.',
    context: 'In the encyclicals Auspicia Quaedam and In Multiplicibus Curis during 1948, Pius XII founded the Pontifical Mission for Palestine to feed and shelter displaced families regardless of creed, advocating free access to Calvary, the Holy Sepulchre, and Bethlehem for Christians, Jews, and Muslims alike.',
    relevance: 'The Church’s steadfast care for the “living stones”—the Christian communities still dwelling in Jerusalem, Bethlehem, and Nazareth—remains a vital moral responsibility today.',
    reel: 'Pan over golden limestone walls of Old Jerusalem at sunset with an invitation to pray for peace in the land of Jesus.'
  },
  {
    m: 5, d: 15, y: 1891, cat: 'Popes & Magisterium',
    title: 'Pope Leo XIII Publishes Rerum Novarum, Magna Carta of Catholic Social Teaching',
    loc: 'Vatican City',
    figs: ['Pope Leo XIII'],
    summary: 'Pope Leo XIII issued Rerum Novarum (“Of New Things”), championing workers’ right to a living wage and unions while defending private property and rejecting Marxist class warfare.',
    context: 'As unchecked Industrial Revolution factories exploited men, women, and children in brutal sweatshops while revolutionary socialism promised violent upheaval, Leo XIII forged a courageous Catholic third way grounded in human dignity, family stability, fair wages, and solidarity between labor and employers.',
    relevance: 'Modern Catholic social doctrine—and Pope Leo XIV’s very choice of papal name—draws directly from Rerum Novarum to protect human dignity amid today’s AI and global economic revolution.',
    reel: 'Contrast nineteenth-century smokestacks and child factory workers with golden text of Rerum Novarum defending the dignity of labor.'
  },
  {
    m: 5, d: 16, y: 1920, cat: 'Saints & Martyrs',
    title: 'Canonization of St. Joan of Arc in St. Peter’s Basilica',
    loc: 'Vatican City',
    figs: ['Pope Benedict XV', 'St. Joan of Arc'],
    summary: 'Nearly five centuries after she was unjustly burned at the stake in Rouen, Pope Benedict XV solemnly canonized St. Joan of Arc before thirty thousand joyful pilgrims.',
    context: 'Condemned by a politically compromised tribunal in 1431 and fully exonerated by Pope Callixtus III’s nullification trial in 1456, Joan’s canonization in the aftermath of World War I honored her pure conscience, love for the Eucharist, and fearless courage in defending her homeland.',
    relevance: 'Joan’s vindication proves that human courts and propaganda never have the final word—truth and holiness endure long after corrupt politics turn to dust.',
    reel: 'Rise from the ashes of Rouen’s Old Market Square to the sunlit alabaster glory of St. Peter’s Basilica in 1920.'
  },
  {
    m: 5, d: 17, y: 1925, cat: 'Saints & Martyrs',
    title: 'Canonization of St. Thérèse of Lisieux Just Twenty-Eight Years After Her Death',
    loc: 'St. Peter’s Square, Vatican City',
    figs: ['Pope Pius XI', 'St. Thérèse of Lisieux'],
    summary: 'Before half a million pilgrims—the largest crowd ever gathered at St. Peter’s up to that date—Pope Pius XI canonized twenty-four-year-old Carmelite nun St. Thérèse of the Child Jesus.',
    context: 'Hidden behind Lisieux’s cloister walls her entire adult life, Thérèse’s posthumous autobiography Story of a Soul swept the globe like wildfire, comforting soldiers in World War I trenches and revealing her “Little Way” of childlike confidence in God’s merciful love. Pius XI called her “the star of my pontificate.”',
    relevance: 'Thérèse’s promise to “spend my heaven doing good on earth” continues to show ordinary believers that small hidden acts done with immense love outweigh grandiose ambitions.',
    reel: 'Shower soft rose petals across St. Peter’s colonnade as Thérèse’s radiant portrait illuminates the basilica facade.'
  },
  {
    m: 5, d: 18, y: 1920, cat: 'Popes & Magisterium',
    title: 'Birth of Karol Józef Wojtyła, Future Pope St. John Paul II',
    loc: 'Wadowice, Poland',
    figs: ['Pope St. John Paul II'],
    summary: 'Born in the small Polish town of Wadowice, Karol Wojtyła survived the loss of his entire family, Nazi occupation, and Communist repression to become one of history’s most transformative popes.',
    context: 'Working in a limestone quarry during World War II, acting in an underground theater to preserve Polish culture, and studying secretly for the priesthood in Archbishop Sapieha’s residence, young “Lolek” forged a lifelong passion for human dignity, youth, and fearless faith.',
    relevance: 'Remembering John Paul II’s humble beginnings in Wadowice shows how God quietly prepares ordinary young people through hardship for extraordinary service to the world.',
    reel: 'Show Wadowice’s parish church sundial reading “Time flies, eternity waits” right outside the Wojtyła apartment window.'
  },
  {
    m: 5, d: 19, y: 1296, cat: 'Popes & Magisterium',
    title: 'Death of Pope St. Celestine V, the Hermit Pope Who Voluntarily Resigned',
    loc: 'Fumone Castle, Italy',
    figs: ['Pope St. Celestine V'],
    summary: 'Eighty-four-year-old mountain hermit Pietro da Morrone died after serving five months as Pope Celestine V and enacting the canonical law permitting a pope to resign freely.',
    context: 'Pulled weeping from his remote Abruzzo mountain cave in 1294 to end a two-year conclave deadlock, Celestine quickly realized his unworldly simplicity was being manipulated by royal politics. Issuing a formal decree confirming a pope’s right to abdicate for grave cause, he stepped down in humility—a precedent invoked 719 years later by Pope Benedict XVI.',
    relevance: 'Celestine V’s sanctity reminds ambitious ages that knowing one’s limits and stepping aside for the good of the Church can itself be an act of heroic virtue.',
    reel: 'Contrast a rugged Abruzzo cliffside hermitage with the golden papal tiara laid gently aside in humility.'
  },
  {
    m: 5, d: 20, y: 325, cat: 'Councils & Doctrine',
    title: 'Opening of the First Council of Nicaea, First Ecumenical Council',
    loc: 'Nicaea (modern İznik, Turkey)',
    figs: ['Pope St. Sylvester I', 'St. Athanasius', 'St. Nicholas of Myra'],
    summary: 'Roughly 318 bishops—many still bearing physical scars and missing eyes from Roman torture—gathered at Nicaea to proclaim that Jesus Christ is “true God from true God, consubstantial with the Father.”',
    context: 'Summoned to resolve the Arian crisis that threatened to reduce Christ to a mere creature, the First Ecumenical Council formulated the Nicene Creed, established a unified method for calculating Easter, and enacted twenty foundational canons governing Church order.',
    relevance: 'Over 1,700 years later, more than two billion Christians across Catholic, Orthodox, and Protestant communities still recite the very Creed forged at Nicaea on May 20, 325.',
    reel: 'Illuminate the lakeside hall of Nicaea with scarred confessor-bishops raising their voices in the Nicene Creed.'
  },
  {
    m: 5, d: 21, y: 1927, cat: 'Saints & Martyrs',
    title: 'Martyrdom of St. Cristóbal Magallanes and Companions in the Cristero War',
    loc: 'Colotlán, Jalisco, Mexico',
    figs: ['St. Cristóbal Magallanes', 'St. Agustín Caloca'],
    summary: 'Mexican parish priest St. Cristóbal Magallanes and his young vicar St. Agustín Caloca were executed by firing squad during anti-Catholic persecution, forgiving their soldiers with “¡Viva Cristo Rey!”',
    context: 'When President Plutarco Elías Calles enforced harsh anti-clerical laws closing churches and outlawing public Mass, Fr. Magallanes refused armed violence yet continued secretly celebrating Mass and running a clandestine seminary for rural parishioners. Facing the rifles, he comforted frightened young Fr. Caloca: “Just a moment, my son, and we shall be in heaven.”',
    relevance: 'The twenty-five Cristero martyrs canonized in 2000 show that religious freedom is never guaranteed automatically—and that joyful fidelity to the Mass conquers every regime.',
    reel: 'Show sunlit Jalisco stone courtyards echoing with the quiet, fearless cry “¡Viva Cristo Rey!”'
  },
  {
    m: 5, d: 22, y: 1457, cat: 'Saints & Martyrs',
    title: 'Death of St. Rita of Cascia, Patroness of Impossible Causes and Peacemaking',
    loc: 'Cascia, Umbria, Italy',
    figs: ['St. Rita of Cascia'],
    summary: 'Wife, mother, widow, and Augustinian nun St. Rita died in Cascia bearing a mysterious thorn wound on her forehead after reconciling her murdered husband’s bitter family vendetta.',
    context: 'Enduring eighteen years married to a volatile, violent husband whom she won over to Christ through patient gentleness, Rita forgave his assassins after his murder and begged God to spare her two sons from mortal sin of vengeance. Entering the Augustinian cloister at Cascia, she united fifteen years of physical pain with Christ’s Crown of Thorns.',
    relevance: 'Millions facing broken marriages, family feuds, or seemingly hopeless crises turn to St. Rita because she walked through every one of those sorrows—and emerged radiant with forgiveness.',
    reel: 'Frame a single crimson winter rose blooming amid Umbrian snow beside a quiet wooden crucifix.'
  },
  {
    m: 5, d: 23, y: 1931, cat: 'Popes & Magisterium',
    title: 'Global Reception of Quadragesimo Anno Defines the Principle of Subsidiarity',
    loc: 'Vatican City',
    figs: ['Pope Pius XI'],
    summary: 'Marking forty years since Rerum Novarum amid the Great Depression, Pope Pius XI’s encyclical Quadragesimo Anno formally articulated “subsidiarity”—a pillar of modern Catholic social ethics.',
    context: 'Released on May 15 and studied across Europe and America throughout late May 1931 as fascism and communism swallowed civic life, Pius XI taught that larger institutions (especially the state) must never crush smaller communities—families, parishes, guilds, and local associations—but rather support them.',
    relevance: 'Subsidiarity remains one of the Catholic Church’s wisest gifts to modern democracy, protecting family autonomy and local community vitality against both bureaucratic overreach and market neglect.',
    reel: 'Illustrate concentric golden rings—family, parish, town, nation—showing how subsidiarity strengthens society from the ground up.'
  },
  {
    m: 5, d: 24, y: 1814, cat: 'Marian & Miracles',
    title: 'Pope Pius VII Enters Rome Freed from Napoleon, Instituting Mary Help of Christians',
    loc: 'Rome, Italy',
    figs: ['Pope Pius VII', 'Napoleon Bonaparte'],
    summary: 'After five years as Napoleon’s captive in France, Pope Pius VII returned triumphantly to Rome on May 24, 1814 and established the Feast of Our Lady, Help of Christians in thanksgiving.',
    context: 'When Napoleon annexed Rome and arrested Pius VII in 1809, the emperor sneered that papal excommunication wouldn’t make muskets fall from his soldiers’ hands—yet three years later his Grand Army froze in Russia and collapsed. Pius VII credited Rome’s liberation to Mary’s intercession, later championed worldwide by St. John Bosco.',
    relevance: 'Today May 24 is also the annual World Day of Prayer for the Church in China (instituted by Benedict XVI in 2007), uniting Catholics worldwide in solidarity with faithful Chinese believers.',
    reel: 'Contrast Napoleon’s fallen imperial eagle with a luminous Marian banner flying above Rome and Sheshan Basilica in Shanghai.'
  },
  {
    m: 5, d: 25, y: 735, cat: 'Sacred Art & Culture',
    title: 'Death of St. Bede the Venerable, Father of English History and “AD” Dating',
    loc: 'Jarrow Monastery, Northumbria, England',
    figs: ['St. Bede the Venerable'],
    summary: 'Dictating the final sentence of his English translation of St. John’s Gospel on Ascension Eve, monk-scholar St. Bede died after popularizing the Anno Domini (“Year of Our Lord”) calendar system.',
    context: 'Rarely traveling more than a few miles from Wearmouth-Jarrow Abbey, Bede mastered Scripture, astronomy, tidal science, and historiography, authoring the Ecclesiastical History of the English People. His adoption of Dionysius Exiguus’s “AD” chronology centered all human time around the Birth of Jesus Christ.',
    relevance: 'St. Bede—the only English-born Doctor of the Church—shows how joyful scholarship inside a quiet monastery can reshape how the entire world measures history.',
    reel: 'Show a quill pen finishing the last line of John’s Gospel by candlelight beside an early timeline anchored on “Anno Domini.”'
  },
  {
    m: 5, d: 26, y: 1595, cat: 'Saints & Martyrs',
    title: 'Death of St. Philip Neri, the Joyful “Second Apostle of Rome”',
    loc: 'Rome, Italy',
    figs: ['St. Philip Neri', 'Giovanni Pierluigi da Palestrina'],
    summary: 'Beloved Roman humorist, mystic, and founder of the Oratory St. Philip Neri died after winning cynical Renaissance Rome back to Christ through laughter, music, confession, and the Seven Churches walk.',
    context: 'Rather than scolding Rome’s restless youth and corrupt courtiers, Philip gathered them for informal scripture talks, Palestrina’s sacred music (birthing the musical “oratorio”), hospital visits, and joyful picnics—even shaving half his beard or wearing odd hats to puncture pride. During Pentecost 1544, a globe of fire mystically enlarged his heart.',
    relevance: 'St. Philip Neri’s famous motto—“A joyful heart is more easily made perfect than a downcast one”—proves that authentic holiness radiates warmth, humor, and human freedom.',
    reel: 'Show sunny Roman piazzas, Palestrina’s choral score, and St. Philip’s playful joy winning hearts across the Eternal City.'
  },
  {
    m: 5, d: 27, y: 597, cat: 'Missions & Orders',
    title: 'St. Augustine of Canterbury Converts King Æthelberht of Kent',
    loc: 'Canterbury, England',
    figs: ['St. Augustine of Canterbury', 'St. Bertha of Kent', 'King Æthelberht'],
    summary: 'Sent by Pope St. Gregory the Great and welcomed by Christian Queen St. Bertha, Benedictine missionary St. Augustine won King Æthelberht to Baptism around Pentecost 597, planting the See of Canterbury.',
    context: 'Marching onto the Isle of Thanet carrying a silver cross and painted icon of Christ while chanting litanies, forty Roman monks peacefully evangelized Kent without coercion—relying on Gregory the Great’s wise counsel to baptize noble local customs rather than destroy them.',
    relevance: 'St. Augustine of Canterbury’s gentle, patient mission shows how faithful lay spouses (like Queen Bertha) and respectful missionaries together open entire nations to the Gospel.',
    reel: 'Follow forty monks carrying a silver processional cross across the sunlit chalk cliffs of Kent toward Canterbury.'
  },
  {
    m: 5, d: 28, y: 1981, cat: 'Saints & Martyrs',
    title: 'Death of Blessed Cardinal Stefan Wyszyński, Primate of the Millennium',
    loc: 'Warsaw, Poland',
    figs: ['Blessed Stefan Wyszyński', 'Pope St. John Paul II'],
    summary: 'Just fifteen days after the shooting of his spiritual protégé John Paul II, Polish Cardinal Stefan Wyszyński died after leading Poland’s Church through three decades of Communist repression.',
    context: 'Arrested and imprisoned for three years by the Stalinist regime after declaring “Non possumus!” (“We cannot!”) to state control of the Church, Wyszyński launched the Great Novena preparing Poland for its Christian millennium in 1966—forging the spiritual resilience that birthed the Solidarity movement.',
    relevance: 'Beatified in 2021, Wyszyński’s unbreakable calm proves that prayer, Marian consecration, and moral courage outlast every authoritarian system.',
    reel: 'Show the Jasna Góra icon of the Black Madonna carried across Poland during Wyszyński’s Great Novena.'
  },
  {
    m: 5, d: 29, y: 1453, cat: 'Church & World',
    title: 'Fall of Constantinople and Final Christian Liturgy in Hagia Sophia',
    loc: 'Constantinople (Istanbul)',
    figs: ['Emperor Constantine XI Palaiologos', 'Cardinal Isidore of Kiev'],
    summary: 'Hours before Ottoman forces breached the Theodosian Walls, Catholic and Orthodox Christians prayed together inside Hagia Sophia in its final Christian liturgy after more than a thousand years.',
    context: 'Ending the Byzantine Empire, the fall of Constantinople sent shockwaves across Christendom and drove waves of Greek scholars westward to Italy—bringing ancient biblical and classical Greek manuscripts that accelerated Renaissance scholarship and Scripture studies.',
    relevance: 'That solemn last vigil inside Hagia Sophia reminds Christians East and West how fragile historic Christian civilizations are—and how deeply our shared roots bind us together.',
    reel: 'Evoke candlelight flickering beneath the vast golden dome of Hagia Sophia as bells ring one final time at dawn.'
  },
  {
    m: 5, d: 30, y: 1431, cat: 'Saints & Martyrs',
    title: 'Martyrdom of St. Joan of Arc at the Stake in Rouen',
    loc: 'Rouen, France',
    figs: ['St. Joan of Arc'],
    summary: 'Bound to the stake at age nineteen in Rouen’s marketplace, St. Joan of Arc asked a friar to hold a cross high before her eyes and cried “Jesus!” with her dying breath.',
    context: 'Interrogated without legal counsel for months by hostile judges, the illiterate teenager stunned theologians with answers like “If I am not in God’s grace, may God put me there; if I am, may God keep me there.” Even an English soldier present wept, “We are lost; we have burned a saint.”',
    relevance: 'Joan’s final gaze fixed solely on the crucifix reminds believers that courage is not the absence of fear, but keeping one’s eyes locked on Jesus in the fire.',
    reel: 'Focus on a simple wooden cross lifted against glowing orange embers as Joan’s immortal answer about grace appears.'
  },
  {
    m: 5, d: 31, y: 1922, cat: 'Marian & Miracles',
    title: 'Foundation Legacy of Mary Mediatrix and Visitation Devotion',
    loc: 'Vatican City & Rome',
    figs: ['Pope St. Paul VI', 'Blessed Virgin Mary', 'St. Elizabeth'],
    summary: 'Celebrated worldwide on May 31 since the 1969 liturgical renewal, the Feast of the Visitation crowns the Month of Mary by honoring Mary’s haste to serve Elizabeth carrying the unborn Jesus.',
    context: 'Originally instituted for July 2 by Pope Urban VI in 1389 to pray for healing the Great Western Schism, the Visitation was placed on May 31 to bridge the Annunciation and the Nativity of St. John the Baptist—when the unborn John leapt for joy at the sound of Mary’s voice.',
    relevance: 'Mary’s Visitation makes her the first living tabernacle and first missionary in Christian history, modeling how encountering Christ always sends us “in haste” to serve others.',
    reel: 'Show sunlit Judean hills as Mary ascends toward Ein Karem, paired with the soaring poetry of the Magnificat.'
  },

  // ===================== JUNE (30 days) =====================
  {
    m: 6, d: 1, y: 165, cat: 'Councils & Doctrine',
    title: 'Martyrdom of St. Justin Martyr, First Great Christian Philosopher and Apologist',
    loc: 'Rome, Italy',
    figs: ['St. Justin Martyr'],
    summary: 'Pagan philosopher converted by witnessing martyrs’ peace, St. Justin was beheaded in Rome after writing the earliest surviving detailed eyewitness description of Sunday Catholic Mass.',
    context: 'Wearing his philosopher’s cloak in Rome, Justin addressed his First Apology directly to Emperor Antoninus Pius around 155 AD—explaining that Christians gather on Sunday to read Scripture, hear a homily, exchange the kiss of peace, and receive consecrated bread and wine which “is the Flesh and Blood of that Jesus who was made flesh.”',
    relevance: 'Justin’s 155 AD description matches the structure of every Catholic Mass celebrated this Sunday—proving the unbroken continuity of Catholic worship straight back to the second century.',
    reel: 'Place St. Justin’s 155 AD eyewitness text side by side with the Liturgy of the Word and Eucharist at Mass today.'
  },
  {
    m: 6, d: 2, y: 177, cat: 'Saints & Martyrs',
    title: 'Martyrdom of St. Blandina and the Martyrs of Lyon',
    loc: 'Lyon, Gaul (France)',
    figs: ['St. Blandina', 'St. Pothinus', 'St. Irenaeus'],
    summary: 'Young enslaved Christian girl St. Blandina outlasted a full day of Roman arena tortures, repeating “I am a Christian, and we do nothing evil,” strengthening forty-seven fellow martyrs of Lyon.',
    context: 'Preserved in a moving eyewitness letter to the churches of Asia quoted by Eusebius, the Lyon persecution claimed ninety-year-old Bishop Pothinus and frail slave girl Blandina—whose Christlike serenity on a stake reminded onlookers of the Crucified Lord Himself. St. Irenaeus succeeded Pothinus as bishop.',
    relevance: 'Blandina reveals the Gospel’s stunning reversal of worldly power: in Christ, the most marginalized person in the Roman Empire became the mightiest spiritual pillar in the arena.',
    reel: 'Contrast stone arches of the Roman amphitheater in Lyon with Blandina’s quiet, unbreakable confession of faith.'
  },
  {
    m: 6, d: 3, y: 1886, cat: 'Saints & Martyrs',
    title: 'Martyrdom of St. Charles Lwanga and the Uganda Martyrs at Namugongo',
    loc: 'Namugongo, Uganda',
    figs: ['St. Charles Lwanga', 'St. Kizito', 'King Mwanga II'],
    summary: 'Led by royal page chief St. Charles Lwanga, young Ugandan Catholic converts—including fourteen-year-old St. Kizito—were burned alive at Namugongo for refusing King Mwanga II’s immoral demands.',
    context: 'Having baptized the youngest pages secretly the night before their arrest, twenty-five-year-old Charles Lwanga walked thirty-seven miles to Namugongo singing hymns. Canonized in 1964 by Pope St. Paul VI—who later became the first pope to visit Africa—their sacrifice launched an explosion of vibrant African Catholicism.',
    relevance: 'Every June 3, millions walk hundreds of miles to Namugongo Shrine, honoring young African heroes who chose purity, dignity, and Christ over royal favor and fear of death.',
    reel: 'Show glowing red earth roads of Uganda leading toward Namugongo Basilica filled with singing pilgrims.'
  },
  {
    m: 6, d: 4, y: 1944, cat: 'Church & World',
    title: 'Liberation of Rome Preserves the Eternal City and Vatican Refuges',
    loc: 'Rome, Italy',
    figs: ['Pope Pius XII'],
    summary: 'Allied forces entered Rome peacefully without street-to-street destruction, sparing historic basilicas and liberating thousands of Jews and refugees sheltered inside Roman convents and Vatican properties.',
    context: 'After nine agonizing months of Nazi occupation—during which Pius XII quietly authorized over 150 religious houses, monasteries, and Castel Gandolfo to shelter persecuted Jews and fugitives—crowds surged into St. Peter’s Square on June 5 to thank the pope for his tireless diplomacy to keep Rome an “open city.”',
    relevance: 'The peaceful liberation of Rome highlights the quiet courage of countless priests, nuns, and laypeople who risked execution behind convent walls to protect innocent neighbors.',
    reel: 'Show jubilant Roman crowds gathering beneath St. Peter’s balcony in June 1944 after months of wartime darkness.'
  },
  {
    m: 6, d: 5, y: 754, cat: 'Missions & Orders',
    title: 'Martyrdom of St. Boniface, Apostle of Germany',
    loc: 'Dokkum, Frisia (Netherlands)',
    figs: ['St. Boniface'],
    summary: 'Seventy-nine-year-old English Benedictine missionary St. Boniface died holding a Gospel book over his head as pagan raiders attacked his confirmation camp in Frisia.',
    context: 'Famous earlier for felling the pagan Sacred Oak of Thor at Geismar in 723 and building a chapel from its timber, Boniface spent forty years organizing the Church across Germany, reforming Frankish clergy, and binding northern Europe firmly to the See of Peter.',
    relevance: 'Boniface’s pierced Gospel codex—still preserved in Fulda Cathedral—testifies that evangelizing whole cultures takes decades of fearless patience, scholarship, and willingness to pour out one’s life.',
    reel: 'Show the actual ancient sword-slashed codex of St. Boniface preserved at Fulda alongside misty German oak forests.'
  },
  {
    m: 6, d: 6, y: 1134, cat: 'Missions & Orders',
    title: 'Death of St. Norbert of Xanten, Founder of the Norbertines and Defender of the Eucharist',
    loc: 'Magdeburg, Germany',
    figs: ['St. Norbert of Xanten'],
    summary: 'Former worldly courtier turned austere preacher St. Norbert died as Archbishop of Magdeburg after founding the Premonstratensian Canons and defeating anti-Eucharistic heresy in Antwerp.',
    context: 'Thrown from his horse by a lightning bolt in 1115, Norbert underwent a radical conversion, founded the white-habited Norbertines at Prémontré in 1120, and restored fervent belief in the Real Presence across Antwerp after the heretic Tanchelm had led thousands away from the Mass.',
    relevance: 'Nine centuries later, Norbertine abbeys continue uniting solemn liturgical beauty with active parish preaching—a living witness to Eucharistic revival.',
    reel: 'Contrast a sudden storm bolt in medieval Rhineland with white-robed Norbertine canons chanting before a golden monstrance.'
  },
  {
    m: 6, d: 7, y: 1929, cat: 'Church & World',
    title: 'Ratification of the Lateran Treaty Formally Creates Vatican City State',
    loc: 'Vatican City',
    figs: ['Pope Pius XI', 'Cardinal Pietro Gasparri'],
    summary: 'Exchange of ratifications in the Vatican brought the Lateran Treaty legally into force, formally establishing the independent sovereign State of Vatican City.',
    context: 'Signed on February 11 and ratified on June 7, 1929, the pact ended fifty-nine years of diplomatic rupture between the Holy See and Italy while securing the tiny sovereign enclave of St. Peter’s Basilica, the Apostolic Palace, and the Vatican Museums as neutral papal territory.',
    relevance: 'The June 7 ratification ensures that the Holy See maintains an independent diplomatic voice at the United Nations and across 180+ nations advocating peace and human rights.',
    reel: 'Display the historic red-wax-sealed Lateran ratification book beside an aerial dawn view of Vatican City’s walls.'
  },
  {
    m: 6, d: 8, y: 632, cat: 'Church & World',
    title: 'Eastern Christian World Enters a New Historical Era with the Rise of Islam',
    loc: 'Arabia & the Levant',
    figs: ['St. Sophronius of Jerusalem', 'St. John of Damascus'],
    summary: 'The historical watershed of June 8, 632 reshaped the Mediterranean world, ushering ancient Christian communities in Jerusalem, Antioch, and Alexandria into centuries of endurance and theological dialogue.',
    context: 'Within decades, three of the five ancient Christian patriarchates—Jerusalem, Antioch, and Alexandria—came under Islamic rule, prompting towering Catholic-Orthodox thinkers like St. John of Damascus to write the earliest nuanced theological works engaging Islam while keeping Eastern Christian worship alive.',
    relevance: 'Remembering this turning point deepens appreciation for Middle Eastern Christians who have preserved apostolic faith, liturgy, and dialogue across fourteen centuries of history.',
    reel: 'Pan across ancient stone monasteries in the Judean desert like Mar Saba where St. John of Damascus wrote and prayed.'
  },
  {
    m: 6, d: 9, y: 597, cat: 'Missions & Orders',
    title: 'Death of St. Columba of Iona, Apostle of Scotland and Scribe of Celtic Christianity',
    loc: 'Isle of Iona, Scotland',
    figs: ['St. Columba (Colum Cille)'],
    summary: 'Irish exile and abbot St. Columba died before the altar of Iona Abbey after copying hundreds of Gospel manuscripts and lighting the flame of Christianity across Scotland and northern Britain.',
    context: 'Sailing in a leather coracle from Ireland to remote Iona in 563, Columba turned a windswept Hebridean island into one of early medieval Europe’s greatest centers of sacred art, Latin and Gaelic poetry, and missionary sending—giving birth later to Lindisfarne and the Book of Kells tradition.',
    relevance: 'Columba’s poetic love for Scripture, sea, sky, and missionary adventure shows that the Gospel awakens wonder for all creation.',
    reel: 'Sweep across turquoise waves lapping the granite shores of Iona toward its ancient stone Celtic high crosses.'
  },
  {
    m: 6, d: 10, y: 1190, cat: 'Church & World',
    title: 'Drowning of Emperor Frederick Barbarossa Alters the Third Crusade',
    loc: 'Saleph River, Cilicia (modern Turkey)',
    figs: ['Emperor Frederick I Barbarossa'],
    summary: 'Holy Roman Emperor Frederick Barbarossa drowned unexpectedly crossing the icy Saleph River en route to Jerusalem, dramatically weakening the Third Crusade and reminding Europe of mortal fragility.',
    context: 'Leading Europe’s largest Crusader army overland after reconciling with the papacy following decades of bitter imperial-papal conflict, the sixty-seven-year-old emperor’s sudden death fractured his forces—leaving King Richard I and Philip II to continue by sea.',
    relevance: 'Even the mightiest earthly empire can vanish in a single river crossing—a sobering historical echo of Scripture’s wisdom to place our ultimate trust in God, not princes.',
    reel: 'Show fast-moving Anatolian mountain waters beside medieval illuminated banners of the Third Crusade.'
  },
  {
    m: 6, d: 11, y: 61, cat: 'Missions & Orders',
    title: 'Feast and Witness of St. Barnabas, “Son of Encouragement” Who Championed St. Paul',
    loc: 'Salamis, Cyprus',
    figs: ['St. Barnabas the Apostle', 'St. Paul', 'St. Mark'],
    summary: 'Honored on June 11, Levitical convert St. Barnabas sold his field for the poor, vouched for a distrusted newly converted Saul of Tarsus, and gave young John Mark a second chance.',
    context: 'When Jerusalem’s apostles feared that Saul’s conversion was a trap, Barnabas stepped forward, took him by the hand, and brought him to Antioch—where disciples were first called “Christians.” Later he sailed to Cyprus with Mark, where tradition records his martyrdom by stoning at Salamis.',
    relevance: 'Every parish needs a Barnabas: the encourager who sees Christ’s potential in people others have written off and builds bridges where suspicion reigns.',
    reel: 'Trace St. Barnabas’s sea voyage from Antioch to sunlit Cyprus, highlighting his quiet courage in standing up for Paul and Mark.'
  },
  {
    m: 6, d: 12, y: 1999, cat: 'Saints & Martyrs',
    title: 'Beatification of the 108 Polish Martyrs of World War II in Warsaw',
    loc: 'Warsaw, Poland',
    figs: ['Pope St. John Paul II', 'Blessed Michał Kozal', 'Blessed Józef Kowalski'],
    summary: 'In Warsaw’s Piłsudski Square, Pope St. John Paul II beatified 108 Polish bishops, priests, religious sisters, and laypeople murdered in Nazi concentration camps for their Catholic faith.',
    context: 'Ranging from Bishop Michał Kozal (killed at Dachau) to young Salesian priest Józef Kowalski (drowned for refusing to trample his rosary) and pregnant laywomen, the 108 martyrs bore witness to Christ’s victory over hatred in Auschwitz, Dachau, and Sachsenhausen.',
    relevance: 'Their diverse vocations—bishops, sisters, youth, and parents—show that heroic fidelity to Christ is never limited to one role in the Church.',
    reel: 'Display candlelit memorial plaques in Warsaw alongside a wooden rosary lifted in quiet triumph.'
  },
  {
    m: 6, d: 13, y: 1231, cat: 'Saints & Martyrs',
    title: 'Death of St. Anthony of Padua, “Hammer of Heretics” and Evangelical Doctor',
    loc: 'Arcella, Padua, Italy',
    figs: ['St. Anthony of Padua, O.F.M.'],
    summary: 'At just thirty-five, Portuguese Franciscan preacher St. Anthony died near Padua after mesmerizing crowds across Italy and France with Scripture-saturated sermons and miracles—canonized in less than a year.',
    context: 'Known affectionately today for finding lost items, Anthony was in his lifetime a formidable Scripture theologian appointed by St. Francis himself as the Order’s first theology teacher. When Padua’s crowds grew too huge for churches, he preached in open piazzas, ended predatory usury laws, and reconciled bitter civic enemies.',
    relevance: 'Beyond finding lost keys, St. Anthony helps modern believers recover what matters most when lost—living faith, moral courage, and deep intimacy with Scripture.',
    reel: 'Move from the majestic domes of St. Anthony’s Basilica in Padua to his famous fresco holding the Christ Child resting on the open Gospels.'
  },
  {
    m: 6, d: 14, y: 1940, cat: 'Saints & Martyrs',
    title: 'First Polish Prisoners—Including Priests and Youth—Arrive at Auschwitz',
    loc: 'Oświęcim (Auschwitz), Poland',
    figs: ['St. Maximilian Kolbe', 'St. Teresa Benedicta of the Cross'],
    summary: 'The first transport of 728 Polish political prisoners arrived at Auschwitz, launching five dark years in which Catholic saints like Maximilian Kolbe and Edith Stein would illuminate the camp with sacrificial love.',
    context: 'Initially built to break Polish intellectuals, clergy, and resistance before becoming the epicenter of the Shoah, Auschwitz witnessed unimaginable cruelty—yet also extraordinary solidarity, secret Masses using smuggled drops of wine, and Maximilian Kolbe’s exchange of his life for a married father.',
    relevance: 'Remembering June 14 honors both the millions of Jewish and Polish victims and the radiant truth that darkness can never extinguish self-giving love.',
    reel: 'Contrast iron rails disappearing into mist with a single small ray of golden light falling inside Cell 18 at Auschwitz.'
  },
  {
    m: 6, d: 15, y: 1520, cat: 'Councils & Doctrine',
    title: 'Pope Leo X Issues Exsurge Domine Addressing Forty-One Propositions of Luther',
    loc: 'Rome, Italy',
    figs: ['Pope Leo X', 'Martin Luther', 'Johann Eck'],
    summary: 'Opening with Psalm 74—“Arise, O Lord, and judge Your cause”—Pope Leo X issued Exsurge Domine, warning Martin Luther of forty-one doctrinal errors and granting sixty days to recant.',
    context: 'Crafted by a committee of papal theologians including Cardinal Cajetan and Johann Eck after the Leipzig Disputation, the bull sought to draw a clear line around Catholic teaching on sacraments, purgatory, papal authority, and grace—though political passions on all sides quickly swept Europe toward schism.',
    relevance: 'Studying 1520 honestly reminds Catholics how essential pastoral humility, transparent reform, and charitable dialogue are alongside unwavering doctrinal clarity.',
    reel: 'Show ornate Latin Renaissance typography of Exsurge Domine beside an antique bronze seal of Leo X.'
  },
  {
    m: 6, d: 16, y: 1675, cat: 'Marian & Miracles',
    title: 'Great Apparition of the Sacred Heart of Jesus to St. Margaret Mary Alacoque',
    loc: 'Paray-le-Monial, France',
    figs: ['St. Margaret Mary Alacoque', 'St. Claude La Colombière'],
    summary: 'During the Octave of Corpus Christi, Jesus revealed His burning Heart to Visitation nun St. Margaret Mary, saying, “Behold this Heart which has so loved men” and requesting the Feast of the Sacred Heart.',
    context: 'At a moment when cold Jansenist rigorism portrayed God as a stern, distant judge terrifying souls away from Communion, Christ unveiled His wounded, aflame Heart—inviting sinners back to frequent Eucharist, First Friday devotion, and loving reparation for ingratitude.',
    relevance: 'In an anxious, performance-driven world tempted to believe God is indifferent or angry, the Sacred Heart proclaims the burning personal tenderness of Jesus for every soul.',
    reel: 'Illuminate the golden apse of Paray-le-Monial Chapel focusing on classic Sacred Heart iconography radiant with warmth.'
  },
  {
    m: 6, d: 17, y: 1673, cat: 'Missions & Orders',
    title: 'Jesuit Fr. Jacques Marquette and Louis Jolliet Reach the Mississippi River',
    loc: 'Prairie du Chien, Wisconsin',
    figs: ['Fr. Jacques Marquette, S.J.', 'Louis Jolliet'],
    summary: 'Paddling birchbark canoes from Green Bay, Jesuit missionary Fr. Jacques Marquette and explorer Louis Jolliet entered the great Mississippi River—naming it “River of the Immaculate Conception.”',
    context: 'Fluent in six indigenous languages and deeply loved by the Illinois and Ottawa nations for his gentle respect, Marquette traveled 2,500 miles mapping the heartland of North America not for gold, but to share the Gospel of peace—later dying of dysentery along Lake Michigan at age thirty-seven.',
    relevance: 'Marquette’s legacy—honored in towns, universities, and a statue in the U.S. Capitol—reminds Americans how deeply Catholic missionaries shaped the earliest exploration and brotherhood of the continent.',
    reel: 'Glide over mist-covered Upper Mississippi bluffs alongside Marquette’s handwritten seventeenth-century river map.'
  },
  {
    m: 6, d: 18, y: 2015, cat: 'Popes & Magisterium',
    title: 'Release of Pope Francis’s Encyclical Laudato Si’ on Care for Our Common Home',
    loc: 'Vatican City',
    figs: ['Pope Francis', 'St. Francis of Assisi'],
    summary: 'Taking its title from St. Francis of Assisi’s Canticle of the Creatures, Pope Francis published Laudato Si’, the first papal encyclical devoted comprehensively to integral ecology and care for creation.',
    context: 'Building directly upon St. John Paul II’s call for “ecological conversion” and Benedict XVI’s link between human ecology and environmental stewardship, Laudato Si’ argues that “everything is connected”—meaning caring for the planet is inseparable from defending the unborn, the poor, and human dignity against a “throwaway culture.”',
    relevance: 'Laudato Si’ invites modern Catholics to live gratitude, simplicity, and wonder before God’s creation—rejecting both reckless exploitation and ideologies that devalue human life.',
    reel: 'Sweep across sunlit Italian hills of Assisi to roaring waterfalls and quiet gardens honoring “Brother Sun, Sister Moon.”'
  },
  {
    m: 6, d: 19, y: 1027, cat: 'Missions & Orders',
    title: 'Death of St. Romuald, Founder of the Camaldolese Hermits',
    loc: 'Val di Castro, Italy',
    figs: ['St. Romuald'],
    summary: 'Nobleman turned wandering reformer St. Romuald died alone in his cell after founding Camaldoli—blending Eastern desert solitude with Western Benedictine community life.',
    context: 'Horrified at age twenty after witnessing his father kill a relative in a duel, Romuald entered monastic life to do penance and eventually founded dozens of hermitages across Italy. His “Brief Rule” remains one of Christianity’s purest guides to interior stillness: “Sit in your cell as in paradise.”',
    relevance: 'Romuald’s call to “sit in your cell as in paradise” speaks powerfully to a hyper-restless generation struggling to sit quietly with God for even ten minutes without checking a phone.',
    reel: 'Show mist drifting through tall Tuscan silver-fir forests surrounding the white hermit cottages of Camaldoli.'
  },
  {
    m: 6, d: 20, y: 1928, cat: 'Church & World',
    title: 'Heroic Witness of Irish Catholic Emancipation Prepares the 1929 Centenary',
    loc: 'Dublin, Ireland',
    figs: ['Daniel O’Connell', 'St. Oliver Plunkett'],
    summary: 'Honoring the legacy of Daniel O’Connell’s peaceful Catholic Association, mid-June commemorates the nonviolent movement that broke centuries of penal laws against Irish and British Catholics.',
    context: 'Mobilizing millions of ordinary Irish farmers paying a “Catholic Rent” of one penny a month, lawyer Daniel O’Connell pioneered mass nonviolent political organizing—winning the 1829 Catholic Emancipation Act without shedding a drop of blood and inspiring later peaceful civil rights leaders worldwide.',
    relevance: 'O’Connell’s steadfast rejection of political violence proves that disciplined, peaceful civic action rooted in Christian conscience can dismantle entrenched injustice.',
    reel: 'Pair vintage engravings of nineteenth-century Dublin crowds with Ireland’s historic chapels reopening their doors.'
  },
  {
    m: 6, d: 21, y: 1591, cat: 'Saints & Martyrs',
    title: 'Death of St. Aloysius Gonzaga Nursing Plague Victims in Rome',
    loc: 'Rome, Italy',
    figs: ['St. Aloysius Gonzaga, S.J.', 'St. Robert Bellarmine'],
    summary: 'At age twenty-three, Italian prince turned Jesuit scholastic St. Aloysius Gonzaga died after carrying dying plague victims from Rome’s streets into hospital wards on his own shoulders.',
    context: 'Renouncing a glittering marquisate and royal court life in Madrid to join the Society of Jesus against his father’s fierce opposition, Aloysius studied under St. Robert Bellarmine. When plague struck Rome in 1591, he volunteered tirelessly in the overcrowded hospitals until contracting the fever himself.',
    relevance: 'Named patron of Catholic youth and AIDS/epidemic caregivers, Aloysius shows young men and women that true nobility is measured by sacrificial courage for the sick and forgotten.',
    reel: 'Contrast a Renaissance princely coat of arms laid down beside a simple black Jesuit cassock in plague-stricken Rome.'
  },
  {
    m: 6, d: 22, y: 431, cat: 'Councils & Doctrine',
    title: 'Council of Ephesus Proclaims Mary Theotokos (“Mother of God”)',
    loc: 'Ephesus (modern Turkey)',
    figs: ['St. Cyril of Alexandria', 'Pope St. Celestine I'],
    summary: 'The Third Ecumenical Council convened at Ephesus and solemnly defined that because Jesus Christ is one divine Person, the Virgin Mary is truly Theotokos—the Mother of God.',
    context: 'When Archbishop Nestorius argued Mary should only be called “Mother of Christ” as if dividing Jesus into two persons, St. Cyril of Alexandria backed by Pope Celestine I defended the unity of the Incarnation. That night, the joyful people of Ephesus escorted the bishops through the streets with blazing torches chanting “Theotokos!”',
    relevance: 'Every time Catholics pray “Holy Mary, Mother of God,” they defend the very heart of Christmas: the Child laid in Mary’s arms was truly Almighty God.',
    reel: 'Depict ancient marble columns of Ephesus glowing with hundreds of celebratory torches chanting “Theotokos!”'
  },
  {
    m: 6, d: 23, y: 1864, cat: 'Popes & Magisterium',
    title: 'Consecration Movement Spreads Devotion to Our Lady of Perpetual Help',
    loc: 'Rome, Italy',
    figs: ['Blessed Pope Pius IX', 'Redemptorist Missionaries'],
    summary: 'In the mid-1860s, the miraculous fifteenth-century Cretan icon of Our Lady of Perpetual Help was rediscovered in Rome and entrusted by Pius IX to the Redemptorists with the command: “Make her known throughout the world!”',
    context: 'Brought from Crete to Rome in 1499 and hidden for sixty years after Napoleon’s armies demolished San Matteo Church, the tender Byzantine icon—showing the Christ Child clinging to Mary’s hand while beholding the Archangels carrying the instruments of His Passion—soon became the most reproduced Marian icon on earth.',
    relevance: 'Every Wednesday across the Philippines, Asia, Europe, and the Americas, millions still pray the Novena to Our Mother of Perpetual Help, bringing every family sorrow under her mantle.',
    reel: 'Zoom tenderly onto the golden Cretan icon detail of the Christ Child’s loose sandal as He runs into His Mother’s arms.'
  },
  {
    m: 6, d: 24, y: 1981, cat: 'Marian & Miracles',
    title: 'Beginning of the Medjugorje Apparitions on Podbrdo Hill',
    loc: 'Medjugorje, Bosnia and Herzegovina',
    figs: ['Our Lady Queen of Peace'],
    summary: 'On the Solemnity of the Nativity of St. John the Baptist, six young villagers reported seeing Our Lady carrying the Child Jesus on rocky Podbrdo Hill, initiating a global spiritual phenomenon of prayer and conversion.',
    context: 'Over more than four decades, over forty million pilgrims have traveled to St. James Parish in Medjugorje—dubbed “the confessional of the world”—answering a call to daily Rosary, fasting, Scripture, Confession, and Eucharist. On September 19, 2024, the Vatican granted a historic Nihil Obstat recognizing its abundant spiritual fruits.',
    relevance: 'The Vatican’s 2024 Nihil Obstat confirms that Medjugorje’s enduring heart is simply the timeless Gospel invitation to peace, reconciliation, and return to the sacraments.',
    reel: 'Rise above the rocky stone path of Apparition Hill at dawn toward the white twin bell towers of St. James Parish.'
  },
  {
    m: 6, d: 25, y: 1142, cat: 'Missions & Orders',
    title: 'Death of St. William of Vercelli, Founder of Montevergine Abbey',
    loc: 'Goleto, Southern Italy',
    figs: ['St. William of Vercelli'],
    summary: 'Pilgrim-hermit St. William died after founding the great mountain sanctuary of Montevergine—creating a lasting center of Benedictine contemplation and hospitality in southern Italy.',
    context: 'Setting out barefoot at fourteen on pilgrimage to Santiago de Compostela, William later retreated to the rugged peak of Mount Partenio near Naples, where crowds of seekers drew him to establish a reformed Benedictine congregation uniting austere prayer with warm care for the poor.',
    relevance: 'William’s life reminds modern pilgrims that seeking God in solitude often equips us to become sanctuaries of refuge for weary travelers.',
    reel: 'Pan over misty southern Italian mountain slopes rising to the stone sanctuary of Montevergine.'
  },
  {
    m: 6, d: 26, y: 1975, cat: 'Saints & Martyrs',
    title: 'Death of St. Josemaría Escrivá in Rome After Spreading the Universal Call to Holiness',
    loc: 'Rome, Italy',
    figs: ['St. Josemaría Escrivá'],
    summary: 'Seconds after glancing affectionately at an image of Our Lady of Guadalupe in his study, St. Josemaría Escrivá died in Rome leaving Opus Dei active across five continents.',
    context: 'From a handful of students in 1928 Madrid through the harrowing Spanish Civil War to Rome, Escrivá spent nearly fifty years teaching laypeople that saints do not need halos or cloisters—they sanctify the world through well-done work, cheerful family life, and constant friendship with Christ.',
    relevance: 'Escrivá’s message speaks directly to professionals, parents, and students today: “Either we learn to find our Lord in ordinary, everyday life, or else we shall never find Him.”',
    reel: 'Show warm study lamplight illuminating a desk beside an image of Our Lady of Guadalupe and everyday tools of work.'
  },
  {
    m: 6, d: 27, y: 444, cat: 'Councils & Doctrine',
    title: 'Death of St. Cyril of Alexandria, Pillar of Faith and Defender of the Incarnation',
    loc: 'Alexandria, Egypt',
    figs: ['St. Cyril of Alexandria'],
    summary: 'Patriarch and Doctor of the Church St. Cyril died in Alexandria after securing the Church’s teaching at Ephesus that Christ is one divine Person and Mary is truly Mother of God.',
    context: 'Combining razor-sharp Christology with deep reverence for the Eucharist as the life-giving flesh of the Word, Cyril’s twelve anathemas and Reunion Formula of 433 laid the doctrinal foundation for the Council of Chalcedon. Pope Leo XIII named him Doctor of the Church in 1882.',
    relevance: 'Cyril’s passionate defense of Christ’s unity ensures that when we receive Communion, we truly touch the living God who took flesh for our salvation.',
    reel: 'Connect ancient Alexandrian papyrus scrolls with golden icons of Christ Pantocrator and Mary Theotokos.'
  },
  {
    m: 6, d: 28, y: 202, cat: 'Councils & Doctrine',
    title: 'Feast and Witness of St. Irenaeus of Lyon, “Doctor of Unity”',
    loc: 'Lyon, Gaul (France)',
    figs: ['St. Irenaeus of Lyon', 'St. Polycarp', 'Pope Francis'],
    summary: 'Student of St. Polycarp and Bishop of Lyon, St. Irenaeus refuted Gnosticism, championed the fourfold Gospel and apostolic succession through Rome, and declared “The glory of God is man fully alive.”',
    context: 'In his monumental Against Heresies (c. 180 AD), Irenaeus proved that authentic Christianity is not secret esoteric knowledge for elites, but the public apostolic faith handed down visibly in every church in union with Rome. Pope Francis proclaimed him the 37th Doctor of the Church—Doctor Unitatis—in 2022.',
    relevance: 'Against modern neo-Gnosticism that treats the human body as meaningless raw material, St. Irenaeus proclaims that God’s glory shines in embodied human beings fully alive in grace.',
    reel: 'Illuminate Irenaeus’s unforgettable sentence “The glory of God is man fully alive” over warm sunlit human portraits.'
  },
  {
    m: 6, d: 29, y: 67, cat: 'Saints & Martyrs',
    title: 'Traditional Roman Solemnity of the Martyrdom of Sts. Peter and Paul',
    loc: 'Rome, Italy',
    figs: ['St. Peter the Apostle', 'St. Paul the Apostle'],
    summary: 'Under Emperor Nero, the two pillars of the Church sealed their witness in Rome—Peter crucified upside down on Vatican Hill, Paul beheaded along the Ostian Way.',
    context: 'Though historically martyred likely in different years between 64 and 67 AD, the Roman Church has united Sts. Peter and Paul on June 29 since at least the year 258 (when their relics were temporarily safeguarded at the Catacombs on the Appian Way). Together their tombs anchor the two greatest basilicas of Rome.',
    relevance: 'Peter the fisherman-rock and Paul the missionary-scholar remind the Church it needs both steady institutional unity and fearless outward evangelization to thrive.',
    reel: 'Pair the sunlit dome of St. Peter’s Basilica with the golden cloister of St. Paul Outside the Walls united by crossed keys and sword.'
  },
  {
    m: 6, d: 30, y: 64, cat: 'Saints & Martyrs',
    title: 'Commemoration of the First Martyrs of the Holy Roman Church Under Nero',
    loc: 'Vatican Gardens, Rome',
    figs: ['First Roman Martyrs', 'Tacitus'],
    summary: 'Following the Great Fire of Rome in July 64 AD, Emperor Nero scapegoated the city’s Christians—turning his Vatican Gardens into a site of horrific executions that consecrated the ground of St. Peter’s.',
    context: 'Recorded even by hostile pagan historian Tacitus in his Annals, an “immense multitude” of ordinary Roman Christians—mothers, artisans, elders, and slaves—were burned as human torches or torn by beasts in Nero’s Circus. Their blood soaked the exact soil where St. Peter’s Square stands today.',
    relevance: 'Before any famous saint had a feast day, thousands of unnamed ordinary lay Christians laid down their lives in Rome—reminding us that hidden faithfulness carries the Church across every age.',
    reel: 'Pan slowly across the Egyptian obelisk standing at the center of St. Peter’s Square—the silent stone eyewitness to Nero’s circus martyrs.'
  }
];

export const Q2_HISTORY_ENTRIES: CatholicHistoryEntry[] = hydrateEntries(Q2_RAW);
