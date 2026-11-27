import React from 'react';
import {
  LayoutDashboard,
  Gauge,
  Calculator,
  Activity,
  BarChart3,
  GitCompare,
  Workflow,
  FlaskConical,
  Info,
  ChevronRight
} from 'lucide-react';
import { ViewTab } from '../types';

interface SidebarProps {
  currentTab: ViewTab;
  onTabChange: (tab: ViewTab) => void;
}

interface NavItem {
  id: ViewTab;
  label: string;
  badge?: string;
  icon: React.ComponentType<{ className?: string }>;
  sublabel: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentTab, onTabChange }) => {
  const navItems: NavItem[] = [
    {
      id: 'overview',
      label: 'Overview',
      badge: '9.80 MAE',
      icon: LayoutDashboard,
      sublabel: 'Executive telemetry & KPIs'
    },
    {
      id: 'monitoring',
      label: 'Engine Monitoring',
      icon: Gauge,
      sublabel: '100 test fleet telemetry'
    },
    {
      id: 'prediction',
      label: 'RUL Prediction',
      icon: Calculator,
      sublabel: 'Interactive inference engine'
    },
    {
      id: 'sensors',
      label: 'Sensor Analytics',
      badge: '14/21',
      icon: Activity,
      sublabel: 'Variance & correlations'
    },
    {
      id: 'performance',
      label: 'Model Performance',
      icon: BarChart3,
      sublabel: '14 models benchmark'
    },
    {
      id: 'comparison',
      label: 'Comparison & Precision',
      badge: 'Matrices',
      icon: GitCompare,
      sublabel: 'Ensemble & precision matrix'
    },
    {
      id: 'methodology',
      label: 'Methodology',
      icon: Workflow,
      sublabel: '8-stage ML engineering pipeline'
    },
    {
      id: 'ablation',
      label: 'Ablation & Loss',
      icon: FlaskConical,
      sublabel: 'Target cap & history gain'
    },
    {
      id: 'about',
      label: 'About Project',
      icon: Info,
      sublabel: 'NASA Ames PCoE & credits'
    }
  ];

  return (
    <aside className="w-64 bg-[#162B57] text-white flex flex-col justify-between shrink-0 border-r border-[#213F80] select-none">
      <div>
        {/* Navigation Section Title */}
        <div className="px-5 py-4 text-[10px] uppercase font-mono tracking-wider text-[#9DB2E2] font-semibold flex items-center justify-between border-b border-[#213F80]">
          <span>Flight Deck Navigation</span>
          <span className="text-[#C6A66B]">v1.0.0</span>
        </div>

        {/* Navigation Links */}
        <nav className="p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded text-left transition-all duration-150 group ${
                  isActive
                    ? 'bg-[#213F80] text-white shadow-sm border-l-4 border-[#C6A66B]'
                    : 'text-[#9DB2E2] hover:bg-[#213F80]/50 hover:text-white'
                }`}
              >
                <div className="flex items-center space-x-3 min-w-0">
                  <Icon
                    className={`w-4 h-4 shrink-0 transition-colors ${
                      isActive ? 'text-[#C6A66B]' : 'text-[#9DB2E2] group-hover:text-white'
                    }`}
                  />
                  <div className="truncate">
                    <div className="flex items-center space-x-2">
                      <span className={`text-xs font-semibold ${isActive ? 'text-white' : 'text-[#F2EBDD]'}`}>
                        {item.label}
                      </span>
                      {item.badge && (
                        <span
                          className={`text-[9px] font-mono px-1.5 py-0.2 rounded font-bold uppercase ${
                            isActive
                              ? 'bg-[#C6A66B] text-[#162B57]'
                              : 'bg-[#213F80] text-[#C6A66B] border border-[#C6A66B]/30'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] text-[#9DB2E2]/70 truncate">{item.sublabel}</p>
                  </div>
                </div>

                <ChevronRight
                  className={`w-3.5 h-3.5 transition-transform ${
                    isActive ? 'text-[#C6A66B] translate-x-0.5' : 'text-transparent group-hover:text-[#9DB2E2]'
                  }`}
                />
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Info Box */}
      <div className="p-4 m-3 rounded bg-[#213F80]/60 border border-[#3159A8]/40 text-xs">
        <div className="flex items-center space-x-2 mb-1.5">
          <div className="w-2 h-2 rounded-full bg-[#C6A66B]"></div>
          <span className="font-semibold text-white text-[11px]">Primary Benchmark</span>
        </div>
        <div className="text-[10px] font-mono text-[#F2EBDD]/90 space-y-0.5">
          <div className="flex justify-between">
            <span className="text-[#9DB2E2]">Weighted MAE:</span>
            <span className="font-bold text-[#C6A66B]">9.80 cycles</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#9DB2E2]">Test RMSE:</span>
            <span className="font-bold text-white">13.51 cycles</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#9DB2E2]">±20 Band:</span>
            <span className="font-bold text-emerald-300">83.0%</span>
          </div>
        </div>
        <div className="mt-2.5 pt-2 border-t border-[#3159A8]/50 text-[9px] text-[#9DB2E2]/80 font-mono">
          Vinayak Nayyar (1024030924)
        </div>
      </div>
    </aside>
  );
};
