import React, { useState } from 'react';
import {
  Workflow,
  Database,
  CheckCheck,
  Filter,
  Sparkles,
  Target,
  Split,
  Cpu,
  Trophy,
  ArrowRight,
  Info,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

interface PipelineStep {
  step: string;
  num: string;
  title: string;
  summary: string;
  details: string[];
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
}

const PIPELINE_STEPS: PipelineStep[] = [
  {
    step: '01',
    num: '01',
    title: 'DATA COLLECTION',
    summary: 'NASA C-MAPSS FD001 benchmark simulation of 90,000 lb-thrust turbofan engine.',
    details: [
      '100 run-to-failure train turbofans (20,631 records).',
      '100 censored test turbofans (13,096 records).',
      'Single sea-level operating condition; single fault mode: HPC degradation.',
      'Parsed raw text records into a structured 26-column telemetry schema.'
    ],
    icon: Database,
    accentColor: '#213F80'
  },
  {
    step: '02',
    num: '02',
    title: 'DATA VALIDATION',
    summary: 'Strict schema, physical unit, range, and integrity audits upon load.',
    details: [
      'Zero missing values confirmed across 33,727 total records.',
      'Zero duplicate rows or duplicate cycle indices per unit.',
      'Channel range checks: temperatures in Rankine (°R), pressures in psia, speeds in rpm.',
      'Strict leakage barrier established: random_state=42 fixed.'
    ],
    icon: CheckCheck,
    accentColor: '#3159A8'
  },
  {
    step: '03',
    num: '03',
    title: 'FEATURE SELECTION',
    summary: 'Variance threshold filter of 1e-5 prunes uninformative sensor channels.',
    details: [
      'Evaluated variance across all 21 sensor channels.',
      'Removed 7 zero-variance channels: sensors 1, 5, 6, 10, 16, 18, 19.',
      'Excluded all 3 operational settings (constant sea-level condition).',
      '14 high-information channels retained (LPC/HPC/LPT temperatures, pressures, speeds, bleeds).'
    ],
    icon: Filter,
    accentColor: '#C6A66B'
  },
  {
    step: '04',
    num: '04',
    title: 'FEATURE ENGINEERING',
    summary: 'Formulated 15-input baseline and 43-input temporal history feature sets.',
    details: [
      '15 Baseline Inputs: 1 cycle index + 14 instantaneous sensor readings.',
      '43 History Set (-H): 1 cycle + 14 readings + 14 trailing 10-cycle means + 14 deltas from start.',
      'Backward-looking only: strictly utilizes observations available up to current cycle.',
      'StandardScaler fitted only on training folds for Linear Regression and MLP.'
    ],
    icon: Sparkles,
    accentColor: '#3D8069'
  },
  {
    step: '05',
    num: '05',
    title: 'RUL TARGET GENERATION',
    summary: 'RUL target computation with piece-wise linear plateau capping at 125 cycles.',
    details: [
      'Raw RUL = final cycle minus current cycle.',
      'Training label capped at 125 cycles (established aerospace literature convention).',
      'Reflects physical reality: component wear does not manifest until early life margin degrades.',
      'Crucial: NASA test evaluation scoring always uses true raw RUL.'
    ],
    icon: Target,
    accentColor: '#C94C45'
  },
  {
    step: '06',
    num: '06',
    title: 'VALIDATION SCHEME',
    summary: '5-Fold GroupKFold cross-validation grouped strictly by engine ID.',
    details: [
      'Engines partitioned into 5 balanced groups (~20 engines per fold).',
      'No flight records from the same engine ever leak into both training and validation.',
      'All scalers and rolling features computed strictly within fold boundaries.',
      'Ensemble models evaluated using nested cross-validation (8.36 nested CV MAE).'
    ],
    icon: Split,
    accentColor: '#213F80'
  },
  {
    step: '07',
    num: '07',
    title: 'MODEL TRAINING',
    summary: '11 individual algorithms across 2 feature regimes + 3 ensembling strategies.',
    details: [
      'Linear (LR, LR-H) and Neural (MLP, MLP-H with 64-32 layers).',
      'Bagged Trees (Random Forest, ExtraTrees, ExtraTrees-H).',
      'Boosted Trees (XGBoost, XGBoost-H, LightGBM, LightGBM-H).',
      '3 Ensembles: Simple Averaging, Stacking, and Proposed Non-Negative Weighted Averaging.'
    ],
    icon: Cpu,
    accentColor: '#3159A8'
  },
  {
    step: '08',
    num: '08',
    title: 'FINAL NASA EVALUATION',
    summary: 'Frozen inference pipeline evaluated against 100 unseen NASA test engines.',
    details: [
      'Single test prediction per engine at its final observed operational cycle.',
      'Weighted Averaging achieves benchmark 9.80 cycles MAE and 13.51 cycles RMSE.',
      '83% of test fleet within ±20 cycles; 64% within tight ±10 cycles.',
      'NASA PHM Score: 268 (punishing late uninspected failures).'
    ],
    icon: Trophy,
    accentColor: '#C6A66B'
  }
];

export const MethodologyView: React.FC = () => {
  const [selectedStep, setSelectedStep] = useState<string>('04');

  const currentStep = PIPELINE_STEPS.find(s => s.step === selectedStep) || PIPELINE_STEPS[3];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-5 rounded border border-[#E5E7EB] shadow-xs">
        <div className="flex items-center space-x-2 mb-1">
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#213F80] text-white font-bold">
            RESEARCH ARCHITECTURE
          </span>
          <span className="text-xs text-[#737B86] font-mono">End-to-End ML Pipeline</span>
        </div>
        <h2 className="text-xl font-bold font-mono text-[#213F80]">
          8-Stage Predictive Maintenance Machine Learning Pipeline
        </h2>
        <p className="text-xs text-[#737B86] mt-0.5">
          Methodological progression from raw NASA sensor stream acquisition through variance filtering,
          temporal feature engineering, target plateau capping, and multi-model ensemble synthesis.
        </p>
      </div>

      {/* INTERACTIVE 8-STEP PIPELINE CARDS */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-2.5">
        {PIPELINE_STEPS.map((s) => {
          const Icon = s.icon;
          const isSelected = selectedStep === s.step;
          return (
            <button
              key={s.step}
              onClick={() => setSelectedStep(s.step)}
              className={`p-3 rounded text-left transition-all duration-150 border cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'bg-[#213F80] text-white border-[#C6A66B] shadow-md ring-2 ring-[#C6A66B]/30'
                  : 'bg-white hover:bg-[#F2EBDD]/50 text-[#202631] border-[#E5E7EB]'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span
                  className={`text-[11px] font-mono font-bold px-1.5 py-0.2 rounded ${
                    isSelected ? 'bg-[#C6A66B] text-[#162B57]' : 'bg-gray-100 text-[#737B86]'
                  }`}
                >
                  {s.num}
                </span>
                <Icon
                  className={`w-3.5 h-3.5 ${
                    isSelected ? 'text-[#C6A66B]' : 'text-[#737B86]'
                  }`}
                />
              </div>
              <div className="text-xs font-mono font-bold uppercase truncate">{s.title}</div>
            </button>
          );
        })}
      </div>

      {/* SELECTED STEP DETAIL CARD */}
      <div className="bg-white p-6 rounded border border-[#E5E7EB] shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-gray-100 mb-4 gap-2">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded bg-[#213F80] text-white flex items-center justify-center font-mono font-bold text-sm shadow-inner">
              {currentStep.num}
            </div>
            <div>
              <h3 className="text-base font-bold font-mono text-[#213F80]">
                Stage {currentStep.num}: {currentStep.title}
              </h3>
              <p className="text-xs text-[#737B86]">{currentStep.summary}</p>
            </div>
          </div>
          <span className="text-xs font-mono text-[#A48348] font-bold bg-[#F2EBDD] px-2.5 py-1 rounded border border-[#C6A66B]/40">
            Validated Architecture
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentStep.details.map((detail, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded bg-[#F7F7F4] border border-[#E5E7EB] flex items-start space-x-3"
            >
              <div className="w-5 h-5 rounded-full bg-[#213F80]/10 text-[#213F80] flex items-center justify-center shrink-0 mt-0.5 font-mono text-xs font-bold">
                {idx + 1}
              </div>
              <p className="text-xs font-mono text-[#202631] leading-relaxed">{detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FEATURE ENGINEERING DEEP-DIVE: 15 BASELINE VS 43 HISTORY SET */}
      <div className="bg-white p-6 rounded border border-[#E5E7EB] shadow-xs">
        <div className="pb-3 border-b border-gray-100 mb-4">
          <h3 className="text-sm font-bold text-[#213F80] font-mono uppercase tracking-wider flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-[#C6A66B]" />
            <span>Feature Engineering Deep Dive: 15 Baseline vs 43 History Inputs</span>
          </h3>
          <p className="text-xs text-[#737B86]">
            Why the 43 history feature set (-H models) is the single biggest architectural driver of accuracy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 15 Baseline Inputs Card */}
          <div className="p-5 rounded bg-[#F7F7F4] border border-[#E5E7EB] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold font-mono text-[#213F80] uppercase">
                15 Baseline Inputs (Static Snapshot)
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-gray-200 text-[#202631] font-bold">
                13.58–17.73 MAE
              </span>
            </div>
            <p className="text-xs text-[#737B86] leading-relaxed">
              Used by baseline algorithms: LR, RF, XGBoost, LightGBM, ExtraTrees, MLP.
            </p>

            <div className="space-y-2 font-mono text-xs">
              <div className="p-2.5 bg-white rounded border border-[#E5E7EB] flex items-center justify-between">
                <span className="text-[#202631] font-semibold">Cycle Index</span>
                <span className="text-[#737B86]">1 feature (time progression)</span>
              </div>
              <div className="p-2.5 bg-white rounded border border-[#E5E7EB] flex items-center justify-between">
                <span className="text-[#202631] font-semibold">14 Retained Sensor Readings</span>
                <span className="text-[#737B86]">Instantaneous values at cycle t</span>
              </div>
            </div>

            <div className="text-[11px] text-[#737B86] italic pt-2 border-t border-gray-200">
              Limitation: Sensor snapshots contain noise; an isolated high temperature cannot distinguish
              an operational surge from progressive HPC wear.
            </div>
          </div>

          {/* 43 History Inputs Card */}
          <div className="p-5 rounded bg-gradient-to-br from-[#F2EBDD]/80 to-white border-2 border-[#C6A66B] space-y-3 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold font-mono text-[#213F80] uppercase flex items-center space-x-1.5">
                <Trophy className="w-3.5 h-3.5 text-[#C6A66B]" />
                <span>43 History Inputs (Temporal Set -H)</span>
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#C6A66B] text-[#162B57] font-bold">
                10.01–10.08 MAE
              </span>
            </div>
            <p className="text-xs text-[#202631] leading-relaxed">
              Used by -H models: XGBoost-H, LightGBM-H, ExtraTrees-H, LR-H, MLP-H.
            </p>

            <div className="space-y-2 font-mono text-xs">
              <div className="p-2.5 bg-white rounded border border-[#C6A66B]/50 flex items-center justify-between">
                <span className="text-[#213F80] font-semibold">1 Cycle Index</span>
                <span className="text-[#737B86]">Current elapsed cycles</span>
              </div>
              <div className="p-2.5 bg-white rounded border border-[#C6A66B]/50 flex items-center justify-between">
                <span className="text-[#213F80] font-semibold">14 Instantaneous Readings</span>
                <span className="text-[#737B86]">Current sensor values s_t</span>
              </div>
              <div className="p-2.5 bg-white rounded border border-[#C6A66B]/50 flex items-center justify-between">
                <span className="text-[#213F80] font-semibold">14 Trailing 10-Cycle Means</span>
                <span className="text-[#3159A8] font-bold">Rolling window (past data only)</span>
              </div>
              <div className="p-2.5 bg-white rounded border border-[#C6A66B]/50 flex items-center justify-between">
                <span className="text-[#213F80] font-semibold">14 Deltas Since Start</span>
                <span className="text-[#C6A66B] font-bold">s_current − s_initial</span>
              </div>
            </div>

            <div className="text-[11px] text-[#202631] font-semibold pt-2 border-t border-[#C6A66B]/40 flex items-center space-x-1 text-[#3D8069]">
              <CheckCheck className="w-3.5 h-3.5" />
              <span>Strict temporal causality: Uses information available up to current cycle only.</span>
            </div>
          </div>
        </div>
      </div>

      {/* TARGET CAPPING EXPLANATION: 125 CYCLE THRESHOLD */}
      <div className="bg-[#162B57] text-white p-5 rounded border border-[#213F80] shadow-sm">
        <div className="flex items-center space-x-2 text-[#C6A66B] font-mono font-bold text-xs uppercase mb-2">
          <Target className="w-4 h-4" />
          <span>Piece-Wise Linear Degradation: 125-Cycle Plateau Target</span>
        </div>
        <p className="text-xs text-[#F2EBDD] leading-relaxed mb-3">
          Turbofan engines operate for tens or hundreds of cycles before physical micro-cracking and tip wear begin
          in the High-Pressure Compressor. During this initial healthy regime, sensor readings fluctuate purely due to noise.
          Attempting to fit a straight line from failure (RUL = 0) back to initial delivery (RUL = 300) forces models to
          hallucinate non-existent degradation.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
          <div className="p-3 bg-[#213F80] rounded border border-[#3159A8]">
            <span className="text-[10px] text-[#9DB2E2] block">Initial Healthy State</span>
            <span className="font-bold text-white text-sm">Target Capped at 125</span>
            <span className="text-[10px] text-[#9DB2E2] block mt-0.5">Eliminates noise fitting</span>
          </div>
          <div className="p-3 bg-[#213F80] rounded border border-[#3159A8]">
            <span className="text-[10px] text-[#9DB2E2] block">Accelerated Wear Phase</span>
            <span className="font-bold text-[#C6A66B] text-sm">Linear Descent &lt; 125</span>
            <span className="text-[10px] text-[#9DB2E2] block mt-0.5">Captures HPC decay slope</span>
          </div>
          <div className="p-3 bg-[#213F80] rounded border border-[#3159A8]">
            <span className="text-[10px] text-[#9DB2E2] block">NASA Test Protocol</span>
            <span className="font-bold text-emerald-300 text-sm">Raw Uncapped Scoring</span>
            <span className="text-[10px] text-[#9DB2E2] block mt-0.5">Zero artificial inflation</span>
          </div>
        </div>
      </div>
    </div>
  );
};
