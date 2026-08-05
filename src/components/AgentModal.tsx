import React from 'react';
import { Agent } from '../types';
import { X, Shield, Zap } from 'lucide-react';

interface AgentModalProps {
  agent: Agent | null;
  onClose: () => void;
}

export const AgentModal: React.FC<AgentModalProps> = ({
  agent,
  onClose,
}) => {
  if (!agent) return null;

  const imageUrl = agent.imageUrl;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <div
        className="relative w-full max-w-3xl rounded-3xl bg-[#0a0a0a] border border-[#ff0055]/30 shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="p-4 bg-[#0d0d0d] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#ff0055] animate-pulse" />
            <span className="text-xs font-mono font-bold text-[#ff0055] uppercase tracking-wider">
              EROS AGENT PROFILE :: [{agent.code.toUpperCase()}]
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body Grid */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6 max-h-[80vh] overflow-y-auto">
          {/* Left Column: Single Photo */}
          <div className="md:col-span-5 flex flex-col space-y-4">
            {/* 1:1 Aspect Ratio Photo Card */}
            <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-[#050505] border border-[#ff0055]/30 shadow-lg">
              <img
                src={imageUrl}
                alt={agent.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Right Column: Detailed Info & Stats */}
          <div className="md:col-span-7 flex flex-col justify-between space-y-4">
            <div>
              {/* Agent Identity Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <span className="text-xs font-mono text-[#ff0055] font-bold px-2.5 py-0.5 rounded-full bg-[#ff0055]/10 border border-[#ff0055]/30">
                    {agent.teamName}
                  </span>
                  <h2 className="text-3xl font-black text-white font-tech mt-1">
                    {agent.name}
                  </h2>
                </div>

                <div className="text-right">
                  <span className="text-sm font-mono font-bold text-yellow-400 bg-yellow-400/10 px-2 py-0.5 rounded border border-yellow-400/30">
                    MBTI: {agent.mbti}
                  </span>
                </div>
              </div>

              {/* Personality Badges */}
              <div className="flex flex-wrap gap-1.5 mt-3">
                {agent.personality.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-zinc-900 text-zinc-200 border border-zinc-800"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Physical Profile Card */}
              <div className="mt-4 p-4 bg-[#050505] rounded-xl border border-white/10 space-y-3 font-mono">
                <h4 className="text-xs font-mono font-bold text-[#ff0055] uppercase tracking-wider flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-[#ff0055]" /> 핵심 캐릭터 상세
                </h4>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-[#0d0d0d] p-2.5 rounded-lg border border-zinc-800">
                    <span className="text-zinc-500 block text-[10px]">나이 (AGE):</span>
                    <span className="text-white font-bold text-sm">{agent.age} 세 ({agent.gender})</span>
                  </div>

                  <div className="bg-[#0d0d0d] p-2.5 rounded-lg border border-zinc-800">
                    <span className="text-zinc-500 block text-[10px]">MBTI:</span>
                    <span className="text-yellow-400 font-bold text-sm">{agent.mbti}</span>
                  </div>

                  <div className="bg-[#0d0d0d] p-2.5 rounded-lg border border-zinc-800">
                    <span className="text-zinc-500 block text-[10px]">신장 (키):</span>
                    <span className="text-cyan-400 font-bold text-sm">{agent.height} cm</span>
                  </div>

                  <div className="bg-[#0d0d0d] p-2.5 rounded-lg border border-zinc-800">
                    <span className="text-zinc-500 block text-[10px]">눈 색상:</span>
                    <span className="text-pink-300 font-bold text-sm">{agent.eyeColor}</span>
                  </div>

                  <div className="col-span-2 bg-[#0d0d0d] p-2.5 rounded-lg border border-zinc-800">
                    <span className="text-zinc-500 block text-[10px]">머리 스타일 / 색상:</span>
                    <span className="text-white font-bold text-xs">{agent.hairStyle}</span>
                  </div>
                </div>
              </div>

              {/* Stats Bar */}
              <div className="mt-4 space-y-2">
                <h4 className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-yellow-400" /> 전투 & 작전 능력치
                </h4>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-mono">
                  <div>
                    <div className="flex justify-between text-zinc-400 mb-1">
                      <span>명중률 (Accuracy)</span>
                      <span className="text-[#ff0055] font-bold">{agent.stats.accuracy}%</span>
                    </div>
                    <div className="h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                      <div className="h-full bg-[#ff0055] rounded-full" style={{ width: `${agent.stats.accuracy}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-zinc-400 mb-1">
                      <span>전술 능력 (Tactics)</span>
                      <span className="text-cyan-400 font-bold">{agent.stats.tactics}%</span>
                    </div>
                    <div className="h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                      <div className="h-full bg-cyan-500 rounded-full" style={{ width: `${agent.stats.tactics}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-zinc-400 mb-1">
                      <span>감정 공감 (Empathy)</span>
                      <span className="text-pink-400 font-bold">{agent.stats.empathy}%</span>
                    </div>
                    <div className="h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                      <div className="h-full bg-pink-500 rounded-full" style={{ width: `${agent.stats.empathy}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-zinc-400 mb-1">
                      <span>기동 기습 (Speed)</span>
                      <span className="text-yellow-400 font-bold">{agent.stats.speed}%</span>
                    </div>
                    <div className="h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                      <div className="h-full bg-yellow-500 rounded-full" style={{ width: `${agent.stats.speed}%` }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Bottom Action */}
            <div className="pt-4 border-t border-white/10 flex items-center justify-end">
              <button
                onClick={onClose}
                className="py-2.5 px-8 rounded-xl bg-[#ff0055] hover:opacity-90 text-white font-bold text-xs shadow-lg transition-all"
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
