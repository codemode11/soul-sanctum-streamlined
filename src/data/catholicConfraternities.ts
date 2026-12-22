export type ConfraternityId =
  | 'holy-rosary'
  | 'brown-scapular'
  | 'miraculous-medal'
  | 'three-hail-marys';

export interface ConfraternityEnrollmentLink {
  label: string;
  organization: string;
  url: string;
}

export interface CatholicConfraternity {
  id: ConfraternityId;
  number: string;
  name: string;
  latinName: string;
  orderOrFamily: string;
  originSummary: string;
  papalApproval: string;
  feastDay: string;
  corePracticeShort: string;
  enrollmentMethodShort: string;
  bindsUnderSin: string;
  summary: string;
  historicalOrigin: string;
  benefitsOfMembership: string[];
  indulgences: {
    plenaryFeasts: string[];
    partialAndConditions: string;
  };
  howToEnrollSteps: string[];
  dailyOrWeeklyObligations: string[];
  patronSaints: string[];
  signaturePrayerTitle: string;
  signaturePrayerText: string;
  officialLinks: ConfraternityEnrollmentLink[];
}

export interface ConfraternityPrinciple {
  number: string;
  title: string;
  reference: string;
  body: string;
}

export const CONFRATERNITY_PRINCIPLES: ConfraternityPrinciple[] = [
  {
    number: '01',
    title: 'What Is a Catholic Confraternity?',
    reference: 'Code of Canon Law, Can. 298–329 · CCC 946–962',
    body: 'A confraternity (or archconfraternity when canonically empowered to aggregate local chapters worldwide) is an official spiritual association of the Catholic faithful erected by Church authority to promote devotion, charity, and mutual intercession. Rather than praying alone, members are united into a single spiritual family bound together in the Communion of Saints.'
  },
  {
    number: '02',
    title: 'Shared Spiritual Treasury of Religious Orders',
    reference: 'Communion of Saints · CCC 947–953',
    body: 'Most historic Marian confraternities are affiliated with a great religious order—such as the Dominicans, Carmelites, Vincentians, or Capuchins. Upon valid enrollment, lay members receive a lasting spiritual participation in the Masses, Divine Office, penances, and good works offered every day by thousands of religious and fellow members across the globe.'
  },
  {
    number: '03',
    title: 'Commitments of Love, Never Under Pain of Sin',
    reference: 'Traditional Confraternity Statutes',
    body: 'The prayer practices of these Marian confraternities never bind under pain of mortal or venial sin. If you miss a weekly Rosary, forget an evening prayer, or temporarily cannot wear a sacramental, no sin is committed—you simply forfeit the particular spiritual merit for that period and resume with peace and confidence in Our Lady.'
  },
  {
    number: '04',
    title: 'How to Gain Plenary Indulgences Properly',
    reference: 'Enchiridion Indulgentiarum · CCC 1471–1479',
    body: 'Every Plenary Indulgence attached to confraternity feast days requires the Church’s usual conditions: (1) Sacramental Confession (within about 20 days before or after), (2) reception of Holy Communion, (3) prayer for the intentions of the Supreme Pontiff (e.g., one Our Father and one Hail Mary), and (4) complete detachment from all sin, even venial sin. If detachment is imperfect, a Partial Indulgence is still gained.'
  }
];

export const CATHOLIC_CONFRATERNITIES: CatholicConfraternity[] = [
  {
    id: 'holy-rosary',
    number: '01',
    name: 'Confraternity of the Most Holy Rosary',
    latinName: 'Confraternitas Sanctissimi Rosarii',
    orderOrFamily: 'Order of Preachers (Dominicans)',
    originSummary: 'Promulgated by Bl. Alanus de Rupe (1470) & First Charter at Cologne (1475)',
    papalApproval: 'Approved by Sixtus IV (1478), St. Pius V, and reorganized by Pope Leo XIII in Ubi Primum (1898)',
    feastDay: 'October 7 — Our Lady of the Rosary',
    corePracticeShort: '15 decades of the Rosary per week (3 chaplets)',
    enrollmentMethodShort: 'Free name inscription in an official Dominican register',
    bindsUnderSin: 'Does not bind under pain of sin',
    summary:
      'An international spiritual association governed by the Master of the Order of Preachers (Dominicans) uniting hundreds of thousands of Catholics worldwide who pray the Rosary for one another and share in the spiritual treasury of the entire Dominican family.',
    historicalOrigin:
      'Rooted in the Dominican preaching of the Rosary and organized by Blessed Alanus de Rupe in 1470 and Fr. Jacob Sprenger, OP, at Cologne in 1475, the Confraternity of the Most Holy Rosary became one of the most cherished associations in Catholic history. Pope Leo XIII called it the “Confraternity of Confraternities” in his 1898 apostolic constitution Ubi Primum, entrusting its canonical oversight exclusively to the Order of Preachers. St. Louis de Montfort urged every devotee of Mary to join so that each individual Rosary would be multiplied by the prayers of the entire global brotherhood.',
    benefitsOfMembership: [
      'Special maternal protection and advocacy of the Blessed Virgin Mary throughout life and at the decisive hour of death.',
      'Direct participation in the prayers, Rosaries, and good works of hundreds of thousands of Confraternity members around the world—who pray every week for your intentions just as you pray for theirs.',
      'A permanent share in all the Masses, Divine Office, penances, preaching, and spiritual merits of the entire Dominican Order (friars, cloistered nuns, apostolic sisters, and lay Dominicans).',
      'Continued spiritual remembrance after death: deceased members continue to share in the suffrages, Masses, and Rosaries offered by the Confraternity and the Order of Preachers.',
      'Plenary Indulgences granted on the day of enrollment and on seven major liturgical solemnities and feasts of Our Lord and Our Lady throughout the year.'
    ],
    indulgences: {
      plenaryFeasts: [
        'Day of Enrollment in the Confraternity',
        'Christmas Day (December 25)',
        'Presentation of the Lord (February 2)',
        'Annunciation of the Lord (March 25)',
        'Easter Sunday',
        'Assumption of the Blessed Virgin Mary (August 15)',
        'Our Lady of the Rosary (October 7)',
        'Immaculate Conception (December 8)'
      ],
      partialAndConditions:
        'Plenary indulgences are gained under the usual conditions (Sacramental Confession, Holy Communion, prayer for the Pope’s intentions, and freedom from attachment to all sin). In addition, any member (or faithful Catholic) gains a Plenary Indulgence when praying five continuous decades of the Rosary in a church, public oratory, family, or religious community.'
    },
    howToEnrollSteps: [
      'Enroll freely by submitting your full Christian name to an official Dominican Rosary Confraternity center (such as the Rosary Center in Portland, Oregon, or a canonically erected Dominican parish register).',
      'Only living Catholics may be inscribed in the register (deceased loved ones cannot be enrolled, though you may always offer your Rosaries for their souls).',
      'Keep your enrollment certificate or record the date of inscription so you may gain the Plenary Indulgence on the day of enrollment.'
    ],
    dailyOrWeeklyObligations: [
      'Strive to pray the traditional fifteen decades of the Rosary (Joyful, Sorrowful, and Glorious Mysteries) each week, divided across the days in whatever manner suits your state in life (the Luminous Mysteries may also be prayed devotionally).',
      'Include the intentions of all fellow Confraternity members—living and deceased—when offering your weekly Rosaries.',
      'Remember that this commitment is a bond of filial love and never binds under pain of mortal or venial sin.'
    ],
    patronSaints: [
      'St. Dominic de Guzmán',
      'Bl. Alanus de Rupe',
      'St. Pius V',
      'St. Louis-Marie Grignion de Montfort',
      'Pope Leo XIII'
    ],
    signaturePrayerTitle: 'Confraternity Offering of the Holy Rosary',
    signaturePrayerText:
      'O Queen of the Most Holy Rosary, I unite my prayers today with the entire Dominican Order and with every member of the Confraternity of the Most Holy Rosary throughout the world. Accept these decades in honor of the mysteries of Jesus and Mary, for the conversion of sinners, the sanctification of all members living and deceased, and the triumph of the Immaculate Heart. Amen.',
    officialLinks: [
      {
        label: 'Enroll Online — The Rosary Center (Dominican Fathers)',
        organization: 'Western Dominican Province · Official Register',
        url: 'https://rosarycenter.org/enroll-in-the-rosary-confraternity'
      },
      {
        label: 'Confraternity of the Most Holy Rosary (UK / Europe)',
        organization: 'Dominican Order · Official Portal',
        url: 'https://rosaryconfraternity.org/'
      }
    ]
  },
  {
    id: 'brown-scapular',
    number: '02',
    name: 'Confraternity of the Brown Scapular',
    latinName: 'Confraternitas Beatissimae Virginis Mariae de Monte Carmelo',
    orderOrFamily: 'Carmelite Order (O.Carm. & O.C.D.)',
    originSummary: 'Traditional Carmelite heritage of St. Simon Stock (July 16, 1251)',
    papalApproval: 'Confirmed by Clement VII, Paul V, St. Pius X (1910), Pius XII (1950), and St. John Paul II (2001)',
    feastDay: 'July 16 — Our Lady of Mount Carmel',
    corePracticeShort: 'Wear the Brown Scapular continuously, live chastity & daily prayer',
    enrollmentMethodShort: 'One-time investiture by a Catholic priest or authorized deacon',
    bindsUnderSin: 'Does not bind under pain of sin',
    summary:
      'The ancient Marian confraternity affiliating the lay faithful to the Carmelite Order through the reception and devout wearing of the Brown Scapular of Our Lady of Mount Carmel—a silent garment of Marian consecration, protection, and contemplation.',
    historicalOrigin:
      'According to Carmelite tradition, on July 16, 1251, Our Lady appeared to St. Simon Stock in Cambridge, England, holding the Brown Scapular and promising her maternal protection to all who wear it faithfully in union with Christ. Over seven centuries, Popes and Doctors of the Church—including St. Teresa of Avila, St. John of the Cross, St. Thérèse of Lisieux, St. Alphonsus Liguori, St. John Bosco, and St. John Paul II—have worn the Brown Scapular as a miniature Carmelite habit signifying total belonging to Mary and commitment to the Gospel.',
    benefitsOfMembership: [
      'Full spiritual affiliation with the worldwide Carmelite Family: enrolled members share in all the Masses, contemplative prayers, penances, and good works of Carmelite friars, cloistered nuns, and lay Carmelites.',
      'The Carmelite Scapular Promise: Our Lady’s enduring maternal pledge of protection in spiritual peril and grace of final perseverance for those who faithfully wear the Scapular and live a Christian life (“Whosoever dies clothed in this shall not suffer eternal fire”).',
      'The Sabbatine Privilege: Traditional assurance of Mary’s special motherly intercession for swift deliverance from Purgatory for those who wear the Scapular, observe chastity according to their state in life, and recite the Little Office of the Blessed Virgin Mary (or, with a priest’s commutation, the daily Rosary).',
      'A continuous silent prayer: simply wearing the blessed Scapular day and night serves as an unspoken act of love, consecration, and trust in Our Lady.',
      'Plenary Indulgences on the day of investiture and on seven great Carmelite feast days each year, plus Partial Indulgences for devout use.'
    ],
    indulgences: {
      plenaryFeasts: [
        'Day of Investiture / Enrollment',
        'St. Simon Stock (May 16)',
        'Our Lady of Mount Carmel (July 16)',
        'St. Elijah the Prophet (July 20)',
        'St. Thérèse of the Child Jesus (October 1)',
        'St. Teresa of Jesus / Avila (October 15)',
        'All Carmelite Saints (November 14)',
        'St. John of the Cross (December 14)'
      ],
      partialAndConditions:
        'Plenary indulgences require the usual conditions (Confession, Holy Communion, prayer for the Pope’s intentions, and detachment from sin). A Partial Indulgence is granted to those who devoutly use or kiss a blessed Scapular as an act of faith and love toward Our Lady.'
    },
    howToEnrollSteps: [
      'Obtain a traditional Brown Scapular made of two rectangular pieces of 100% brown woven wool connected by two strings (the image on the cloth is optional; the wool itself is essential for the first investiture).',
      'Ask any Catholic priest (or a deacon delegated with the faculty) to enroll you using the official Rite of Blessing and Enrollment in the Brown Scapular of Our Lady of Mount Carmel.',
      'Enrollment is performed once in a lifetime: when a scapular wears out, you may replace it with a new woolen scapular without needing re-enrollment or re-blessing (for a serious reason, a blessed Scapular Medal may be substituted per St. Pius X).',
      'Where possible, record your name in a parish or Carmelite Confraternity register.'
    ],
    dailyOrWeeklyObligations: [
      'Wear the Brown Scapular continuously around the neck—day and night—as a sign of consecration to Mary and fidelity to Christ.',
      'Live chastity faithfully according to your state in life (single, married, or consecrated).',
      'Maintain a daily habit of prayer—such as the Little Office of the Blessed Virgin Mary, the Liturgy of the Hours, the daily Rosary (when commuted by the enrolling priest), or daily meditation and Scripture reading.'
    ],
    patronSaints: [
      'St. Simon Stock',
      'St. Teresa of Avila',
      'St. John of the Cross',
      'St. Thérèse of Lisieux',
      'St. John Paul II'
    ],
    signaturePrayerTitle: 'Flos Carmeli — Prayer of St. Simon Stock',
    signaturePrayerText:
      'O beautiful Flower of Carmel, most fruitful Vine, Splendor of Heaven, holy and singular, who brought forth the Son of God, still ever remaining a pure Virgin: assist us in our necessity. O Star of the Sea, help and protect us! Show us that you are our Mother. Receive us into the spiritual family of Carmel, and keep us faithful to Christ until our final breath. Amen.',
    officialLinks: [
      {
        label: 'Order of Carmelites — Official Scapular Guide',
        organization: 'Carmelites · Province of the Most Pure Heart of Mary',
        url: 'https://carmelites.net/'
      }
    ]
  },
  {
    id: 'miraculous-medal',
    number: '03',
    name: 'Confraternity of the Miraculous Medal',
    latinName: 'Consociatio Beatae Mariae Virginis a Numismate Miraculoso',
    orderOrFamily: 'Vincentian Family (Congregation of the Mission & Daughters of Charity)',
    originSummary: 'Apparitions to St. Catherine Labouré at Rue du Bac, Paris (November 27, 1830)',
    papalApproval: 'Canonically established by Pope St. Pius X in the brief Dilectus Filius (July 8, 1909)',
    feastDay: 'November 27 — Our Lady of the Miraculous Medal',
    corePracticeShort: 'Wear the blessed Miraculous Medal & pray its invocation daily',
    enrollmentMethodShort: 'Free enrollment through an official Association of the Miraculous Medal center',
    bindsUnderSin: 'Does not bind under pain of sin',
    summary:
      'Known canonically as the Association of the Miraculous Medal (AMM), this worldwide Vincentian confraternity unites the faithful who wear the blessed Miraculous Medal with confidence, invoke Mary conceived without sin, and share in perpetual novenas and Vincentian charitable works.',
    historicalOrigin:
      'On November 27, 1830, in the chapel of the Daughters of Charity on Rue du Bac in Paris, the Blessed Virgin Mary appeared to St. Catherine Labouré standing upon a globe with rays of brilliant light streaming from her hands—symbolizing the graces she pours out upon those who ask. Framed around her were the golden words: “O Mary, conceived without sin, pray for us who have recourse to thee.” Mary commanded that a medal be struck upon this model. After countless documented conversions and healings—including the dramatic conversion of Alphonse Ratisbonne in 1842—Pope St. Pius X canonically erected the Association of the Miraculous Medal in 1909 under the Superior General of the Vincentian Fathers.',
    benefitsOfMembership: [
      'Our Lady’s direct promise of abundant graces: “All who wear it will receive great graces; they should wear it around the neck. Graces will abound for persons who wear it with confidence.”',
      'Remembrance in daily Masses and Perpetual Novenas offered at the National Shrine of Our Lady of the Miraculous Medal (Perryville, Missouri), the Central Association Shrine (Philadelphia), and the Motherhouse Chapel at Rue du Bac in Paris.',
      'Spiritual participation in the prayers, apostolic missions, and works of mercy toward the poor carried out worldwide by the Congregation of the Mission (Vincentian priests and brothers) and the Daughters of Charity.',
      'Powerful spiritual aid for the conversion of hardened sinners and peace of soul in illness, temptation, and trial—treasured by St. Maximilian Kolbe, who distributed the Medal as his instrument of grace.',
      'Plenary Indulgences on key Marian and Vincentian feast days when fulfilled under the Church’s usual conditions.'
    ],
    indulgences: {
      plenaryFeasts: [
        'Feast of Our Lady of the Miraculous Medal (November 27)',
        'Feast of St. Catherine Labouré (November 28)',
        'Solemnity of the Immaculate Conception (December 8)',
        'Feast of St. Vincent de Paul (September 27)',
        'Feast of St. Louise de Marillac (March 15)'
      ],
      partialAndConditions:
        'Plenary indulgences are gained under the usual conditions (Confession, Holy Communion, prayer for the Pope’s intentions, and detachment from sin) when visiting an affiliated shrine/chapel or fulfilling the Association’s feast-day devotions. Wearing a blessed medal devoutly and reciting the aspiration carries a Partial Indulgence.'
    },
    howToEnrollSteps: [
      'Have a Miraculous Medal blessed by a Catholic priest or deacon (any priest may bless it using the Church’s blessing for medals or the traditional Vincentian blessing).',
      'Register your name freely with an official Association of the Miraculous Medal center (such as the National Shrine in Perryville, MO, or the Central Association in Philadelphia, PA).',
      'Wear the blessed Miraculous Medal around your neck with childlike confidence in Our Lady’s intercession (you may also enroll living or deceased loved ones in the Shrine’s Perpetual Novena of Masses).'
    ],
    dailyOrWeeklyObligations: [
      'Wear the blessed Miraculous Medal devoutly around the neck (or keep it reverently on your person).',
      'Recite daily—and especially in moments of need or temptation—the aspiration given by Our Lady: “O Mary, conceived without sin, pray for us who have recourse to thee.”',
      'Cultivate devotion to the Immaculate Conception and practice tangible works of charity toward the poor and forgotten in the spirit of St. Vincent de Paul.'
    ],
    patronSaints: [
      'St. Catherine Labouré',
      'St. Vincent de Paul',
      'St. Louise de Marillac',
      'St. Maximilian Kolbe',
      'Pope St. Pius X'
    ],
    signaturePrayerTitle: 'Miraculous Medal Invocation & Novena Prayer',
    signaturePrayerText:
      'O Mary, conceived without sin, pray for us who have recourse to thee. O Virgin Mother of God, Mary Immaculate, we dedicate and consecrate ourselves to you under the title of Our Lady of the Miraculous Medal. May this medal be for each one of us a sure sign of your affection for us and a constant reminder of our duties toward you. Ever while wearing it, may we be blessed by your loving protection and preserved in the grace of your Son. Amen.',
    officialLinks: [
      {
        label: 'Association of the Miraculous Medal (National Shrine)',
        organization: 'Vincentian Fathers · Perryville, Missouri',
        url: 'https://www.amm.org/'
      },
      {
        label: 'Central Association of the Miraculous Medal',
        organization: 'Miraculous Medal Shrine · Philadelphia',
        url: 'https://miraculousmedal.org/'
      },
      {
        label: 'Chapel of Our Lady of the Miraculous Medal (Rue du Bac)',
        organization: 'Apparition Shrine · Paris, France',
        url: 'https://www.chapellenotredamedelamedaillemiraculeuse.com/'
      }
    ]
  },
  {
    id: 'three-hail-marys',
    number: '04',
    name: 'Confraternity of the Three Hail Marys',
    latinName: 'Archiconfraternitas Trium Ave Maria',
    orderOrFamily: 'Capuchin Franciscan Heritage · Primary Seat at Blois, France',
    originSummary: 'Devotion of St. Mechtilde (13th c.) & St. Anthony of Padua; organized by Fr. John Baptist of Blois, OFM Cap.',
    papalApproval: 'Blessed by Pope Leo XIII & Pope St. Pius X; elevated to an Archconfraternity by Pope Benedict XV (March 16, 1921)',
    feastDay: 'All Marian Feasts & Especially the Assumption (August 15)',
    corePracticeShort: 'Recite 3 Hail Marys morning and evening with brief invocation',
    enrollmentMethodShort: 'Register your name with the Archconfraternity of the Three Hail Marys',
    bindsUnderSin: 'Does not bind under pain of sin',
    summary:
      'Raised to an Archconfraternity by Pope Benedict XV in 1921, this beloved Marian devotion honors the Power, Wisdom, and Mercy bestowed upon Mary by the Most Holy Trinity, uniting members worldwide in praying three Hail Marys every morning and evening for purity, protection from mortal sin, and final perseverance.',
    historicalOrigin:
      'The practice of the Three Hail Marys traces back to St. Mechtilde of Hackeborn (1241–1298), who asked Our Lady for assistance at the hour of her death. The Blessed Virgin instructed her to recite three Hail Marys each day honoring the Power given her by the Eternal Father, the Wisdom granted her by the Son, and the tender Mercy poured into her by the Holy Spirit. St. Anthony of Padua, St. Leonard of Port Maurice, St. Alphonsus Liguori, and St. John Bosco preached this simple devotion across Europe as a sure safeguard of purity and salvation. In the early twentieth century, Capuchin Father John Baptist of Blois organized the movement in France, and Pope Benedict XV raised it to a worldwide Archconfraternity on March 16, 1921.',
    benefitsOfMembership: [
      'Honors the Most Holy Trinity through Mary’s three supreme privileges: Power (from the Father), Wisdom (from the Son), and Mercy (from the Holy Spirit).',
      'The Promise of Final Perseverance: Our Lady assured St. Mechtilde of her comforting maternal presence at the hour of death, strengthening the soul and scattering the assaults of the enemy.',
      'Extraordinary protection of chastity and preservation from mortal sin—recommended by St. Alphonsus Liguori, St. Leonard of Port Maurice, and St. John Bosco to souls struggling against habitual temptation.',
      'Global communion of mutual intercession: every morning and every evening, members across the world offer their Three Hail Marys for the grace, purity, and salvation of every fellow member.',
      'Spiritual indulgences granted by Pope Leo XIII, St. Pius X, and Pope Benedict XV to enrolled members of the Archconfraternity.'
    ],
    indulgences: {
      plenaryFeasts: [
        'Day of Enrollment in the Archconfraternity',
        'Feast of the Immaculate Conception (December 8)',
        'Feast of the Annunciation (March 25)',
        'Feast of the Assumption (August 15)',
        'Feast of the Nativity of the Blessed Virgin Mary (September 8)',
        'Hour of Death (invoking the Holy Name of Jesus with contrition)'
      ],
      partialAndConditions:
        'Plenary indulgences are subject to the Church’s usual conditions (Sacramental Confession, Holy Communion, prayer for the Pope’s intentions, and detachment from sin) in accordance with the current Enchiridion Indulgentiarum. Daily faithful recitation of the Three Hail Marys with its invocation remains an indulgenced act of Marian piety.'
    },
    howToEnrollSteps: [
      'Submit your name for inscription in the register of the Archconfraternity of the Three Hail Marys (primary canonical seat in Blois, France, or an authorized affiliated center).',
      'Begin the daily practice immediately: morning upon rising and evening before rest, honoring Mary’s Power, Wisdom, and Mercy.',
      'Share the devotion charitably with family and friends—spreading the Three Hail Marys has historically been a hallmark of the Archconfraternity.'
    ],
    dailyOrWeeklyObligations: [
      'Recite three Hail Marys every morning and every evening in honor of the Power of the Father, the Wisdom of the Son, and the Mercy of the Holy Spirit in Mary.',
      'Add the short invocation after the three Hail Marys: “O Mary, my Mother, preserve me from mortal sin during this day (or this night).”',
      'Intend to unite your prayer with all fellow members of the Archconfraternity for one another’s perseverance and the conversion of sinners.'
    ],
    patronSaints: [
      'St. Mechtilde of Hackeborn',
      'St. Gertrude the Great',
      'St. Anthony of Padua',
      'St. Leonard of Port Maurice',
      'St. Alphonsus Liguori',
      'St. John Bosco'
    ],
    signaturePrayerTitle: 'The Traditional Three Hail Marys Devotion',
    signaturePrayerText:
      '1. By the Power granted to you by the Eternal Father, O Virgin most powerful, come to my aid. — Hail Mary…\n2. By the Wisdom granted to you by the Eternal Son, O Virgin most wise, enlighten my soul. — Hail Mary…\n3. By the Mercy granted to you by the Holy Spirit, O Mother of Mercy, obtain my salvation. — Hail Mary…\n\nInvocation: O Mary, my Mother, preserve me from mortal sin during this day [or this night]. Amen.',
    officialLinks: [
      {
        label: 'Archconfraternity of the Three Hail Marys (Primary Seat · Blois)',
        organization: 'Œuvre des Trois Ave Maria · Official Center',
        url: 'https://www.troisave.com/'
      }
    ]
  }
];
