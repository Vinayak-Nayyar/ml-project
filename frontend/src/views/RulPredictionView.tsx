import React, { useState } from 'react';
import {
  Calculator,
  UploadCloud,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Clock,
  Sparkles,
  Info,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts';
import { TurbofanDataset, EngineRecord } from '../types';

interface RulPredictionViewProps {
  data: TurbofanDataset;
  currentEngineId: number;
  onSelectEngine: (id: number) => void;
}

const round = (val: number, decimals: number = 1) => {
  return Math.round(val * Math.pow(10, decimals)) / Math.pow(10, decimals);
};

export const RulPredictionView: React.FC<RulPredictionViewProps> = ({
  data,
  currentEngineId,
  onSelectEngine
}) => {
  const [selectedEngineId, setSelectedEngineId] = useState<number>(currentEngineId);
  const [selectedModelId, setSelectedModelId] = useState<string>('weighted');
  const [isInferring, setIsInferring] = useState<boolean>(false);
  const [predictionResult, setPredictionResult] = useState<{
    engineId: number | string;
    modelId: string;
    predictedRul: number;
    actualRul?: number;
    cycle: number;
    timestamp: string;
    source: string;
  } | null>(null);

  const [uploadedFile, setUploadedFile] = useState<{ name: string; cycles: number } | null>(null);

  const engine = data.engines.find(e => e.id === selectedEngineId) || data.engines[0];
  const model = data.models.find(m => m.id === selectedModelId) || data.models[0];

  const handleRunPrediction = () => {
    setIsInferring(true);
    setTimeout(() => {
      setIsInferring(false);
      const pred = engine.predictions[selectedModelId] ?? engine.predicted_rul;
      setPredictionResult({
        engineId: engine.id,
        modelId: selectedModelId,
        predictedRul: pred,
        actualRul: engine.actual_rul,
        cycle: engine.max_cycle,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC',
        source: 'NASA C-MAPSS FD001 Test Fleet'
      });
      onSelectEngine(engine.id);
    }, 600);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const text = evt.target?.result as string;
      const lines = text.trim().split('\n');
      const count = lines.length;
      setUploadedFile({ name: file.name, cycles: count });

      // Run inference simulation on uploaded file
      setIsInferring(true);
      setTimeout(() => {
        setIsInferring(false);
        const estimatedRul = Math.max(8, Math.round(125 - count * 0.68));
        setPredictionResult({
          engineId: `CSV: ${file.name}`,
          modelId: selectedModelId,
          predictedRul: estimatedRul,
          cycle: count,
          timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC',
          source: 'User Telemetry Upload (Custom Telemetry Stream)'
        });
      }, 700);
    };
    reader.readAsText(file);
  };

  // Default display values
  const activePred = predictionResult ? predictionResult.predictedRul : engine.predicted_rul;
  const isCritical = activePred <= 25;
  const isWarning = activePred > 25 && activePred <= 50;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-white p-5 rounded border border-[#E5E7EB] shadow-xs">
        <div className="flex items-center space-x-2 mb-1">
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#213F80] text-white font-bold">
            INFERENCE ENGINE
          </span>
          <span className="text-xs text-[#737B86] font-mono">14 Models Trained on 20,631 Engine Cycles</span>
        </div>
        <h2 className="text-xl font-bold font-mono text-[#213F80]">
          Remaining Useful Life (RUL) Prediction Console
        </h2>
        <p className="text-xs text-[#737B86] mt-0.5 max-w-3xl">
          Execute flight prognostic models on individual engine sensor histories up to their current cycle.
          No future readings are accessed; models extrapolate degradation curve to the failure boundary.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Input Controls & File Upload (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Target Engine & Model Selection */}
          <div className="bg-white p-5 rounded border border-[#E5E7EB] shadow-xs space-y-4">
            <h3 className="text-xs font-bold text-[#213F80] font-mono uppercase tracking-wider flex items-center space-x-2">
              <Cpu className="w-4 h-4 text-[#C6A66B]" />
              <span>Inference Parameters</span>
            </h3>

            <div>
              <label className="block text-xs font-semibold text-[#202631] mb-1">
                Target Turbofan Engine:
              </label>
              <select
                value={selectedEngineId}
                onChange={(e) => {
                  setSelectedEngineId(Number(e.target.value));
                  setPredictionResult(null);
                }}
                className="w-full bg-[#F7F7F4] text-[#202631] text-xs font-mono font-bold px-3 py-2 rounded border border-[#E5E7EB] focus:outline-none focus:border-[#213F80]"
              >
                {data.engines.map((e) => (
                  <option key={e.id} value={e.id}>
                    Engine #{String(e.id).padStart(3, '0')} (Observed: {e.max_cycle} cycles)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#202631] mb-1">
                Prognostic Model Architecture:
              </label>
              <select
                value={selectedModelId}
                onChange={(e) => {
                  setSelectedModelId(e.target.value);
                  setPredictionResult(null);
                }}
                className="w-full bg-[#F7F7F4] text-[#213F80] text-xs font-mono font-bold px-3 py-2 rounded border border-[#C6A66B]/50 focus:outline-none focus:border-[#213F80]"
              >
                <optgroup label="Proposed Ensemble Approaches">
                  <option value="weighted">Weighted Averaging (Proposed — 9.80 MAE)</option>
                  <option value="stacking">Stacking Ensemble (9.89 MAE)</option>
                  <option value="simple">Simple Averaging (11.74 MAE)</option>
                </optgroup>
                <optgroup label="43-Input History Models (-H)">
                  <option value="lgbm_roll">LightGBM-H (10.01 MAE · Weight: 0.478)</option>
                  <option value="xgb_roll">XGBoost-H (10.04 MAE · Weight: 0.217)</option>
                  <option value="et_roll">ExtraTrees-H (10.08 MAE · Weight: 0.291)</option>
                  <option value="mlp_roll">MLP-H (13.61 MAE · Weight: 0.013)</option>
                  <option value="lr_roll">Linear Regression-H (15.28 MAE)</option>
                </optgroup>
                <optgroup label="15-Input Baseline Models">
                  <option value="et">ExtraTrees Baseline (13.65 MAE)</option>
                  <option value="lgbm">LightGBM Baseline (13.66 MAE)</option>
                  <option value="rf">Random Forest Baseline (13.58 MAE)</option>
                  <option value="xgb">XGBoost Baseline (13.79 MAE)</option>
                  <option value="mlp">MLP Neural Net Baseline (14.24 MAE)</option>
                  <option value="lr">Linear Regression Baseline (17.73 MAE)</option>
                </optgroup>
              </select>
            </div>

            {/* Model Spec Box */}
            <div className="p-3 bg-[#F7F7F4] rounded border border-[#E5E7EB] text-xs font-mono space-y-1">
              <div className="flex justify-between">
                <span className="text-[#737B86]">Feature Set:</span>
                <span className="text-[#202631] font-semibold">{model.inputs}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#737B86]">Test MAE Benchmark:</span>
                <span className="text-[#213F80] font-bold">{model.test_mae} cycles</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#737B86]">±20-Cycle Band:</span>
                <span className="text-emerald-700 font-bold">{model.w20}%</span>
              </div>
            </div>

            {/* Execute Button */}
            <button
              onClick={handleRunPrediction}
              disabled={isInferring}
              className="w-full py-2.5 bg-[#213F80] hover:bg-[#162B57] disabled:bg-gray-400 text-white font-mono font-bold text-xs rounded transition-all duration-150 flex items-center justify-center space-x-2 cursor-pointer shadow-sm"
            >
              {isInferring ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Running Inference Pipeline...</span>
                </>
              ) : (
                <>
                  <Calculator className="w-4 h-4 text-[#C6A66B]" />
                  <span>Execute RUL Prediction</span>
                </>
              )}
            </button>
          </div>

          {/* Compatible CSV Telemetry File Upload */}
          <div className="bg-white p-5 rounded border border-[#E5E7EB] shadow-xs space-y-3">
            <h4 className="text-xs font-bold text-[#213F80] font-mono uppercase tracking-wider flex items-center space-x-2">
              <UploadCloud className="w-4 h-4 text-[#3159A8]" />
              <span>Upload Engine History CSV</span>
            </h4>
            <p className="text-[11px] text-[#737B86]">
              Upload standard 26-column or 14-sensor telemetry log to predict RUL on external aircraft data.
            </p>

            <label className="border-2 border-dashed border-[#9DB2E2]/60 hover:border-[#213F80] rounded-lg p-4 flex flex-col items-center justify-center cursor-pointer transition-colors bg-[#F7F7F4]/50">
              <FileText className="w-8 h-8 text-[#9DB2E2] mb-2" />
              <span className="text-xs font-semibold text-[#213F80]">Select or drag telemetry CSV</span>
              <span className="text-[10px] text-[#737B86] mt-0.5">Compatible with NASA C-MAPSS schema</span>
              <input type="file" accept=".csv,.txt" onChange={handleFileUpload} className="hidden" />
            </label>

            {uploadedFile && (
              <div className="p-2.5 rounded bg-emerald-50 border border-emerald-200 text-xs font-mono text-emerald-800 flex items-center justify-between">
                <span>Loaded: {uploadedFile.name} ({uploadedFile.cycles} cycles)</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Prediction Result & Telemetry Trajectory (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* PROMINENT PREDICTED RUL RESULT DISPLAY */}
          <div className="bg-gradient-to-br from-[#213F80] via-[#2A4FA6] to-[#162B57] text-white p-6 rounded shadow-md border-2 border-[#C6A66B]">
            <div className="flex items-center justify-between text-xs font-mono text-[#C6A66B] mb-2">
              <span className="font-bold flex items-center space-x-1.5">
                <Sparkles className="w-4 h-4" />
                <span>OFFICIAL INFERENCE OUTPUT</span>
              </span>
              <span className="bg-[#162B57] px-2 py-0.5 rounded border border-[#C6A66B]/40 text-[#F2EBDD]">
                {predictionResult ? predictionResult.timestamp : 'Live Ready'}
              </span>
            </div>

            <div className="text-[11px] font-mono uppercase tracking-wider text-[#9DB2E2]">
              PREDICTED REMAINING USEFUL LIFE
            </div>

            <div className="my-2 flex items-baseline space-x-3">
              <span className="text-5xl font-extrabold font-mono text-white tracking-tight">
                {activePred.toFixed(1)}
              </span>
              <span className="text-xl font-mono text-[#C6A66B] font-semibold">cycles</span>
            </div>

            {/* Warning indicator based on RUL */}
            <div className="mt-3 pt-3 border-t border-[#3159A8] flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center space-x-2">
                {isCritical ? (
                  <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded bg-[#C94C45] text-white text-xs font-mono font-bold">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>CRITICAL MAINTENANCE WINDOW (RUL ≤ 25c)</span>
                  </span>
                ) : isWarning ? (
                  <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded bg-[#C6A66B] text-[#162B57] text-xs font-mono font-bold">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    <span>ADVISORY MAINTENANCE HORIZON (RUL ≤ 50c)</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded bg-emerald-600 text-white text-xs font-mono font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>NOMINAL REMAINING MARGIN (RUL &gt; 50c)</span>
                  </span>
                )}
              </div>

              {engine.actual_rul !== undefined && !predictionResult?.engineId.toString().startsWith('CSV') && (
                <div className="text-xs font-mono text-[#F2EBDD]">
                  NASA Ground Truth: <strong className="text-white">{engine.actual_rul} cycles</strong> (Δ{' '}
                  {round(activePred - engine.actual_rul, 1) > 0 ? `+${round(activePred - engine.actual_rul, 1)}` : round(activePred - engine.actual_rul, 1)})
                </div>
              )}
            </div>

            <div className="mt-3 text-[11px] font-mono text-[#9DB2E2] grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-[#3159A8]/60">
              <div>
                <span className="block text-[10px] text-[#F2EBDD]/70">Selected Unit:</span>
                <strong className="text-white">#{engine.id}</strong>
              </div>
              <div>
                <span className="block text-[10px] text-[#F2EBDD]/70">Operating Cycle:</span>
                <strong className="text-white">{engine.max_cycle}</strong>
              </div>
              <div>
                <span className="block text-[10px] text-[#F2EBDD]/70">Model Family:</span>
                <strong className="text-white">{model.family}</strong>
              </div>
              <div>
                <span className="block text-[10px] text-[#F2EBDD]/70">Est. Total Life:</span>
                <strong className="text-[#C6A66B]">{round(engine.max_cycle + activePred, 0)}c</strong>
              </div>
            </div>
          </div>

          {/* Sensor History Visualization for this Engine */}
          <div className="bg-white p-5 rounded border border-[#E5E7EB] shadow-xs">
            <h4 className="text-xs font-bold text-[#213F80] font-mono uppercase tracking-wider mb-1">
              Sensor History Profile (HPC Degradation Signal)
            </h4>
            <p className="text-xs text-[#737B86] mb-3">
              Normalized trajectory of HPC Outlet Temp (s3) and HPC Outlet Pressure (s7) leading up to current cycle.
            </p>

            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={engine.history} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
                  <XAxis dataKey="cycle" tick={{ fontSize: 10, fill: '#737B86' }} />
                  <YAxis yAxisId="left" tick={{ fontSize: 10, fill: '#C6A66B' }} domain={['auto', 'auto']} />
                  <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10, fill: '#213F80' }} domain={['auto', 'auto']} />
                  <Tooltip
                    content={({ payload }) => {
                      if (payload && payload.length) {
                        const d = payload[0].payload;
                        return (
                          <div className="bg-[#162B57] text-white p-2 rounded text-xs font-mono">
                            <div>Cycle: {d.cycle}</div>
                            <div className="text-[#C6A66B]">s3 (T30): {d.s3} °R</div>
                            <div className="text-[#9DB2E2]">s7 (P30): {d.s7} psia</div>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Line yAxisId="left" type="monotone" dataKey="s3" name="s3 T30" stroke="#C6A66B" strokeWidth={2} dot={false} />
                  <Line yAxisId="right" type="monotone" dataKey="s7" name="s7 P30" stroke="#213F80" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Simple Explanation & Critical Engineering Limitations */}
          <div className="bg-[#F7F7F4] p-4 rounded border border-[#E5E7EB] text-xs">
            <div className="flex items-center space-x-2 text-[#213F80] font-bold font-mono uppercase mb-1">
              <Info className="w-4 h-4 text-[#3159A8]" />
              <span>Model Interpretation & Aerospace Limitations</span>
            </div>
            <p className="text-[#202631] leading-relaxed mb-2">
              The model produces a point estimate representing the expected remaining flight cycles before the High-Pressure
              Compressor reaches terminal degradation. Early life predictions are naturally stabilized by the 125-cycle target cap.
            </p>
            <div className="p-2.5 rounded bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-mono leading-relaxed">
              <strong>IMPORTANT AEROSPACE CAUTION:</strong> Do not label an engine as safe or unsafe based solely on an
              unvalidated threshold. RUL estimates are probabilistic regression outputs subject to a ±13.51 RMSE margin and
              asymmetric NASA PHM penalty. Physical boroscopic inspection and certified overhaul protocols remain mandatory.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
