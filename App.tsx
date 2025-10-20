
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import GuideContent from './components/GuideContent';
import { guides, ToolId } from './constants/guides';

const App: React.FC = () => {
  const [selectedTool, setSelectedTool] = useState<ToolId>('python');

  return (
    <div className="flex min-h-screen font-sans">
      <Sidebar selectedTool={selectedTool} onSelectTool={setSelectedTool} />
      <main className="flex-1 p-6 sm:p-8 lg:p-12 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          <GuideContent guide={guides[selectedTool]} />
        </div>
      </main>
    </div>
  );
};

export default App;
