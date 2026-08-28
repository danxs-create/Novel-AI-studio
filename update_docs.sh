#!/bin/bash

# Update ROADMAP.md
sed -i 's/- \[ \] \*\*Phase 4B: Story Engine & Canon Engine Foundations\*\*/- \[x\] \*\*Phase 4B: Story Engine \& Canon Engine Foundations\*\*/' docs/ROADMAP.md

# Update FEATURES.md
sed -i 's/Uses hardcoded placeholder Chapter 1/Fully integrated with Story Engine. Includes Chapter list, workspace, scene list, creation, deletion, and reordering./g' docs/FEATURES.md

# Update CHANGELOG.md (appending)
echo -e "\n### Phase 4B.1.1 - Story Engine UI Integration\n- **Added:** ChaptersList view to manage project chapters.\n- **Added:** CreateChapterModal and CreateSceneModal.\n- **Changed:** Workspace.tsx renamed conceptually to ChapterWorkspace to handle specific chapter details.\n- **Added:** SceneList view integrated into the chapter workspace.\n- **Added:** Reordering functionality for chapters and scenes using up/down arrows.\n- **Note:** Story Engine is now fully integrated into the UI. AI generation and Canon Engine are still not implemented." >> docs/CHANGELOG.md
