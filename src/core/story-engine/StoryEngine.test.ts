import { storyEngine } from './index';
import { storage } from '../storage';
import { Chapter, Scene, StoryArc, PlotThread, Character, Location, Story } from '../../types';
import assert from 'assert';

// Polyfill localStorage for Node
if (typeof global.localStorage === 'undefined') {
  const map = new Map();
  global.localStorage = {
    getItem: (k: string) => map.get(k) || null,
    setItem: (k: string, v: string) => map.set(k, v),
    removeItem: (k: string) => map.delete(k),
    clear: () => map.clear(),
    key: (i: number) => Array.from(map.keys())[i] || null,
    get length() { return map.size; }
  } as any;
}

async function runTests() {
  console.log("Starting StoryEngine Tests...");
  
  // Clear
  global.localStorage.clear();
  
  const projectId1 = 'proj-1';
  const projectId2 = 'proj-2';

  // Seed project
  await storage.saveProject({ id: projectId1, title: 'Test Project 1' } as any);
  await storage.saveProject({ id: projectId2, title: 'Test Project 2' } as any);

  // Seed story
  await storage.saveEntity<Story>('story', projectId1, { id: 's-1', projectId: projectId1 } as any);
  await storage.saveEntity<Story>('story', projectId2, { id: 's-2', projectId: projectId2 } as any);

  // 1. Create Story Arc
  const arc = await storyEngine.createStoryArc(projectId1, { title: 'Arc 1' });
  assert.ok(arc.id);
  assert.strictEqual(arc.title, 'Arc 1');
  
  // 2. Update Story Arc
  const updatedArc = await storyEngine.updateStoryArc(projectId1, arc.id, { purpose: 'Test Purpose' });
  assert.strictEqual(updatedArc.purpose, 'Test Purpose');
  
  // 4. Create Plot Thread
  const thread = await storyEngine.createPlotThread(projectId1, { title: 'Thread 1' });
  assert.ok(thread.id);
  
  // 5. Attach Plot Thread to Arc
  await storyEngine.attachPlotThreadToArc(projectId1, thread.id, arc.id);
  const arcAfter = await storage.loadEntity<StoryArc>('arc', arc.id);
  const threadAfter = await storage.loadEntity<PlotThread>('plotThread', thread.id);
  assert.ok(arcAfter!.plotThreadIds.includes(thread.id));
  assert.ok(threadAfter!.relatedArcIds.includes(arc.id));

  // 6. Create Chapter
  const chapter1 = await storyEngine.createChapter(projectId1, { title: 'Ch 1', arcId: arc.id });
  assert.ok(chapter1.id);
  assert.strictEqual(chapter1.number, 1);
  
  const chapter2 = await storyEngine.createChapter(projectId1, { title: 'Ch 2' });
  assert.strictEqual(chapter2.number, 2);
  
  // 7. Create Scene
  const scene1 = await storyEngine.createScene(projectId1, chapter1.id, { title: 'Sc 1' });
  assert.ok(scene1.id);
  assert.strictEqual(scene1.order, 0);

  const scene2 = await storyEngine.createScene(projectId1, chapter1.id, { title: 'Sc 2' });
  assert.strictEqual(scene2.order, 1);

  // 8. Reorder Chapters
  await storyEngine.reorderChapters(projectId1, [chapter2.id, chapter1.id]);
  const c1New = await storyEngine.getChapter(projectId1, chapter1.id);
  const c2New = await storyEngine.getChapter(projectId1, chapter2.id);
  assert.strictEqual(c1New!.number, 2);
  assert.strictEqual(c2New!.number, 1);
  
  // Restore order for next tests
  await storyEngine.reorderChapters(projectId1, [chapter1.id, chapter2.id]);
  
  // 9. Reorder Scenes
  await storyEngine.reorderScenes(projectId1, chapter1.id, [scene2.id, scene1.id]);
  const s1New = await storyEngine.getScene(projectId1, scene1.id);
  const s2New = await storyEngine.getScene(projectId1, scene2.id);
  assert.strictEqual(s1New!.order, 1);
  assert.strictEqual(s2New!.order, 0);

  // 10. Move Scene between Chapters
  await storyEngine.moveScene(projectId1, scene1.id, chapter2.id, 0);
  const s1Moved = await storyEngine.getScene(projectId1, scene1.id);
  assert.strictEqual(s1Moved!.chapterId, chapter2.id);

  // 11. Link Character to Scene
  const charId = 'char-1';
  await storage.saveEntity<Character>('character', charId, { id: charId, projectId: projectId1 } as any);
  await storyEngine.linkCharacterToScene(projectId1, charId, scene2.id);
  const s2WithChar = await storyEngine.getScene(projectId1, scene2.id);
  assert.ok(s2WithChar!.characterIds.includes(charId));
  
  // 12. Link Location to Scene
  const locId = 'loc-1';
  await storage.saveEntity<Location>('location', locId, { id: locId, projectId: projectId1 } as any);
  await storyEngine.linkLocationToScene(projectId1, locId, scene2.id);
  const s2WithLoc = await storyEngine.getScene(projectId1, scene2.id);
  assert.strictEqual(s2WithLoc!.locationId, locId);

  // 13. Link Plot Thread to Scene
  await storyEngine.attachPlotThreadToScene(projectId1, thread.id, scene2.id);
  const threadWithScene = await storage.loadEntity<PlotThread>('plotThread', thread.id);
  assert.ok(threadWithScene!.relatedSceneIds.includes(scene2.id));

  // 14. Reject cross-project Character->Scene
  const proj2CharId = 'char-p2';
  await storage.saveEntity<Character>('character', proj2CharId, { id: proj2CharId, projectId: projectId2 } as any);
  try {
    await storyEngine.linkCharacterToScene(projectId1, proj2CharId, scene2.id);
    assert.fail('Should reject cross-project character');
  } catch (e: any) {
    assert.ok(e.message.includes('invalid project'));
  }

  // 15. Reject cross-project Location->Scene
  const proj2LocId = 'loc-p2';
  await storage.saveEntity<Location>('location', proj2LocId, { id: proj2LocId, projectId: projectId2 } as any);
  try {
    await storyEngine.linkLocationToScene(projectId1, proj2LocId, scene2.id);
    assert.fail('Should reject cross-project location');
  } catch (e: any) {
    assert.ok(e.message.includes('invalid project'));
  }

  // 16. Reject invalid PlotThread references
  try {
    await storyEngine.attachPlotThreadToScene(projectId1, 'invalid-thread', scene2.id);
    assert.fail('Should reject invalid plot thread');
  } catch (e: any) {
    assert.ok(e.message.includes('invalid project') || e.message.includes('not found'));
  }

  // 17. Get next Chapter
  const nextC = await storyEngine.getNextChapter(projectId1, chapter1.id);
  assert.strictEqual(nextC!.id, chapter2.id);

  // 18. Get previous Chapter
  const prevC = await storyEngine.getPreviousChapter(projectId1, chapter2.id);
  assert.strictEqual(prevC!.id, chapter1.id);

  // 19. Get next Scene
  // Current: Ch1 has [Sc2(order 0)], Ch2 has [Sc1(order 0)]
  const nextS = await storyEngine.getNextScene(projectId1, scene2.id);
  assert.strictEqual(nextS!.id, scene1.id); // jumps chapter

  // 20. Get previous Scene
  const prevS = await storyEngine.getPreviousScene(projectId1, scene1.id);
  assert.strictEqual(prevS!.id, scene2.id);

  // 21. Calculate deterministic Arc progress
  // Arc1 has Ch1 (status 'planned').
  let arc1Progress = await storyEngine.getArcProgress(projectId1, arc.id);
  assert.strictEqual(arc1Progress, 0); // 0 out of 1
  
  await storyEngine.updateChapter(projectId1, chapter1.id, { status: 'final' });
  arc1Progress = await storyEngine.getArcProgress(projectId1, arc.id);
  assert.strictEqual(arc1Progress, 1); // 1 out of 1
  
  // 22. Retrieve Chapter Context
  const context = await storyEngine.getChapterContext(projectId1, chapter1.id);
  assert.strictEqual(context.chapter.id, chapter1.id);
  assert.strictEqual(context.arc!.id, arc.id);
  assert.strictEqual(context.scenes.length, 1); // Scene2 is in Ch1
  assert.strictEqual(context.scenes[0].id, scene2.id);

  // 23. Update structural StoryState references
  await storyEngine.updateStructuralStoryState(projectId1, { currentChapterId: chapter2.id });
  const states = await storage.listEntities<any>('storyState', projectId1);
  assert.strictEqual(states[0].currentChapterId, chapter2.id);

  // 24. Reject invalid entity IDs
  try {
    await storyEngine.getChapter(projectId1, 'invalid-ch');
    // Wait, getChapter returns null. Let's try an operation that throws.
    await storyEngine.updateChapter(projectId1, 'invalid-ch', { title: 'x' });
    assert.fail('Should reject invalid entity ID');
  } catch (e: any) {
    assert.ok(e.message.includes('not found'));
  }
  
  // 3. Delete Story Arc
  await storyEngine.deleteStoryArc(projectId1, arc.id);
  const deletedArc = await storage.loadEntity('arc', arc.id);
  assert.strictEqual(deletedArc, null);

  // 25. Confirm deletion does not affect another project
  const arcP2 = await storyEngine.createStoryArc(projectId2, { title: 'Arc P2' });
  await storyEngine.deleteStoryArc(projectId1, arcP2.id).catch(() => {}); // should throw
  const p2ArcCheck = await storage.loadEntity('arc', arcP2.id);
  assert.ok(p2ArcCheck !== null, 'Arc from P2 should not be deleted');

  console.log("All StoryEngine tests passed successfully!");
}

runTests().catch(e => {
  console.error("Test failed:", e);
  process.exit(1);
});
