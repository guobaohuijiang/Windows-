
import React, { useState } from 'react';

interface CodeBlockProps {
  code: string;
  language?: string;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ code, language = 'bash' }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="bg-slate-900/70 rounded-lg my-4 relative group">
      <div className="absolute top-2 right-2">
        <button
          onClick={handleCopy}
          className="px-3 py-1 bg-slate-700 text-xs text-slate-300 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-slate-600"
        >
          {isCopied ? '已复制!' : '复制'}
        </button>
      </div>
      <pre className="p-4 text-sm overflow-x-auto text-slate-300">
        <code className={`language-${language}`}>{code}</code>
      </pre>
    </div>
  );
};

export default CodeBlock;
