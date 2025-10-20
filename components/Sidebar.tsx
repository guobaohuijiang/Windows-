
import React from 'react';
import { guides, ToolId } from '../constants/guides';

interface SidebarProps {
  selectedTool: ToolId;
  onSelectTool: (toolId: ToolId) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ selectedTool, onSelectTool }) => {
  return (
    <aside className="w-64 bg-slate-800/50 border-r border-slate-700/50 p-4 sticky top-0 h-screen flex-shrink-0">
      <div className="flex items-center space-x-3 p-2 mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
        <h1 className="text-xl font-bold text-slate-100">开发者手册</h1>
      </div>
      <nav>
        <ul>
          {Object.values(guides).map((guide) => (
            <li key={guide.id}>
              <button
                onClick={() => onSelectTool(guide.id as ToolId)}
                className={`w-full text-left flex items-center space-x-3 p-3 my-1 rounded-lg transition-colors duration-200 ${
                  selectedTool === guide.id
                    ? 'bg-cyan-500/20 text-cyan-300'
                    : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-200'
                }`}
              >
                <div className="w-6 h-6">{guide.icon}</div>
                <span className="font-medium">{guide.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <footer className="absolute bottom-4 text-xs text-slate-500 px-2">
        <p>&copy; {new Date().getFullYear()} Windows开发者工具安装指南</p>
      </footer>
    </aside>
  );
};

export default Sidebar;
