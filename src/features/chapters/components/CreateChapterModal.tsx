import React, { useState } from 'react';
import { useProject } from '../../../app/ProjectLayout';
import { storyEngine } from '../../../core/story-engine';
import { X } from 'lucide-react';

interface CreateChapterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated: () => void;
}

export function CreateChapterModal({ isOpen, onClose, onCreated }: CreateChapterModalProps) {
  const { project } = useProject();
  const [title, setTitle] = useState('');
  const [purpose, setPurpose] = useState('');
  const [summary, setSummary] = useState('');
  const [status, setStatus] = useState<'planned' | 'drafting' | 'review' | 'revision' | 'polished' | 'final'>('planned');
  const [targetWordCount, setTargetWordCount] = useState<number | ''>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!project) return;
    
    setIsSubmitting(true);
    setError(null);
    
    try {
      await storyEngine.createChapter(project.id, {
        title: title || 'Untitled Chapter',
        purpose,
        summary,
        status,
        targetWordCount: targetWordCount ? Number(targetWordCount) : undefined
      });
      
      onCreated();
      setTitle('');
      setPurpose('');
      setSummary('');
      setStatus('planned');
      setTargetWordCount('');
      onClose();
    } catch (e: any) {
      setError(e.message || 'Failed to create chapter');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between p-4 border-b border-slate-100">
          <h2 className="text-lg font-semibold text-slate-900">Create Chapter</h2>
          <button 
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-md hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
          {error && (
            <div className="p-3 bg-red-50 text-red-600 rounded-lg text-sm">
              {error}
            </div>
          )}
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Chapter Title</label>
            <input 
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
              placeholder="e.g. The Call to Adventure"
              autoFocus
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Purpose / Role in Story</label>
            <textarea 
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all resize-none h-20"
              placeholder="What must this chapter accomplish?"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Summary (AI Instructions)</label>
            <textarea 
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all resize-none h-28"
              placeholder="Briefly summarize what happens in this chapter..."
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
              >
                <option value="planned">Planned</option>
                <option value="drafting">Drafting</option>
                <option value="review">Review</option>
                <option value="revision">Revision</option>
                <option value="polished">Polished</option>
                <option value="final">Final</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Target Word Count</label>
              <input 
                type="number" 
                value={targetWordCount}
                onChange={(e) => setTargetWordCount(e.target.value ? Number(e.target.value) : '')}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                placeholder="e.g. 2500"
                min="0"
              />
            </div>
          </div>
        </form>
        
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-3 rounded-b-xl shrink-0">
          <button 
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-slate-600 font-medium hover:bg-slate-200 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="px-4 py-2 bg-indigo-600 text-white font-medium hover:bg-indigo-700 rounded-lg transition-colors disabled:opacity-50"
          >
            {isSubmitting ? 'Creating...' : 'Create Chapter'}
          </button>
        </div>
      </div>
    </div>
  );
}
