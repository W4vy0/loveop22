import React, { useState } from 'react';
import { Heart, MapPin, Feather, Sparkles, BookOpen, UserCheck, Volume2, VolumeX } from 'lucide-react';
import { bgmSynth } from '../utils/bgm';

interface NavbarProps {
  activeTab: 'agents' | 'worldview';
  setActiveTab: (tab: 'agents' | 'worldview') => void;
  onOpenMapModal: () => void;
  feathersEnabled: boolean;
  setFeathersEnabled: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenMapModal,
  feathersEnabled,
  setFeathersEnabled,
}) => {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const logoUrl = 'https://igx.kr/v/tbc/W/123';

  const handleToggleMusic = () => {
    const newState = bgmSynth.toggle();
    setIsMusicPlaying(newState);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0d0d0d]/95 backdrop-blur-md border-b border-[#ff0055]/30 shadow-2xl">
      {/* Top Mini Status Bar */}
      <div className="bg-[#050505] px-4 py-1 border-b border-white/10 flex items-center justify-between text-[11px] font-mono text-zinc-400">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-[#ff0055] font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#ff0055] animate-ping" />
            2026 EROS HQ
          </span>
          <span className="hidden sm:inline text-zinc-700">|</span>
          <span className="hidden sm:inline text-zinc-300">대한민국 출산율 극복 특수작전</span>
        </div>

        <div className="flex items-center gap-3">
          {/* Heavenly Love Gauge */}
          <div className="flex items-center gap-1.5">
            <Heart className="w-3 h-3 text-[#ff0055] fill-[#ff0055] animate-pulse" />
            <span className="text-zinc-400 hidden xs:inline">천계 에너지:</span>
            <div className="w-16 h-1.5 bg-zinc-900 rounded-full overflow-hidden border border-[#ff0055]/30">
              <div className="w-[68%] h-full bg-gradient-to-r from-[#ff0055] to-pink-500" />
            </div>
            <span className="text-[#ff0055] font-bold">68%</span>
          </div>

          {/* BGM Music Toggle Button */}
          <button
            onClick={handleToggleMusic}
            className={`flex items-center gap-1 px-2.5 py-0.5 rounded border text-[10px] font-bold transition-all ${
              isMusicPlaying
                ? 'bg-[#ff0055] border-[#ff0055] text-white shadow-md shadow-[#ff0055]/40 animate-pulse'
                : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
            }`}
            title="사이버 BGM 음악 토글"
          >
            {isMusicPlaying ? (
              <>
                <Volume2 className="w-3 h-3 text-white" />
                <span>BGM ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3 h-3 text-zinc-500" />
                <span>BGM OFF</span>
              </>
            )}
          </button>

          {/* Feather Particle Toggle */}
          <button
            onClick={() => setFeathersEnabled((prev) => !prev)}
            className={`flex items-center gap-1 px-2 py-0.5 rounded border text-[10px] transition-all ${
              feathersEnabled
                ? 'bg-[#ff0055]/20 border-[#ff0055]/50 text-pink-300'
                : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:text-zinc-300'
            }`}
            title="깃털 이펙트 토글"
          >
            <Feather className="w-3 h-3" />
            <span className="hidden md:inline">깃털 {feathersEnabled ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </div>

      {/* Main Navigation Header */}
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Brand / Logo */}
        <div
          onClick={() => setActiveTab('agents')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="relative p-1.5 rounded-xl bg-[#0a0a0a] border border-[#ff0055]/40 group-hover:border-[#ff0055] transition-all neon-glow-pink">
            <img
              src={logoUrl}
              alt="EROS"
              className="w-8 h-8 sm:w-10 sm:h-10 object-contain filter drop-shadow-[0_0_8px_rgba(255,0,85,0.8)]"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="text-xl sm:text-2xl font-black text-white tracking-wider font-display">
                E.R.O.S
              </h1>
              <span className="bg-[#ff0055]/20 border border-[#ff0055]/40 text-[#ff0055] text-[10px] px-1.5 py-0.2 rounded font-mono font-bold">
                2026
              </span>
            </div>
            <p className="text-[11px] text-zinc-400 font-medium">
              큐피드 특수작전사령부
            </p>
          </div>
        </div>

        {/* Center / Navigation Tabs */}
        <nav className="flex items-center gap-1 sm:gap-2 bg-[#050505] p-1 rounded-xl border border-white/10">
          <button
            onClick={() => setActiveTab('agents')}
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'agents'
                ? 'bg-[#ff0055] text-white shadow-md shadow-[#ff0055]/40 font-bold'
                : 'text-zinc-300 hover:text-white hover:bg-zinc-900'
            }`}
          >
            <UserCheck className="w-4 h-4" />
            <span>13인 요원</span>
          </button>

          <button
            onClick={() => setActiveTab('worldview')}
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'worldview'
                ? 'bg-[#ff0055] text-white shadow-md shadow-[#ff0055]/40 font-bold'
                : 'text-zinc-300 hover:text-white hover:bg-zinc-900'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>세계관 & 규칙</span>
          </button>
        </nav>

        {/* Right CTA Button: Interactive Map Modal Trigger */}
        <div>
          <button
            onClick={onOpenMapModal}
            className="flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-gradient-to-r from-[#ff0055] via-pink-600 to-cyan-500 hover:opacity-90 text-white font-bold text-xs sm:text-sm shadow-lg shadow-[#ff0055]/30 border border-white/20 transition-all hover:scale-105 active:scale-95"
          >
            <MapPin className="w-4 h-4 text-yellow-300 animate-bounce" />
            <span>대한민국 지휘 지도</span>
            <Sparkles className="w-3.5 h-3.5 text-cyan-200 hidden sm:inline" />
          </button>
        </div>
      </div>
    </header>
  );
};
