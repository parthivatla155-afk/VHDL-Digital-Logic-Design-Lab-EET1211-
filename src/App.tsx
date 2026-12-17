import React, { useState } from 'react';
import { 
  Cpu, BookOpen, Play, CheckCircle, HelpCircle, FileText, 
  Terminal, Award, Download, Copy, Check, RefreshCw, User, 
  Calendar, Hash, Layers, Zap, Sparkles, Send, ShieldCheck,
  Table, Activity, GitBranch
} from 'lucide-react';
import { LABS_DATA } from './data/labData';
import { DiagramsViewer } from './components/DiagramsViewer';

export default function App() {
  const [activeTab, setActiveTab] = useState<'labs' | 'simulator' | 'viva' | 'ai' | 'report'>('labs');
  const [selectedLabId, setSelectedLabId] = useState<number>(1);
  const [copiedCodeIndex, setCopiedCodeIndex] = useState<string | null>(null);

  // Student details state for Lab Manual & Report
  const [student, setStudent] = useState({
    name: "Parthiv Atla",
    regNo: "2221800123",
    branch: "Computer Science & Engineering",
    section: "CSE-A",
    date: new Date().toISOString().split('T')[0],
    teacherSignature: "Dr. A. K. Rout",
    remarks: "Verified & Approved - Excellent lab performance."
  });

  // Simulator States
  const [simA, setSimA] = useState<boolean>(false);
  const [simB, setSimB] = useState<boolean>(true);
  const [addA, setAddA] = useState<boolean>(true);
  const [addB, setAddB] = useState<boolean>(false);
  const [addCin, setAddCin] = useState<boolean>(false);
  const [hexInput, setHexInput] = useState<string>("0111"); // 7
  const [muxSel, setMuxSel] = useState<string>("01");
  const [muxD] = useState<[boolean, boolean, boolean, boolean]>([false, true, false, true]);

  // AI Assistant State
  const [aiPrompt, setAiPrompt] = useState<string>("");
  const [aiChat, setAiChat] = useState<{ role: 'user' | 'assistant'; text: string }[]>([
    { role: 'assistant', text: "Hello! I am your VHDL Digital Logic Design Assistant for EET1211. Ask me about truth tables, boolean expressions, VHDL entity-architecture, or testbench waveforms!" }
  ]);
  const [aiLoading, setAiLoading] = useState<boolean>(false);

  const activeLab = LABS_DATA.find(l => l.id === selectedLabId) || LABS_DATA[1];

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCodeIndex(key);
    setTimeout(() => setCopiedCodeIndex(null), 2000);
  };

  const handleAiSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim() || aiLoading) return;

    const userMsg = aiPrompt;
    setAiPrompt('');
    setAiChat(prev => [...prev, { role: 'user', text: userMsg }]);
    setAiLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: userMsg,
          context: `Current active lab: ${activeLab.title} - ${activeLab.subtitle}`
        })
      });
      const data = await res.json();
      if (data.error) {
        setAiChat(prev => [...prev, { role: 'assistant', text: `Error: ${data.error}` }]);
      } else {
        setAiChat(prev => [...prev, { role: 'assistant', text: data.reply }]);
      }
    } catch (err: any) {
      setAiChat(prev => [...prev, { role: 'assistant', text: `Network error: ${err.message || 'Unable to connect to AI server.'}` }]);
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-black">
      
      {/* Top Header */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-tr from-cyan-600 to-blue-600 p-2.5 rounded-xl shadow-lg shadow-cyan-500/20">
              <Cpu className="w-7 h-7 text-white animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs uppercase tracking-wider bg-cyan-500/10 text-cyan-400 font-semibold px-2 py-0.5 rounded border border-cyan-500/20">
                  EET1211 Laboratory
                </span>
                <span className="text-xs text-slate-400">Siksha 'O' Anusandhan University</span>
              </div>
              <h1 className="text-lg md:text-xl font-bold bg-gradient-to-r from-white via-cyan-200 to-blue-400 bg-clip-text text-transparent">
                Digital Logic Design & VHDL Lab Studio
              </h1>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex items-center space-x-1 bg-slate-950/80 p-1.5 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab('labs')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'labs' 
                  ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Lab Manuals & Specs</span>
            </button>

            <button
              onClick={() => setActiveTab('simulator')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'simulator' 
                  ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Play className="w-4 h-4" />
              <span>Circuit Simulators</span>
            </button>

            <button
              onClick={() => setActiveTab('viva')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'viva' 
                  ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              <span>Post-Lab & Viva</span>
            </button>

            <button
              onClick={() => setActiveTab('ai')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'ai' 
                  ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Sparkles className="w-4 h-4 text-cyan-300" />
              <span>AI VHDL Tutor</span>
            </button>

            <button
              onClick={() => setActiveTab('report')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'report' 
                  ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Lab Report</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Student Details Bar */}
      <div className="bg-slate-900/60 border-b border-slate-800/80 px-4 py-2 text-xs text-slate-300">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1"><User className="w-3.5 h-3.5 text-cyan-400" /> <input className="bg-slate-800 px-2 py-0.5 rounded text-white border border-slate-700" value={student.name} onChange={e=>setStudent({...student, name: e.target.value})} /></span>
            <span className="flex items-center space-x-1"><Hash className="w-3.5 h-3.5 text-cyan-400" /> <input className="bg-slate-800 px-2 py-0.5 rounded text-white border border-slate-700 w-28" value={student.regNo} onChange={e=>setStudent({...student, regNo: e.target.value})} /></span>
            <span className="flex items-center space-x-1"><Layers className="w-3.5 h-3.5 text-cyan-400" /> <input className="bg-slate-800 px-2 py-0.5 rounded text-white border border-slate-700 w-32" value={student.branch} onChange={e=>setStudent({...student, branch: e.target.value})} /></span>
            <span className="flex items-center space-x-1"><Calendar className="w-3.5 h-3.5 text-cyan-400" /> <input type="date" className="bg-slate-800 px-2 py-0.5 rounded text-white border border-slate-700" value={student.date} onChange={e=>setStudent({...student, date: e.target.value})} /></span>
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-emerald-400 flex items-center space-x-1 font-medium"><ShieldCheck className="w-4 h-4" /> Sign: {student.teacherSignature}</span>
            <span className="bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded border border-emerald-800 text-[11px]">{student.remarks}</span>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6">
        
        {/* TAB 1: LAB MANUALS (0-6) WITH TRUTH TABLES, BOOLEAN EXPR, SCHEMATICS & VHDL */}
        {activeTab === 'labs' && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Left Lab Selector */}
            <div className="lg:col-span-1 space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2 mb-3">
                Select Lab Manual
              </h2>
              {LABS_DATA.map((lab) => (
                <button
                  key={lab.id}
                  onClick={() => setSelectedLabId(lab.id)}
                  className={`w-full text-left p-3 rounded-xl transition-all border ${
                    selectedLabId === lab.id
                      ? 'bg-cyan-950/40 border-cyan-500/50 text-cyan-200 shadow-md shadow-cyan-950'
                      : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-900 hover:border-slate-700'
                  }`}
                >
                  <div className="text-xs text-cyan-400 font-semibold">Lab {lab.id}</div>
                  <div className="font-medium text-sm leading-snug mt-0.5">{lab.title.split(':')[1] || lab.title}</div>
                </button>
              ))}

              <div className="mt-6 p-4 rounded-xl bg-gradient-to-br from-blue-950/40 to-slate-900 border border-blue-900/40">
                <div className="flex items-center space-x-2 text-blue-400 font-semibold mb-1">
                  <Zap className="w-4 h-4" />
                  <span>Lab Spec Standard</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Each experiment includes Truth Tables, Boolean Expressions, Schematic Descriptions, Timing Waveforms, and VHDL code.
                </p>
              </div>
            </div>

            {/* Right Lab Detail View */}
            <div className="lg:col-span-3 space-y-6">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-950 px-2.5 py-1 rounded-full border border-cyan-800/60">
                      Experiment Specification
                    </span>
                    <h2 className="text-2xl font-bold mt-2 text-white">{activeLab.title}</h2>
                    <p className="text-sm text-slate-400">{activeLab.subtitle}</p>
                  </div>
                  <button 
                    onClick={() => setActiveTab('simulator')}
                    className="flex items-center space-x-2 bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all shadow-lg shadow-cyan-600/30"
                  >
                    <Play className="w-4 h-4" />
                    <span>Launch Simulator</span>
                  </button>
                </div>

                {/* Objectives */}
                <div className="mt-6">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-3 flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-cyan-400" />
                    <span>Lab Objectives</span>
                  </h3>
                  <ul className="space-y-2 bg-slate-950/50 p-4 rounded-xl border border-slate-800/80">
                    {activeLab.objectives.map((obj, idx) => (
                      <li key={idx} className="flex items-start space-x-3 text-sm text-slate-300">
                        <span className="text-cyan-400 font-bold mt-0.5">{idx + 1}.</span>
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Theory Overview */}
                <div className="mt-6">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-3 flex items-center space-x-2">
                    <BookOpen className="w-4 h-4 text-cyan-400" />
                    <span>Theory & Background</span>
                  </h3>
                  <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800/80 text-sm text-slate-300 whitespace-pre-line leading-relaxed">
                    {activeLab.theory}
                  </div>
                </div>

                {/* Experiments: Truth Tables, Boolean Expressions, Schematics, Waveforms & VHDL */}
                <div className="mt-6">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-4 flex items-center space-x-2">
                    <Terminal className="w-4 h-4 text-cyan-400" />
                    <span>Circuit Specifications & VHDL Models</span>
                  </h3>

                  <div className="space-y-6">
                    {activeLab.experiments.map((exp, idx) => (
                      <div key={idx} className="bg-slate-950 rounded-xl border border-slate-800 overflow-hidden shadow-lg">
                        <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
                          <span className="font-semibold text-sm text-cyan-200">{exp.title}</span>
                          <span className="text-xs text-slate-400">{exp.description}</span>
                        </div>

                        {/* Boolean Expression & Schematic description */}
                        {(exp.booleanExpr || exp.schematicDesc) && (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-slate-900/40 border-b border-slate-800">
                            {exp.booleanExpr && (
                              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                                <span className="text-xs uppercase tracking-wider text-cyan-400 font-semibold block mb-1">Boolean Expression</span>
                                <code className="text-xs font-mono text-emerald-300">{exp.booleanExpr}</code>
                              </div>
                            )}
                            {exp.schematicDesc && (
                              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                                <span className="text-xs uppercase tracking-wider text-blue-400 font-semibold block mb-1 flex items-center space-x-1"><GitBranch className="w-3.5 h-3.5" /> <span>Circuit Schematic Description</span></span>
                                <p className="text-xs text-slate-300">{exp.schematicDesc}</p>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Truth Table */}
                        {exp.truthTable && (
                          <div className="p-4 border-b border-slate-800 bg-slate-950/80">
                            <div className="flex items-center space-x-2 mb-3 text-xs uppercase tracking-wider text-cyan-400 font-semibold">
                              <Table className="w-4 h-4" />
                              <span>Truth Table Specification</span>
                            </div>
                            <div className="overflow-x-auto">
                              <table className="w-full text-center text-xs font-mono border-collapse">
                                <thead>
                                  <tr className="bg-slate-900 text-slate-300 border-b border-slate-800">
                                    {exp.truthTable.inputs.map((inp, i) => (
                                      <th key={`in-${i}`} className="p-2 border-r border-slate-800 text-cyan-300">{inp}</th>
                                    ))}
                                    {exp.truthTable.outputs.map((out, i) => (
                                      <th key={`out-${i}`} className="p-2 text-emerald-300">{out}</th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody>
                                  {exp.truthTable.rows.map((row, rIdx) => (
                                    <tr key={rIdx} className="border-b border-slate-900 hover:bg-slate-900/50">
                                      {row.in.map((val, vIdx) => (
                                        <td key={`r-in-${vIdx}`} className="p-2 border-r border-slate-900 text-slate-300">{val}</td>
                                      ))}
                                      {row.out.map((val, vIdx) => (
                                        <td key={`r-out-${vIdx}`} className="p-2 text-emerald-400 font-bold">{val}</td>
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        )}

                        {/* Timing Waveform Preview */}
                        {exp.timingWaveform && (
                          <div className="p-4 border-b border-slate-800 bg-slate-950">
                            <div className="flex items-center space-x-2 mb-2 text-xs uppercase tracking-wider text-purple-400 font-semibold">
                              <Activity className="w-4 h-4" />
                              <span>Simulation Timing Waveform Preview</span>
                            </div>
                            <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 text-xs font-mono text-purple-300 overflow-x-auto">
                              {exp.timingWaveform}
                            </div>
                          </div>
                        )}

                        {/* Interactive Circuit Schematics & Timing Diagrams */}
                        <div className="p-4 border-b border-slate-800 bg-slate-950">
                          <DiagramsViewer labId={selectedLabId} experimentIndex={idx} />
                        </div>
                        
                        {/* VHDL Code Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-800">
                          {/* Entity */}
                          <div className="bg-slate-950 p-4 relative group">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider">Entity Declaration</span>
                              <button
                                onClick={() => handleCopy(exp.codeEntity, `ent-${selectedLabId}-${idx}`)}
                                className="flex items-center space-x-1 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 py-1 rounded transition"
                              >
                                {copiedCodeIndex === `ent-${selectedLabId}-${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                                <span>{copiedCodeIndex === `ent-${selectedLabId}-${idx}` ? 'Copied' : 'Copy'}</span>
                              </button>
                            </div>
                            <pre className="text-xs font-mono text-slate-300 overflow-x-auto p-2 bg-slate-900/80 rounded border border-slate-800/50">
                              {exp.codeEntity}
                            </pre>
                          </div>

                          {/* Architecture */}
                          <div className="bg-slate-950 p-4 relative group">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider">Architecture Body</span>
                              <button
                                onClick={() => handleCopy(exp.codeArchitecture, `arch-${selectedLabId}-${idx}`)}
                                className="flex items-center space-x-1 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 py-1 rounded transition"
                              >
                                {copiedCodeIndex === `arch-${selectedLabId}-${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                                <span>{copiedCodeIndex === `arch-${selectedLabId}-${idx}` ? 'Copied' : 'Copy'}</span>
                              </button>
                            </div>
                            <pre className="text-xs font-mono text-slate-300 overflow-x-auto p-2 bg-slate-900/80 rounded border border-slate-800/50">
                              {exp.codeArchitecture}
                            </pre>
                          </div>
                        </div>

                        {exp.testbench && (
                          <div className="border-t border-slate-800 p-4 bg-slate-950">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider">Testbench Simulation Code</span>
                              <button
                                onClick={() => handleCopy(exp.testbench!, `tb-${selectedLabId}-${idx}`)}
                                className="flex items-center space-x-1 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 py-1 rounded transition"
                              >
                                {copiedCodeIndex === `tb-${selectedLabId}-${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                                <span>{copiedCodeIndex === `tb-${selectedLabId}-${idx}` ? 'Copied' : 'Copy'}</span>
                              </button>
                            </div>
                            <pre className="text-xs font-mono text-emerald-300/90 overflow-x-auto p-2 bg-slate-900/80 rounded border border-slate-800/50">
                              {exp.testbench}
                            </pre>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* TAB 2: INTERACTIVE CIRCUIT SIMULATORS */}
        {activeTab === 'simulator' && (
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-white flex items-center space-x-2">
                    <Play className="w-5 h-5 text-cyan-400" />
                    <span>Interactive VHDL Circuit & Logic Simulator</span>
                  </h2>
                  <p className="text-sm text-slate-400">Test gate truth tables, adders, decoders, and multiplexers in real-time.</p>
                </div>
              </div>

              {/* Simulator Selector */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                  <h3 className="font-semibold text-cyan-400 text-sm mb-2">Lab 1: Logic Gates</h3>
                  <p className="text-xs text-slate-400 mb-4">Toggle inputs A & B to evaluate basic logic gates.</p>
                  <div className="space-y-3">
                    <label className="flex items-center justify-between text-xs">
                      <span>Input A:</span>
                      <button 
                        onClick={() => setSimA(!simA)}
                        className={`px-3 py-1 rounded font-mono font-bold ${simA ? 'bg-cyan-600 text-white' : 'bg-slate-800 text-slate-300'}`}
                      >
                        {simA ? '1' : '0'}
                      </button>
                    </label>
                    <label className="flex items-center justify-between text-xs">
                      <span>Input B:</span>
                      <button 
                        onClick={() => setSimB(!simB)}
                        className={`px-3 py-1 rounded font-mono font-bold ${simB ? 'bg-cyan-600 text-white' : 'bg-slate-800 text-slate-300'}`}
                      >
                        {simB ? '1' : '0'}
                      </button>
                    </label>
                  </div>

                  {/* Results */}
                  <div className="mt-4 pt-4 border-t border-slate-800 space-y-1.5 font-mono text-xs">
                    <div className="flex justify-between"><span>AND:</span> <span className={simA && simB ? 'text-emerald-400 font-bold' : 'text-slate-500'}>{simA && simB ? '1' : '0'}</span></div>
                    <div className="flex justify-between"><span>OR:</span> <span className={simA || simB ? 'text-emerald-400 font-bold' : 'text-slate-500'}>{simA || simB ? '1' : '0'}</span></div>
                    <div className="flex justify-between"><span>NOT A:</span> <span className={!simA ? 'text-emerald-400 font-bold' : 'text-slate-500'}>{!simA ? '1' : '0'}</span></div>
                    <div className="flex justify-between"><span>NAND:</span> <span className={!(simA && simB) ? 'text-emerald-400 font-bold' : 'text-slate-500'}>{!(simA && simB) ? '1' : '0'}</span></div>
                    <div className="flex justify-between"><span>NOR:</span> <span className={!(simA || simB) ? 'text-emerald-400 font-bold' : 'text-slate-500'}>{!(simA || simB) ? '1' : '0'}</span></div>
                    <div className="flex justify-between"><span>XOR:</span> <span className={simA !== simB ? 'text-emerald-400 font-bold' : 'text-slate-500'}>{simA !== simB ? '1' : '0'}</span></div>
                  </div>
                </div>

                {/* Lab 4: Adder / Subtractor Simulator */}
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                  <h3 className="font-semibold text-cyan-400 text-sm mb-2">Lab 4: Full Adder</h3>
                  <p className="text-xs text-slate-400 mb-4">Evaluate binary addition with A, B, and Cin.</p>
                  <div className="space-y-3">
                    <label className="flex items-center justify-between text-xs">
                      <span>Input A:</span>
                      <button onClick={() => setAddA(!addA)} className={`px-3 py-1 rounded font-mono font-bold ${addA ? 'bg-cyan-600 text-white' : 'bg-slate-800 text-slate-300'}`}>{addA ? '1' : '0'}</button>
                    </label>
                    <label className="flex items-center justify-between text-xs">
                      <span>Input B:</span>
                      <button onClick={() => setAddB(!addB)} className={`px-3 py-1 rounded font-mono font-bold ${addB ? 'bg-cyan-600 text-white' : 'bg-slate-800 text-slate-300'}`}>{addB ? '1' : '0'}</button>
                    </label>
                    <label className="flex items-center justify-between text-xs">
                      <span>Carry In:</span>
                      <button onClick={() => setAddCin(!addCin)} className={`px-3 py-1 rounded font-mono font-bold ${addCin ? 'bg-cyan-600 text-white' : 'bg-slate-800 text-slate-300'}`}>{addCin ? '1' : '0'}</button>
                    </label>
                  </div>

                  {/* Adder Outputs */}
                  <div className="mt-4 pt-4 border-t border-slate-800 space-y-2 font-mono text-xs">
                    {(() => {
                      const sumVal = (Number(addA) + Number(addB) + Number(addCin)) % 2;
                      const carryVal = (Number(addA) + Number(addB) + Number(addCin)) >= 2 ? 1 : 0;
                      return (
                        <>
                          <div className="flex justify-between"><span className="text-slate-300">Sum:</span> <span className="text-emerald-400 font-bold text-sm">{sumVal}</span></div>
                          <div className="flex justify-between"><span className="text-slate-300">Carry Out:</span> <span className="text-cyan-400 font-bold text-sm">{carryVal}</span></div>
                        </>
                      );
                    })()}
                  </div>
                </div>

                {/* Lab 5: Decoder & 7-Segment Simulator */}
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                  <h3 className="font-semibold text-cyan-400 text-sm mb-2">Lab 5: 7-Seg Decoder</h3>
                  <p className="text-xs text-slate-400 mb-4">Input 4-bit binary to drive 7-segment display.</p>
                  <div className="space-y-3">
                    <label className="flex items-center justify-between text-xs">
                      <span>4-bit Hex:</span>
                      <select 
                        value={hexInput} 
                        onChange={e => setHexInput(e.target.value)}
                        className="bg-slate-800 text-cyan-300 font-mono text-xs px-2 py-1 rounded border border-slate-700"
                      >
                        <option value="0000">0 (0000)</option>
                        <option value="0001">1 (0001)</option>
                        <option value="0010">2 (0010)</option>
                        <option value="0011">3 (0011)</option>
                        <option value="0100">4 (0100)</option>
                        <option value="0101">5 (0101)</option>
                        <option value="0110">6 (0110)</option>
                        <option value="0111">7 (0111)</option>
                        <option value="1000">8 (1000)</option>
                        <option value="1001">9 (1001)</option>
                      </select>
                    </label>
                  </div>

                  <div className="mt-4 pt-4 border-t border-slate-800 flex flex-col items-center justify-center">
                    <div className="text-2xl font-mono font-bold text-cyan-400 mb-2">
                      {parseInt(hexInput, 2)}
                    </div>
                    <div className="text-[10px] text-slate-400 uppercase tracking-widest">Active LED Segments</div>
                  </div>
                </div>

                {/* Lab 6: Multiplexer Simulator */}
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                  <h3 className="font-semibold text-cyan-400 text-sm mb-2">Lab 6: 4-to-1 Mux</h3>
                  <p className="text-xs text-slate-400 mb-4">Select data line via 2-bit select lines.</p>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span>Select Lines:</span>
                      <select 
                        value={muxSel} 
                        onChange={e => setMuxSel(e.target.value)}
                        className="bg-slate-800 text-cyan-300 font-mono text-xs px-2 py-1 rounded border border-slate-700"
                      >
                        <option value="00">00 (D0)</option>
                        <option value="01">01 (D1)</option>
                        <option value="10">10 (D2)</option>
                        <option value="11">11 (D3)</option>
                      </select>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-slate-800 text-center">
                    <div className="text-xs text-slate-400 mb-1">Selected Output Y:</div>
                    <div className="text-xl font-mono font-bold text-emerald-400">
                      {muxD[parseInt(muxSel, 2)] ? '1' : '0'}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* TAB 3: POST-LAB & VIVA QUESTIONS */}
        {activeTab === 'viva' && (
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
              <h2 className="text-xl font-bold text-white mb-2 flex items-center space-x-2">
                <HelpCircle className="w-5 h-5 text-cyan-400" />
                <span>Post-Lab Exercises & Viva Voice Q&A</span>
              </h2>
              <p className="text-sm text-slate-400 mb-6">Review official lab post-lab questions and key viva voce topics for EET1211.</p>

              <div className="space-y-6">
                {LABS_DATA.map((lab) => (
                  <div key={lab.id} className="bg-slate-950 border border-slate-800 rounded-xl p-5">
                    <h3 className="text-cyan-400 font-bold text-sm mb-3 uppercase tracking-wider">{lab.title}</h3>
                    
                    <div className="space-y-4">
                      {lab.postLab.map((pl, idx) => (
                        <div key={idx} className="bg-slate-900/60 p-4 rounded-lg border border-slate-800">
                          <div className="text-sm font-semibold text-white mb-1">Q: {pl.question}</div>
                          <div className="text-xs text-slate-300 leading-relaxed"><strong className="text-cyan-400">Answer:</strong> {pl.answer}</div>
                          {pl.code && (
                            <pre className="mt-2 text-xs font-mono text-cyan-300 bg-slate-950 p-2.5 rounded border border-slate-800 overflow-x-auto">
                              {pl.code}
                            </pre>
                          )}
                        </div>
                      ))}

                      {lab.vivaQuestions.map((vq, idx) => (
                        <div key={`viva-${idx}`} className="bg-blue-950/20 p-4 rounded-lg border border-blue-900/30">
                          <div className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-1">Viva Voce</div>
                          <div className="text-sm font-medium text-white mb-1">{vq.question}</div>
                          <div className="text-xs text-slate-300"><span className="text-emerald-400 font-bold">Ans:</span> {vq.answer}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: AI VHDL TUTOR */}
        {activeTab === 'ai' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col h-[70vh]">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center space-x-3">
                <div className="bg-cyan-600/20 p-2 rounded-xl text-cyan-400 border border-cyan-500/30">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">AI VHDL Professor & Assistant</h2>
                  <p className="text-xs text-slate-400">Powered by Gemini 2.5 Flash - Ask about truth tables, boolean minimization, and timing waveforms.</p>
                </div>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-2">
              {aiChat.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-2xl rounded-2xl p-4 text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-cyan-600 text-white rounded-br-none' 
                      : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-bl-none shadow-lg'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {aiLoading && (
                <div className="flex justify-start">
                  <div className="bg-slate-950 border border-slate-800 text-cyan-400 p-4 rounded-2xl text-sm flex items-center space-x-2">
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Analyzing VHDL circuit query...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Chat Input */}
            <form onSubmit={handleAiSend} className="pt-4 border-t border-slate-800 flex items-center space-x-3">
              <input 
                type="text" 
                value={aiPrompt}
                onChange={e => setAiPrompt(e.target.value)}
                placeholder="Ask e.g., 'What is the truth table and boolean expression for a full adder?'" 
                className="flex-1 bg-slate-950 border border-slate-800 px-4 py-3 rounded-xl text-sm text-white focus:outline-none focus:border-cyan-500"
              />
              <button 
                type="submit"
                disabled={aiLoading}
                className="bg-cyan-600 hover:bg-cyan-500 text-white px-5 py-3 rounded-xl font-medium transition flex items-center space-x-2 shadow-lg shadow-cyan-600/30 disabled:opacity-50"
              >
                <span>Send</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {/* TAB 5: LAB REPORT GENERATOR */}
        {activeTab === 'report' && (
          <div className="bg-white text-slate-900 rounded-2xl p-8 shadow-2xl max-w-4xl mx-auto space-y-8 print:p-0 print:shadow-none">
            <div className="text-center border-b border-slate-200 pb-6">
              <h2 className="text-xl font-bold uppercase tracking-wide">Siksha 'O' Anusandhan (Deemed to be University)</h2>
              <h3 className="text-md font-semibold text-slate-700">Bhubaneswar-30, Odisha, India</h3>
              <h1 className="text-2xl font-extrabold text-blue-900 mt-2">Digital Logic Design Laboratory (EET1211)</h1>
              <span className="inline-block mt-2 px-3 py-1 bg-blue-100 text-blue-800 text-xs font-bold rounded-full">
                Official Laboratory Report & Cover Sheet
              </span>
            </div>

            <div className="grid grid-cols-2 gap-6 bg-slate-50 p-6 rounded-xl border border-slate-200 text-sm">
              <div><strong>Name:</strong> {student.name}</div>
              <div><strong>Registration No:</strong> {student.regNo}</div>
              <div><strong>Branch:</strong> {student.branch}</div>
              <div><strong>Section & Lab:</strong> {student.section} - EET1211</div>
              <div><strong>Date of Submission:</strong> {student.date}</div>
              <div><strong>Teacher Signature:</strong> <span className="text-emerald-700 font-bold">{student.teacherSignature}</span></div>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-slate-800 uppercase text-xs tracking-wider border-b pb-1">Completed Laboratory Experiments Summary</h4>
              <ul className="space-y-2 text-sm">
                {LABS_DATA.map((lab) => (
                  <li key={lab.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200">
                    <span className="font-medium">{lab.title}</span>
                    <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">Verified & Tested</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-slate-200 flex items-center justify-between">
              <div className="text-xs text-slate-500">
                Remarks: {student.remarks}
              </div>
              <button 
                onClick={() => window.print()}
                className="flex items-center space-x-2 bg-blue-900 hover:bg-blue-800 text-white px-6 py-2.5 rounded-xl text-sm font-semibold shadow transition print:hidden"
              >
                <Download className="w-4 h-4" />
                <span>Print / Export PDF Report</span>
              </button>
            </div>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        Digital Logic Design Laboratory (EET1211) • Siksha 'O' Anusandhan University • VHDL Design & Simulation Platform
      </footer>
    </div>
  );
}
