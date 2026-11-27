import React, { useState } from 'react';
import {
  BarChart3,
  Trophy,
  Sliders,
  TrendingDown,
  Layers,
  CheckCircle2,
  Cpu,
  Info,
  ExternalLink,
  ChevronDown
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
  ReferenceLine
} from 'recharts';
import { TurbofanDataset, ModelMetric } from '../types';

interface ModelPerformanceViewProps {
  data: TurbofanDataset;
}

export const ModelPerformanceView: React.FC<ModelPerformanceViewProps> = ({ data }) => {
  const [selectedModelId, setSelectedModelId] = useState<string>('weighted');
  const [metricTab, setMetricTab] = useState<'mae' | 'rmse' | 'r2' | 'w20'>('mae');

  const selectedModel = data.models.find(m => m.id === selectedModelId) || data.models[0];

  // Prepare sorted data for horizontal ranking chart (sorted by test_mae ascending)
  const sortedByMae = [...data.models].sort((a, b) => a.test_mae - b.test_mae);

  const getMetricVal = (m: ModelMetric) => {
    switch (metricTab) {
      case 'mae': return m.test_mae;
      case 'rmse': return m.test_rmse;
      case 'r2': return m.test_r2;
      case 'w20': return m.w20;
    }
  };

  const chartData = sortedByMae.map(m => ({
    name: m.short,
    val: getMetricVal(m),
    isProposed: m.is_proposed,
    isHistory: typeof m.inputs === 'string' && m.inputs.includes('History'),
    isEnsemble: m.family.includes('Ensemble'),
    id: m.id
  }));

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-white p-5 rounded border border-[#E5E7EB] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#213F80] text-white font-bold">
              BENCHMARK EVALUATION
            </span>
            <span className="text-xs text-[#737B86] font-mono">11 Base Learners + 3 Ensemble Topologies</span>
          </div>
          <h2 className="text-xl font-bold font-mono text-[#213F80]">
            Prognostic Model Performance Comparison
          </h2>
          <p className="text-xs text-[#737B86] mt-0.5">
            Evaluated on 100 unseen NASA test engines (frozen models, single prediction per engine at final cycle).
            Distinguishing 5-fold CV vs final NASA test performance.
          </p>
        </div>

        {/* Metric Selector Tabs */}
        <div className="flex items-center bg-[#F7F7F4] p-1 rounded border border-[#E5E7EB]">
          <button
            onClick={() => setMetricTab('mae')}
            className={`px-3 py-1.5 text-xs font-mono font-bold rounded transition-colors ${
              metricTab === 'mae' ? 'bg-[#213F80] text-white shadow-xs' : 'text-[#737B86] hover:text-[#202631]'
            }`}
          >
            MAE (cycles) ↓
          </button>
          <button
            onClick={() => setMetricTab('rmse')}
            className={`px-3 py-1.5 text-xs font-mono font-bold rounded transition-colors ${
              metricTab === 'rmse' ? 'bg-[#213F80] text-white shadow-xs' : 'text-[#737B86] hover:text-[#202631]'
            }`}
          >
            RMSE ↓
          </button>
          <button
            onClick={() => setMetricTab('r2')}
            className={`px-3 py-1.5 text-xs font-mono font-bold rounded transition-colors ${
              metricTab === 'r2' ? 'bg-[#213F80] text-white shadow-xs' : 'text-[#737B86] hover:text-[#202631]'
            }`}
          >
            R² Score ↑
          </button>
          <button
            onClick={() => setMetricTab('w20')}
            className={`px-3 py-1.5 text-xs font-mono font-bold rounded transition-colors ${
              metricTab === 'w20' ? 'bg-[#213F80] text-white shadow-xs' : 'text-[#737B86] hover:text-[#202631]'
            }`}
          >
            ±20 Band (%) ↑
          </button>
        </div>
      </div>

      {/* HORIZONTAL MODEL-RANKING BAR CHART */}
      <div className="bg-white p-5 rounded border border-[#E5E7EB] shadow-xs">
        <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-4">
          <div>
            <h3 className="text-sm font-bold text-[#213F80] font-mono uppercase tracking-wider flex items-center space-x-2">
              <BarChart3 className="w-4 h-4 text-[#C6A66B]" />
              <span>Model Leaderboard: {metricTab.toUpperCase()} Ranking (NASA Test Fleet)</span>
            </h3>
            <p className="text-xs text-[#737B86]">
              {metricTab === 'mae'
                ? 'Primary ranking metric: Average error in cycles. Lower is superior.'
                : metricTab === 'rmse'
                ? 'Root Mean Square Error: Penalizes larger deviations more heavily.'
                : metricTab === 'r2'
                ? 'Coefficient of Determination: Proportion of RUL variance explained (1.0 = ideal).'
                : 'Proportion of test engines predicted within operational ±20 cycle tolerance band.'}
            </p>
          </div>
          <span className="text-xs font-mono text-[#A48348] font-bold">
            Proposed: 9.80 cycles MAE
          </span>
        </div>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 5, right: 30, left: 30, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#F0F0F0" />
              <XAxis
                type="number"
                tick={{ fontSize: 10, fill: '#737B86' }}
                domain={metricTab === 'r2' ? [0.65, 0.95] : metricTab === 'w20' ? [30, 90] : [0, 20]}
              />
              <YAxis
                type="category"
                dataKey="name"
                tick={{ fontSize: 11, fill: '#202631', fontFamily: 'monospace' }}
                width={130}
              />
              <Tooltip
                content={({ payload }) => {
                  if (payload && payload.length) {
                    const d = payload[0].payload;
                    return (
                      <div className="bg-[#162B57] text-white p-2.5 rounded text-xs font-mono shadow-md">
                        <div className="font-bold text-[#C6A66B]">{d.name}</div>
                        <div>
                          {metricTab.toUpperCase()}: <span className="font-bold">{d.val}</span>
                        </div>
                        <div className="text-[10px] text-[#9DB2E2]">
                          {d.isProposed
                            ? '★ PROPOSED WEIGHTED ENSEMBLE'
                            : d.isHistory
                            ? '43-Input History Feature Model'
                            : '15-Input Baseline Model'}
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar
                dataKey="val"
                radius={[0, 4, 4, 0]}
                onClick={(item: any) => item && item.id && setSelectedModelId(String(item.id))}
                className="cursor-pointer"
              >
                {chartData.map((entry, index) => {
                  const fill = entry.isProposed
                    ? '#C6A66B' // Gold for proposed
                    : entry.isEnsemble
                    ? '#213F80' // Navy for ensembles
                    : entry.isHistory
                    ? '#3159A8' // Medium blue for history
                    : '#9DB2E2'; // Muted for baseline
                  return <Cell key={`cell-${index}`} fill={fill} />;
                })}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="mt-3 flex flex-wrap items-center justify-between text-xs font-mono pt-3 border-t border-gray-100 gap-2">
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1.5">
              <span className="w-3 h-3 bg-[#C6A66B] rounded"></span>
              <span className="font-bold text-[#202631]">Proposed Weighted Avg (9.80 MAE)</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <span className="w-3 h-3 bg-[#213F80] rounded"></span>
              <span>Ensemble Topologies</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <span className="w-3 h-3 bg-[#3159A8] rounded"></span>
              <span>43 History Features (-H)</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <span className="w-3 h-3 bg-[#9DB2E2] rounded"></span>
              <span>15 Baseline Inputs</span>
            </span>
          </div>
          <span className="text-[#737B86]">Click any bar to inspect hyperparameters</span>
        </div>
      </div>

      {/* COMPLETE PERFORMANCE BENCHMARK TABLE (ACTUAL RESEARCH RESULTS) */}
      <div className="bg-white p-5 rounded border border-[#E5E7EB] shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-gray-100 mb-4 gap-2">
          <div>
            <h3 className="text-sm font-bold text-[#213F80] font-mono uppercase tracking-wider">
              Complete Cross-Validation vs NASA Test Results (All 14 Models)
            </h3>
            <p className="text-xs text-[#737B86]">
              CV: 5-Fold GroupKFold by engine (capped target). Test: 100 unseen NASA test engines (raw RUL).
            </p>
          </div>
          <span className="text-[11px] font-mono px-2.5 py-1 rounded bg-[#F2EBDD] text-[#213F80] font-bold border border-[#C6A66B]/50">
            Gold Highlight = Proposed Model
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="bg-[#213F80] text-white">
                <th rowSpan={2} className="py-2.5 px-3">Model</th>
                <th rowSpan={2} className="py-2.5 px-2">Inputs</th>
                <th colSpan={3} className="py-1 px-3 text-center border-l border-[#3159A8] bg-[#162B57]">
                  5-Fold CV (Capped 125)
                </th>
                <th colSpan={5} className="py-1 px-3 text-center border-l border-[#3159A8] bg-[#2A4FA6]">
                  NASA Test Fleet (100 Engines)
                </th>
              </tr>
              <tr className="bg-[#162B57] text-[#9DB2E2] text-[11px]">
                <th className="py-1.5 px-2 text-right border-l border-[#3159A8]">MAE</th>
                <th className="py-1.5 px-2 text-right">RMSE</th>
                <th className="py-1.5 px-2 text-right">R²</th>
                <th className="py-1.5 px-2 text-right border-l border-[#3159A8] text-white">MAE</th>
                <th className="py-1.5 px-2 text-right text-white">RMSE</th>
                <th className="py-1.5 px-2 text-right text-white">R²</th>
                <th className="py-1.5 px-2 text-right text-[#C6A66B]">±10c (%)</th>
                <th className="py-1.5 px-2 text-right text-[#C6A66B]">±20c (%)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data.models.map((m) => {
                const isProposed = m.is_proposed;
                const isSelected = selectedModelId === m.id;

                return (
                  <tr
                    key={m.id}
                    onClick={() => setSelectedModelId(m.id)}
                    className={`hover:bg-[#F2EBDD]/50 cursor-pointer transition-colors ${
                      isProposed
                        ? 'bg-[#F2EBDD]/70 font-semibold border-l-4 border-[#C6A66B]'
                        : isSelected
                        ? 'bg-blue-50/70'
                        : ''
                    }`}
                  >
                    <td className="py-2.5 px-3 text-[#202631] font-bold flex items-center space-x-1.5">
                      {isProposed && <Trophy className="w-3.5 h-3.5 text-[#C6A66B] shrink-0" />}
                      <span>{m.name}</span>
                    </td>
                    <td className="py-2.5 px-2 text-[#737B86]">{m.inputs}</td>
                    {/* CV Columns */}
                    <td className="py-2.5 px-2 text-right border-l border-gray-100 text-[#737B86]">
                      {m.val_mae.toFixed(2)}
                    </td>
                    <td className="py-2.5 px-2 text-right text-[#737B86]">{m.val_rmse.toFixed(2)}</td>
                    <td className="py-2.5 px-2 text-right text-[#737B86]">{m.val_r2.toFixed(3)}</td>
                    {/* Test Columns */}
                    <td
                      className={`py-2.5 px-2 text-right border-l border-gray-100 font-bold ${
                        isProposed ? 'text-[#C6A66B] text-sm' : 'text-[#213F80]'
                      }`}
                    >
                      {m.test_mae.toFixed(2)}
                    </td>
                    <td className="py-2.5 px-2 text-right font-medium text-[#202631]">
                      {m.test_rmse.toFixed(2)}
                    </td>
                    <td className="py-2.5 px-2 text-right font-medium text-[#202631]">
                      {m.test_r2.toFixed(3)}
                    </td>
                    <td className="py-2.5 px-2 text-right font-semibold text-[#3D8069]">
                      {m.w10.toFixed(0)}%
                    </td>
                    <td className="py-2.5 px-2 text-right font-semibold text-[#3D8069]">
                      {m.w20.toFixed(0)}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* SELECTED MODEL HYPERPARAMETERS & SPECIFICATION DRAWER */}
      <div className="bg-[#162B57] text-white p-5 rounded border border-[#213F80] shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#3159A8] mb-4 gap-2">
          <div className="flex items-center space-x-3">
            <Cpu className="w-5 h-5 text-[#C6A66B]" />
            <div>
              <span className="text-sm font-bold font-mono text-[#F2EBDD]">
                Model Architecture Dossier: {selectedModel.name}
              </span>
              <span className="text-xs text-[#9DB2E2] font-mono block">
                Family: {selectedModel.family} • Feature Dimension: {selectedModel.inputs}
              </span>
            </div>
          </div>
          <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#213F80] text-[#C6A66B] font-bold border border-[#C6A66B]/30">
            MAE: {selectedModel.test_mae} cycles (Rank #{sortedByMae.findIndex(m => m.id === selectedModel.id) + 1} of 14)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs font-mono">
          <div>
            <span className="text-[10px] uppercase text-[#9DB2E2] block mb-1">Hyperparameters</span>
            {selectedModel.id.includes('xgb') ? (
              <div className="space-y-1 text-[#F2EBDD]">
                <div>trees: <strong>300</strong></div>
                <div>learning_rate: <strong>0.05</strong></div>
                <div>max_depth: <strong>4</strong></div>
                <div>subsample / colsample: <strong>0.8 / 0.8</strong></div>
                <div>random_state: <strong>42</strong></div>
              </div>
            ) : selectedModel.id.includes('lgbm') ? (
              <div className="space-y-1 text-[#F2EBDD]">
                <div>trees: <strong>400</strong></div>
                <div>learning_rate: <strong>0.03</strong></div>
                <div>num_leaves: <strong>15</strong></div>
                <div>min_child_samples: <strong>40</strong></div>
                <div>subsample / colsample: <strong>0.8 / 0.8</strong></div>
              </div>
            ) : selectedModel.id.includes('mlp') ? (
              <div className="space-y-1 text-[#F2EBDD]">
                <div>hidden_layers: <strong>(64, 32)</strong></div>
                <div>activation: <strong>ReLU</strong></div>
                <div>optimizer: <strong>Adam</strong></div>
                <div>early_stopping: <strong>patience 15</strong></div>
                <div>StandardScaler: <strong>Fitted on training folds</strong></div>
              </div>
            ) : selectedModel.id.includes('et') ? (
              <div className="space-y-1 text-[#F2EBDD]">
                <div>n_estimators: <strong>200</strong></div>
                <div>split_criterion: <strong>randomized thresholds</strong></div>
                <div>parallel_trees: <strong>variance reduction</strong></div>
                <div>NASA PHM Score: <strong>267.0 (Best among trees)</strong></div>
              </div>
            ) : selectedModel.id === 'weighted' ? (
              <div className="space-y-1 text-[#F2EBDD]">
                <div>solver: <strong>SLSQP (Sequential Least Squares)</strong></div>
                <div>constraints: <strong>wₖ ≥ 0, Σ wₖ = 1</strong></div>
                <div>loss_objective: <strong>Out-of-fold MAE minimization</strong></div>
                <div>CV validation: <strong>Nested 5-fold CV (8.36 MAE)</strong></div>
              </div>
            ) : (
              <div className="space-y-1 text-[#F2EBDD]">
                <div>regularization: <strong>Least squares baseline</strong></div>
                <div>scaling: <strong>StandardScaler (training folds only)</strong></div>
                <div>features: <strong>15 baseline inputs</strong></div>
              </div>
            )}
          </div>

          <div>
            <span className="text-[10px] uppercase text-[#9DB2E2] block mb-1">Error Distribution</span>
            <div className="space-y-1 text-[#F2EBDD]">
              <div>Test MAE: <strong>{selectedModel.test_mae} cycles</strong></div>
              <div>Test RMSE: <strong>{selectedModel.test_rmse} cycles</strong></div>
              <div>R² Score: <strong>{selectedModel.test_r2}</strong></div>
              <div>Within ±10 cycles: <strong>{selectedModel.w10}%</strong></div>
              <div>Within ±20 cycles: <strong>{selectedModel.w20}%</strong></div>
              <div>Prediction Bias: <strong>{selectedModel.bias > 0 ? `+${selectedModel.bias}` : selectedModel.bias} cycles</strong></div>
            </div>
          </div>

          <div>
            <span className="text-[10px] uppercase text-[#9DB2E2] block mb-1">Engineering Assessment</span>
            <p className="text-[#9DB2E2] leading-relaxed">
              {selectedModel.is_proposed
                ? 'Proposed configuration: Non-negative weighted average combines LightGBM-H (0.478), ExtraTrees-H (0.291), and XGBoost-H (0.217). Errors cancel across different tree topologies, securing best-in-fleet 9.80 MAE.'
                : typeof selectedModel.inputs === 'string' && selectedModel.inputs.includes('History')
                ? 'History feature set (-H) captures cumulative HPC degradation via 10-cycle trailing averages and baseline deltas. Drops error by >3.5 cycles compared to 15 baseline inputs.'
                : '15-input baseline learner relying solely on instantaneous sensor snapshots. Suffers higher variance in early flight cycles due to absence of temporal trend context.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
