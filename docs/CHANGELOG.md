# Changelog

## [Phase 4B.1] - Story Engine Implementation
- Implemented `StoryEngine` to manage story structure, arcs, plot threads, chapters, and scenes deterministically.
- Added deterministic progress calculation, ordering, relationship linking, context assembly, and robust project-level isolation.
- Expanded `StorageService` with generic CRUD methods to support story components directly.
- Achieved 100% test coverage for deterministic operations in `StoryEngine.test.ts`.

## [0.4.2] - Phase 4A.2: Product Requirement Correction (Language & Delete)
- Implemented configurable separate UI Language, Canonical Story Language, and Translation Languages in `NewProject.tsx`.
- Made Indonesian natively selectable and fully supported across UI and Story levels.
- Safely handled legacy project schema migration at the parsing boundary for single-string `language` settings without losing data.
- Implemented actual permanent Project Deletion in `Library.tsx` with a distinct destructive confirmation UI.
- Upgraded `deleteProject` in `LocalStorageService` to systematically delete the associated explicit entities (story, storyState, timeline) while preserving other unrelated projects.

## [0.4.1] - Phase 4A.1: Domain Integrity Fix
- Introduced runtime validation via Zod for domain entities read from `StorageService`.
- Replaced blind JSON parsing with strict schema validation boundary parsing to catch data anomalies.
- Updated `NewProject.tsx` to initialize minimum coherent AI-ready story state (`Story`, `StoryStructure`, `StoryState`, `Timeline`) on project creation.
- Modified `StorageService` interface and implementations to support saving these explicit domain entities.

## [0.4.0] - Phase 4A: Final Story Domain Model
- Replaced the simple `language` string with `ProjectLanguageSettings` to support translation/multilingual contexts.
- Implemented strongly typed models for `Project`, `Story`, `StoryStructure`, `StoryArc`, `PlotThread`, `Character`, `CharacterVoice`, `CharacterState`, `Relationship`, `World`, `Location`, `Faction`, `WorldRule`, `Timeline`, `TimelineEvent`, `Chapter`, `Scene`, `SceneState`, `CanonFact`, `StoryState`, `KnowledgeReference`, `MasterBibleImport`, `StyleProfile`, `WritingPreferences`, `Translation`, and `LocalizedContent`.
- Updated `NewProject.tsx` and storage implementations to be compatible with `ProjectLanguageSettings`.
- Created fixture data `src/core/storage/fixtures.ts` to mock and demonstrate a cohesive AI-first novel project with separated static definition vs dynamic state.
- Updated `DATA_MODEL.md` and `CURRENT_STATE.md` to reflect the comprehensive AI-first domain schema.

## [0.3.1] - Phase 3 Revision: Puter Storage
- Replaced Google Drive storage abstraction with Puter.js Cloud Storage to unify the AI and storage platform.
- Removed `GoogleDriveStorageService` and related environment variables.
- Implemented `PuterStorageService` and updated `Settings` UI to reflect Puter connection state.
- Updated documentation (ARCHITECTURE.md, DATA_MODEL.md, DECISIONS.md, CURRENT_STATE.md) to reflect the removal of Google Drive.

## [0.3.0] - Phase 3: AI Agent Foundation
- Defined generic `Agent`, `AgentResult`, and `Tool` interfaces.
- Created `AgentRegistry` with the strict 5-agent mapping (Planner, Story Brain, Writer, Editor, Polisher) and model assignments.
- Created `ToolRegistry` to supply domain capabilities to agents.
- Established `Orchestrator` foundation and `WorkflowRun` state model for managing generation pipelines.
- Implemented `PuterAdapter` integration boundary to isolate LLM calls from the UI.
- Implemented `GoogleDriveAdapter` and `GoogleDriveStorageService` as the remote persistence layer behind the Storage abstraction.
- Added Settings UI for simulating Google Drive connection state.
- Updated documentation outlining Google Cloud OAuth setup and the Standard Story Pipeline.

## [0.2.1] - Phase 2 Revision: Project-Centered Navigation
- Redesigned routing architecture into Application Level and Project Level.
- Replaced global navigation with two-tier navigation (`AppLayout` and `ProjectLayout`).
- Converted dashboard into Home and Library views.
- Introduced Active Project Context.
- Added New Novel creation flow with explicit language and genre selection.
- Created `GenreRegistry` to abstract genre definitions and support multiple genres.

## [0.2.0] - Phase 2: Core UI & State
- Added React Router for navigation shell.
- Implemented responsive mobile-first Application Layout (sidebar on desktop, bottom navigation on mobile).
- Created functional Dashboard with basic project overview.
- Created generic Storage abstraction (`core/storage`) backed by LocalStorage.
- Defined initial `Project` entity in `types`.
- Built initial Authoring Workspace shell for writing environments.
- Created reusable Placeholder component for pending features.

## [0.1.0] - Foundation
- Initialized Novel AI Studio foundation.
- Created project documentation (ARCHITECTURE, PROJECT, ROADMAP, FEATURES, AI_AGENTS, DATA_MODEL, DECISIONS, CURRENT_STATE, CHANGELOG).
- Scaffolded domain-driven directory structure in `src/`.
- Updated `metadata.json` with project info.
- Set up basic placeholder UI in `App.tsx`.

### Phase 4B.1.1 - Story Engine UI Integration
- **Added:** ChaptersList view to manage project chapters.
- **Added:** CreateChapterModal and CreateSceneModal.
- **Changed:** Workspace.tsx renamed conceptually to ChapterWorkspace to handle specific chapter details.
- **Added:** SceneList view integrated into the chapter workspace.
- **Added:** Reordering functionality for chapters and scenes using up/down arrows.
- **Note:** Story Engine is now fully integrated into the UI. AI generation and Canon Engine are still not implemented.
