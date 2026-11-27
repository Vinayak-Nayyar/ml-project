import React from 'react';
import { Activity, ShieldCheck, Gauge, Clock, ChevronDown, Cpu } from 'lucide-react';
import { EngineRecord } from '../types';

interface NavbarProps {
  currentEngineId: number;
  onSelectEngine: (id: number) => void;
  engines: EngineRecord[];
  backendConnected: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentEngineId,
  onSelectEngine,
  engines,
  backendConnected
}) => {
  const currentEngine = engines.find(e => e.id === currentEngineId) || engines[0];

  return (
    <header className="h-16 bg-[#213F80] text-white border-b border-[#3159A8] px-6 flex items-center justify-between shadow-md select-none sticky top-0 z-50">
      {/* Left: Project Branding */}
      <div className="flex items-center space-x-4">
        <div className="w-10 h-10 rounded-sm bg-gradient-to-br from-[#3159A8] to-[#162B57] border border-[#C6A66B]/50 flex items-center justify-center shadow-inner">
          <Gauge className="w-5 h-5 text-[#C6A66B]" />
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <span className="font-bold tracking-wider text-base text-white">TURBOFAN RUL INTELLIGENCE</span>
            <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-[#C6A66B] text-[#213F80] font-bold">
              AEROSPACE GRADE
            </span>
          </div>
          <div className="text-xs text-[#9DB2E2] font-mono flex items-center space-x-2">
            <span>NASA C-MAPSS FD001</span>
            <span>•</span>
            <span className="text-[#F2EBDD]/80">90,000 lb Turbofan Fleet</span>
          </div>
        </div>
      </div>

      {/* Middle: Engine Selector & Operating Context */}
      <div className="hidden lg:flex items-center space-x-3 bg-[#162B57]/70 px-3.5 py-1.5 rounded border border-[#3159A8]/60">
        <Cpu className="w-4 h-4 text-[#9DB2E2]" />
        <span className="text-xs text-[#9DB2E2] uppercase font-mono">Monitored Unit:</span>
        <div className="relative">
          <select
            value={currentEngineId}
            onChange={(e) => onSelectEngine(Number(e.target.value))}
            className="appearance-none bg-[#213F80] text-white text-xs font-mono font-semibold pl-2.5 pr-7 py-1 rounded border border-[#C6A66B]/40 focus:outline-none focus:border-[#C6A66B] cursor-pointer"
          >
            {engines.map((e) => (
              <option key={e.id} value={e.id} className="bg-[#162B57] text-white">
                Engine #{String(e.id).padStart(3, '0')} (Cycle {e.max_cycle} • RUL: {Math.round(e.predicted_rul)}c)
              </option>
            ))}
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-[#C6A66B] absolute right-2 top-2 pointer-events-none" />
        </div>

        {currentEngine && (
          <div className="flex items-center space-x-2 pl-2 border-l border-[#3159A8]">
            <span className="text-[11px] text-[#F2EBDD] font-mono">
              Cycle <span className="text-[#C6A66B] font-bold">{currentEngine.max_cycle}</span>
            </span>
            <span className="text-[11px] text-[#9DB2E2] font-mono">
              Pred: <span className="text-emerald-300 font-bold">{currentEngine.predicted_rul}c</span>
            </span>
          </div>
        )}
      </div>

      {/* Right: Telemetry & Status */}
      <div className="flex items-center space-x-4">
        {/* Connection status */}
        <div className="flex items-center space-x-2 bg-[#162B57]/50 px-2.5 py-1 rounded border border-[#3159A8]/40">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-[11px] font-mono text-emerald-300 font-semibold uppercase tracking-wider">
            SYSTEM NOMINAL
          </span>
          <span className="text-[10px] text-[#9DB2E2] font-mono border-l border-[#3159A8] pl-2">
            {backendConnected ? 'FASTAPI LIVE' : 'DATA LOCAL'}
          </span>
        </div>

        {/* Timestamp */}
        <div className="hidden sm:flex items-center space-x-1.5 text-xs text-[#9DB2E2] font-mono">
          <Clock className="w-3.5 h-3.5 text-[#C6A66B]" />
          <span>2026-11-27 UTC</span>
        </div>
      </div>
    </header>
  );
};
