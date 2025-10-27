
import React, { useState } from 'react';
import { TOOLS } from './constants';
import Welcome from './components/tools/Welcome';
import { Icon } from './components/ui/Icon';
import { useTheme } from './contexts/ThemeContext';
import { useI18n } from './contexts/I18nContext';
import type { Tool, ToolId } from './types';

export default function App() {
  const [activeToolId, setActiveToolId] = useState<ToolId | null>(null);
  const { theme, toggleTheme } = useTheme();
  const { language, changeLanguage, t, dir } = useI18n();

  const activeTool = TOOLS.find(tool => tool.id === activeToolId);

  const handleLanguageChange = () => {
    const newLang = language === 'en' ? 'ar' : 'en';
    changeLanguage(newLang);
  };

  return (
    <div className="flex h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200" dir={dir}>
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-slate-800 flex flex-col shadow-lg flex-shrink-0">
        <div className="p-4 border-b border-slate-200 dark:border-slate-700 cursor-pointer" onClick={() => setActiveToolId(null)}>
          <h1 className="text-2xl font-bold text-center text-sky-600 dark:text-sky-400">Excel Tools Online</h1>
        </div>
        <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
          {TOOLS.map((tool: Tool) => (
            <button
              key={tool.id}
              onClick={() => setActiveToolId(tool.id)}
              className={`w-full flex items-center p-3 rounded-lg text-start transition-colors ${
                activeToolId === tool.id
                  ? 'bg-sky-100 dark:bg-sky-900 text-sky-700 dark:text-sky-300'
                  : 'hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              <Icon name={tool.icon} className="w-5 h-5 me-3 flex-shrink-0" />
              <span className="truncate">{t(`tools.${tool.id}.name`)}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="flex items-center justify-between p-4 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 shadow-sm flex-shrink-0">
          <div className="flex-1 min-w-0">
            <h2 className="text-xl font-semibold truncate">
              {activeTool ? t(`tools.${activeTool.id}.name`) : t('welcome.title')}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 truncate">
              {activeTool ? t(`tools.${activeTool.id}.description`) : t('welcome.subtitle')}
            </p>
          </div>
          <div className="flex items-center space-x-4 flex-shrink-0 ms-4">
            <button onClick={handleLanguageChange} className="p-2 font-semibold rounded-md hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
              {language === 'en' ? 'العربية' : 'English'}
            </button>
            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} className="w-6 h-6" />
            </button>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto">
            {activeTool ? <activeTool.component /> : <Welcome onToolSelect={setActiveToolId} />}
          </div>
        </main>
        <footer className="p-4 text-center text-sm text-slate-500 border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 flex-shrink-0">
          {t('footer.text')}
        </footer>
      </div>
    </div>
  );
}
