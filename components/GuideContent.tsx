
import React from 'react';
import type { Guide, Problem, SolutionStep } from '../types';
import CodeBlock from './CodeBlock';

interface GuideContentProps {
  guide: Guide;
}

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="mb-12">
    <h2 className="text-3xl font-bold text-slate-100 border-b-2 border-cyan-500/50 pb-2 mb-6">{title}</h2>
    {children}
  </section>
);

const Step: React.FC<{ step: SolutionStep, index?: number }> = ({ step, index }) => (
  <div className="mb-6 bg-slate-800/40 rounded-lg p-5">
    <h4 className="text-lg font-semibold text-cyan-400 mb-2">
      {index !== undefined ? `步骤 ${index + 1}: ${step.title}` : step.title}
    </h4>
    <p className="text-slate-400 prose prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: step.description }}></p>
    {step.code && <CodeBlock code={step.code} language={step.language} />}
  </div>
);

const GuideContent: React.FC<GuideContentProps> = ({ guide }) => {
  return (
    <div>
      <header className="mb-12">
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-12 h-12 text-cyan-400">{guide.icon}</div>
          <h1 className="text-5xl font-extrabold text-slate-50">{guide.name}</h1>
        </div>
        <p className="text-lg text-slate-400">{guide.description}</p>
      </header>

      <Section title={guide.installation.title}>
        {guide.installation.steps.map((step, index) => (
          <Step key={index} step={step} index={index} />
        ))}
      </Section>
      
      <Section title="安装验证">
        {guide.verification.map((step, index) => (
          <Step key={index} step={step} />
        ))}
      </Section>

      <Section title="常见问题与解决方案 (FAQ)">
        {guide.problems.map((problem, index) => (
          <div key={index} className="mb-8 p-6 bg-slate-800 rounded-xl shadow-lg border border-slate-700">
            <h3 className="text-2xl font-bold text-amber-400 mb-3">{problem.title}</h3>
            <p className="mb-6 text-slate-400">{problem.description}</p>
            <div>
              {problem.solutions.map((solution, sIndex) => (
                 <div key={sIndex} className="mb-4 last:mb-0 border-l-4 border-slate-600 pl-4 py-2">
                  <h4 className="text-lg font-semibold text-slate-200 mb-2">{solution.title}</h4>
                  <p className="text-slate-400 prose prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: solution.description }}></p>
                  {solution.code && <CodeBlock code={solution.code} language={solution.language} />}
                </div>
              ))}
            </div>
          </div>
        ))}
      </Section>
      
       <Section title="高级工具安装 (Qwen, CodeX 等)">
        <div className="bg-slate-800/40 rounded-lg p-5 prose prose-invert max-w-none text-slate-300">
          <p>像 Qwen-Code 或 CodeX 这样的高级代码模型，通常依赖于一个稳定可靠的基础开发环境。如果你已经按照本手册成功安装并验证了 Python、Git 和/或 Docker，那么安装这些高级工具的成功率会大大提高。</p>
          <h4 className="text-cyan-400">核心原则：</h4>
          <ul>
            <li><strong>隔离环境</strong>: 对于Python项目，强烈建议使用虚拟环境 (如 <code>venv</code> 或 <code>conda</code>)。这可以防止不同项目间的包版本冲突。</li>
            <li><strong>阅读文档</strong>: 每个工具都有自己的官方安装文档，务必仔细阅读并遵循。</li>
            <li><strong>检查依赖</strong>: 确保你安装的 Python、PyTorch、TensorFlow 等基础库的版本符合目标工具的要求。</li>
            <li><strong>分析错误日志</strong>: 安装失败时，终端会打印详细的错误信息。仔细阅读这些信息，它们通常会告诉你问题所在，例如“缺少某个编译工具”或“网络连接超时”。</li>
          </ul>
          <h4 className="text-cyan-400">通用排错步骤：</h4>
          <ol>
              <li>在一个新的虚拟环境中尝试安装。</li>
              <li>检查网络连接，考虑使用国内的镜像源（如 pip 的清华源）加速下载。</li>
              <li>确保你的 C++ 编译环境已正确安装 (特别是对于需要从源码编译的包)。</li>
              <li>如果遇到与 CUDA 相关的问题，请确认你的 NVIDIA 驱动版本、CUDA Toolkit 版本和 PyTorch/TensorFlow 版本是相互兼容的。</li>
          </ol>
          <p>一个坚实的基础环境是解决 90% 高级工具安装问题的关键。</p>
        </div>
      </Section>

    </div>
  );
};

export default GuideContent;
