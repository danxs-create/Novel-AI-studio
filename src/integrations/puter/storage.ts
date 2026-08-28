/**
 * Puter.js Cloud Storage Integration Abstraction
 * 
 * Future implementation will use Puter.js filesystem APIs.
 * The application will structure projects as:
 * ~/AppData/<app-id>/projects/<project-id>/
 */

export interface PuterStorageStatus {
  status: 'unavailable' | 'requires_login' | 'connected' | 'error';
}

export interface PuterStorageAdapter {
  getPuterStorageStatus(): Promise<PuterStorageStatus>;
  initialize(): Promise<void>;
  
  // Folder Operations
  createFolder(path: string): Promise<any>;
  
  // File Operations
  readFile(path: string): Promise<any>;
  writeFile(path: string, content: string | Blob): Promise<any>;
  uploadFile(path: string, file: File): Promise<any>;
  updateFile(path: string, content: string | Blob): Promise<any>;
  moveFile(oldPath: string, newPath: string): Promise<any>;
  copyFile(oldPath: string, newPath: string): Promise<any>;
  listFiles(path: string): Promise<any[]>;
  deleteItem(path: string): Promise<void>;
}
