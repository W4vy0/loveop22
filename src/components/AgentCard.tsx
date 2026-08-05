import React from 'react';
import { Agent } from '../types';
import { Crosshair, Heart, Eye } from 'lucide-react';

interface AgentCardProps {
  agent: Agent;
  onSelectAgent: (agent: Agent) => void;
}

export const AgentCard: React.FC<AgentCardProps> = ({
  agent,
  onSelectAgent,
}) => {
  const imageUrl = agent.imageUrl;

  // Team theme color mapping
  const getTeamBadge = () => {
    switch (agent.teamId) {
      case 'team1':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'team2':
        return 'bg-pink-500/20 text-pink-300 border-pink-500/40';
      case 'team3':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
      case 'team4':
        return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40';
      case 'team5':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      default:
        return 'bg-zinc-800 text-zinc-300 border-zinc-700';
    }
  };

  return (
    <div
      onClick={() => onSelectAgent(agent)}
      className="group relative rounded-2xl bg-[#0a0a0a] border border-white/10 hover:border-[#ff0055]/50 transition-all duration-300 hover:-translate-y-1.5 shadow-xl hover:shadow-2xl hover:shadow-[#ff0055]/20 overflow-hidden cursor-pointer flex flex-col"
    >
      {/* Top Bar with Team & Single Uniform Status Indicator */}
      <div className="p-3 bg-[#0d0d0d] border-b border-white/10 flex items-center justify-between">
        <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${getTeamBadge()}`}>
          {agent.teamName}
        </span>

        {/* Single Uniform Status Indicator */}
        <div className="flex items-center gap-1.5 bg-[#050505] px-2.5 py-0.5 rounded-full border border-white/10 text-[11px] font-mono text-zinc-300">
          <span className="w-2 h-2 rounded-full bg-[#ff0055] animate-pulse" />
          <span className="text-[#ff0055] font-bold">작전대기 (ACTIVE)</span>
        </div>
      </div>

      {/* 1:1 Aspect Ratio Photo Display Section */}
      <div className="relative aspect-square w-full bg-[#050505] overflow-hidden group">
        <img
          src={imageUrl}
          alt={agent.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />

        {/* Overlay Card Info */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#0a0a0a]/60 to-transparent flex flex-col justify-end p-4">
          <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-md px-2 py-1 rounded text-[10px] font-mono text-cyan-400 border border-cyan-500/30">
            MBTI: <span className="font-bold text-white">{agent.mbti}</span>
          </div>

          <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md px-2 py-1 rounded text-[10px] font-mono text-[#ff0055] border border-[#ff0055]/30">
            AGE: <span className="font-bold text-white">{agent.age}세 ({agent.gender})</span>
          </div>

          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-black text-white font-tech group-hover:text-[#ff0055] transition-colors">
              {agent.name}
            </h3>
            <span className="text-xs text-zinc-400 font-mono">
              {agent.height}cm
            </span>
          </div>

          <p className="text-xs text-[#ff0055] font-medium line-clamp-1 mt-0.5">
            눈: {agent.eyeColor} • 머리: {agent.hairStyle}
          </p>
        </div>
      </div>

      {/* Card Content & Stats */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3 bg-[#0a0a0a]">
        {/* Personality Tags */}
        <div className="flex flex-wrap gap-1.5">
          {agent.personality.map((tag, idx) => (
            <span
              key={idx}
              className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-zinc-900 text-zinc-300 border border-zinc-800"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Weapon & Preferred Ammo */}
        <div className="space-y-1 pt-1 border-t border-white/5 text-xs font-mono">
          <div className="flex justify-between items-center text-zinc-400">
            <span className="flex items-center gap-1 text-zinc-400">
              <Crosshair className="w-3.5 h-3.5 text-[#ff0055]" /> 주 무기:
            </span>
            <span className="text-white font-bold">{agent.mainWeapon}</span>
          </div>
          <div className="flex justify-between items-center text-zinc-400">
            <span className="flex items-center gap-1 text-zinc-400">
              <Heart className="w-3.5 h-3.5 text-pink-400" /> 특수 탄환:
            </span>
            <span className="text-pink-300 font-medium">{agent.preferredAmmo}</span>
          </div>
        </div>

        {/* Single Detailed Profile Button */}
        <div className="pt-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelectAgent(agent);
            }}
            className="w-full py-2.5 px-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold transition-all border border-zinc-800 hover:border-[#ff0055]/50 flex items-center justify-center gap-1.5 shadow-md"
          >
            <Eye className="w-4 h-4 text-[#ff0055]" />
            <span>캐릭터 상세 프로필 보기</span>
          </button>
        </div>
      </div>
    </div>
  );
};
