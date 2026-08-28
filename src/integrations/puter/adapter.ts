/**
 * Puter.js Integration Abstraction
 * 
 * Future implementation will define:
 * - client adapter
 * - model invocation mapping
 * - streaming support
 * - tool/function calling abstraction
 * 
 * Target Flow: UI -> Agent -> Orchestrator -> Puter Adapter -> Model
 * Note: Puter.js must NOT be directly exposed to UI components.
 */
export interface PuterAdapter {
  invokeModel(modelId: string, prompt: string, options?: any): Promise<any>;
  invokeModelStream(modelId: string, prompt: string, options?: any): AsyncGenerator<any, void, unknown>;
  registerTools(tools: any[]): void;
}
