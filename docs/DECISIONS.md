# Decisions

## Architecture
- **Client-Side Only:** Avoids backend complexity, enhances privacy, ensures offline-first capabilities where possible.
- **Puter.js for AI & Storage:** Chosen for future AI capabilities and as the primary cloud warehouse. It abstracts server-side LLM dependencies and cloud storage, eliminating the need for a custom backend database or third-party OAuth setups (e.g. Google Drive). A project's data belongs directly in the user's Puter account. Project deletion means permanent deletion from Puter Storage.
- **Feature-based structure:** Enhances modularity over type-based structure (e.g. grouped by feature rather than grouping all components together, all hooks together).
- **Multi-Agent Architecture:** Strict 5-agent pipeline (Planner, Story Brain, Writer, Editor, Polisher) orchestrated through a central `Orchestrator` rather than self-guided agent-to-agent communication to ensure predictable, high-quality novel outcomes.
- **Static vs Dynamic Domain Entities:** Split static definitions (`Character`, `Scene`) from progressive states (`CharacterState`, `SceneState`). This decision enables accurate timeline/story-state tracking, allowing the AI to understand "what the character knows *now*" versus "who the character *is*".
