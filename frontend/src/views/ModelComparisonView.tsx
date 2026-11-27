import React, { useState } from 'react';
import {
  GitCompare,
  PieChart,
  Layers,
  Scale,
  ShieldCheck,
  AlertTriangle,
  Info,
  CheckCircle2,
  TrendingDown,
  Sigma,
  Grid
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  PieChart as RechartsPie,
  Pie
} from 'recharts';
import { TurbofanDataset } from '../types';

interface ModelComparisonViewProps {
  data: TurbofanDataset;
}

export const ModelComparisonView: React.FC<ModelComparisonViewProps> = ({ data }) => {
  const [activeThreshold, setActiveThreshold] = useState<'20' | '30'>('20');
  const [activeMatrixTab, setActiveMatrixTab] = useState<'decision' | 'error_precision' | 'covariance'>('decision');

  const { error_covariance, error_precision, decision_matrix } = data.precision_matrices;
  const currentDecisionSet = decision_matrix[activeThreshold] || decision_matrix['20'];

  const weightedStats = currentDecisionSet['weighted'] || {
    tp: 13, fp: 1, tn: 83, fn: 3, precision: 92.9, recall: 81.2, specificity: 98.8, accuracy: 96.0, f1: 0.867, false_alarm_rate: 1.2
  };

  // Pie chart data for weights
  const pieData = data.ensemble_weights
    .filter(w => w.weight > 0)
    .map(w => ({
      name: w.model,
      value: w.weight * 100,
      share: w.share,
      color: w.key === 'lgbm_roll' ? '#213F80' : w.key === 'et_roll' ? '#3159A8' : w.key === 'xgb_roll' ? '#C6A66B' : '#9DB2E2'
    }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-5 rounded border border-[#E5E7EB] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#C6A66B] text-[#162B57] font-bold">
              WEIGHT OPTIMIZATION & PRECISION OUTCOMES
            </span>
            <span className="text-xs text-[#737B86] font-mono">Out-of-Fold SLSQP Solver</span>
          </div>
          <h2 className="text-xl font-bold font-mono text-[#213F80]">
            Weighted Ensemble Explainability & Precision Matrix Outcomes
          </h2>
          <p className="text-xs text-[#737B86] mt-0.5">
            Mathematical derivation of learned ensemble weights, paired bootstrap confidence bounds,
            error covariance precision matrix (P = Σ⁻¹), and threshold decision matrices.
          </p>
        </div>

        {/* Matrix View Toggle */}
        <div className="flex items-center bg-[#F7F7F4] p-1 rounded border border-[#E5E7EB]">
          <button
            onClick={() => setActiveMatrixTab('decision')}
            className={`px-3 py-1.5 text-xs font-mono font-bold rounded transition-colors ${
              activeMatrixTab === 'decision' ? 'bg-[#213F80] text-white shadow-xs' : 'text-[#737B86] hover:text-[#202631]'
            }`}
          >
            Decision Precision Matrix
          </button>
          <button
            onClick={() => setActiveMatrixTab('error_precision')}
            className={`px-3 py-1.5 text-xs font-mono font-bold rounded transition-colors ${
              activeMatrixTab === 'error_precision' ? 'bg-[#213F80] text-white shadow-xs' : 'text-[#737B86] hover:text-[#202631]'
            }`}
          >
            Error Precision (P = Σ⁻¹)
          </button>
          <button
            onClick={() => setActiveMatrixTab('covariance')}
            className={`px-3 py-1.5 text-xs font-mono font-bold rounded transition-colors ${
              activeMatrixTab === 'covariance' ? 'bg-[#213F80] text-white shadow-xs' : 'text-[#737B86] hover:text-[#202631]'
            }`}
          >
            Residual Covariance (Σ)
          </button>
        </div>
      </div>

      {/* SECTION 1: PROPOSED WEIGHTED ENSEMBLE EXPLAINABILITY */}
      <div className="bg-white p-5 rounded border border-[#E5E7EB] shadow-xs">
        <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-4">
          <div>
            <h3 className="text-sm font-bold text-[#213F80] font-mono uppercase tracking-wider flex items-center space-x-2">
              <Scale className="w-4 h-4 text-[#C6A66B]" />
              <span>Learned Non-Negative Ensemble Weights (SLSQP Minimization)</span>
            </h3>
            <p className="text-xs text-[#737B86]">
              Weights fitted strictly on Out-of-Fold (OOF) predictions to prevent leakage: wₖ ≥ 0, Σ wₖ = 1.
            </p>
          </div>
          <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#F2EBDD] text-[#213F80] font-bold border border-[#C6A66B]/50">
            Formula: ŷ = Σₖ wₖ · ŷₖ
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Weight Bar Chart (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={data.ensemble_weights}
                  layout="vertical"
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#F0F0F0" />
                  <XAxis type="number" domain={[0, 0.6]} tick={{ fontSize: 10, fill: '#737B86' }} />
                  <YAxis type="category" dataKey="model" tick={{ fontSize: 11, fill: '#202631', fontFamily: 'monospace' }} width={120} />
                  <Tooltip
                    content={({ payload }) => {
                      if (payload && payload.length) {
                        const d = payload[0].payload;
                        return (
                          <div className="bg-[#162B57] text-white p-2.5 rounded text-xs font-mono shadow-md">
                            <div className="font-bold text-[#C6A66B]">{d.model}</div>
                            <div>Weight: {d.weight.toFixed(3)} ({d.share.toFixed(1)}%)</div>
                            <div className="text-[10px] text-[#9DB2E2] mt-1">{d.role}</div>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="weight" radius={[0, 4, 4, 0]}>
                    {data.ensemble_weights.map((entry, index) => {
                      const fill = entry.weight > 0.4 ? '#213F80' : entry.weight > 0.2 ? '#3159A8' : entry.weight > 0 ? '#C6A66B' : '#E5E7EB';
                      return <Cell key={`cell-${index}`} fill={fill} />;
                    })}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-2 text-[11px] font-mono text-[#737B86] flex items-center justify-between">
              <span>LightGBM-H: 0.478 • ExtraTrees-H: 0.291 • XGBoost-H: 0.217 • MLP-H: 0.013</span>
              <span className="font-bold text-[#C94C45]">Remaining 7 models = 0.000</span>
            </div>
          </div>

          {/* Theoretical Summary Box (5 Cols) */}
          <div className="lg:col-span-5 bg-[#F7F7F4] p-4 rounded border border-[#E5E7EB] text-xs space-y-3">
            <div className="flex items-center space-x-2 text-[#213F80] font-bold font-mono">
              <Info className="w-4 h-4 text-[#C6A66B]" />
              <span>Why Only 3 Core Models Receive Weight?</span>
            </div>
            <p className="text-[#202631] leading-relaxed">
              The SLSQP solver automatically discovered that combining three distinct tree structures:
              <strong> LightGBM</strong> (leaf-wise gradient boosting),
              <strong> ExtraTrees</strong> (randomized bagging), and
              <strong> XGBoost</strong> (depth-wise gradient boosting) gives optimal error cancellation.
            </p>
            <div className="p-2.5 rounded bg-white border border-[#E5E7EB] font-mono text-[11px] text-[#202631] space-y-1">
              <div className="text-[#A48348] font-bold">Scientific Integrity Note (Paired Bootstrap CI):</div>
              <p className="text-[#737B86]">
                95% CI of [Weighted Avg − LightGBM-H]: <strong>[-0.59 to +0.17 cycles]</strong>.
                Because zero is included in the interval, the 0.21-cycle gain over LightGBM-H is
                <strong> not statistically significant</strong>. The real breakthrough was target capping (125)
                and 43 history features.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: PRECISION MATRIX OUTCOMES */}
      {activeMatrixTab === 'decision' && (
        <div className="space-y-6">
          <div className="bg-white p-5 rounded border border-[#E5E7EB] shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-gray-100 mb-4 gap-3">
              <div>
                <h3 className="text-sm font-bold text-[#213F80] font-mono uppercase tracking-wider flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-[#3D8069]" />
                  <span>Operational Decision Precision Matrix (Fleet Alarm Thresholds)</span>
                </h3>
                <p className="text-xs text-[#737B86]">
                  Translating continuous regression outputs into actionable maintenance alerts (Alarm if Predicted RUL ≤ Threshold).
                </p>
              </div>

              {/* Threshold Selector Toggle */}
              <div className="flex items-center space-x-2 bg-[#F7F7F4] p-1 rounded border border-[#E5E7EB]">
                <span className="text-xs font-mono text-[#737B86] pl-2">Critical Cutoff:</span>
                <button
                  onClick={() => setActiveThreshold('20')}
                  className={`px-3 py-1 text-xs font-mono font-bold rounded transition-colors ${
                    activeThreshold === '20'
                      ? 'bg-[#C94C45] text-white shadow-xs'
                      : 'text-[#737B86] hover:text-[#202631]'
                  }`}
                >
                  RUL ≤ 20c (Emergency Depot Overhaul)
                </button>
                <button
                  onClick={() => setActiveThreshold('30')}
                  className={`px-3 py-1 text-xs font-mono font-bold rounded transition-colors ${
                    activeThreshold === '30'
                      ? 'bg-[#C6A66B] text-[#162B57] shadow-xs font-extrabold'
                      : 'text-[#737B86] hover:text-[#202631]'
                  }`}
                >
                  RUL ≤ 30c (Scheduled Inspection Window)
                </button>
              </div>
            </div>

            {/* Confusion Matrix Visualizer for Weighted Ensemble */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* 2x2 Matrix Grid (5 Cols) */}
              <div className="lg:col-span-5 bg-[#F7F7F4] p-4 rounded border border-[#E5E7EB]">
                <div className="text-xs font-bold font-mono text-[#213F80] uppercase mb-3 text-center">
                  2×2 Confusion Matrix · Weighted Ensemble (RUL ≤ {activeThreshold}c)
                </div>

                <div className="grid grid-cols-2 gap-2 text-center font-mono">
                  {/* True Positive */}
                  <div className="bg-emerald-50 border-2 border-emerald-300 p-3 rounded">
                    <span className="text-[10px] text-emerald-700 font-bold block uppercase">True Positive (TP)</span>
                    <span className="text-2xl font-extrabold text-emerald-800">{weightedStats.tp}</span>
                    <span className="text-[10px] text-emerald-600 block mt-0.5">Critical & Correctly Flagged</span>
                  </div>

                  {/* False Positive (False Alarm) */}
                  <div className="bg-amber-50 border-2 border-amber-300 p-3 rounded">
                    <span className="text-[10px] text-amber-700 font-bold block uppercase">False Positive (FP)</span>
                    <span className="text-2xl font-extrabold text-amber-800">{weightedStats.fp}</span>
                    <span className="text-[10px] text-amber-600 block mt-0.5">Premature Maintenance Alarm</span>
                  </div>

                  {/* False Negative (Unsafe Miss) */}
                  <div className="bg-red-50 border-2 border-red-300 p-3 rounded">
                    <span className="text-[10px] text-red-700 font-bold block uppercase">False Negative (FN)</span>
                    <span className="text-2xl font-extrabold text-red-800">{weightedStats.fn}</span>
                    <span className="text-[10px] text-red-600 block mt-0.5">Delayed Maintenance Risk</span>
                  </div>

                  {/* True Negative */}
                  <div className="bg-blue-50 border-2 border-blue-300 p-3 rounded">
                    <span className="text-[10px] text-blue-700 font-bold block uppercase">True Negative (TN)</span>
                    <span className="text-2xl font-extrabold text-blue-800">{weightedStats.tn}</span>
                    <span className="text-[10px] text-blue-600 block mt-0.5">Healthy Flight Margin</span>
                  </div>
                </div>

                <div className="mt-3 text-[11px] font-mono text-[#737B86] text-center">
                  Total Evaluated: 100 NASA Test Engines
                </div>
              </div>

              {/* Statistical Decision KPIs (7 Cols) */}
              <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono">
                <div className="p-3 bg-white rounded border border-[#E5E7EB] shadow-2xs">
                  <span className="text-[10px] uppercase text-[#737B86]">Precision (PPV)</span>
                  <div className="text-2xl font-bold text-[#213F80] my-0.5">{weightedStats.precision}%</div>
                  <span className="text-[10px] text-[#3D8069]">TP / (TP + FP)</span>
                </div>

                <div className="p-3 bg-white rounded border border-[#E5E7EB] shadow-2xs">
                  <span className="text-[10px] uppercase text-[#737B86]">Recall / Sensitivity</span>
                  <div className="text-2xl font-bold text-[#3159A8] my-0.5">{weightedStats.recall}%</div>
                  <span className="text-[10px] text-[#737B86]">TP / (TP + FN)</span>
                </div>

                <div className="p-3 bg-white rounded border border-[#E5E7EB] shadow-2xs">
                  <span className="text-[10px] uppercase text-[#737B86]">Specificity (TNR)</span>
                  <div className="text-2xl font-bold text-emerald-700 my-0.5">{weightedStats.specificity}%</div>
                  <span className="text-[10px] text-[#737B86]">TN / (TN + FP)</span>
                </div>

                <div className="p-3 bg-white rounded border border-[#E5E7EB] shadow-2xs">
                  <span className="text-[10px] uppercase text-[#737B86]">Overall Accuracy</span>
                  <div className="text-2xl font-bold text-[#202631] my-0.5">{weightedStats.accuracy}%</div>
                  <span className="text-[10px] text-[#737B86]">(TP + TN) / 100</span>
                </div>

                <div className="p-3 bg-white rounded border border-[#E5E7EB] shadow-2xs">
                  <span className="text-[10px] uppercase text-[#737B86]">F1-Score</span>
                  <div className="text-2xl font-bold text-[#A48348] my-0.5">{weightedStats.f1}</div>
                  <span className="text-[10px] text-[#737B86]">Harmonic mean</span>
                </div>

                <div className="p-3 bg-white rounded border border-[#E5E7EB] shadow-2xs">
                  <span className="text-[10px] uppercase text-[#737B86]">False Alarm Rate</span>
                  <div className="text-2xl font-bold text-[#C94C45] my-0.5">
                    {weightedStats.false_alarm_rate ?? 1.2}%
                  </div>
                  <span className="text-[10px] text-[#737B86]">FP / (FP + TN)</span>
                </div>
              </div>
            </div>

            {/* Decision Precision Table Across Top Models */}
            <div className="mt-6 pt-4 border-t border-gray-100">
              <h4 className="text-xs font-bold text-[#213F80] font-mono uppercase tracking-wider mb-2">
                Comparative Decision Precision Matrix (All Models at RUL ≤ {activeThreshold}c)
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono">
                  <thead>
                    <tr className="bg-[#F7F7F4] text-[#737B86] border-b border-[#E5E7EB]">
                      <th className="py-2 px-3">Model</th>
                      <th className="py-2 px-2 text-right">TP</th>
                      <th className="py-2 px-2 text-right">FP</th>
                      <th className="py-2 px-2 text-right">FN</th>
                      <th className="py-2 px-2 text-right">TN</th>
                      <th className="py-2 px-3 text-right text-[#213F80]">Precision (%)</th>
                      <th className="py-2 px-3 text-right text-[#3159A8]">Recall (%)</th>
                      <th className="py-2 px-3 text-right text-emerald-700">Specificity (%)</th>
                      <th className="py-2 px-3 text-right font-bold text-[#C6A66B]">F1 Score</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {Object.entries(currentDecisionSet).map(([key, stat]) => {
                      const modelObj = data.models.find(m => m.id === key);
                      const isProposed = key === 'weighted';
                      return (
                        <tr
                          key={key}
                          className={`hover:bg-[#F2EBDD]/40 ${
                            isProposed ? 'bg-[#F2EBDD]/70 font-bold border-l-4 border-[#C6A66B]' : ''
                          }`}
                        >
                          <td className="py-2 px-3 text-[#202631]">
                            {modelObj?.name || key} {isProposed && '★'}
                          </td>
                          <td className="py-2 px-2 text-right text-emerald-700">{stat.tp}</td>
                          <td className="py-2 px-2 text-right text-amber-700">{stat.fp}</td>
                          <td className="py-2 px-2 text-right text-red-700">{stat.fn}</td>
                          <td className="py-2 px-2 text-right text-blue-700">{stat.tn}</td>
                          <td className="py-2 px-3 text-right font-semibold text-[#213F80]">{stat.precision}%</td>
                          <td className="py-2 px-3 text-right font-semibold text-[#3159A8]">{stat.recall}%</td>
                          <td className="py-2 px-3 text-right font-semibold text-emerald-700">{stat.specificity}%</td>
                          <td className="py-2 px-3 text-right font-bold text-[#202631]">{stat.f1}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 3: STATISTICAL ERROR PRECISION MATRIX (P = Σ⁻¹) */}
      {activeMatrixTab === 'error_precision' && (
        <div className="space-y-6">
          <div className="bg-white p-5 rounded border border-[#E5E7EB] shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-4">
              <div>
                <h3 className="text-sm font-bold text-[#213F80] font-mono uppercase tracking-wider flex items-center space-x-2">
                  <Sigma className="w-4 h-4 text-[#213F80]" />
                  <span>Error Precision Matrix: P = Σ⁻¹ (Inverse Residual Covariance)</span>
                </h3>
                <p className="text-xs text-[#737B86]">
                  Quantifies conditional independence and precision information density across history models.
                </p>
              </div>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-bold border border-emerald-200">
                Condition Number: {error_precision.condition_number}
              </span>
            </div>

            {/* Matrix Heatmap Table */}
            <div className="overflow-x-auto">
              <table className="text-xs font-mono border-collapse mx-auto">
                <thead>
                  <tr>
                    <th className="p-2 text-right text-[#737B86]"></th>
                    {error_precision.models.map(m => (
                      <th key={m} className="p-2 text-center text-[#213F80] font-bold w-28">
                        {m}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {error_precision.models.map((rowModel, rIdx) => (
                    <tr key={rowModel}>
                      <td className="p-2 text-right font-bold text-[#213F80] pr-3">
                        {rowModel}
                      </td>
                      {error_precision.models.map((colModel, cIdx) => {
                        const val = error_precision.matrix[rIdx][cIdx];
                        const isDiag = rIdx === cIdx;
                        return (
                          <td
                            key={colModel}
                            className={`p-2.5 text-center border border-gray-200 ${
                              isDiag
                                ? 'bg-[#213F80] text-white font-bold'
                                : val < 0
                                ? 'bg-amber-50 text-amber-900 font-medium'
                                : 'bg-[#F7F7F4] text-[#202631]'
                            }`}
                          >
                            {val.toFixed(4)}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mathematical Theory Box */}
            <div className="mt-5 p-4 rounded bg-[#F7F7F4] border border-[#E5E7EB] text-xs font-mono space-y-2">
              <div className="font-bold text-[#213F80] uppercase flex items-center space-x-1.5">
                <Info className="w-4 h-4 text-[#C6A66B]" />
                <span>Gauss-Markov BLUE Theorem & Precision Matrix Ensembling</span>
              </div>
              <p className="text-[#202631] leading-relaxed">
                In classical statistical ensembling (Best Linear Unbiased Estimator), optimal weights are given by:
                <br />
                <span className="font-bold text-[#213F80] block my-1">
                  w* = (P · 1) / (1ᵀ · P · 1)  where  P = Σ⁻¹
                </span>
                Notice that <strong>LightGBM-H (0.1145)</strong>, <strong>XGBoost-H (0.1251)</strong>, and <strong>ExtraTrees-H (0.0503)</strong>
                contain the highest precision diagonals. MLP-H (0.0069) and LR-H (0.0077) contribute negligible independent information,
                which is why SLSQP safely zeroed them out to prevent collinear overfitting!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 4: RESIDUAL COVARIANCE MATRIX (Σ) */}
      {activeMatrixTab === 'covariance' && (
        <div className="space-y-6">
          <div className="bg-white p-5 rounded border border-[#E5E7EB] shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-4">
              <div>
                <h3 className="text-sm font-bold text-[#213F80] font-mono uppercase tracking-wider flex items-center space-x-2">
                  <Grid className="w-4 h-4 text-[#213F80]" />
                  <span>Residual Error Covariance Matrix (Σ) & Model Correlation</span>
                </h3>
                <p className="text-xs text-[#737B86]">
                  Diagonal represents error variance (σ² ≈ RMSE²). Off-diagonals represent error co-movement.
                </p>
              </div>
            </div>

            {/* Covariance Matrix Table */}
            <div className="overflow-x-auto">
              <table className="text-xs font-mono border-collapse mx-auto">
                <thead>
                  <tr>
                    <th className="p-2 text-right text-[#737B86]"></th>
                    {error_covariance.models.map(m => (
                      <th key={m} className="p-2 text-center text-[#213F80] font-bold w-28">
                        {m}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {error_covariance.models.map((rowModel, rIdx) => (
                    <tr key={rowModel}>
                      <td className="p-2 text-right font-bold text-[#213F80] pr-3">
                        {rowModel}
                      </td>
                      {error_covariance.models.map((colModel, cIdx) => {
                        const val = error_covariance.matrix[rIdx][cIdx];
                        const isDiag = rIdx === cIdx;
                        return (
                          <td
                            key={colModel}
                            className={`p-2.5 text-center border border-gray-200 ${
                              isDiag
                                ? 'bg-[#3159A8] text-white font-bold'
                                : 'bg-[#F7F7F4] text-[#202631]'
                            }`}
                          >
                            {val.toFixed(2)}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-5 gap-3 text-xs font-mono pt-3 border-t border-gray-100">
              {error_covariance.models.map((m, idx) => (
                <div key={m} className="p-2.5 bg-gray-50 rounded border border-gray-200 text-center">
                  <span className="text-[#737B86] block text-[10px]">{m}</span>
                  <span className="font-bold text-[#213F80]">σ = {error_covariance.std_devs[idx]} cycles</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
