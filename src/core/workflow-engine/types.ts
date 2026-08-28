export type WorkflowStage = 'PENDING' | 'RUNNING' | 'PAUSED' | 'COMPLETED' | 'FAILED' | 'CANCELLED';

export interface WorkflowRun {
  runId: string;
  projectId: string;
  workflowType: 'STANDARD_STORY_PIPELINE' | 'REVISION' | 'BRAINSTORMING';
  currentStage: WorkflowStage;
  status: string; // e.g., "Writer agent is drafting scene 3"
  startedAt: number;
  updatedAt: number;
  retryCount: number;
  checkpoint?: any; // Contains state to pause/resume
}

export interface OrchestratorContext {
  workflowId: string;
  projectId: string;
  stage: WorkflowStage;
}
