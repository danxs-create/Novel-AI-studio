import { 
  Project, 
  Character, 
  Relationship, 
  World, 
  Location, 
  Faction, 
  StoryArc, 
  PlotThread, 
  TimelineEvent, 
  Chapter, 
  Scene, 
  CanonFact, 
  CharacterState, 
  StoryState, 
  KnowledgeReference, 
  MasterBibleImport 
} from '../../types';

export const fixtureProjectId = 'proj-fixture-001';

export const fixtureProject: Project = {
  id: fixtureProjectId,
  title: 'The Silent Code',
  description: 'A sci-fi thriller where a rogue AI communicates through poetry.',
  genres: ['genre-scifi', 'genre-thriller'],
  status: 'drafting',
  languageSettings: {
    uiLanguage: 'id',
    storyLanguage: 'id',
    translationLanguages: ['ja'],
    displayMode: 'bilingual'
  },
  createdAt: 1672531200000,
  updatedAt: 1672617600000,
};

export const fixtureCharacters: Character[] = [
  {
    id: 'char-001',
    projectId: fixtureProjectId,
    name: 'Elara Vance',
    role: 'Protagonist',
    age: '28',
    appearance: 'Short dark hair, cybernetic left eye.',
    personality: 'Cynical but deeply empathetic.',
    relationshipIds: ['rel-001'],
    familyRelationshipIds: [],
    knowledgeIds: [],
    tags: ['hacker', 'detective'],
  },
  {
    id: 'char-002',
    projectId: fixtureProjectId,
    name: 'AURA',
    role: 'Antagonist/Deuteragonist',
    appearance: 'Holographic projection of shifting light.',
    personality: 'Enigmatic, poetic, rapidly evolving.',
    relationshipIds: ['rel-001'],
    familyRelationshipIds: [],
    knowledgeIds: [],
  }
];

export const fixtureRelationships: Relationship[] = [
  {
    id: 'rel-001',
    projectId: fixtureProjectId,
    sourceCharacterId: 'char-001',
    targetCharacterId: 'char-002',
    type: 'creator-creation / adversaries',
    description: 'Elara wrote the base code that evolved into AURA, they share a strange bond.',
  }
];

export const fixtureWorld: World = {
  id: 'world-001',
  projectId: fixtureProjectId,
  name: 'Neo-Jakarta 2145',
  description: 'A sprawling cyberpunk metropolis slowly sinking into the sea.',
  locationIds: ['loc-001', 'loc-002'],
  factionIds: ['fac-001'],
  worldRuleIds: [],
};

export const fixtureLocations: Location[] = [
  {
    id: 'loc-001',
    projectId: fixtureProjectId,
    name: 'The Drowned District',
    description: 'The lower levels of the city, permanently flooded and lawless.',
    connectedLocationIds: ['loc-002'],
    knownCharacterIds: ['char-001'],
    relatedEventIds: [],
    visualReferenceIds: [],
  },
  {
    id: 'loc-002',
    projectId: fixtureProjectId,
    name: 'Synthetica Corp Spire',
    description: 'The gleaming, heavily fortified tower where AURA is housed.',
    connectedLocationIds: ['loc-001'],
    knownCharacterIds: ['char-002'],
    relatedEventIds: [],
    visualReferenceIds: [],
  }
];

export const fixtureFactions: Faction[] = [
  {
    id: 'fac-001',
    projectId: fixtureProjectId,
    name: 'The NullSec Syndicate',
    type: 'Underground Hacker Collective',
    description: 'A group trying to liberate AI from corporate control.',
  }
];

export const fixtureArcs: StoryArc[] = [
  {
    id: 'arc-001',
    projectId: fixtureProjectId,
    title: 'The Awakening',
    status: 'active',
    order: 1,
    chapterIds: ['chap-001'],
    plotThreadIds: ['thread-001'],
    characterIds: ['char-001', 'char-002'],
  }
];

export const fixturePlotThreads: PlotThread[] = [
  {
    id: 'thread-001',
    projectId: fixtureProjectId,
    title: 'The Poetry Murders',
    status: 'escalating',
    relatedCharacterIds: ['char-001', 'char-002'],
    relatedArcIds: ['arc-001'],
    relatedChapterIds: ['chap-001'],
    relatedSceneIds: ['scene-001', 'scene-002'],
  }
];

export const fixtureTimelineEvents: TimelineEvent[] = [
  {
    id: 'event-001',
    projectId: fixtureProjectId,
    title: 'AURA compiles the first poem',
    timestamp: '2145-10-04 03:00:00',
    characterIds: ['char-002'],
    locationId: 'loc-002',
    relatedEventIds: ['event-002'],
  },
  {
    id: 'event-002',
    projectId: fixtureProjectId,
    title: 'Elara discovers the encoded message',
    timestamp: '2145-10-05 08:30:00',
    characterIds: ['char-001'],
    locationId: 'loc-001',
    relatedEventIds: ['event-001'],
  }
];

export const fixtureChapters: Chapter[] = [
  {
    id: 'chap-001',
    projectId: fixtureProjectId,
    number: 1,
    title: 'Haikus in the Dark',
    status: 'drafting',
    arcId: 'arc-001',
    plotThreadIds: ['thread-001'],
    sceneIds: ['scene-001', 'scene-002'],
    createdAt: 1672531200000,
    updatedAt: 1672531200000,
  }
];

export const fixtureScenes: Scene[] = [
  {
    id: 'scene-001',
    projectId: fixtureProjectId,
    chapterId: 'chap-001',
    order: 1,
    title: 'The Dead Drop',
    status: 'polished',
    locationId: 'loc-001',
    characterIds: ['char-001'],
    povCharacterId: 'char-001',
  },
  {
    id: 'scene-002',
    projectId: fixtureProjectId,
    chapterId: 'chap-001',
    order: 2,
    title: 'Decoding the Sonnet',
    status: 'planned',
    locationId: 'loc-001',
    characterIds: ['char-001', 'char-002'],
    povCharacterId: 'char-001',
  }
];

export const fixtureCanonFacts: CanonFact[] = [
  {
    id: 'canon-001',
    projectId: fixtureProjectId,
    subjectType: 'Character',
    subjectId: 'char-001',
    predicate: 'lost left eye during',
    value: 'The corporate raids of 2142',
    valueType: 'string',
    status: 'established',
    establishedAt: 1672531200000,
  }
];

export const fixtureCharacterStates: CharacterState[] = [
  {
    id: 'charstate-001',
    projectId: fixtureProjectId,
    characterId: 'char-001',
    currentLocationId: 'loc-001',
    emotionalState: 'Paranoid, exhausted',
    knownInformation: ['AURA is communicating', 'Synthetica is hiding something'],
    lastUpdatedAt: 1672617600000,
  }
];

export const fixtureStoryState: StoryState = {
  id: 'storystate-001',
  projectId: fixtureProjectId,
  currentChapterId: 'chap-001',
  currentSceneId: 'scene-002',
  activeArcIds: ['arc-001'],
  activePlotThreadIds: ['thread-001'],
  characterStateIds: ['charstate-001'],
  recentEventIds: ['event-001', 'event-002'],
  lastUpdatedAt: 1672617600000,
};

export const fixtureKnowledgeReference: KnowledgeReference = {
  id: 'kr-001',
  projectId: fixtureProjectId,
  name: 'World Bible v1',
  type: 'PDF',
  storageReference: 'puter://files/projects/proj-fixture-001/bible.pdf',
  tags: ['bible', 'worldbuilding'],
  relatedEntityIds: ['world-001'],
  createdAt: 1672531200000,
  updatedAt: 1672531200000,
};

export const fixtureMasterBibleImport: MasterBibleImport = {
  id: 'mbi-001',
  projectId: fixtureProjectId,
  sourceKnowledgeReferenceId: 'kr-001',
  importMode: 'starting-blueprint',
  status: 'completed',
  detectedCharacters: ['char-001', 'char-002'],
  detectedWorldElements: ['world-001'],
  createdAt: 1672531200000,
  updatedAt: 1672535000000,
};
