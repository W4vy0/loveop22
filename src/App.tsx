import React, { useState } from 'react';
import { NeonLoader } from './components/NeonLoader';
import { FallingFeathers } from './components/FallingFeathers';
import { Navbar } from './components/Navbar';
import { AgentsView } from './components/AgentsView';
import { WorldviewView } from './components/WorldviewView';
import { KoreaMapModal } from './components/KoreaMapModal';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'agents' | 'worldview'>('agents');
  const [isMapModalOpen, setIsMapModalOpen] = useState(false);
  const [feathersEnabled, setFeathersEnabled] = useState(true);

  return (
    <div className="min-h-screen bg-[#050505] text-[#e0e0e0] relative font-sans selection:bg-[#ff0055] selection:text-white">
      {/* 1. Neon Theme Initial Loading Screen */}
      {isLoading && (
        <NeonLoader onComplete={() => setIsLoading(false)} />
      )}

      {/* 2. Background Falling Feather Particle Effect */}
      <FallingFeathers enabled={feathersEnabled} count={20} speedMultiplier={1} />

      {/* 3. Main Header & Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenMapModal={() => setIsMapModalOpen(true)}
        feathersEnabled={feathersEnabled}
        setFeathersEnabled={setFeathersEnabled}
      />

      {/* 4. Main Body Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 min-h-[calc(100vh-120px)]">
        {activeTab === 'agents' && (
          <AgentsView />
        )}

        {activeTab === 'worldview' && (
          <WorldviewView />
        )}
      </main>

      {/* 5. Interactive South Korea Dispatch Map Modal */}
      <KoreaMapModal
        isOpen={isMapModalOpen}
        onClose={() => setIsMapModalOpen(false)}
      />

      {/* 6. Footer */}
      <footer className="mt-12 bg-[#0d0d0d] border-t border-white/10 py-8 text-center text-xs font-mono text-zinc-500">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p className="text-zinc-400 font-bold tracking-wider">
            EROS (CUPID SPECIAL OPERATIONS COMMAND) • 2026 KOREA LOVE RECOVERY PROJECT
          </p>
          <p className="text-[11px] text-zinc-500">
            대한민국 2026 배경 큐피드 특수작전사령부 • 13인 요원 및 거점 지휘 메인프레임
          </p>
        </div>
      </footer>
    </div>
  );
}
