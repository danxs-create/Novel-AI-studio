import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { storage } from '../../core/storage';
import { Project, Story, StoryState, Timeline, StoryStructure, ProjectLanguageSettings } from '../../types';
import { genreRegistry } from '../../core/genres/GenreRegistry';
import { ArrowLeft, Check } from 'lucide-react';

const SUPPORTED_UI_LANGUAGES = [
  { id: 'en', name: 'English' },
  { id: 'id', name: 'Indonesian' },
];

const SUPPORTED_STORY_LANGUAGES = [
  { id: 'en', name: 'English' },
  { id: 'id', name: 'Indonesian' },
  { id: 'ja', name: 'Japanese' },
  { id: 'es', name: 'Spanish' },
  { id: 'fr', name: 'French' },
  { id: 'de', name: 'German' },
];

export function NewProject() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [uiLanguage, setUiLanguage] = useState('en');
  const [storyLanguage, setStoryLanguage] = useState('en');
  const [translationLanguages, setTranslationLanguages] = useState<string[]>([]);
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const availableGenres = genreRegistry.getAllGenres();

  const handleToggleGenre = (genreId: string) => {
    setSelectedGenres(prev => 
      prev.includes(genreId) 
        ? prev.filter(id => id !== genreId)
        : [...prev, genreId]
    );
  };

  const handleToggleTranslationLanguage = (langId: string) => {
    setTranslationLanguages(prev => 
      prev.includes(langId)
        ? prev.filter(id => id !== langId)
        : [...prev, langId]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsSubmitting(true);
    
    const projectId = crypto.randomUUID();
    const now = Date.now();

    // Ensure we don't accidentally have the story language in the translation languages
    const filteredTranslations = translationLanguages.filter(l => l !== storyLanguage);

    const newProject: Project = {
      id: projectId,
      title: title.trim(),
      description: description.trim(),
      genres: selectedGenres,
      languageSettings: {
        uiLanguage,
        storyLanguage,
        translationLanguages: filteredTranslations,
        displayMode: 'original'
      },
      status: 'planning',
      createdAt: now,
      updatedAt: now,
    };

    const newStoryStructure: StoryStructure = {
      id: crypto.randomUUID(),
      name: 'Custom Structure',
      type: 'custom',
      description: 'Default structure',
      custom: true
    };

    const newStory: Story = {
      id: crypto.randomUUID(),
      projectId: projectId,
      storyStructure: newStoryStructure
    };

    const newStoryState: StoryState = {
      id: crypto.randomUUID(),
      projectId: projectId,
      activeArcIds: [],
      activePlotThreadIds: [],
      characterStateIds: [],
      recentEventIds: [],
      lastUpdatedAt: now
    };

    const newTimeline: Timeline = {
      id: crypto.randomUUID(),
      projectId: projectId,
      name: 'Main Timeline',
      eventIds: []
    };

    try {
      await storage.saveProject(newProject);
      await storage.saveStory(newStory);
      await storage.saveStoryState(newStoryState);
      await storage.saveTimeline(newTimeline);
      await storage.saveStoryStructure(newStoryStructure);
      
      // Navigate once everything is set up
      navigate(`/project/${projectId}/chapters`);
    } catch (error) {
      console.error('Failed to create project', error);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto pb-10">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 md:p-8 border-b border-slate-100">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Create New Novel</h2>
          <p className="text-slate-500 mt-1">Set up your project details. You can change these later.</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-8">
          <div className="space-y-4">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-slate-700 mb-1">
                Project Title <span className="text-red-500">*</span>
              </label>
              <input
                id="title"
                type="text"
                required
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all"
                placeholder="e.g. The Winds of Winter"
              />
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-slate-700 mb-1">
                Logline / Description
              </label>
              <textarea
                id="description"
                rows={3}
                value={description}
                onChange={e => setDescription(e.target.value)}
                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all resize-none"
                placeholder="A brief summary of your story..."
              />
            </div>
          </div>

          <div className="border-t border-slate-100 pt-6 space-y-6">
            <h3 className="text-base font-medium text-slate-900">Language Configuration</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="uiLanguage" className="block text-sm font-medium text-slate-700 mb-1">
                  App Interface Language
                </label>
                <select
                  id="uiLanguage"
                  value={uiLanguage}
                  onChange={e => setUiLanguage(e.target.value)}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all"
                >
                  {SUPPORTED_UI_LANGUAGES.map(lang => (
                    <option key={lang.id} value={lang.id}>{lang.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="storyLanguage" className="block text-sm font-medium text-slate-700 mb-1">
                  Canonical Story Language
                </label>
                <select
                  id="storyLanguage"
                  value={storyLanguage}
                  onChange={e => {
                    setStoryLanguage(e.target.value);
                    if (translationLanguages.includes(e.target.value)) {
                      setTranslationLanguages(prev => prev.filter(id => id !== e.target.value));
                    }
                  }}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all"
                >
                  {SUPPORTED_STORY_LANGUAGES.map(lang => (
                    <option key={lang.id} value={lang.id}>{lang.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Translation Languages (Optional)
              </label>
              <p className="text-xs text-slate-500 mb-3">
                Select any secondary languages you want the AI to translate your canonical story into.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {SUPPORTED_STORY_LANGUAGES.map(lang => {
                  if (lang.id === storyLanguage) return null; // Cannot translate into the original language
                  const isSelected = translationLanguages.includes(lang.id);
                  return (
                    <button 
                      key={lang.id} 
                      type="button"
                      onClick={() => handleToggleTranslationLanguage(lang.id)}
                      className={`flex items-center gap-2 p-3 rounded-lg border transition-colors text-left ${
                        isSelected ? 'bg-slate-50 border-slate-900' : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                        isSelected ? 'bg-slate-900 border-slate-900' : 'bg-white border-slate-300'
                      }`}>
                        {isSelected && <Check className="w-3 h-3 text-white" />}
                      </div>
                      <span className="text-sm font-medium text-slate-700">{lang.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-6">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Genres
            </label>
            <div className="flex flex-wrap gap-2">
              {availableGenres.map(genre => {
                const isSelected = selectedGenres.includes(genre.id);
                return (
                  <button
                    key={genre.id}
                    type="button"
                    onClick={() => handleToggleGenre(genre.id)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors border ${
                      isSelected 
                        ? 'bg-slate-900 text-white border-slate-900' 
                        : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {genre.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-4 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-5 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!title.trim() || isSubmitting}
              className="px-5 py-2.5 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Creating...' : 'Create Project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
