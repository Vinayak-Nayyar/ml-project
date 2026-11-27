import React, { useState } from 'react';
import { Info, AlertTriangle, Layers, Eye, CheckCircle2 } from 'lucide-react';
import { EngineRecord } from '../types';

interface TurbofanSchematicProps {
  engine?: EngineRecord;
}

interface ComponentDetail {
  id: string;
  name: string;
  fullName: string;
  spool: string;
  sensors: string[];
  role: string;
  degradationStatus: 'nominal' | 'primary_fault' | 'secondary_stress';
  notes: string;
}

const COMPONENTS: ComponentDetail[] = [
  {
    id: 'FAN',
    name: 'FAN',
    fullName: 'Low-Pressure Fan & Intake',
    spool: 'Low Pressure (LP) Spool',
    sensors: ['s8 (Nf 2388 rpm)', 's13 (NRf)', 's15 (Bypass 8.4)'],
    role: 'Provides the majority of bypass thrust (90,000 lb thrust class).',
    degradationStatus: 'nominal',
    notes: 'Constant fan inlet temperature (T2 s1) & pressure (P2 s5) in FD001 sea-level environment.'
  },
  {
    id: 'LPC',
    name: 'LPC',
    fullName: 'Low-Pressure Compressor (Booster)',
    spool: 'Low Pressure (LP) Spool',
    sensors: ['s2 (T24 642°R)'],
    role: 'Supercharges core airflow entering the high-pressure spool.',
    degradationStatus: 'nominal',
    notes: 'T24 shows minor thermal climb as upstream HPC resistance increases.'
  },
  {
    id: 'HPC',
    name: 'HPC',
    fullName: 'High-Pressure Compressor (Fault Locus)',
    spool: 'High Pressure (HP) Spool',
    sensors: ['s3 (T30 1588°R)', 's7 (P30 554 psia)', 's11 (Ps30 47.3 psia)', 's17 (htBleed)'],
    role: 'Compresses air to ignition pressures prior to the combustor.',
    degradationStatus: 'primary_fault',
    notes: 'PRIMARY DEGRADATION REGION IN FD001. Efficiency drop & flow capacity decay cause severe T30 rise & P30 drop.'
  },
  {
    id: 'CC',
    name: 'CC',
    fullName: 'Combustor / Combustion Chamber',
    spool: 'Stationary Burner',
    sensors: ['s12 (phi fuel ratio)', 's16 (farB constant)'],
    role: 'Injects and ignites jet fuel, producing high-energy gas stream.',
    degradationStatus: 'secondary_stress',
    notes: 'Fuel flow ratio (s12) decreases as thermal efficiency degrades under constant thrust demand.'
  },
  {
    id: 'HPT',
    name: 'HPT',
    fullName: 'High-Pressure Turbine',
    spool: 'High Pressure (HP) Spool',
    sensors: ['s9 (Nc 9050 rpm)', 's14 (NRc 8130 rpm)', 's20 (W31 bleed)'],
    role: 'Drives the HPC compressor shaft via high-temperature expansion.',
    degradationStatus: 'secondary_stress',
    notes: 'Core speeds (s9, s14) correlate at 0.96; compensatory speed increases as HPC work becomes inefficient.'
  },
  {
    id: 'LPT',
    name: 'LPT',
    fullName: 'Low-Pressure Turbine',
    spool: 'Low Pressure (LP) Spool',
    sensors: ['s4 (T50 1400°R)', 's21 (W32 bleed)'],
    role: 'Extracts remaining thermal energy to power the front Fan and LPC.',
    degradationStatus: 'secondary_stress',
    notes: 'T50 (outlet temp) shows consistent upward trajectory tracking cumulative system degradation.'
  },
  {
    id: 'NOZ',
    name: 'NOZ',
    fullName: 'Exhaust Nozzle & Mixer',
    spool: 'Stationary Airframe Duct',
    sensors: ['s10 (EPR 1.30)', 'Core / Bypass exhaust'],
    role: 'Expels mixed high-velocity jet stream to generate net thrust.',
    degradationStatus: 'nominal',
    notes: 'Exhaust pressure ratio remains invariant at nominal sea level.'
  }
];

export const TurbofanSchematic: React.FC<TurbofanSchematicProps> = ({ engine }) => {
  const [selectedComp, setSelectedComp] = useState<string>('HPC');
  const [viewMode, setViewMode] = useState<'schematic' | 'blueprint'>('schematic');

  const compData = COMPONENTS.find(c => c.id === selectedComp) || COMPONENTS[2];

  return (
    <div className="bg-white rounded border border-[#E5E7EB] shadow-sm overflow-hidden">
      {/* Header Bar */}
      <div className="px-5 py-3 bg-[#213F80] text-white flex items-center justify-between border-b border-[#3159A8]">
        <div className="flex items-center space-x-2.5">
          <Layers className="w-4 h-4 text-[#C6A66B]" />
          <span className="text-xs font-bold font-mono tracking-wider uppercase">
            Two-Spool Turbofan Cross-Sectional Architecture
          </span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#C6A66B] text-[#213F80] font-bold font-mono">
            HPC FAULT FOCUS
          </span>
        </div>

        {/* View mode toggle */}
        <div className="flex items-center space-x-1 bg-[#162B57] p-0.5 rounded border border-[#3159A8]">
          <button
            onClick={() => setViewMode('schematic')}
            className={`px-2.5 py-1 text-[11px] font-mono rounded transition-colors ${
              viewMode === 'schematic' ? 'bg-[#3159A8] text-white font-bold' : 'text-[#9DB2E2] hover:text-white'
            }`}
          >
            Interactive Vector
          </button>
          <button
            onClick={() => setViewMode('blueprint')}
            className={`px-2.5 py-1 text-[11px] font-mono rounded transition-colors ${
              viewMode === 'blueprint' ? 'bg-[#3159A8] text-white font-bold' : 'text-[#9DB2E2] hover:text-white'
            }`}
          >
            NASA PPT Diagram
          </button>
        </div>
      </div>

      {/* Main Diagram Area */}
      <div className="p-5 bg-gradient-to-b from-[#F7F7F4] to-[#F2EBDD]/50">
        {viewMode === 'blueprint' ? (
          <div className="relative rounded bg-white p-3 border border-[#E5E7EB] flex flex-col items-center">
            <div className="text-xs font-mono text-[#737B86] mb-2 self-start flex items-center space-x-2">
              <Eye className="w-3.5 h-3.5 text-[#213F80]" />
              <span>Authentic Turbofan Cross-Section & Sensor Placement (Slides 1 & 2)</span>
            </div>
            <img
              src="/assets/image1.png"
              alt="NASA Turbofan Cross-Section"
              className="max-h-64 object-contain rounded border border-gray-200 shadow-sm"
              onError={(e) => {
                // fallback to SVG if image not found
                e.currentTarget.style.display = 'none';
              }}
            />
            <div className="mt-3 text-[11px] text-[#202631] font-mono bg-[#F2EBDD] px-3 py-1.5 rounded border border-[#C6A66B]/50 w-full text-center">
              NASA C-MAPSS FD001 Fault Mode: Progressive High-Pressure Compressor (HPC) degradation highlighted in gold.
            </div>
          </div>
        ) : (
          <div className="relative">
            {/* SVG Interactive Architecture */}
            <div className="bg-[#162B57] rounded-lg p-4 border border-[#213F80] shadow-inner">
              <svg viewBox="0 0 920 340" className="w-full h-auto select-none">
                <defs>
                  {/* Subtle linear gradients */}
                  <linearGradient id="fanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3159A8" />
                    <stop offset="100%" stopColor="#213F80" />
                  </linearGradient>
                  <linearGradient id="hpcDegradedGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#D4AF37" />
                    <stop offset="100%" stopColor="#8C6E28" />
                  </linearGradient>
                  <linearGradient id="hpcSelectedGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFE082" />
                    <stop offset="100%" stopColor="#C6A66B" />
                  </linearGradient>
                  <linearGradient id="combustorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#C94C45" />
                    <stop offset="100%" stopColor="#8A2E28" />
                  </linearGradient>
                  <linearGradient id="casingGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#3F4E65" />
                    <stop offset="100%" stopColor="#202A38" />
                  </linearGradient>
                </defs>

                {/* Outer Nacelle & Bypass Duct */}
                <path
                  d="M 40,60 Q 300,45 880,75 L 870,110 Q 300,95 100,105 Z"
                  fill="url(#casingGrad)"
                  stroke="#5A6D88"
                  strokeWidth="1.5"
                  opacity="0.85"
                />
                <path
                  d="M 40,280 Q 300,295 880,265 L 870,230 Q 300,245 100,235 Z"
                  fill="url(#casingGrad)"
                  stroke="#5A6D88"
                  strokeWidth="1.5"
                  opacity="0.85"
                />

                {/* Central Shafts (Two-Spool) */}
                {/* LP Shaft */}
                <rect x="70" y="166" width="760" height="8" fill="#9DB2E2" stroke="#213F80" strokeWidth="1" />
                {/* HP Shaft (Coaxial) */}
                <rect x="290" y="159" width="370" height="22" fill="#5A6D88" stroke="#3159A8" strokeWidth="1.5" rx="3" />

                {/* Centerline Dash */}
                <line x1="20" y1="170" x2="900" y2="170" stroke="#C6A66B" strokeDasharray="6,4" strokeWidth="1" opacity="0.6" />

                {/* 1. FAN */}
                <g
                  onClick={() => setSelectedComp('FAN')}
                  className="cursor-pointer transition-transform hover:opacity-95"
                >
                  <polygon
                    points="70,75 140,95 140,245 70,265"
                    fill={selectedComp === 'FAN' ? '#3159A8' : 'url(#fanGrad)'}
                    stroke={selectedComp === 'FAN' ? '#C6A66B' : '#9DB2E2'}
                    strokeWidth={selectedComp === 'FAN' ? '3' : '1.5'}
                  />
                  {/* Fan blades details */}
                  <line x1="85" y1="90" x2="125" y2="250" stroke="#9DB2E2" strokeWidth="1.5" opacity="0.6" />
                  <line x1="105" y1="85" x2="105" y2="255" stroke="#9DB2E2" strokeWidth="1.5" opacity="0.6" />
                  <line x1="125" y1="90" x2="85" y2="250" stroke="#9DB2E2" strokeWidth="1.5" opacity="0.6" />
                  {/* Spinner Cone */}
                  <polygon points="40,170 70,140 70,200" fill="#E7DECB" stroke="#213F80" strokeWidth="1.5" />
                  <text x="105" y="174" fill="#FFFFFF" fontSize="12" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                    FAN
                  </text>
                </g>

                {/* 2. LPC (Low-Pressure Compressor) */}
                <g
                  onClick={() => setSelectedComp('LPC')}
                  className="cursor-pointer transition-transform hover:opacity-95"
                >
                  <polygon
                    points="155,115 250,125 250,215 155,225"
                    fill={selectedComp === 'LPC' ? '#3159A8' : '#213F80'}
                    stroke={selectedComp === 'LPC' ? '#C6A66B' : '#9DB2E2'}
                    strokeWidth={selectedComp === 'LPC' ? '3' : '1.5'}
                  />
                  <line x1="185" y1="120" x2="185" y2="220" stroke="#5A6D88" strokeWidth="1" strokeDasharray="2,2" />
                  <line x1="215" y1="123" x2="215" y2="217" stroke="#5A6D88" strokeWidth="1" strokeDasharray="2,2" />
                  <text x="202" y="174" fill="#FFFFFF" fontSize="12" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                    LPC
                  </text>
                </g>

                {/* 3. HPC (High-Pressure Compressor) - PRIMARY FAULT IN GOLD */}
                <g
                  onClick={() => setSelectedComp('HPC')}
                  className="cursor-pointer transition-transform hover:opacity-95"
                >
                  <polygon
                    points="265,128 410,138 410,202 265,212"
                    fill={selectedComp === 'HPC' ? 'url(#hpcSelectedGrad)' : 'url(#hpcDegradedGrad)'}
                    stroke="#FFE082"
                    strokeWidth={selectedComp === 'HPC' ? '3.5' : '2'}
                    filter="drop-shadow(0 0 6px rgba(212, 175, 55, 0.6))"
                  />
                  {/* Compressor stages */}
                  <line x1="300" y1="131" x2="300" y2="209" stroke="#523F12" strokeWidth="1.2" />
                  <line x1="335" y1="134" x2="335" y2="206" stroke="#523F12" strokeWidth="1.2" />
                  <line x1="370" y1="136" x2="370" y2="204" stroke="#523F12" strokeWidth="1.2" />
                  <text x="337" y="174" fill="#162B57" fontSize="13" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                    HPC ★
                  </text>
                  {/* Callout pulse */}
                  <circle cx="337" cy="120" r="4" fill="#C6A66B" />
                  <text x="337" y="112" fill="#C6A66B" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                    FAULT ZONE
                  </text>
                </g>

                {/* 4. CC (Combustor) */}
                <g
                  onClick={() => setSelectedComp('CC')}
                  className="cursor-pointer transition-transform hover:opacity-95"
                >
                  <rect
                    x="425"
                    y="136"
                    width="95"
                    height="68"
                    rx="4"
                    fill={selectedComp === 'CC' ? '#E5534B' : 'url(#combustorGrad)'}
                    stroke={selectedComp === 'CC' ? '#C6A66B' : '#E57373'}
                    strokeWidth={selectedComp === 'CC' ? '3' : '1.5'}
                  />
                  <circle cx="472" cy="170" r="14" fill="#F44336" opacity="0.4" />
                  <text x="472" y="174" fill="#FFFFFF" fontSize="12" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                    CC
                  </text>
                </g>

                {/* 5. HPT (High-Pressure Turbine) */}
                <g
                  onClick={() => setSelectedComp('HPT')}
                  className="cursor-pointer transition-transform hover:opacity-95"
                >
                  <polygon
                    points="535,134 595,128 595,212 535,206"
                    fill={selectedComp === 'HPT' ? '#3159A8' : '#2A4FA6'}
                    stroke={selectedComp === 'HPT' ? '#C6A66B' : '#9DB2E2'}
                    strokeWidth={selectedComp === 'HPT' ? '3' : '1.5'}
                  />
                  <text x="565" y="174" fill="#FFFFFF" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                    HPT
                  </text>
                </g>

                {/* 6. LPT (Low-Pressure Turbine) */}
                <g
                  onClick={() => setSelectedComp('LPT')}
                  className="cursor-pointer transition-transform hover:opacity-95"
                >
                  <polygon
                    points="610,126 730,112 730,228 610,214"
                    fill={selectedComp === 'LPT' ? '#3159A8' : '#213F80'}
                    stroke={selectedComp === 'LPT' ? '#C6A66B' : '#9DB2E2'}
                    strokeWidth={selectedComp === 'LPT' ? '3' : '1.5'}
                  />
                  <line x1="650" y1="122" x2="650" y2="218" stroke="#5A6D88" strokeWidth="1" strokeDasharray="2,2" />
                  <line x1="690" y1="117" x2="690" y2="223" stroke="#5A6D88" strokeWidth="1" strokeDasharray="2,2" />
                  <text x="670" y="174" fill="#FFFFFF" fontSize="12" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                    LPT
                  </text>
                </g>

                {/* 7. NOZ (Nozzle) */}
                <g
                  onClick={() => setSelectedComp('NOZ')}
                  className="cursor-pointer transition-transform hover:opacity-95"
                >
                  <polygon
                    points="745,108 850,90 850,250 745,232"
                    fill={selectedComp === 'NOZ' ? '#3F4E65' : '#202A38'}
                    stroke={selectedComp === 'NOZ' ? '#C6A66B' : '#5A6D88'}
                    strokeWidth={selectedComp === 'NOZ' ? '3' : '1.5'}
                  />
                  <text x="797" y="174" fill="#E7DECB" fontSize="12" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                    NOZ
                  </text>
                </g>

                {/* Airflow Velocity Arrows */}
                <g opacity="0.6">
                  <path d="M 20,95 L 45,95 M 35,90 L 45,95 L 35,100" stroke="#9DB2E2" strokeWidth="2" fill="none" />
                  <path d="M 20,170 L 45,170 M 35,165 L 45,170 L 35,175" stroke="#9DB2E2" strokeWidth="2" fill="none" />
                  <path d="M 20,245 L 45,245 M 35,240 L 45,245 L 35,250" stroke="#9DB2E2" strokeWidth="2" fill="none" />
                  <path d="M 860,170 L 895,170 M 885,165 L 895,170 L 885,175" stroke="#C6A66B" strokeWidth="2" fill="none" />
                </g>

                {/* Bottom Sensor Key Labels */}
                <text x="105" y="305" fill="#9DB2E2" fontSize="10" textAnchor="middle" fontFamily="monospace">s8, s13 (Fan)</text>
                <text x="202" y="305" fill="#9DB2E2" fontSize="10" textAnchor="middle" fontFamily="monospace">s2 (T24)</text>
                <text x="337" y="305" fill="#C6A66B" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">s3, s7, s11 (HPC)</text>
                <text x="472" y="305" fill="#E57373" fontSize="10" textAnchor="middle" fontFamily="monospace">s12 (phi)</text>
                <text x="565" y="305" fill="#9DB2E2" fontSize="10" textAnchor="middle" fontFamily="monospace">s9, s14, s20</text>
                <text x="670" y="305" fill="#9DB2E2" fontSize="10" textAnchor="middle" fontFamily="monospace">s4 (T50), s21</text>
                <text x="797" y="305" fill="#9DB2E2" fontSize="10" textAnchor="middle" fontFamily="monospace">s10, s15 (BPR)</text>
              </svg>
            </div>

            {/* Click instructions banner */}
            <div className="flex items-center justify-between mt-2 px-2 text-[11px] text-[#737B86] font-mono">
              <span>Click any component stage to inspect telemetry channels and physical degradation role</span>
              <span className="text-[#A48348] font-semibold">Gold component (HPC) = Primary FD001 wear zone</span>
            </div>
          </div>
        )}

        {/* Selected Component Technical Spec Drawer */}
        <div className="mt-4 p-4 rounded bg-white border border-[#E5E7EB] shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-2 border-b border-gray-100 mb-3 gap-2">
            <div className="flex items-center space-x-3">
              <span className="text-lg font-bold font-mono text-[#213F80]">{compData.name}</span>
              <span className="text-sm font-semibold text-[#202631]">{compData.fullName}</span>
              <span className="text-xs px-2 py-0.5 rounded bg-[#F2EBDD] text-[#737B86] font-mono">
                {compData.spool}
              </span>
            </div>

            {compData.degradationStatus === 'primary_fault' ? (
              <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded bg-[#C6A66B]/20 text-[#A48348] text-xs font-mono font-bold border border-[#C6A66B]/50">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>PRIMARY FAULT LOCUS (FD001)</span>
              </span>
            ) : compData.degradationStatus === 'secondary_stress' ? (
              <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded bg-amber-50 text-amber-700 text-xs font-mono">
                <Info className="w-3.5 h-3.5" />
                <span>SECONDARY THERMAL/SPEED STRESS</span>
              </span>
            ) : (
              <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 text-xs font-mono">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>NOMINAL OPERATIONAL BOUNDS</span>
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div>
              <span className="text-[10px] uppercase font-mono text-[#737B86] block mb-1">
                Active Sensor Channels
              </span>
              <div className="flex flex-wrap gap-1.5">
                {compData.sensors.map((s, idx) => (
                  <span
                    key={idx}
                    className="font-mono text-[11px] bg-[#F7F7F4] text-[#213F80] px-2 py-0.5 rounded border border-[#E5E7EB]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[10px] uppercase font-mono text-[#737B86] block mb-1">
                Physical Role
              </span>
              <p className="text-[#202631] leading-relaxed">{compData.role}</p>
            </div>

            <div>
              <span className="text-[10px] uppercase font-mono text-[#737B86] block mb-1">
                Degradation Characteristics
              </span>
              <p className="text-[#737B86] leading-relaxed">{compData.notes}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
