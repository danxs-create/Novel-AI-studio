# AI Agents

The application uses an orchestrated pipeline of 5 specialized AI agents via a future Puter.js integration. They operate under a strict division of responsibilities managed by the `Orchestrator`. Agents NEVER call each other directly.

## 1. Planner (Model: Qwen3.8 Max)
**Role:** Story Architect
Responsible for premise analysis, story direction, structure, arc planning, plot threads, chapter/scene planning, pacing, and replanning.
*Must NOT write final prose, directly modify canon, or polish prose.*

## 2. Story Brain (Model: Claude Opus 4.8)
**Role:** Canon Authority + Continuity Brain
Responsible for canon, continuity, character/relationship state, timeline consistency, world rules, and contradiction detection. Acts as the authority for "What is currently true?".
*Must NOT act as a final prose writer or silently accept generated text as canon.*

## 3. Writer (Model: Aion 2.0)
**Role:** Prose Generator
Responsible for scene drafting, dialogue, narration, chapter drafting, continuation, and targeted rewriting based on provided context.
*Must NOT directly modify canon, redefine structure, or silently change facts.*

## 4. Editor (Model: Gemini 3.1 Pro)
**Role:** Quality + Revision Director
Responsible for continuity review, logic review, character review, pacing review, and identifying repetitions/flaws. Outputs structured revision instructions.
*Must NOT become the final writer or directly modify canon.*

## 5. Polisher (Model: Claude Sonnet 4.6)
**Role:** Final Prose Refinement
Responsible for readability, flow, sentence quality, natural dialogue, and transitions.
*Must preserve events, outcomes, characters, canon, and POV. Must NOT introduce major story events.*

## Standard Story Pipeline
`USER IDEA → PLANNER → STORY BRAIN → WRITER → EDITOR → (Revision required? → WRITER → EDITOR) → PASS → POLISHER → FINAL CHAPTER → STORY BRAIN (UPDATE STATE)`
