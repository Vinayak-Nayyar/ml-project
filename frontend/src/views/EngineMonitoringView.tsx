import React, { useState } from 'react';
import {
  Gauge,
  Sliders,
  TrendingUp,
  AlertOctagon,
  Clock,
  Layers,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  Info
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { TurbofanDataset } from '../types';

interface EngineMonitoringViewProps {
  data: TurbofanDataset;
  currentEngineId: number;
  onSelectEngine: (id: number) => void;
}

export const EngineMonitoringView: React.FC<EngineMonitoringViewProps> = ({
  data,
  currentEngineId,
  onSelectEngine
}) => {
  const engine = data.engines.find(e => e.id === currentEngineId) || data.engines[0];
  const [selectedModel, setSelectedModel] = useState<string>('weighted');
  const [selectedSensor, setSelectedSensor] = useState<string>('s3'); // default s3 (HPC outlet temp)
  const [cycleIndex, setCycleIndex] = useState<number>(engine.history.length - 1);

  // When engine changes, ensure cycleIndex is within bounds
  React.useEffect(() => {
    setCycleIndex(engine.history.length - 1);
  }, [engine.id, engine.history.length]);

  const currentPoint = engine.history[cycleIndex] || engine.history[engine.history.length - 1];

  const retainedSensors = data.sensor_metadata.filter(s => s.retained);
  const activeSensorMeta = data.sensor_metadata.find(s => s.id === selectedSensor) || retainedSensors[0];

  const modelPrediction = engine.predictions[selectedModel] ?? engine.predicted_rul;
  const predictionError = round(modelPrediction - engine.actual_rul, 2);

  function round(val: number, decimals: number) {
    return Number(Math.round(Number(val + 'e' + decimals)) + 'e-' + decimals);
  }

  // Determine alert badge
  const isCritical = modelPrediction <= 25;
  const isWarning = modelPrediction > 25 && modelPrediction <= 50;

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="bg-white p-5 rounded border border-[#E5E7EB] shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#213F80] text-white font-bold">
              UNIT TELEMETRY DECK
            </span>
            <span className="text-xs text-[#737B86] font-mono">100 Unseen NASA Engines</span>
          </div>
          <div className="flex items-center space-x-3">
            <h2 className="text-2xl font-bold font-mono text-[#213F80]">
              Turbofan Unit #{String(engine.id).padStart(3, '0')}
            </h2>
            <span
              className={`text-xs font-mono font-bold px-2.5 py-1 rounded border ${
                isCritical
                  ? 'bg-red-50 text-red-700 border-red-200'
                  : isWarning
                  ? 'bg-amber-50 text-amber-700 border-amber-200'
                  : 'bg-emerald-50 text-emerald-700 border-emerald-200'
              }`}
            >
              {engine.degradation_stage.toUpperCase()}
            </span>
          </div>
          <p className="text-xs text-[#737B86] mt-0.5">{engine.stage_desc}</p>
        </div>

        {/* Engine and Model Switcher Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <label className="block text-[10px] font-mono uppercase text-[#737B86] mb-1">
              Select Turbofan Unit:
            </label>
            <select
              value={engine.id}
              onChange={(e) => onSelectEngine(Number(e.target.value))}
              className="bg-[#F7F7F4] text-[#202631] text-xs font-mono font-bold px-3 py-1.5 rounded border border-[#E5E7EB] focus:outline-none focus:border-[#213F80] cursor-pointer"
            >
              {data.engines.map((e) => (
                <option key={e.id} value={e.id}>
                  Engine #{String(e.id).padStart(3, '0')} (Cycle {e.max_cycle})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase text-[#737B86] mb-1">
              Active Estimator:
            </label>
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="bg-[#F7F7F4] text-[#213F80] text-xs font-mono font-bold px-3 py-1.5 rounded border border-[#C6A66B]/50 focus:outline-none focus:border-[#213F80] cursor-pointer"
            >
              {data.models.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.short} ({m.test_mae.toFixed(2)} MAE)
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* METRIC RIBBON */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded border border-[#E5E7EB] shadow-xs">
          <div className="text-[11px] font-mono text-[#737B86] uppercase">Current Observed Cycle</div>
          <div className="text-2xl font-bold font-mono text-[#213F80] my-1">
            {engine.max_cycle} <span className="text-xs font-normal text-[#737B86]">cycles</span>
          </div>
          <div className="text-[11px] text-[#737B86] font-mono">
            Inspection cycle: <span className="font-bold text-[#202631]">{currentPoint.cycle}</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#213F80] to-[#162B57] text-white p-4 rounded border border-[#C6A66B] shadow-sm">
          <div className="text-[11px] font-mono text-[#C6A66B] uppercase flex items-center justify-between">
            <span>Predicted RUL</span>
            <span className="text-[9px] bg-[#C6A66B] text-[#213F80] px-1 rounded font-bold">ESTIMATE</span>
          </div>
          <div className="text-2xl font-bold font-mono text-white my-1">
            {modelPrediction} <span className="text-xs font-normal text-[#C6A66B]">cycles</span>
          </div>
          <div className="text-[11px] text-[#9DB2E2] font-mono">
            Model: <span className="text-[#F2EBDD] font-bold">{data.models.find(m => m.id === selectedModel)?.short}</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded border border-[#E5E7EB] shadow-xs">
          <div className="text-[11px] font-mono text-[#737B86] uppercase">NASA True Ground Truth</div>
          <div className="text-2xl font-bold font-mono text-[#202631] my-1">
            {engine.actual_rul} <span className="text-xs font-normal text-[#737B86]">cycles</span>
          </div>
          <div className="text-[11px] font-mono flex items-center space-x-1">
            <span className="text-[#737B86]">Delta:</span>
            <span className={Math.abs(predictionError) <= 10 ? 'text-emerald-600 font-bold' : 'text-amber-600 font-bold'}>
              {predictionError > 0 ? `+${predictionError}` : predictionError} cycles
            </span>
          </div>
        </div>

        <div className="bg-white p-4 rounded border border-[#E5E7EB] shadow-xs">
          <div className="text-[11px] font-mono text-[#737B86] uppercase">Projected Total Life</div>
          <div className="text-2xl font-bold font-mono text-[#213F80] my-1">
            {engine.total_lifetime} <span className="text-xs font-normal text-[#737B86]">cycles</span>
          </div>
          <div className="text-[11px] text-[#737B86] font-mono">
            Fleet mean: <span className="font-semibold text-[#202631]">206.3 cycles</span>
          </div>
        </div>
      </div>

      {/* HISTORICAL CYCLE SLIDER CONTROLLER */}
      <div className="bg-[#F2EBDD]/60 p-4 rounded border border-[#C6A66B]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-2">
          <Sliders className="w-4 h-4 text-[#213F80]" />
          <div>
            <span className="text-xs font-bold font-mono text-[#213F80] uppercase">
              Time Machine: Historical Cycle Scrub
            </span>
            <span className="text-[11px] text-[#737B86] block">
              Drag slider to inspect sensor values at any operational cycle in this engine's flight history
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-3 w-full sm:w-80">
          <input
            type="range"
            min="0"
            max={engine.history.length - 1}
            value={cycleIndex}
            onChange={(e) => setCycleIndex(Number(e.target.value))}
            className="w-full accent-[#213F80] cursor-pointer"
          />
          <span className="text-xs font-mono font-bold bg-white px-2.5 py-1 rounded border border-[#E5E7EB] text-[#213F80] shrink-0">
            Cycle {currentPoint.cycle} / {engine.max_cycle}
          </span>
        </div>
      </div>

      {/* SENSOR TRAJECTORY GRAPH & SENSOR SELECTOR */}
      <div className="bg-white p-5 rounded border border-[#E5E7EB] shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-3 border-b border-gray-100 mb-4 gap-3">
          <div>
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4 text-[#213F80]" />
              <h3 className="text-sm font-bold text-[#213F80] font-mono uppercase tracking-wider">
                Sensor Degradation Trajectory
              </h3>
            </div>
            <p className="text-xs text-[#737B86]">
              Tracking {activeSensorMeta.name} ({activeSensorMeta.desc}) across {engine.max_cycle} cycles
            </p>
          </div>

          {/* Quick Sensor Channel Selector */}
          <div className="flex items-center space-x-2">
            <span className="text-xs font-mono text-[#737B86]">Channel:</span>
            <select
              value={selectedSensor}
              onChange={(e) => setSelectedSensor(e.target.value)}
              className="bg-[#F7F7F4] text-[#213F80] text-xs font-mono font-bold px-3 py-1 rounded border border-[#E5E7EB] focus:outline-none focus:border-[#213F80]"
            >
              {retainedSensors.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.id.toUpperCase()}: {s.name} — {s.desc} ({s.unit})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Trajectory Line Chart */}
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={engine.history} margin={{ top: 10, right: 30, left: 10, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
              <XAxis
                dataKey="cycle"
                tick={{ fontSize: 11, fill: '#737B86' }}
                label={{ value: 'Operating Cycle Index', position: 'insideBottom', offset: -10, fontSize: 11, fill: '#737B86' }}
              />
              <YAxis
                tick={{ fontSize: 11, fill: '#737B86' }}
                domain={['auto', 'auto']}
                label={{ value: `${activeSensorMeta.name} (${activeSensorMeta.unit})`, angle: -90, position: 'insideLeft', fontSize: 11, fill: '#737B86' }}
              />
              <Tooltip
                content={({ payload }) => {
                  if (payload && payload.length) {
                    const d = payload[0].payload;
                    return (
                      <div className="bg-[#162B57] text-white p-2.5 rounded border border-[#C6A66B]/50 shadow-md text-xs font-mono">
                        <div className="text-[#C6A66B] font-bold">Cycle {d.cycle}</div>
                        <div>
                          {activeSensorMeta.name}: {d[selectedSensor]} {activeSensorMeta.unit}
                        </div>
                        <div className="text-[#9DB2E2] text-[10px]">{activeSensorMeta.desc}</div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Line
                type="monotone"
                dataKey={selectedSensor}
                name={activeSensorMeta.name}
                stroke={activeSensorMeta.component === 'HPC' ? '#C6A66B' : '#213F80'}
                strokeWidth={2.5}
                dot={false}
                activeDot={{ r: 5, fill: '#C6A66B' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-2 text-xs font-mono text-[#737B86] flex items-center justify-between border-t border-gray-100 pt-2">
          <span>
            Physical Component: <strong className="text-[#202631]">{activeSensorMeta.component}</strong>
          </span>
          <span>
            Observed Trend: <strong className="text-[#213F80]">{activeSensorMeta.trend}</strong>
          </span>
        </div>
      </div>

      {/* 14 RETAINED SENSORS TELEMETRY TABLE */}
      <div className="bg-white p-5 rounded border border-[#E5E7EB] shadow-xs">
        <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-3">
          <div>
            <h3 className="text-sm font-bold text-[#213F80] font-mono uppercase tracking-wider">
              14 Retained Telemetry Channels (Cycle {currentPoint.cycle})
            </h3>
            <p className="text-xs text-[#737B86]">
              Filtered via 1e-5 variance threshold; constant sea-level settings excluded.
            </p>
          </div>
          <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#F2EBDD] text-[#213F80] font-bold border border-[#C6A66B]/40">
            14 Active / 21 Total
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="bg-[#F7F7F4] text-[#737B86] border-b border-[#E5E7EB]">
                <th className="py-2.5 px-3">Channel</th>
                <th className="py-2.5 px-3">Symbol</th>
                <th className="py-2.5 px-3">Description</th>
                <th className="py-2.5 px-3">Location</th>
                <th className="py-2.5 px-3 text-right">Current Value</th>
                <th className="py-2.5 px-3 text-right">Unit</th>
                <th className="py-2.5 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {retainedSensors.map((s) => {
                const val = currentPoint[s.id] ?? engine.current_sensors[s.id];
                const isSelected = selectedSensor === s.id;
                const isHpc = s.component === 'HPC';

                return (
                  <tr
                    key={s.id}
                    onClick={() => setSelectedSensor(s.id)}
                    className={`hover:bg-[#F2EBDD]/40 cursor-pointer transition-colors ${
                      isSelected ? 'bg-[#F2EBDD]/70 font-semibold' : ''
                    }`}
                  >
                    <td className="py-2 px-3 text-[#213F80] font-bold uppercase">{s.id}</td>
                    <td className="py-2 px-3 text-[#202631] font-bold">{s.name}</td>
                    <td className="py-2 px-3 text-[#737B86]">{s.desc}</td>
                    <td className="py-2 px-3">
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] ${
                          isHpc
                            ? 'bg-[#C6A66B]/20 text-[#A48348] font-bold border border-[#C6A66B]/40'
                            : 'bg-gray-100 text-[#737B86]'
                        }`}
                      >
                        {s.component}
                      </span>
                    </td>
                    <td className="py-2 px-3 text-right text-[#202631] font-bold">
                      {val !== undefined ? val.toFixed(2) : '—'}
                    </td>
                    <td className="py-2 px-3 text-right text-[#737B86]">{s.unit}</td>
                    <td className="py-2 px-3">
                      <span className="inline-flex items-center text-emerald-600 text-[10px]">
                        <CheckCircle2 className="w-3 h-3 mr-1" />
                        Nominal Stream
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
