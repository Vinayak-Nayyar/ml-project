import React from 'react';
import {
  Info,
  Award,
  GraduationCap,
  Layers,
  Database,
  ShieldCheck,
  FileText,
  ExternalLink,
  Code2
} from 'lucide-react';
import { TurbofanDataset } from '../types';

interface AboutViewProps {
  data: TurbofanDataset;
}

export const AboutView: React.FC<AboutViewProps> = ({ data }) => {
  const { summary } = data;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#213F80] via-[#2A4FA6] to-[#162B57] text-white p-6 rounded shadow-sm border border-[#3159A8] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#C6A66B] text-[#213F80] font-bold">
              PROJECT DOSSIER
            </span>
            <span className="text-xs text-[#9DB2E2] font-mono">Academic & Industrial Documentation</span>
          </div>
          <h2 className="text-2xl font-bold font-mono text-[#F2EBDD]">
            {summary.project_title}
          </h2>
          <p className="text-xs text-[#9DB2E2] mt-0.5">{summary.sub_title}</p>
        </div>

        <div className="p-3 bg-[#162B57]/70 rounded border border-[#C6A66B]/40 text-xs font-mono shrink-0">
          <div className="text-[#C6A66B] font-bold">Lead Researcher:</div>
          <div className="text-white font-semibold text-sm">{summary.author}</div>
          <div className="text-[#9DB2E2] text-[11px] mt-0.5">Advisor: {summary.advisor}</div>
        </div>
      </div>

      {/* Grid: Academic Attribution & NASA C-MAPSS Specifications */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Project Attribution */}
        <div className="bg-white p-5 rounded border border-[#E5E7EB] shadow-xs space-y-4">
          <h3 className="text-xs font-bold text-[#213F80] font-mono uppercase tracking-wider flex items-center space-x-2">
            <GraduationCap className="w-4 h-4 text-[#C6A66B]" />
            <span>Project Submission & Academic Details</span>
          </h3>

          <div className="p-4 bg-[#F7F7F4] rounded border border-[#E5E7EB] space-y-2 text-xs font-mono">
            <div className="flex justify-between pb-2 border-b border-gray-200">
              <span className="text-[#737B86]">Student Author:</span>
              <span className="text-[#202631] font-bold">Vinayak Nayyar (1024030924)</span>
            </div>
            <div className="flex justify-between pb-2 border-b border-gray-200">
              <span className="text-[#737B86]">Faculty Advisor:</span>
              <span className="text-[#202631] font-bold">Dr. Manisha Panjeta</span>
            </div>
            <div className="flex justify-between pb-2 border-b border-gray-200">
              <span className="text-[#737B86]">Domain Focus:</span>
              <span className="text-[#213F80] font-semibold">Aerospace Predictive Maintenance & Prognostics</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#737B86]">Primary Benchmark:</span>
              <span className="text-[#C6A66B] font-bold">9.80 cycles MAE on 100 NASA Test Engines</span>
            </div>
          </div>

          <p className="text-xs text-[#202631] leading-relaxed">
            This interactive aerospace control platform serves as the production-ready demonstration
            of the underlying machine learning models, validating that complex ensemble learning and
            temporal feature engineering can be rendered transparently for certified aerospace operations.
          </p>
        </div>

        {/* NASA C-MAPSS FD001 Dataset Specs */}
        <div className="bg-white p-5 rounded border border-[#E5E7EB] shadow-xs space-y-4">
          <h3 className="text-xs font-bold text-[#213F80] font-mono uppercase tracking-wider flex items-center space-x-2">
            <Database className="w-4 h-4 text-[#3159A8]" />
            <span>NASA C-MAPSS FD001 Dataset Parameters</span>
          </h3>

          <div className="grid grid-cols-2 gap-3 text-xs font-mono">
            <div className="p-3 bg-[#F7F7F4] rounded border border-[#E5E7EB]">
              <span className="text-[10px] text-[#737B86] block">Train Fleet (Run-to-Failure)</span>
              <span className="text-lg font-bold text-[#213F80]">100 Units</span>
              <span className="text-[10px] text-[#737B86] block">20,631 total records</span>
            </div>
            <div className="p-3 bg-[#F7F7F4] rounded border border-[#E5E7EB]">
              <span className="text-[10px] text-[#737B86] block">Test Fleet (Censored)</span>
              <span className="text-lg font-bold text-[#213F80]">100 Units</span>
              <span className="text-[10px] text-[#737B86] block">13,096 total records</span>
            </div>
            <div className="p-3 bg-[#F7F7F4] rounded border border-[#E5E7EB]">
              <span className="text-[10px] text-[#737B86] block">Operating Regimes</span>
              <span className="text-base font-bold text-[#202631]">Sea Level (1)</span>
              <span className="text-[10px] text-[#737B86] block">Constant ambient cond.</span>
            </div>
            <div className="p-3 bg-[#F7F7F4] rounded border border-[#E5E7EB]">
              <span className="text-[10px] text-[#737B86] block">Fault Injection</span>
              <span className="text-base font-bold text-[#A48348]">HPC Degradation</span>
              <span className="text-[10px] text-[#737B86] block">Efficiency & flow decay</span>
            </div>
          </div>

          <p className="text-xs text-[#737B86] leading-relaxed">
            Generated using the Commercial Modular Aero-Propulsion System Simulation (C-MAPSS) simulator
            developed by the Prognostics Center of Excellence (PCoE) at NASA Ames Research Center.
          </p>
        </div>
      </div>

      {/* Software & ML Engineering Stack */}
      <div className="bg-white p-5 rounded border border-[#E5E7EB] shadow-xs space-y-4">
        <h3 className="text-xs font-bold text-[#213F80] font-mono uppercase tracking-wider flex items-center space-x-2">
          <Code2 className="w-4 h-4 text-[#213F80]" />
          <span>Full-Stack Engineering & Data Science Stack</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs font-mono">
          <div className="p-3 bg-[#F7F7F4] rounded border border-[#E5E7EB]">
            <span className="font-bold text-[#213F80] block mb-1">Machine Learning</span>
            <ul className="text-[#737B86] space-y-0.5 text-[11px]">
              <li>• Python 3.10+ / 3.14</li>
              <li>• scikit-learn 1.7.2</li>
              <li>• XGBoost 3.2.0</li>
              <li>• LightGBM 4.7.0</li>
            </ul>
          </div>

          <div className="p-3 bg-[#F7F7F4] rounded border border-[#E5E7EB]">
            <span className="font-bold text-[#213F80] block mb-1">Frontend Engineering</span>
            <ul className="text-[#737B86] space-y-0.5 text-[11px]">
              <li>• React 19 + TypeScript</li>
              <li>• Vite 8 Build Tooling</li>
              <li>• Tailwind CSS v4</li>
              <li>• Lucide Aerospace Icons</li>
            </ul>
          </div>

          <div className="p-3 bg-[#F7F7F4] rounded border border-[#E5E7EB]">
            <span className="font-bold text-[#213F80] block mb-1">Telemetry & Viz</span>
            <ul className="text-[#737B86] space-y-0.5 text-[11px]">
              <li>• Recharts 3.11 Data Viz</li>
              <li>• Vector SVG Turbofan</li>
              <li>• Real FD001 Telemetry</li>
              <li>• Precision Matrix Heatmaps</li>
            </ul>
          </div>

          <div className="p-3 bg-[#F7F7F4] rounded border border-[#E5E7EB]">
            <span className="font-bold text-[#213F80] block mb-1">Backend & API</span>
            <ul className="text-[#737B86] space-y-0.5 text-[11px]">
              <li>• FastAPI 0.141</li>
              <li>• Uvicorn ASGI Server</li>
              <li>• CORS Telemetry Bridge</li>
              <li>• Resilient Offline Fallback</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
