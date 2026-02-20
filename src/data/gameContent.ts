// Genre Pack Content System

export interface Character {
  id: string;
  name: string;
  need: string;
  flaw: string;
  traits: string[];
}

export interface ThemeAgenda {
  id: string;
  name: string;
  description: string;
  keywords: string[];
}

export interface GameCard {
  id: string;
  type: 'element' | 'event' | 'move';
  subtype?: 'secret';
  name: string;
  description: string;
  effect: string;
  keywords: string[];
}

export interface ScenePrompt {
  id: string;
  act: 1 | 2 | 3;
  text: string;
  mood: string;
}

export interface GenrePack {
  id: string;
  name: string;
  tagline: string;
  icon: string;
  characters: Character[];
  themeAgendas: ThemeAgenda[];
  gameCards: GameCard[];
  scenePrompts: ScenePrompt[];
}

// ============= NOIR MYSTERY =============

const NOIR_CHARACTERS: Character[] = [
  {
    id: 'noir-char-1',
    name: 'Vincent Malone',
    need: 'To find redemption for a past mistake',
    flaw: 'Cannot let go of old grudges',
    traits: ['Former detective', 'Scarred hands', 'Knows the city\'s secrets']
  },
  {
    id: 'noir-char-2',
    name: 'Evelyn Cross',
    need: 'To protect her family\'s legacy',
    flaw: 'Trusts no one completely',
    traits: ['Nightclub owner', 'Hidden wealth', 'Speaks in riddles']
  },
  {
    id: 'noir-char-3',
    name: 'Marcus Webb',
    need: 'To escape his criminal past',
    flaw: 'Drawn to dangerous situations',
    traits: ['Reformed con artist', 'Silver tongue', 'Owes dangerous favors']
  },
  {
    id: 'noir-char-4',
    name: 'Dr. Helena Vance',
    need: 'To uncover the truth at any cost',
    flaw: 'Obsessive and reckless',
    traits: ['Medical examiner', 'Photographic memory', 'Insomniac']
  },
  {
    id: 'noir-char-5',
    name: 'Samuel "Smoke" Torres',
    need: 'To prove his innocence',
    flaw: 'Quick to anger when cornered',
    traits: ['Jazz musician', 'War veteran', 'Haunted by visions']
  },
  {
    id: 'noir-char-6',
    name: 'Dorothy Blake',
    need: 'To find her missing sister',
    flaw: 'Too trusting of strangers',
    traits: ['Journalist', 'Resourceful', 'Has a mysterious benefactor']
  }
];

const NOIR_THEMES: ThemeAgenda[] = [
  {
    id: 'noir-theme-1',
    name: 'Shadows of the Past',
    description: 'Earn points when the story explores haunting memories or buried secrets.',
    keywords: ['past', 'memory', 'secret', 'forgotten', 'buried', 'haunted']
  },
  {
    id: 'noir-theme-2',
    name: 'Dangerous Liaisons',
    description: 'Earn points when characters form risky alliances or betray each other.',
    keywords: ['trust', 'betray', 'alliance', 'partnership', 'together', 'deceive']
  },
  {
    id: 'noir-theme-3',
    name: 'The Price of Truth',
    description: 'Earn points when discovering truth comes with consequences.',
    keywords: ['truth', 'reveal', 'cost', 'sacrifice', 'discover', 'consequence']
  },
  {
    id: 'noir-theme-4',
    name: 'City of Masks',
    description: 'Earn points when characters hide their true nature or identities are questioned.',
    keywords: ['mask', 'identity', 'disguise', 'pretend', 'facade', 'hidden']
  },
  {
    id: 'noir-theme-5',
    name: 'Desperate Measures',
    description: 'Earn points when characters take extreme actions out of desperation.',
    keywords: ['desperate', 'extreme', 'last resort', 'risk', 'gamble', 'cornered']
  },
  {
    id: 'noir-theme-6',
    name: 'Echoes of Violence',
    description: 'Earn points when past or present violence shapes the story.',
    keywords: ['violence', 'blood', 'fight', 'wound', 'scar', 'weapon']
  }
];

const NOIR_CARDS: GameCard[] = [
  // Elements (6, including 2 Secrets)
  { id: 'noir-elem-1', type: 'element', name: 'A Cryptic Note', description: 'A handwritten message with unclear meaning', effect: 'Create a Fact about a mysterious message or clue', keywords: ['clue', 'message', 'mystery'] },
  { id: 'noir-elem-2', type: 'element', name: 'The Locked Room', description: 'A place that holds answers—or more questions', effect: 'Create a Fact about a significant location', keywords: ['location', 'hidden', 'locked'] },
  { id: 'noir-elem-3', type: 'element', name: 'An Old Photograph', description: 'A frozen moment that tells a story', effect: 'Create a Fact connecting characters or events', keywords: ['past', 'connection', 'evidence'] },
  { id: 'noir-elem-4', type: 'element', name: 'The Missing Witness', description: 'Someone who knows something has vanished', effect: 'Create a Fact about a person of interest', keywords: ['witness', 'missing', 'knowledge'] },
  { id: 'noir-elem-5', type: 'element', subtype: 'secret', name: 'Hidden Agenda', description: 'Someone is not who they appear to be', effect: 'Create a secret Fact—reveal it later for a twist', keywords: ['secret', 'identity', 'deception'] },
  { id: 'noir-elem-6', type: 'element', subtype: 'secret', name: 'The Double Cross', description: 'A betrayal waiting to happen', effect: 'Create a secret Fact about a future betrayal', keywords: ['betrayal', 'secret', 'trust'] },
  // Events (6)
  { id: 'noir-event-1', type: 'event', name: 'Gunshots in the Night', description: 'Violence erupts unexpectedly', effect: '+2 Tension. Someone is now in danger.', keywords: ['violence', 'danger', 'sudden'] },
  { id: 'noir-event-2', type: 'event', name: 'A Body is Found', description: 'Death changes everything', effect: '+2 Tension, -1 Coherence. Create a victim.', keywords: ['death', 'discovery', 'stakes'] },
  { id: 'noir-event-3', type: 'event', name: 'The Power Goes Out', description: 'Darkness creates opportunity', effect: '+1 Tension. Something happens unseen.', keywords: ['darkness', 'opportunity', 'unknown'] },
  { id: 'noir-event-4', type: 'event', name: 'An Unexpected Visitor', description: 'Someone arrives at the worst time', effect: '+1 Tension, +1 Coherence. Introduce a new presence.', keywords: ['arrival', 'interruption', 'timing'] },
  { id: 'noir-event-5', type: 'event', name: 'The Phone Rings', description: 'News from the outside world', effect: '+1 Coherence. Receive important information.', keywords: ['communication', 'news', 'revelation'] },
  { id: 'noir-event-6', type: 'event', name: 'Rain Begins to Fall', description: 'The weather mirrors the mood', effect: 'Choose: +1 Tension OR +1 Coherence. Set the atmosphere.', keywords: ['atmosphere', 'mood', 'change'] },
  // Moves (6)
  { id: 'noir-move-1', type: 'move', name: 'Introduce', description: 'Bring something new into the story', effect: 'Create a new Fact. +1 Coherence if it references an existing Fact.', keywords: ['introduce', 'new', 'establish'] },
  { id: 'noir-move-2', type: 'move', name: 'Complicate', description: 'Make things worse', effect: '+1 Tension. Add a complication to an existing Fact.', keywords: ['complicate', 'worse', 'twist'] },
  { id: 'noir-move-3', type: 'move', name: 'Reveal', description: 'Expose hidden truth', effect: 'Flip a Secret to reveal it. +1 Coherence if linked to a Fact.', keywords: ['reveal', 'truth', 'expose'] },
  { id: 'noir-move-4', type: 'move', name: 'Callback', description: 'Connect to an earlier moment', effect: 'Reference an earlier Fact. +1 Coherence (max 10).', keywords: ['callback', 'connect', 'reference'] },
  { id: 'noir-move-5', type: 'move', name: 'Resolve', description: 'Bring closure to a thread', effect: 'Costs 2 Tension. Mark a Fact resolved. +2 points to you, +1 to creator.', keywords: ['resolve', 'closure', 'end'] },
  { id: 'noir-move-6', type: 'move', name: 'Confront', description: 'Force the issue', effect: '+1 Tension. A character must face a truth or accusation.', keywords: ['confront', 'face', 'accusation'] }
];

const NOIR_PROMPTS: ScenePrompt[] = [
  // Act 1
  { id: 'noir-prompt-1-1', act: 1, text: 'At a dimly lit bar, someone receives troubling news...', mood: 'foreboding' },
  { id: 'noir-prompt-1-2', act: 1, text: 'In a rain-soaked alley, two people who shouldn\'t meet do...', mood: 'tension' },
  { id: 'noir-prompt-1-3', act: 1, text: 'An old debt comes due at the worst possible moment...', mood: 'pressure' },
  { id: 'noir-prompt-1-4', act: 1, text: 'A mysterious package arrives with no return address...', mood: 'intrigue' },
  // Act 2
  { id: 'noir-prompt-2-1', act: 2, text: 'The investigation leads to a surprising connection...', mood: 'revelation' },
  { id: 'noir-prompt-2-2', act: 2, text: 'Someone is watching from the shadows...', mood: 'paranoia' },
  { id: 'noir-prompt-2-3', act: 2, text: 'A trusted ally reveals a hidden agenda...', mood: 'betrayal' },
  { id: 'noir-prompt-2-4', act: 2, text: 'Evidence goes missing, and suspicion falls on everyone...', mood: 'suspicion' },
  // Act 3
  { id: 'noir-prompt-3-1', act: 3, text: 'All the pieces come together in an abandoned warehouse...', mood: 'confrontation' },
  { id: 'noir-prompt-3-2', act: 3, text: 'Time runs out as the truth demands to be spoken...', mood: 'urgency' },
  { id: 'noir-prompt-3-3', act: 3, text: 'One final gamble will decide everything...', mood: 'climax' },
  { id: 'noir-prompt-3-4', act: 3, text: 'In the cold light of dawn, the reckoning begins...', mood: 'resolution' }
];

// ============= SCI-FI CONSPIRACY =============

const SCIFI_CHARACTERS: Character[] = [
  {
    id: 'scifi-char-1',
    name: 'Dr. Zara Chen',
    need: 'To expose the corporation\'s illegal experiments',
    flaw: 'Paranoid—sees conspiracies everywhere',
    traits: ['Disgraced xenobiologist', 'Neural implant', 'Eidetic memory']
  },
  {
    id: 'scifi-char-2',
    name: 'Marcus-7',
    need: 'To discover if he has a soul',
    flaw: 'Emotionally detached when stressed',
    traits: ['Android infiltrator', 'Perfect mimicry', 'Hidden directives']
  },
  {
    id: 'scifi-char-3',
    name: 'Captain Rhea Okonkwo',
    need: 'To find her missing crew',
    flaw: 'Haunted by command decisions',
    traits: ['Former military', 'Cybernetic arm', 'Knows classified routes']
  },
  {
    id: 'scifi-char-4',
    name: 'Jin "Ghost" Park',
    need: 'To decrypt the signal before They do',
    flaw: 'Addicted to neural stims',
    traits: ['Elite hacker', 'Lives off-grid', 'Has a digital twin']
  },
  {
    id: 'scifi-char-5',
    name: 'Ambassador Theron Vex',
    need: 'To prevent an interstellar war',
    flaw: 'Bound by diplomatic protocols',
    traits: ['Alien hybrid', 'Speaks 47 languages', 'Carries diplomatic immunity']
  },
  {
    id: 'scifi-char-6',
    name: 'Sister Helena Nova',
    need: 'To understand her prophetic visions',
    flaw: 'Refuses to use violence',
    traits: ['Neo-religious mystic', 'Precognitive flashes', 'Underground network']
  }
];

const SCIFI_THEMES: ThemeAgenda[] = [
  {
    id: 'scifi-theme-1',
    name: 'What Makes Us Human',
    description: 'Earn points when the story questions identity, consciousness, or humanity.',
    keywords: ['human', 'soul', 'consciousness', 'identity', 'alive', 'machine']
  },
  {
    id: 'scifi-theme-2',
    name: 'Corporate Machinations',
    description: 'Earn points when megacorps manipulate events or their schemes are exposed.',
    keywords: ['corporation', 'profit', 'experiment', 'control', 'cover-up', 'asset']
  },
  {
    id: 'scifi-theme-3',
    name: 'The Signal',
    description: 'Earn points when alien contact or mysterious transmissions drive the plot.',
    keywords: ['signal', 'transmission', 'alien', 'contact', 'message', 'origin']
  },
  {
    id: 'scifi-theme-4',
    name: 'Trust No One',
    description: 'Earn points when characters doubt reality or discover impostors.',
    keywords: ['trust', 'impostor', 'spy', 'double', 'fake', 'infiltrator']
  },
  {
    id: 'scifi-theme-5',
    name: 'Technology\'s Edge',
    description: 'Earn points when technology creates as many problems as it solves.',
    keywords: ['hack', 'malfunction', 'upgrade', 'glitch', 'system', 'override']
  },
  {
    id: 'scifi-theme-6',
    name: 'The Bigger Picture',
    description: 'Earn points when the conspiracy reveals deeper layers.',
    keywords: ['conspiracy', 'layer', 'deeper', 'connected', 'pattern', 'truth']
  }
];

const SCIFI_CARDS: GameCard[] = [
  // Elements
  { id: 'scifi-elem-1', type: 'element', name: 'Encrypted Data Core', description: 'Fragments of classified information', effect: 'Create a Fact about hidden data or forbidden knowledge', keywords: ['data', 'encrypted', 'classified'] },
  { id: 'scifi-elem-2', type: 'element', name: 'Abandoned Research Station', description: 'A facility that shouldn\'t exist', effect: 'Create a Fact about a secret location', keywords: ['station', 'abandoned', 'research'] },
  { id: 'scifi-elem-3', type: 'element', name: 'Neural Recording', description: 'Someone\'s memories, extracted', effect: 'Create a Fact from another character\'s perspective', keywords: ['memory', 'neural', 'recorded'] },
  { id: 'scifi-elem-4', type: 'element', name: 'The Asset', description: 'A person of extreme value to powerful interests', effect: 'Create a Fact about someone being hunted', keywords: ['asset', 'valuable', 'target'] },
  { id: 'scifi-elem-5', type: 'element', subtype: 'secret', name: 'Sleeper Protocol', description: 'A hidden program waiting to activate', effect: 'Create a secret Fact about dormant programming', keywords: ['sleeper', 'protocol', 'hidden'] },
  { id: 'scifi-elem-6', type: 'element', subtype: 'secret', name: 'The Mole', description: 'Someone here works for the other side', effect: 'Create a secret Fact about a traitor', keywords: ['mole', 'traitor', 'infiltrator'] },
  // Events
  { id: 'scifi-event-1', type: 'event', name: 'System Breach', description: 'Security is compromised', effect: '+2 Tension. Critical systems are exposed.', keywords: ['breach', 'security', 'hack'] },
  { id: 'scifi-event-2', type: 'event', name: 'Blackout Protocol', description: 'All communications go dark', effect: '+2 Tension, -1 Coherence. Contact is lost.', keywords: ['blackout', 'silence', 'isolation'] },
  { id: 'scifi-event-3', type: 'event', name: 'Anomalous Signal', description: 'Something responds', effect: '+1 Tension. An unknown presence is detected.', keywords: ['signal', 'anomaly', 'unknown'] },
  { id: 'scifi-event-4', type: 'event', name: 'Corporate Extraction Team', description: 'They\'ve found you', effect: '+1 Tension, +1 Coherence. Enemies close in.', keywords: ['extraction', 'pursuit', 'corporate'] },
  { id: 'scifi-event-5', type: 'event', name: 'Memory Glitch', description: 'Something doesn\'t add up', effect: '+1 Coherence. A discrepancy reveals itself.', keywords: ['memory', 'glitch', 'contradiction'] },
  { id: 'scifi-event-6', type: 'event', name: 'Countdown Initiated', description: 'Time is running out', effect: 'Choose: +1 Tension OR +1 Coherence. Urgency increases.', keywords: ['countdown', 'timer', 'deadline'] },
  // Moves
  { id: 'scifi-move-1', type: 'move', name: 'Introduce', description: 'Add a new element to the conspiracy', effect: 'Create a new Fact. +1 Coherence if it references an existing Fact.', keywords: ['introduce', 'new', 'establish'] },
  { id: 'scifi-move-2', type: 'move', name: 'Complicate', description: 'The plot thickens', effect: '+1 Tension. Add a complication to an existing Fact.', keywords: ['complicate', 'worse', 'twist'] },
  { id: 'scifi-move-3', type: 'move', name: 'Reveal', description: 'Pull back the curtain', effect: 'Flip a Secret to reveal it. +1 Coherence if linked to a Fact.', keywords: ['reveal', 'truth', 'expose'] },
  { id: 'scifi-move-4', type: 'move', name: 'Callback', description: 'Connect scattered threads', effect: 'Reference an earlier Fact. +1 Coherence (max 10).', keywords: ['callback', 'connect', 'reference'] },
  { id: 'scifi-move-5', type: 'move', name: 'Resolve', description: 'Answer a question', effect: 'Costs 2 Tension. Mark a Fact resolved. +2 points to you, +1 to creator.', keywords: ['resolve', 'closure', 'end'] },
  { id: 'scifi-move-6', type: 'move', name: 'Confront', description: 'Demand answers', effect: '+1 Tension. Force a revelation or confrontation.', keywords: ['confront', 'demand', 'accusation'] }
];

const SCIFI_PROMPTS: ScenePrompt[] = [
  // Act 1
  { id: 'scifi-prompt-1-1', act: 1, text: 'In the lower levels of an orbital station, someone intercepts a transmission that shouldn\'t exist...', mood: 'discovery' },
  { id: 'scifi-prompt-1-2', act: 1, text: 'A routine security scan reveals an impossible anomaly...', mood: 'unease' },
  { id: 'scifi-prompt-1-3', act: 1, text: 'The client offers triple the usual fee—no questions asked...', mood: 'suspicion' },
  { id: 'scifi-prompt-1-4', act: 1, text: 'A dead contact\'s neural backup activates with a final message...', mood: 'mystery' },
  // Act 2
  { id: 'scifi-prompt-2-1', act: 2, text: 'The data reveals connections to the highest levels of power...', mood: 'escalation' },
  { id: 'scifi-prompt-2-2', act: 2, text: 'An ally\'s behavior patterns don\'t match their baseline...', mood: 'paranoia' },
  { id: 'scifi-prompt-2-3', act: 2, text: 'The facility\'s true purpose becomes horrifyingly clear...', mood: 'revelation' },
  { id: 'scifi-prompt-2-4', act: 2, text: 'They\'ve been watching all along. Now they\'re moving...', mood: 'threat' },
  // Act 3
  { id: 'scifi-prompt-3-1', act: 3, text: 'The signal\'s origin is finally within reach...', mood: 'climax' },
  { id: 'scifi-prompt-3-2', act: 3, text: 'Everything converges at the hidden facility...', mood: 'confrontation' },
  { id: 'scifi-prompt-3-3', act: 3, text: 'The truth demands a choice no one wanted to make...', mood: 'dilemma' },
  { id: 'scifi-prompt-3-4', act: 3, text: 'As the countdown reaches zero, the conspiracy reveals its final layer...', mood: 'resolution' }
];

// ============= GOTHIC HORROR =============

const GOTHIC_CHARACTERS: Character[] = [
  {
    id: 'gothic-char-1',
    name: 'Lord Edmund Ashworth',
    need: 'To break his family\'s generational curse',
    flaw: 'Pride prevents him from asking for help',
    traits: ['Haunted aristocrat', 'Occult library', 'Dying of a mysterious illness']
  },
  {
    id: 'gothic-char-2',
    name: 'Dr. Vivian Marlowe',
    need: 'To prove the supernatural is real',
    flaw: 'Obsession blinds her to danger',
    traits: ['Spiritualist researcher', 'Damaged reputation', 'Speaks to the dead']
  },
  {
    id: 'gothic-char-3',
    name: 'Father Sebastian Grey',
    need: 'To atone for a terrible sin',
    flaw: 'Crisis of faith at the worst moments',
    traits: ['Defrocked priest', 'Knows forbidden rites', 'Scarred by exorcism']
  },
  {
    id: 'gothic-char-4',
    name: 'Madame Isolde',
    need: 'To find her daughter\'s lost soul',
    flaw: 'Trusts the spirits too easily',
    traits: ['Traveling medium', 'Romani heritage', 'Bound by old promises']
  },
  {
    id: 'gothic-char-5',
    name: 'Thomas Blackwood',
    need: 'To understand the thing he\'s becoming',
    flaw: 'Loses control when the hunger rises',
    traits: ['Cursed heir', 'Inhuman strength at night', 'Remembers past lives']
  },
  {
    id: 'gothic-char-6',
    name: 'Miss Cordelia Finch',
    need: 'To escape the entity that follows her',
    flaw: 'Cannot distinguish dreams from reality',
    traits: ['Asylum survivor', 'Prophetic nightmares', 'Touched by darkness']
  }
];

const GOTHIC_THEMES: ThemeAgenda[] = [
  {
    id: 'gothic-theme-1',
    name: 'Sins of the Fathers',
    description: 'Earn points when ancestral crimes or family curses drive the story.',
    keywords: ['ancestor', 'curse', 'bloodline', 'inheritance', 'generation', 'legacy']
  },
  {
    id: 'gothic-theme-2',
    name: 'The Thin Veil',
    description: 'Earn points when the boundary between living and dead grows thin.',
    keywords: ['ghost', 'spirit', 'death', 'séance', 'apparition', 'beyond']
  },
  {
    id: 'gothic-theme-3',
    name: 'Forbidden Knowledge',
    description: 'Earn points when occult secrets are sought or revealed.',
    keywords: ['occult', 'ritual', 'grimoire', 'forbidden', 'ancient', 'knowledge']
  },
  {
    id: 'gothic-theme-4',
    name: 'Corruption of Innocence',
    description: 'Earn points when the pure are tainted or the damned seek redemption.',
    keywords: ['innocent', 'corrupt', 'pure', 'taint', 'redemption', 'fall']
  },
  {
    id: 'gothic-theme-5',
    name: 'Madness and Clarity',
    description: 'Earn points when sanity is questioned or madness reveals truth.',
    keywords: ['mad', 'sane', 'vision', 'nightmare', 'delusion', 'clarity']
  },
  {
    id: 'gothic-theme-6',
    name: 'The Beast Within',
    description: 'Earn points when characters struggle with their monstrous nature.',
    keywords: ['beast', 'monster', 'transform', 'hunger', 'control', 'primal']
  }
];

const GOTHIC_CARDS: GameCard[] = [
  // Elements
  { id: 'gothic-elem-1', type: 'element', name: 'The Ancient Grimoire', description: 'Pages of forbidden ritual', effect: 'Create a Fact about occult knowledge or a dark ritual', keywords: ['grimoire', 'ritual', 'forbidden'] },
  { id: 'gothic-elem-2', type: 'element', name: 'The Ancestral Portrait', description: 'Eyes that seem to follow', effect: 'Create a Fact connecting past and present', keywords: ['portrait', 'ancestor', 'watching'] },
  { id: 'gothic-elem-3', type: 'element', name: 'The Sealed Crypt', description: 'What rests here was never meant to wake', effect: 'Create a Fact about something buried or imprisoned', keywords: ['crypt', 'sealed', 'buried'] },
  { id: 'gothic-elem-4', type: 'element', name: 'The Withered Bouquet', description: 'Dead flowers from a dead love', effect: 'Create a Fact about lost love or tragic romance', keywords: ['flowers', 'death', 'love'] },
  { id: 'gothic-elem-5', type: 'element', subtype: 'secret', name: 'The Inheritance Clause', description: 'A hidden condition with terrible implications', effect: 'Create a secret Fact about a dark family secret', keywords: ['inheritance', 'secret', 'family'] },
  { id: 'gothic-elem-6', type: 'element', subtype: 'secret', name: 'The Previous Victims', description: 'This has happened before', effect: 'Create a secret Fact about past horrors', keywords: ['victims', 'pattern', 'history'] },
  // Events
  { id: 'gothic-event-1', type: 'event', name: 'The Séance Goes Wrong', description: 'Something else answers', effect: '+2 Tension. Contact is made with something unexpected.', keywords: ['séance', 'spirit', 'wrong'] },
  { id: 'gothic-event-2', type: 'event', name: 'Blood on the Moon', description: 'The curse strengthens', effect: '+2 Tension, -1 Coherence. Supernatural forces surge.', keywords: ['blood', 'moon', 'curse'] },
  { id: 'gothic-event-3', type: 'event', name: 'The Candles Gutter', description: 'Darkness encroaches', effect: '+1 Tension. The protective light fails.', keywords: ['candles', 'darkness', 'failing'] },
  { id: 'gothic-event-4', type: 'event', name: 'A Chill Wind Rises', description: 'They are not alone', effect: '+1 Tension, +1 Coherence. A presence manifests.', keywords: ['cold', 'presence', 'wind'] },
  { id: 'gothic-event-5', type: 'event', name: 'The Clock Strikes Thirteen', description: 'Time behaves strangely', effect: '+1 Coherence. Reality warps briefly.', keywords: ['clock', 'time', 'impossible'] },
  { id: 'gothic-event-6', type: 'event', name: 'The Portrait Changes', description: 'Something is different now', effect: 'Choose: +1 Tension OR +1 Coherence. The supernatural leaves its mark.', keywords: ['portrait', 'change', 'supernatural'] },
  // Moves
  { id: 'gothic-move-1', type: 'move', name: 'Introduce', description: 'Invoke a new horror', effect: 'Create a new Fact. +1 Coherence if it references an existing Fact.', keywords: ['introduce', 'new', 'establish'] },
  { id: 'gothic-move-2', type: 'move', name: 'Complicate', description: 'Deepen the curse', effect: '+1 Tension. Add a complication to an existing Fact.', keywords: ['complicate', 'worse', 'twist'] },
  { id: 'gothic-move-3', type: 'move', name: 'Reveal', description: 'Unveil the hidden horror', effect: 'Flip a Secret to reveal it. +1 Coherence if linked to a Fact.', keywords: ['reveal', 'truth', 'expose'] },
  { id: 'gothic-move-4', type: 'move', name: 'Callback', description: 'Echo the past', effect: 'Reference an earlier Fact. +1 Coherence (max 10).', keywords: ['callback', 'connect', 'reference'] },
  { id: 'gothic-move-5', type: 'move', name: 'Resolve', description: 'Lay something to rest', effect: 'Costs 2 Tension. Mark a Fact resolved. +2 points to you, +1 to creator.', keywords: ['resolve', 'closure', 'end'] },
  { id: 'gothic-move-6', type: 'move', name: 'Confront', description: 'Face the darkness', effect: '+1 Tension. A character must confront supernatural truth.', keywords: ['confront', 'face', 'darkness'] }
];

const GOTHIC_PROMPTS: ScenePrompt[] = [
  // Act 1
  { id: 'gothic-prompt-1-1', act: 1, text: 'The carriage arrives at the ancient estate as a storm gathers...', mood: 'foreboding' },
  { id: 'gothic-prompt-1-2', act: 1, text: 'In the village inn, locals speak of the old family in hushed tones...', mood: 'dread' },
  { id: 'gothic-prompt-1-3', act: 1, text: 'A letter arrives bearing a black seal and darker tidings...', mood: 'ominous' },
  { id: 'gothic-prompt-1-4', act: 1, text: 'Something scratches at the window, but nothing is there...', mood: 'unease' },
  // Act 2
  { id: 'gothic-prompt-2-1', act: 2, text: 'The hidden chamber reveals what the family tried to forget...', mood: 'revelation' },
  { id: 'gothic-prompt-2-2', act: 2, text: 'Nightmares bleed into waking hours...', mood: 'confusion' },
  { id: 'gothic-prompt-2-3', act: 2, text: 'The entity grows bolder in its manifestations...', mood: 'escalation' },
  { id: 'gothic-prompt-2-4', act: 2, text: 'Old bones tell their story to those who listen...', mood: 'mystery' },
  // Act 3
  { id: 'gothic-prompt-3-1', act: 3, text: 'The ritual must be completed before the witching hour...', mood: 'urgency' },
  { id: 'gothic-prompt-3-2', act: 3, text: 'All gather in the great hall as the truth emerges...', mood: 'confrontation' },
  { id: 'gothic-prompt-3-3', act: 3, text: 'To break the curse, a terrible price must be paid...', mood: 'sacrifice' },
  { id: 'gothic-prompt-3-4', act: 3, text: 'Dawn approaches, and with it, final judgment...', mood: 'resolution' }
];

// ============= WESTERN OUTLAW =============

const WESTERN_CHARACTERS: Character[] = [
  {
    id: 'western-char-1',
    name: 'Marshal Jack Holloway',
    need: 'To bring justice to the lawless frontier',
    flaw: 'Follows the law even when it\'s wrong',
    traits: ['Weathered lawman', 'Never misses', 'Haunted by those he couldn\'t save']
  },
  {
    id: 'western-char-2',
    name: 'Rosa "La Espina" Vargas',
    need: 'To avenge her murdered family',
    flaw: 'Revenge clouds her judgment',
    traits: ['Mexican outlaw', 'Knife fighter', 'Network of informants']
  },
  {
    id: 'western-char-3',
    name: 'Doc Ezekiel Cane',
    need: 'To find redemption through healing',
    flaw: 'Drinks to forget what he\'s done',
    traits: ['Former army surgeon', 'Steady hands', 'Knows everyone\'s secrets']
  },
  {
    id: 'western-char-4',
    name: 'Belle "Blackjack" Morgan',
    need: 'To build an empire in the new world',
    flaw: 'Greed pushes her too far',
    traits: ['Saloon owner', 'Card shark', 'Has bought half the town']
  },
  {
    id: 'western-char-5',
    name: 'Running Elk',
    need: 'To protect his people\'s sacred lands',
    flaw: 'Distrusts all outsiders',
    traits: ['Lakota warrior', 'Spirit-touched', 'Knows the hidden trails']
  },
  {
    id: 'western-char-6',
    name: 'Reverend Josiah Crane',
    need: 'To outrun the demon of his past life',
    flaw: 'Violence lurks beneath the sermon',
    traits: ['Reformed outlaw', 'Quick draw', 'Knows too much scripture—and too many criminals']
  }
];

const WESTERN_THEMES: ThemeAgenda[] = [
  {
    id: 'western-theme-1',
    name: 'Law and Justice',
    description: 'Earn points when the conflict between legal authority and true justice drives the story.',
    keywords: ['law', 'justice', 'sheriff', 'warrant', 'trial', 'badge']
  },
  {
    id: 'western-theme-2',
    name: 'Blood and Vengeance',
    description: 'Earn points when revenge and its consequences shape events.',
    keywords: ['revenge', 'blood', 'vengeance', 'kill', 'pay', 'debt']
  },
  {
    id: 'western-theme-3',
    name: 'Gold and Greed',
    description: 'Earn points when wealth corrupts or desperation drives crime.',
    keywords: ['gold', 'money', 'rich', 'steal', 'greed', 'fortune']
  },
  {
    id: 'western-theme-4',
    name: 'Honor Among Thieves',
    description: 'Earn points when loyalty and betrayal among outlaws come into play.',
    keywords: ['honor', 'loyal', 'betray', 'crew', 'gang', 'partner']
  },
  {
    id: 'western-theme-5',
    name: 'The Dying Frontier',
    description: 'Earn points when the changing times and vanishing wildness matter.',
    keywords: ['frontier', 'railroad', 'progress', 'end', 'change', 'old ways']
  },
  {
    id: 'western-theme-6',
    name: 'Redemption Road',
    description: 'Earn points when characters seek to escape or atone for their sins.',
    keywords: ['redemption', 'forgive', 'past', 'sin', 'change', 'second chance']
  }
];

const WESTERN_CARDS: GameCard[] = [
  // Elements
  { id: 'western-elem-1', type: 'element', name: 'The Wanted Poster', description: 'A face and a price', effect: 'Create a Fact about a bounty or criminal reputation', keywords: ['wanted', 'bounty', 'outlaw'] },
  { id: 'western-elem-2', type: 'element', name: 'The Deed to the Land', description: 'Worth killing for', effect: 'Create a Fact about property or disputed territory', keywords: ['deed', 'land', 'claim'] },
  { id: 'western-elem-3', type: 'element', name: 'The Unmarked Grave', description: 'Someone buried what happened here', effect: 'Create a Fact about a past crime or death', keywords: ['grave', 'buried', 'dead'] },
  { id: 'western-elem-4', type: 'element', name: 'The Stranger on the Noon Train', description: 'Trouble just rode into town', effect: 'Create a Fact about a new arrival with unknown motives', keywords: ['stranger', 'arrival', 'mystery'] },
  { id: 'western-elem-5', type: 'element', subtype: 'secret', name: 'The Hidden Stash', description: 'Loot from a famous heist', effect: 'Create a secret Fact about hidden treasure', keywords: ['stash', 'hidden', 'loot'] },
  { id: 'western-elem-6', type: 'element', subtype: 'secret', name: 'The Past Identity', description: 'Someone here isn\'t who they claim', effect: 'Create a secret Fact about a hidden history', keywords: ['identity', 'past', 'alias'] },
  // Events
  { id: 'western-event-1', type: 'event', name: 'Shots Ring Out', description: 'Someone just drew', effect: '+2 Tension. Gunfire erupts.', keywords: ['shots', 'gunfire', 'violence'] },
  { id: 'western-event-2', type: 'event', name: 'The Bank Robbery', description: 'All hell breaks loose', effect: '+2 Tension, -1 Coherence. Crime disrupts everything.', keywords: ['robbery', 'bank', 'chaos'] },
  { id: 'western-event-3', type: 'event', name: 'Dust Storm Rising', description: 'Nature forces a confrontation', effect: '+1 Tension. Visibility drops, tensions rise.', keywords: ['storm', 'dust', 'trapped'] },
  { id: 'western-event-4', type: 'event', name: 'The Posse Arrives', description: 'The law is closing in', effect: '+1 Tension, +1 Coherence. Authority appears.', keywords: ['posse', 'law', 'pursuit'] },
  { id: 'western-event-5', type: 'event', name: 'Word from Back East', description: 'News changes everything', effect: '+1 Coherence. Information arrives.', keywords: ['telegram', 'news', 'letter'] },
  { id: 'western-event-6', type: 'event', name: 'Sunset Deadline', description: 'Time runs out', effect: 'Choose: +1 Tension OR +1 Coherence. The clock is ticking.', keywords: ['sunset', 'deadline', 'ultimatum'] },
  // Moves
  { id: 'western-move-1', type: 'move', name: 'Introduce', description: 'A new player enters the game', effect: 'Create a new Fact. +1 Coherence if it references an existing Fact.', keywords: ['introduce', 'new', 'establish'] },
  { id: 'western-move-2', type: 'move', name: 'Complicate', description: 'Throw a wrench in the works', effect: '+1 Tension. Add a complication to an existing Fact.', keywords: ['complicate', 'worse', 'twist'] },
  { id: 'western-move-3', type: 'move', name: 'Reveal', description: 'Show your cards', effect: 'Flip a Secret to reveal it. +1 Coherence if linked to a Fact.', keywords: ['reveal', 'truth', 'expose'] },
  { id: 'western-move-4', type: 'move', name: 'Callback', description: 'Remember the Alamo', effect: 'Reference an earlier Fact. +1 Coherence (max 10).', keywords: ['callback', 'connect', 'reference'] },
  { id: 'western-move-5', type: 'move', name: 'Resolve', description: 'Settle the score', effect: 'Costs 2 Tension. Mark a Fact resolved. +2 points to you, +1 to creator.', keywords: ['resolve', 'closure', 'end'] },
  { id: 'western-move-6', type: 'move', name: 'Confront', description: 'Draw at high noon', effect: '+1 Tension. Force a showdown or accusation.', keywords: ['confront', 'showdown', 'duel'] }
];

const WESTERN_PROMPTS: ScenePrompt[] = [
  // Act 1
  { id: 'western-prompt-1-1', act: 1, text: 'A lone rider appears on the horizon as the town holds its breath...', mood: 'anticipation' },
  { id: 'western-prompt-1-2', act: 1, text: 'In the saloon, old grudges surface over a card game...', mood: 'tension' },
  { id: 'western-prompt-1-3', act: 1, text: 'The stagecoach arrives with news that changes everything...', mood: 'disruption' },
  { id: 'western-prompt-1-4', act: 1, text: 'Someone\'s found gold in the hills, and everyone knows it...', mood: 'greed' },
  // Act 2
  { id: 'western-prompt-2-1', act: 2, text: 'The truth about the land deal starts to unravel...', mood: 'revelation' },
  { id: 'western-prompt-2-2', act: 2, text: 'Under cover of darkness, alliances shift...', mood: 'betrayal' },
  { id: 'western-prompt-2-3', act: 2, text: 'The railroad men make their final offer...', mood: 'pressure' },
  { id: 'western-prompt-2-4', act: 2, text: 'Someone from the past rides back into town...', mood: 'confrontation' },
  // Act 3
  { id: 'western-prompt-3-1', act: 3, text: 'The standoff at the canyon leaves no room for retreat...', mood: 'climax' },
  { id: 'western-prompt-3-2', act: 3, text: 'High noon arrives, and scores must be settled...', mood: 'showdown' },
  { id: 'western-prompt-3-3', act: 3, text: 'The last train is leaving—who will be on it?', mood: 'escape' },
  { id: 'western-prompt-3-4', act: 3, text: 'As the sun sets on the frontier, final choices are made...', mood: 'resolution' }
];

// ============= GENRE PACKS REGISTRY =============

export const GENRE_PACKS: GenrePack[] = [
  {
    id: 'noir',
    name: 'Noir Mystery',
    tagline: 'Dark streets, dangerous secrets, desperate souls',
    icon: '🔍',
    characters: NOIR_CHARACTERS,
    themeAgendas: NOIR_THEMES,
    gameCards: NOIR_CARDS,
    scenePrompts: NOIR_PROMPTS
  },
  {
    id: 'scifi',
    name: 'Sci-Fi Conspiracy',
    tagline: 'Hidden agendas, alien signals, corporate shadows',
    icon: '🛸',
    characters: SCIFI_CHARACTERS,
    themeAgendas: SCIFI_THEMES,
    gameCards: SCIFI_CARDS,
    scenePrompts: SCIFI_PROMPTS
  },
  {
    id: 'gothic',
    name: 'Gothic Horror',
    tagline: 'Ancient curses, restless spirits, forbidden knowledge',
    icon: '🦇',
    characters: GOTHIC_CHARACTERS,
    themeAgendas: GOTHIC_THEMES,
    gameCards: GOTHIC_CARDS,
    scenePrompts: GOTHIC_PROMPTS
  },
  {
    id: 'western',
    name: 'Western Outlaw',
    tagline: 'Frontier justice, gold fever, dusty revenge',
    icon: '🤠',
    characters: WESTERN_CHARACTERS,
    themeAgendas: WESTERN_THEMES,
    gameCards: WESTERN_CARDS,
    scenePrompts: WESTERN_PROMPTS
  }
];

// Helper to get a pack by ID
export function getGenrePack(id: string): GenrePack | undefined {
  return GENRE_PACKS.find(pack => pack.id === id);
}

// Default export for backward compatibility
export const CHARACTERS = NOIR_CHARACTERS;
export const THEME_AGENDAS = NOIR_THEMES;
export const GAME_CARDS = NOIR_CARDS;
export const SCENE_PROMPTS = NOIR_PROMPTS;

// Helper to generate scene narration templates
export const NARRATION_TEMPLATES = {
  element: (playerName: string, cardName: string, factText: string) =>
    `${playerName} introduces ${cardName}. A new fact emerges: "${factText}"`,
  event: (playerName: string, cardName: string, effect: string) =>
    `${playerName} plays ${cardName}. ${effect}`,
  move_introduce: (playerName: string, factText: string) =>
    `${playerName} introduces a new element: "${factText}"`,
  move_complicate: (playerName: string, factText: string) =>
    `${playerName} complicates matters. ${factText}`,
  move_reveal: (playerName: string, secretText: string) =>
    `${playerName} reveals a hidden truth: "${secretText}"`,
  move_callback: (playerName: string, originalFact: string) =>
    `${playerName} draws a connection to an earlier moment: "${originalFact}"`,
  move_resolve: (playerName: string, factText: string) =>
    `${playerName} brings closure: "${factText}" is resolved.`,
  move_confront: (playerName: string, target: string) =>
    `${playerName} forces a confrontation regarding ${target}.`
};
