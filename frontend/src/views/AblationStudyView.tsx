import React, { useState } from 'react';
import {
  FlaskConical,
  BarChart2,
  TrendingDown,
  Layers,
  AlertTriangle,
  CheckCircle2,
  Eye,
  Info,
  Activity,
  Trophy
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Cell
} from 'recharts';
import { TurbofanDataset } from '../types';

interface AblationStudyViewProps {
  data: TurbofanDataset;
}

export const AblationStudyView: React.FC<AblationStudyViewProps> = ({ data }) => {
  const [showPptFigures, setShowPptFigures] = useState<boolean>(false);

  // Ablation data comparison
  const ablationStages = [
    { name: '15 Inputs\nRaw Target', xgb: 18.81, lgbm: 18.44, w20: 61, label: 'Baseline Uncapped' },
    { name: '15 Inputs\nCapped 125', xgb: 13.79, lgbm: 13.67, w20: 76, label: '+ Target Capping' },
    { name: '43 History\nRaw Target', xgb: 17.02, lgbm: 16.41, w20: 68, label: '+ History Features' },
    { name: '43 History\nCapped 125', xgb: 10.04, lgbm: 10.01, w20: 86, label: '+ Capping & History' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-5 rounded border border-[#E5E7EB] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#C6A66B] text-[#162B57] font-bold">
              EMPIRICAL VERIFICATION
            </span>
            <span className="text-xs text-[#737B86] font-mono">Component Attribution & Loss Curves</span>
          </div>
          <h2 className="text-xl font-bold font-mono text-[#213F80]">
            Ablation Study, Fold Stability & NASA PHM Score Analysis
          </h2>
          <p className="text-xs text-[#737B86] mt-0.5">
            Systematic ablation separating the contributions of piece-wise target capping (125) and
            43 temporal history features across Gradient Boosted Trees.
          </p>
        </div>

        <button
          onClick={() => setShowPptFigures(!showPptFigures)}
          className="text-xs font-mono px-3.5 py-2 rounded bg-[#F2EBDD] text-[#213F80] font-bold border border-[#C6A66B]/50 hover:bg-[#C6A66B] hover:text-white transition-colors cursor-pointer flex items-center space-x-2 shrink-0"
        >
          <Eye className="w-4 h-4" />
          <span>{showPptFigures ? 'Show Interactive Charts' : 'View Presentation Figures (Slides 13-16)'}</span>
        </button>
      </div>

      {/* SECTION 1: ABLATION STUDY COMPARISON CHART */}
      <div className="bg-white p-5 rounded border border-[#E5E7EB] shadow-xs">
        <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-4">
          <div>
            <h3 className="text-sm font-bold text-[#213F80] font-mono uppercase tracking-wider flex items-center space-x-2">
              <FlaskConical className="w-4 h-4 text-[#C6A66B]" />
              <span>Ablation Progression: Test MAE Reduction (XGBoost & LightGBM)</span>
            </h3>
            <p className="text-xs text-[#737B86]">
              Tracing test error from 18.81 cycles down to 10.01 cycles. Capping cuts ~5.0 cycles; history features cut ~3.7 cycles.
            </p>
          </div>
          <span className="text-xs font-mono text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
            XGBoost ±20 Band: 61% → 76% → 86%
          </span>
        </div>

        {showPptFigures ? (
          <div className="p-4 bg-[#F7F7F4] rounded border border-[#E5E7EB] flex flex-col items-center">
            <img
              src="/assets/fig_ablation.png"
              alt="Slide 16 Ablation Chart"
              className="max-h-60 object-contain rounded border border-gray-200 shadow-sm"
            />
            <span className="text-xs font-mono text-[#737B86] mt-2">
              Authentic Ablation Chart (fig_ablation.png) from Slide 16 of Project Presentation
            </span>
          </div>
        ) : (
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ablationStages} margin={{ top: 20, right: 30, left: 10, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#202631', fontFamily: 'monospace' }} />
                <YAxis
                  tick={{ fontSize: 10, fill: '#737B86' }}
                  domain={[0, 22]}
                  label={{ value: 'Test MAE (cycles)', angle: -90, position: 'insideLeft', fontSize: 10, fill: '#737B86' }}
                />
                <Tooltip
                  content={({ payload }) => {
                    if (payload && payload.length) {
                      const d = payload[0].payload;
                      return (
                        <div className="bg-[#162B57] text-white p-2.5 rounded text-xs font-mono shadow-md">
                          <div className="font-bold text-[#C6A66B]">{d.label}</div>
                          <div>XGBoost MAE: <strong>{d.xgb} cycles</strong></div>
                          <div>LightGBM MAE: <strong>{d.lgbm} cycles</strong></div>
                          <div className="text-emerald-300">Within ±20 cycles: {d.w20}%</div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', fontFamily: 'monospace' }} />
                <Bar dataKey="xgb" name="XGBoost MAE" fill="#213F80" radius={[4, 4, 0, 0]} />
                <Bar dataKey="lgbm" name="LightGBM MAE" fill="#C6A66B" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Methodology Integrity Note */}
        <div className="mt-4 p-3.5 rounded bg-[#F7F7F4] border border-[#E5E7EB] text-xs font-mono">
          <div className="text-[#A48348] font-bold flex items-center space-x-1.5 mb-1">
            <Info className="w-4 h-4 text-[#C6A66B]" />
            <span>Honest Research Attribution (Presentation Slide 16 Note):</span>
          </div>
          <p className="text-[#202631] leading-relaxed">
            These architecture variants were initially compared on the NASA test set during initial exploration before
            final formal adoption. Engine-grouped 5-fold cross-validation subsequently confirmed that history features
            and target capping provide strong out-of-fold generalization across previously unseen engine groups.
          </p>
        </div>
      </div>

      {/* SECTION 2: CROSS-VALIDATION FOLD STABILITY & ERROR BY RUL RANGE */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Fold Stability (fold_mae.csv) */}
        <div className="bg-white p-5 rounded border border-[#E5E7EB] shadow-xs">
          <div className="flex items-center justify-between pb-2 border-b border-gray-100 mb-3">
            <div>
              <h3 className="text-xs font-bold text-[#213F80] font-mono uppercase tracking-wider">
                Cross-Validation Fold Stability (5 Engine Groups)
              </h3>
              <p className="text-[11px] text-[#737B86]">
                MAE across 5 engine-grouped folds. Weighted average achieves steady 6.92–9.89 cycles.
              </p>
            </div>
          </div>

          {showPptFigures ? (
            <div className="p-3 bg-[#F7F7F4] rounded border border-[#E5E7EB] flex flex-col items-center">
              <img
                src="/assets/fig_fold.png"
                alt="Slide 14 Fold MAE"
                className="max-h-48 object-contain rounded"
              />
              <span className="text-[10px] font-mono text-[#737B86] mt-1">fig_fold.png (Slide 14)</span>
            </div>
          ) : (
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.fold_mae} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
                  <XAxis dataKey="fold" tick={{ fontSize: 10, fill: '#202631', fontFamily: 'monospace' }} />
                  <YAxis tick={{ fontSize: 10, fill: '#737B86' }} domain={[0, 14]} />
                  <Tooltip contentStyle={{ fontSize: '11px', fontFamily: 'monospace' }} />
                  <Legend wrapperStyle={{ fontSize: '10px', fontFamily: 'monospace' }} />
                  <Bar dataKey="weighted" name="Weighted Avg" fill="#213F80" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="lgbm_roll" name="LightGBM-H" fill="#9DB2E2" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="xgb_15" name="XGBoost (15)" fill="#F2EBDD" stroke="#737B86" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Error by True RUL Range (bucket_mae) */}
        <div className="bg-white p-5 rounded border border-[#E5E7EB] shadow-xs">
          <div className="flex items-center justify-between pb-2 border-b border-gray-100 mb-3">
            <div>
              <h3 className="text-xs font-bold text-[#213F80] font-mono uppercase tracking-wider">
                Error by True-RUL Range (Slide 14 Bucket Breakdown)
              </h3>
              <p className="text-[11px] text-[#737B86]">
                Critical near-failure regime (RUL ≤ 50) has lowest MAE: only 3.4 cycles!
              </p>
            </div>
          </div>

          {showPptFigures ? (
            <div className="p-3 bg-[#F7F7F4] rounded border border-[#E5E7EB] flex flex-col items-center">
              <img
                src="/assets/fig_bucket.png"
                alt="Slide 14 Bucket MAE"
                className="max-h-48 object-contain rounded"
              />
              <span className="text-[10px] font-mono text-[#737B86] mt-1">fig_bucket.png (Slide 14)</span>
            </div>
          ) : (
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.bucket_mae} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
                  <XAxis dataKey="bucket" tick={{ fontSize: 10, fill: '#202631', fontFamily: 'monospace' }} />
                  <YAxis tick={{ fontSize: 10, fill: '#737B86' }} domain={[0, 22]} />
                  <Tooltip contentStyle={{ fontSize: '11px', fontFamily: 'monospace' }} />
                  <Legend wrapperStyle={{ fontSize: '10px', fontFamily: 'monospace' }} />
                  <Bar dataKey="weighted" name="Weighted Avg" fill="#213F80" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="lgbm_roll" name="LightGBM-H" fill="#9DB2E2" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="xgb_15" name="XGBoost (15)" fill="#F2EBDD" stroke="#737B86" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* SECTION 3: NASA PHM SCORING FUNCTION EXPLAINABILITY */}
      <div className="bg-white p-5 rounded border border-[#E5E7EB] shadow-xs">
        <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-3">
          <div>
            <h3 className="text-sm font-bold text-[#213F80] font-mono uppercase tracking-wider flex items-center space-x-2">
              <AlertTriangle className="w-4 h-4 text-[#C94C45]" />
              <span>NASA PHM Scoring Function: Asymmetric Failure Penalty</span>
            </h3>
            <p className="text-xs text-[#737B86]">
              Standard aerospace competition scoring function that exponentially penalizes late predictions.
            </p>
          </div>
          <span className="text-xs font-mono px-2 py-0.5 rounded bg-red-50 text-red-700 font-bold border border-red-200">
            Lower is Better
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="space-y-3 text-xs font-mono">
            <div className="p-3 bg-[#F7F7F4] rounded border border-[#E5E7EB] space-y-2">
              <span className="font-bold text-[#213F80] block">Asymmetric Mathematical Definition:</span>
              <div className="p-2 bg-white rounded border border-gray-200 text-[11px] space-y-1">
                <div>d = ŷ − y (Predicted RUL − Actual RUL)</div>
                <div className="text-emerald-700 font-bold">s = e^(−d/13) − 1   if d &lt; 0  (Early Prediction)</div>
                <div className="text-red-700 font-bold">s = e^(d/10) − 1    if d ≥ 0  (Late Prediction)</div>
              </div>
            </div>

            <p className="text-[#202631] leading-relaxed">
              <strong>Why the asymmetry?</strong> In commercial aviation maintenance, predicting failure 5 cycles
              too early causes an unnecessary early inspection (minor operational cost). Predicting failure 5 cycles
              too late means an uninspected turbofan remains mounted on an active airframe (catastrophic safety hazard).
            </p>
          </div>

          <div className="p-4 bg-[#162B57] text-white rounded border border-[#213F80] text-xs font-mono space-y-3">
            <div className="text-[#C6A66B] font-bold uppercase flex items-center space-x-2">
              <Trophy className="w-4 h-4" />
              <span>NASA PHM Benchmark Leaderboard</span>
            </div>
            <div className="space-y-1.5 text-[11px]">
              <div className="flex justify-between p-1.5 bg-[#213F80] rounded">
                <span>ExtraTrees-H (Best PHM):</span>
                <strong className="text-emerald-300">267.0</strong>
              </div>
              <div className="flex justify-between p-1.5 bg-[#213F80] rounded">
                <span>Weighted Avg Ensemble:</span>
                <strong className="text-[#C6A66B]">268.3</strong>
              </div>
              <div className="flex justify-between p-1.5 bg-[#213F80] rounded">
                <span>XGBoost-H:</span>
                <strong className="text-white">276.0</strong>
              </div>
              <div className="flex justify-between p-1.5 bg-[#213F80] rounded">
                <span>LightGBM-H:</span>
                <strong className="text-white">295.0</strong>
              </div>
              <div className="flex justify-between p-1.5 bg-[#213F80] rounded text-gray-400">
                <span>15-Input Baseline Models:</span>
                <strong className="text-red-300">535–1,291</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
