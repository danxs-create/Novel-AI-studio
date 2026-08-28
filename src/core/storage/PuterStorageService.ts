import { StorageService } from './index';
import { Project, Story, StoryState, Timeline, CanonFact, StoryStructure } from '../../types';

/**
 * Puter Storage Service
 * 
 * This is the project-scoped remote storage adapter.
 * It uses Puter.js for cloud persistence, storing files under the user's Puter account.
 * 
 * Folder Structure:
 * ~/AppData/<app-id>/projects/
 * ├── <project-id>/
 * │   ├── project.json
 * │   ├── chapters/
 * │   └── ...
 */
export class PuterStorageService implements StorageService {
  async saveProject(project: Project): Promise<void> {
    throw new Error('Puter cloud storage integration not fully implemented.');
  }

  async loadProject(id: string): Promise<Project | null> {
    throw new Error('Puter cloud storage integration not fully implemented.');
  }

  async deleteProject(id: string): Promise<void> {
    // Project deletion is intended to be PERMANENT.
    // The project and its project-owned Puter storage data will be deleted here.
    throw new Error('Puter cloud storage integration not fully implemented.');
  }

  async listProjects(): Promise<Project[]> {
    throw new Error('Puter cloud storage integration not fully implemented.');
  }

  
  async saveEntity<T>(type: string, id: string, entity: T): Promise<void> {
    throw new Error('Puter cloud storage integration not fully implemented.');
  }
  async loadEntity<T>(type: string, id: string): Promise<T | null> {
    throw new Error('Puter cloud storage integration not fully implemented.');
  }
  async listEntities<T>(type: string, projectId: string): Promise<T[]> {
    throw new Error('Puter cloud storage integration not fully implemented.');
  }
  async deleteEntity(type: string, id: string): Promise<void> {
    throw new Error('Puter cloud storage integration not fully implemented.');
  }
  async saveStory(story: Story): Promise<void> {
    throw new Error('Puter cloud storage integration not fully implemented.');
  }

  async saveStoryState(state: StoryState): Promise<void> {
    throw new Error('Puter cloud storage integration not fully implemented.');
  }

  async saveTimeline(timeline: Timeline): Promise<void> {
    throw new Error('Puter cloud storage integration not fully implemented.');
  }

  async saveStoryStructure(structure: StoryStructure): Promise<void> {
    throw new Error('Puter cloud storage integration not fully implemented.');
  }

  async saveCanonFact(fact: CanonFact): Promise<void> {
    throw new Error('Puter cloud storage integration not fully implemented.');
  }
}
