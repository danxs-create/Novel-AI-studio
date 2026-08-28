import { storage } from '../storage';
import { 
  storySchema, 
  storyStructureSchema, 
  storyArcSchema, 
  plotThreadSchema, 
  chapterSchema, 
  sceneSchema, 
  storyStateSchema 
} from '../storage/validation';
import { 
  Story, 
  StoryArc, 
  PlotThread, 
  Chapter, 
  Scene, 
  StoryStructure, 
  Character,
  Location,
  StoryState 
} from '../../types';

export class StoryEngine {
  
  // --------------------------------------------------
  // STORY
  // --------------------------------------------------
  
  async getStory(projectId: string): Promise<Story | null> {
    const stories = await storage.listEntities<Story>('story', projectId);
    return stories[0] || null;
  }
  
  async updateStory(projectId: string, changes: Partial<Story>): Promise<Story> {
    const story = await this.getStory(projectId);
    if (!story) throw new Error(`Story not found for project ${projectId}`);
    
    const updated = { ...story, ...changes, projectId };
    storySchema.parse(updated);
    await storage.saveEntity<Story>('story', updated.projectId, updated);
    return updated;
  }
  
  async getStoryStructure(projectId: string): Promise<StoryStructure | null> {
    const story = await this.getStory(projectId);
    if (!story) return null;
    return story.storyStructure || null;
  }
  
  async updateStoryStructure(projectId: string, changes: Partial<StoryStructure>): Promise<StoryStructure> {
    const story = await this.getStory(projectId);
    if (!story) throw new Error(`Story not found for project ${projectId}`);
    
    const updatedStruct = { ...(story.storyStructure || {}), ...changes } as StoryStructure;
    story.storyStructure = updatedStruct;
    storySchema.parse(story);
    await storage.saveEntity<Story>('story', projectId, story);
    
    // Also save in storage under 'storyStructure' if needed for schema compat? Yes, in NewProject we did both.
    // Wait, in NewProject it did saveStoryStructure(newStoryStructure). 
    // Wait, in types, StoryStructure has id.
    if (updatedStruct.id) {
      storyStructureSchema.parse(updatedStruct);
      await storage.saveEntity<StoryStructure>('storyStructure', updatedStruct.id, updatedStruct);
    }
    return updatedStruct;
  }

  // --------------------------------------------------
  // ARCS
  // --------------------------------------------------
  
  async getStoryArcs(projectId: string): Promise<StoryArc[]> {
    return await storage.listEntities<StoryArc>('arc', projectId);
  }
  
  async createStoryArc(projectId: string, input: Partial<StoryArc>): Promise<StoryArc> {
    const arcs = await this.getStoryArcs(projectId);
    
    const arc: StoryArc = {
      id: crypto.randomUUID(),
      projectId,
      title: input.title || 'New Arc',
      purpose: input.purpose || '',
      summary: input.summary || '',
      status: input.status || 'planned',
      order: input.order ?? (arcs.length > 0 ? Math.max(...arcs.map(a => a.order)) + 1 : 0),
      chapterIds: input.chapterIds || [],
      plotThreadIds: input.plotThreadIds || [],
      characterIds: input.characterIds || [],
      beginningState: input.beginningState,
      midpoint: input.midpoint,
      crisis: input.crisis,
      endingState: input.endingState
    };
    
    storyArcSchema.parse(arc);
    await storage.saveEntity<StoryArc>('arc', arc.id, arc);
    return arc;
  }
  
  async updateStoryArc(projectId: string, arcId: string, changes: Partial<StoryArc>): Promise<StoryArc> {
    const arc = await storage.loadEntity<StoryArc>('arc', arcId);
    if (!arc || arc.projectId !== projectId) throw new Error('Arc not found or belongs to another project');
    
    const updated = { ...arc, ...changes, id: arc.id, projectId: arc.projectId };
    storyArcSchema.parse(updated);
    await storage.saveEntity<StoryArc>('arc', arc.id, updated);
    return updated;
  }
  
  async deleteStoryArc(projectId: string, arcId: string): Promise<void> {
    const arc = await storage.loadEntity<StoryArc>('arc', arcId);
    if (!arc || arc.projectId !== projectId) throw new Error('Arc not found or belongs to another project');
    await storage.deleteEntity('arc', arcId);
  }
  
  async reorderStoryArcs(projectId: string, orderedArcIds: string[]): Promise<void> {
    const arcs = await this.getStoryArcs(projectId);
    
    // Validate
    const existingIds = arcs.map(a => a.id);
    for (const id of orderedArcIds) {
      if (!existingIds.includes(id)) throw new Error(`Arc ${id} not found in project ${projectId}`);
    }
    
    // Update order
    for (let i = 0; i < orderedArcIds.length; i++) {
      const arc = arcs.find(a => a.id === orderedArcIds[i]);
      if (arc && arc.order !== i) {
        arc.order = i;
        storyArcSchema.parse(arc);
    await storage.saveEntity<StoryArc>('arc', arc.id, arc);
      }
    }
  }

  // --------------------------------------------------
  // PLOT THREADS
  // --------------------------------------------------
  
  async getPlotThreads(projectId: string): Promise<PlotThread[]> {
    return await storage.listEntities<PlotThread>('plotThread', projectId);
  }
  
  async createPlotThread(projectId: string, input: Partial<PlotThread>): Promise<PlotThread> {
    const thread: PlotThread = {
      id: crypto.randomUUID(),
      projectId,
      title: input.title || 'New Plot Thread',
      description: input.description,
      type: input.type,
      status: input.status || 'planned',
      importance: input.importance,
      introducedAt: input.introducedAt,
      resolvedAt: input.resolvedAt,
      relatedCharacterIds: input.relatedCharacterIds || [],
      relatedArcIds: input.relatedArcIds || [],
      relatedChapterIds: input.relatedChapterIds || [],
      relatedSceneIds: input.relatedSceneIds || []
    };
    
    plotThreadSchema.parse(thread);
    await storage.saveEntity<PlotThread>('plotThread', thread.id, thread);
    return thread;
  }
  
  async updatePlotThread(projectId: string, threadId: string, changes: Partial<PlotThread>): Promise<PlotThread> {
    const thread = await storage.loadEntity<PlotThread>('plotThread', threadId);
    if (!thread || thread.projectId !== projectId) throw new Error('Plot thread not found or belongs to another project');
    
    const updated = { ...thread, ...changes, id: thread.id, projectId: thread.projectId };
    plotThreadSchema.parse(updated);
    await storage.saveEntity<PlotThread>('plotThread', thread.id, updated);
    return updated;
  }
  
  async deletePlotThread(projectId: string, threadId: string): Promise<void> {
    const thread = await storage.loadEntity<PlotThread>('plotThread', threadId);
    if (!thread || thread.projectId !== projectId) throw new Error('Plot thread not found or belongs to another project');
    await storage.deleteEntity('plotThread', threadId);
  }
  
  async attachPlotThreadToArc(projectId: string, threadId: string, arcId: string): Promise<void> {
    const [thread, arc] = await Promise.all([
      storage.loadEntity<PlotThread>('plotThread', threadId),
      storage.loadEntity<StoryArc>('arc', arcId)
    ]);
    
    if (!thread || thread.projectId !== projectId) throw new Error('Plot thread not found or invalid project');
    if (!arc || arc.projectId !== projectId) throw new Error('Arc not found or invalid project');
    
    if (!thread.relatedArcIds.includes(arcId)) {
      thread.relatedArcIds.push(arcId);
      plotThreadSchema.parse(thread);
    await storage.saveEntity<PlotThread>('plotThread', thread.id, thread);
    }
    
    if (!arc.plotThreadIds.includes(threadId)) {
      arc.plotThreadIds.push(threadId);
      storyArcSchema.parse(arc);
    await storage.saveEntity<StoryArc>('arc', arc.id, arc);
    }
  }
  
  async detachPlotThreadFromArc(projectId: string, threadId: string, arcId: string): Promise<void> {
    const [thread, arc] = await Promise.all([
      storage.loadEntity<PlotThread>('plotThread', threadId),
      storage.loadEntity<StoryArc>('arc', arcId)
    ]);
    
    if (thread && thread.projectId === projectId) {
      thread.relatedArcIds = thread.relatedArcIds.filter(id => id !== arcId);
      plotThreadSchema.parse(thread);
    await storage.saveEntity<PlotThread>('plotThread', thread.id, thread);
    }
    
    if (arc && arc.projectId === projectId) {
      arc.plotThreadIds = arc.plotThreadIds.filter(id => id !== threadId);
      storyArcSchema.parse(arc);
    await storage.saveEntity<StoryArc>('arc', arc.id, arc);
    }
  }

  async attachPlotThreadToChapter(projectId: string, threadId: string, chapterId: string): Promise<void> {
    const [thread, chapter] = await Promise.all([
      storage.loadEntity<PlotThread>('plotThread', threadId),
      storage.loadEntity<Chapter>('chapter', chapterId)
    ]);
    
    if (!thread || thread.projectId !== projectId) throw new Error('Plot thread not found or invalid project');
    if (!chapter || chapter.projectId !== projectId) throw new Error('Chapter not found or invalid project');
    
    if (!thread.relatedChapterIds.includes(chapterId)) {
      thread.relatedChapterIds.push(chapterId);
      plotThreadSchema.parse(thread);
    await storage.saveEntity<PlotThread>('plotThread', thread.id, thread);
    }
    
    if (!chapter.plotThreadIds.includes(threadId)) {
      chapter.plotThreadIds.push(threadId);
      chapterSchema.parse(chapter);
    await storage.saveEntity<Chapter>('chapter', chapter.id, chapter);
    }
  }
  
  async detachPlotThreadFromChapter(projectId: string, threadId: string, chapterId: string): Promise<void> {
    const [thread, chapter] = await Promise.all([
      storage.loadEntity<PlotThread>('plotThread', threadId),
      storage.loadEntity<Chapter>('chapter', chapterId)
    ]);
    
    if (thread && thread.projectId === projectId) {
      thread.relatedChapterIds = thread.relatedChapterIds.filter(id => id !== chapterId);
      plotThreadSchema.parse(thread);
    await storage.saveEntity<PlotThread>('plotThread', thread.id, thread);
    }
    
    if (chapter && chapter.projectId === projectId) {
      chapter.plotThreadIds = chapter.plotThreadIds.filter(id => id !== threadId);
      chapterSchema.parse(chapter);
    await storage.saveEntity<Chapter>('chapter', chapter.id, chapter);
    }
  }
  
  async attachPlotThreadToScene(projectId: string, threadId: string, sceneId: string): Promise<void> {
    const [thread, scene] = await Promise.all([
      storage.loadEntity<PlotThread>('plotThread', threadId),
      storage.loadEntity<Scene>('scene', sceneId)
    ]);
    
    if (!thread || thread.projectId !== projectId) throw new Error('Plot thread not found or invalid project');
    if (!scene || scene.projectId !== projectId) throw new Error('Scene not found or invalid project');
    
    if (!thread.relatedSceneIds.includes(sceneId)) {
      thread.relatedSceneIds.push(sceneId);
      plotThreadSchema.parse(thread);
    await storage.saveEntity<PlotThread>('plotThread', thread.id, thread);
    }
    // Note: Scene does not have a plotThreadIds array in its schema directly, wait, checking types:
    // Scene has no plotThreadIds in SceneSchema. So we just update the PlotThread.
  }
  
  async detachPlotThreadFromScene(projectId: string, threadId: string, sceneId: string): Promise<void> {
    const thread = await storage.loadEntity<PlotThread>('plotThread', threadId);
    if (thread && thread.projectId === projectId) {
      thread.relatedSceneIds = thread.relatedSceneIds.filter(id => id !== sceneId);
      plotThreadSchema.parse(thread);
    await storage.saveEntity<PlotThread>('plotThread', thread.id, thread);
    }
  }

  // --------------------------------------------------
  // CHAPTERS
  // --------------------------------------------------
  
  async getChapters(projectId: string): Promise<Chapter[]> {
    const chapters = await storage.listEntities<Chapter>('chapter', projectId);
    return chapters.sort((a, b) => a.number - b.number);
  }
  
  async getChapter(projectId: string, chapterId: string): Promise<Chapter | null> {
    const chapter = await storage.loadEntity<Chapter>('chapter', chapterId);
    if (chapter && chapter.projectId === projectId) return chapter;
    return null;
  }
  
  async createChapter(projectId: string, input: Partial<Chapter>): Promise<Chapter> {
    const chapters = await this.getChapters(projectId);
    
    const chapter: Chapter = {
      id: crypto.randomUUID(),
      projectId,
      number: input.number ?? (chapters.length > 0 ? Math.max(...chapters.map(c => c.number)) + 1 : 1),
      title: input.title || 'New Chapter',
      purpose: input.purpose,
      summary: input.summary,
      status: input.status || 'planned',
      arcId: input.arcId,
      plotThreadIds: input.plotThreadIds || [],
      sceneIds: input.sceneIds || [],
      targetWordCount: input.targetWordCount,
      wordCount: input.wordCount,
      draftReference: input.draftReference,
      finalReference: input.finalReference,
      currentVersionId: input.currentVersionId,
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
    
    chapterSchema.parse(chapter);
    await storage.saveEntity<Chapter>('chapter', chapter.id, chapter);
    if (chapter.arcId) {
      const arc = await storage.loadEntity<StoryArc>('arc', chapter.arcId);
      if (arc && arc.projectId === projectId) {
        arc.chapterIds.push(chapter.id);
        storyArcSchema.parse(arc);
        await storage.saveEntity<StoryArc>('arc', arc.id, arc);
      }
    }
    return chapter;
  }
  
  async updateChapter(projectId: string, chapterId: string, changes: Partial<Chapter>): Promise<Chapter> {
    const chapter = await storage.loadEntity<Chapter>('chapter', chapterId);
    if (!chapter || chapter.projectId !== projectId) throw new Error('Chapter not found or invalid project');
    
    const updated = { ...chapter, ...changes, id: chapter.id, projectId: chapter.projectId, updatedAt: Date.now() };
    chapterSchema.parse(updated);
    await storage.saveEntity<Chapter>('chapter', chapter.id, updated);
    return updated;
  }
  
  async deleteChapter(projectId: string, chapterId: string): Promise<void> {
    const chapter = await storage.loadEntity<Chapter>('chapter', chapterId);
    if (!chapter || chapter.projectId !== projectId) throw new Error('Chapter not found or invalid project');
    await storage.deleteEntity('chapter', chapterId);
    if (chapter.arcId) {
      const arc = await storage.loadEntity<StoryArc>('arc', chapter.arcId);
      if (arc && arc.projectId === projectId) {
        arc.chapterIds = arc.chapterIds.filter(id => id !== chapterId);
        storyArcSchema.parse(arc);
        await storage.saveEntity<StoryArc>('arc', arc.id, arc);
      }
    }
  }
  
  async reorderChapters(projectId: string, orderedChapterIds: string[]): Promise<void> {
    const chapters = await this.getChapters(projectId);
    
    const existingIds = chapters.map(c => c.id);
    for (const id of orderedChapterIds) {
      if (!existingIds.includes(id)) throw new Error(`Chapter ${id} not found in project ${projectId}`);
    }
    
    // Reorder 1-indexed
    for (let i = 0; i < orderedChapterIds.length; i++) {
      const chapter = chapters.find(c => c.id === orderedChapterIds[i]);
      if (chapter && chapter.number !== i + 1) {
        chapter.number = i + 1;
        chapter.updatedAt = Date.now();
        chapterSchema.parse(chapter);
    await storage.saveEntity<Chapter>('chapter', chapter.id, chapter);
      }
    }
  }

  async getNextChapter(projectId: string, chapterId: string): Promise<Chapter | null> {
    const chapters = await this.getChapters(projectId);
    const index = chapters.findIndex(c => c.id === chapterId);
    if (index >= 0 && index < chapters.length - 1) return chapters[index + 1];
    return null;
  }
  
  async getPreviousChapter(projectId: string, chapterId: string): Promise<Chapter | null> {
    const chapters = await this.getChapters(projectId);
    const index = chapters.findIndex(c => c.id === chapterId);
    if (index > 0) return chapters[index - 1];
    return null;
  }

  // --------------------------------------------------
  // SCENES
  // --------------------------------------------------
  
  async getScenes(projectId: string, chapterId: string): Promise<Scene[]> {
    const scenes = await storage.listEntities<Scene>('scene', projectId);
    return scenes.filter(s => s.chapterId === chapterId).sort((a, b) => a.order - b.order);
  }
  
  async getScene(projectId: string, sceneId: string): Promise<Scene | null> {
    const scene = await storage.loadEntity<Scene>('scene', sceneId);
    if (scene && scene.projectId === projectId) return scene;
    return null;
  }
  
  async createScene(projectId: string, chapterId: string, input: Partial<Scene>): Promise<Scene> {
    // Validate chapter belongs to project
    const chapter = await this.getChapter(projectId, chapterId);
    if (!chapter) throw new Error('Chapter not found or invalid project');

    const scenes = await this.getScenes(projectId, chapterId);
    
    const scene: Scene = {
      id: crypto.randomUUID(),
      projectId,
      chapterId,
      order: input.order ?? (scenes.length > 0 ? Math.max(...scenes.map(s => s.order)) + 1 : 0),
      title: input.title,
      purpose: input.purpose,
      summary: input.summary,
      locationId: input.locationId,
      characterIds: input.characterIds || [],
      povCharacterId: input.povCharacterId,
      objective: input.objective,
      conflict: input.conflict,
      tension: input.tension,
      turningPoint: input.turningPoint,
      outcome: input.outcome,
      requiredInformation: input.requiredInformation,
      status: input.status || 'planned',
      targetWordCount: input.targetWordCount,
      wordCount: input.wordCount,
      contentReference: input.contentReference
    };
    
    sceneSchema.parse(scene);
    await storage.saveEntity<Scene>('scene', scene.id, scene);
    
    // Add to chapter sceneIds
    chapter.sceneIds.push(scene.id);
    chapterSchema.parse(chapter);
    await storage.saveEntity<Chapter>('chapter', chapter.id, chapter);
    
    return scene;
  }
  
  async updateScene(projectId: string, sceneId: string, changes: Partial<Scene>): Promise<Scene> {
    const scene = await storage.loadEntity<Scene>('scene', sceneId);
    if (!scene || scene.projectId !== projectId) throw new Error('Scene not found or invalid project');
    
    const updated = { ...scene, ...changes, id: scene.id, projectId: scene.projectId };
    sceneSchema.parse(updated);
    await storage.saveEntity<Scene>('scene', scene.id, updated);
    return updated;
  }
  
  async deleteScene(projectId: string, sceneId: string): Promise<void> {
    const scene = await storage.loadEntity<Scene>('scene', sceneId);
    if (!scene || scene.projectId !== projectId) throw new Error('Scene not found or invalid project');
    await storage.deleteEntity('scene', sceneId);
    
    // Remove from chapter sceneIds
    const chapter = await this.getChapter(projectId, scene.chapterId);
    if (chapter) {
      chapter.sceneIds = chapter.sceneIds.filter(id => id !== sceneId);
      chapterSchema.parse(chapter);
    await storage.saveEntity<Chapter>('chapter', chapter.id, chapter);
    }
  }
  
  async reorderScenes(projectId: string, chapterId: string, orderedSceneIds: string[]): Promise<void> {
    const scenes = await this.getScenes(projectId, chapterId);
    
    const existingIds = scenes.map(s => s.id);
    for (const id of orderedSceneIds) {
      if (!existingIds.includes(id)) throw new Error(`Scene ${id} not found in chapter ${chapterId}`);
    }
    
    for (let i = 0; i < orderedSceneIds.length; i++) {
      const scene = scenes.find(s => s.id === orderedSceneIds[i]);
      if (scene && scene.order !== i) {
        scene.order = i;
        sceneSchema.parse(scene);
    await storage.saveEntity<Scene>('scene', scene.id, scene);
      }
    }
    
    const chapter = await this.getChapter(projectId, chapterId);
    if (chapter) {
      chapter.sceneIds = orderedSceneIds;
      chapterSchema.parse(chapter);
    await storage.saveEntity<Chapter>('chapter', chapter.id, chapter);
    }
  }
  
  async moveScene(projectId: string, sceneId: string, targetChapterId: string, targetOrder: number): Promise<void> {
    const scene = await storage.loadEntity<Scene>('scene', sceneId);
    if (!scene || scene.projectId !== projectId) throw new Error('Scene not found or invalid project');
    
    const [oldChapter, newChapter] = await Promise.all([
      this.getChapter(projectId, scene.chapterId),
      this.getChapter(projectId, targetChapterId)
    ]);
    
    if (!newChapter) throw new Error('Target chapter not found');
    
    if (oldChapter && oldChapter.id !== targetChapterId) {
      oldChapter.sceneIds = oldChapter.sceneIds.filter(id => id !== sceneId);
      chapterSchema.parse(oldChapter);
      await storage.saveEntity<Chapter>('chapter', oldChapter.id, oldChapter);
    }
    
    scene.chapterId = targetChapterId;
    sceneSchema.parse(scene);
    await storage.saveEntity<Scene>('scene', scene.id, scene);
    
    const targetScenes = await this.getScenes(projectId, targetChapterId);
    const existingIds = targetScenes.filter(s => s.id !== sceneId).map(s => s.id);
    existingIds.splice(targetOrder, 0, sceneId);
    
    await this.reorderScenes(projectId, targetChapterId, existingIds);
  }
  
  async getNextScene(projectId: string, sceneId: string): Promise<Scene | null> {
    const scene = await this.getScene(projectId, sceneId);
    if (!scene) return null;
    
    const scenes = await this.getScenes(projectId, scene.chapterId);
    const index = scenes.findIndex(s => s.id === sceneId);
    if (index >= 0 && index < scenes.length - 1) return scenes[index + 1];
    
    // Jump to next chapter's first scene
    const nextChapter = await this.getNextChapter(projectId, scene.chapterId);
    if (nextChapter) {
      const nextScenes = await this.getScenes(projectId, nextChapter.id);
      if (nextScenes.length > 0) return nextScenes[0];
    }
    return null;
  }
  
  async getPreviousScene(projectId: string, sceneId: string): Promise<Scene | null> {
    const scene = await this.getScene(projectId, sceneId);
    if (!scene) return null;
    
    const scenes = await this.getScenes(projectId, scene.chapterId);
    const index = scenes.findIndex(s => s.id === sceneId);
    if (index > 0) return scenes[index - 1];
    
    // Jump to previous chapter's last scene
    const prevChapter = await this.getPreviousChapter(projectId, scene.chapterId);
    if (prevChapter) {
      const prevScenes = await this.getScenes(projectId, prevChapter.id);
      if (prevScenes.length > 0) return prevScenes[prevScenes.length - 1];
    }
    return null;
  }
  
  // --------------------------------------------------
  // RELATIONSHIPS
  // --------------------------------------------------
  
  async linkCharacterToScene(projectId: string, characterId: string, sceneId: string): Promise<void> {
    const [character, scene] = await Promise.all([
      storage.loadEntity<Character>('character', characterId),
      storage.loadEntity<Scene>('scene', sceneId)
    ]);
    
    if (!character || character.projectId !== projectId) throw new Error('Character not found or invalid project');
    if (!scene || scene.projectId !== projectId) throw new Error('Scene not found or invalid project');
    
    if (!scene.characterIds.includes(characterId)) {
      scene.characterIds.push(characterId);
      sceneSchema.parse(scene);
    await storage.saveEntity<Scene>('scene', scene.id, scene);
    }
  }
  
  async unlinkCharacterFromScene(projectId: string, characterId: string, sceneId: string): Promise<void> {
    const scene = await storage.loadEntity<Scene>('scene', sceneId);
    if (scene && scene.projectId === projectId) {
      scene.characterIds = scene.characterIds.filter(id => id !== characterId);
      sceneSchema.parse(scene);
    await storage.saveEntity<Scene>('scene', scene.id, scene);
    }
  }
  
  async linkLocationToScene(projectId: string, locationId: string, sceneId: string): Promise<void> {
    const [location, scene] = await Promise.all([
      storage.loadEntity<Location>('location', locationId),
      storage.loadEntity<Scene>('scene', sceneId)
    ]);
    
    if (!location || location.projectId !== projectId) throw new Error('Location not found or invalid project');
    if (!scene || scene.projectId !== projectId) throw new Error('Scene not found or invalid project');
    
    scene.locationId = locationId;
    sceneSchema.parse(scene);
    await storage.saveEntity<Scene>('scene', scene.id, scene);
  }
  
  async unlinkLocationFromScene(projectId: string, locationId: string, sceneId: string): Promise<void> {
    const scene = await storage.loadEntity<Scene>('scene', sceneId);
    if (scene && scene.projectId === projectId && scene.locationId === locationId) {
      scene.locationId = undefined;
      sceneSchema.parse(scene);
    await storage.saveEntity<Scene>('scene', scene.id, scene);
    }
  }

  // Note: linkPlotThreadToScene is already implemented (attachPlotThreadToScene) above.
  async linkPlotThreadToScene(projectId: string, threadId: string, sceneId: string): Promise<void> {
    return this.attachPlotThreadToScene(projectId, threadId, sceneId);
  }
  async unlinkPlotThreadFromScene(projectId: string, threadId: string, sceneId: string): Promise<void> {
    return this.detachPlotThreadFromScene(projectId, threadId, sceneId);
  }
  
  // --------------------------------------------------
  // PROGRESS
  // --------------------------------------------------
  
  /**
   * Calculates deterministic arc progress based on structural rules.
   * Progress is derived from the proportion of completed chapters/scenes within the arc.
   * "Completed" means status is 'final' or 'polished'.
   */
  async getArcProgress(projectId: string, arcId: string): Promise<number> {
    const arc = await storage.loadEntity<StoryArc>('arc', arcId);
    if (!arc || arc.projectId !== projectId) return 0;
    
    if (arc.chapterIds.length === 0) return 0;
    
    let totalScore = 0;
    let maxScore = arc.chapterIds.length;
    
    for (const chapterId of arc.chapterIds) {
      const chapter = await this.getChapter(projectId, chapterId);
      if (chapter) {
        if (chapter.status === 'final' || chapter.status === 'polished') {
          totalScore += 1;
        } else if (chapter.status === 'drafting' || chapter.status === 'review' || chapter.status === 'revision') {
          totalScore += 0.5; // Partial progress
        }
      }
    }
    
    return totalScore / maxScore;
  }
  
  // --------------------------------------------------
  // STORY NAVIGATION
  // --------------------------------------------------
  
  async getChapterScenes(projectId: string, chapterId: string): Promise<Scene[]> {
    return this.getScenes(projectId, chapterId);
  }
  
  async getArcChapters(projectId: string, arcId: string): Promise<Chapter[]> {
    const chapters = await this.getChapters(projectId);
    return chapters.filter(c => c.arcId === arcId);
  }
  
  async getArcPlotThreads(projectId: string, arcId: string): Promise<PlotThread[]> {
    const threads = await this.getPlotThreads(projectId);
    return threads.filter(t => t.relatedArcIds.includes(arcId));
  }
  
  async getOpenPlotThreads(projectId: string): Promise<PlotThread[]> {
    const threads = await this.getPlotThreads(projectId);
    return threads.filter(t => !['resolved', 'abandoned', 'dormant'].includes(t.status));
  }
  
  // --------------------------------------------------
  // CONTEXT ASSEMBLY
  // --------------------------------------------------
  
  /**
   * Deterministic context assembly.
   * Returns structured references. Does not perform AI reasoning.
   */
  async getChapterContext(projectId: string, chapterId: string) {
    const chapter = await this.getChapter(projectId, chapterId);
    if (!chapter) throw new Error('Chapter not found');
    
    const scenes = await this.getScenes(projectId, chapterId);
    
    let arc: StoryArc | null = null;
    if (chapter.arcId) {
      arc = await storage.loadEntity<StoryArc>('arc', chapter.arcId);
    }
    
    const plotThreads = [];
    for (const threadId of chapter.plotThreadIds) {
      const thread = await storage.loadEntity<PlotThread>('plotThread', threadId);
      if (thread) plotThreads.push(thread);
    }
    
    return {
      chapter,
      arc,
      plotThreads,
      scenes
    };
  }
  
  // --------------------------------------------------
  // STORY STATE
  // --------------------------------------------------
  
  async updateStructuralStoryState(projectId: string, updates: Partial<StoryState>): Promise<void> {
    const states = await storage.listEntities<StoryState>('storyState', projectId);
    let state = states[0];
    if (!state) {
      state = {
        id: crypto.randomUUID(),
        projectId,
        activeArcIds: [],
        activePlotThreadIds: [],
        characterStateIds: [],
        recentEventIds: [],
        lastUpdatedAt: Date.now()
      };
    }
    
    // Only allow updating structural references
    if (updates.currentChapterId !== undefined) state.currentChapterId = updates.currentChapterId;
    if (updates.currentSceneId !== undefined) state.currentSceneId = updates.currentSceneId;
    if (updates.activeArcIds !== undefined) state.activeArcIds = updates.activeArcIds;
    if (updates.activePlotThreadIds !== undefined) state.activePlotThreadIds = updates.activePlotThreadIds;
    if (updates.currentTimelinePosition !== undefined) state.currentTimelinePosition = updates.currentTimelinePosition;
    
    state.lastUpdatedAt = Date.now();
    storyStateSchema.parse(state);
    await storage.saveEntity<StoryState>('storyState', state.id || state.projectId, state);
  }
}

export const storyEngine = new StoryEngine();
