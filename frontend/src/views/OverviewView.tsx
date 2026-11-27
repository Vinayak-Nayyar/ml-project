import React from 'react';
import {
  Trophy,
  Target,
  CheckCircle2,
  TrendingDown,
  Layers,
  ArrowRight,
  ShieldAlert,
  BarChart2,
  Cpu,
  Info
} from 'lucide-react';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  Line,
  ReferenceLine
} from 'recharts';
import { TurbofanDataset, ViewTab } from '../types';
import { TurbofanSchematic } from '../components/TurbofanSchematic';

interface OverviewViewProps {
  data: TurbofanDataset;
  currentEngineId: number;
  onSelectEngine: (id: number) => void;
  onNavigate: (tab: ViewTab) => void;
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  data,
  currentEngineId,
  onSelectEngine,
  onNavigate
}) => {
  const currentEngine = data.engines.find(e => e.id === currentEngineId) || data.engines[0];

  // Prepare scatter data for Actual vs Predicted
  const scatterData = data.engines.map(e => ({
    actual: e.actual_rul,
    predicted: e.predicted_rul,
    id: e.id,
    error: e.error,
    stage: e.degradation_stage
  }));

  // RUL distribution bins
  const rulBins = [
    { range: '0–25c (Critical)', count: data.engines.filter(e => e.predicted_rul <= 25).length, color: '#C94C45' },
    { range: '26–50c (Watch)', count: data.engines.filter(e => e.predicted_rul > 25 && e.predicted_rul <= 50).length, color: '#C6A66B' },
    { range: '51–100c (Nominal)', count: data.engines.filter(e => e.predicted_rul > 50 && e.predicted_rul <= 100).length, color: '#3159A8' },
    { range: '101+c (Early Life)', count: data.engines.filter(e => e.predicted_rul > 100).length, color: '#213F80' },
  ];

  // Top 5 models preview
  const topModels = data.models.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Platform Title Banner */}
      <div className="bg-gradient-to-r from-[#213F80] via-[#2D52A0] to-[#162B57] text-white p-6 rounded shadow-sm border border-[#3159A8]/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#C6A66B] text-[#213F80] font-bold">
              FLIGHT READINESS BENCHMARK
            </span>
            <span className="text-xs text-[#9DB2E2] font-mono">NASA Ames Prognostics Center of Excellence</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#F2EBDD]">
            Turbofan Remaining Useful Life (RUL) Intelligence
          </h1>
          <p className="text-xs text-[#9DB2E2] max-w-2xl mt-1 leading-relaxed">
            Aerospace predictive maintenance platform for C-MAPSS FD001 fleet. Evaluating 100 test turbofans
            under progressive High-Pressure Compressor (HPC) thermal-mechanical degradation.
          </p>
        </div>

        <div className="flex items-center space-x-3 shrink-0">
          <button
            onClick={() => onNavigate('prediction')}
            className="px-4 py-2 bg-[#C6A66B] hover:bg-[#D4AF37] text-[#213F80] font-bold text-xs rounded font-mono shadow-sm transition-colors flex items-center space-x-1.5 cursor-pointer"
          >
            <span>Run Prediction</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onNavigate('performance')}
            className="px-4 py-2 bg-[#162B57] hover:bg-[#213F80] text-white border border-[#9DB2E2]/30 text-xs rounded font-mono transition-colors flex items-center space-x-1.5 cursor-pointer"
          >
            <BarChart2 className="w-3.5 h-3.5 text-[#C6A66B]" />
            <span>Benchmark Models</span>
          </button>
        </div>
      </div>

      {/* TOP-LEVEL ACTUAL RESEARCH KPI CARDS */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
        {/* Card 1: 100 Test Engines */}
        <div className="bg-white p-4 rounded border border-[#E5E7EB] shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-[#737B86] font-mono">
            <span>NASA Test Fleet</span>
            <Cpu className="w-4 h-4 text-[#213F80]" />
          </div>
          <div className="my-2">
            <div className="text-2xl font-bold font-mono text-[#213F80]">100</div>
            <div className="text-[11px] text-[#737B86]">Unseen test engines</div>
          </div>
          <div className="text-[10px] text-[#202631] font-mono pt-2 border-t border-gray-100">
            Censored run-to-failure
          </div>
        </div>

        {/* Card 2: 9.80 MAE - PROMINENT HERO CARD */}
        <div className="bg-gradient-to-br from-[#213F80] to-[#162B57] text-white p-4 rounded border-2 border-[#C6A66B] shadow-md flex flex-col justify-between col-span-2 sm:col-span-1 ring-2 ring-[#C6A66B]/20">
          <div className="flex items-center justify-between text-xs text-[#C6A66B] font-mono">
            <span className="font-bold flex items-center space-x-1">
              <Trophy className="w-3.5 h-3.5" />
              <span>PROPOSED ENSEMBLE</span>
            </span>
            <span className="text-[9px] bg-[#C6A66B] text-[#162B57] px-1.5 py-0.2 rounded font-bold">
              BEST MAE
            </span>
          </div>
          <div className="my-1.5">
            <div className="text-3xl font-extrabold font-mono text-white tracking-tight flex items-baseline space-x-1">
              <span>9.80</span>
              <span className="text-xs font-normal text-[#C6A66B]">cycles</span>
            </div>
            <div className="text-[11px] text-[#F2EBDD]/90 font-medium">Weighted-Average Test MAE</div>
          </div>
          <div className="text-[10px] text-[#9DB2E2] font-mono pt-1.5 border-t border-[#3159A8]">
            LightGBM-H + ET-H + XGB-H
          </div>
        </div>

        {/* Card 3: 13.51 RMSE */}
        <div className="bg-white p-4 rounded border border-[#E5E7EB] shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-[#737B86] font-mono">
            <span>Test RMSE</span>
            <Target className="w-4 h-4 text-[#3159A8]" />
          </div>
          <div className="my-2">
            <div className="text-2xl font-bold font-mono text-[#213F80]">13.51</div>
            <div className="text-[11px] text-[#737B86]">Root Mean Square Error</div>
          </div>
          <div className="text-[10px] text-[#3D8069] font-mono pt-2 border-t border-gray-100 font-semibold">
            Stacking: 13.50 cycles
          </div>
        </div>

        {/* Card 4: 0.894 R² */}
        <div className="bg-white p-4 rounded border border-[#E5E7EB] shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-[#737B86] font-mono">
            <span>Explained Variance</span>
            <TrendingDown className="w-4 h-4 text-[#3D8069]" />
          </div>
          <div className="my-2">
            <div className="text-2xl font-bold font-mono text-[#213F80]">0.894</div>
            <div className="text-[11px] text-[#737B86]">Test R² Score</div>
          </div>
          <div className="text-[10px] text-[#737B86] font-mono pt-2 border-t border-gray-100">
            Baseline LR: 0.706 R²
          </div>
        </div>

        {/* Card 5: 83% Within ±20 Cycles */}
        <div className="bg-white p-4 rounded border border-[#E5E7EB] shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-[#737B86] font-mono">
            <span>Operational Band</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="my-2">
            <div className="text-2xl font-bold font-mono text-emerald-700">83%</div>
            <div className="text-[11px] text-[#737B86]">Within ±20 cycles</div>
          </div>
          <div className="text-[10px] text-[#737B86] font-mono pt-2 border-t border-gray-100">
            Maintenance planning window
          </div>
        </div>

        {/* Card 6: 64% Within ±10 Cycles */}
        <div className="bg-white p-4 rounded border border-[#E5E7EB] shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-[#737B86] font-mono">
            <span>Tight Precision</span>
            <ShieldAlert className="w-4 h-4 text-[#A48348]" />
          </div>
          <div className="my-2">
            <div className="text-2xl font-bold font-mono text-[#A48348]">64%</div>
            <div className="text-[11px] text-[#737B86]">Within ±10 cycles</div>
          </div>
          <div className="text-[10px] text-[#737B86] font-mono pt-2 border-t border-gray-100">
            Industry lead threshold
          </div>
        </div>
      </div>

      {/* CENTRAL TURBOFAN ENGINE HEALTH VISUALIZATION */}
      <TurbofanSchematic engine={currentEngine} />

      {/* ADDITIONAL OVERVIEW CHARTS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Actual vs Predicted Scatter Preview (7 Cols) */}
        <div className="lg:col-span-7 bg-white p-5 rounded border border-[#E5E7EB] shadow-xs">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-4">
            <div>
              <h2 className="text-sm font-bold text-[#213F80] font-mono uppercase tracking-wider">
                Actual vs Predicted RUL (100 NASA Test Engines)
              </h2>
              <p className="text-xs text-[#737B86]">
                Weighted-average ensemble predictions vs NASA ground truth (Diagonal = Ideal)
              </p>
            </div>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">
              83% in ±20 band
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 10, right: 20, bottom: 20, left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
                <XAxis
                  type="number"
                  dataKey="actual"
                  name="Actual RUL"
                  unit="c"
                  domain={[0, 150]}
                  tick={{ fontSize: 11, fill: '#737B86' }}
                  label={{ value: 'Actual RUL (cycles)', position: 'insideBottom', offset: -10, fontSize: 11, fill: '#737B86' }}
                />
                <YAxis
                  type="number"
                  dataKey="predicted"
                  name="Predicted RUL"
                  unit="c"
                  domain={[0, 150]}
                  tick={{ fontSize: 11, fill: '#737B86' }}
                  label={{ value: 'Predicted RUL (cycles)', angle: -90, position: 'insideLeft', fontSize: 11, fill: '#737B86' }}
                />
                <Tooltip
                  cursor={{ strokeDasharray: '3 3' }}
                  content={({ payload }) => {
                    if (payload && payload.length) {
                      const d = payload[0].payload;
                      return (
                        <div className="bg-[#162B57] text-white p-2.5 rounded border border-[#C6A66B]/50 shadow-md text-xs font-mono">
                          <div className="font-bold text-[#C6A66B]">Engine #{d.id}</div>
                          <div>Actual: {d.actual} cycles</div>
                          <div>Predicted: {d.predicted} cycles</div>
                          <div className={Math.abs(d.error) <= 10 ? 'text-emerald-300' : Math.abs(d.error) <= 20 ? 'text-amber-300' : 'text-red-300'}>
                            Error: {d.error > 0 ? `+${d.error}` : d.error} cycles
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <ReferenceLine x={0} y={0} stroke="#C6A66B" strokeWidth={1.5} />
                <Scatter
                  name="Engines"
                  data={scatterData}
                  fill="#213F80"
                  shape={(props: any) => {
                    const { cx, cy, payload } = props;
                    const isSelected = payload.id === currentEngineId;
                    const err = Math.abs(payload.error);
                    const color = isSelected ? '#C6A66B' : err <= 10 ? '#3D8069' : err <= 20 ? '#213F80' : '#C94C45';
                    return (
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isSelected ? 6 : 3.5}
                        fill={color}
                        stroke={isSelected ? '#162B57' : '#FFFFFF'}
                        strokeWidth={isSelected ? 2 : 0.8}
                        className="cursor-pointer transition-all hover:scale-125"
                        onClick={() => onSelectEngine(payload.id)}
                      />
                    );
                  }}
                />
              </ScatterChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-3 flex items-center justify-between text-[11px] text-[#737B86] font-mono border-t border-gray-100 pt-2">
            <div className="flex items-center space-x-3">
              <span className="flex items-center space-x-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#3D8069]"></span>
                <span>±10c (64%)</span>
              </span>
              <span className="flex items-center space-x-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#213F80]"></span>
                <span>±20c (83%)</span>
              </span>
              <span className="flex items-center space-x-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#C94C45]"></span>
                <span>&gt;20c (17%)</span>
              </span>
            </div>
            <button
              onClick={() => onNavigate('performance')}
              className="text-[#213F80] hover:text-[#C6A66B] font-semibold flex items-center space-x-1 cursor-pointer"
            >
              <span>Full Analysis</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Right Column: RUL Distribution & Ensemble Status (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          {/* RUL Distribution Histogram */}
          <div className="bg-white p-5 rounded border border-[#E5E7EB] shadow-xs">
            <h3 className="text-sm font-bold text-[#213F80] font-mono uppercase tracking-wider mb-1">
              Fleet Degradation Distribution
            </h3>
            <p className="text-xs text-[#737B86] mb-3">100 test engines categorized by predicted remaining life</p>

            <div className="h-40 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={rulBins} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#F0F0F0" />
                  <XAxis type="number" tick={{ fontSize: 10, fill: '#737B86' }} />
                  <YAxis type="category" dataKey="range" tick={{ fontSize: 10, fill: '#202631' }} width={110} />
                  <Tooltip
                    content={({ payload }) => {
                      if (payload && payload.length) {
                        const d = payload[0].payload;
                        return (
                          <div className="bg-[#162B57] text-white p-2 rounded text-xs font-mono">
                            <span className="font-bold">{d.range}</span>: {d.count} engines
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                    {rulBins.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Model Status & Ensemble Summary */}
          <div className="bg-white p-5 rounded border border-[#E5E7EB] shadow-xs">
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-100">
              <span className="text-xs font-bold text-[#213F80] font-mono uppercase">
                Active Production Ensemble
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#C6A66B]/20 text-[#A48348] font-bold">
                SLSQP Learned
              </span>
            </div>

            <div className="space-y-2">
              {data.ensemble_weights.filter(w => w.weight > 0).map((w, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-[#C6A66B]"></div>
                    <span className="font-bold text-[#202631]">{w.model}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 bg-gray-100 h-2 rounded overflow-hidden">
                      <div className="bg-[#213F80] h-full" style={{ width: `${w.share}%` }}></div>
                    </div>
                    <span className="font-bold text-[#213F80] w-12 text-right">{(w.weight * 100).toFixed(1)}%</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
              <span className="text-[11px] text-[#737B86] font-mono">Formula: ŷ = Σ wₖ × ŷₖ</span>
              <button
                onClick={() => onNavigate('comparison')}
                className="text-xs font-mono text-[#213F80] font-bold hover:text-[#C6A66B] cursor-pointer"
              >
                Inspect Weights & Precision Matrix →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
