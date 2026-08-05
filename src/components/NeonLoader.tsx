import React, { useEffect, useState } from 'react';
import { ShieldAlert, Heart, Zap } from 'lucide-react';

interface NeonLoaderProps {
  onComplete: () => void;
}

export const NeonLoader: React.FC<NeonLoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [logText, setLogText] = useState('2026 EROS 특수작전사령부 메인프레임 접속 중...');
  const [isFading, setIsFading] = useState(false);

  const logoUrl = 'https://igx.kr/v/tbc/W/123';

  useEffect(() => {
    const logs = [
      { p: 15, text: '2026 EROS 특수작전사령부 메인프레임 접속 중...' },
      { p: 35, text: '천계 연애 에너지 동기화 및 대한민국 디스패치 네트워크 차징...' },
      { p: 60, text: '큐피드 특수 탄환 (핑크 샷, 데스티니 샷, 리트라이 샷) 승인...' },
      { p: 85, text: '큐피드 13인 요원 프로필 및 대한민국 거점 상태창 로딩...' },
      { p: 100, text: '작전 준비 완료. EROS 지휘 본부 개설!' }
    ];

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsFading(true);
            setTimeout(onComplete, 600);
          }, 400);
          return 100;
        }
        const next = prev + 1;
        const currentLog = [...logs].reverse().find((l) => next >= l.p);
        if (currentLog) setLogText(currentLog.text);
        return Math.min(next, 100);
      });
    }, 45);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] transition-opacity duration-700 select-none px-4 ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#ff0055_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
      
      {/* Neon Glow Circle Background */}
      <div className="absolute w-72 h-72 rounded-full bg-[#ff0055]/20 blur-[90px] animate-pulse" />

      {/* Main Logo & Emblem Container */}
      <div className="relative mb-8 flex flex-col items-center">
        <div className="relative p-6 rounded-2xl bg-[#0d0d0d] border border-[#ff0055]/30 neon-glow-pink">
          <img
            src={logoUrl}
            alt="EROS Logo"
            className="w-28 h-28 sm:w-36 sm:h-36 object-contain filter drop-shadow-[0_0_15px_rgba(255,0,85,0.8)] animate-pulse"
            referrerPolicy="no-referrer"
            onError={(e) => {
              // Fallback icon if URL fails
              e.currentTarget.style.display = 'none';
            }}
          />
          <Heart className="w-10 h-10 text-[#ff0055] absolute top-2 right-2 animate-bounce" />
        </div>

        <div className="mt-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#ff0055] animate-ping" />
            <span className="text-xs font-display tracking-widest text-[#ff0055] uppercase">
               Cupid Special Operations Command
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-wider animate-neon-flicker">
            E.R.O.S <span className="text-[#ff0055] font-normal text-2xl sm:text-3xl">본부</span>
          </h1>
          <p className="text-xs text-zinc-400 mt-1 font-mono">
            2026 KOREA • LOVE RECOVERY PROJECT
          </p>
        </div>
      </div>

      {/* Progress Section */}
      <div className="w-full max-w-md bg-[#0a0a0a] p-5 rounded-xl border border-white/10 shadow-2xl relative overflow-hidden backdrop-blur-md">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-semibold text-[#ff0055] flex items-center gap-1.5 font-mono">
            <Zap className="w-3.5 h-3.5 text-yellow-400" />
            {logText}
          </span>
          <span className="text-sm font-display font-bold text-[#ff0055]">
            {progress}%
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-3 bg-zinc-950 rounded-full overflow-hidden p-0.5 border border-[#ff0055]/30">
          <div
            className="h-full bg-gradient-to-r from-[#ff0055] via-pink-500 to-cyan-400 rounded-full transition-all duration-200 shadow-[0_0_12px_rgba(255,0,85,0.8)]"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex justify-between items-center mt-3 text-[11px] text-zinc-400 font-mono">
          <span className="flex items-center gap-1">
            <ShieldAlert className="w-3 h-3 text-[#ff0055]" /> AUTH: LEVEL-S CUPID
          </span>
          <span>LOCATION: KOREA (2026)</span>
        </div>
      </div>

      {/* Manual Skip Button */}
      <button
        onClick={() => {
          setIsFading(true);
          setTimeout(onComplete, 300);
        }}
        className="mt-6 text-xs text-slate-400 hover:text-white underline underline-offset-4 font-mono transition-colors"
      >
        [건너뛰고 바로 본부 접속]
      </button>
    </div>
  );
};
