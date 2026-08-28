// Shared application types

export interface Genre {
  id: string;
  name: string;
  description?: string;
  active: boolean;
}

export type ProjectStatus = 'planning' | 'drafting' | 'revising' | 'completed' | 'archived';

export interface ProjectLanguageSettings {
  uiLanguage: string;
  storyLanguage: string;
  translationLanguages: string[];
  displayMode: 'original' | 'translation' | 'bilingual' | 'multilingual';
}

export interface Project {
  id: string;
  title: string;
  description: string;
  genres: string[];
  status: ProjectStatus;
  languageSettings: ProjectLanguageSettings;
  createdAt: number;
  updatedAt: number;
}

export interface StoryStructure {
  id: string;
  name: string;
  type: 'three-act' | 'hero-journey' | 'save-the-cat' | 'seven-point' | 'kishotenketsu' | 'custom' | string;
  description?: string;
  stages?: any[]; // For future extension
  custom?: boolean;
  metadata?: Record<string, any>;
}

export interface Story {
  id: string;
  projectId: string;
  premise?: string;
  logline?: string;
  synopsis?: string;
  coreConflict?: string;
  themes?: string[];
  tone?: string;
  targetAudience?: string;
  pointOfView?: string;
  narrativeTense?: string;
  endingIntent?: string;
  narrativeStyle?: string;
  storyStructure?: StoryStructure;
}

export interface StoryArc {
  id: string;
  projectId: string;
  title: string;
  purpose?: string;
  summary?: string;
  status: 'planned' | 'active' | 'resolved' | 'abandoned';
  order: number;
  chapterIds: string[];
  plotThreadIds: string[];
  characterIds: string[];
  beginningState?: string;
  midpoint?: string;
  crisis?: string;
  endingState?: string;
}

export interface PlotThread {
  id: string;
  projectId: string;
  title: string;
  description?: string;
  type?: string;
  status: 'planned' | 'introduced' | 'active' | 'escalating' | 'resolved' | 'abandoned' | 'dormant' | string;
  importance?: string;
  introducedAt?: string;
  resolvedAt?: string;
  relatedCharacterIds: string[];
  relatedArcIds: string[];
  relatedChapterIds: string[];
  relatedSceneIds: string[];
}

export interface CharacterVoice {
  vocabulary?: string;
  sentenceStyle?: string;
  formality?: string;
  humor?: string;
  emotionalExpression?: string;
  speechPatterns?: string;
  favoriteExpressions?: string[];
  dialogueHabits?: string;
  customInstructions?: string;
}

export interface Character {
  id: string;
  projectId: string;
  name: string;
  aliases?: string[];
  role?: string;
  age?: string;
  gender?: string;
  appearance?: string;
  personality?: string;
  background?: string;
  goals?: string;
  motivations?: string;
  fears?: string;
  strengths?: string;
  weaknesses?: string;
  beliefs?: string;
  secrets?: string;
  abilities?: string;
  habits?: string;
  likes?: string[];
  dislikes?: string[];
  tags?: string[];
  voiceProfile?: CharacterVoice;
  relationshipIds: string[];
  familyRelationshipIds: string[];
  knowledgeIds: string[];
  firstAppearance?: string;
  lastKnownLocationId?: string;
}

export interface CharacterState {
  id: string;
  characterId: string;
  projectId: string;
  currentLocationId?: string;
  emotionalState?: string;
  physicalState?: string;
  currentGoals?: string[];
  currentConflicts?: string[];
  knownInformation?: string[];
  beliefs?: string[];
  relationshipChanges?: string[];
  unresolvedIssues?: string[];
  lastUpdatedAt: number;
}

export interface Relationship {
  id: string;
  projectId: string;
  sourceCharacterId: string;
  targetCharacterId: string;
  type: string; // extensible, not just enum
  status?: string;
  strength?: number;
  description?: string;
  history?: string;
  lastChangedAt?: number;
}

export interface World {
  id: string;
  projectId: string;
  name: string;
  description?: string;
  history?: string;
  geography?: string;
  cultures?: string;
  politics?: string;
  economy?: string;
  technology?: string;
  magicSystems?: string;
  religions?: string;
  laws?: string;
  rules?: string;
  locationIds: string[];
  factionIds: string[];
  worldRuleIds: string[];
}

export interface Location {
  id: string;
  projectId: string;
  name: string;
  type?: string;
  description?: string;
  atmosphere?: string;
  history?: string;
  parentLocationId?: string;
  attributes?: string[];
  importantObjects?: string[];
  connectedLocationIds: string[];
  knownCharacterIds: string[];
  relatedEventIds: string[];
  visualReferenceIds: string[];
}

export interface Faction {
  id: string;
  projectId: string;
  name: string;
  type?: string;
  description?: string;
  goals?: string[];
  members?: string[];
  leaders?: string[];
  allies?: string[];
  enemies?: string[];
  resources?: string[];
  territory?: string;
  history?: string;
  internalConflict?: string;
}

export interface WorldRule {
  id: string;
  projectId: string;
  category?: string;
  statement: string;
  explanation?: string;
  priority?: string;
  active: boolean;
  exceptions?: string;
}

export interface TimelineEvent {
  id: string;
  projectId: string;
  title: string;
  description?: string;
  timestamp?: string;
  duration?: string;
  chronologyType?: string;
  locationId?: string;
  characterIds: string[];
  chapterId?: string;
  sceneId?: string;
  importance?: string;
  consequences?: string[];
  relatedEventIds: string[];
}

export interface Timeline {
  id: string;
  projectId: string;
  name: string;
  description?: string;
  eventIds: string[];
}

export type ChapterStatus = 'planned' | 'drafting' | 'review' | 'revision' | 'polished' | 'final' | 'archived';

export interface Chapter {
  id: string;
  projectId: string;
  number: number;
  title: string;
  purpose?: string;
  summary?: string;
  status: ChapterStatus;
  arcId?: string;
  plotThreadIds: string[];
  sceneIds: string[];
  targetWordCount?: number;
  wordCount?: number;
  draftReference?: string;
  finalReference?: string;
  currentVersionId?: string;
  createdAt: number;
  updatedAt: number;
}

export type SceneStatus = 'planned' | 'drafting' | 'review' | 'revision' | 'polished' | 'final' | 'archived';

export interface Scene {
  id: string;
  projectId: string;
  chapterId: string;
  order: number;
  title?: string;
  purpose?: string;
  summary?: string;
  locationId?: string;
  characterIds: string[];
  povCharacterId?: string;
  objective?: string;
  conflict?: string;
  tension?: string;
  turningPoint?: string;
  outcome?: string;
  requiredInformation?: string[];
  status: SceneStatus;
  targetWordCount?: number;
  wordCount?: number;
  contentReference?: string;
}

export interface SceneState {
  id: string;
  projectId: string;
  sceneId: string;
  characterChanges?: string[];
  relationshipChanges?: string[];
  knowledgeChanges?: string[];
  worldChanges?: string[];
  plotThreadChanges?: string[];
  timelineEvents?: string[];
  unresolvedConsequences?: string[];
}

export type CanonFactStatus = 'proposed' | 'established' | 'disputed' | 'deprecated';

export interface CanonFact {
  id: string;
  projectId: string;
  subjectType: string;
  subjectId: string;
  predicate: string;
  value: string;
  valueType: string;
  source?: string;
  sourceReference?: string;
  confidence?: number;
  importance?: string;
  establishedAt: number;
  lastVerifiedAt?: number;
  status: CanonFactStatus;
}

export interface StoryState {
  id: string;
  projectId: string;
  currentChapterId?: string;
  currentSceneId?: string;
  currentTimelinePosition?: string;
  activeArcIds: string[];
  activePlotThreadIds: string[];
  characterStateIds: string[];
  recentEventIds: string[];
  unresolvedConsequences?: string[];
  currentContext?: string;
  lastUpdatedAt: number;
}

export interface KnowledgeReference {
  id: string;
  projectId: string;
  name: string;
  type: 'PDF' | 'TXT' | 'MD' | 'JSON' | 'CSV' | 'XLS' | 'XLSX' | 'DOC' | 'DOCX' | 'PNG' | 'JPG' | 'WEBP' | string;
  storageReference: string;
  source?: string;
  metadata?: Record<string, any>;
  description?: string;
  tags: string[];
  relatedEntityIds: string[];
  createdAt: number;
  updatedAt: number;
}

export type ImportMode = 'starting-blueprint' | 'continue-existing-story' | 'analyze-and-rebuild';

export interface MasterBibleImport {
  id: string;
  projectId: string;
  sourceKnowledgeReferenceId: string;
  importMode: ImportMode;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  detectedSections?: string[];
  detectedCharacters?: string[];
  detectedWorldElements?: string[];
  detectedLocations?: string[];
  detectedFactions?: string[];
  detectedTimeline?: string[];
  detectedArcs?: string[];
  detectedPlotThreads?: string[];
  detectedChapters?: string[];
  detectedCanon?: string[];
  detectedStyle?: string[];
  detectedLanguage?: string;
  importWarnings?: string[];
  createdAt: number;
  updatedAt: number;
}

export interface StyleProfile {
  id: string;
  projectId: string;
  narrativeVoice?: string;
  proseStyle?: string;
  dialogueStyle?: string;
  pacing?: string;
  descriptionLevel?: string;
  humorLevel?: string;
  emotionalIntensity?: string;
  vocabularyPreferences?: string[];
  formattingPreferences?: string;
  forbiddenPatterns?: string[];
  customInstructions?: string;
}

export interface WritingPreferences {
  id: string;
  projectId: string;
  preferredLanguage?: string;
  targetChapterLength?: number;
  targetSceneLength?: number;
  dialoguePreference?: string;
  narrationPreference?: string;
  contentGuidelines?: string[];
  formattingPreferences?: string;
}

export interface Translation {
  id: string;
  projectId: string;
  sourceEntityType: string;
  sourceEntityId: string;
  sourceLanguage: string;
  targetLanguage: string;
  translatedContent: string;
  sourceVersionId?: string;
  translationVersion?: string;
  status: 'draft' | 'review' | 'final';
  createdAt: number;
  updatedAt: number;
}

export interface LocalizedContent {
  id: string;
  projectId: string;
  entityType: string;
  entityId: string;
  language: string;
  field: string;
  value: string;
}

