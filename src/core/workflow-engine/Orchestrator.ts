import { WorkflowRun } from './types';

export class Orchestrator {
  /**
   * Orchestrator foundation.
   * Controls multi-agent workflow execution. Agents must NOT directly call each other.
   * Example Flow: 
   * Planner -> Story Brain -> Writer -> Editor -> (Revision Loop) -> Polisher -> Story Brain (Update)
   */
  async startWorkflow(projectId: string, type: WorkflowRun['workflowType']): Promise<WorkflowRun> {
    throw new Error('Not implemented: Orchestrator foundation only.');
  }

  async pauseWorkflow(runId: string): Promise<void> {
    throw new Error('Not implemented');
  }

  async resumeWorkflow(runId: string): Promise<void> {
    throw new Error('Not implemented');
  }
  
  async cancelWorkflow(runId: string): Promise<void> {
    throw new Error('Not implemented');
  }
}

export const orchestrator = new Orchestrator();
