import React, { useState } from 'react';
import { HOTSPOTS } from '../data/hotspots';
import { AGENTS } from '../data/agents';
import { Hotspot } from '../types';
import { X, MapPin, Heart, Radio, Navigation, Users } from 'lucide-react';

interface KoreaMapModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const KoreaMapModal: React.FC<KoreaMapModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [selectedHotspot, setSelectedHotspot] = useState<Hotspot>(HOTSPOTS[0]);

  if (!isOpen) return null;

  // Find agents assigned to selected hotspot
  const assignedAgents = AGENTS.filter((a) =>
    selectedHotspot.assignedAgentIds.includes(a.id)
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <div
        className="relative w-full max-w-5xl bg-[#0a0a0a] border border-[#ff0055]/30 rounded-3xl shadow-2xl overflow-hidden flex flex-col my-auto max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-4 bg-[#0d0d0d] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff0055] animate-ping" />
            <span className="text-xs font-mono font-bold text-[#ff0055] uppercase tracking-wider flex items-center gap-1.5">
              <Navigation className="w-4 h-4 text-yellow-300" /> 2026 KOREA DISPATCH MAP :: 대한민국 거점 지휘 지도
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body: Map View Left/Top + Details Right/Bottom */}
        <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-y-auto">
          {/* Left / Top: Interactive South Korea Map Area */}
          <div className="lg:col-span-7 flex flex-col space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
              <span className="flex items-center gap-1">
                <Radio className="w-3.5 h-3.5 text-[#ff0055] animate-pulse" /> 거점 핀을 클릭하면 상세 작전 카드 수신
              </span>
              <span className="text-zinc-500">KOREA MAP v2026</span>
            </div>

            {/* Stylized Interactive Map Container */}
            <div className="relative aspect-[3/4] sm:aspect-[4/3] w-full rounded-2xl bg-[#050505] border border-white/10 p-4 overflow-hidden shadow-inner flex items-center justify-center">
              {/* Background Cyber Grid */}
              <div className="absolute inset-0 bg-[radial-gradient(#ff0055_1px,transparent_1px)] [background-size:20px_20px] opacity-10 pointer-events-none" />

              {/* Simplified Stylized Korea Landmass Vector Path */}
              <svg
                viewBox="0 0 500 650"
                className="w-full h-full max-h-[520px] filter drop-shadow-[0_0_15px_rgba(255,0,85,0.15)] opacity-80"
              >
                {/* South Korea Outline */}
                <path
                  d="M 170 120 Q 210 110 260 130 T 320 180 Q 360 220 380 280 T 390 380 Q 370 450 330 480 T 260 520 Q 180 500 150 420 T 130 310 Q 120 220 170 120 Z"
                  fill="#0d0d0d"
                  stroke="#262626"
                  strokeWidth="2"
                  strokeDasharray="4 2"
                />
                {/* Jeju Island */}
                <ellipse cx="160" cy="580" rx="35" ry="18" fill="#0d0d0d" stroke="#262626" strokeWidth="2" />
                {/* Ulleungdo / Dokdo */}
                <circle cx="430" cy="270" r="8" fill="#0d0d0d" stroke="#262626" strokeWidth="1.5" />
              </svg>

              {/* Interactive Hotspot Pins Overlaid on Map */}
              {HOTSPOTS.map((hotspot) => {
                const isSelected = selectedHotspot.id === hotspot.id;
                return (
                  <button
                    key={hotspot.id}
                    onClick={() => setSelectedHotspot(hotspot)}
                    className="absolute group transition-all transform -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                    style={{
                      left: `${hotspot.coords.x}%`,
                      top: `${hotspot.coords.y}%`
                    }}
                  >
                    {/* Glowing outer ring */}
                    <span
                      className={`absolute -inset-2 rounded-full opacity-75 animate-ping ${
                        isSelected ? 'scale-125' : 'scale-100 opacity-30'
                      }`}
                      style={{ backgroundColor: hotspot.themeColor }}
                    />

                    {/* Pin Badge */}
                    <div
                      className={`relative px-2 py-1 rounded-full text-[10px] font-mono font-bold flex items-center gap-1 shadow-lg border transition-all ${
                        isSelected
                          ? 'scale-110 text-white shadow-[0_0_15px_rgba(255,0,85,0.8)] z-20'
                          : 'text-zinc-200 hover:scale-105 z-10 opacity-90'
                      }`}
                      style={{
                        backgroundColor: '#0d0d0d',
                        borderColor: hotspot.themeColor
                      }}
                    >
                      <MapPin
                        className="w-3.5 h-3.5"
                        style={{ color: hotspot.themeColor }}
                      />
                      <span>{hotspot.name}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right / Bottom: Selected Hotspot Card Details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4 bg-[#0d0d0d] p-5 rounded-2xl border border-white/10 shadow-xl">
            <div>
              {/* Header Info */}
              <div className="border-b border-white/10 pb-3 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded uppercase border"
                    style={{
                      borderColor: selectedHotspot.themeColor,
                      color: selectedHotspot.themeColor,
                      backgroundColor: `${selectedHotspot.themeColor}20`
                    }}
                  >
                    {selectedHotspot.city} • {selectedHotspot.region}
                  </span>

                  <span className="shrink-0 text-xs font-mono font-bold text-[#ff0055] bg-[#ff0055]/10 px-2.5 py-1 rounded-md border border-[#ff0055]/30 flex items-center gap-1">
                    <span>위기지수:</span>
                    <span className="text-white font-extrabold">{selectedHotspot.crisisLevel}</span>
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-white font-tech leading-tight">
                  {selectedHotspot.name}
                </h3>
              </div>

              {/* Love Gauge Bar */}
              <div className="mt-4 space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-zinc-400 flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 text-[#ff0055] fill-[#ff0055]" /> 사랑 게이지
                  </span>
                  <span className="font-bold text-[#ff0055]">{selectedHotspot.loveGauge}%</span>
                </div>
                <div className="w-full h-2.5 bg-[#050505] rounded-full overflow-hidden p-0.5 border border-[#ff0055]/30">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${selectedHotspot.loveGauge}%`,
                      backgroundColor: selectedHotspot.themeColor
                    }}
                  />
                </div>
              </div>

              {/* Hotspot Lore & Rules */}
              <p className="text-xs text-zinc-300 mt-4 leading-relaxed bg-[#050505] p-3 rounded-xl border border-white/10">
                {selectedHotspot.description}
              </p>

              {/* Real-time Incident Log */}
              <div className="mt-4 p-3 rounded-xl bg-[#050505] border border-zinc-800 space-y-1">
                <span className="text-[10px] font-mono font-bold text-yellow-400 flex items-center gap-1">
                  <Radio className="w-3 h-3 text-yellow-400 animate-pulse" /> 실시간 모니터링 수신
                </span>
                <p className="text-xs text-zinc-300 font-mono italic">
                  {selectedHotspot.incidentLog}
                </p>
              </div>

              {/* Assigned Agents */}
              <div className="mt-4 space-y-2">
                <h4 className="text-xs font-mono font-bold text-zinc-400 uppercase flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-cyan-400" /> 현재 투입된 EROS 요원 ({assignedAgents.length}명)
                </h4>

                <div className="space-y-2">
                  {assignedAgents.map((ag) => (
                    <div
                      key={ag.id}
                      className="p-2.5 rounded-xl bg-[#050505] border border-zinc-800 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-zinc-900 overflow-hidden border border-[#ff0055]/40">
                          <img
                            src={ag.imageUrl}
                            alt={ag.name}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-white">
                            {ag.name} ({ag.mbti})
                          </span>
                          <span className="text-[10px] text-zinc-400 block font-mono">
                            {ag.teamName} • {ag.mainWeapon}
                          </span>
                        </div>
                      </div>

                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#ff0055]/20 text-[#ff0055] font-bold">
                        작전 대기중
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
