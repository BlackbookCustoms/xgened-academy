import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Terminal, Search, Book, ChevronRight, Copy, Check, 
  Cpu, Wifi, ShieldAlert, Lock, FileSearch, 
  ChevronDown, ArrowRight, GitBranch, Network, Info, AlertTriangle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { commandDatabase } from '@/lib/commandDatabase';

const categoryIcons = {
  'Information Gathering': Search,
  'Networking': Network,
  'Exploitation': ShieldAlert,
  'Wireless Attacks': Wifi,
  'Password Attacks': Lock,
  'Web Application': Terminal,
  'Reverse Engineering': Cpu,
  'Forensics': FileSearch,
  'Advanced Bash': Terminal,
  'Cryptography': Lock,
  'Social Engineering': ShieldAlert,
  'Post-Exploitation': Terminal,
  'Git & Dev Ops': GitBranch,
  'Network Workflows': Network,
  'Git & GitHub Workflows': GitBranch
};

function Arsenal() {
  const [selectedCategory, setSelectedCategory] = useState('Information Gathering');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedCommand, setCopiedCommand] = useState(null);
  const { toast } = useToast();

  const categories = Object.keys(commandDatabase);

  const filteredCommands = commandDatabase[selectedCategory]?.filter(cmd =>
    cmd.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cmd.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cmd.useCases.some(uc => uc.toLowerCase().includes(searchQuery.toLowerCase()))
  ) || [];

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedCommand(text);
      toast({
        title: "Copied to clipboard",
        description: "Command ready to paste into terminal.",
      });
      setTimeout(() => setCopiedCommand(null), 2000);
    });
  };

  const CurrentIcon = categoryIcons[selectedCategory] || Terminal;

  return (
    <>
      <Helmet>
        <title>Kali Linux Arsenal - Advanced Command & Workflow Reference</title>
        <meta name="description" content="Comprehensive Kali Linux command reference with multi-step workflows, real-world scenarios, and deep-dive examples for penetration testing and DevOps." />
      </Helmet>
      
      <div className="max-w-7xl mx-auto px-4 py-8">
          
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10 space-y-6"
          >
            <div className="flex items-center gap-4">
              <div className="p-4 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 rounded-2xl border border-emerald-500/20 shadow-2xl shadow-emerald-900/20">
                <Terminal className="w-10 h-10 text-emerald-400" />
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                  Red Team <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Arsenal</span>
                </h1>
                <p className="text-slate-400 text-lg mt-2">
                  Advanced workflows, real-world scenarios & deep command reference
                </p>
              </div>
            </div>

            {/* Search */}
            <div className="relative max-w-2xl">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="w-5 h-5 text-slate-500" />
              </div>
              <input
                type="text"
                placeholder="Search for tools, workflows, protocols (e.g., 'smb', 'git clone', 'privesc')..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-slate-900/80 backdrop-blur-sm border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all shadow-lg text-lg"
              />
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-8">
            
            {/* Sidebar Navigation */}
            <div className="lg:col-span-3 space-y-2">
              <div className="sticky top-4 space-y-6">
                <div>
                  <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 px-2">
                    Knowledge Base
                  </h2>
                  <div className="space-y-1">
                    {categories.map((category) => {
                      const Icon = categoryIcons[category] || Book;
                      const isActive = selectedCategory === category;
                      return (
                        <button
                          key={category}
                          onClick={() => setSelectedCategory(category)}
                          className={`w-full text-left px-3 py-3 rounded-lg transition-all flex items-center justify-between group relative overflow-hidden ${
                            isActive
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-lg shadow-emerald-900/10'
                              : 'text-slate-400 hover:bg-slate-900 hover:text-white border border-transparent'
                          }`}
                        >
                          {isActive && (
                             <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500" />
                          )}
                          <div className="flex items-center gap-3 pl-2">
                            <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-slate-500 group-hover:text-slate-300'}`} />
                            <span className="text-sm font-medium">{category}</span>
                          </div>
                          {category.includes('Workflows') && (
                            <span className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.5)]" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="lg:col-span-9 min-h-[60vh]">
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-800">
                <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                  <CurrentIcon className="w-8 h-8 text-emerald-500" />
                  {selectedCategory}
                </h2>
                <span className="text-sm font-medium text-emerald-400 bg-emerald-950/30 px-4 py-1.5 rounded-full border border-emerald-900">
                  {filteredCommands.length} Modules
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedCategory}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-8"
                >
                  {filteredCommands.length === 0 ? (
                    <div className="text-center py-24 bg-slate-900/30 rounded-2xl border border-slate-800 border-dashed">
                      <Search className="w-16 h-16 text-slate-700 mx-auto mb-6" />
                      <h3 className="text-xl font-medium text-slate-400 mb-2">No matching tools found</h3>
                      <p className="text-slate-500">Try searching for a different keyword or browse other categories.</p>
                    </div>
                  ) : (
                    filteredCommands.map((tool, idx) => (
                      <motion.div
                        key={tool.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="bg-slate-900/40 border border-slate-800 rounded-2xl overflow-hidden hover:border-emerald-500/30 transition-all group shadow-lg shadow-black/20"
                      >
                        {/* Tool Header */}
                        <div className="p-6 md:p-8">
                          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                            <div>
                              <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
                                {tool.name}
                                {tool.name.includes('Workflow') && (
                                   <span className="text-xs bg-cyan-500/10 text-cyan-400 px-2 py-1 rounded border border-cyan-500/20">Workflow</span>
                                )}
                              </h3>
                              <p className="text-slate-400 text-lg leading-relaxed max-w-4xl">
                                {tool.description}
                              </p>
                            </div>
                          </div>

                          {/* Quick Info Grid */}
                          <div className="grid md:grid-cols-2 gap-6 mb-8">
                            <div>
                              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Core Functionality</h4>
                              <div className="flex flex-wrap gap-2">
                                {tool.useCases.map((uc) => (
                                  <span key={uc} className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs font-medium border border-slate-700">
                                    {uc}
                                  </span>
                                ))}
                              </div>
                            </div>
                            {tool.parameters && (
                              <div>
                                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Key Parameters</h4>
                                <div className="grid grid-cols-1 gap-1">
                                  {Object.entries(tool.parameters).slice(0, 4).map(([flag, desc]) => (
                                    <div key={flag} className="flex items-center gap-2 text-sm">
                                      <code className="text-emerald-400 font-mono bg-emerald-950/30 px-1.5 rounded">{flag}</code>
                                      <span className="text-slate-400 truncate">{desc}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>

                           {/* Pro Tips */}
                           {tool.tips && (
                            <div className="bg-blue-950/20 border border-blue-900/30 rounded-xl p-4 mb-8 flex gap-3">
                              <Info className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                              <div className="space-y-2">
                                <h4 className="font-semibold text-blue-400 text-sm">Pro Tips</h4>
                                <ul className="list-disc list-outside pl-4 space-y-1 text-sm text-slate-300">
                                  {tool.tips.map((tip, i) => (
                                    <li key={i}>{tip}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                           )}

                          {/* Scenarios & Workflows */}
                          <div className="space-y-6">
                            <h4 className="text-sm font-bold text-white flex items-center gap-2 uppercase tracking-wider border-b border-slate-800 pb-2">
                              <Terminal className="w-4 h-4 text-emerald-500" />
                              {tool.name.includes('Workflow') ? 'Execution Chain' : 'Real-World Usage'}
                            </h4>
                            
                            <div className="grid gap-6">
                              {tool.examples.map((example, exIdx) => (
                                <div 
                                  key={exIdx} 
                                  className="bg-black/20 rounded-xl border border-slate-800/60 overflow-hidden hover:border-emerald-500/20 transition-all"
                                >
                                  <div className="p-4 border-b border-slate-800/60 bg-slate-900/30 flex items-center justify-between">
                                    <h5 className="font-semibold text-emerald-400 text-sm flex items-center gap-2">
                                      <span className="bg-emerald-500/10 w-6 h-6 flex items-center justify-center rounded-full text-xs border border-emerald-500/20">{exIdx + 1}</span>
                                      {example.desc}
                                    </h5>
                                  </div>

                                  <div className="p-5 space-y-5">
                                    {/* Context */}
                                    <div className="text-sm text-slate-400 leading-relaxed">
                                      <strong className="text-slate-300 block mb-1 text-xs uppercase">Scenario Context</strong>
                                      {example.scenario}
                                    </div>

                                    {/* Command */}
                                    <div className="relative group/code">
                                      <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/5 to-blue-500/5 rounded-lg opacity-0 group-hover/code:opacity-100 transition-opacity" />
                                      <div className="relative flex items-stretch bg-black rounded-lg border border-slate-800 overflow-hidden group-hover/code:border-slate-700 transition-colors">
                                        <div className="px-3 py-4 text-slate-600 border-r border-slate-800 bg-slate-900/50 select-none font-mono text-sm flex items-center">
                                          $
                                        </div>
                                        <div className="flex-1 p-4 font-mono text-sm text-slate-200 overflow-x-auto whitespace-pre scrollbar-hide">
                                          {example.cmd}
                                        </div>
                                        <Button
                                          variant="ghost"
                                          size="sm"
                                          onClick={() => copyToClipboard(example.cmd)}
                                          className="h-auto rounded-none px-4 hover:bg-slate-800 hover:text-emerald-400 border-l border-slate-800 transition-colors"
                                        >
                                          {copiedCommand === example.cmd ? (
                                            <Check className="w-4 h-4" />
                                          ) : (
                                            <Copy className="w-4 h-4" />
                                          )}
                                        </Button>
                                      </div>
                                    </div>

                                    {/* Output Preview */}
                                    <div className="bg-slate-950 rounded-lg p-3 border border-slate-800/50">
                                      <div className="flex items-center gap-2 mb-2">
                                        <span className="w-2 h-2 rounded-full bg-emerald-500/50"></span>
                                        <span className="text-xs font-bold text-slate-500 uppercase">Expected Output</span>
                                      </div>
                                      <div className="font-mono text-xs text-slate-400 whitespace-pre-wrap pl-4 border-l-2 border-slate-800">
                                        {example.expectedOutput}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                        </div>
                      </motion.div>
                    ))
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
      </div>
    </>
  );
}

export default Arsenal;