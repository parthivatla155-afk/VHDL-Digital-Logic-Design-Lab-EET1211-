import React from 'react';
import { Activity, GitBranch } from 'lucide-react';

interface DiagramsViewerProps {
  labId: number;
  experimentIndex: number;
}

export const DiagramsViewer: React.FC<DiagramsViewerProps> = ({ labId, experimentIndex }) => {
  const renderSchematic = () => {
    if (labId === 1) {
      return (
        <svg viewBox="0 0 400 180" className="w-full h-48 bg-slate-950 rounded-xl border border-slate-800">
          <text x="20" y="25" fill="#38bdf8" fontSize="12" fontWeight="bold">Circuit Schematic: EET1211 Basic Logic Gates</text>
          <line x1="40" y1="60" x2="100" y2="60" stroke="#94a3b8" strokeWidth="2" />
          <line x1="40" y1="120" x2="100" y2="120" stroke="#94a3b8" strokeWidth="2" />
          <text x="20" y="65" fill="#cbd5e1" fontSize="12" fontFamily="monospace">A</text>
          <text x="20" y="125" fill="#cbd5e1" fontSize="12" fontFamily="monospace">B</text>
          
          <rect x="120" y="45" width="80" height="90" rx="10" fill="#0f172a" stroke="#06b6d4" strokeWidth="2" />
          <text x="140" y="95" fill="#38bdf8" fontSize="14" fontWeight="bold">AND</text>
          
          <line x1="200" y1="90" x2="300" y2="90" stroke="#10b981" strokeWidth="2" />
          <circle cx="300" cy="90" r="4" fill="#10b981" />
          <text x="315" y="95" fill="#34d399" fontSize="12" fontFamily="monospace">Y_AND</text>
        </svg>
      );
    } else if (labId === 4) {
      return (
        <svg viewBox="0 0 440 200" className="w-full h-48 bg-slate-950 rounded-xl border border-slate-800">
          <text x="20" y="25" fill="#38bdf8" fontSize="12" fontWeight="bold">Circuit Schematic: Full Adder (Structural / Half Adders)</text>
          
          <rect x="80" y="50" width="90" height="70" rx="8" fill="#0f172a" stroke="#06b6d4" strokeWidth="2" />
          <text x="100" y="90" fill="#38bdf8" fontSize="12" fontWeight="bold">Half Adder 1</text>
          
          <rect x="220" y="80" width="90" height="70" rx="8" fill="#0f172a" stroke="#06b6d4" strokeWidth="2" />
          <text x="240" y="120" fill="#38bdf8" fontSize="12" fontWeight="bold">Half Adder 2</text>
          
          <path d="M 330 130 Q 350 145 370 130 Q 350 160 330 130 Z" fill="#0f172a" stroke="#10b981" strokeWidth="2" />
          <text x="335" y="150" fill="#10b981" fontSize="10">OR</text>

          <text x="30" y="70" fill="#cbd5e1" fontSize="10">A</text>
          <text x="30" y="100" fill="#cbd5e1" fontSize="10">B</text>
          <text x="200" y="150" fill="#cbd5e1" fontSize="10">Cin</text>
          <text x="390" y="95" fill="#34d399" fontSize="10">Sum</text>
          <text x="390" y="155" fill="#34d399" fontSize="10">Cout</text>
        </svg>
      );
    } else if (labId === 5) {
      return (
        <svg viewBox="0 0 440 200" className="w-full h-48 bg-slate-950 rounded-xl border border-slate-800">
          <text x="20" y="25" fill="#38bdf8" fontSize="12" fontWeight="bold">Circuit Schematic: 2-to-4 Binary Decoder</text>
          <rect x="140" y="40" width="160" height="130" rx="10" fill="#0f172a" stroke="#06b6d4" strokeWidth="2" />
          <text x="175" y="110" fill="#38bdf8" fontSize="14" fontWeight="bold">2-to-4 Decoder</text>
          <text x="60" y="80" fill="#cbd5e1" fontSize="11">En</text>
          <text x="60" y="120" fill="#cbd5e1" fontSize="11">Sel[1:0]</text>
          <text x="320" y="70" fill="#34d399" fontSize="11">Y[3]</text>
          <text x="320" y="100" fill="#34d399" fontSize="11">Y[2]</text>
          <text x="320" y="130" fill="#34d399" fontSize="11">Y[1]</text>
          <text x="320" y="160" fill="#34d399" fontSize="11">Y[0]</text>
        </svg>
      );
    } else if (labId === 6) {
      return (
        <svg viewBox="0 0 440 200" className="w-full h-48 bg-slate-950 rounded-xl border border-slate-800">
          <text x="20" y="25" fill="#38bdf8" fontSize="12" fontWeight="bold">Circuit Schematic: 4-to-1 Multiplexer</text>
          <polygon points="140,40 300,70 300,150 140,180" fill="#0f172a" stroke="#06b6d4" strokeWidth="2" />
          <text x="180" y="115" fill="#38bdf8" fontSize="14" fontWeight="bold">4-to-1 MUX</text>
          <text x="60" y="60" fill="#cbd5e1" fontSize="10">D0</text>
          <text x="60" y="90" fill="#cbd5e1" fontSize="10">D1</text>
          <text x="60" y="120" fill="#cbd5e1" fontSize="10">D2</text>
          <text x="60" y="150" fill="#cbd5e1" fontSize="10">D3</text>
          <text x="315" y="115" fill="#34d399" fontSize="11">Y</text>
        </svg>
      );
    } else {
      return (
        <svg viewBox="0 0 400 180" className="w-full h-48 bg-slate-950 rounded-xl border border-slate-800">
          <text x="20" y="25" fill="#38bdf8" fontSize="12" fontWeight="bold">Circuit Schematic Block Diagram</text>
          <rect x="120" y="50" width="160" height="90" rx="10" fill="#0f172a" stroke="#06b6d4" strokeWidth="2" />
          <text x="160" y="100" fill="#38bdf8" fontSize="14" fontWeight="bold">Combinational Logic</text>
          <text x="50" y="80" fill="#cbd5e1" fontSize="11">Inputs</text>
          <text x="310" y="95" fill="#34d399" fontSize="11">Outputs</text>
        </svg>
      );
    }
  };

  const renderTimingWaveform = () => {
    return (
      <svg viewBox="0 0 500 160" className="w-full h-48 bg-slate-950 rounded-xl border border-slate-800">
        <text x="20" y="20" fill="#c084fc" fontSize="12" fontWeight="bold">Timing Simulation Waveform (ModelSim / GHDL Preview)</text>
        
        <line x1="80" y1="130" x2="480" y2="130" stroke="#475569" strokeWidth="1.5" />
        <text x="120" y="145" fill="#64748b" fontSize="10">10ns</text>
        <text x="220" y="145" fill="#64748b" fontSize="10">20ns</text>
        <text x="320" y="145" fill="#64748b" fontSize="10">30ns</text>
        <text x="420" y="145" fill="#64748b" fontSize="10">40ns</text>

        <text x="20" y="55" fill="#38bdf8" fontSize="11" fontFamily="monospace">Signal A</text>
        <path d="M 80 60 L 170 60 L 170 40 L 370 40 L 370 60 L 480 60" fill="none" stroke="#38bdf8" strokeWidth="2" />

        <text x="20" y="85" fill="#38bdf8" fontSize="11" fontFamily="monospace">Signal B</text>
        <path d="M 80 90 L 270 90 L 270 70 L 480 70" fill="none" stroke="#38bdf8" strokeWidth="2" />

        <text x="20" y="115" fill="#34d399" fontSize="11" fontFamily="monospace">Output Y</text>
        <path d="M 80 120 L 270 120 L 270 100 L 370 100 L 370 120 L 480 120" fill="none" stroke="#34d399" strokeWidth="2" />
      </svg>
    );
  };

  return (
    <div className="space-y-4 my-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <div className="text-xs uppercase tracking-wider text-cyan-400 font-semibold mb-2 flex items-center space-x-1">
            <GitBranch className="w-4 h-4" />
            <span>Circuit & Schematic Diagram</span>
          </div>
          {renderSchematic()}
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-purple-400 font-semibold mb-2 flex items-center space-x-1">
            <Activity className="w-4 h-4" />
            <span>Timing Diagram Waveform</span>
          </div>
          {renderTimingWaveform()}
        </div>
      </div>
    </div>
  );
};
