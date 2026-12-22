import React, { useMemo, useState, useRef, useEffect } from 'react';
import {
  Search,
  X,
  ChevronRight,
  BellRing,
  Timer,
  Palette,
  Sparkles,
  Flame,
  Bell,
} from 'lucide-react';
import type { ActiveTab, NavItem } from './Navigation';

export type SettingsUtilityTarget = 'alarm' | 'stopwatch' | 'background';

interface SearchableFeature {
  id: string;
  label: string;
  category: string;
  description: string;
  keywords: string;
  icon: React.ComponentType<{ className?: string }>;
  isActive?: boolean;
  onSelect: () => void;
}

const TAB_KEYWORDS: Record<ActiveTab, string> = {
  'divine-office':
    'breviary liturgy of the hours lauds vespers compline matins office of readings daytime prayer psalms audio chant',
  readings:
    'daily mass readings lectionary gospel first reading second reading responsorial psalm today',
  'bible-study':
    'bible commentary exegesis cornelius a lapide catena aurea st thomas aquinas church fathers patristic gospel study',
  saints:
    'saint of the day hagiography feast martyrs patronages biography daily saint lives',
  catechism:
    'ccc doctrine creed sacraments commandments our father pillars of faith marian eucharistic trinity teaching',
  'catholic-bibles':
    'holy bible sacred scripture 73 books web-ce douay-rheims nabre rsv-ce esv-ce old testament new testament gospels psalms verses',
  'live-mass':
    'holy mass live stream st peters basilica ewtn daily mass video watch sanctuary',
  rosary:
    'chaplet rosary divine mercy stations of the cross via crucis joyful sorrowful glorious luminous mysteries beads marian',
  'catholic-social':
    'social media ewtn facebook instagram christendom favorites community channels',
  'vatican-news':
    'vatican news holy see pope church updates catholic news world press',
  faithflix:
    'faithflix reels videos watch facebook reels catholic documentaries prevenient grace immaculate conception fatima lourdes guadalupe lanciano padre pio john paul ii',
  'fio-audio':
    'fio fm audio music gregorian chant sacred music playlists audiobooks streaming artists',
  'catholic-radio':
    'radio vatican radio ewtn radio maria relevant radio live broadcast audio stations',
  'catholic-podcasts':
    'podcasts ascension bible in a year catechism in a year word on fire bishop barron fr mike schmitz audio episodes',
  'catholic-articles':
    'articles rss feeds st paul center catholic answers word on fire essays reading blog',
  'catholic-cinema':
    'cinema movies films documentaries saints biographies classic catholic video watch',
  'magisterium-ai':
    'magisterium ai 28000 church documents encyclicals canon law cic vatican ii councils catechism search',
  'catholic-ai':
    'catholic ai assistant chat ask question theology study helper artificial intelligence',
  'visio-divina':
    'visio divina sacred art contemplation visual prayer meditation lectio painting',
  'bible-flashcards':
    'bible flashcards scripture memorization recall study cards verses quiz practice',
  quotations:
    'quotations quotes holy trinity jesus christ blessed virgin mary saints wisdom sayings',
  'spiritual-books':
    'spiritual classics books reader imitation of christ story of a soul confessions st augustine st teresa lectio library',
  'treasury-prayers':
    'treasury of prayers classic catholic prayers morning offering litanies latin prayers novena acts devotion',
  'eucharistic-miracles':
    'eucharistic miracles blessed sacrament real presence lanciano orvieto buenos aires carlo acutis scientific studies host',
  medjugorje:
    'marian apparitions fatima lourdes guadalupe akita kibeho rue du bac medjugorje our lady messages',
  'catholic-prophecy':
    'catholic prophecy end times apocalypse marian warnings saints mystics triumph immaculate heart chastisement',
  'catholic-warfare':
    'spiritual warfare armor of god st michael prayer deliverance exorcism exorcist diary binding prayers demons combat',
  apologetics:
    'catholic apologetics defense of faith heresies ecumenical councils magisterial resolutions objections sola scriptura steelman aquinas',
  'doctors-of-the-church':
    'doctors of the church 38 angelic seraphic mellifluous mysticus thomas aquinas augustine jerome ambrose gregory bonaventure teresa of avila catherine of siena therese hildegard john henry newman irenaeus pope leo xiv benedict xiv titles biographies contributions',
  'catholic-glossary':
    'catholic glossary theological dictionary liturgical terms definitions latin words',
  'church-history':
    'timeline of the church 21 ecumenical councils popes 2000 year history nicaea trent vatican ii heritage',
  councils:
    'ecumenical councils nicaea constantinople ephesus chalcedon trent vatican history',
  novenas:
    'novena tracker 9 day petitions intentions reminders progress devotion',
  confraternities:
    'confraternities rosary confraternity brown scapular miraculous medal three hail marys plenary indulgence enrollment',
  'sacred-art':
    'sacred art gallery caravaggio raphael michelangelo millet masters paintings altar museum',
  calendar:
    'church calendar liturgical seasons advent lent easter solemnities fasts feast days cebu parishes',
  'parish-finder':
    'church finder parish map nearby mass times confession adoration locator',
  'virtual-pilgrimage':
    'virtual pilgrimages 14 sacred sites shrines rome jerusalem lourdes fatima assisi santiago',
  'prayer-requests':
    'prayer requests wall community intentions intercession petitions pray for others',
  'in-memoriam':
    'in memoriam requiem deceased priests former seminarians laity souls purgatory eternal rest',
  'catholic-links':
    'catholic links curated websites directory resources reviews external sites',
  'piety-dashboard':
    'spiritual checklist daily habits piety tracker routine exam conscience goals',
};

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

interface SettingsFeatureSearchProps {
  navItems: NavItem[];
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onOpenNotifications: () => void;
  onOpenAdoration?: () => void;
  onOpenAngelus?: () => void;
  onFocusSettingsUtility?: (target: SettingsUtilityTarget) => void;
  onCloseSettings?: () => void;
  onCloseMobile?: () => void;
}

export const SettingsFeatureSearch: React.FC<SettingsFeatureSearchProps> = ({
  navItems,
  activeTab,
  onSelectTab,
  onOpenNotifications,
  onOpenAdoration,
  onOpenAngelus,
  onFocusSettingsUtility,
  onCloseSettings,
  onCloseMobile,
}) => {
  const [query, setQuery] = useState('');
  const [highlightedIdx, setHighlightedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const allFeatures = useMemo<SearchableFeature[]>(() => {
    const closeAfterNavigate = () => {
      setQuery('');
      if (onCloseSettings) onCloseSettings();
      if (onCloseMobile) onCloseMobile();
    };

    const indexedTabFeatures: SearchableFeature[] = navItems.map((item) => ({
      id: `tab:${item.id}`,
      label: item.label,
      category: item.tag || 'Index',
      description: item.subtext || item.tag || 'Soul Sanctum section',
      keywords: `${item.label} ${item.tag || ''} ${item.subtext || ''} ${TAB_KEYWORDS[item.id] || ''}`,
      icon: item.icon,
      isActive: activeTab === item.id,
      onSelect: () => {
        onSelectTab(item.id);
        closeAfterNavigate();
      },
    }));

    const extraFeatures: SearchableFeature[] = [
      {
        id: 'tab:catholic-ai',
        label: 'Catholic AI Assistant',
        category: 'AI',
        description: 'Ask theological, biblical, and liturgical questions',
        keywords: `catholic ai assistant ${TAB_KEYWORDS['catholic-ai']}`,
        icon: Sparkles,
        isActive: activeTab === 'catholic-ai',
        onSelect: () => {
          onSelectTab('catholic-ai');
          closeAfterNavigate();
        },
      },
    ];

    if (onOpenAdoration) {
      extraFeatures.push({
        id: 'modal:adoration',
        label: 'Perpetual Adoration',
        category: 'Chapel',
        description: 'Live Eucharistic Adoration & Holy Hour sanctuary',
        keywords: 'perpetual adoration eucharist monstrance holy hour chapel silence blessed sacrament live',
        icon: Flame,
        onSelect: () => {
          onOpenAdoration();
          closeAfterNavigate();
        },
      });
    }

    if (onOpenAngelus) {
      extraFeatures.push({
        id: 'modal:angelus',
        label: 'The Angelus & Regina Caeli',
        category: 'Prayer',
        description: 'Traditional 6 AM, 12 PM & 6 PM prayer with bells',
        keywords: 'angelus regina caeli noon bell prayer marian bells 6am 12pm 6pm',
        icon: Bell,
        onSelect: () => {
          onOpenAngelus();
          closeAfterNavigate();
        },
      });
    }

    extraFeatures.push(
      {
        id: 'utility:alarm',
        label: 'Cathedral Alarm Clock',
        category: 'Settings',
        description: '30m, 1h & custom · cathedral bells & smooth Rhodes',
        keywords: 'alarm clock custom alarm famous cathedral bells notre dame st marks cologne strasbourg munich norwich fender rhodes smooth groove electric piano loops 30 minutes 1 hour settings',
        icon: Bell,
        onSelect: () => {
          setQuery('');
          if (onFocusSettingsUtility) onFocusSettingsUtility('alarm');
        },
      },
      {
        id: 'utility:stopwatch',
        label: 'Scripture Stopwatch',
        category: 'Settings',
        description: 'Daily 30-minute Sacred Scripture reading timer',
        keywords: 'stopwatch timer clock 30 minutes thirty minutes scripture bible reading goal daily indulgence settings',
        icon: Timer,
        onSelect: () => {
          setQuery('');
          if (onFocusSettingsUtility) onFocusSettingsUtility('stopwatch');
        },
      },
      {
        id: 'utility:background',
        label: 'Background Theme',
        category: 'Settings',
        description: 'Switch frosted light-to-dark canvas colors',
        keywords: 'background color theme appearance white parchment beige limestone plum espresso light dark settings',
        icon: Palette,
        onSelect: () => {
          setQuery('');
          if (onFocusSettingsUtility) onFocusSettingsUtility('background');
        },
      },
      {
        id: 'modal:notifications',
        label: 'Notifications & Bells',
        category: 'Settings',
        description: 'Daily liturgical reminders and sanctuary bells',
        keywords: 'notifications reminders alerts bells angelus mass daily schedule audio sound settings',
        icon: BellRing,
        onSelect: () => {
          onOpenNotifications();
          closeAfterNavigate();
        },
      }
    );

    return [...indexedTabFeatures, ...extraFeatures];
  }, [
    navItems,
    activeTab,
    onSelectTab,
    onOpenNotifications,
    onOpenAdoration,
    onOpenAngelus,
    onFocusSettingsUtility,
    onCloseSettings,
    onCloseMobile,
  ]);

  const trimmedQuery = query.trim();

  const results = useMemo(() => {
    if (!trimmedQuery) return [];
    const normalizedQuery = normalizeText(trimmedQuery);
    const tokens = normalizedQuery.split(/\s+/).filter(Boolean);

    return allFeatures
      .map((feature) => {
        const normLabel = normalizeText(feature.label);
        const normCategory = normalizeText(feature.category);
        const normDesc = normalizeText(feature.description);
        const normKeywords = normalizeText(feature.keywords);
        const combined = `${normLabel} ${normCategory} ${normDesc} ${normKeywords}`;

        const allTokensMatch = tokens.every((token) => combined.includes(token));
        if (!allTokensMatch) return null;

        let score = 0;
        if (normLabel === normalizedQuery) score += 120;
        else if (normLabel.startsWith(normalizedQuery)) score += 90;
        else if (normLabel.includes(normalizedQuery)) score += 65;

        for (const token of tokens) {
          if (normLabel.startsWith(token)) score += 25;
          else if (normLabel.includes(token)) score += 16;
          else if (normCategory.includes(token)) score += 10;
          else if (normDesc.includes(token)) score += 7;
          else if (normKeywords.includes(token)) score += 4;
        }

        return { feature, score };
      })
      .filter((entry): entry is { feature: SearchableFeature; score: number } => entry !== null)
      .sort((a, b) => b.score - a.score || a.feature.label.localeCompare(b.feature.label))
      .map((entry) => entry.feature);
  }, [allFeatures, trimmedQuery]);

  useEffect(() => {
    setHighlightedIdx(0);
  }, [trimmedQuery]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      if (query) {
        e.preventDefault();
        setQuery('');
      }
      return;
    }
    if (!results.length) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIdx((prev) => (prev + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIdx((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const chosen = results[highlightedIdx] || results[0];
      if (chosen) chosen.onSelect();
    }
  };

  return (
    <div className="space-y-2" role="search" aria-label="Search all Soul Sanctum features">
      {/* Search Input */}
      <div className="relative flex items-center">
        <Search
          className="w-3.5 h-3.5 text-white/60 absolute left-2.5 pointer-events-none"
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={`Search ${allFeatures.length} features...`}
          aria-label="Search all Soul Sanctum features"
          autoComplete="off"
          spellCheck={false}
          className="w-full rounded-lg bg-stone-950/95 border border-white/20 focus:border-[#FFD700]/75 focus:outline-none pl-8 pr-7 py-1.5 text-xs text-white placeholder:text-stone-400 transition-colors"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            className="absolute right-1.5 p-1 rounded-md text-stone-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Clear search"
            title="Clear search"
          >
            <X className="w-3 h-3" />
          </button>
        )}
      </div>

      {/* Live Search Results */}
      {trimmedQuery && (
        <div className="rounded-lg bg-stone-950 border border-white/20 overflow-hidden">
          <div className="px-2.5 py-1.5 border-b border-white/10 flex items-center justify-between text-[10px] text-white/60">
            <span>
              {results.length === 1 ? '1 feature found' : `${results.length} features found`}
            </span>
            {results.length > 0 && <span className="text-white/45">Enter to open</span>}
          </div>

          {results.length > 0 ? (
            <ul
              role="listbox"
              aria-label="Matching Soul Sanctum features"
              className="max-h-52 overflow-y-auto divide-y divide-white/[0.06] no-scrollbar"
            >
              {results.map((feature, index) => {
                const Icon = feature.icon;
                const isHighlighted = index === highlightedIdx;
                return (
                  <li key={feature.id} role="option" aria-selected={isHighlighted}>
                    <button
                      type="button"
                      onMouseEnter={() => setHighlightedIdx(index)}
                      onClick={feature.onSelect}
                      className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 text-left transition-colors cursor-pointer ${
                        isHighlighted
                          ? 'bg-white/15 text-white'
                          : 'bg-transparent text-stone-200 hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <div
                          className={`p-1.5 rounded-md shrink-0 flex items-center justify-center ${
                            feature.isActive
                              ? 'bg-[#FFD700]/20 text-[#FFD700]'
                              : isHighlighted
                                ? 'bg-white/15 text-white'
                                : 'bg-white/[0.06] text-stone-300'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5 shrink-0" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span
                              className={`text-xs font-serif font-medium truncate ${
                                feature.isActive ? 'text-[#FFD700]' : 'text-white'
                              }`}
                            >
                              {feature.label}
                            </span>
                          </div>
                          <span className="block text-[10px] text-stone-400 truncate">
                            {feature.description}
                          </span>
                        </div>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-white/50 shrink-0" />
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="px-3 py-3 text-center space-y-1.5">
              <p className="text-[11px] text-stone-300">
                No feature matches &ldquo;{trimmedQuery}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  inputRef.current?.focus();
                }}
                className="text-[10.5px] font-medium text-white underline underline-offset-2 hover:text-stone-200 cursor-pointer"
              >
                Clear search
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
