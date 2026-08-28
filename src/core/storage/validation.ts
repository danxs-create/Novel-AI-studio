import { z } from 'zod';
import { Project, Story, StoryState, Timeline, CanonFact, StoryStructure, ProjectLanguageSettings } from '../../types';

export const projectLanguageSettingsSchema = z.object({
  uiLanguage: z.string(),
  storyLanguage: z.string(),
  translationLanguages: z.array(z.string()),
  displayMode: z.enum(['original', 'translation', 'bilingual', 'multilingual']),
});

export const projectSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  genres: z.array(z.string()),
  status: z.enum(['planning', 'drafting', 'revising', 'completed', 'archived']),
  languageSettings: projectLanguageSettingsSchema,
  createdAt: z.number(),
  updatedAt: z.number(),
});

export const storyStructureSchema = z.object({
  id: z.string(),
  name: z.string(),
  type: z.string(),
  description: z.string().optional(),
  stages: z.array(z.any()).optional(),
  custom: z.boolean().optional(),
  metadata: z.record(z.string(), z.any()).optional(),
});

export const storySchema = z.object({
  id: z.string(),
  projectId: z.string(),
  premise: z.string().optional(),
  logline: z.string().optional(),
  synopsis: z.string().optional(),
  coreConflict: z.string().optional(),
  themes: z.array(z.string()).optional(),
  tone: z.string().optional(),
  targetAudience: z.string().optional(),
  pointOfView: z.string().optional(),
  narrativeTense: z.string().optional(),
  endingIntent: z.string().optional(),
  narrativeStyle: z.string().optional(),
  storyStructure: storyStructureSchema.optional(),
});

export const storyArcSchema = z.object({
  id: z.string(),
  projectId: z.string(),
  title: z.string(),
  purpose: z.string().optional(),
  summary: z.string().optional(),
  status: z.enum(['planned', 'active', 'resolved', 'abandoned']),
  order: z.number(),
  chapterIds: z.array(z.string()),
  plotThreadIds: z.array(z.string()),
  characterIds: z.array(z.string()),
  beginningState: z.string().optional(),
  midpoint: z.string().optional(),
  crisis: z.string().optional(),
  endingState: z.string().optional(),
});

export const plotThreadSchema = z.object({
  id: z.string(),
  projectId: z.string(),
  title: z.string(),
  description: z.string().optional(),
  type: z.string().optional(),
  status: z.string(),
  importance: z.string().optional(),
  introducedAt: z.string().optional(),
  resolvedAt: z.string().optional(),
  relatedCharacterIds: z.array(z.string()),
  relatedArcIds: z.array(z.string()),
  relatedChapterIds: z.array(z.string()),
  relatedSceneIds: z.array(z.string()),
});

export const characterVoiceSchema = z.object({
  vocabulary: z.string().optional(),
  sentenceStyle: z.string().optional(),
  formality: z.string().optional(),
  humor: z.string().optional(),
  emotionalExpression: z.string().optional(),
  speechPatterns: z.string().optional(),
  favoriteExpressions: z.array(z.string()).optional(),
  dialogueHabits: z.string().optional(),
  customInstructions: z.string().optional(),
});

export const characterSchema = z.object({
  id: z.string(),
  projectId: z.string(),
  name: z.string(),
  aliases: z.array(z.string()).optional(),
  role: z.string().optional(),
  age: z.string().optional(),
  gender: z.string().optional(),
  appearance: z.string().optional(),
  personality: z.string().optional(),
  background: z.string().optional(),
  goals: z.string().optional(),
  motivations: z.string().optional(),
  fears: z.string().optional(),
  strengths: z.string().optional(),
  weaknesses: z.string().optional(),
  beliefs: z.string().optional(),
  secrets: z.string().optional(),
  abilities: z.string().optional(),
  habits: z.string().optional(),
  likes: z.array(z.string()).optional(),
  dislikes: z.array(z.string()).optional(),
  tags: z.array(z.string()).optional(),
  voiceProfile: characterVoiceSchema.optional(),
  relationshipIds: z.array(z.string()),
  familyRelationshipIds: z.array(z.string()),
  knowledgeIds: z.array(z.string()),
  firstAppearance: z.string().optional(),
  lastKnownLocationId: z.string().optional(),
});

export const characterStateSchema = z.object({
  id: z.string(),
  characterId: z.string(),
  projectId: z.string(),
  currentLocationId: z.string().optional(),
  emotionalState: z.string().optional(),
  physicalState: z.string().optional(),
  currentGoals: z.array(z.string()).optional(),
  currentConflicts: z.array(z.string()).optional(),
  knownInformation: z.array(z.string()).optional(),
  beliefs: z.array(z.string()).optional(),
  relationshipChanges: z.array(z.string()).optional(),
  unresolvedIssues: z.array(z.string()).optional(),
  lastUpdatedAt: z.number(),
});

export const relationshipSchema = z.object({
  id: z.string(),
  projectId: z.string(),
  sourceCharacterId: z.string(),
  targetCharacterId: z.string(),
  type: z.string(),
  status: z.string().optional(),
  strength: z.number().optional(),
  description: z.string().optional(),
  history: z.string().optional(),
  lastChangedAt: z.number().optional(),
});

export const worldSchema = z.object({
  id: z.string(),
  projectId: z.string(),
  name: z.string(),
  description: z.string().optional(),
  history: z.string().optional(),
  geography: z.string().optional(),
  cultures: z.string().optional(),
  politics: z.string().optional(),
  economy: z.string().optional(),
  technology: z.string().optional(),
  magicSystems: z.string().optional(),
  religions: z.string().optional(),
  laws: z.string().optional(),
  rules: z.string().optional(),
  locationIds: z.array(z.string()),
  factionIds: z.array(z.string()),
  worldRuleIds: z.array(z.string()),
});

export const locationSchema = z.object({
  id: z.string(),
  projectId: z.string(),
  name: z.string(),
  type: z.string().optional(),
  description: z.string().optional(),
  atmosphere: z.string().optional(),
  history: z.string().optional(),
  parentLocationId: z.string().optional(),
  attributes: z.array(z.string()).optional(),
  importantObjects: z.array(z.string()).optional(),
  connectedLocationIds: z.array(z.string()),
  knownCharacterIds: z.array(z.string()),
  relatedEventIds: z.array(z.string()),
  visualReferenceIds: z.array(z.string()),
});

export const factionSchema = z.object({
  id: z.string(),
  projectId: z.string(),
  name: z.string(),
  type: z.string().optional(),
  description: z.string().optional(),
  goals: z.array(z.string()).optional(),
  members: z.array(z.string()).optional(),
  leaders: z.array(z.string()).optional(),
  allies: z.array(z.string()).optional(),
  enemies: z.array(z.string()).optional(),
  resources: z.array(z.string()).optional(),
  territory: z.string().optional(),
  history: z.string().optional(),
  internalConflict: z.string().optional(),
});

export const worldRuleSchema = z.object({
  id: z.string(),
  projectId: z.string(),
  category: z.string().optional(),
  statement: z.string(),
  explanation: z.string().optional(),
  priority: z.string().optional(),
  active: z.boolean(),
  exceptions: z.string().optional(),
});

export const timelineEventSchema = z.object({
  id: z.string(),
  projectId: z.string(),
  title: z.string(),
  description: z.string().optional(),
  timestamp: z.string().optional(),
  duration: z.string().optional(),
  chronologyType: z.string().optional(),
  locationId: z.string().optional(),
  characterIds: z.array(z.string()),
  chapterId: z.string().optional(),
  sceneId: z.string().optional(),
  importance: z.string().optional(),
  consequences: z.array(z.string()).optional(),
  relatedEventIds: z.array(z.string()),
});

export const chapterSchema = z.object({
  id: z.string(),
  projectId: z.string(),
  number: z.number(),
  title: z.string(),
  purpose: z.string().optional(),
  summary: z.string().optional(),
  status: z.enum(['planned', 'drafting', 'review', 'revision', 'polished', 'final', 'archived']),
  arcId: z.string().optional(),
  plotThreadIds: z.array(z.string()),
  sceneIds: z.array(z.string()),
  targetWordCount: z.number().optional(),
  wordCount: z.number().optional(),
  draftReference: z.string().optional(),
  finalReference: z.string().optional(),
  currentVersionId: z.string().optional(),
  createdAt: z.number(),
  updatedAt: z.number(),
});

export const sceneSchema = z.object({
  id: z.string(),
  projectId: z.string(),
  chapterId: z.string(),
  order: z.number(),
  title: z.string().optional(),
  purpose: z.string().optional(),
  summary: z.string().optional(),
  locationId: z.string().optional(),
  characterIds: z.array(z.string()),
  povCharacterId: z.string().optional(),
  objective: z.string().optional(),
  conflict: z.string().optional(),
  tension: z.string().optional(),
  turningPoint: z.string().optional(),
  outcome: z.string().optional(),
  requiredInformation: z.array(z.string()).optional(),
  status: z.enum(['planned', 'drafting', 'review', 'revision', 'polished', 'final', 'archived']),
  targetWordCount: z.number().optional(),
  wordCount: z.number().optional(),
  contentReference: z.string().optional(),
});

export const canonFactSchema = z.object({
  id: z.string(),
  projectId: z.string(),
  subjectType: z.string(),
  subjectId: z.string(),
  predicate: z.string(),
  value: z.string(),
  valueType: z.string(),
  source: z.string().optional(),
  sourceReference: z.string().optional(),
  confidence: z.number().optional(),
  importance: z.string().optional(),
  establishedAt: z.number(),
  lastVerifiedAt: z.number().optional(),
  status: z.enum(['proposed', 'established', 'disputed', 'deprecated']),
});

export const storyStateSchema = z.object({
  id: z.string(),
  projectId: z.string(),
  currentChapterId: z.string().optional(),
  currentSceneId: z.string().optional(),
  currentTimelinePosition: z.string().optional(),
  activeArcIds: z.array(z.string()),
  activePlotThreadIds: z.array(z.string()),
  characterStateIds: z.array(z.string()),
  recentEventIds: z.array(z.string()),
  unresolvedConsequences: z.array(z.string()).optional(),
  currentContext: z.string().optional(),
  lastUpdatedAt: z.number(),
});

export const knowledgeReferenceSchema = z.object({
  id: z.string(),
  projectId: z.string(),
  name: z.string(),
  type: z.string(),
  storageReference: z.string(),
  source: z.string().optional(),
  metadata: z.record(z.string(), z.any()).optional(),
  description: z.string().optional(),
  tags: z.array(z.string()),
  relatedEntityIds: z.array(z.string()),
  createdAt: z.number(),
  updatedAt: z.number(),
});

export const masterBibleImportSchema = z.object({
  id: z.string(),
  projectId: z.string(),
  sourceKnowledgeReferenceId: z.string(),
  importMode: z.enum(['starting-blueprint', 'continue-existing-story', 'analyze-and-rebuild']),
  status: z.enum(['pending', 'processing', 'completed', 'failed']),
  detectedSections: z.array(z.string()).optional(),
  detectedCharacters: z.array(z.string()).optional(),
  detectedWorldElements: z.array(z.string()).optional(),
  detectedLocations: z.array(z.string()).optional(),
  detectedFactions: z.array(z.string()).optional(),
  detectedTimeline: z.array(z.string()).optional(),
  detectedArcs: z.array(z.string()).optional(),
  detectedPlotThreads: z.array(z.string()).optional(),
  detectedChapters: z.array(z.string()).optional(),
  detectedCanon: z.array(z.string()).optional(),
  detectedStyle: z.array(z.string()).optional(),
  detectedLanguage: z.string().optional(),
  importWarnings: z.array(z.string()).optional(),
  createdAt: z.number(),
  updatedAt: z.number(),
});

export const translationSchema = z.object({
  id: z.string(),
  projectId: z.string(),
  sourceEntityType: z.string(),
  sourceEntityId: z.string(),
  sourceLanguage: z.string(),
  targetLanguage: z.string(),
  translatedContent: z.string(),
  sourceVersionId: z.string().optional(),
  translationVersion: z.string().optional(),
  status: z.enum(['draft', 'review', 'final']),
  createdAt: z.number(),
  updatedAt: z.number(),
});

export type ValidationResult<T> = { success: true; data: T } | { success: false; errors: string[] };

export function safeParseProject(data: any): ValidationResult<Project> {
  // Legacy migration for single string language -> languageSettings
  if (data && typeof data === 'object' && !data.languageSettings && data.language) {
    let langCode = 'en';
    if (typeof data.language === 'string') {
      const lowerLang = data.language.toLowerCase();
      if (lowerLang.includes('indonesian') || lowerLang === 'id') langCode = 'id';
      else if (lowerLang.includes('japanese') || lowerLang === 'ja') langCode = 'ja';
      else if (lowerLang.includes('spanish') || lowerLang === 'es') langCode = 'es';
      else if (lowerLang.includes('french') || lowerLang === 'fr') langCode = 'fr';
      else if (lowerLang.includes('german') || lowerLang === 'de') langCode = 'de';
    }
    
    data.languageSettings = {
      uiLanguage: 'en', // Default UI to English
      storyLanguage: langCode,
      translationLanguages: [],
      displayMode: 'original'
    };
    
    // Clean up old property so it doesn't cause issues if strict mode was ever used (though Zod strips by default)
    delete data.language;
  }

  const result = projectSchema.safeParse(data);
  if (result.success) {
    return { success: true, data: result.data as Project };
  } else {
    return { success: false, errors: result.error.issues.map(e => e.message) };
  }
}
