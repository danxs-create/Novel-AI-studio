const fs = require('fs');

let code = fs.readFileSync('src/features/chapters/components/SceneList.tsx', 'utf8');

// Replace GripVertical with up/down arrows
code = code.replace(
  "import { Plus, GripVertical, FileText, Trash2, LayoutList } from 'lucide-react';",
  "import { Plus, GripVertical, FileText, Trash2, LayoutList, ArrowUp, ArrowDown } from 'lucide-react';"
);

// Add handleReorder function
const handleReorderStr = `  const handleReorder = async (index: number, direction: 'up' | 'down') => {
    if (!project) return;
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= scenes.length) return;
    
    const newScenes = [...scenes];
    const temp = newScenes[index];
    newScenes[index] = newScenes[newIndex];
    newScenes[newIndex] = temp;
    
    setScenes(newScenes);
    
    try {
      await storyEngine.reorderScenes(project.id, chapterId, newScenes.map(s => s.id));
      await loadScenes();
    } catch (e: any) {
      alert(e.message || 'Failed to reorder scenes');
      await loadScenes();
    }
  };

  const handleDelete`;
  
code = code.replace("  const handleDelete", handleReorderStr);

// Replace GripVertical button with arrows
const buttonsStr = `                <div className="flex flex-col gap-1 items-center justify-center mr-1">
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleReorder(scenes.indexOf(scene), 'up'); }}
                    disabled={scenes.indexOf(scene) === 0}
                    className="p-1 text-slate-300 hover:text-slate-500 disabled:opacity-30 transition-colors"
                  >
                    <ArrowUp className="w-3 h-3" />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleReorder(scenes.indexOf(scene), 'down'); }}
                    disabled={scenes.indexOf(scene) === scenes.length - 1}
                    className="p-1 text-slate-300 hover:text-slate-500 disabled:opacity-30 transition-colors"
                  >
                    <ArrowDown className="w-3 h-3" />
                  </button>
                </div>`;
                
code = code.replace(
  `<button className="text-slate-300 hover:text-slate-500 cursor-grab mt-0.5">
                  <GripVertical className="w-4 h-4" />
                </button>`,
  buttonsStr
);

fs.writeFileSync('src/features/chapters/components/SceneList.tsx', code);
