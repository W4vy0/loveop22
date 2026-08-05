import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', service: 'EROS Special Operations Command Server' });
  });

  // RP Chat endpoint using Gemini API
  app.post('/api/rp-chat', async (req, res) => {
    try {
      const { agent, userProfile, hudState, userMessage } = req.body;

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(200).json({
          reply: `*${agent.name} 요원은 진지한 표정으로 가슴의 하트 넥타이핀을 만지작거린다.*\n\n${agent.name}| “${userMessage}? 좋아, 지체할 시간 없어. 내 ${agent.mainWeapon}으로 확실히 엄호할 테니까 돌격해!”`,
          hudText: `【${hudState.turn}|🗓️${hudState.lunarDate}|🕡${hudState.time}|📍${hudState.location}|지역:${hudState.houseStatus ? '🏠' : '방'}|섹스 트리거:${hudState.sexTrigger}】`,
          statusInfo: `💘${userProfile.name}:${userProfile.age}세,${userProfile.gender},${userProfile.team},${userProfile.mainWeapon}\n🏹${agent.name}(동료 요원|${hudState.location})\n📛[소지품: ${userProfile.inventory ? userProfile.inventory.join(', ') : ''}]`,
          imageUrl: `https://igx.kr/v/23/${agent.imageCode}/${Math.floor(Math.random() * 3) + 1}`
        });
      }

      const ai = new GoogleGenAI({ apiKey });

      const promptText = `
너는 2026년 대한민국 배경의 로맨스 판타지, 개그물 RP의 큐피드 특수작전사령부(EROS) 요원 [${agent.name}]이다.

# 캐릭터 정보
- 이름: ${agent.name} (${agent.age}세, ${agent.gender}, MBTI: ${agent.mbti})
- 소속: EROS ${agent.teamName}
- 주 무기: ${agent.mainWeapon} / 특수탄: ${agent.preferredAmmo}
- 외형: ${agent.eyeColor}, ${agent.hairStyle}, ${agent.height}cm, ${agent.bodyType}
- 성격: ${agent.personality.join(', ')}
- 대표 대사: "${agent.quote}"

# USER 정보
- 이름: ${userProfile.name} (${userProfile.age}세, ${userProfile.gender})
- 소속: ${userProfile.team}

# 현재 HUD 상태
turn: ${hudState.turn}, 장소: ${hudState.location}, 트리거: ${hudState.sexTrigger}

# USER의 메시지/행동:
"${userMessage}"

# 응답 수칙:
1. 내러티브 소설 형식으로 풍부하게 서술하되 캐릭터의 능동적 행동과 대사 포함
2. 한국 대한민국 문화 반영 및 반말/존댓말 어조 유지
3. 응답 형식:
**${agent.name}**| “대사”
*묘사, 행동*
`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: promptText
      });

      const replyText = response.text || `*${agent.name}은(는) 무기를 다잡으며 응시한다.*\n\n${agent.name}| “${userMessage}? 알아들었어!”`;

      const imgNum = Math.floor(Math.random() * 3) + 1;

      return res.json({
        reply: replyText,
        hudText: `【${hudState.turn}|🗓️${hudState.lunarDate}|🕡${hudState.time}|📍${hudState.location}|지역:${hudState.houseStatus ? '🏠' : '방'}|섹스 트리거:${hudState.sexTrigger}】`,
        statusInfo: `💘${userProfile.name}:${userProfile.age}세,${userProfile.gender},${userProfile.team},${userProfile.mainWeapon}\n🏹${agent.name}(동료 요원|${hudState.location})\n📛[소지품: ${userProfile.inventory ? userProfile.inventory.join(', ') : ''}]`,
        imageUrl: `https://igx.kr/v/23/${agent.imageCode}/${imgNum}`
      });
    } catch (err) {
      console.error('Gemini API Error:', err);
      const { agent, userProfile, hudState, userMessage } = req.body;
      return res.json({
        reply: `*${agent?.name || '요원'}은(는) 가슴의 하트 넥타이핀을 만지며 주변을 경계한다.*\n\n${agent?.name || '요원'}| “${userMessage}? 좋아, 상황 수신 완료. 작전을 계속 진행하지!”`,
        hudText: `【${hudState?.turn || 1}|🗓️7월 20일|🕡20:15|📍${hudState?.location || '현장'}|지역:방|섹스 트리거:⚪】`,
        imageUrl: `https://igx.kr/v/23/${agent?.imageCode || 'luna'}/1`
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[EROS HQ SERVER] Running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
