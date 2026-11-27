import React, { useState, useEffect } from 'react';
import rawData from './data/turbofanData.json';
import { TurbofanDataset, ViewTab } from './types';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { OverviewView } from './views/OverviewView';
import { EngineMonitoringView } from './views/EngineMonitoringView';
import { RulPredictionView } from './views/RulPredictionView';
import { SensorAnalyticsView } from './views/SensorAnalyticsView';
import { ModelPerformanceView } from './views/ModelPerformanceView';
import { ModelComparisonView } from './views/ModelComparisonView';
import { MethodologyView } from './views/MethodologyView';
import { AblationStudyView } from './views/AblationStudyView';
import { AboutView } from './views/AboutView';

const data = rawData as unknown as TurbofanDataset;

export const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<ViewTab>('overview');
  const [currentEngineId, setCurrentEngineId] = useState<number>(1);
  const [backendConnected, setBackendConnected] = useState<boolean>(false);

  // Check backend health on mount
  useEffect(() => {
    fetch('/api/health')
      .then(res => res.json())
      .then(d => {
        if (d && d.status === 'OPERATIONAL') {
          setBackendConnected(true);
        }
      })
      .catch(() => {
        setBackendConnected(false);
      });
  }, []);

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#F7F7F4] text-[#202631]">
      {/* Top Aerospace Navigation Bar */}
      <Navbar
        currentEngineId={currentEngineId}
        onSelectEngine={setCurrentEngineId}
        engines={data.engines}
        backendConnected={backendConnected}
      />

      {/* Main Workspace: Left Sidebar + Scrollable View */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Flight Deck Sidebar */}
        <Sidebar currentTab={currentTab} onTabChange={setCurrentTab} />

        {/* Primary Flight Content Surface */}
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            {currentTab === 'overview' && (
              <OverviewView
                data={data}
                currentEngineId={currentEngineId}
                onSelectEngine={setCurrentEngineId}
                onNavigate={setCurrentTab}
              />
            )}

            {currentTab === 'monitoring' && (
              <EngineMonitoringView
                data={data}
                currentEngineId={currentEngineId}
                onSelectEngine={setCurrentEngineId}
              />
            )}

            {currentTab === 'prediction' && (
              <RulPredictionView
                data={data}
                currentEngineId={currentEngineId}
                onSelectEngine={setCurrentEngineId}
              />
            )}

            {currentTab === 'sensors' && (
              <SensorAnalyticsView
                data={data}
                currentEngineId={currentEngineId}
              />
            )}

            {currentTab === 'performance' && (
              <ModelPerformanceView data={data} />
            )}

            {currentTab === 'comparison' && (
              <ModelComparisonView data={data} />
            )}

            {currentTab === 'methodology' && (
              <MethodologyView />
            )}

            {currentTab === 'ablation' && (
              <AblationStudyView data={data} />
            )}

            {currentTab === 'about' && (
              <AboutView data={data} />
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
