import React, { useState, useMemo } from 'react';
import { AGENTS } from '../data/agents';
import { Agent } from '../types';
import { AgentCard } from './AgentCard';
import { AgentModal } from './AgentModal';
import { Search, Sparkles, Users, Crosshair } from 'lucide-react';

export const AgentsView: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);

  // Filter agents by name only
  const filteredAgents = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return AGENTS;
    return AGENTS.filter((agent) => agent.name.toLowerCase().includes(q));
  }, [searchQuery]);

  return (
    <div className="space-y-6 pb-12">
      {/* Page Hero Banner */}
      <div className="relative rounded-3xl p-6 sm:p-8 bg-[#0d0d0d] border border-[#ff0055]/30 overflow-hidden shadow-2xl neon-glow-pink">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#ff0055]/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#ff0055]/20 border border-[#ff0055]/40 text-pink-300 font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-yellow-300" /> EROS PERSONNEL DISPATCH
            </span>
            <span className="text-zinc-400 font-mono text-xs">2026 KOREA</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight font-tech">
            특수작전사령부 <span className="text-[#ff0055]">13인 큐피드 요원</span>
          </h2>

          <p className="mt-2 text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans">
            인간의 눈에 보이지 않는 은폐 기장을 장착한 큐피드 요원들입니다. 
            각 팀별 전용 무기와 특수 탄환(핑크 샷, 데스티니 샷, 리트라이 샷)으로 대한민국 인연을 구원합니다.
          </p>

          <div className="mt-4 flex flex-wrap gap-4 text-xs font-mono text-zinc-400">
            <div className="flex items-center gap-1.5 bg-[#050505] px-3 py-1.5 rounded-lg border border-white/10">
              <Users className="w-4 h-4 text-[#ff0055]" />
              <span>총 요원 수: <strong className="text-white">13명</strong></span>
            </div>
            <div className="flex items-center gap-1.5 bg-[#050505] px-3 py-1.5 rounded-lg border border-white/10">
              <Crosshair className="w-4 h-4 text-cyan-400" />
              <span>작전 무기: <strong className="text-white">권총 / 라이플 / 의료 키트</strong></span>
            </div>
          </div>
        </div>
      </div>

      {/* Name Only Search Bar */}
      <div className="bg-[#0d0d0d] p-3 rounded-2xl border border-white/10">
        <div className="relative w-full max-w-md">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="요원 이름으로 검색..."
            className="w-full bg-[#050505] text-white placeholder-zinc-500 pl-9 pr-4 py-2.5 rounded-xl border border-zinc-800 text-xs focus:outline-none focus:border-[#ff0055] transition-colors"
          />
        </div>
      </div>

      {/* Agents Grid */}
      {filteredAgents.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredAgents.map((agent) => (
            <AgentCard
              key={agent.id}
              agent={agent}
              onSelectAgent={(ag) => setSelectedAgent(ag)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-[#0a0a0a] rounded-2xl border border-white/10 p-8">
          <p className="text-zinc-400 text-sm font-mono">
            '{searchQuery}' 요원을 찾을 수 없습니다.
          </p>
          <button
            onClick={() => setSearchQuery('')}
            className="mt-3 text-xs text-[#ff0055] hover:underline font-mono"
          >
            검색어 초기화
          </button>
        </div>
      )}

      {/* Agent Detail Modal */}
      <AgentModal
        agent={selectedAgent}
        onClose={() => setSelectedAgent(null)}
      />
    </div>
  );
};
