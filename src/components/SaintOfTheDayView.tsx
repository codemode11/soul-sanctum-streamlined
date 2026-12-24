import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Volume2, 
  VolumeX, 
  Copy, 
  Check,
  ChevronLeft,
  ChevronRight,
  Calendar,
  BookOpen,
  Images,
  Settings,
  Share2,
  Download,
  Film,
  X
} from 'lucide-react';
import { Saint, LiturgicalColor } from '../types';
import { SAINTS_DATABASE } from '../data/saints';
import { getCuratedSaintPortrait } from '../data/saintPortraitsManifest';
import { LITURGICAL_COLORS_INFO } from '../data/liturgicalCalendar';
import { SacredReader } from '../utils/speech';
import { SaintWithHaloIcon } from './SanctumIcons';
import { toCurvedQuotes } from '../utils/typography';

export interface CompanionSaint {
  name: string;
  title: string;
  dates?: string;
  lifespan?: string;
  place?: string;
  shortDescription: string;
}

export interface DailySaintEntry extends Omit<Saint, 'biography' | 'quote' | 'liturgicalColor'> {
  biography: string | string[];
  quote: string | { text: string; source?: string };
  liturgicalColor: LiturgicalColor | string;
  wikiSlug?: string;
  butlerVolume?: string;
  butlerReference?: string;
  artworkTitle?: string;
  artworkArtist?: string;
  companionSaints?: CompanionSaint[];
}

function getBiographyParagraphs(bio: string | string[]): string[] {
  if (Array.isArray(bio)) return bio.map(p => toCurvedQuotes(p));
  return String(bio || '')
    .split(/\n\n+/)
    .map(p => toCurvedQuotes(p.trim()))
    .filter(Boolean);
}

function getQuoteText(quote: string | { text: string; source?: string }): string {
  if (typeof quote === 'string') return toCurvedQuotes(quote);
  return toCurvedQuotes(quote?.text || '');
}

function cleanCompanionDescription(desc: string): string {
  return toCurvedQuotes(
    String(desc || '')
      .replace(/^(In|From|Recorded in)\s+(Alban\s+)?Butler's\s+Lives\s+of\s+the\s+Saints(\s*&\s*Roman\s+Martyrology)?(\s+for\s+[A-Za-z]+\s+\d+)?:\s*/i, '')
      .trim()
  );
}

function normalizeLiturgicalColor(color: string | undefined): LiturgicalColor {
  const lower = (color || 'white').toLowerCase();
  if (lower === 'red' || lower === 'green' || lower === 'violet' || lower === 'rose' || lower === 'black') {
    return lower;
  }
  return 'white';
}

interface SaintOfTheDayViewProps {
  currentMonth?: number;
  currentDay?: number;
}

// Self-contained Butler's Lives of the Saints daily entries so SaintOfTheDayView.tsx works standalone
const RENDERED_SAINT_REEL_SLUGS: Record<string, string> = {
  '01-01': '/01-01-mary-mother-of-god-reel',
  '01-02': '/01-02-basil-gregory-reel',
  '01-03': '/01-03-holy-name-of-jesus-reel',
  '01-04': '/01-04-elizabeth-ann-seton-reel',
  '01-05': '/01-05-john-neumann-reel',
  '01-06': '/01-06-andre-bessette-reel',
  '01-07': '/01-07-raymond-penafort-reel',
};

const BUTLER_LIVES_ENTRIES: Record<string, DailySaintEntry> = {
  '10-24': {
    id: 'anthony-mary-claret',
    name: 'St. Anthony Mary Claret',
    feastDate: 'October 24',
    month: 10,
    day: 24,
    title: 'Bishop, Missionary, and Founder of the Claretians (1807–1870)',
    butlerVolume: "Butler's Lives of the Saints — Vol. IV (October 24)",
    patronage: ['Textiles and Weavers', 'Catholic Press', 'Claretian Missionaries', 'Savings Banks'],
    symbols: ['Episcopal Crozier', 'Missionary Cross', 'Book on Preaching', 'Immaculate Heart of Mary'],
    quote: 'The love of Christ arouses us, urges us to run, and to fly, lifted on the wings of holy zeal.',
    biography: [
      "According to Butler's Lives of the Saints, St. Anthony Mary Claret was born in Sallent, Catalonia, Spain, on December 23, 1807, the fifth of eleven children of a devout woollen manufacturer. After working at his father's looms and studying textile design in Barcelona, he left industry behind to enter the seminary at Vich and was ordained a priest in 1835.",
      "Prevented by ill health from entering the Carthusians or travelling to foreign missions through Propaganda Fide, he became an apostolic missionary across Catalonia and the Canary Islands, preaching up to ten times a day. In 1849, with five other priests, he founded the Missionary Sons of the Immaculate Heart of Mary (the Claretians) and established the great Religious Publishing House in Barcelona, writing or publishing over two hundred works.",
      "Appointed Archbishop of Santiago de Cuba in 1850, he reformed the seminary, validated thousands of marriages, defended poor labourers and enslaved people, and survived a brutal assassination attempt in Holguín that sliced open his cheek. Recalled to Madrid in 1857 as confessor to Queen Isabella II, he lived in austere poverty while evangelizing through the press and preaching. Exiled with the royal court in 1868 and after defending papal infallibility at the First Vatican Council, he died in exile at the Cistercian abbey of Fontfroide in France on October 24, 1870."
    ],
    prayer: 'O God, who for the evangelization of peoples strengthened the Bishop Saint Anthony Mary Claret with admirable charity and long-suffering, grant, through his intercession, that, seeking the things that are yours, we may earnestly devote ourselves to winning our brothers and sisters for Christ. Through Christ our Lord. Amen.',
    liturgicalColor: 'White',
    wikiSlug: 'Anthony_Mary_Claret',
    imageUrl: '/images/saints/saint-anthony-mary-claret.jpg',
    companionSaints: [
      {
        name: 'St. Felix of Thibiuca and Companions',
        title: 'Bishop and Martyrs in North Africa',
        dates: 'd. 303',
        shortDescription: "Bishop of Thibiuca near Carthage during the persecution of Emperor Diocletian. When ordered by the magistrates to surrender the Sacred Scriptures to be burned, Felix answered, 'It is better that I myself should be burned than the Divine Scriptures,' and was beheaded at Carthage."
      },
      {
        name: 'St. Proclus of Constantinople',
        title: 'Archbishop and Doctor of the Incarnation',
        dates: 'd. 446',
        shortDescription: "Disciple and secretary of St. John Chrysostom who later became Patriarch of Constantinople. Famous for his eloquent homily defending the Virgin Mary's title as Theotokos (Mother of God) against Nestorius and for introducing the Trisagion hymn ('Holy God, Holy Mighty, Holy Immortal') into the liturgy."
      },
      {
        name: 'St. Magloire of Dol',
        title: 'Missionary Bishop and Abbot in Brittany',
        dates: 'c. 495–575',
        shortDescription: "Welsh-born cousin and disciple of St. Samson of Dol. He succeeded Samson as Abbot-Bishop of Dol in Brittany before retiring to the island of Sark to live a life of strict monastic penance, fasting, and evangelization of the Channel Islands."
      }
    ]
  },
  '10-25': {
    id: 'chrysanthus-and-daria',
    name: 'Sts. Chrysanthus and Daria',
    feastDate: 'October 25',
    month: 10,
    day: 25,
    title: 'Martyrs of Rome (d. c. 283)',
    butlerVolume: "Butler's Lives of the Saints — Vol. IV (October 25)",
    patronage: ['Judges', 'Reggio Emilia', 'Married Chaste Couples', 'Catechumens'],
    symbols: ['Palm of Martyrdom', 'Pit of Stones', 'Torch and Crown', 'Lion'],
    quote: 'Christ is our light in the darkness of the dungeon, and His truth no earthly chain can bind.',
    biography: [
      "As recorded as the principal entry in Alban Butler's Lives of the Saints for October 25, Chrysanthus was the son of Polemius, a noble Egyptian senator who moved from Alexandria to Rome during the reign of Emperor Numerian. Educated in rhetoric and philosophy, young Chrysanthus grew dissatisfied with the pagan myths of Rome until he discovered copies of the Gospels and Acts of the Apostles, receiving baptism and instruction from a priest hiding in the catacombs.",
      "Alarmed by his son's conversion, Polemius locked Chrysanthus in a dungeon before placing him in luxurious chambers and sending Daria, a brilliant and learned virgin priestess of Minerva from Athens, to debate him and draw him back to paganism. Instead, Chrysanthus reasoned with Daria on the vanity of idols and the truth of Christ Crucified. Deeply moved, Daria converted to Christianity and was baptized. To protect their freedom to evangelize, they entered into the appearance of marriage while vowing perpetual virginity together.",
      "Chrysanthus drew countless Roman men to the faith, while Daria converted numerous Roman noblewomen. Arrested under the prefect Celerinus and handed to the tribune Claudius, their calm endurance under torture moved Claudius himself, his wife Hilaria, their two sons Jason and Maurus, and seventy soldiers to embrace baptism and martyrdom. By order of Emperor Numerian, Chrysanthus and Daria were led down the Salarian Way to a sandpit, thrown alive into a deep trench, and buried under earth and stones around the year 283."
    ],
    prayer: 'Lord our God, you united Saints Chrysanthus and Daria in the bond of chaste charity and crowned their fearless witness to the Gospel on the Salarian Way; grant through their prayers that we may hold fast to Christ through every trial of life. Through Christ our Lord. Amen.',
    liturgicalColor: 'Red',
    wikiSlug: 'Chrysanthus_and_Daria',
    imageUrl: '/images/saints/saints-chrysanthus-daria.jpg',
    companionSaints: [
      {
        name: 'Sts. Crispin and Crispinian',
        title: 'Martyrs of Soissons and Patrons of Shoemakers',
        dates: 'd. c. 286',
        shortDescription: "Two noble Roman brothers who traveled to Soissons in Gaul to preach the Gospel while supporting themselves and the poor by making shoes at night. Arrested under Maximian Herculeus and the cruel prefect Rictiovarus, they endured severe tortures with unshakeable constancy before being beheaded."
      },
      {
        name: 'St. Gaudentius of Brescia',
        title: 'Bishop and Ecclesiastical Writer',
        dates: 'd. c. 410',
        shortDescription: "Disciple and successor of St. Philastrius as Bishop of Brescia. Consecrated by St. Ambrose of Milan after returning from a pilgrimage to Jerusalem, he left twenty-one Paschal sermons on the Eucharist and traveled to Constantinople in 405 on behalf of Pope Innocent I to defend the exiled St. John Chrysostom."
      },
      {
        name: 'Pope St. Boniface I',
        title: 'Pope and Confessor',
        dates: 'd. 422',
        shortDescription: "Elected Bishop of Rome in 418, he restored peace to the Roman Church after the schism of Eulalius, strongly supported St. Augustine of Hippo in his defense of divine grace against the Pelagians, and governed his flock with fatherly mildness and fidelity to canonical discipline."
      }
    ]
  },
  '10-26': {
    id: 'pope-evaristus',
    name: 'Pope St. Evaristus',
    feastDate: 'October 26',
    month: 10,
    day: 26,
    title: 'Pope and Martyr (c. 99–107)',
    butlerVolume: "Butler's Lives of the Saints — Vol. IV (October 26)",
    patronage: ['Parishes of Rome', 'Bishops', 'Seminarians'],
    symbols: ['Papal Tiara', 'Palm of Martyrdom', 'Seven Deacons'],
    quote: 'Let the shepherds keep watch over every title and flock entrusted to them, so that the word of truth may remain uncorrupted.',
    biography: [
      "As recorded as the principal entry in Butler's Lives of the Saints for October 26, St. Evaristus (also known in ancient catalogues as Aristus) was of Greek-Jewish parentage, born in Bethlehem, and educated in the Christian faith at Rome. Around the year 99, during the reign of the Roman Emperor Trajan, he was elected the fifth Bishop of Rome, succeeding Pope St. Clement I.",
      "According to the Liber Pontificalis cited by Alban Butler, as the Christian community in the imperial capital multiplied rapidly, Evaristus organized the urban pastoral care of Rome by dividing the city into distinct parish titles (tituli), assigning a presbyter to each church. He also decreed that seven deacons should attend the bishop whenever he preached in order to bear witness to the orthodoxy of his teaching and assist the poor.",
      "Having governed the Roman See for approximately eight or nine years and ordained seventeen priests, two deacons, and fifteen bishops, Evaristus laid down his life in fidelity to Christ around the year 107 and was buried near the tomb of St. Peter on the Vatican Hill."
    ],
    prayer: 'Almighty and eternal God, who chose Pope Saint Evaristus to govern and organize your flock in the heart of Rome, grant that through his intercession your Church may ever be faithfully shepherded in truth and charity. Through Christ our Lord. Amen.',
    liturgicalColor: 'Red',
    wikiSlug: 'Pope_Evaristus',
    imageUrl: '/images/saints/pope-saint-evaristus.jpg',
    companionSaints: [
      {
        name: 'Sts. Lucian and Marcian',
        title: 'Martyrs of Nicomedia',
        dates: 'd. 250',
        shortDescription: "Former pagan magicians in Nicomedia who were converted when their spells proved powerless against a humble Christian virgin praying with the Sign of the Cross. They publicly burned their books of magic, received baptism, distributed their goods to the poor, and were burned alive during the persecution of Decius."
      },
      {
        name: 'St. Cedd',
        title: 'Missionary Bishop of the East Saxons',
        dates: 'd. 664',
        shortDescription: "Northumbrian monk trained at Lindisfarne under St. Aidan and brother of St. Chad. Consecrated Bishop of the East Saxons, he evangelized Essex, built churches at Bradwell-on-Sea and Tilbury, founded the monastery of Lastingham in Yorkshire, and served as interpreter at the Synod of Whitby."
      },
      {
        name: 'St. Bean of Mortlach',
        title: 'First Bishop of Mortlach (Aberdeen), Scotland',
        dates: 'd. c. 1032',
        shortDescription: "Scottish missionary bishop appointed at the request of King Malcolm II to the newly established see of Mortlach in Banffshire, where he labored for thirty years preaching the Gospel and establishing Christian discipline in northern Scotland."
      }
    ]
  },
  '10-27': {
    id: 'frumentius-of-axum',
    name: 'St. Frumentius',
    feastDate: 'October 27',
    month: 10,
    day: 27,
    title: 'Apostle of Ethiopia and Bishop of Axum (d. c. 383)',
    butlerVolume: "Butler's Lives of the Saints — Vol. IV (October 27)",
    patronage: ['Ethiopia', 'Eritrea', 'Foreign Missionaries', 'Captives'],
    symbols: ['Episcopal Staff', 'Coptic Cross', 'Book of the Gospels'],
    quote: 'The harvest of the Lord is rich in every nation; send forth a shepherd to gather those who already long for the light of Christ.',
    biography: [
      "As chronicled in the principal entry of Butler's Lives of the Saints for October 27, St. Frumentius and his younger brother St. Aedesius were fourth-century Syrian-Greek Christians from Tyre who accompanied their uncle, the philosopher Meropius, on a voyage along the Red Sea coast. When their ship stopped for provisions on the Ethiopian shore, local tribesmen attacked the crew in retaliation for a broken Roman treaty, sparing only the two studious boys whom they found reading peacefully beneath a tree.",
      "Taken to the royal court at Axum, the brothers won the complete trust of the King. Aedesius was made the royal cupbearer and Frumentius became keeper of the royal archives and treasurer. Shortly before his death, the King granted both brothers their freedom, but the widowed Queen begged them to remain as regents until her young son, Prince Ezana, came of age. Frumentius used his influence to gather Christian Roman merchants for prayer and quietly planted the seeds of the Gospel across the kingdom.",
      "Once Ezana assumed the throne, Aedesius returned to Tyre (where he later recounted these events to the historian Rufinus), while Frumentius traveled to Alexandria to ask St. Athanasius the Great to send a bishop for Ethiopia. Athanasius declared before his synod, 'What other man shall we find in whom the Spirit of God is as in thee, who can accomplish these things?' Consecrated Bishop of Axum around 328, Frumentius returned to Ethiopia, baptized King Ezana, translated the Scriptures into Ge'ez, and became revered forever as Abba Salama ('Father of Peace')."
    ],
    prayer: 'O God, who through the missionary zeal of Saint Frumentius brought the light of the Gospel to the peoples of Ethiopia, grant by his prayers that your Church may proclaim the peace of Christ to the ends of the earth. Through Christ our Lord. Amen.',
    liturgicalColor: 'White',
    wikiSlug: 'Frumentius',
    imageUrl: '/images/saints/saint-frumentius.jpg',
    companionSaints: [
      {
        name: 'St. Capitolinus and St. Erotheis',
        title: 'Martyrs of Cappadocia',
        dates: 'd. 304',
        shortDescription: "St. Capitolinus was a Christian bishop in Cappadocia who, together with his pious servant Erotheis, boldly confessed Jesus Christ before the imperial governor during the persecution of Diocletian and suffered martyrdom by the sword."
      },
      {
        name: 'St. Odran (Otteran) of Iona',
        title: 'Monk and Companion of St. Columba',
        dates: 'd. 563',
        shortDescription: "Irish abbot from Latteragh in County Tipperary who accompanied his kinsman St. Columba with eleven other disciples to establish the great missionary abbey on the island of Iona. He was the first of the community to die on the island, and St. Columba saw his soul carried by angels into heaven."
      },
      {
        name: 'St. Abban of Magheranoidhe',
        title: 'Abbot and Founder of Monasteries in Ireland',
        dates: '6th Century',
        shortDescription: "Nephew of St. Ibar of Beggerin who founded numerous monasteries across Leinster and Munster in Ireland, most notably Magheranoidhe (near New Ross, County Wexford) and Kill-Abban, renowned for his gift of peacemaking and hospitality."
      }
    ]
  },
  '10-28': {
    id: 'simon-and-jude',
    name: 'Sts. Simon and Jude, Apostles',
    feastDate: 'October 28',
    month: 10,
    day: 28,
    title: 'Apostles and Martyrs (1st Century)',
    butlerVolume: "Butler's Lives of the Saints — Vol. IV (October 28)",
    patronage: ['Impossible and Desperate Causes', 'Hospitals', 'Sawyers and Woodworkers', 'Lost Causes'],
    symbols: ['Carpenter Saw', 'Flame over the Head', 'Medallion of Christ (Image of Edessa)', 'Club or Halberd'],
    quote: 'Keep yourselves in the love of God, waiting for the mercy of our Lord Jesus Christ that leads to eternal life.',
    biography: [
      "As presented in the principal entry of Butler's Lives of the Saints for October 28, Saints Simon the Zealot and Jude Thaddaeus were chosen by Our Lord Jesus Christ among the Twelve Apostles and share a joint liturgical feast because of their missionary partnership and shared martyrdom. St. Simon is called the 'Canaanite' or 'Zealot' in the Gospels to distinguish him from St. Simon Peter, signifying his fiery zeal for God's law and the coming of the Messianic Kingdom.",
      "St. Jude, also called Thaddaeus or Lebbaeus, was the brother of St. James the Less and a kinsman of the Lord. At the Last Supper, it was Jude who asked Jesus, 'Lord, how is it that you will manifest yourself to us, and not to the world?' receiving Christ's profound promise that the Father and the Son will come and make their dwelling in every soul who loves Him and keeps His word (John 14:22–23). He is also the author of the canonical Catholic Epistle of St. Jude, exhorting believers to contend earnestly for the faith once delivered to the saints.",
      "According to ancient Christian tradition recounted by Alban Butler, after preaching in Judea, Samaria, Syria, Mesopotamia, and Egypt, the two Apostles met in Persia, where they converted thousands, confounded pagan sorcerers, and sealed their apostolic witness by martyrdom at Suanir around the year 65—St. Simon reputedly being sawn asunder and St. Jude struck down with an axe or club."
    ],
    prayer: 'O God, who by the blessed Apostles have brought us to acknowledge your name, graciously grant, through the intercession of Saints Simon and Jude, that the Church may constantly grow by increase of the peoples who believe in you. Through Christ our Lord. Amen.',
    liturgicalColor: 'Red',
    wikiSlug: 'Simon_the_Zealot',
    imageUrl: '/images/saints/saint-jude.jpg',
    companionSaints: [
      {
        name: 'St. Faro of Meaux',
        title: 'Bishop and Confessor',
        dates: 'c. 592–672',
        shortDescription: "Brother of St. Fara and St. Cagnoald, who left high office at the Frankish court of King Dagobert I with the mutual consent of his wife Blidechild (who became a nun) to enter the clergy. As Bishop of Meaux for nearly fifty years, he founded monasteries, welcomed St. Fiacre from Ireland, and cared tirelessly for the blind and poor."
      },
      {
        name: 'St. Salvius (Saire) of Normandy',
        title: 'Hermit in Normandy',
        dates: '6th Century',
        shortDescription: "A sixth-century contemplative hermit in the Bray region of Normandy whose cell became a center of prayer, spiritual counsel, and miraculous healings, giving his name to the town of Saint-Saire."
      },
      {
        name: 'St. Fidelis of Como',
        title: 'Soldier and Martyr',
        dates: 'd. c. 304',
        shortDescription: "A Christian Roman soldier of the era of Maximian who escaped persecution in Milan after freeing fellow Christian prisoners, preached the faith around Lake Como, and was overtaken and beheaded at Samolaco for refusing to offer sacrifice to the gods."
      }
    ]
  },
  '10-29': {
    id: 'narcissus-of-jerusalem',
    name: 'St. Narcissus of Jerusalem',
    feastDate: 'October 29',
    month: 10,
    day: 29,
    title: 'Patriarch of Jerusalem (c. 99–c. 216)',
    butlerVolume: "Butler's Lives of the Saints — Vol. IV (October 29)",
    patronage: ['Jerusalem', 'Victims of False Accusation', 'Elderly Bishops'],
    symbols: ['Pitcher of Water Turned to Oil', 'Lighted Easter Vigil Lamps', 'Episcopal Staff'],
    quote: 'Though men may speak falsely against us, the eyes of the Most High behold the hidden truth of every heart.',
    biography: [
      "As recorded as the first and principal saint in Alban Butler's Lives of the Saints for October 29 (drawn from the Ecclesiastical History of Eusebius), St. Narcissus was born near the end of the first century and was already nearly eighty years old when he was chosen thirty-first Bishop of Jerusalem. Despite his advanced age, he governed the Church of the Holy City with apostolic vigor and co-presided at the Palestinian Synod of Caesarea in 195, affirming that Easter should always be celebrated on a Sunday.",
      "Eusebius preserves the famous miracle wrought by Narcissus during an Easter Vigil in Jerusalem: when the deacons discovered that there was no oil left to light the lamps of the church for the solemn Paschal service, Narcissus ordered them to draw water from a nearby well, prayed over it in faith, and bade them pour it into the lamps. Miraculously, the water was changed into pure oil, portions of which were preserved by Christians in Jerusalem for generations.",
      "Three wicked men, dreading his strict pastoral discipline, conspired to bring a grave false accusation against him, confirming their slander with terrifying oaths—one calling down fire upon himself, the second a wasting disease, and the third blindness if they lied. Narcissus forgave his accusers and quietly withdrew into the desert to live as a hermit for several years until all three perjurers suffered the exact judgments they had invoked, and the surviving third man confessed the plot in tears. Narcissus returned to his see and, assisted by St. Alexander as coadjutor, lived past the age of 116."
    ],
    prayer: 'O God, who adorned your Bishop Saint Narcissus with wonderful patience under false accusation and the power of miracles in your sanctuary, grant that we may ever walk in integrity of heart and bear witness to the light of the risen Christ. Through Christ our Lord. Amen.',
    liturgicalColor: 'White',
    wikiSlug: 'Narcissus_of_Jerusalem',
    imageUrl: '/images/saints/saint-narcissus.jpg',
    companionSaints: [
      {
        name: 'St. Chef (Theuderius) of Vienne',
        title: 'Abbot and Confessor',
        dates: 'd. c. 575',
        shortDescription: "Disciple of St. Caesarius of Arles who was ordained priest by St. Avitus of Vienne. He founded several monasteries around Vienne in Dauphiné and spent his final twelve years enclosed in a penitential cell near the Church of St. Lawrence, counseling the faithful through a small window."
      },
      {
        name: 'St. Colman of Kilmacduagh',
        title: 'Bishop and Abbot in Ireland',
        dates: 'd. c. 632',
        shortDescription: "Born of royal Connacht lineage, he lived for seven years as a solitary hermit in a limestone cave in the Burren (County Clare) before founding the monastery and diocese of Kilmacduagh with the patronage of his cousin, King Guaire Aidne."
      },
      {
        name: 'St. Ermelinda of Meldert',
        title: 'Virgin and Recluse in Brabant',
        dates: 'd. c. 595',
        shortDescription: "Born of wealthy Frankish parents near Louvain in Belgium, she refused marriage, cut off her hair, distributed her inheritance to the poor, and lived as a consecrated anchorite in the forest of Meldert in unceasing nightly prayer and manual labor."
      }
    ]
  },
  '10-30': {
    id: 'marcellus-the-centurion',
    name: 'St. Marcellus the Centurion',
    feastDate: 'October 30',
    month: 10,
    day: 30,
    title: 'Centurion and Martyr of Tangier (d. 298)',
    butlerVolume: "Butler's Lives of the Saints — Vol. IV (October 30)",
    patronage: ['Conscientious Objectors', 'Soldiers', 'León (Spain)', 'Tangier'],
    symbols: ['Cast-off Military Belt and Sword', 'Palm of Martyrdom', 'Centurion Armor'],
    quote: 'I serve Jesus Christ the eternal King. From this hour I cease to serve your emperors, and I scorn to worship your gods of wood and stone.',
    biography: [
      "As recorded as the principal entry in Alban Butler's Lives of the Saints for October 30, based on the authentic ancient Acta of his trial, St. Marcellus was a Roman centurion of the Trajan Legion stationed in Spain and North Africa during the reign of Emperor Diocletian and Maximian. On July 21, 298, as the army celebrated the Emperor's birthday with pagan sacrifices and banquets, Marcellus stepped forward before the standards of the legion.",
      "Unbuckling his military belt—the symbol of his rank—he cast it down along with his sword and centurion's vine-staff before the pagan altars, declaring aloud: 'I serve Jesus Christ the eternal King. I will no longer serve your emperors, and I refuse to adore your gods of wood and stone, which are deaf and dumb idols.' Arrested immediately, he was sent in chains to Tangier in Mauretania to stand before Aurelius Agricolanus, the deputy prefect of the praetorium.",
      "On October 30, 298, when the official minutes of his declaration were read out in court, Marcellus calmly confirmed every word, stating that it was not fitting for a Christian who serves the Lord Christ to take part in idolatrous military festivities. When Agricolanus sentenced him to be beheaded with the sword, Marcellus replied, 'May God bless you,' bowing his head in peace. The court stenographer, St. Cassian of Tangier, threw down his stylus and wax tablets in protest at the unjust sentence and was martyred a month later."
    ],
    prayer: 'Almighty God, who gave the martyr Saint Marcellus the courage to prefer allegiance to Christ the Eternal King above all earthly honors, grant that we may never prefer anything to your love and truth. Through Christ our Lord. Amen.',
    liturgicalColor: 'Red',
    wikiSlug: 'Marcellus_of_Tangier',
    imageUrl: '/images/saints/saint-marcellus.jpg',
    companionSaints: [
      {
        name: 'St. Germanus of Capua',
        title: 'Bishop and Papal Legate',
        dates: 'd. c. 540',
        shortDescription: "Revered Bishop of Capua and close friend of St. Benedict of Nursia. In 519 Pope St. Hormisdas sent him as head of the papal legation to Constantinople to heal the thirty-five-year Acacian Schism. At the hour of his death, St. Benedict saw angels carrying the soul of Germanus to heaven in a sphere of fire."
      },
      {
        name: 'St. Serapion of Antioch',
        title: 'Patriarch of Antioch and Ecclesiastical Writer',
        dates: 'd. 211',
        shortDescription: "Eighth Bishop of Antioch (191–211) and one of the most learned theologians of his age. Praised by Eusebius and St. Jerome for his letters defending apostolic doctrine against Montanism, Docetism, and the spurious apocryphal Gospel of Peter."
      },
      {
        name: 'St. Asterius of Amasea',
        title: 'Metropolitan Bishop in Pontus',
        dates: 'c. 350–c. 410',
        shortDescription: "Trained in rhetoric and law before becoming Metropolitan Bishop of Amasea in Asia Minor. Twenty-one of his vivid homilies survive, famed for defending Christian marriage, exhorting the wealthy to mercy toward the poor, and describing the early veneration of the martyrs."
      }
    ]
  },
  '10-31': {
    id: 'wolfgang-of-regensburg',
    name: 'St. Wolfgang of Regensburg',
    feastDate: 'October 31',
    month: 10,
    day: 31,
    title: 'Bishop of Regensburg and Monastic Reformer (c. 924–994)',
    butlerVolume: "Butler's Lives of the Saints — Vol. IV (October 31)",
    patronage: ['Bavaria', 'Regensburg', 'Woodcarvers and Carpenters', 'Shepherds'],
    symbols: ['Church Model', 'Woodman Axe', 'Episcopal Crozier'],
    quote: 'Let nothing be preferred to the service of God and the care of the poor, who are the living treasure of the Church.',
    biography: [
      "As recorded in Alban Butler's Lives of the Saints for October 31, St. Wolfgang was born around 924 in Swabia, Germany, and educated at the famous monastic school of Reichenau Abbey and later at Würzburg. Drawn by a desire for silence and perfection, he entered the Benedictine Abbey of Einsiedeln in Switzerland in 964, where he directed the abbey school with such brilliance and holiness that it became the premier center of learning in the region.",
      "Ordained a priest by St. Ulrich of Augsburg, Wolfgang set out with a band of monks to evangelize the Magyars in Hungary before being appointed Bishop of Regensburg (Ratisbon) by Emperor Otto II in 972. Despite his high imperial office, he continued to wear the rough Benedictine habit beneath his episcopal robes, lived in strict austerity, reformed the monasteries and clergy of his diocese, and generously ceded territory from his own see so that a new missionary diocese could be established at Prague under St. Adalbert.",
      "Entrusted with the education of the young children of Duke Henry of Bavaria—including the future Emperor St. Henry II and Bl. Gisela, Queen of Hungary—Wolfgang formed an entire generation of saints. Falling ill at Pupping in Upper Austria while travelling on a pastoral visitation, he asked to be carried into the chapel of St. Othmar, received Viaticum before the altar, and died peacefully on October 31, 994."
    ],
    prayer: 'O God, who made the Bishop Saint Wolfgang shine forth with pastoral zeal, monastic humility, and tender charity toward the poor, grant by his intercession that we may faithfully serve you in our daily calling. Through Christ our Lord. Amen.',
    liturgicalColor: 'White',
    wikiSlug: 'Wolfgang_of_Regensburg',
    imageUrl: '/images/saints/saint-wolfgang.jpg',
    companionSaints: [
      {
        name: 'St. Quentin (Quintinus)',
        title: 'Roman Missionary and Martyr in Gaul',
        dates: 'd. c. 287',
        shortDescription: "Son of a Roman senator who traveled to Gaul with St. Lucian of Beauvais and preached the Gospel at Amiens. Arrested by the prefect Rictiovarus, he endured prolonged imprisonment and torture before being beheaded at Augusta Viromanduorum (now Saint-Quentin in Picardy)."
      },
      {
        name: 'St. Foillan of Fosses',
        title: 'Irish Missionary Abbot and Martyr',
        dates: 'd. c. 655',
        shortDescription: "Brother of St. Fursey and St. Ultan. After founding Cnobheresburg monastery in East Anglia, he traveled to Brabant in Belgium where St. Gertrude of Nivelles gave him land to found the monastery of Fosses. He and three companions were murdered by outlaws in the Forest of Soignies while returning from celebrating Mass."
      },
      {
        name: 'St. Alphonsus Rodriguez',
        title: 'Jesuit Lay Brother and Mystic of Majorca',
        dates: '1532–1617',
        shortDescription: "After losing his wife, children, and wool business in Segovia, he entered the Society of Jesus at age thirty-eight as a humble lay brother. For forty-six years he served as porter (doorkeeper) at the College of Montesión in Palma de Majorca, greeting every visitor with 'I come, Lord!' and guiding St. Peter Claver to the missions of South America."
      }
    ]
  },
  '11-1': {
    id: 'solemnity-all-saints',
    name: 'All Saints of Heaven (Omnium Sanctorum)',
    feastDate: 'November 1',
    month: 11,
    day: 1,
    title: 'Solemnity of All Canonized and Unknown Saints Reigning in Glory',
    butlerVolume: "Butler's Lives of the Saints — Vol. XI (November 1)",
    patronage: ['The Universal Church', 'All the Baptized', 'Every Christian Vocation'],
    symbols: ['Multitude in White Robes', 'Palm Branches', 'Lamb of God upon Mount Zion', 'Crowns of Glory'],
    quote: 'Why should our praise not go out to the saints? The Church of the firstborn awaits us, and though it were indifferent to them, it cannot be indifferent to us who crave their fellowship.',
    biography: [
      "As chronicled in Alban Butler's Lives of the Saints for November 1, the Catholic Church in this great Solemnity honors all the Saints reigning together in heavenly glory: first, to give thanks to Almighty God for the graces and crowns He has bestowed upon His elect; second, to stir up our hearts to the fervent imitation of their heroic virtues by contemplating saints of every age, state of life, and nation; and third, to implore the united intercession of the entire heavenly court, including the countless multitudes of holy souls whose names are not inscribed in earthly calendars.",
      "After Emperor Phocas granted the ancient Roman Pantheon to Pope St. Boniface IV, the Pontiff consecrated it on May 13, 609 as the Basilica of Saint Mary and All Martyrs (Santa Maria ad Martyres), translating twenty-eight wagonloads of martyrs' relics from the Catacombs beneath its high altar.",
      "Subsequently, Pope Gregory III (731–741) dedicated an oratory in St. Peter's Basilica on November 1 in honor of the Most Holy Savior, the Blessed Virgin Mary, the Holy Apostles, Martyrs, Confessors, and all the Just made perfect throughout the world; and in 835 Pope Gregory IV extended the November 1 Solemnity of All Saints to the entire universal Church."
    ],
    prayer: 'Almighty ever-living God, by whose gift we venerate in one celebration the merits of all the Saints, bestow on us, we pray, through the prayers of so many intercessors, an abundance of the reconciliation with you for which we earnestly long. Through our Lord Jesus Christ, your Son, who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever. Amen.',
    liturgicalColor: 'White',
    wikiSlug: "All_Saints'_Day",
    imageUrl: '/images/saints/all-saints-coronation.jpg?v=20261102',
    companionSaints: [
      {
        name: 'St. Benignus of Dijon',
        title: 'Priest, Martyr, and Apostle of Burgundy',
        dates: '3rd Century',
        shortDescription: "Early missionary priest from Smyrna sent by St. Polycarp into Gaul, who preached the Gospel at Autun, Langres, and Dijon and suffered martyrdom under Emperor Aurelian. His tomb at Dijon was restored and venerated by St. Gregory of Tours."
      },
      {
        name: 'St. Marcel (Marcellus) of Paris',
        title: 'Ninth Bishop of Paris and Confessor',
        dates: 'd. c. 430',
        shortDescription: "Born of humble parents in Paris, his extraordinary purity, gift of miracles, and pastoral vigilance were chronicled by St. Venantius Fortunatus, and his relics were long treasured in the Cathedral of Notre-Dame de Paris."
      },
      {
        name: 'St. Caesarius of Terracina',
        title: 'African Deacon and Martyr in Italy',
        dates: 'd. c. 107 / 300',
        shortDescription: "African deacon martyred at Terracina in Campania alongside the priest St. Julian for condemning pagan human sacrifices to Apollo; his relics were enshrined in the Imperial Chapel of San Cesareo on the Palatine Hill in Rome."
      }
    ]
  },
  '11-2': {
    id: 'commemoration-all-souls-and-victorinus',
    name: 'All the Faithful Departed & St. Victorinus of Pettau',
    feastDate: 'November 2',
    month: 11,
    day: 2,
    title: 'Commemoration of All Souls in Purgatory / Bishop, Exegete, and Martyr (d. 304)',
    butlerVolume: "Butler's Lives of the Saints — Vol. XI (November 2)",
    patronage: ['Holy Souls in Purgatory', 'Biblical Commentators', 'Slovenia and Styria'],
    symbols: ['Angel Lifting Holy Souls to Heaven', 'Eucharistic Chalice and Host', 'Scroll of the Apocalypse', 'Palm of Martyrdom'],
    quote: 'It is therefore a holy and wholesome thought to pray for the dead, that they may be loosed from sins.',
    biography: [
      "As recorded in Alban Butler's Lives of the Saints for November 2, on this day the Catholic Church solemnizes the Commemoration of All the Faithful Departed, instituted on November 2 in the year 998 by St. Odilo, Abbot of Cluny. Immediately after rejoicing on November 1 in the triumph of the Church Triumphant in Heaven, the Church Militant on earth pours forth prayers, almsgiving, indulgences, and three Requiem Masses for the relief of the Church Suffering in Purgatory.",
      "From the earliest centuries documented by Tertullian, St. Cyprian, St. Cyril of Jerusalem, St. Ambrose, St. John Chrysostom, and St. Augustine (remembering his dying mother St. Monica's plea at Ostia: 'Lay this body anywhere; only this I beg of you, that you remember me at the altar of the Lord'), the Church has offered the adorable Sacrifice of the Mass so that souls departed in grace but not yet fully purified may enter the beatific vision.",
      "The principal individual saint commemorated by Alban Butler on November 2 is St. Victorinus, Bishop of Pettau in Pannonia (modern Ptuj, Slovenia) and Martyr. Celebrated by St. Jerome in De Viris Illustribus as the earliest Latin biblical exegete, Victorinus authored commentaries on Genesis, Exodus, Leviticus, Isaiah, Ezekiel, Ecclesiastes, the Canticle of Canticles, and the Apocalypse before sealing his episcopal witness with martyrdom in 304 under Emperor Diocletian."
    ],
    prayer: 'Listen kindly to our prayers, O Lord, and, as our faith in your Son, raised from the dead, is deepened, so may our hope of resurrection for your departed servants also find fulfillment. Through our Lord Jesus Christ, your Son, who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever. Amen.',
    liturgicalColor: 'Violet',
    wikiSlug: 'Victorinus_of_Pettau',
    imageUrl: '/images/saints/all-souls-purgatory.jpg?v=20261102',
    companionSaints: [
      {
        name: 'St. Marcian of Chalcis',
        title: 'Anchoret and Confessor in Syria',
        dates: 'd. c. 387',
        shortDescription: "Syrian nobleman who forsook the imperial court to enclose himself in a tiny desert cell near Chalcis, eating only three ounces of bread at sunset while spending the nights chanting the Psalms and defending Nicene orthodoxy."
      },
      {
        name: 'St. Vulgan of Arras',
        title: 'Irish Missionary and Recluse',
        dates: 'd. c. 704',
        shortDescription: "Celtic missionary who sailed from the British Isles to Boulogne and spent his final years as a walled-in contemplative recluse adjoining the Abbey of St. Vaast at Arras, counseling pilgrims in the Gospel."
      },
      {
        name: 'St. Malachy of Armagh',
        title: 'Archbishop of Armagh and Papal Legate',
        dates: '1094–1148',
        shortDescription: "Restorer of Bangor Abbey and Archbishop of Armagh who renewed the Irish Church and died on November 2 at Clairvaux Abbey in the arms of his friend and biographer St. Bernard of Clairvaux."
      }
    ]
  },
  '11-3': {
    id: 'saint-martin-de-porres',
    name: 'St. Martin de Porres',
    feastDate: 'November 3',
    month: 11,
    day: 3,
    title: 'Dominican Lay Brother and Patron of Social Justice (1579–1639)',
    butlerVolume: "Butler's Lives of the Saints — Vol. XI (November 3)",
    patronage: ['Mixed-Race Peoples', 'Social Justice', 'Public Health Workers', 'Barbers', 'Peru'],
    symbols: ['Dominican Habit and Rosary', 'Humble Broom', 'Crucifix', 'Dog, Cat, and Mouse Eating Together'],
    quote: 'Compassion, my dear Brother, is preferable to cleanliness. With a little soap I can easily clean my bed, but even with a flood of tears I could never wash from my soul the stain that harshness toward the unfortunate would leave there.',
    biography: [
      "As recorded in Butler's Lives of the Saints for November 3, St. Martin de Porres was born in Lima, Peru, on December 9, 1579, the son of Don Juan de Porres, a Spanish nobleman of Alcántara, and Ana Velázquez, a freedwoman of African and Native Panamanian descent. Apprenticed in youth to a barber-surgeon and apothecary, Martin acquired medical skill that he placed entirely at the service of the poor.",
      "Entering the Dominican Priory of the Holy Rosary in Lima first as a tertiary donado and later as a professed lay brother, Martin rejoiced in the humblest sweeping and menial tasks of the convent while serving as infirmarian and almoner to the entire city. He spent hours each night in ecstatic prayer before the Crucifix and the Blessed Sacrament, sometimes surrounded by heavenly light.",
      "Martin founded the Orphanage and School of Santa Cruz for homeless children, fed nearly two hundred destitute souls daily from the priory gates, healed the sick through prayer and the Sign of the Cross, and was revered across Lima as 'Martin of Charity' until his holy death on November 3, 1639."
    ],
    prayer: 'O God, who led Saint Martin de Porres by the path of humility to heavenly glory, grant that we may so follow his radiant example in this life as to merit to be exalted with him in heaven. Through our Lord Jesus Christ, your Son. Amen.',
    liturgicalColor: 'White',
    wikiSlug: 'Martin_de_Porres',
    imageUrl: '/images/saints/saint-martin-de-porres.jpg?v=20261102',
    companionSaints: [
      {
        name: 'St. Winifred (Wenefride) of Wales',
        title: 'Virgin and Martyr',
        dates: '7th Century',
        shortDescription: "Noble Welsh maiden instructed by her uncle St. Beuno. Beheaded by Prince Caradoc for defending her vow of chastity and miraculously restored through St. Beuno's prayers; the healing spring where her head fell became the shrine of St. Winefride's Well."
      },
      {
        name: 'St. Hubert of Liège',
        title: 'Bishop of Liège and Apostle of the Ardennes',
        dates: 'c. 656–727',
        shortDescription: "Courtier of Aquitaine converted on Good Friday while hunting in the Ardennes forest, who became the disciple and successor of the martyred St. Lambert at Maastricht and first Bishop of Liège."
      },
      {
        name: 'St. Papoul (Papulus) of Toulouse',
        title: 'Missionary Priest and Martyr',
        dates: 'd. c. 300',
        shortDescription: "Companion of St. Saturninus of Toulouse who evangelized southern Gaul and suffered martyrdom during the Diocletian persecution at Saint-Papoul."
      }
    ]
  },
  '11-4': {
    id: 'saint-charles-borromeo',
    name: 'St. Charles Borromeo',
    feastDate: 'November 4',
    month: 11,
    day: 4,
    title: 'Cardinal Archbishop of Milan and Counter-Reformation Pastor (1538–1584)',
    butlerVolume: "Butler's Lives of the Saints — Vol. XI (November 4)",
    patronage: ['Bishops', 'Seminarians', 'Catechists', 'Spiritual Directors', 'Lombardy'],
    symbols: ['Cardinal Galero and Red Robes', 'Penitential Rope Around Neck', 'Crucifix', 'Motto "Humilitas"'],
    quote: 'Look to yourselves first, my brother priests: be sure that you first preach by the way you live. And if you must watch over so many souls, never neglect your own soul in prayer.',
    biography: [
      "As chronicled in Alban Butler's Lives of the Saints for November 4, St. Charles Borromeo was born on October 2, 1538 in the Castle of Arona upon Lake Maggiore, the son of Count Gilbert Borromeo and Margaret de' Medici. Called to Rome at twenty-two by his uncle Pope Pius IV and created Cardinal and Archbishop of Milan, he was the principal instrument in bringing the Council of Trent to its triumphant completion in 1563 and supervising the Roman Catechism.",
      "Insisting on residing personally in Milan—which had not seen a resident archbishop in eighty years—Charles held six provincial councils and eleven diocesan synods, founded the first Tridentine seminaries, established the Confraternity of Christian Doctrine with 740 Sunday schools and over 40,000 pupils, and visited the most remote Alpine valleys on foot.",
      "During the Great Plague of Milan (1576–1578), when the civic authorities fled, Charles remained in the stricken city, selling his principality and even his own bed to feed 60,000 poor daily, walking barefoot in penitential processions with a rope around his neck and the Crucifix in his hands, and personally administering Viaticum to the dying until he wore out his life at age forty-six on November 3–4, 1584."
    ],
    prayer: 'Preserve in your People, we pray, O Lord, the spirit with which you filled the Bishop Saint Charles Borromeo, that your Church may be constantly renewed and, by conforming herself to the likeness of Christ, may show his face to the world. Through Christ our Lord. Amen.',
    liturgicalColor: 'White',
    wikiSlug: 'Charles_Borromeo',
    imageUrl: '/images/saints/saint-charles-borromeo.jpg?v=20261102',
    companionSaints: [
      {
        name: 'Sts. Vitalis and Agricola',
        title: 'Martyrs of Bologna',
        dates: 'd. c. 304',
        shortDescription: "Vitalis, a Christian slave at Bologna, was tortured to death first under Diocletian to encourage his gentle master Agricola, who followed him into martyrdom nailed to a cross. St. Ambrose assisted at the solemn translation of their relics in 393."
      },
      {
        name: 'St. Joannicius the Great',
        title: 'Abbot of Mount Olympus in Bithynia',
        dates: '752–846',
        shortDescription: "Former soldier of the Byzantine guard who spent fifty years as a hermit and abbot on Mount Olympus, famed for miracles and his defense of sacred icons."
      },
      {
        name: 'St. Emeric (Imre) of Hungary',
        title: 'Royal Prince and Confessor',
        dates: 'c. 1007–1031',
        shortDescription: "Son of King St. Stephen I of Hungary and pupil of St. Gerard Sagredo, who lived in perpetual chastity and rose every midnight to chant the Psalms before the altar."
      }
    ]
  },
  '11-5': {
    id: 'saints-zechariah-and-elizabeth',
    name: 'Sts. Zechariah and Elizabeth',
    feastDate: 'November 5',
    month: 11,
    day: 5,
    title: 'Parents of St. John the Baptist (1st Century)',
    butlerVolume: "Butler's Lives of the Saints — Vol. XI (November 5)",
    patronage: ['Expectant Mothers', 'Priests in Liturgical Service', 'Elderly Married Couples'],
    symbols: ['Golden Censer of the Temple', 'Writing Tablet', 'Scroll of the Benedictus'],
    quote: 'Blessed art thou among women, and blessed is the fruit of thy womb. And whence is this to me, that the mother of my Lord should come to me?',
    biography: [
      "As recorded in Alban Butler's Lives of the Saints for November 5, both Zechariah, a priest of the priestly division of Abijah, and his wife Elizabeth, a descendant of Aaron, are praised by the Holy Spirit in the Gospel of St. Luke as 'righteous before God, walking in all the commandments and ordinances of the Lord blamelessly' (Luke 1:6).",
      "In their advanced age, while Zechariah offered incense at the golden altar within the Temple of Jerusalem, the Archangel Gabriel announced the birth of St. John the Baptist, the Precursor of the Lord. When the Blessed Virgin Mary visited Elizabeth in the hill country of Judea, the child leaped in Elizabeth's womb and she hailed Mary as the Mother of her Lord.",
      "At John's circumcision, Zechariah wrote upon a tablet, 'His name is John,' and immediately his speech was restored to prophesy the inspired Canticle of Zechariah (the Benedictus), proclaimed every morning by the universal Church at Lauds."
    ],
    prayer: 'O God, who bestowed upon Saints Zechariah and Elizabeth the grace to walk blamelessly in your commandments and to welcome the visitation of the Mother of your Son, grant that we too may rejoice in the dawn from on high that guides our feet into the way of peace. Through Christ our Lord. Amen.',
    liturgicalColor: 'White',
    wikiSlug: 'Elizabeth_(biblical_figure)',
    imageUrl: '/images/saints/saints-zechariah-elizabeth.jpg?v=20261102',
    companionSaints: [
      {
        name: 'St. Bertille of Chelles',
        title: 'Benedictine Abbess',
        dates: 'd. c. 692',
        shortDescription: "Noble Frankish nun trained at Jouarre who was chosen by Queen St. Bathildis as first Abbess of the royal Abbey of Chelles, governing it for forty-six years."
      },
      {
        name: 'Sts. Galation and Episteme',
        title: 'Spouses and Martyrs',
        dates: 'd. c. 250',
        shortDescription: "Christian husband of Emesa who converted his noble pagan bride Episteme; living in monastic continence near Mount Sinai, they suffered martyrdom together under Emperor Decius."
      },
      {
        name: 'St. Fibicius of Trier',
        title: 'Abbot and Bishop of Trier',
        dates: 'd. c. 500',
        shortDescription: "Abbot of St. Maximinus who was elected Bishop of Trier and restored Christian faith and charity across the Rhineland."
      }
    ]
  },
  '11-6': {
    id: 'saint-leonard-of-noblac',
    name: 'St. Leonard of Noblac',
    feastDate: 'November 6',
    month: 11,
    day: 6,
    title: 'Hermit and Confessor, Patron of Prisoners (d. c. 559)',
    butlerVolume: "Butler's Lives of the Saints — Vol. XI (November 6)",
    patronage: ['Prisoners and Captives', 'Mothers in Childbirth', 'Blacksmiths', 'Farmers'],
    symbols: ['Broken Fetters and Chains', 'Benedictine Habit', 'Abbot Crosier'],
    quote: 'He whose heart is set free by the grace of Christ counts it his highest joy to loose the chains of his suffering brethren.',
    biography: [
      "As recorded in Butler's Lives of the Saints for November 6, St. Leonard was a Frankish nobleman at the court of King Clovis I, converted to the Catholic Faith and instructed by St. Remigius, Archbishop of Reims. Imitating his master's charity, Leonard constantly visited prisons to instruct captives and obtained from the king the privilege of freeing those who showed true repentance.",
      "Declining a bishopric and royal honors, Leonard withdrew first to the monastery of Micy near Orléans and then into the forest of Noblac near Limoges, where a spring burst forth at his prayer.",
      "Freed prisoners flocked to his woodland hermitage to hang up their broken chains in thanksgiving and begin a new life of prayer and honest labor, forming the renowned Abbey of Saint-Léonard-de-Noblat."
    ],
    prayer: 'O God, who vouchsafed to make Blessed Leonard your Confessor shine forth with miracles in loosing the chains of captives, grant through his prayers that we may be freed from the fetters of sin and serve you in the glorious freedom of your children. Through Christ our Lord. Amen.',
    liturgicalColor: 'White',
    wikiSlug: 'Leonard_of_Noblac',
    imageUrl: '/images/saints/saint-leonard-noblac.jpg?v=20261102',
    companionSaints: [
      {
        name: 'St. Winoc of Bergues',
        title: 'Abbot in Flanders',
        dates: 'd. c. 717',
        shortDescription: "Breton prince who entered Sithiu Abbey under St. Bertin and founded the monastery of Wormhout near Dunkirk, grinding grain in his old age to feed the poor."
      },
      {
        name: 'St. Illtud (Iltutus) of Wales',
        title: 'Abbot and Master of Monastic Schools',
        dates: 'd. c. 540',
        shortDescription: "Founder of the famed monastic school of Llanilltud Fawr in Glamorgan, where he formed St. David, St. Samson, St. Magloire, and St. Gildas."
      },
      {
        name: 'St. Melaine of Rennes',
        title: 'Bishop and Confessor',
        dates: 'd. c. 530',
        shortDescription: "Bishop of Rennes and counselor to King Clovis I who presided at the First Council of Orléans in 511 and uprooted the last remnants of paganism in Brittany."
      }
    ]
  },
  '11-7': {
    id: 'saint-willibrord-of-utrecht',
    name: 'St. Willibrord of Utrecht',
    feastDate: 'November 7',
    month: 11,
    day: 7,
    title: 'First Bishop of Utrecht and Apostle of the Frisians (c. 658–739)',
    butlerVolume: "Butler's Lives of the Saints — Vol. XI (November 7)",
    patronage: ['The Netherlands', 'Luxembourg', 'Epilepsy Sufferers'],
    symbols: ['Model of Utrecht Cathedral', 'Missionary Cross', 'Episcopal Staff'],
    quote: 'In the Name of our Lord Jesus Christ, Clement Willibrord came across the sea into France in the year 690, and was ordained archbishop by the Apostolic man, Pope Sergius.',
    biography: [
      "As recorded in Butler's Lives of the Saints for November 7 (from Venerable Bede and Alcuin), St. Willibrord was born in Northumbria around 658, educated at Ripon Abbey under St. Wilfrid, and spent twelve years in Ireland studying sacred letters under St. Egbert.",
      "In 690 he sailed with eleven companions to evangelize the pagan Frisians at the mouth of the Rhine. Twice journeying to Rome, he was consecrated Archbishop of the Frisians by Pope St. Sergius I in 695 and established his see at Utrecht.",
      "Founding the great Abbey of Echternach in Luxembourg and assisted for three years by St. Boniface, Willibrord labored for nearly half a century converting tribes across Holland, Friesland, and Denmark until his peaceful death on November 7, 739."
    ],
    prayer: 'O God, who sent Saint Willibrord to proclaim the good news of your Kingdom and build up your Church among the peoples of Frisia, grant that through his intercession your Church may never lack zealous heralds of the Gospel. Through Christ our Lord. Amen.',
    liturgicalColor: 'White',
    wikiSlug: 'Willibrord',
    imageUrl: '/images/saints/saint-willibrord.jpg?v=20261102',
    companionSaints: [
      {
        name: 'St. Werenfrid of Elst',
        title: 'Priest and Co-Apostle of Friesland',
        dates: 'd. c. 760',
        shortDescription: "English monk and missionary companion of St. Willibrord who preached the Gospel at Elst and Westervoort in Gelderland."
      },
      {
        name: 'St. Prosdocimus of Padua',
        title: 'First Bishop of Padua',
        dates: 'd. c. 100',
        shortDescription: "Disciple ordained bishop by St. Peter the Apostle and sent to evangelize Venetia, founding the Church of Padua and baptizing St. Justina."
      },
      {
        name: 'St. Engelbert of Cologne',
        title: 'Archbishop of Cologne and Martyr',
        dates: 'c. 1185–1225',
        shortDescription: "Archbishop of Cologne and protector of the poor who was martyred while defending the rights and nuns of Essen Abbey."
      }
    ]
  },
  '11-8': {
    id: 'pope-saint-leo-great-and-four-crowned',
    name: 'The Four Crowned Martyrs & St. Godfrey of Amiens',
    feastDate: 'November 8',
    month: 11,
    day: 8,
    title: 'Martyrs of Rome and Pannonia (d. 306) / Bishop of Amiens (1066–1115)',
    butlerVolume: "Butler's Lives of the Saints — Vol. XI (November 8)",
    patronage: ['Sculptors and Stonecutters', 'Masons and Builders', 'Amiens'],
    symbols: ['Four Martyr Crowns', 'Sculptor Mallet and Chisel', 'Palm Branches'],
    quote: 'We will never fashion an image of a false idol with hands that have received the Body of Christ; for we adore the one living God who made heaven and earth.',
    biography: [
      "As recorded in Butler's Lives of the Saints for November 8, the Four Crowned Brothers (Santi Quattro Coronati)—Severus, Severianus, Carpophorus, and Victorinus—were four Christian brothers in Rome who suffered martyrdom under Emperor Diocletian, commemorated together with five Pannonian Christian sculptors (Claudius, Castorius, Symphorianus, Nicostratus, and Simplicius) who carved marble columns for the Emperor yet refused to sculpt a pagan statue of Aesculapius.",
      "Martyred in 306, their relics are enshrined in the ancient Basilica of Santi Quattro Coronati on the Caelian Hill in Rome.",
      "On this same day Alban Butler chronicles the life of St. Godfrey (Geoffrey), Benedictine Abbot of Nogent and Bishop of Amiens (1066–1115), who lived in monastic austerity, defended the poor, and died peacefully at the Abbey of St. Crispin in Soissons."
    ],
    prayer: 'Grant, we pray, almighty God, that the glorious intercession of the Four Crowned Martyrs and Bishop Saint Godfrey, who stood firm in confessing your name, may strengthen us in true faith and charity. Through Christ our Lord. Amen.',
    liturgicalColor: 'Red',
    wikiSlug: 'Four_Crowned_Martyrs',
    companionSaints: [
      {
        name: 'St. Willehad of Bremen',
        title: 'First Bishop of Bremen and Apostle of Saxony',
        dates: 'd. 789',
        shortDescription: "Learned Northumbrian missionary who crossed into Frisia and Saxony to continue the work of St. Boniface, becoming first Bishop of Bremen in 787."
      },
      {
        name: 'Bl. John Duns Scotus',
        title: 'Franciscan Priest and Subtle Doctor',
        dates: 'c. 1266–1308',
        shortDescription: "Franciscan theologian at Oxford, Paris, and Cologne whose celebrated defense of the Immaculate Conception of the Blessed Virgin Mary prepared the way for the dogmatic definition of 1854."
      },
      {
        name: 'St. Cybi of Holyhead',
        title: 'Cornish Bishop and Abbot in Wales',
        dates: '6th Century',
        shortDescription: "Cousin of St. David of Wales who founded the monastery of Caer Gybi (Holyhead) on Anglesey."
      }
    ]
  }
};

// Companion saints backup rotation for any calendar date without custom companions
const BUTLER_COMPANION_ROTATION: CompanionSaint[][] = [
  [
    {
      name: 'Sts. Crispin and Crispinian',
      title: 'Martyrs of Soissons',
      dates: 'd. c. 286',
      shortDescription: "Two Roman brothers who preached the Gospel in Gaul while supporting themselves and the poor as shoemakers by night until their martyrdom under Maximian."
    },
    {
      name: 'St. Gaudentius of Brescia',
      title: 'Bishop and Confessor',
      dates: 'd. c. 410',
      shortDescription: "Consecrated Bishop of Brescia by St. Ambrose of Milan, renowned for his Paschal sermons on the Holy Eucharist and his defense of St. John Chrysostom."
    },
    {
      name: 'Pope St. Boniface I',
      title: 'Bishop of Rome',
      dates: 'd. 422',
      shortDescription: "Wise shepherd of the Roman Church who supported St. Augustine of Hippo in defending the doctrine of divine grace."
    }
  ],
  [
    {
      name: 'St. Germanus of Capua',
      title: 'Bishop and Papal Legate',
      dates: 'd. c. 540',
      shortDescription: "Friend of St. Benedict of Nursia and papal legate to Constantinople who helped heal the Acacian Schism between East and West."
    },
    {
      name: 'St. Serapion of Antioch',
      title: 'Patriarch of Antioch',
      dates: 'd. 211',
      shortDescription: "Eighth Bishop of Antioch, celebrated by Eusebius and St. Jerome for his theological writings defending the four canonical Gospels."
    },
    {
      name: 'St. Alphonsus Rodriguez',
      title: 'Jesuit Lay Brother',
      dates: '1532–1617',
      shortDescription: "Humble Jesuit porter at Majorca for forty-six years who formed St. Peter Claver and answered every knock at the door as if welcoming Christ Himself."
    }
  ],
  [
    {
      name: 'St. Proclus of Constantinople',
      title: 'Patriarch and Doctor',
      dates: 'd. 446',
      shortDescription: "Disciple of St. John Chrysostom and Patriarch of Constantinople who defended the Virgin Mary's title as Mother of God (Theotokos)."
    },
    {
      name: 'St. Faro of Meaux',
      title: 'Bishop and Confessor',
      dates: 'c. 592–672',
      shortDescription: "Bishop of Meaux for nearly half a century who founded monasteries, welcomed Irish missionary monks, and sheltered the poor and blind."
    },
    {
      name: 'St. Cedd of Lastingham',
      title: 'Missionary Bishop of the East Saxons',
      dates: 'd. 664',
      shortDescription: "Monk of Lindisfarne and brother of St. Chad who evangelized Essex and founded the monastery of Lastingham."
    }
  ]
];

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export function resolveDailySaintEntry(month: number, day: number): DailySaintEntry {
  const key = `${month}-${day}`;
  const curated = getCuratedSaintPortrait(month, day);

  if (BUTLER_LIVES_ENTRIES[key]) {
    const entry = BUTLER_LIVES_ENTRIES[key];
    return {
      ...entry,
      imageUrl: curated?.imageUrl || entry.imageUrl,
      artworkTitle: curated?.artworkTitle || entry.artworkTitle,
      artworkArtist: curated?.artworkArtist || entry.artworkArtist,
    };
  }

  const exactMatch = SAINTS_DATABASE.find(s => s.month === month && s.day === day) as (DailySaintEntry | undefined);
  const butlerKeys = Object.keys(BUTLER_LIVES_ENTRIES);
  const fallbackButler = BUTLER_LIVES_ENTRIES[butlerKeys[(month * 31 + day) % butlerKeys.length]];
  const base: DailySaintEntry = exactMatch || (SAINTS_DATABASE[(month * 31 + day) % Math.max(1, SAINTS_DATABASE.length)] as DailySaintEntry) || fallbackButler;
  const fallbackIdx = (month * 31 + day) % BUTLER_COMPANION_ROTATION.length;
  const monthName = MONTH_NAMES[(month - 1 + 12) % 12] || 'October';

  return {
    ...base,
    month,
    day,
    imageUrl: curated?.imageUrl || base.imageUrl,
    artworkTitle: curated?.artworkTitle || base.artworkTitle,
    artworkArtist: curated?.artworkArtist || base.artworkArtist,
    feastDate: exactMatch ? base.feastDate : `${monthName} ${day}`,
    butlerVolume: exactMatch
      ? (base.butlerVolume || base.butlerReference || `Butler's Lives of the Saints — ${monthName} ${day}`)
      : `Butler's Lives of the Saints — ${monthName} ${day}`,
    companionSaints:
      base.companionSaints && base.companionSaints.length > 0
        ? base.companionSaints.map(c => ({
            ...c,
            dates: c.dates || c.lifespan,
            shortDescription: cleanCompanionDescription(c.shortDescription)
          }))
        : BUTLER_COMPANION_ROTATION[fallbackIdx]
  };
}

export const SaintOfTheDayView: React.FC<SaintOfTheDayViewProps> = ({
  currentMonth,
  currentDay
}) => {
  const getTodayParts = () => {
    const now = new Date();
    return {
      month: now.getMonth() + 1,
      day: now.getDate()
    };
  };

  const initialParts = {
    month: currentMonth ?? getTodayParts().month,
    day: currentDay ?? getTodayParts().day
  };

  const [activeMonth, setActiveMonth] = useState<number>(initialParts.month);
  const [activeDay, setActiveDay] = useState<number>(initialParts.day);
  const [selectedSaint, setSelectedSaint] = useState<DailySaintEntry>(() =>
    resolveDailySaintEntry(initialParts.month, initialParts.day)
  );
  const [resolvedSaintImageUrl, setResolvedSaintImageUrl] = useState<string | undefined>(
    () => resolveDailySaintEntry(initialParts.month, initialParts.day).imageUrl
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [isReadingAloud, setIsReadingAloud] = useState(false);
  const [readingCompanionIndex, setReadingCompanionIndex] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [fbCopied, setFbCopied] = useState(false);
  const [isFacebookModalOpen, setIsFacebookModalOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  // Sync when parent date props change
  useEffect(() => {
    if (currentMonth && currentDay) {
      setActiveMonth(currentMonth);
      setActiveDay(currentDay);
      const nextSaint = resolveDailySaintEntry(currentMonth, currentDay);
      setSelectedSaint(nextSaint);
      setResolvedSaintImageUrl(nextSaint.imageUrl);
      setImgError(false);
    }
  }, [currentMonth, currentDay]);

  // Automatically check for calendar day rollover so Saint of the Day updates daily
  useEffect(() => {
    const checkDailyRollover = () => {
      if (!currentMonth && !currentDay) {
        const today = getTodayParts();
        if (today.month !== activeMonth || today.day !== activeDay) {
          setActiveMonth(today.month);
          setActiveDay(today.day);
          const nextSaint = resolveDailySaintEntry(today.month, today.day);
          setSelectedSaint(nextSaint);
          setResolvedSaintImageUrl(nextSaint.imageUrl);
          setImgError(false);
        }
      }
    };

    const interval = setInterval(checkDailyRollover, 60000);
    window.addEventListener('focus', checkDailyRollover);
    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', checkDailyRollover);
    };
  }, [currentMonth, currentDay, activeMonth, activeDay]);

  // Look for an image of the Saint of the Day ONLY (via local asset or Wikimedia/Wikipedia REST API)
  useEffect(() => {
    let isCancelled = false;
    setImgError(false);
    setResolvedSaintImageUrl(selectedSaint.imageUrl);

    const isLocalSaintAsset =
      selectedSaint.imageUrl?.startsWith('/images/saints/') ||
      selectedSaint.imageUrl?.startsWith('/assets/');
    if (isLocalSaintAsset) {
      return;
    }

    const fetchSaintOfTheDayPortrait = async () => {
      const rawSlug =
        selectedSaint.wikiSlug ||
        selectedSaint.name
          .replace(/^(Sts\.|St\.|Pope St\.|Saints|Saint)\s+/i, '')
          .trim()
          .replace(/\s+/g, '_');
      const slug = rawSlug.includes('%') ? decodeURIComponent(rawSlug) : rawSlug;

      try {
        const response = await fetch(
          `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(slug)}`
        );
        if (!response.ok) return;
        const data = await response.json();
        const wikiImg: string | undefined =
          data?.originalimage?.source || data?.thumbnail?.source;
        if (!isCancelled && wikiImg) {
          setResolvedSaintImageUrl(wikiImg);
          setImgError(false);
        }
      } catch {
        // Keep existing imageUrl or sacred icon fallback
      }
    };

    fetchSaintOfTheDayPortrait();

    return () => {
      isCancelled = true;
    };
  }, [selectedSaint]);

  const handleShiftDay = (deltaDays: number) => {
    const baseDate = new Date(new Date().getFullYear(), activeMonth - 1, activeDay, 12, 0, 0);
    baseDate.setDate(baseDate.getDate() + deltaDays);
    const nextMonth = baseDate.getMonth() + 1;
    const nextDay = baseDate.getDate();
    setActiveMonth(nextMonth);
    setActiveDay(nextDay);
    const nextSaint = resolveDailySaintEntry(nextMonth, nextDay);
    setSelectedSaint(nextSaint);
    setResolvedSaintImageUrl(nextSaint.imageUrl);
    setImgError(false);
    SacredReader.stop();
    setIsReadingAloud(false);
    setReadingCompanionIndex(null);
  };

  const handleResetToToday = () => {
    const fallbackToday = getTodayParts();
    const today = {
      month: currentMonth ?? fallbackToday.month,
      day: currentDay ?? fallbackToday.day
    };
    setActiveMonth(today.month);
    setActiveDay(today.day);
    const nextSaint = resolveDailySaintEntry(today.month, today.day);
    setSelectedSaint(nextSaint);
    setResolvedSaintImageUrl(nextSaint.imageUrl);
    setImgError(false);
    SacredReader.stop();
    setIsReadingAloud(false);
    setReadingCompanionIndex(null);
  };

  // Combine built-in Butler entries and SAINTS_DATABASE for directory search
  const combinedDirectory: DailySaintEntry[] = React.useMemo(() => {
    const map = new Map<string, DailySaintEntry>();
    for (const s of SAINTS_DATABASE) {
      map.set(`${s.month}-${s.day}`, resolveDailySaintEntry(s.month, s.day));
    }
    for (const key of Object.keys(BUTLER_LIVES_ENTRIES)) {
      const b = BUTLER_LIVES_ENTRIES[key];
      map.set(key, resolveDailySaintEntry(b.month, b.day));
    }
    return Array.from(map.values()).sort((a, b) =>
      a.month !== b.month ? a.month - b.month : a.day - b.day
    );
  }, []);

  const filteredSaints = combinedDirectory.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.feastDate.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.patronage.some(p => p.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (s.companionSaints && s.companionSaints.some(c => c.name.toLowerCase().includes(searchQuery.toLowerCase())))
  );

  const normalizedColorKey = normalizeLiturgicalColor(selectedSaint.liturgicalColor);
  const colorInfo = LITURGICAL_COLORS_INFO[normalizedColorKey] || LITURGICAL_COLORS_INFO.white;
  const biographyParagraphs = getBiographyParagraphs(selectedSaint.biography);
  const quoteText = getQuoteText(selectedSaint.quote);

  const handleReadAloud = () => {
    if (isReadingAloud) {
      SacredReader.stop();
      setIsReadingAloud(false);
      return;
    }

    SacredReader.stop();
    setReadingCompanionIndex(null);
    const fullText = `${selectedSaint.name}. ${selectedSaint.title}. Feast Day: ${selectedSaint.feastDate}. From Butler's Lives of the Saints. "${quoteText}". Biography: ${biographyParagraphs.join(' ')} Collect Prayer: ${selectedSaint.prayer}`;
    setIsReadingAloud(true);
    SacredReader.speak(fullText, () => setIsReadingAloud(false));
  };

  const handleReadCompanion = (companion: CompanionSaint, idx: number) => {
    if (readingCompanionIndex === idx) {
      SacredReader.stop();
      setReadingCompanionIndex(null);
      return;
    }

    SacredReader.stop();
    setIsReadingAloud(false);
    setReadingCompanionIndex(idx);
    const text = `${companion.name}. ${companion.title}. ${cleanCompanionDescription(companion.shortDescription)}`;
    SacredReader.speak(text, () => setReadingCompanionIndex(null));
  };

  const handleCopy = () => {
    const companionsText = selectedSaint.companionSaints?.length
      ? `\n\nOther Saints Commemorated Today:\n` +
        selectedSaint.companionSaints
          .map((c, i) => `${i + 2}. ${c.name} (${c.title}): ${cleanCompanionDescription(c.shortDescription)}`)
          .join('\n')
      : '';

    const fullText = `${selectedSaint.name} (${selectedSaint.feastDate})\n${selectedSaint.title}\nSource: ${selectedSaint.butlerVolume || "Butler's Lives of the Saints"}\n\n"${quoteText}"\n\n${biographyParagraphs.join('\n\n')}\n\nPrayer: ${selectedSaint.prayer}${companionsText}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const companionSaints = (selectedSaint.companionSaints || []).slice(0, 3);
  const [isDirectoryOpen, setIsDirectoryOpen] = useState(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [isSettingsMenuOpen, setIsSettingsMenuOpen] = useState(false);
  const settingsMenuRef = React.useRef<HTMLDivElement | null>(null);
  const [galleryMonthFilter, setGalleryMonthFilter] = useState<number>(0);
  const [gallerySearch, setGallerySearch] = useState('');

  useEffect(() => {
    if (!isSettingsMenuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (settingsMenuRef.current && !settingsMenuRef.current.contains(e.target as Node)) {
        setIsSettingsMenuOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSettingsMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isSettingsMenuOpen]);

  const filteredGallerySaints = React.useMemo(() => {
    const q = gallerySearch.trim().toLowerCase();
    return combinedDirectory.filter((s) => {
      if (galleryMonthFilter !== 0 && s.month !== galleryMonthFilter) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.feastDate.toLowerCase().includes(q) ||
        (s.artworkArtist && s.artworkArtist.toLowerCase().includes(q)) ||
        (s.artworkTitle && s.artworkTitle.toLowerCase().includes(q))
      );
    });
  }, [combinedDirectory, galleryMonthFilter, gallerySearch]);

  const isAlbertTheGreat = selectedSaint.id === 'saint-albert-the-great';

  const lifespanLabel =
    selectedSaint.birthYear || selectedSaint.deathYear
      ? [selectedSaint.birthYear, selectedSaint.deathYear].filter(Boolean).join(' – ')
      : '';

  const facebookPostCaption = React.useMemo(() => {
    if (isAlbertTheGreat) {
      return `SAINT OF THE DAY — NOVEMBER 15
St. Albert the Great (c. 1200 – November 15, 1280)
Dominican Bishop and Doctor of the Church · Patron of Natural Scientists

“The greater and more persistent your confidence in God, the more abundantly you will receive all that you ask.”

Why St. Albert was Great
• Master of St. Thomas Aquinas — Teaching at Paris and Cologne, he discerned and defended the quiet brilliance of his greatest pupil, proclaiming that the “Dumb Ox” would one day make his doctrine resound throughout the whole world.
• Doctor Universalis — Revered across Christendom for mastering theology, philosophy, physics, astronomy, botany, chemistry, and zoology—harmonizing human science with divine revelation.
• Shepherd & Peacemaker — As Dominican Provincial and Bishop of Regensburg, he walked his diocese on foot with a wooden staff and reconciled warring cities with humility and wisdom.

Collect Prayer:
${selectedSaint.prayer}

St. Albert the Great, pray for us!

#SaintOfTheDay #StAlbertTheGreat #CatholicSaints #DoctorOfTheChurch #SoulSanctum`;
    }

    const datesPart = lifespanLabel ? ` (${lifespanLabel})` : '';
    const leadBio = biographyParagraphs[0] || '';
    return `SAINT OF THE DAY — ${selectedSaint.feastDate.toUpperCase()}
${selectedSaint.name}${datesPart}
${selectedSaint.title}

${quoteText ? `“${quoteText}”\n\n` : ''}${leadBio}

Collect Prayer:
${selectedSaint.prayer}

${selectedSaint.name}, pray for us!

#SaintOfTheDay #CatholicSaints #LivesOfTheSaints #SoulSanctum`;
  }, [isAlbertTheGreat, lifespanLabel, selectedSaint, quoteText, biographyParagraphs]);

  const handleCopyFacebookPost = () => {
    navigator.clipboard.writeText(facebookPostCaption);
    setFbCopied(true);
    setTimeout(() => setFbCopied(false), 2000);
  };

  const handleDownloadFacebookGraphic = async () => {
    if (isAlbertTheGreat) {
      const link = document.createElement('a');
      link.href = '/assets/st_albert_the_great_facebook_post.png';
      link.download = 'st-albert-the-great-facebook-post.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }

    // Dynamic high-resolution serif canvas export (1080x1350, 4:5 Facebook portrait feed standard)
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#FAF6EE';
    ctx.fillRect(0, 0, 1080, 1350);

    // Top dark Baroque showcase band
    ctx.fillStyle = '#1A120C';
    ctx.fillRect(0, 0, 1080, 572);

    ctx.strokeStyle = '#B88A3B';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 572);
    ctx.lineTo(1080, 572);
    ctx.stroke();

    ctx.strokeStyle = '#D6C5A3';
    ctx.lineWidth = 2;
    ctx.strokeRect(24, 596, 1032, 730);

    const drawTextAndDownload = () => {
      ctx.textBaseline = 'top';
      ctx.fillStyle = '#DFC082';
      ctx.font = '600 16px "Cinzel", Georgia, serif';
      ctx.fillText(`SAINT OF THE DAY · ${selectedSaint.feastDate.toUpperCase()}`, 476, 86);

      ctx.fillStyle = '#FAF6EE';
      ctx.font = '700 50px "Libre Baskerville", Baskerville, Georgia, serif';
      const titleWords = selectedSaint.name.split(/\s+/);
      let titleLine = '';
      let titleY = 126;
      for (let i = 0; i < titleWords.length; i++) {
        const test = titleLine ? `${titleLine} ${titleWords[i]}` : titleWords[i];
        if (ctx.measureText(test).width > 540 && titleLine) {
          ctx.fillText(titleLine, 476, titleY);
          titleY += 60;
          titleLine = titleWords[i];
        } else {
          titleLine = test;
        }
      }
      if (titleLine) {
        ctx.fillText(titleLine, 476, titleY);
        titleY += 66;
      }

      ctx.fillStyle = '#DFC082';
      ctx.font = '400 22px "Calluna", Georgia, serif';
      ctx.fillText(selectedSaint.title, 476, titleY + 6, 540);

      if (lifespanLabel) {
        ctx.fillStyle = '#F5EFE4';
        ctx.font = '600 19px "Cinzel", Georgia, serif';
        ctx.fillText(lifespanLabel, 476, titleY + 46, 540);
      }

      const wrapText = (text: string, x: number, startY: number, maxWidth: number, lineHeight: number, font: string, color: string, maxLines = 12) => {
        ctx.font = font;
        ctx.fillStyle = color;
        const words = text.split(/\s+/);
        let line = '';
        let y = startY;
        let linesDrawn = 0;
        for (let i = 0; i < words.length; i++) {
          const testLine = line ? `${line} ${words[i]}` : words[i];
          if (ctx.measureText(testLine).width > maxWidth && line) {
            ctx.fillText(line, x, y);
            y += lineHeight;
            linesDrawn++;
            if (linesDrawn >= maxLines) return y;
            line = words[i];
          } else {
            line = testLine;
          }
        }
        if (line && linesDrawn < maxLines) {
          ctx.fillText(line, x, y);
          y += lineHeight;
        }
        return y;
      };

      let nextY = 626;
      if (quoteText) {
        nextY = wrapText(`“${quoteText}”`, 68, nextY, 944, 44, '400 32px "Calluna", Georgia, serif', '#1C1917', 5) + 26;
      }

      ctx.strokeStyle = '#C9A66B';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(68, nextY);
      ctx.lineTo(1012, nextY);
      ctx.stroke();

      const summary = biographyParagraphs[0] || '';
      wrapText(summary, 68, nextY + 28, 944, 34, '400 22px "Calluna", Georgia, serif', '#292524', 12);

      ctx.strokeStyle = '#E5DAC3';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(68, 1274);
      ctx.lineTo(1012, 1274);
      ctx.stroke();

      ctx.fillStyle = '#78716C';
      ctx.font = '600 18px "Cinzel", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('Soul Sanctum', 540, 1286);
      ctx.textAlign = 'left';

      const link = document.createElement('a');
      link.href = canvas.toDataURL('image/png');
      link.download = `${selectedSaint.id || 'saint-of-the-day'}-facebook-post.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    };

    if (resolvedSaintImageUrl) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        ctx.strokeStyle = '#B88A3B';
        ctx.lineWidth = 3;
        ctx.strokeRect(52, 32, 364, 480);
        ctx.drawImage(img, 54, 34, 360, 476);
        drawTextAndDownload();
      };
      img.onerror = drawTextAndDownload;
      img.src = resolvedSaintImageUrl;
    } else {
      drawTextAndDownload();
    }
  };

  const romanNumerals = ['II', 'III', 'IV'];

  return (
    <div className="max-w-6xl mx-auto pt-0 pb-8">
      <div className="bg-white/45 dark:bg-stone-950/50 backdrop-blur-xl backdrop-saturate-150 rounded-xl border border-white/60 dark:border-stone-700/60 ring-1 ring-inset ring-white/40 dark:ring-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.28)] p-6 sm:p-10 space-y-10">
        {/* Editorial Masthead & Daily Navigation Bar */}
        <header className="border-b border-stone-900/15 dark:border-stone-700/60 pb-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider uppercase text-amber-950 dark:text-amber-300">
              <span>Alban Butler&apos;s Lives of the Saints</span>
              <span aria-hidden="true">·</span>
              <span>Daily Roman Martyrology</span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <h1 className="font-serif text-3xl sm:text-5xl font-bold text-stone-950 dark:text-stone-100 tracking-tight drop-shadow-2xs leading-none">
                Saint of the Day
              </h1>

              {/* Interactive Date Switcher (Left) & Settings Icon Menu (Right) */}
              <div className="flex flex-wrap items-center gap-2 self-start sm:self-end">
                {(activeMonth !== (currentMonth ?? getTodayParts().month) ||
                  activeDay !== (currentDay ?? getTodayParts().day)) && (
                  <button
                    onClick={handleResetToToday}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-800/90 hover:bg-amber-900 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                    title="Return to Today's Feast"
                  >
                    <span>Today</span>
                  </button>
                )}

                <div className="inline-flex items-center bg-white/50 dark:bg-stone-900/55 backdrop-blur-md border border-white/70 dark:border-stone-700/70 rounded-xl p-1 shadow-xs">
                  <button
                    onClick={() => handleShiftDay(-1)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-stone-900 dark:text-stone-200 hover:bg-white/60 dark:hover:bg-stone-800/70 transition-colors cursor-pointer"
                    title="Previous Day"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span className="hidden sm:inline">Previous</span>
                  </button>

                  <div className="flex items-center gap-2 px-3.5 py-1.5 text-stone-950 dark:text-stone-100 text-xs sm:text-sm font-serif font-bold border-x border-stone-900/15 dark:border-stone-700/60">
                    <Calendar className="w-3.5 h-3.5 text-amber-800 dark:text-amber-400" />
                    <span>{selectedSaint.feastDate}</span>
                  </div>

                  <button
                    onClick={() => handleShiftDay(1)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-stone-900 dark:text-stone-200 hover:bg-white/60 dark:hover:bg-stone-800/70 transition-colors cursor-pointer"
                    title="Next Day"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Settings Icon Dropdown Menu (Gallery & Directory) */}
                <div className="relative" ref={settingsMenuRef}>
                  <button
                    type="button"
                    onClick={() => setIsSettingsMenuOpen((prev) => !prev)}
                    aria-expanded={isSettingsMenuOpen}
                    aria-haspopup="menu"
                    aria-label="Settings"
                    className={`inline-flex items-center justify-center p-2.5 rounded-xl border backdrop-blur-md shadow-xs transition-colors cursor-pointer ${
                      isSettingsMenuOpen || isDirectoryOpen || isGalleryOpen
                        ? 'bg-amber-800 text-white border-amber-700'
                        : 'bg-white/50 dark:bg-stone-900/55 border-white/70 dark:border-stone-700/70 text-stone-900 dark:text-stone-200 hover:bg-white/75 dark:hover:bg-stone-800/75'
                    }`}
                    title="Settings"
                  >
                    <Settings className="w-4 h-4 shrink-0" />
                  </button>

                  {isSettingsMenuOpen && (
                    <div
                      role="menu"
                      className="absolute right-0 mt-2 w-56 rounded-xl bg-white/95 dark:bg-stone-900/95 backdrop-blur-xl border border-stone-200/90 dark:border-stone-700/80 shadow-xl py-1.5 z-40 animate-in fade-in duration-150"
                    >
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setIsSettingsMenuOpen(false);
                          setGalleryMonthFilter(0);
                          setIsGalleryOpen(true);
                        }}
                        className={`w-full px-3.5 py-2.5 text-left flex items-center gap-3 text-xs transition-colors cursor-pointer ${
                          isGalleryOpen
                            ? 'bg-amber-800/15 text-amber-950 dark:text-amber-300 font-semibold'
                            : 'text-stone-900 dark:text-stone-100 hover:bg-stone-100 dark:hover:bg-stone-800/80'
                        }`}
                      >
                        <Images className="w-4 h-4 text-amber-800 dark:text-amber-400 shrink-0" />
                        <div className="min-w-0">
                          <div className="font-semibold">Gallery</div>
                          <div className="text-[11px] text-stone-600 dark:text-stone-400">
                            366 sacred portraits (Jan–Dec)
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setIsSettingsMenuOpen(false);
                          setIsDirectoryOpen((prev) => !prev);
                        }}
                        className={`w-full px-3.5 py-2.5 text-left flex items-center gap-3 text-xs transition-colors cursor-pointer ${
                          isDirectoryOpen
                            ? 'bg-amber-800/15 text-amber-950 dark:text-amber-300 font-semibold'
                            : 'text-stone-900 dark:text-stone-100 hover:bg-stone-100 dark:hover:bg-stone-800/80'
                        }`}
                      >
                        <BookOpen className="w-4 h-4 text-amber-800 dark:text-amber-400 shrink-0" />
                        <div className="min-w-0">
                          <div className="font-semibold">Directory</div>
                          <div className="text-[11px] text-stone-600 dark:text-stone-400">
                            {isDirectoryOpen ? 'Hide Butler’s Directory' : 'Search saints by date or name'}
                          </div>
                        </div>
                      </button>

                      <a
                        href={`/saint-of-the-day-reels?month=${activeMonth}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        role="menuitem"
                        onClick={() => setIsSettingsMenuOpen(false)}
                        className="w-full px-3.5 py-2.5 text-left flex items-center gap-3 text-xs text-stone-900 dark:text-stone-100 hover:bg-stone-100 dark:hover:bg-stone-800/80 transition-colors"
                      >
                        <Film className="w-4 h-4 text-amber-800 dark:text-amber-400 shrink-0" />
                        <div className="min-w-0">
                          <div className="font-semibold">2-Min Saint Reels</div>
                          <div className="text-[11px] text-stone-600 dark:text-stone-400">
                            Jan 1 – Dec 31 video series
                          </div>
                        </div>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Collapsible Search & Calendar Directory Panel */}
          {isDirectoryOpen && (
            <div className="mt-6 pt-6 border-t border-stone-900/15 dark:border-stone-700/60 animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-stone-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search saint name, patronage, symbol, or date..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/65 dark:bg-stone-900/65 backdrop-blur-md border border-white/75 dark:border-stone-700 text-sm focus:outline-none focus:ring-2 focus:ring-amber-700 text-stone-950 dark:text-stone-100 placeholder:text-stone-600"
                  />
                </div>
                <span className="text-xs font-medium text-stone-800 dark:text-stone-300">
                  Showing {filteredSaints.length} feast days in Butler&apos;s Directory
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-72 overflow-y-auto pr-1">
                {filteredSaints.map((saint) => {
                  const isSelected = saint.id === selectedSaint.id && saint.feastDate === selectedSaint.feastDate;
                  return (
                    <button
                      key={`${saint.id}-${saint.month}-${saint.day}`}
                      onClick={() => {
                        SacredReader.stop();
                        setIsReadingAloud(false);
                        setReadingCompanionIndex(null);
                        setActiveMonth(saint.month);
                        setActiveDay(saint.day);
                        const resolved = resolveDailySaintEntry(saint.month, saint.day);
                        setSelectedSaint(resolved);
                        setResolvedSaintImageUrl(resolved.imageUrl);
                        setImgError(false);
                        setIsDirectoryOpen(false);
                      }}
                      className={`text-left p-2.5 rounded-lg border backdrop-blur-md transition-all flex items-center gap-3 cursor-pointer ${
                        isSelected
                          ? 'bg-amber-800/90 text-white border-amber-700 shadow-xs'
                          : 'bg-white/50 dark:bg-stone-900/55 hover:bg-white/75 dark:hover:bg-stone-800/75 text-stone-950 dark:text-stone-100 border-white/65 dark:border-stone-700/60'
                      }`}
                    >
                      {saint.imageUrl && (
                        <img
                          src={saint.imageUrl}
                          alt={saint.name}
                          loading="lazy"
                          className="w-10 h-12 rounded-md object-cover object-top shrink-0 bg-stone-900 border border-amber-700/30"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <div className="font-serif font-bold text-sm leading-snug truncate">
                            {saint.name}
                          </div>
                          <span className={`text-[11px] font-semibold shrink-0 ${
                            isSelected ? 'text-amber-200' : 'text-amber-950 dark:text-amber-400'
                          }`}>
                            {saint.feastDate}
                          </span>
                        </div>
                        <div className={`text-xs mt-0.5 truncate ${isSelected ? 'text-amber-100' : 'text-stone-700 dark:text-stone-400'}`}>
                          {saint.title}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </header>

        {/* Principal Saint of the Day — Frosted Glass Missal Spread */}
        <article className="bg-white/35 dark:bg-stone-900/40 backdrop-blur-md rounded-xl border border-white/60 dark:border-stone-700/60 shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Column (4 cols): Sacred Portrait & Liturgical Dossier */}
            <div className="lg:col-span-4 bg-white/25 dark:bg-stone-950/35 border-b lg:border-b-0 lg:border-r border-white/50 dark:border-stone-700/60 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                {/* Sacred Portrait Frame */}
                <div className="relative mx-auto max-w-[280px] lg:max-w-none aspect-[4/5] rounded-xl overflow-hidden bg-stone-900 border border-amber-700/35 shadow-md mb-6">
                  {resolvedSaintImageUrl && !imgError ? (
                    <img
                      src={resolvedSaintImageUrl}
                      alt={selectedSaint.name}
                      onError={() => setImgError(true)}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-103"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-stone-800 to-stone-950">
                      <SaintWithHaloIcon className="w-16 h-16 text-amber-400/90 mb-3" />
                      <span className="font-serif italic text-base text-amber-100">
                        {selectedSaint.name}
                      </span>
                      <span className="text-xs text-stone-400 mt-1">
                        {selectedSaint.feastDate}
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 ring-1 ring-inset ring-white/20 rounded-xl pointer-events-none" />
                </div>

                {selectedSaint.artworkArtist && (
                  <p
                    className="font-serif italic text-[11px] text-stone-700/85 dark:text-stone-400 text-center -mt-4 mb-5 px-2 truncate"
                    title={
                      selectedSaint.artworkTitle
                        ? `${selectedSaint.artworkTitle} — ${selectedSaint.artworkArtist}`
                        : selectedSaint.artworkArtist
                    }
                  >
                    {selectedSaint.artworkArtist}
                  </p>
                )}

                {/* Clean Unboxed Liturgical Dossier */}
                <dl className="divide-y divide-stone-900/15 dark:divide-stone-700/60 text-sm">
                  <div className="py-3 flex items-baseline justify-between gap-4">
                    <dt className="text-xs uppercase tracking-wider text-stone-700 dark:text-stone-300 font-semibold">
                      Feast Day
                    </dt>
                    <dd className="font-serif font-bold text-base text-stone-950 dark:text-stone-100 text-right">
                      {selectedSaint.feastDate}
                    </dd>
                  </div>

                  {lifespanLabel && (
                    <div className="py-3 flex items-baseline justify-between gap-4">
                      <dt className="text-xs uppercase tracking-wider text-stone-700 dark:text-stone-300 font-semibold">
                        Life Years
                      </dt>
                      <dd className="font-serif font-bold text-base text-stone-950 dark:text-stone-100 text-right tabular-nums">
                        {lifespanLabel}
                      </dd>
                    </div>
                  )}

                  <div className="py-3 flex items-end justify-between gap-4">
                    <dt className="text-xs uppercase tracking-wider text-stone-700 dark:text-stone-300 font-semibold leading-snug">
                      <span className="block">Liturgical</span>
                      <span className="block">Vestments</span>
                    </dt>
                    <dd className="font-serif text-base text-stone-950 dark:text-stone-100 text-right whitespace-nowrap leading-none">
                      {colorInfo.name.toLowerCase().includes('white') ? 'White / Gold' : colorInfo.name}
                    </dd>
                  </div>

                  <div className="py-3">
                    <dt className="text-xs uppercase tracking-wider text-stone-700 dark:text-stone-300 font-semibold mb-1">
                      Patronage
                    </dt>
                    <dd className="font-serif text-base text-stone-950 dark:text-stone-100 leading-snug">
                      {selectedSaint.patronage.join(' · ')}
                    </dd>
                  </div>

                  <div className="py-3">
                    <dt className="text-xs uppercase tracking-wider text-stone-700 dark:text-stone-300 font-semibold mb-1">
                      Sacred Attributes
                    </dt>
                    <dd className="font-serif text-base text-stone-950 dark:text-stone-100 leading-snug">
                      {selectedSaint.symbols.join(' · ')}
                    </dd>
                  </div>

                  <div className="py-3">
                    <dt className="text-xs uppercase tracking-wider text-stone-700 dark:text-stone-300 font-semibold mb-1">
                      Historical Source
                    </dt>
                    <dd className="text-xs font-medium text-stone-800 dark:text-stone-300 leading-relaxed">
                      {selectedSaint.butlerVolume || "Alban Butler's Lives of the Saints"}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Audio & Copy Utility Bar */}
              <div className="pt-6 mt-6 border-t border-stone-900/15 dark:border-stone-700/60 flex items-center gap-2.5">
                <button
                  onClick={handleReadAloud}
                  className={`inline-flex items-center justify-center p-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    isReadingAloud
                      ? 'bg-amber-700 text-white'
                      : 'bg-stone-900/90 hover:bg-stone-900 dark:bg-stone-800 dark:hover:bg-stone-700 text-white'
                  }`}
                  title={isReadingAloud ? 'Stop Reading' : 'Listen to Life & Prayer'}
                  aria-label={isReadingAloud ? 'Stop Reading' : 'Listen to Life & Prayer'}
                >
                  {isReadingAloud ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>

                <button
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center p-2.5 rounded-lg border border-white/70 dark:border-stone-700 bg-white/55 dark:bg-stone-900/60 hover:bg-white/80 dark:hover:bg-stone-800 text-stone-900 dark:text-stone-200 text-xs font-semibold backdrop-blur-md transition-colors cursor-pointer"
                  title={copied ? 'Copied' : 'Copy Saint Biography & Martyrology'}
                  aria-label={copied ? 'Copied' : 'Copy Saint Biography & Martyrology'}
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>

                <button
                  onClick={() => setIsFacebookModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-white/70 dark:border-stone-700 bg-white/55 dark:bg-stone-900/60 hover:bg-white/80 dark:hover:bg-stone-800 text-stone-900 dark:text-stone-200 text-xs font-semibold backdrop-blur-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  title="Open Facebook Post Card & Caption"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Facebook Post</span>
                </button>

                {(() => {
                  const key = `${String(selectedSaint.month).padStart(2, '0')}-${String(selectedSaint.day).padStart(2, '0')}`;
                  const reelHref = RENDERED_SAINT_REEL_SLUGS[key];
                  return reelHref ? (
                    <a
                      href={reelHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg bg-amber-800 hover:bg-amber-900 text-white text-xs font-semibold shadow-xs transition-colors whitespace-nowrap shrink-0"
                      title={`Watch 2-Minute Reel for ${selectedSaint.feastDate}`}
                    >
                      <Film className="w-4 h-4" />
                      <span>2-Min Reel</span>
                    </a>
                  ) : (
                    <a
                      href={`/saint-of-the-day-reels?month=${selectedSaint.month}#day-${key}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-white/70 dark:border-stone-700 bg-white/55 dark:bg-stone-900/60 hover:bg-white/80 dark:hover:bg-stone-800 text-stone-900 dark:text-stone-200 text-xs font-semibold backdrop-blur-md transition-colors whitespace-nowrap shrink-0"
                      title="Open Saint of the Day 2-Min Reel Series (Jan 1 – Dec 31)"
                    >
                      <Film className="w-4 h-4" />
                      <span>Reel Series</span>
                    </a>
                  );
                })()}
              </div>
            </div>

            {/* Right Column (8 cols): Title, Epigraph, Biography & Collect Prayer — Solid White Background for Lengthy Reading */}
            <div className="lg:col-span-8 bg-white dark:bg-stone-900 p-6 sm:p-10 lg:p-12 flex flex-col justify-between space-y-8">
              <div className="space-y-8">
                {/* Saint Title Block */}
                <div className="border-b border-stone-200 dark:border-stone-700/60 pb-6">
                  <div className="text-xs font-semibold uppercase tracking-widest text-red-950 dark:text-amber-300 mb-2">
                    I. Principal Feast
                  </div>
                  <h2 className="font-serif text-3xl sm:text-5xl font-bold text-stone-950 dark:text-stone-100 leading-tight mb-2">
                    {selectedSaint.name}
                  </h2>
                  <p className="font-serif italic text-lg sm:text-xl text-stone-800 dark:text-stone-300">
                    {selectedSaint.title}
                  </p>
                </div>

                {/* Epigraph Quote */}
                {quoteText && (
                  <blockquote className="py-5 px-6 bg-[#FAF8F5] dark:bg-stone-950/50 border-y border-amber-900/20 dark:border-amber-500/25 text-center rounded-xl">
                    <p className="font-serif italic text-lg sm:text-2xl text-stone-950 dark:text-stone-100 leading-relaxed max-w-2xl mx-auto">
                      &ldquo;{quoteText}&rdquo;
                    </p>
                  </blockquote>
                )}

                {/* Biography with Illuminated Missal Drop-Cap */}
                <div className="space-y-5">
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-700 dark:text-stone-300">
                    Life &amp; Apostolic Witness
                  </h3>
                  <div className="space-y-5 font-serif text-stone-950 dark:text-stone-100 text-lg sm:text-[1.2rem] leading-[1.8]">
                    {biographyParagraphs.map((paragraph, index) => (
                      <p
                        key={index}
                        className={index === 0 ? 'saint-drop-cap' : ''}
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              {/* Traditional Missal Collect Prayer */}
              <div className="pt-8 border-t border-stone-200 dark:border-stone-700/60">
                <div className="space-y-1 mb-3">
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-red-950 dark:text-amber-300">
                    Collect
                  </h3>
                  <p className="font-serif italic text-sm text-red-950/85 dark:text-amber-300/85">
                    Let us pray
                  </p>
                </div>
                <p className="font-serif italic text-stone-950 dark:text-stone-100 text-lg sm:text-xl leading-relaxed">
                  {selectedSaint.prayer}
                </p>
              </div>
            </div>
          </div>
        </article>

        {/* Companion Saints of the Day — 3-Column Roman Martyrology Grid with White Reading Surface */}
        {companionSaints.length > 0 && (
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-stone-900/15 dark:border-stone-700/60 pb-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-amber-950 dark:text-amber-300 mb-1">
                  Also Commemorated on {selectedSaint.feastDate}
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-950 dark:text-stone-100">
                  Companion Saints of the Day
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {companionSaints.map((companion, idx) => {
                const isSpeakingThis = readingCompanionIndex === idx;
                return (
                  <article
                    key={`${companion.name}-${idx}`}
                    className="bg-white dark:bg-stone-900 rounded-xl border border-stone-200/90 dark:border-stone-700/60 p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="font-serif font-bold text-sm tracking-widest text-red-950 dark:text-amber-300">
                          {romanNumerals[idx] || idx + 2}.
                        </span>

                        <button
                          onClick={() => handleReadCompanion(companion, idx)}
                          className={`inline-flex items-center justify-center p-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                            isSpeakingThis
                              ? 'bg-amber-700 text-white'
                              : 'bg-white/55 dark:bg-stone-800/70 hover:bg-white/80 dark:hover:bg-stone-700 text-stone-900 dark:text-stone-200 border border-white/60 dark:border-stone-700'
                          }`}
                          title={isSpeakingThis ? `Stop reading ${companion.name}` : `Listen to ${companion.name}`}
                          aria-label={isSpeakingThis ? `Stop reading ${companion.name}` : `Listen to ${companion.name}`}
                        >
                          {isSpeakingThis ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                        </button>
                      </div>

                      <h4 className="font-serif text-xl sm:text-2xl font-bold text-stone-950 dark:text-stone-100 leading-snug mb-1">
                        {companion.name}
                      </h4>

                      <div className="text-xs font-medium text-stone-700 dark:text-stone-300 mb-4 pb-3 border-b border-stone-900/15 dark:border-stone-700/60">
                        <span>{companion.title}</span>
                        {companion.dates && (
                          <>
                            <span aria-hidden="true"> · </span>
                            <span>{companion.dates}</span>
                          </>
                        )}
                      </div>

                      <p className="font-serif text-base text-stone-950 dark:text-stone-200 leading-relaxed">
                        {cleanCompanionDescription(companion.shortDescription)}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}
        {/* Serif Facebook Post Modal */}
        {isFacebookModalOpen && (
          <div
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setIsFacebookModalOpen(false)}
          >
            <div
              className="bg-[#FAF6EE] dark:bg-stone-950 rounded-xl border border-stone-300 dark:border-stone-700 max-w-2xl w-full shadow-2xl overflow-hidden my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-6 py-4 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between gap-4 bg-white dark:bg-stone-900">
                <div>
                  <h3 className="font-serif text-xl font-bold text-stone-900 dark:text-stone-100">
                    Facebook Post · {selectedSaint.name}
                  </h3>
                  <p className="text-xs text-stone-600 dark:text-stone-400">
                    {selectedSaint.feastDate} {lifespanLabel ? `· ${lifespanLabel}` : ''} · 1080 × 1350 px (4:5 Facebook Feed)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsFacebookModalOpen(false)}
                  className="p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-600 dark:text-stone-300 cursor-pointer"
                  aria-label="Close Facebook Post modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6 max-h-[82vh] overflow-y-auto">
                {/* Visual Serif Card Preview */}
                {isAlbertTheGreat ? (
                  <div className="max-w-md mx-auto rounded-xl overflow-hidden border border-stone-300 dark:border-stone-700 shadow-md bg-[#FAF6EE]">
                    <img
                      src="/assets/st_albert_the_great_facebook_post.png"
                      alt="St. Albert the Great Facebook Post"
                      className="w-full h-auto block"
                    />
                  </div>
                ) : (
                <div className="rounded-xl overflow-hidden border border-stone-300 dark:border-stone-700 shadow-md grid grid-cols-1 md:grid-cols-12 bg-[#FAF6EE] text-stone-900">
                  <div className="md:col-span-5 bg-[#1A120C] p-5 flex flex-col items-center justify-center">
                    {resolvedSaintImageUrl && !imgError ? (
                      <img
                        src={resolvedSaintImageUrl}
                        alt={selectedSaint.name}
                        referrerPolicy="no-referrer"
                        className="w-full max-w-[280px] aspect-[3/4] object-cover object-top border-2 border-[#B88A3B] shadow-lg"
                      />
                    ) : (
                      <div className="w-full max-w-[280px] aspect-[3/4] flex items-center justify-center border border-[#B88A3B]/40">
                        <SaintWithHaloIcon className="w-16 h-16 text-amber-400" />
                      </div>
                    )}
                    <div className="mt-3 text-center font-serif">
                      <div className="text-xs font-bold tracking-widest uppercase text-[#DFC082]">
                        {isAlbertTheGreat ? 'Albertus Magnus' : selectedSaint.name}
                      </div>
                      {lifespanLabel && (
                        <div className="text-xs italic text-[#C8B8A2] mt-0.5">
                          {lifespanLabel}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-between space-y-4 font-serif">
                    <div className="space-y-2 border-b border-[#C9A66B]/60 pb-4">
                      <div className="text-[11px] font-bold uppercase tracking-widest text-[#8A5A19]">
                        Saint of the Day · {selectedSaint.feastDate}
                      </div>
                      <h4 className="text-3xl font-bold text-stone-950 leading-tight">
                        {selectedSaint.name}
                      </h4>
                      <p className="italic text-base text-[#6B4423]">
                        {selectedSaint.title}
                      </p>
                      {lifespanLabel && (
                        <p className="text-sm font-bold text-stone-800">
                          {isAlbertTheGreat ? 'Born c. 1200 · Died November 15, 1280' : lifespanLabel}
                        </p>
                      )}
                    </div>

                    {quoteText && (
                      <blockquote className="space-y-1.5 border-b border-[#C9A66B]/60 pb-4">
                        <p className="italic text-lg text-stone-900 leading-relaxed">
                          &ldquo;{quoteText}&rdquo;
                        </p>
                      </blockquote>
                    )}

                    <p className="text-sm text-stone-800 leading-relaxed line-clamp-5">
                      {biographyParagraphs[0]}
                    </p>

                    <div className="pt-2 border-t border-[#E5DAC3] text-xs font-cinzel text-center text-stone-500">
                      Soul Sanctum
                    </div>
                  </div>
                </div>
                )}

                {/* Actions */}
                <div className="flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={handleCopyFacebookPost}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 hover:bg-stone-50 dark:hover:bg-stone-800 text-stone-900 dark:text-stone-100 text-xs font-semibold cursor-pointer whitespace-nowrap"
                  >
                    {fbCopied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    <span>{fbCopied ? 'Caption Copied' : 'Copy Facebook Caption'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadFacebookGraphic}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#6B4423] hover:bg-[#5A381C] text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Serif Graphic (PNG)</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 366-Day Sacred Art Gallery Modal (Jan 1 – Dec 31) */}
        {isGalleryOpen && (
          <div
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-hidden"
            onClick={() => setIsGalleryOpen(false)}
          >
            <div
              className="bg-[#FAF6EE] dark:bg-stone-950 rounded-xl border border-stone-300 dark:border-stone-700 max-w-6xl w-full h-[88vh] shadow-2xl flex flex-col overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="px-5 sm:px-6 py-4 border-b border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-100">
                    Sacred Portrait Gallery · Jan 1 – Dec 31
                  </h3>
                  <p className="text-xs text-stone-600 dark:text-stone-400">
                    Showing {filteredGallerySaints.length} curated saint renditions — click any portrait to open that feast day
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="relative flex-1 sm:w-64">
                    <Search className="w-3.5 h-3.5 text-stone-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={gallerySearch}
                      onChange={(e) => setGallerySearch(e.target.value)}
                      placeholder="Filter saint, date, or artist..."
                      className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-stone-100 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-amber-700"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsGalleryOpen(false)}
                    className="p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-600 dark:text-stone-300 cursor-pointer shrink-0"
                    aria-label="Close Sacred Art Gallery"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Month Filter Strip */}
              <div className="px-5 sm:px-6 py-2.5 border-b border-stone-200 dark:border-stone-800 bg-[#F4EFE4] dark:bg-stone-900/70 flex items-center gap-1.5 overflow-x-auto shrink-0">
                <button
                  type="button"
                  onClick={() => setGalleryMonthFilter(0)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    galleryMonthFilter === 0
                      ? 'bg-amber-800 text-white shadow-xs'
                      : 'bg-white/75 dark:bg-stone-800 text-stone-800 dark:text-stone-200 hover:bg-white dark:hover:bg-stone-700'
                  }`}
                >
                  All ({combinedDirectory.length})
                </button>
                {MONTH_NAMES.map((mName, idx) => {
                  const mNum = idx + 1;
                  const isActive = galleryMonthFilter === mNum;
                  return (
                    <button
                      key={mName}
                      type="button"
                      onClick={() => setGalleryMonthFilter(mNum)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-amber-800 text-white shadow-xs'
                          : 'bg-white/75 dark:bg-stone-800 text-stone-800 dark:text-stone-200 hover:bg-white dark:hover:bg-stone-700'
                      }`}
                    >
                      {mName.slice(0, 3)}
                    </button>
                  );
                })}
              </div>

              {/* Portrait Grid */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {filteredGallerySaints.map((saint) => {
                    const isCurrent = saint.month === activeMonth && saint.day === activeDay;
                    return (
                      <button
                        key={`gallery-${saint.month}-${saint.day}`}
                        type="button"
                        onClick={() => {
                          SacredReader.stop();
                          setIsReadingAloud(false);
                          setReadingCompanionIndex(null);
                          setActiveMonth(saint.month);
                          setActiveDay(saint.day);
                          const resolved = resolveDailySaintEntry(saint.month, saint.day);
                          setSelectedSaint(resolved);
                          setResolvedSaintImageUrl(resolved.imageUrl);
                          setImgError(false);
                          setIsGalleryOpen(false);
                        }}
                        className={`group text-left rounded-xl overflow-hidden border transition-all bg-white dark:bg-stone-900 shadow-xs hover:shadow-md cursor-pointer flex flex-col ${
                          isCurrent
                            ? 'border-amber-700 ring-2 ring-amber-600/50'
                            : 'border-stone-200 dark:border-stone-800 hover:border-amber-700/60'
                        }`}
                      >
                        <div className="relative w-full aspect-[4/5] bg-stone-900 overflow-hidden">
                          {saint.imageUrl ? (
                            <img
                              src={saint.imageUrl}
                              alt={saint.name}
                              loading="lazy"
                              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <SaintWithHaloIcon className="w-10 h-10 text-amber-400/80" />
                            </div>
                          )}
                          <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-stone-950/75 backdrop-blur-xs text-[10px] font-semibold text-amber-200 tracking-wide">
                            {saint.feastDate}
                          </span>
                        </div>
                        <div className="p-2.5 flex-1 flex flex-col justify-between">
                          <div className="font-serif font-bold text-xs sm:text-sm text-stone-950 dark:text-stone-100 leading-snug line-clamp-2">
                            {saint.name}
                          </div>
                          {saint.artworkArtist && (
                            <div className="text-[10px] italic text-stone-600 dark:text-stone-400 mt-1 truncate">
                              {saint.artworkArtist}
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
