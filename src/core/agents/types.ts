export type AgentRole = 'planner' | 'story-brain' | 'writer' | 'editor' | 'polisher';

export interface AgentResult<T = any> {
  success: boolean;
  data?: T;
  warnings?: string[];
  errors?: string[];
  metrics?: Record<string, any>;
  artifacts?: Record<string, any>;
}

export interface Agent {
  id: string;
  role: AgentRole;
  model: string;
  description: string;
  capabilities: string[];
  tools: string[]; // Tool IDs
  execute(input: any): Promise<AgentResult>;
  validateInput(input: any): boolean;
  validateOutput(output: any): boolean;
}
