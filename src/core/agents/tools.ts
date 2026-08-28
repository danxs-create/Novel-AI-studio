export interface Tool<TInput = any, TOutput = any> {
  id: string;
  name: string;
  description: string;
  inputSchema: Record<string, any>; // JSON Schema representation
  execute(input: TInput): Promise<TOutput>;
}

export class ToolRegistry {
  private tools: Map<string, Tool> = new Map();

  register(tool: Tool) {
    this.tools.set(tool.id, tool);
  }

  getTool(id: string): Tool | undefined {
    return this.tools.get(id);
  }

  getAllTools(): Tool[] {
    return Array.from(this.tools.values());
  }
}

export const toolRegistry = new ToolRegistry();
