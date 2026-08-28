# Data Model

This document outlines the core data structures used in the application as established in **Phase 4A**. 
The domain model is designed to support an AI-first novel creation workflow, where manual writing is supported but AI-assisted planning, drafting, and editing are first-class concepts.

## Core Philosophy

- **Project Isolation**: Every domain entity is explicitly scoped to a `projectId`. There are no global story entities.
- **Permanent Projects**: Projects are only deleted via an explicit user action. 
- **Separation of Definition vs State**: Entities like `Character` and `Scene` have static definitions, while `CharacterState` and `SceneState` capture the current truth within the narrative progression.
- **Multilingual Support**: The `ProjectLanguageSettings` explicitly handles `uiLanguage`, `storyLanguage` (the canonical truth), and `translationLanguages`, rather than a single language flag.
- **First-Class AI Readiness**: The model natively supports imported Bibles (`MasterBibleImport`), `CanonFact` assertions, and modular `StoryArc`/`PlotThread` tracking for AI agent consumption.

## Entities

### 1. Project & Configuration
- **`Project`**: The root container for a novel. Has a stable ID, title, description, and status.
- **`ProjectLanguageSettings`**: Controls the canonical source language and translation targets.
- **`StyleProfile` / `WritingPreferences`**: AI configuration models (e.g. narrative voice, pacing, target length, dialogue preference).

### 2. Story & Structure
- **`Story`**: Core metadata (premise, themes, target audience, point of view).
- **`StoryStructure`**: Flexible framework defining narrative structure (e.g., three-act, hero-journey).
- **`StoryArc` / `PlotThread`**: Track thematic threads and character arcs across chapters and scenes, supporting statuses like `introduced`, `escalating`, `resolved`.

### 3. Characters & World
- **`Character`**: Core static identity (name, personality, fears, goals).
- **`CharacterVoice`**: Configurable AI instructions for dialogue generation.
- **`CharacterState`**: The immediate reality of a character at a specific point in time (emotional state, known information).
- **`Relationship`**: First-class tracking between characters (friend, enemy, mentor).
- **`World` / `Location` / `Faction`**: Hierarchical representation of the setting.
- **`WorldRule`**: Specific constraints intended to become Canon/Continuity constraints.

### 4. Continuity & Canon
- **`Timeline` / `TimelineEvent`**: Sequential mapping of events. Supports flexible chronology (real dates or relative).
- **`CanonFact`**: Atomic assertions about the world (e.g., "lost left eye"). Essential for the `Story Brain` and `Editor` agents to verify consistency.
- **`StoryState`**: The current macroscopic position of the narrative (current chapter, active threads, unresolved consequences).

### 5. Structure Output (Chapters & Scenes)
- **`Chapter`**: A story output/management unit. Can exist as a plan long before prose is written.
- **`Scene`**: The major planning/writing unit within a chapter. Features a `SceneState` to track changes caused by the scene.

### 6. External Knowledge & Imports
- **`KnowledgeReference`**: A pointer to external files (PDFs, TXT) mapped via Puter.js.
- **`MasterBibleImport`**: First-class support for taking an existing story (bible, notes) and mapping it to the application's domain model via AI analysis.

### 7. Localization
- **`Translation` / `LocalizedContent`**: The canonical story is the source of truth, while translations are derived entities. Translations never automatically overwrite canon.

## Storage Independence & Validation

The domain models are purely JSON-serializable types and contain no browser-specific objects, DOM elements, or SDK internals. They are fully compatible with both `LocalStorageService` and `PuterStorageService`.

### Runtime Validation & Backward Compatibility (Phase 4A.1 & 4A.2)
All domain entities are strictly validated at the storage boundary using `zod` schemas. When data is read from local storage or cloud persistence, it is parsed via safe-parsing functions (e.g. `safeParseProject`) that return a discriminated success/failure union.
- **Valid Data**: Successfully parsed and cast to strongly-typed TypeScript interfaces.
- **Invalid Data**: Safely discarded or handled gracefully, generating console errors but preventing application crashes or silent corruption. UI components only ever consume trusted, validated data.
- **Legacy Migration**: If a project was created before the Phase 4A multi-language architecture with a legacy string `language` field, the storage boundary automatically detects and migrates it into a full `ProjectLanguageSettings` configuration without destroying data.

### Initial Project State & Multi-Language Configuration (Phase 4A.2)
When creating a new project, a coherent baseline is established to ensure AI readiness. A newly created project automatically initializes:
- Base `Project` and `ProjectLanguageSettings` (fully configurable from the UI including Indonesian language, Canonical Story Language, UI Language, and multi-select Translation Languages).
- An empty `Story` definition and `StoryStructure`
- A blank `StoryState` referencing no active arcs or plot threads
- An empty `Timeline`
This ensures the Planner agent has immediate, structured containers to populate without needing to bootstrap the core architecture from scratch.

### Permanent Project Deletion (Phase 4A.2)
The UI fully supports permanent project deletion from the Library view. This operation connects directly to the `StorageService` contract. `LocalStorageService` cascades this delete to safely wipe out all explicitly project-owned entities (`story`, `storyState`, `timeline`, etc.), while preserving other unrelated projects.