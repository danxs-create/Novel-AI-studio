import { Agent, AgentRole } from './types';

class AgentRegistry {
  private agents: Map<AgentRole, Agent> = new Map();

  register(agent: Agent) {
    this.agents.set(agent.role, agent);
  }

  getAgent(role: AgentRole): Agent | undefined {
    return this.agents.get(role);
  }
}

export const agentRegistry = new AgentRegistry();

// Seed initial abstract agent definitions
agentRegistry.register({
  id: 'agent-planner-1',
  role: 'planner',
  model: 'Qwen3.8 Max',
  description: 'Story Architect. Responsible for premise analysis, story direction, structure, arc/plot planning, and pacing.',
  capabilities: ['premise analysis', 'arc planning', 'chapter planning', 'scene planning', 'pacing', 'subplot planning', 'replanning'],
  tools: ['createArc', 'createChapterPlan', 'createScenePlan', 'analyzePacing', 'revisePlan'],
  execute: async () => ({ success: false, errors: ['Not implemented'] }),
  validateInput: () => true,
  validateOutput: () => true
});

agentRegistry.register({
  id: 'agent-story-brain-1',
  role: 'story-brain',
  model: 'Claude Opus 4.8',
  description: 'Canon Authority + Continuity Brain. Responsible for timeline consistency, relationship state, and contradiction detection.',
  capabilities: ['canon', 'continuity', 'character state', 'relationship state', 'timeline consistency', 'world rules', 'plot thread tracking', 'story state', 'context assembly', 'contradiction detection', 'canon updates'],
  tools: ['checkCanon', 'detectContradiction', 'checkTimeline', 'updateCanon', 'updateStoryState'],
  execute: async () => ({ success: false, errors: ['Not implemented'] }),
  validateInput: () => true,
  validateOutput: () => true
});

agentRegistry.register({
  id: 'agent-writer-1',
  role: 'writer',
  model: 'Aion 2.0',
  description: 'Prose Generator. Responsible for scene drafting, dialogue, narration, continuation, and targeted rewriting.',
  capabilities: ['scene drafting', 'dialogue', 'narration', 'chapter drafting', 'continuation', 'expansion', 'shortening', 'targeted rewriting'],
  tools: ['getSceneContext', 'getCharacterVoice', 'getPreviousScene'],
  execute: async () => ({ success: false, errors: ['Not implemented'] }),
  validateInput: () => true,
  validateOutput: () => true
});

agentRegistry.register({
  id: 'agent-editor-1',
  role: 'editor',
  model: 'Gemini 3.1 Pro',
  description: 'Quality + Revision Director. Responsible for logic review, character review, pacing review, and canon review.',
  capabilities: ['continuity review', 'logic review', 'character review', 'pacing review', 'dialogue review', 'prose review', 'repetition detection', 'canon review', 'scene effectiveness', 'chapter effectiveness'],
  tools: ['analyzeDraft', 'compareWithPlan', 'checkContinuity', 'checkPacing'],
  execute: async () => ({ success: false, errors: ['Not implemented'] }),
  validateInput: () => true,
  validateOutput: () => true
});

agentRegistry.register({
  id: 'agent-polisher-1',
  role: 'polisher',
  model: 'Claude Sonnet 4.6',
  description: 'Final Prose Refinement. Responsible for readability, flow, sentence quality, and style consistency.',
  capabilities: ['readability', 'flow', 'sentence quality', 'natural dialogue', 'transitions', 'repetition removal', 'style consistency'],
  tools: ['getStyleProfile', 'getVoiceProfile'],
  execute: async () => ({ success: false, errors: ['Not implemented'] }),
  validateInput: () => true,
  validateOutput: () => true
});
