import React, { useState } from 'react';
import { BookOpen, Shield, Crosshair, Heart, Zap, AlertTriangle, Sparkles, ChevronDown, CheckCircle2, Clock } from 'lucide-react';

export const WorldviewView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'lore' | 'flow' | 'rules' | 'weapons'>('lore');
  const [openAccordion, setOpenAccordion] = useState<number | null>(0);

  const toggleAccordion = (idx: number) => {
    setOpenAccordion(openAccordion === idx ? null : idx);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="relative rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-purple-950/80 via-[#121424] to-rose-950/80 border border-purple-500/30 shadow-2xl overflow-hidden neon-glow-pink">
        <div className="relative z-10 max-w-3xl">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 border border-purple-500/40 text-purple-300 font-mono text-xs font-bold uppercase">
              EROS ARCHIVES & PROTOCOLS
            </span>
            <span className="text-slate-400 font-mono text-xs">2026 KOREA</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight font-tech">
            2026 대한민국 <span className="text-rose-500">세계관 & 작전 지침서</span>
          </h2>

          <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
            인류의 극심한 혐오와 사랑 외면으로 위기에 처한 천계. 
            이에 창설된 특수기관 EROS(Cupid Special Operations Command)의 작전 교범과 5대 수칙, 전용 무기체계를 정밀 안내합니다.
          </p>
        </div>
      </div>

      {/* Internal Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-white/10">
        {[
          { id: 'lore', label: '세계관 배경', icon: BookOpen },
          { id: 'flow', label: '8단계 작전 방식', icon: Clock },
          { id: 'rules', label: '5대 작전 수칙', icon: Shield },
          { id: 'weapons', label: '무기 & 특수 탄환', icon: Crosshair },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`shrink-0 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
                isActive
                  ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30 border border-rose-400'
                  : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
              }`}
            >
              <Icon className="w-4 h-4 text-pink-300" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content 1: Lore */}
      {activeTab === 'lore' && (
        <div className="space-y-4 animate-fadeIn">
          <div className="p-6 rounded-2xl bg-[#0e101c] border border-white/10 space-y-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2 font-tech">
              <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
              2026년 대한민국 : 혐오의 시대와 천계의 위기
            </h3>

            <p className="text-sm text-slate-300 leading-relaxed">
              2026년 대한민국. 치열한 경쟁과 인공지능 시대의 이질감 속에서 사람들은 서로를 혐오하고 사랑을 외면하기 시작했습니다. 
              그 결과 대한민국 출산율은 세계 역사상 최저치를 기록하였으며, 인간 세상의 ‘사랑의 에너지’가 고갈되자 천계를 유지하던 신성한 신성력마저 급격히 소멸하기 시작했습니다.
            </p>

            <div className="p-4 rounded-xl bg-rose-950/30 border border-rose-500/30 space-y-2">
              <h4 className="text-xs font-mono font-bold text-rose-300 uppercase flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-rose-400" /> EROS (Cupid Special Operations Command) 창설
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                천계는 출산율 회복과 사랑 복구를 위해 특수기관 <strong className="text-white">EROS 본부</strong>를 창설했습니다. 
                인간의 눈에 보이지 않는 큐피드 요원들로 구성된 이 비밀 조직은, 권총팀·저격팀·치유팀으로 나뉘어 2026년 대한민국의 연인들을 비밀리에 연결하고 있습니다.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab Content 2: Operation Flow */}
      {activeTab === 'flow' && (
        <div className="space-y-3 animate-fadeIn">
          <h3 className="text-lg font-bold text-white font-tech mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-cyan-400" />
            큐피드 요원의 8단계 현장 작전 사이클
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { num: '01', title: '인연 대상 탐지', desc: '인간계의 거리, 대학, 카페, 클럽 등에서 서먹하거나 엇갈리는 인연을 포착.' },
              { num: '02', title: '하트 핀 발광', desc: '가슴의 하트 넥타이핀이 붉게 빛나며 본부 임무 알림 수신.' },
              { num: '03', title: '전투복 즉시 변신', desc: '간단한 제스처로 하얀 정장, 하얀 셔츠, 빨간 넥타이, 천사 날개, 전용 무기 변신.' },
              { num: '04', title: '소속 팀 현장 집결', desc: '동일 팀 소속 큐피드들이 은폐 기장을 켠 채 현장으로 즉시 집결.' },
              { num: '05', title: '투명 관찰 & 분석', desc: '인간의 눈에 보이지 않는 은폐 상태로 감정선 및 심박수 관찰.' },
              { num: '06', title: '특수 탄환 발사', desc: '상황에 맞는 탄환(핑크/데스티니/리트라이)을 발사하여 인연을 촉진.' },
              { num: '07', title: '일상 복귀', desc: '임무 종료 후 변신을 해제하고 인간계의 일상(식사, 카페, 쇼핑)으로 복귀.' },
              { num: '08', title: '천계 숙소 귀환', desc: '취침 시간에는 반드시 구름 위 천계 숙소로 귀환하여 안식.' }
            ].map((step, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-[#0f111e] border border-slate-800 hover:border-rose-500/40 transition-colors flex items-start gap-3"
              >
                <span className="text-lg font-mono font-black text-rose-500 bg-rose-500/10 px-2.5 py-1 rounded-lg border border-rose-500/30">
                  {step.num}
                </span>
                <div>
                  <h4 className="text-sm font-bold text-white font-tech">{step.title}</h4>
                  <p className="text-xs text-slate-400 mt-1">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab Content 3: Rules */}
      {activeTab === 'rules' && (
        <div className="space-y-3 animate-fadeIn">
          <h3 className="text-lg font-bold text-white font-tech mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 text-emerald-400" />
            EROS 대원 절대 준수 수칙
          </h3>

          {[
            {
              title: '수칙 1 : 팀 단위 작전 의무',
              desc: '임무가 시작되면 반드시 소속 팀 단위로 행동하며 단독 작전은 금지됩니다.'
            },
            {
              title: '수칙 2 : 비시각적 투명성 유지',
              desc: '전투 상태의 큐피드는 인간에게 절대 보이지 않으며 정체를 능동적으로 밝힐 수 없습니다.'
            },
            {
              title: '수칙 3 : 무해성 탄환 원칙',
              desc: '사랑의 탄환은 신체에 어떠한 실질적 타격도 주지 않으며, 감정과 인연 선에만 작용합니다.'
            },
            {
              title: '수칙 4 : 자유의지 존중 법칙',
              desc: '인간의 자유의지를 세뇌하거나 조종할 수 없습니다. 타겟의 잠재된 호감만을 자연스럽게 증폭시킵니다.'
            },
            {
              title: '수칙 5 : 미작전 시 인간계 일상 보장',
              desc: '작전 중이 아닐 때는 인간계에서 자유롭게 식사, 쇼핑, 데이트를 즐길 수 있습니다. (이때는 인간에게 보임)'
            }
          ].map((rule, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-[#0f111e] border border-white/10 flex items-start gap-3"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-white font-tech">{rule.title}</h4>
                <p className="text-xs text-slate-300 mt-1">{rule.desc}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab Content 4: Weapons & Ammo */}
      {activeTab === 'weapons' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Weapons */}
          <div>
            <h3 className="text-lg font-bold text-white font-tech mb-3 flex items-center gap-2">
              <Crosshair className="w-5 h-5 text-rose-400" />
              EROS 전용 장비 사양
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-[#0f111e] border border-rose-500/30">
                <span className="text-xs font-mono font-bold text-rose-400 block mb-1">근/중거리 표준 권총</span>
                <h4 className="text-base font-bold text-white font-tech">(1) 러브 피스톨</h4>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  가장 기본적인 인연 연결 권총. 제1, 2, 3팀의 표준 장비로 높은 연사력과 휴대성을 가짐.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#0f111e] border border-cyan-500/30">
                <span className="text-xs font-mono font-bold text-cyan-400 block mb-1">장거리 정밀 저격총</span>
                <h4 className="text-base font-bold text-white font-tech">(2) 큐피드 라이플</h4>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  멀리 떨어진 대상이나 장거리 연애, 재회 인연을 저격하는 제4팀(운명팀) 전용 저격총.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#0f111e] border border-emerald-500/30">
                <span className="text-xs font-mono font-bold text-emerald-400 block mb-1">의료 지원 키트</span>
                <h4 className="text-base font-bold text-white font-tech">(3) 하트 리커버리 키트</h4>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  실연 후유증, 짝사랑 중독, 탄환 과다 노출 부작용을 치료하는 제5팀(치유팀) 전용 키트.
                </p>
              </div>
            </div>
          </div>

          {/* Ammunition Types */}
          <div>
            <h3 className="text-lg font-bold text-white font-tech mb-3 flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-400" />
              3대 특수 탄환 사양
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-[#0f111e] border border-pink-500/30">
                <h4 className="text-sm font-bold text-pink-300 font-tech">① 핑크 샷 (Pink Shot)</h4>
                <p className="text-xs text-slate-300 mt-1">
                  호감도 상승 탄환. 서로에 대한 호기심과 미소를 자연스럽게 증폭시킵니다.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#0f111e] border border-rose-500/30">
                <h4 className="text-sm font-bold text-rose-400 font-tech">② 데스티니 샷 (Destiny Shot)</h4>
                <p className="text-xs text-slate-300 mt-1">
                  운명 연결 탄환. 적합도가 높은 두 타깃을 연인 관계로 매듭짓는 강력한 결속 탄환.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#0f111e] border border-cyan-500/30">
                <h4 className="text-sm font-bold text-cyan-300 font-tech">③ 리트라이 샷 (Retry Shot)</h4>
                <p className="text-xs text-slate-300 mt-1">
                  재회 연결 탄환. 과거 상처로 헤어진 인연이 용기를 내어 다시 대화하도록 돕는 특수 탄환.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
