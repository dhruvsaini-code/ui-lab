import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Check, Copy, Terminal, BookOpen, Layers, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import { COMPONENTS_REGISTRY } from '../data/components-registry';
import { pageTransition } from '../lib/motion';

export const ComponentDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const componentData = COMPONENTS_REGISTRY.find((c) => c.id === id);

  if (!componentData) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col bg-zinc-950 text-zinc-100 gap-4">
        <h2 className="text-2xl font-bold text-red-400">Component Not Found</h2>
        <Link to="/" className="text-sm font-semibold text-violet-400 hover:underline flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" /> Back to Gallery
        </Link>
      </div>
    );
  }

  // Initialize props state using defaults from schema
  const [activeProps, setActiveProps] = useState<Record<string, any>>({});
  const [activeTab, setActiveTab] = useState<'preview' | 'code' | 'docs'>('preview');
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    const defaultProps: Record<string, any> = {};
    componentData.propsSchema.forEach((prop) => {
      defaultProps[prop.name] = prop.defaultValue;
    });
    setActiveProps(defaultProps);
    // Reset tab to preview on page swap
    setActiveTab('preview');
  }, [componentData]);

  const handlePropChange = (name: string, value: any) => {
    setActiveProps((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const ComponentToRender = componentData.component;
  const ExampleToRender = componentData.exampleComponent;

  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-screen bg-zinc-950 text-zinc-100 pt-28 pb-20 px-6 sm:px-12 select-none"
    >
      <div className="max-w-7xl mx-auto">
        {/* Back Link */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-400 hover:text-zinc-200 transition-colors mb-8 outline-none focus:text-zinc-200"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Components</span>
        </Link>

        {/* Header Summary */}
        <div className="mb-10">
          <span className="text-xs font-bold text-violet-400 uppercase tracking-widest bg-violet-500/10 py-1 px-3.5 rounded-full border border-violet-500/20 w-fit">
            {componentData.category}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 tracking-tight">
            {componentData.name}
          </h1>
          <p className="text-base text-zinc-400 font-medium mt-2 max-w-3xl leading-relaxed">
            {componentData.description}
          </p>
        </div>

        {/* Primary Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Interactive Playground Pane (left) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="relative rounded-2xl border border-white/10 bg-zinc-900/40 backdrop-blur-md overflow-hidden min-h-[380px] flex items-center justify-center p-8 shadow-2xl">
              {/* Grid Background overlay */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:2rem_2rem] pointer-events-none" />
              
              <div className="relative z-10 w-full flex items-center justify-center">
                <ComponentToRender {...activeProps} />
              </div>
            </div>

            {/* Live Interactive Property Controls panel */}
            <div className="rounded-2xl border border-white/10 bg-zinc-900/30 backdrop-blur-md p-6 shadow-xl">
              <h3 className="text-sm font-bold text-zinc-300 uppercase tracking-wider mb-4 flex items-center gap-2 border-b border-white/5 pb-3">
                <Play className="w-4 h-4 text-violet-400" />
                <span>Interactive Controls</span>
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {componentData.propsSchema.map((prop) => (
                  <div key={prop.name} className="flex flex-col gap-2">
                    <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                      {prop.label}
                    </label>
                    
                    {prop.type === 'select' && (
                      <select
                        value={activeProps[prop.name] ?? prop.defaultValue}
                        onChange={(e) => handlePropChange(prop.name, e.target.value)}
                        className="bg-zinc-950 border border-white/15 py-2 px-3.5 rounded-xl text-sm text-zinc-200 outline-none focus:ring-1 focus:ring-violet-500"
                      >
                        {prop.options.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    )}

                    {prop.type === 'boolean' && (
                      <label className="relative inline-flex items-center cursor-pointer py-1.5">
                        <input
                          type="checkbox"
                          checked={activeProps[prop.name] ?? prop.defaultValue}
                          onChange={(e) => handlePropChange(prop.name, e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-10 h-6 bg-zinc-800 rounded-full peer peer-focus:ring-1 peer-focus:ring-violet-500/50 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-2 after:left-[4px] after:bg-zinc-300 after:border-zinc-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-violet-600 peer-checked:after:bg-white" />
                        <span className="ml-3 text-sm font-semibold text-zinc-300">
                          {activeProps[prop.name] ? 'Enabled' : 'Disabled'}
                        </span>
                      </label>
                    )}

                    {prop.type === 'text' && (
                      <input
                        type="text"
                        value={activeProps[prop.name] ?? prop.defaultValue}
                        onChange={(e) => handlePropChange(prop.name, e.target.value)}
                        className="bg-zinc-950 border border-white/15 py-2 px-3.5 rounded-xl text-sm text-zinc-200 outline-none focus:ring-1 focus:ring-violet-500"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Documentation and Code Tab Panel (right) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-white/10 bg-zinc-900/40 backdrop-blur-md overflow-hidden shadow-2xl flex flex-col min-h-[500px]">
              
              {/* Tab Toggles */}
              <div className="flex border-b border-white/5 bg-zinc-950/40 px-2 py-2">
                {(['preview', 'code', 'docs'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`relative px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-200 outline-none ${
                      activeTab === tab ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    {activeTab === tab && (
                      <motion.span
                        layoutId="active-doc-tab"
                        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                        className="absolute inset-0 bg-white/[0.06] border border-white/5 rounded-xl pointer-events-none"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      {tab === 'preview' && <Layers className="w-3.5 h-3.5" />}
                      {tab === 'code' && <Terminal className="w-3.5 h-3.5" />}
                      {tab === 'docs' && <BookOpen className="w-3.5 h-3.5" />}
                      {tab}
                    </span>
                  </button>
                ))}
              </div>

              {/* Tab Contents */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                
                {/* 1. Example variations tab */}
                {activeTab === 'preview' && (
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-2">
                      <Layers className="w-4 h-4 text-violet-400" />
                      <span>Component Variations</span>
                    </h3>
                    <p className="text-xs text-zinc-400 leading-normal">
                      Here are standard configurations of this component displaying styles, sizes, and states.
                    </p>
                    <div className="pt-2 w-full">
                      <ExampleToRender />
                    </div>
                  </div>
                )}

                {/* 2. Source Code Tab */}
                {activeTab === 'code' && (
                  <div className="flex-grow flex flex-col">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-xs font-semibold text-zinc-500">Source Implementation</span>
                      <button
                        onClick={() => copyToClipboard(componentData.code)}
                        className="flex items-center gap-1 text-xs font-bold text-zinc-400 hover:text-zinc-200 transition-colors bg-white/5 border border-white/10 py-1.5 px-3 rounded-lg hover:bg-white/10"
                      >
                        {copiedCode ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Source</span>
                          </>
                        )}
                      </button>
                    </div>
                    
                    {/* Code scroll view */}
                    <div className="relative bg-zinc-950/80 border border-white/5 p-4 rounded-xl flex-grow overflow-auto max-h-[360px] font-mono text-[11px] leading-relaxed text-zinc-300">
                      <pre className="whitespace-pre">
                        <code>{componentData.code}</code>
                      </pre>
                    </div>
                  </div>
                )}

                {/* 3. Documentation Tab */}
                {activeTab === 'docs' && (
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">1. Installation</h4>
                      <div className="bg-zinc-950 border border-white/5 p-3 rounded-lg font-mono text-xs text-violet-400 select-all">
                        {componentData.docs.installation || 'npm install'}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">2. Usage</h4>
                      <div className="bg-zinc-950 border border-white/5 p-3 rounded-lg font-mono text-xs text-zinc-300 select-all">
                        {componentData.docs.usage || '// Usage details'}
                      </div>
                    </div>

                    {componentData.docs.customization && (
                      <div>
                        <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">3. Customization</h4>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          {componentData.docs.customization}
                        </p>
                      </div>
                    )}
                  </div>
                )}

              </div>
            </div>
          </div>

        </div>
      </div>
    </motion.div>
  );
};
