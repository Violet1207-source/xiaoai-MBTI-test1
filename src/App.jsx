import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RotateCcw, Share2, ShieldCheck } from 'lucide-react';

const questions = [
  { axis: 'EI', positive: 'E', zh: '参加聚会或活动后，我通常会感到更有能量。', en: 'After social events, I usually feel more energized.' },
  { axis: 'EI', positive: 'I', zh: '我更喜欢安静地独处，整理自己的想法。', en: 'I prefer quiet time alone to organize my thoughts.' },
  { axis: 'SN', positive: 'S', zh: '我更相信具体事实和现实经验。', en: 'I trust concrete facts and real-life experience more.' },
  { axis: 'SN', positive: 'N', zh: '我经常关注未来可能性和隐藏联系。', en: 'I often focus on future possibilities and hidden patterns.' },
  { axis: 'TF', positive: 'T', zh: '做决定时，我更重视逻辑、公平和效率。', en: 'When making decisions, I value logic, fairness, and efficiency.' },
  { axis: 'TF', positive: 'F', zh: '做决定时，我会优先考虑他人的感受和关系。', en: 'When making decisions, I prioritize people’s feelings and relationships.' },
  { axis: 'JP', positive: 'J', zh: '我喜欢提前规划，并按照计划完成事情。', en: 'I like planning ahead and following a clear structure.' },
  { axis: 'JP', positive: 'P', zh: '我更喜欢保持灵活，边做边调整。', en: 'I prefer staying flexible and adjusting as I go.' },

  { axis: 'EI', positive: 'E', zh: '我很容易主动开始一段对话。', en: 'I can easily start a conversation with others.' },
  { axis: 'EI', positive: 'I', zh: '我通常需要时间思考后再表达观点。', en: 'I usually need time to think before sharing my ideas.' },
  { axis: 'SN', positive: 'S', zh: '我喜欢清晰、实际、可操作的说明。', en: 'I like clear, practical, and actionable instructions.' },
  { axis: 'SN', positive: 'N', zh: '我喜欢抽象概念、创意和新想法。', en: 'I enjoy abstract concepts, creativity, and new ideas.' },
  { axis: 'TF', positive: 'T', zh: '我能较冷静地分析问题，不容易被情绪影响。', en: 'I can analyze problems calmly without being easily influenced by emotions.' },
  { axis: 'TF', positive: 'F', zh: '我很容易感受到周围人的情绪变化。', en: 'I easily notice emotional changes in people around me.' },
  { axis: 'JP', positive: 'J', zh: '截止日期会让我更有动力提前完成任务。', en: 'Deadlines motivate me to finish tasks early.' },
  { axis: 'JP', positive: 'P', zh: '我常常在最后时刻爆发出效率。', en: 'I often become most productive near the last moment.' },

  { axis: 'EI', positive: 'E', zh: '我喜欢在团队讨论中获得灵感。', en: 'I enjoy gaining inspiration through group discussions.' },
  { axis: 'EI', positive: 'I', zh: '我更喜欢深度的一对一交流。', en: 'I prefer deep one-on-one conversations.' },
  { axis: 'SN', positive: 'S', zh: '我会先关注眼前可见的问题。', en: 'I first focus on visible and immediate problems.' },
  { axis: 'SN', positive: 'N', zh: '我经常思考事情背后的意义。', en: 'I often think about the deeper meaning behind things.' },
  { axis: 'TF', positive: 'T', zh: '我认为直接指出问题通常更有效。', en: 'I think directly pointing out problems is usually more effective.' },
  { axis: 'TF', positive: 'F', zh: '我倾向于用温和的方式表达不同意见。', en: 'I tend to express disagreement in a gentle way.' },
  { axis: 'JP', positive: 'J', zh: '整洁有序的环境会让我更安心。', en: 'An organized environment makes me feel more comfortable.' },
  { axis: 'JP', positive: 'P', zh: '我不喜欢被太多规则限制。', en: 'I dislike being limited by too many rules.' },

  { axis: 'EI', positive: 'E', zh: '我愿意成为活动中的带动者。', en: 'I am willing to be the person who energizes a group.' },
  { axis: 'EI', positive: 'I', zh: '长时间社交后，我需要独处来恢复能量。', en: 'After long social interactions, I need alone time to recharge.' },
  { axis: 'SN', positive: 'S', zh: '我更擅长处理细节和具体步骤。', en: 'I am better at handling details and specific steps.' },
  { axis: 'SN', positive: 'N', zh: '我更擅长想象整体方向和长期趋势。', en: 'I am better at imagining big-picture directions and long-term trends.' },
  { axis: 'TF', positive: 'T', zh: '我更容易被清晰的理由说服。', en: 'I am more easily convinced by clear reasoning.' },
  { axis: 'TF', positive: 'F', zh: '我更容易被真诚的情感打动。', en: 'I am more easily moved by sincere emotions.' },
  { axis: 'JP', positive: 'J', zh: '我喜欢把事情完成后再放松。', en: 'I like finishing tasks before relaxing.' },
  { axis: 'JP', positive: 'P', zh: '我喜欢在压力较小的节奏中保持自由。', en: 'I like keeping freedom in a less pressured rhythm.' },
];

const typeInfo = {
  INTJ: ['建筑师', 'Architect', '独立、理性、富有战略思维。', 'Strategic, independent, and future-focused.'],
  INTP: ['逻辑学家', 'Logician', '好奇、理性、喜欢探索理论。', 'Curious, analytical, and theory-driven.'],
  ENTJ: ['指挥官', 'Commander', '果断、自信、天生领导者。', 'Decisive, confident, and leadership-oriented.'],
  ENTP: ['辩论家', 'Debater', '机智、创新、喜欢挑战。', 'Clever, innovative, and idea-driven.'],
  INFJ: ['提倡者', 'Advocate', '理想主义、洞察力强、重视意义。', 'Idealistic, insightful, and purpose-driven.'],
  INFP: ['调停者', 'Mediator', '温柔、真诚、富有创造力。', 'Gentle, authentic, and imaginative.'],
  ENFJ: ['主人公', 'Protagonist', '温暖、鼓舞人心、善于连接他人。', 'Warm, inspiring, and people-centered.'],
  ENFP: ['竞选者', 'Campaigner', '热情、自由、充满灵感。', 'Energetic, free-spirited, and inspiring.'],
  ISTJ: ['物流师', 'Logistician', '可靠、务实、有责任感。', 'Reliable, practical, and responsible.'],
  ISFJ: ['守卫者', 'Defender', '细心、忠诚、乐于支持他人。', 'Caring, loyal, and supportive.'],
  ESTJ: ['总经理', 'Executive', '高效、现实、执行力强。', 'Efficient, realistic, and action-oriented.'],
  ESFJ: ['执政官', 'Consul', '友善、热情、重视关系。', 'Friendly, caring, and community-focused.'],
  ISTP: ['鉴赏家', 'Virtuoso', '冷静、灵活、擅长实践。', 'Calm, flexible, and hands-on.'],
  ISFP: ['探险家', 'Adventurer', '温和、审美强、重视自由。', 'Gentle, artistic, and freedom-loving.'],
  ESTP: ['企业家', 'Entrepreneur', '大胆、行动派、喜欢体验。', 'Bold, energetic, and action-oriented.'],
  ESFP: ['表演者', 'Entertainer', '外向、活泼、享受当下。', 'Expressive, outgoing, and lively.'],
};

const options = [
  { label: '非常不同意', en: 'Strongly Disagree', score: -2 },
  { label: '不同意', en: 'Disagree', score: -1 },
  { label: '不确定', en: 'Neutral', score: 0 },
  { label: '同意', en: 'Agree', score: 1 },
  { label: '非常同意', en: 'Strongly Agree', score: 2 },
];

export default function App() {
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);

  const result = useMemo(() => {
    if (answers.length < questions.length) return null;

    const score = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

    answers.forEach((answer, i) => {
      const q = questions[i];
      const opposite = { E: 'I', I: 'E', S: 'N', N: 'S', T: 'F', F: 'T', J: 'P', P: 'J' }[q.positive];

      if (answer > 0) score[q.positive] += Math.abs(answer);
      if (answer < 0) score[opposite] += Math.abs(answer);
    });

    const type =
      (score.E >= score.I ? 'E' : 'I') +
      (score.S >= score.N ? 'S' : 'N') +
      (score.T >= score.F ? 'T' : 'F') +
      (score.J >= score.P ? 'J' : 'P');

    return { type, score };
  }, [answers]);

  const current = questions[index];
  const progress = Math.round((answers.length / questions.length) * 100);

  function answer(score) {
    const next = [...answers, score];
    setAnswers(next);
    if (index < questions.length - 1) setIndex(index + 1);
  }

  function restart() {
    setStarted(false);
    setIndex(0);
    setAnswers([]);
  }

  function share() {
    const text = `我的 MBTI 测试结果是 ${result.type}｜${typeInfo[result.type][0]} ${typeInfo[result.type][1]}`;
    if (navigator.share) {
      navigator.share({ title: '我的MBTI测试结果', text, url: window.location.href });
    } else {
      navigator.clipboard.writeText(`${text} ${window.location.href}`);
      alert('结果链接已复制 / Copied!');
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,.22),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,.22),transparent_35%)]" />
      <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:42px_42px]" />

      <section className="relative z-10 min-h-screen flex items-center justify-center px-5 py-10">
        <AnimatePresence mode="wait">
          {!started ? (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              className="max-w-3xl text-center"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15 mb-6 text-cyan-200">
                <Sparkles size={18} /> Premium Bilingual MBTI-style Test
              </div>

              <h1 className="text-5xl md:text-7xl font-black leading-tight bg-gradient-to-r from-cyan-300 via-blue-300 to-fuchsia-300 text-transparent bg-clip-text">
                Discover Your Personality Type
              </h1>

              <p className="mt-6 text-lg md:text-xl text-slate-300 leading-relaxed">
                32题中英双语人格测评 · 科技感体验 · 即时生成结果分析
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm text-slate-300">
                <span className="px-4 py-2 rounded-full bg-white/10 border border-white/10">Mobile Optimized</span>
                <span className="px-4 py-2 rounded-full bg-white/10 border border-white/10">16 Types</span>
                <span className="px-4 py-2 rounded-full bg-white/10 border border-white/10">Instant Result</span>
              </div>

              <button
                onClick={() => setStarted(true)}
                className="mt-10 px-10 py-4 rounded-2xl bg-cyan-300 text-slate-950 font-black text-lg shadow-[0_0_40px_rgba(34,211,238,.35)] hover:scale-105 active:scale-95 transition"
              >
                开始测试 Start Test
              </button>

              <p className="mt-5 text-xs text-slate-500">
                This is an entertainment and self-reflection test, not a clinical assessment.
              </p>
            </motion.div>
          ) : result ? (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-3xl rounded-[2rem] bg-white/10 border border-white/15 backdrop-blur-xl p-6 md:p-10 shadow-2xl"
            >
              <div className="text-center">
                <div className="mx-auto w-32 h-32 rounded-full bg-gradient-to-br from-cyan-300 to-fuchsia-400 flex items-center justify-center text-4xl font-black text-slate-950 shadow-[0_0_60px_rgba(34,211,238,.35)]">
                  {result.type}
                </div>

                <h2 className="mt-6 text-4xl md:text-5xl font-black">
                  {typeInfo[result.type][0]} · {typeInfo[result.type][1]}
                </h2>

                <p className="mt-5 text-xl text-slate-200">{typeInfo[result.type][2]}</p>
                <p className="mt-2 text-lg text-slate-400">{typeInfo[result.type][3]}</p>
              </div>

              <div className="mt-8 grid md:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-slate-950/50 border border-white/10 p-5">
                  <h3 className="font-bold text-cyan-200 mb-2">核心特质 Core Traits</h3>
                  <p className="text-slate-300 leading-relaxed">
                    你的结果体现了独特的思维偏好、社交节奏、决策方式与生活组织风格。
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-950/50 border border-white/10 p-5">
                  <h3 className="font-bold text-fuchsia-200 mb-2">使用建议 Suggestions</h3>
                  <p className="text-slate-300 leading-relaxed">
                    把结果当作自我了解的起点，而不是限制自己的标签。
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <button onClick={share} className="flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white text-slate-950 font-bold hover:scale-[1.02] active:scale-95 transition">
                  <Share2 size={18} /> 分享结果 Share
                </button>
                <button onClick={restart} className="flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white/10 border border-white/15 font-bold hover:bg-white/15 transition">
                  <RotateCcw size={18} /> 再测一次 Retry
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              className="w-full max-w-3xl"
            >
              <div className="mb-6">
                <div className="flex justify-between text-sm text-slate-400 mb-2">
                  <span>Question {index + 1} / {questions.length}</span>
                  <span>{progress}%</span>
                </div>
                <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-cyan-300 to-fuchsia-400 transition-all duration-500" style={{ width: `${progress}%` }} />
                </div>
              </div>

              <div className="rounded-[2rem] bg-white/10 border border-white/15 backdrop-blur-xl p-6 md:p-10 shadow-2xl">
                <div className="inline-flex items-center gap-2 text-cyan-200 text-sm mb-5">
                  <ShieldCheck size={16} /> Smooth mobile assessment
                </div>

                <h2 className="text-2xl md:text-4xl font-black leading-snug">{current.zh}</h2>
                <p className="mt-4 text-lg text-slate-300">{current.en}</p>

                <div className="mt-8 grid gap-3">
                  {options.map((option) => (
                    <button
                      key={option.score}
                      onClick={() => answer(option.score)}
                      className="w-full text-left px-5 py-4 rounded-2xl bg-slate-950/50 border border-white/10 hover:border-cyan-300 hover:bg-cyan-300 hover:text-slate-950 transition font-semibold active:scale-[.99]"
                    >
                      {option.label} <span className="opacity-70">/ {option.en}</span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </main>
  );
}
