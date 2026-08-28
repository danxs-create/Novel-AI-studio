# Architecture

## Directory Structure
- `src/app/`: App shell, routing, global providers.
- `src/components/`: Reusable UI components (buttons, dialogs, inputs).
- `src/features/`: Domain-specific modules (dashboard, story, characters).
- `src/core/`: Core business logic engines (story-engine, storage).
- `src/integrations/`: External integrations (e.g., Puter.js).
- `src/lib/`: Utility functions.
- `src/types/`: Shared TypeScript types.

## Principles
- **Separation of Concerns:** Business logic resides in `core` or `features`, not UI components.
- **Mobile-First:** All UI must be designed for smaller screens first, then adapted for desktop.
- **No Backend:** Fully client-side application.

## Navigation Architecture
The application uses a two-level explicit context navigation:
1. **Application Level:** Global views including Home, Library, and New Novel flows.
2. **Project Level:** Accessed only after explicitly opening a novel. Features a project-specific menu for Story, Characters, World, Chapters, and AI tooling.

## Extensible Systems
- **Genre Registry:** Genres are not hardcoded enums on the Project. They are driven by an extensible `GenreRegistry` in `core/genres` to allow future modification without breaking models.

## AI, Orchestration & Storage
The application relies on 5 specialized AI Agents (`Planner`, `Story Brain`, `Writer`, `Editor`, `Polisher`) defined in the Agent Registry (`core/agents/registry.ts`).
- An `Orchestrator` controls execution flow. Agents NEVER communicate directly.
- A `ToolRegistry` provides domain capabilities.
- AI execution is abstracted behind a `PuterAdapter`, isolating UI and business logic from raw model invocations.

## Domain Model Architecture (Phase 4A)
- **Project Isolation**: All domain entities strictly belong to a specific `projectId`. There are zero global narrative objects.
- **Static Definition vs Dynamic State**: Core entities like `Character` and `Scene` have purely static properties defining what they *are*. Transient/narrative progression properties live in `CharacterState` and `SceneState` to capture what is currently true in the story.
- **Multilingual Support**: Rather than a single language field, projects use `ProjectLanguageSettings` to differentiate between the `uiLanguage`, the canonical `storyLanguage` (the absolute source of truth), and any `translationLanguages`.
- **First-Class AI Readiness**: The model natively accounts for `StoryStructure`, `CanonFact` assertions, and `MasterBibleImport` mapping to allow AI tools to read structured context rather than giant raw text blobs.

## Storage
- Remote persistence is delegated to a Puter.js abstraction (`PuterStorageService`). Puter handles both AI calls and Cloud Storage, simplifying the architectural requirements.
- Local Storage provides a fallback/cache.
- Both satisfy the identical `StorageService` interface to keep the application storage-agnostic and completely backend-less.
