import { Project, Story, StoryState, Timeline, CanonFact, StoryStructure } from '../../types';
import { safeParseProject, ValidationResult } from './validation';

export interface StorageService {
  saveProject(project: Project): Promise<void>;
  loadProject(id: string): Promise<Project | null>;
  deleteProject(id: string): Promise<void>;
  listProjects(): Promise<Project[]>;
  // Generic Entity Methods for Story Engine (Phase 4B)
  saveEntity<T>(type: string, id: string, entity: T): Promise<void>;
  loadEntity<T>(type: string, id: string): Promise<T | null>;
  listEntities<T>(type: string, projectId: string): Promise<T[]>;
  deleteEntity(type: string, id: string): Promise<void>;

  
  // Entity saving methods
  saveStory(story: Story): Promise<void>;
  saveStoryState(state: StoryState): Promise<void>;
  saveTimeline(timeline: Timeline): Promise<void>;
  saveStoryStructure(structure: StoryStructure): Promise<void>;
  saveCanonFact(fact: CanonFact): Promise<void>;
}

class LocalStorageService implements StorageService {
  private readonly PROJECTS_KEY = 'novel_ai_studio_projects';

  private getEntityKey(type: string, id: string): string {
    return `novel_ai_studio_${type}_${id}`;
  }

  async saveProject(project: Project): Promise<void> {
    const projects = await this.listProjects();
    const existingIndex = projects.findIndex((p) => p.id === project.id);
    
    if (existingIndex >= 0) {
      projects[existingIndex] = project;
    } else {
      projects.push(project);
    }
    
    localStorage.setItem(this.PROJECTS_KEY, JSON.stringify(projects));
  }

  async loadProject(id: string): Promise<Project | null> {
    const projects = await this.listProjects();
    return projects.find((p) => p.id === id) || null;
  }

  async deleteProject(id: string): Promise<void> {
    let projects = await this.listProjects();
    projects = projects.filter((p) => p.id !== id);
    localStorage.setItem(this.PROJECTS_KEY, JSON.stringify(projects));
    
    // Clean up explicit project-owned entities
    localStorage.removeItem(this.getEntityKey('story', id));
    localStorage.removeItem(this.getEntityKey('storyState', id));
    localStorage.removeItem(this.getEntityKey('timeline', id));
    
    // To be perfectly thorough for Phase 4A.2 without scanning the whole storage,
    // we iterate and remove any keys that end with _<id> for known types, or contain the id.
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.includes(id)) {
        keysToRemove.push(key);
      }
    }
    
    for (const key of keysToRemove) {
      localStorage.removeItem(key);
    }
  }

  
  async saveEntity<T>(type: string, id: string, entity: T): Promise<void> {
    localStorage.setItem(this.getEntityKey(type, id), JSON.stringify(entity));
  }
  async loadEntity<T>(type: string, id: string): Promise<T | null> {
    const data = localStorage.getItem(this.getEntityKey(type, id));
    if (!data) return null;
    try {
      return JSON.parse(data) as T;
    } catch {
      return null;
    }
  }
  async listEntities<T>(type: string, projectId: string): Promise<T[]> {
    const prefix = `novel_ai_studio_${type}_`;
    const results: T[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(prefix)) {
        const data = localStorage.getItem(key);
        if (data) {
          try {
            const entity = JSON.parse(data);
            if (entity && entity.projectId === projectId) {
              results.push(entity as T);
            }
          } catch (e) {
            // ignore parse errors
          }
        }
      }
    }
    return results;
  }
  async deleteEntity(type: string, id: string): Promise<void> {
    localStorage.removeItem(this.getEntityKey(type, id));
  }
  async listProjects(): Promise<Project[]> {
    const data = localStorage.getItem(this.PROJECTS_KEY);
    if (!data) return [];

    try {
      const parsedData = JSON.parse(data);
      if (!Array.isArray(parsedData)) return [];

      const validProjects: Project[] = [];
      for (const item of parsedData) {
        const validationResult = safeParseProject(item);
        if (validationResult.success === true) {
          validProjects.push(validationResult.data);
        } else if (validationResult.success === false) {
          console.error('Invalid project found in storage:', validationResult.errors, item);
        }
      }
      return validProjects;
    } catch (e) {
      console.error('Failed to parse projects from local storage', e);
      return [];
    }
  }

  async saveStory(story: Story): Promise<void> {
    localStorage.setItem(this.getEntityKey('story', story.projectId), JSON.stringify(story));
  }

  async saveStoryState(state: StoryState): Promise<void> {
    localStorage.setItem(this.getEntityKey('storyState', state.projectId), JSON.stringify(state));
  }

  async saveTimeline(timeline: Timeline): Promise<void> {
    localStorage.setItem(this.getEntityKey('timeline', timeline.projectId), JSON.stringify(timeline));
  }

  async saveStoryStructure(structure: StoryStructure): Promise<void> {
    // Story structures might be global or project-specific, we'll index by its id
    localStorage.setItem(this.getEntityKey('storyStructure', structure.id), JSON.stringify(structure));
  }

  async saveCanonFact(fact: CanonFact): Promise<void> {
    localStorage.setItem(this.getEntityKey('canonFact', fact.id), JSON.stringify(fact));
  }
}

export const storage: StorageService = new LocalStorageService();
