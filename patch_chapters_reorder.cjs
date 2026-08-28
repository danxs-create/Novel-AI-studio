const fs = require('fs');

let code = fs.readFileSync('src/features/chapters/ChaptersList.tsx', 'utf8');

// Replace GripVertical with up/down arrows
code = code.replace(
  "import { Plus, GripVertical, FileText, Sparkles, Trash2 } from 'lucide-react';",
  "import { Plus, GripVertical, FileText, Sparkles, Trash2, ArrowUp, ArrowDown } from 'lucide-react';"
);

// Add handleReorder function
const handleReorderStr = `  const handleReorder = async (index: number, direction: 'up' | 'down') => {
    if (!project) return;
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= chapters.length) return;
    
    const newChapters = [...chapters];
    const temp = newChapters[index];
    newChapters[index] = newChapters[newIndex];
    newChapters[newIndex] = temp;
    
    // Optimistic update
    setChapters(newChapters);
    
    try {
      await storyEngine.reorderChapters(project.id, newChapters.map(c => c.id));
      await loadChapters();
    } catch (e: any) {
      alert(e.message || 'Failed to reorder chapters');
      await loadChapters();
    }
  };

  const handleDelete`;
  
code = code.replace("  const handleDelete", handleReorderStr);

// Replace GripVertical button with arrows
const buttonsStr = `                <div className="flex flex-col gap-1 items-center justify-center mr-2">
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleReorder(chapters.indexOf(chapter), 'up'); }}
                    disabled={chapters.indexOf(chapter) === 0}
                    className="p-1 text-slate-300 hover:text-slate-500 disabled:opacity-30 transition-colors"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleReorder(chapters.indexOf(chapter), 'down'); }}
                    disabled={chapters.indexOf(chapter) === chapters.length - 1}
                    className="p-1 text-slate-300 hover:text-slate-500 disabled:opacity-30 transition-colors"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                </div>`;
                
code = code.replace(
  `<button className="text-slate-300 hover:text-slate-500 cursor-grab">
                  <GripVertical className="w-5 h-5" />
                </button>`,
  buttonsStr
);

fs.writeFileSync('src/features/chapters/ChaptersList.tsx', code);
